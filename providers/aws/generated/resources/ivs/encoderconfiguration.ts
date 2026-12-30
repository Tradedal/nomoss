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
  new globalThis.RegExp("^[a-zA-Z0-9-_]*$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws:ivs:[a-z0-9-]+:[0-9]+:encoder-configuration\\/[a-zA-Z0-9-]+$",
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

const ResourceInputProperties = Schema.Struct({
  Video: Schema.optionalKey(
    Schema.Struct({
      Bitrate: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            "Bitrate for generated output, in bps. Default: 2500000.",
        }).check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(8500000),
        ),
      ),
      Framerate: Schema.optionalKey(
        Schema.Number.annotate({
          description: "Video frame rate, in fps. Default: 30.",
        }).check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(60),
        ),
      ),
      Height: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            "Video-resolution height. This must be an even number. Note that the maximum value is determined by width times height, such that the maximum total pixels is 2073600 (1920x1080 or 1080x1920). Default: 720.",
        }).check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(2),
          Schema.isLessThanOrEqualTo(1920),
        ),
      ),
      Width: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            "Video-resolution width. This must be an even number. Note that the maximum value is determined by width times height, such that the maximum total pixels is 2073600 (1920x1080 or 1080x1920). Default: 1280.",
        }).check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(2),
          Schema.isLessThanOrEqualTo(1920),
        ),
      ),
    }).annotate({
      description:
        "Video configuration. Default: video resolution 1280x720, bitrate 2500 kbps, 30 fps",
    }),
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "Encoder configuration name.",
    }).check(Schema.isMaxCodePoints(128), resourcePattern_1),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isMaxLength(50), Schema.isUnique()),
  ),
});

export type AWSEncoderConfigurationProps =
  typeof AWSEncoderConfigurationPropsSchema.Type;

export const AWSEncoderConfigurationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ivs",
    resource: "encoderconfiguration",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["Name"],
        ["Video"],
        ["Video", "Bitrate"],
        ["Video", "Framerate"],
        ["Video", "Height"],
        ["Video", "Width"],
      ],
    },
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSEncoderConfigurationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSEncoderConfigurationResourceSchema,
);

export type AWSEncoderConfigurationOutputs =
  typeof AWSEncoderConfigurationOutputsSchema.Type;

export const AWSEncoderConfigurationOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "Encoder configuration identifier.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_2,
    ),
  ),
});

export type AWSEncoderConfigurationRequest =
  typeof AWSEncoderConfigurationRequestSchema.Type;

export const AWSEncoderConfigurationRequestSchema = ResourceInputProperties;

/**
 * The AWSEncoderConfigurationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSEncoderConfigurationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ivs"),
  resource: Schema.tag("encoderconfiguration"),
});

/**
 * The AWSEncoderConfigurationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSEncoderConfigurationResource<
  Props = AWSEncoderConfigurationProps,
> extends ResourceDeclaration<
  typeof AWSEncoderConfigurationResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSEncoderConfigurationOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSEncoderConfigurationOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSEncoderConfigurationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSEncoderConfigurationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSEncoderConfigurationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSEncoderConfigurationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSEncoderConfigurationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSEncoderConfigurationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSEncoderConfigurationResource(fields);
}

/**
 * The AWSEncoderConfiguration function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSEncoderConfiguration = Effect.fn("AWSEncoderConfiguration")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSEncoderConfigurationProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSEncoderConfigurationPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSEncoderConfigurationResourceTypeSchema,
      {
        propsSchema: AWSEncoderConfigurationPropsSchema,
        requestSchema: AWSEncoderConfigurationRequestSchema,
        outputsSchema: AWSEncoderConfigurationOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSEncoderConfigurationResource =
      createAWSEncoderConfigurationDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
