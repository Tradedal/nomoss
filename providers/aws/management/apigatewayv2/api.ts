import { makeApiGatewayV2Client } from "@nomoss/aws/apigatewayv2";
import {
  CreateApiRequest,
  GetApiResponseContent,
  UpdateApiRequest,
} from "@nomoss/aws/apigatewayv2/schemas";
import { AwsArn, AwsServiceError } from "@nomoss/aws/model";
import { makeS3Client } from "@nomoss/aws/s3";
import {
  Context,
  Data,
  Effect,
  Equal,
  Layer,
  Match,
  Option,
  Predicate,
  Record,
  Schema,
  Stream,
  Struct,
} from "effect";
import { ResourceModel, type ResourceNode } from "nomoss/core/resource/model";
import {
  ResourceLifecycle,
  type ResourceUpdate,
} from "nomoss/core/resource/resourceLifecycle";
import { AwsEnvironment } from "../../awsEnvironment.js";
import { AWSApiRequestSchema } from "../../generated/resources/apigatewayv2/api.js";
import { GatewayTags } from "./tags.js";

const identity = Schema.Struct({
  ApiId: Schema.NonEmptyString.pipe(Schema.brand("AwsApiGatewayV2ApiId")),
});

const observation = identity.mapFields(
  Struct.assign({
    ApiEndpoint: Schema.optionalKey(Schema.NonEmptyString),
    Api: Schema.optionalKey(GetApiResponseContent),
  }),
);
const decode = Schema.decodeUnknownEffect(observation);
const encodeDocument = Schema.encodeEffect(Schema.fromJsonString(Schema.Json));
const missing = AwsServiceError.hasCode("NotFoundException");
const defined = Record.filter(Predicate.isNotUndefined);

const s3Source = Schema.Struct({
  Bucket: Schema.NonEmptyString,
  Key: Schema.NonEmptyString,
  Etag: Schema.optionalKey(Schema.String),
  Version: Schema.optionalKey(Schema.String),
});

class ApiConfigurationRejected extends Data.TaggedError(
  "ApiConfigurationRejected",
)<{
  readonly message: string;
}> {}

/**
 * A quick-created HTTP API owns its integration, route, and automatic
 * default stage. A stack can map a domain to that stage after create
 * confirms the route. An imported definition uses the same API ID on
 * reimport, so its stage and domain references remain usable.
 *
 * @see ../../../../refs/aws-api-models/models/apigatewayv2/service/2018-11-29/apigatewayv2-2018-11-29.json (CreateApiRequest.Target and ReimportApi)
 */
