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
  new globalThis.RegExp(
    "arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:[\\w+=/,.@-]*:[0-9]*:[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*",
    "u",
  ),
);

const Arn = Schema.String.check(
  resourcePattern_1.annotate({
    expected:
      "a string matching the RegExp arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:[\\w+=/,.@-]*:[0-9]*:[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*",
    identifier: "Arn",
  }),
);

const KinesisConfiguration = Schema.Struct({
  StreamArn: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("kinesis"),
            resource: Schema.Literal("stream"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Arn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Arn,
    ]),
  ),
  AggregationEnabled: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "KinesisConfiguration" });

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 127 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(127)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 1 to 255 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputItems = Schema.Array(Tag)
  .annotate({
    description: "An array of key-value pairs to apply to this resource.",
  })
  .check(Schema.isMaxLength(50), Schema.isUnique());

const KinesisConfiguration_1 = Schema.Struct({
  StreamArn: Schema.optionalKey(Arn),
  AggregationEnabled: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "KinesisConfiguration_1" });

export type AWSStreamProps = typeof AWSStreamPropsSchema.Type;

export const AWSStreamResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "qldb",
  resource: "stream",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["LedgerName"],
      ["StreamName"],
      ["RoleArn"],
      ["KinesisConfiguration"],
      ["InclusiveStartTime"],
      ["ExclusiveEndTime"],
    ],
  },
  primaryIdentifier: ["/properties/LedgerName", "/properties/Id"],
});

export const AWSStreamPropsSchema = annotateResourceSchema(
  Schema.Struct({
    LedgerName: Schema.String,
    StreamName: Schema.String,
    RoleArn: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("iam"),
            resource: Schema.Literal("role"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Arn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Arn,
    ]),
    InclusiveStartTime: Schema.String,
    ExclusiveEndTime: Schema.optionalKey(Schema.String),
    KinesisConfiguration: KinesisConfiguration,
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSStreamResourceSchema,
);

export type AWSStreamOutputs = typeof AWSStreamOutputsSchema.Type;

export const AWSStreamOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
  Arn: Schema.optionalKey(Arn),
  LedgerName: Schema.String,
});

export type AWSStreamRequest = typeof AWSStreamRequestSchema.Type;

export const AWSStreamRequestSchema = Schema.Struct({
  LedgerName: Schema.String,
  StreamName: Schema.String,
  RoleArn: Arn,
  InclusiveStartTime: Schema.String,
  ExclusiveEndTime: Schema.optionalKey(Schema.String),
  KinesisConfiguration: KinesisConfiguration_1,
  Tags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSStreamResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSStreamResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("qldb"),
  resource: Schema.tag("stream"),
});

/**
 * The AWSStreamResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSStreamResource<
  Props = AWSStreamProps,
> extends ResourceDeclaration<typeof AWSStreamResourceTypeSchema.Type, Props> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSStreamOutputsSchema.fields.Id),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSStreamOutputsSchema.fields.Arn),
    );
  }
  /**
   * The LedgerName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LedgerName() {
    return this.readOutput(
      "LedgerName",
      AWSStreamOutputsSchema.fields.LedgerName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSStreamOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSStreamOutputsSchema.fields, name);
  }
}

/**
 * The createAWSStreamDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSStreamDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSStreamResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSStreamResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSStreamResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSStreamResource(fields);
}

/**
 * The AWSStream function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSStream = Effect.fn("AWSStream")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSStreamProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSStreamPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSStreamResourceTypeSchema,
    {
      propsSchema: AWSStreamPropsSchema,
      requestSchema: AWSStreamRequestSchema,
      outputsSchema: AWSStreamOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSStreamResource = createAWSStreamDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
