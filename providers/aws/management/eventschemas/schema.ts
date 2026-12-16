import { makeSchemasClient } from "@nomoss/aws-sdk/schemas";
import {
  CreateSchemaRequest,
  DescribeSchemaResponseContent,
} from "@nomoss/aws-sdk/schemas/schemas";
import { AwsArn, AwsServiceError } from "@nomoss/aws-sdk-core/model";
import { Context, Effect, Layer, Option, Schema, Struct } from "effect";
import {
  ResourceIdentityMismatch,
  ResourceModel,
} from "nomoss/core/resource/model";
import { ResourceLifecycle } from "nomoss/core/resource/resourceLifecycle";
import { AWSSchemaRequestSchema } from "../../generated/resources/eventschemas/schema.js";
import {
  makeAwsResourceName,
  resolveAwsResourceName,
} from "../resourceName.js";
import { makeEventSchemaTags, observedTags } from "./tags.js";

const missing = AwsServiceError.hasCode("NotFoundException");

const identity = Schema.Struct({
  SchemaArn: AwsArn.pipe(Schema.brand("AwsEventSchemaArn")),
  RegistryName: CreateSchemaRequest.fields.RegistryName,
  SchemaName: CreateSchemaRequest.fields.SchemaName,
});

const version = Struct.pick(DescribeSchemaResponseContent.fields, [
  "LastModified",
  "VersionCreatedDate",
  "SchemaVersion",
]);

const details = observedTags.mapFields((fields) => ({
  ...fields,
  Content: CreateSchemaRequest.fields.Content,
  Type: CreateSchemaRequest.fields.Type,
  Description: CreateSchemaRequest.fields.Description.schema.pipe(
    Schema.withDecodingDefaultTypeKey(Effect.succeed("")),
  ),
}));

const observation = identity.pipe(
  Schema.fieldsAssign({ ...version, Details: Schema.optionalKey(details) }),
);

/**
 * Updating a schema can create a new version while its ARN stays the same.
 * The current definition supplies the version outputs used by dependents.
 *
 * @see ../../../../refs/aws-api-models/models/schemas/service/2019-12-02/schemas-2019-12-02.json (UpdateSchema and DescribeSchema)
 */
export class SchemaPolicy extends Context.Service<SchemaPolicy>()(
  "@nomoss/aws-provider/management/eventschemas/schema/SchemaPolicy",
  {
    make: Effect.gen(function* () {
      const sdk = yield* makeSchemasClient;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;
      const generate = yield* makeAwsResourceName;
      const tags = yield* makeEventSchemaTags();

      const lifecycle = resources.forResource(
        {
          identity,

          lookup: ({ RegistryName, SchemaName }) =>
            sdk.describeSchema({ RegistryName, SchemaName }).pipe(
              Effect.flatMap((schema) =>
                Schema.decodeUnknownEffect(observation)({
                  ...schema,
                  RegistryName,
                  Details: schema,
                }),
              ),
              Effect.asSome,
              Effect.catchIf(missing, () => Effect.succeedNone),
            ),

          projectOutputs: (found) =>
            Struct.pick(found, [
              "SchemaArn",
              "RegistryName",
              "SchemaName",
              "LastModified",
              "VersionCreatedDate",
              "SchemaVersion",
            ]),

          ownership: {
            matches: (saved, found) => saved.SchemaArn === found.SchemaArn,
            onMismatch: (saved) =>
              new ResourceIdentityMismatch({
                property: "SchemaArn",
                expected: saved.SchemaArn,
                actual: null,
              }),
          },
        },
        "2 minutes",
      );

      return lifecycle.direct({
        checkpoint: identity,

        prepare: (node, changed) =>
          Effect.gen(function* () {
            const props = yield* model.decodeProps(
              node,
              AWSSchemaRequestSchema,
            );

            const previous = yield* changed.pipe(
              Option.map(({ current }) =>
                model.decodeProps(current, AWSSchemaRequestSchema),
              ),
              Effect.transposeOption,
            );

            const SchemaName = yield* resolveAwsResourceName(
              generate,
              node,
              props.SchemaName,
            );

            const tagPlan = yield* tags.prepare(props, previous);

            const request = yield* Schema.decodeEffect(CreateSchemaRequest)({
              ...props,
              SchemaName,
              ...tagPlan.request,
            });

            return { request, tagPlan };
          }),

        create: ({ request }) =>
          sdk.createSchema(request).pipe(
            Effect.flatMap((schema) =>
              Schema.decodeUnknownEffect(observation)({
                ...schema,
                RegistryName: request.RegistryName,
              }),
            ),
          ),

        update: ({ request, tagPlan }, found) =>
          Effect.gen(function* () {
            const current = yield* Effect.fromNullishOr(found.Details);

            const { RegistryName, SchemaName, Content, Type } = request;
            const Description = request.Description ?? "";

            const changed =
              Content !== current.Content ||
              Type !== current.Type ||
              Description !== current.Description;

            yield* sdk
              .updateSchema({
                RegistryName,
                SchemaName,
                Content,
                Type,
                Description,
              })
              .pipe(Effect.when(Effect.succeed(changed)));

            yield* tagPlan.apply(found.SchemaArn, current.tags);
          }),

        matches: ({ request, tagPlan }, { Details }) =>
          Details !== undefined &&
          request.Content === Details.Content &&
          request.Type === Details.Type &&
          (request.Description ?? "") === Details.Description &&
          tagPlan.matches(Details.tags),

        destroy: ({ RegistryName, SchemaName }) =>
          sdk
            .deleteSchema({ RegistryName, SchemaName })
            .pipe(Effect.catchIf(missing, () => Effect.void)),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(SchemaPolicy, SchemaPolicy.make);
}
