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
    "^arn:aws:ivs:[a-z0-9-]+:[0-9]+:playback-restriction-policy\\/[a-zA-Z0-9-]+$",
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
  AllowedCountries: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description:
          "A list of country codes that control geoblocking restriction. Allowed values are the officially assigned ISO 3166-1 alpha-2 codes. Default: All countries (an empty array).",
      })
      .check(Schema.isUnique()),
  ),
  AllowedOrigins: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "A list of origin sites that control CORS restriction. Allowed values are the same as valid values of the Origin header defined at https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Origin",
    }),
  ),
  EnableStrictOriginEnforcement: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Whether channel playback is constrained by origin site.",
    }),
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "Playback-restriction-policy name.",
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

export type AWSPlaybackRestrictionPolicyProps =
  typeof AWSPlaybackRestrictionPolicyPropsSchema.Type;

export const AWSPlaybackRestrictionPolicyResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ivs",
    resource: "playbackrestrictionpolicy",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSPlaybackRestrictionPolicyPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSPlaybackRestrictionPolicyResourceSchema,
);

export type AWSPlaybackRestrictionPolicyOutputs =
  typeof AWSPlaybackRestrictionPolicyOutputsSchema.Type;

export const AWSPlaybackRestrictionPolicyOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "Playback-restriction-policy identifier.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_2,
    ),
  ),
});

export type AWSPlaybackRestrictionPolicyRequest =
  typeof AWSPlaybackRestrictionPolicyRequestSchema.Type;

export const AWSPlaybackRestrictionPolicyRequestSchema =
  ResourceInputProperties;

/**
 * The AWSPlaybackRestrictionPolicyResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSPlaybackRestrictionPolicyResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ivs"),
  resource: Schema.tag("playbackrestrictionpolicy"),
});

/**
 * The AWSPlaybackRestrictionPolicyResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSPlaybackRestrictionPolicyResource<
  Props = AWSPlaybackRestrictionPolicyProps,
> extends ResourceDeclaration<
  typeof AWSPlaybackRestrictionPolicyResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSPlaybackRestrictionPolicyOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSPlaybackRestrictionPolicyOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSPlaybackRestrictionPolicyOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSPlaybackRestrictionPolicyDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSPlaybackRestrictionPolicyDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSPlaybackRestrictionPolicyResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPlaybackRestrictionPolicyResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSPlaybackRestrictionPolicyResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSPlaybackRestrictionPolicyResource(fields);
}

/**
 * The AWSPlaybackRestrictionPolicy function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSPlaybackRestrictionPolicy = Effect.fn(
  "AWSPlaybackRestrictionPolicy",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSPlaybackRestrictionPolicyProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSPlaybackRestrictionPolicyPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSPlaybackRestrictionPolicyResourceTypeSchema,
    {
      propsSchema: AWSPlaybackRestrictionPolicyPropsSchema,
      requestSchema: AWSPlaybackRestrictionPolicyRequestSchema,
      outputsSchema: AWSPlaybackRestrictionPolicyOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSPlaybackRestrictionPolicyResource =
    createAWSPlaybackRestrictionPolicyDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
