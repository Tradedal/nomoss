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
  new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("[-a-zA-Z0-9._]*", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:[^:]*:[^:]*:[^:]*:[^:]*:segment\\/[-a-zA-Z0-9._]*",
    "u",
  ),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(127),
    resourcePattern_2,
  ),
  Description: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(160)),
  ),
  Pattern: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isUnique()),
  ),
});

export type AWSSegmentProps = typeof AWSSegmentPropsSchema.Type;

export const AWSSegmentResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "evidently",
  resource: "segment",
  operation: "create",
  stateSecretOutputKeys: [],
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSSegmentPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSSegmentResourceSchema,
);

export type AWSSegmentOutputs = typeof AWSSegmentOutputsSchema.Type;

export const AWSSegmentOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(2048), resourcePattern_3),
  ),
});

export type AWSSegmentRequest = typeof AWSSegmentRequestSchema.Type;

export const AWSSegmentRequestSchema = ResourceInputProperties;

/**
 * The AWSSegmentResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSSegmentResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("evidently"),
  resource: Schema.tag("segment"),
});

/**
 * The AWSSegmentResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSSegmentResource<
  Props = AWSSegmentProps,
> extends ResourceDeclaration<typeof AWSSegmentResourceTypeSchema.Type, Props> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSSegmentOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSSegmentOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSSegmentOutputsSchema.fields, name);
  }
}

/**
 * The createAWSSegmentDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSSegmentDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSSegmentResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSegmentResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSSegmentResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSSegmentResource(fields);
}

/**
 * The AWSSegment function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSSegment = Effect.fn("AWSSegment")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSSegmentProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSSegmentPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSSegmentResourceTypeSchema,
    {
      propsSchema: AWSSegmentPropsSchema,
      requestSchema: AWSSegmentRequestSchema,
      outputsSchema: AWSSegmentOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSSegmentResource = createAWSSegmentDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