export class GatewayApiPolicy extends Context.Service<GatewayApiPolicy>()(
  "@nomoss/aws/management/apigatewayv2/api/GatewayApiPolicy",
  {
    make: Effect.gen(function* () {
      const gateway = yield* makeApiGatewayV2Client;
      const s3 = yield* makeS3Client;
      const tags = yield* GatewayTags;
      const environment = yield* AwsEnvironment;
      const model = yield* ResourceModel;
      const resourceLifecycle = yield* ResourceLifecycle;

      const project = (Api: GetApiResponseContent) =>
        decode(
          defined({ ApiId: Api.apiId, ApiEndpoint: Api.apiEndpoint, Api }),
        );

      const lookup = (key: typeof identity.Type) =>
        gateway.getApi(key).pipe(
          Effect.flatMap(project),
          Effect.asSome,
          Effect.catchIf(missing, () => Effect.succeedNone),
        );

      const lifecycle = resourceLifecycle.forResource(
        { identity, lookup, projectOutputs: Struct.omit(["Api"]) },
        "3 minutes",
      );

      const prepare = Effect.fn("GatewayApi.prepare")(function* (
        node: ResourceNode,
      ) {
        const {
          Body,
          BodyS3Location,
          BasePath,
          FailOnWarnings,
          CorsConfiguration,
          ...configuration
        } = yield* model.decodeProps(node, AWSApiRequestSchema);

        const hasTwoSources =
          Body !== undefined && BodyS3Location !== undefined;
        yield* new ApiConfigurationRejected({
          message:
            "Choose either an inline OpenAPI document or an S3 document.",
        }).pipe(Effect.when(Effect.succeed(hasTwoSources)));

        const props = Struct.renameKeys(configuration, {
          ApiKeySelectionExpression: "apiKeySelectionExpression",
          CredentialsArn: "credentialsArn",
          Description: "description",
          DisableExecuteApiEndpoint: "disableExecuteApiEndpoint",
          DisableSchemaValidation: "disableSchemaValidation",
          IpAddressType: "ipAddressType",
          Name: "name",
          ProtocolType: "protocolType",
          RouteKey: "routeKey",
          RouteSelectionExpression: "routeSelectionExpression",
          Tags: "tags",
          Target: "target",
          Version: "version",
        });
        const corsConfiguration = Option.fromUndefinedOr(
          CorsConfiguration,
        ).pipe(
          Option.map(
            Struct.renameKeys({
              AllowCredentials: "allowCredentials",
              AllowHeaders: "allowHeaders",
              AllowMethods: "allowMethods",
              AllowOrigins: "allowOrigins",
              ExposeHeaders: "exposeHeaders",
              MaxAge: "maxAge",
            }),
          ),
          Option.getOrUndefined,
        );

        const source = Option.fromUndefinedOr(Body).pipe(
          Option.match({
            onSome: (body) => ({ _tag: "Inline" as const, body }),
            onNone: () =>
              Option.fromUndefinedOr(BodyS3Location).pipe(
                Option.match({
                  onSome: (location) => ({ _tag: "S3" as const, location }),
                  onNone: () => ({ _tag: "None" as const }),
                }),
              ),
          }),
        );

        return {
          options: Struct.assign(props, { corsConfiguration }),
          source,
          importOptions: { Basepath: BasePath, FailOnWarnings },
        };
      });

      type Prepared = Effect.Success<ReturnType<typeof prepare>>;

      const readDocument = (
        source: Exclude<Prepared["source"], { _tag: "None" }>,
      ) =>
        Match.value(source).pipe(
          Match.tagsExhaustive({
            Inline: ({ body }) => encodeDocument(body),
            S3: ({ location }) =>
              Schema.decodeUnknownEffect(s3Source)(location).pipe(
                Effect.flatMap(({ Bucket, Key, Version, Etag }) =>
                  s3.getObject({
                    Bucket,
                    Key,
                    VersionId: Version,
                    IfMatch: Etag,
                  }),
                ),
                Effect.flatMap(({ Body }) =>
                  Body.pipe(Stream.decodeText(), Stream.mkString),
                ),
                Effect.scoped,
              ),
          }),
        );

      const confirmsRoute = (
        ApiId: typeof identity.Type.ApiId,
        routeKey: string,
      ) =>
        gateway
          .getRoutes({ ApiId, MaxResults: "100" })
          .pipe(
            Effect.map(({ items }) =>
              (items ?? []).some((route) => route.routeKey === routeKey),
            ),
          );

      const matches = (desired: Prepared, current: typeof observation.Type) => {
        const { name, disableExecuteApiEndpoint, protocolType } =
          desired.options;
        const config = current.Api;

        const ready =
          config !== undefined &&
          (name === undefined || config.name === name) &&
          (protocolType === undefined ||
            config.protocolType === protocolType) &&
          (disableExecuteApiEndpoint === undefined ||
            config.disableExecuteApiEndpoint === disableExecuteApiEndpoint);

        return Match.value({
          ready,
          quickCreate: desired.options.target !== undefined,
        }).pipe(
          Match.when({ ready: true, quickCreate: true }, () =>
            confirmsRoute(
              current.ApiId,
              desired.options.routeKey ?? "$default",
            ),
          ),
          Match.orElse(({ ready }) => Effect.succeed(ready)),
        );
      };

      const submit = Effect.fn("GatewayApi.submit")((desired: Prepared) =>
        Match.value(desired.source).pipe(
          Match.tag("None", () =>
            Schema.decodeUnknownEffect(CreateApiRequest)(
              defined(desired.options),
            ).pipe(Effect.flatMap(gateway.createApi)),
          ),
          Match.orElse((source) =>
            readDocument(source).pipe(
              Effect.flatMap((body) =>
                gateway.importApi(
                  Struct.assign(desired.importOptions, { body }),
                ),
              ),
            ),
          ),
          Effect.flatMap(project),
        ),
      );

      const configure = Effect.fn("GatewayApi.configure")(
        (ApiId: typeof identity.Type.ApiId, desired: Prepared) =>
          Schema.decodeUnknownEffect(UpdateApiRequest)(
            defined(
              Struct.assign(
                Struct.omit(desired.options, ["tags", "protocolType"]),
                { ApiId },
              ),
            ),
          ).pipe(Effect.flatMap(gateway.updateApi)),
      );

      const reimport = Effect.fn("GatewayApi.reimport")(
        (ApiId: typeof identity.Type.ApiId, desired: Prepared) =>
          Match.value(desired.source).pipe(
            Match.tag("None", () =>
              Effect.fail(
                new ApiConfigurationRejected({
                  message:
                    "Keep the OpenAPI source when updating an imported API.",
                }),
              ),
            ),
            Match.orElse((source) =>
              readDocument(source).pipe(
                Effect.flatMap((body) =>
                  gateway.reimportApi(
                    Struct.assign(desired.importOptions, { ApiId, body }),
                  ),
                ),
              ),
            ),
          ),
      );

      const create = Effect.fn("GatewayApi.create")(function* ({
        node,
      }: {
        readonly node: ResourceNode;
      }) {
        const desired = yield* prepare(node);

        const { afterConfiguration, observed } = yield* lifecycle.create(
          node,
          submit(desired),
          {
            checkpoint: observation,
          },
        );

        const needsImportSettings = desired.source._tag !== "None";

        yield* configure(observed.outputs.ApiId, desired).pipe(
          Effect.when(Effect.succeed(needsImportSettings)),
        );

        return yield* afterConfiguration.pipe(
          Stream.filterEffect(({ outputs }) => matches(desired, outputs)),
          lifecycle.confirmCreated,
        );
      });

      const update = Effect.fn("GatewayApi.update")(function* ({
        node,
        current,
      }: ResourceUpdate) {
        const { desired, previous, live } = yield* Effect.all({
          desired: prepare(node),
          previous: prepare(current),
          live: lifecycle.readForUpdate(current),
        });
        const { ApiId } = live;

        const documentChanged =
          !Equal.equals(desired.source, previous.source) ||
          !Equal.equals(desired.importOptions, previous.importOptions);

        yield* reimport(ApiId, desired).pipe(
          Effect.when(Effect.succeed(documentChanged)),
        );

        yield* configure(ApiId, desired);

        const confirmTags = yield* Effect.gen(function* () {
          const { partition, region } = yield* environment.resolve();
          const arn = yield* Schema.decodeUnknownEffect(AwsArn)(
            `arn:${partition}:apigateway:${region}::/apis/${ApiId}`,
          );

          return yield* tags.reconcile(
            arn,
            desired.options.tags,
            previous.options.tags,
          );
        }).pipe(
          Effect.when(
            Effect.succeed(
              desired.options.tags !== undefined ||
                previous.options.tags !== undefined,
            ),
          ),
        );

        const observations = yield* lifecycle.observeUpdate(
          node,
          current.outputs,
        );

        return yield* observations.pipe(
          Stream.filterEffect(({ outputs }) => matches(desired, outputs)),
          Stream.filterEffect(() =>
            Option.match(confirmTags, {
              onNone: () => Effect.succeed(true),
              onSome: ({ confirm }) => confirm(),
            }),
          ),
          lifecycle.confirmUpdate,
        );
      });

      const destroy = lifecycle.remove(({ identity }) =>
        gateway
          .deleteApi(identity)
          .pipe(Effect.catchIf(missing, () => Effect.void)),
      );

      const execute = Effect.fn("ResourceLifecycle.execute")(
        ResourceLifecycle.commandAction,
        Effect.flatMap(
          ResourceLifecycle.commands({
            Create: create,
            Read: lifecycle.observe,
            Update: update,
            Destroy: destroy,
          }),
        ),
      );

      return { execute };
    }),
  },
) {
  static readonly layer = Layer.effect(
    GatewayApiPolicy,
    GatewayApiPolicy.make,
  ).pipe(Layer.provide(GatewayTags.layer));
}
