import { makeApiGatewayV2Client } from "@nomoss/aws-sdk/apigatewayv2";
import {
  Cors,
  CreateApiRequest,
  GetApiResponseContent,
  UpdateApiRequest,
} from "@nomoss/aws-sdk/apigatewayv2/schemas";
import { makeS3Client } from "@nomoss/aws-sdk/s3";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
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
import { ResourceUpdateRejected } from "nomoss/core/resource/resourceCommandPolicy";
import {
  ResourceLifecycle,
  type ResourceUpdate,
} from "nomoss/core/resource/resourceLifecycle";
import { AWSApiRequestSchema } from "../../generated/resources/apigatewayv2/api.js";
import { resourceRequest } from "../resourceRequest.js";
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
const apiProperties = resourceRequest(
  CreateApiRequest.pipe(
    Schema.fieldsAssign({
      name: Schema.optionalKey(CreateApiRequest.fields.name),
      protocolType: Schema.optionalKey(CreateApiRequest.fields.protocolType),
      corsConfiguration: Schema.optionalKey(resourceRequest(Cors)),
    }),
  ),
);
const optionsFromProps = Schema.decodeUnknownEffect(apiProperties);
const readProperties = Struct.keys(
  GetApiResponseContent.mapFields(
    Struct.omit([
      "apiEndpoint",
      "apiGatewayManaged",
      "apiId",
      "createdDate",
      "disableSchemaValidation",
      "importInfo",
      "tags",
      "warnings",
      "corsConfiguration",
    ]),
  ).fields,
);

const retainOrReset = <A>(
  desired: A | undefined,
  previous: A | undefined,
  reset: A,
) =>
  Option.fromUndefinedOr(desired).pipe(
    Option.orElse(() =>
      Option.map(Option.fromUndefinedOr(previous), () => reset),
    ),
    Option.getOrUndefined,
  );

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
  "@nomoss/aws-provider/management/apigatewayv2/api/GatewayApiPolicy",
  {
    make: Effect.gen(function* () {
      const gateway = yield* makeApiGatewayV2Client;
      const s3 = yield* makeS3Client;
      const tags = yield* GatewayTags;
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
          ...configuration
        } = yield* model.decodeProps(node, AWSApiRequestSchema);

        const hasTwoSources =
          Body !== undefined && BodyS3Location !== undefined;
        yield* new ApiConfigurationRejected({
          message:
            "Choose either an inline OpenAPI document or an S3 document.",
        }).pipe(Effect.when(Effect.succeed(hasTwoSources)));

        const options = yield* optionsFromProps(configuration);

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
          options,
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
        Stream.paginate(Option.none<string>(), (next) =>
          gateway
            .getRoutes(
              Option.match(next, {
                onNone: () => ({ ApiId }),
                onSome: (NextToken) => ({ ApiId, NextToken }),
              }),
            )
            .pipe(
              Effect.map(
                ({ items, nextToken }) =>
                  [
                    items ?? [],
                    Option.map(Option.fromUndefinedOr(nextToken), Option.some),
                  ] as const,
              ),
            ),
        ).pipe(
          Stream.filter((route) => route.routeKey === routeKey),
          Stream.runHead,
          Effect.map(Option.isSome),
        );

      const matches = (desired: Prepared, current: typeof observation.Type) => {
        const settings = Struct.pick(desired.options, readProperties);
        const ready = Option.fromUndefinedOr(current.Api).pipe(
          Option.exists((api) => {
            const observed = Struct.assign(api, {
              description: api.description ?? "",
              version: api.version ?? "",
              disableExecuteApiEndpoint: api.disableExecuteApiEndpoint ?? false,
              ipAddressType: api.ipAddressType ?? "ipv4",
            });
            const declaredCors = desired.options.corsConfiguration ?? {};

            return (
              Struct.keys(settings).every((key) =>
                Equal.equals(settings[key], observed[key]),
              ) &&
              Struct.keys(declaredCors).every((key) =>
                Equal.equals(declaredCors[key], api.corsConfiguration?.[key]),
              )
            );
          }),
        );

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
          Schema.decodeEffect(UpdateApiRequest)(
            Struct.assign(
              Struct.omit(desired.options, ["tags", "protocolType"]),
              { ApiId },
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
        const { confirm } = yield* tags.reconcileRegional(
          `/apis/${observed.outputs.ApiId}`,
          desired.options.tags,
        );

        return yield* afterConfiguration.pipe(
          Stream.filterEffect(({ outputs }) => matches(desired, outputs)),
          Stream.filterEffect(confirm),
          lifecycle.confirmCreated,
        );
      });

      const update = Effect.fn("GatewayApi.update")(function* ({
        node,
        current,
      }: ResourceUpdate) {
        const { desired: declaration, previous } = yield* Effect.all({
          desired: prepare(node),
          previous: prepare(current),
        }).pipe(
          Effect.mapError((cause) => new ResourceUpdateRejected({ cause })),
        );
        const live = yield* lifecycle.readForUpdate(current);
        const { ApiId } = live;

        const keptOnOmission = [
          "apiKeySelectionExpression",
          "credentialsArn",
          "routeKey",
          "routeSelectionExpression",
          "target",
        ] as const;
        const withdrawn = keptOnOmission.filter(
          (field) =>
            previous.options[field] !== undefined &&
            declaration.options[field] === undefined,
        );
        yield* new ResourceUpdateRejected({
          cause: new ApiConfigurationRejected({
            message: `Supply updated values for API settings AWS keeps on omission: ${withdrawn.join(", ")}.`,
          }),
        }).pipe(Effect.when(Effect.succeed(withdrawn.length > 0)));

        const desired: Prepared = Struct.assign(declaration, {
          options: Struct.assign(
            declaration.options,
            defined({
              description: retainOrReset(
                declaration.options.description,
                previous.options.description,
                "",
              ),
              version: retainOrReset(
                declaration.options.version,
                previous.options.version,
                "",
              ),
              disableExecuteApiEndpoint: retainOrReset(
                declaration.options.disableExecuteApiEndpoint,
                previous.options.disableExecuteApiEndpoint,
                false,
              ),
              disableSchemaValidation: retainOrReset(
                declaration.options.disableSchemaValidation,
                previous.options.disableSchemaValidation,
                false,
              ),
              ipAddressType: retainOrReset(
                declaration.options.ipAddressType,
                previous.options.ipAddressType,
                "ipv4",
              ),
            }),
          ),
        });
        const documentChanged =
          !Equal.equals(desired.source, previous.source) ||
          !Equal.equals(desired.importOptions, previous.importOptions);

        yield* reimport(ApiId, desired).pipe(
          Effect.when(Effect.succeed(documentChanged)),
        );

        yield* configure(ApiId, desired);

        const corsRemoved =
          previous.options.corsConfiguration !== undefined &&
          desired.options.corsConfiguration === undefined;
        yield* gateway.deleteCorsConfiguration({ ApiId }).pipe(
          Effect.catchIf(missing, () => Effect.void),
          Effect.when(Effect.succeed(corsRemoved)),
        );
        const { confirm } = yield* tags.reconcileRegional(
          `/apis/${ApiId}`,
          desired.options.tags,
          previous.options.tags,
        );

        const observations = yield* lifecycle.observeUpdate(
          node,
          current.outputs,
        );

        return yield* observations.pipe(
          Stream.filterEffect(({ outputs }) => matches(desired, outputs)),
          Stream.filter(
            ({ outputs }) =>
              !corsRemoved || outputs.Api?.corsConfiguration === undefined,
          ),
          Stream.filterEffect(confirm),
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
