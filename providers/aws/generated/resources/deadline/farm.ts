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
  new globalThis.RegExp("^arn:aws[-a-z]*:kms:.*:key\\/.*", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^farm-[0-9a-f]{32}$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws[a-zA-Z-]*):deadline:[a-z0-9-]+:[0-9]+:farm\\/farm-[0-9a-z]{32}$",
    "u",
  ),
);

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

const ResourceInputProperties = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(100)),
  ),
  DisplayName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(100),
  ),
  CostScaleFactor: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    ),
  ),
  KmsKeyArn: Schema.optionalKey(Schema.String.check(resourcePattern_1)),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isMaxLength(50), Schema.isUnique()),
  ),
});

export type AWSFarmProps = typeof AWSFarmPropsSchema.Type;

export const AWSFarmResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "deadline",
  resource: "farm",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["KmsKeyArn"]],
  },
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSFarmPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSFarmResourceSchema,
);

export type AWSFarmOutputs = typeof AWSFarmOutputsSchema.Type;

export const AWSFarmOutputsSchema = Schema.Struct({
  FarmId: Schema.optionalKey(Schema.String.check(resourcePattern_2)),
  Arn: Schema.optionalKey(Schema.String.check(resourcePattern_3)),
});

export type AWSFarmRequest = typeof AWSFarmRequestSchema.Type;

export const AWSFarmRequestSchema = ResourceInputProperties;

/**
 * The AWSFarmResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSFarmResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("deadline"),
  resource: Schema.tag("farm"),
});

/**
 * The AWSFarmResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSFarmResource<Props = AWSFarmProps> extends ResourceDeclaration<
  typeof AWSFarmResourceTypeSchema.Type,
  Props
> {
  /**
   * The FarmId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FarmId() {
    return this.readOutput(
      "FarmId",
      Schema.requiredKey(AWSFarmOutputsSchema.fields.FarmId),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSFarmOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSFarmOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSFarmOutputsSchema.fields, name);
  }
}

/**
 * The createAWSFarmDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSFarmDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSFarmResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSFarmResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSFarmResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSFarmResource(fields);
}

/**
 * The AWSFarm function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSFarm = Effect.fn("AWSFarm")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSFarmProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSFarmPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSFarmResourceTypeSchema, {
    propsSchema: AWSFarmPropsSchema,
    requestSchema: AWSFarmRequestSchema,
    outputsSchema: AWSFarmOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSFarmResource = createAWSFarmDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
