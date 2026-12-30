// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

export type AWSNamedQueryProps = typeof AWSNamedQueryPropsSchema.Type;

export const AWSNamedQueryResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "athena",
  resource: "namedquery",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["Name"],
      ["Database"],
      ["Description"],
      ["QueryString"],
      ["WorkGroup"],
    ],
  },
  primaryIdentifier: ["/properties/NamedQueryId"],
});

export const AWSNamedQueryPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Name: Schema.optionalKey(
      Schema.String.annotate({ description: "The query name." }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(128),
      ),
    ),
    Database: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("glue"),
            resource: Schema.Literal("database"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Id"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description: "The database to which the query belongs.",
      }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
    ]),
    Description: Schema.optionalKey(
      Schema.String.annotate({ description: "The query description." }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(1024),
      ),
    ),
    QueryString: Schema.String.annotate({
      description: "The contents of the query with all query statements.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(262144)),
    WorkGroup: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("athena"),
              resource: Schema.Literal("workgroup"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["Name"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String.annotate({
          description:
            "The name of the workgroup that contains the named query.",
        }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
      ]),
    ),
  }),
  AWSNamedQueryResourceSchema,
);

export type AWSNamedQueryOutputs = typeof AWSNamedQueryOutputsSchema.Type;

export const AWSNamedQueryOutputsSchema = Schema.Struct({
  NamedQueryId: Schema.optionalKey(
    Schema.String.annotate({ description: "The unique ID of the query." }),
  ),
});

export type AWSNamedQueryRequest = typeof AWSNamedQueryRequestSchema.Type;

export const AWSNamedQueryRequestSchema = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({ description: "The query name." }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
    ),
  ),
  Database: Schema.String.annotate({
    description: "The database to which the query belongs.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  Description: Schema.optionalKey(
    Schema.String.annotate({ description: "The query description." }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1024),
    ),
  ),
  QueryString: Schema.String.annotate({
    description: "The contents of the query with all query statements.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(262144)),
  WorkGroup: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the workgroup that contains the named query.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  ),
});

/**
 * The AWSNamedQueryResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSNamedQueryResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("athena"),
  resource: Schema.tag("namedquery"),
});

/**
 * The AWSNamedQueryResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSNamedQueryResource<
  Props = AWSNamedQueryProps,
> extends ResourceDeclaration<
  typeof AWSNamedQueryResourceTypeSchema.Type,
  Props
> {
  /**
   * The NamedQueryId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get NamedQueryId() {
    return this.readOutput(
      "NamedQueryId",
      Schema.requiredKey(AWSNamedQueryOutputsSchema.fields.NamedQueryId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSNamedQueryOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSNamedQueryOutputsSchema.fields, name);
  }
}

/**
 * The createAWSNamedQueryDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSNamedQueryDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSNamedQueryResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSNamedQueryResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSNamedQueryResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSNamedQueryResource(fields);
}

/**
 * The AWSNamedQuery function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSNamedQuery = Effect.fn("AWSNamedQuery")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSNamedQueryProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSNamedQueryPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSNamedQueryResourceTypeSchema,
    {
      propsSchema: AWSNamedQueryPropsSchema,
      requestSchema: AWSNamedQueryRequestSchema,
      outputsSchema: AWSNamedQueryOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSNamedQueryResource = createAWSNamedQueryDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
