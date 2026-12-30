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
  new globalThis.RegExp("^[a-zA-Z0-9]([-.]?[a-zA-Z0-9])*$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^arn:aws(-[\\w]+)*:iam::[0-9]{12}:role\\/.*$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[A-Za-z0-9 -_]+$", "u"),
);

const resourcePattern_4 = Schema.isPattern(new globalThis.RegExp(".+", "u"));

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws(-[\\w]+)*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:image\\/[a-zA-Z0-9]([-.]?[a-zA-Z0-9])*$",
    "u",
  ),
);

const ImageName = Schema.String.annotate({
  description: "The name of the image.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(63),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^[a-zA-Z0-9]([-.]?[a-zA-Z0-9])*$",
    identifier: "ImageName",
  }),
);

const ImageRoleArn = Schema.String.annotate({
  description:
    "The Amazon Resource Name (ARN) of an IAM role that enables Amazon SageMaker to perform tasks on behalf of the customer.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(256),
  resourcePattern_2.annotate({
    expected:
      "a string matching the RegExp ^arn:aws(-[\\w]+)*:iam::[0-9]{12}:role\\/.*$",
    identifier: "ImageRoleArn",
  }),
);

const ImageDisplayName = Schema.String.annotate({
  description: "The display name of the image.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(128),
  resourcePattern_3.annotate({
    expected: "a string matching the RegExp ^[A-Za-z0-9 -_]+$",
    identifier: "ImageDisplayName",
  }),
);

const ImageDescription = Schema.String.annotate({
  description: "A description of the image.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(512),
  resourcePattern_4.annotate({
    expected: "a string matching the RegExp .+",
    identifier: "ImageDescription",
  }),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 127 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 1 to 255 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  ImageName: ImageName,
  ImageRoleArn: ImageRoleArn,
  ImageDisplayName: Schema.optionalKey(ImageDisplayName),
  ImageDescription: Schema.optionalKey(ImageDescription),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isMaxLength(50)),
  ),
});

const ImageArn = Schema.String.annotate({
  description: "The Amazon Resource Name (ARN) of the image.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(256),
  resourcePattern_5.annotate({
    expected:
      "a string matching the RegExp ^arn:aws(-[\\w]+)*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:image\\/[a-zA-Z0-9]([-.]?[a-zA-Z0-9])*$",
    identifier: "ImageArn",
  }),
);

export type AWSImageProps = typeof AWSImagePropsSchema.Type;

export const AWSImageResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "sagemaker",
  resource: "image",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["ImageName"]],
  },
  primaryIdentifier: ["/properties/ImageArn"],
});

export const AWSImagePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSImageResourceSchema,
);

export type AWSImageOutputs = typeof AWSImageOutputsSchema.Type;

export const AWSImageOutputsSchema = Schema.Struct({
  ImageArn: Schema.optionalKey(ImageArn),
});

export type AWSImageRequest = typeof AWSImageRequestSchema.Type;

export const AWSImageRequestSchema = ResourceInputProperties;

/**
 * The AWSImageResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSImageResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("sagemaker"),
  resource: Schema.tag("image"),
});

/**
 * The AWSImageResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSImageResource<
  Props = AWSImageProps,
> extends ResourceDeclaration<typeof AWSImageResourceTypeSchema.Type, Props> {
  /**
   * The ImageArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ImageArn() {
    return this.readOutput(
      "ImageArn",
      Schema.requiredKey(AWSImageOutputsSchema.fields.ImageArn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSImageOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSImageOutputsSchema.fields, name);
  }
}

/**
 * The createAWSImageDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSImageDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSImageResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSImageResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSImageResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSImageResource(fields);
}

/**
 * The AWSImage function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSImage = Effect.fn("AWSImage")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSImageProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSImagePropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSImageResourceTypeSchema, {
    propsSchema: AWSImagePropsSchema,
    requestSchema: AWSImageRequestSchema,
    outputsSchema: AWSImageOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSImageResource = createAWSImageDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
