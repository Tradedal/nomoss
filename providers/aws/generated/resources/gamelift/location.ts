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
  new globalThis.RegExp("^custom-[A-Za-z0-9\\-]+", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^arn:.*:location\\/custom-\\S+", "u"),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  LocationName: Schema.String.check(
    Schema.isMinCodePoints(8),
    Schema.isMaxCodePoints(64),
    resourcePattern_1,
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isMaxLength(200), Schema.isUnique()),
  ),
});

export type AWSLocationProps = typeof AWSLocationPropsSchema.Type;

export const AWSLocationResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "gamelift",
  resource: "location",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["LocationName"]],
  },
  primaryIdentifier: ["/properties/LocationName"],
});

export const AWSLocationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSLocationResourceSchema,
);

export type AWSLocationOutputs = typeof AWSLocationOutputsSchema.Type;

export const AWSLocationOutputsSchema = Schema.Struct({
  LocationArn: Schema.optionalKey(Schema.String.check(resourcePattern_2)),
  LocationName: Schema.String.check(
    Schema.isMinCodePoints(8),
    Schema.isMaxCodePoints(64),
    resourcePattern_1,
  ),
});

export type AWSLocationRequest = typeof AWSLocationRequestSchema.Type;

export const AWSLocationRequestSchema = ResourceInputProperties;

/**
 * The AWSLocationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSLocationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("gamelift"),
  resource: Schema.tag("location"),
});

/**
 * The AWSLocationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSLocationResource<
  Props = AWSLocationProps,
> extends ResourceDeclaration<
  typeof AWSLocationResourceTypeSchema.Type,
  Props
> {
  /**
   * The LocationArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LocationArn() {
    return this.readOutput(
      "LocationArn",
      Schema.requiredKey(AWSLocationOutputsSchema.fields.LocationArn),
    );
  }
  /**
   * The LocationName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LocationName() {
    return this.readOutput(
      "LocationName",
      AWSLocationOutputsSchema.fields.LocationName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSLocationOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSLocationOutputsSchema.fields, name);
  }
}

/**
 * The createAWSLocationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSLocationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSLocationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSLocationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSLocationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSLocationResource(fields);
}

/**
 * The AWSLocation function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSLocation = Effect.fn("AWSLocation")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSLocationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSLocationPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSLocationResourceTypeSchema,
    {
      propsSchema: AWSLocationPropsSchema,
      requestSchema: AWSLocationRequestSchema,
      outputsSchema: AWSLocationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSLocationResource = createAWSLocationDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
