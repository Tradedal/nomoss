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
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z0-9:_-]+", "u"),
);

const Tag = Schema.Struct({
  Key: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(127)),
  ),
  Value: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  Name: Schema.String.annotate({
    description: "Unique name of destination",
  }).check(Schema.isMaxCodePoints(128), resourcePattern_1),
  Expression: Schema.String.annotate({ description: "Destination expression" }),
  ExpressionType: Schema.Literals([
    "RuleName",
    "MqttTopic",
    "SnsTopic",
  ]).annotate({ description: "Must be RuleName" }),
  Description: Schema.optionalKey(
    Schema.String.annotate({ description: "Destination description" }).check(
      Schema.isMaxCodePoints(2048),
    ),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description:
          "A list of key-value pairs that contain metadata for the destination.",
      })
      .check(Schema.isMaxLength(200), Schema.isUnique()),
  ),
  RoleArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "AWS role ARN that grants access",
    }).check(Schema.isMinCodePoints(20), Schema.isMaxCodePoints(2048)),
  ),
});

export type AWSDestinationProps = typeof AWSDestinationPropsSchema.Type;

export const AWSDestinationResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "iotwireless",
    resource: "destination",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"]],
    },
    primaryIdentifier: ["/properties/Name"],
  },
);

export const AWSDestinationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSDestinationResourceSchema,
);

export type AWSDestinationOutputs = typeof AWSDestinationOutputsSchema.Type;

export const AWSDestinationOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "Destination arn. Returned after successful create.",
    }),
  ),
  Name: Schema.String.annotate({
    description: "Unique name of destination",
  }).check(Schema.isMaxCodePoints(128), resourcePattern_1),
});

export type AWSDestinationRequest = typeof AWSDestinationRequestSchema.Type;

export const AWSDestinationRequestSchema = ResourceInputProperties;

/**
 * The AWSDestinationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDestinationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("iotwireless"),
  resource: Schema.tag("destination"),
});

/**
 * The AWSDestinationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDestinationResource<
  Props = AWSDestinationProps,
> extends ResourceDeclaration<
  typeof AWSDestinationResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSDestinationOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput("Name", AWSDestinationOutputsSchema.fields.Name);
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDestinationOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSDestinationOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDestinationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDestinationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDestinationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDestinationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDestinationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDestinationResource(fields);
}

/**
 * The AWSDestination function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDestination = Effect.fn("AWSDestination")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSDestinationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSDestinationPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSDestinationResourceTypeSchema,
    {
      propsSchema: AWSDestinationPropsSchema,
      requestSchema: AWSDestinationRequestSchema,
      outputsSchema: AWSDestinationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSDestinationResource = createAWSDestinationDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
