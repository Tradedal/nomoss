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
    "^arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance\\/[-a-zA-Z0-9]*$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "s3:\\/\\/\\S+\\/.+|https:\\/\\/\\S+\\.s3(\\.\\S+)?\\.amazonaws\\.com\\/\\S+",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance\\/[-a-zA-Z0-9]*\\/prompt\\/[-a-zA-Z0-9]*$",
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
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputItems = Schema.Array(Tag)
  .annotate({
    description: "An array of key-value pairs to apply to this resource.",
  })
  .check(Schema.isUnique());

export type AWSPromptProps = typeof AWSPromptPropsSchema.Type;

export const AWSPromptResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "connect",
  resource: "prompt",
  operation: "create",
  stateSecretOutputKeys: [],
  primaryIdentifier: ["/properties/PromptArn"],
});

export const AWSPromptPropsSchema = annotateResourceSchema(
  Schema.Struct({
    InstanceArn: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("connect"),
            resource: Schema.Literal("instance"),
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
        description: "The identifier of the Amazon Connect instance.",
      }).check(resourcePattern_1),
    ]),
    Name: Schema.String.annotate({
      description: "The name of the prompt.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(127)),
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description: "The description of the prompt.",
      }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(250)),
    ),
    S3Uri: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "S3 URI of the customer's audio file for creating prompts resource..",
      }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(2000),
        resourcePattern_2,
      ),
    ),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSPromptResourceSchema,
);

export type AWSPromptOutputs = typeof AWSPromptOutputsSchema.Type;

export const AWSPromptOutputsSchema = Schema.Struct({
  PromptArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) for the prompt.",
    }).check(resourcePattern_3),
  ),
});

export type AWSPromptRequest = typeof AWSPromptRequestSchema.Type;

export const AWSPromptRequestSchema = Schema.Struct({
  InstanceArn: Schema.String.annotate({
    description: "The identifier of the Amazon Connect instance.",
  }).check(resourcePattern_1),
  Name: Schema.String.annotate({
    description: "The name of the prompt.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(127)),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the prompt.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(250)),
  ),
  S3Uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "S3 URI of the customer's audio file for creating prompts resource..",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2000),
      resourcePattern_2,
    ),
  ),
  Tags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSPromptResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSPromptResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("connect"),
  resource: Schema.tag("prompt"),
});

/**
 * The AWSPromptResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSPromptResource<
  Props = AWSPromptProps,
> extends ResourceDeclaration<typeof AWSPromptResourceTypeSchema.Type, Props> {
  /**
   * The PromptArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PromptArn() {
    return this.readOutput(
      "PromptArn",
      Schema.requiredKey(AWSPromptOutputsSchema.fields.PromptArn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSPromptOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSPromptOutputsSchema.fields, name);
  }
}

/**
 * The createAWSPromptDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSPromptDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSPromptResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPromptResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSPromptResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSPromptResource(fields);
}

/**
 * The AWSPrompt function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSPrompt = Effect.fn("AWSPrompt")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSPromptProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSPromptPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSPromptResourceTypeSchema,
    {
      propsSchema: AWSPromptPropsSchema,
      requestSchema: AWSPromptRequestSchema,
      outputsSchema: AWSPromptOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSPromptResource = createAWSPromptDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
