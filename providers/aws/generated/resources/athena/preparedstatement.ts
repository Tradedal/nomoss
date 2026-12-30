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

export type AWSPreparedStatementProps =
  typeof AWSPreparedStatementPropsSchema.Type;

export const AWSPreparedStatementResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "athena",
    resource: "preparedstatement",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["StatementName"], ["WorkGroup"]],
    },
    stableOutputsOnUpdate: ["StatementName", "WorkGroup"],
    primaryIdentifier: ["/properties/StatementName", "/properties/WorkGroup"],
  });

export const AWSPreparedStatementPropsSchema = annotateResourceSchema(
  Schema.Struct({
    StatementName: Schema.String.annotate({
      description: "The name of the prepared statement.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
    WorkGroup: Schema.Union([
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
          "The name of the workgroup to which the prepared statement belongs.",
      }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
    ]),
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description: "The description of the prepared statement.",
      }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
    ),
    QueryStatement: Schema.String.annotate({
      description: "The query string for the prepared statement.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(262144)),
  }),
  AWSPreparedStatementResourceSchema,
);

export type AWSPreparedStatementOutputs =
  typeof AWSPreparedStatementOutputsSchema.Type;

export const AWSPreparedStatementOutputsSchema = Schema.Struct({
  StatementName: Schema.String.annotate({
    description: "The name of the prepared statement.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  WorkGroup: Schema.String.annotate({
    description:
      "The name of the workgroup to which the prepared statement belongs.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
});

export type AWSPreparedStatementRequest =
  typeof AWSPreparedStatementRequestSchema.Type;

export const AWSPreparedStatementRequestSchema = Schema.Struct({
  StatementName: Schema.String.annotate({
    description: "The name of the prepared statement.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  WorkGroup: Schema.String.annotate({
    description:
      "The name of the workgroup to which the prepared statement belongs.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the prepared statement.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  ),
  QueryStatement: Schema.String.annotate({
    description: "The query string for the prepared statement.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(262144)),
});

/**
 * The AWSPreparedStatementResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSPreparedStatementResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("athena"),
  resource: Schema.tag("preparedstatement"),
});

/**
 * The AWSPreparedStatementResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSPreparedStatementResource<
  Props = AWSPreparedStatementProps,
> extends ResourceDeclaration<
  typeof AWSPreparedStatementResourceTypeSchema.Type,
  Props
> {
  /**
   * The StatementName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StatementName() {
    return this.readOutput(
      "StatementName",
      AWSPreparedStatementOutputsSchema.fields.StatementName,
    );
  }
  /**
   * The WorkGroup getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get WorkGroup() {
    return this.readOutput(
      "WorkGroup",
      AWSPreparedStatementOutputsSchema.fields.WorkGroup,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSPreparedStatementOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSPreparedStatementOutputsSchema.fields, name);
  }
}

/**
 * The createAWSPreparedStatementDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSPreparedStatementDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSPreparedStatementResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPreparedStatementResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSPreparedStatementResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSPreparedStatementResource(fields);
}

/**
 * The AWSPreparedStatement function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSPreparedStatement = Effect.fn("AWSPreparedStatement")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSPreparedStatementProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSPreparedStatementPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSPreparedStatementResourceTypeSchema,
      {
        propsSchema: AWSPreparedStatementPropsSchema,
        requestSchema: AWSPreparedStatementRequestSchema,
        outputsSchema: AWSPreparedStatementOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSPreparedStatementResource =
      createAWSPreparedStatementDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
