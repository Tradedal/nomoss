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
    "^arn:aws:ivs:[a-z0-9-]+:[0-9]+:channel\\/[a-zA-Z0-9-]+$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws:ivs:[a-z0-9-]+:[0-9]+:stream-key\\/[a-zA-Z0-9-]+$",
    "u",
  ),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const ResourceInputItems = Schema.Array(Tag)
  .annotate({
    description:
      "A list of key-value pairs that contain metadata for the asset model.",
  })
  .check(Schema.isMaxLength(50), Schema.isUnique());

export type AWSStreamKeyProps = typeof AWSStreamKeyPropsSchema.Type;

export const AWSStreamKeyResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "ivs",
  resource: "streamkey",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "destroyBeforeCreate",
    properties: [["ChannelArn"]],
  },
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSStreamKeyPropsSchema = annotateResourceSchema(
  Schema.Struct({
    ChannelArn: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("ivs"),
            resource: Schema.Literal("channel"),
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
      Schema.String.annotate({
        description: "Channel ARN for the stream.",
      }).check(resourcePattern_1),
    ]),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSStreamKeyResourceSchema,
);

export type AWSStreamKeyOutputs = typeof AWSStreamKeyOutputsSchema.Type;

export const AWSStreamKeyOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Stream Key ARN is automatically generated on creation and assigned as the unique identifier.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_2,
    ),
  ),
  Value: Schema.optionalKey(
    Schema.String.annotate({ description: "Stream-key value." }),
  ),
});

export type AWSStreamKeyRequest = typeof AWSStreamKeyRequestSchema.Type;

export const AWSStreamKeyRequestSchema = Schema.Struct({
  ChannelArn: Schema.String.annotate({
    description: "Channel ARN for the stream.",
  }).check(resourcePattern_1),
  Tags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSStreamKeyResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSStreamKeyResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ivs"),
  resource: Schema.tag("streamkey"),
});

/**
 * The AWSStreamKeyResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSStreamKeyResource<
  Props = AWSStreamKeyProps,
> extends ResourceDeclaration<
  typeof AWSStreamKeyResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSStreamKeyOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Value getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Value() {
    return this.readOutput(
      "Value",
      Schema.requiredKey(AWSStreamKeyOutputsSchema.fields.Value),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSStreamKeyOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSStreamKeyOutputsSchema.fields, name);
  }
}

/**
 * The createAWSStreamKeyDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSStreamKeyDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSStreamKeyResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSStreamKeyResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSStreamKeyResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSStreamKeyResource(fields);
}

/**
 * The AWSStreamKey function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSStreamKey = Effect.fn("AWSStreamKey")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSStreamKeyProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSStreamKeyPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSStreamKeyResourceTypeSchema,
    {
      propsSchema: AWSStreamKeyPropsSchema,
      requestSchema: AWSStreamKeyRequestSchema,
      outputsSchema: AWSStreamKeyOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSStreamKeyResource = createAWSStreamKeyDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
