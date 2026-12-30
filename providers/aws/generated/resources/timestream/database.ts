// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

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

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_.-]{3,256}$", "u"),
);

const Tag = Schema.Struct({
  Key: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  ),
  Value: Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(256))),
}).annotate({
  description:
    "You can use the Resource Tags property to apply tags to resources, which can help you identify and categorize those resources.",
  identifier: "Tag",
});

const ResourceInputItems = Schema.Array(Tag)
  .annotate({
    description: "An array of key-value pairs to apply to this resource.",
  })
  .check(Schema.isMaxLength(200));

export type AWSDatabaseProps = typeof AWSDatabasePropsSchema.Type;

export const AWSDatabaseResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "timestream",
  resource: "database",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["DatabaseName"]],
  },
  primaryIdentifier: ["/properties/DatabaseName"],
});

export const AWSDatabasePropsSchema = annotateResourceSchema(
  Schema.Struct({
    DatabaseName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The name for the database. If you don't specify a name, AWS CloudFormation generates a unique physical ID and uses that ID for the database name.",
      }).check(resourcePattern_1),
    ),
    KmsKeyId: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("kms"),
              resource: Schema.Literal("key"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["KeyId"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String.annotate({
          description:
            "The KMS key for the database. If the KMS key is not specified, the database will be encrypted with a Timestream managed KMS key located in your account.",
        }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
      ]),
    ),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSDatabaseResourceSchema,
);

export type AWSDatabaseOutputs = typeof AWSDatabaseOutputsSchema.Type;

export const AWSDatabaseOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String),
  DatabaseName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name for the database. If you don't specify a name, AWS CloudFormation generates a unique physical ID and uses that ID for the database name.",
    }).check(resourcePattern_1),
  ),
});

export type AWSDatabaseRequest = typeof AWSDatabaseRequestSchema.Type;

export const AWSDatabaseRequestSchema = Schema.Struct({
  DatabaseName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name for the database. If you don't specify a name, AWS CloudFormation generates a unique physical ID and uses that ID for the database name.",
    }).check(resourcePattern_1),
  ),
  KmsKeyId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The KMS key for the database. If the KMS key is not specified, the database will be encrypted with a Timestream managed KMS key located in your account.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  ),
  Tags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSDatabaseResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDatabaseResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("timestream"),
  resource: Schema.tag("database"),
});

/**
 * The AWSDatabaseResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDatabaseResource<
  Props = AWSDatabaseProps,
> extends ResourceDeclaration<
  typeof AWSDatabaseResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSDatabaseOutputsSchema.fields.Arn),
    );
  }
  /**
   * The DatabaseName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DatabaseName() {
    return this.readOutput(
      "DatabaseName",
      Schema.requiredKey(AWSDatabaseOutputsSchema.fields.DatabaseName),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDatabaseOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSDatabaseOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDatabaseDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDatabaseDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDatabaseResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDatabaseResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDatabaseResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDatabaseResource(fields);
}

/**
 * The AWSDatabase function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDatabase = Effect.fn("AWSDatabase")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSDatabaseProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSDatabasePropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSDatabaseResourceTypeSchema,
    {
      propsSchema: AWSDatabasePropsSchema,
      requestSchema: AWSDatabaseRequestSchema,
      outputsSchema: AWSDatabaseOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSDatabaseResource = createAWSDatabaseDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
