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
    "arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-])+:((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1})?:(\\d{12})?:(.*)",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("csc-[a-zA-Z0-9-_\\.]{17}", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:(aws[a-zA-Z-]*)?:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:code-signing-config:csc-[a-z0-9]{17}",
    "u",
  ),
);

const AllowedPublishers = Schema.Struct({
  SigningProfileVersionArns: Schema.Array(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("signer"),
            resource: Schema.Literal("signingprofile"),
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
      Schema.String.check(
        Schema.isMinCodePoints(12),
        Schema.isMaxCodePoints(1024),
        resourcePattern_1,
      ),
    ]),
  )
    .annotate({ description: "List of Signing profile version Arns" })
    .check(Schema.isMinLength(1), Schema.isMaxLength(20)),
}).annotate({
  description:
    "When the CodeSigningConfig is later on attached to a function, the function code will be expected to be signed by profiles from this list",
  identifier: "AllowedPublishers",
});

const CodeSigningPolicies = Schema.Struct({
  UntrustedArtifactOnDeployment: Schema.Literals(["Warn", "Enforce"]).annotate({
    description:
      "Indicates how Lambda operations involve updating the code artifact will operate. Default to Warn if not provided",
  }),
}).annotate({
  description: "Policies to control how to act if a signature is invalid",
  identifier: "CodeSigningPolicies",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
    }).check(Schema.isMaxCodePoints(256)),
  ),
}).annotate({ identifier: "Tag" });

const ResourceInputItems = Schema.Array(Tag)
  .annotate({
    description: "A list of tags to apply to CodeSigningConfig resource",
  })
  .check(Schema.isUnique());

const AllowedPublishers_1 = Schema.Struct({
  SigningProfileVersionArns: Schema.Array(
    Schema.String.check(
      Schema.isMinCodePoints(12),
      Schema.isMaxCodePoints(1024),
      resourcePattern_1,
    ),
  )
    .annotate({ description: "List of Signing profile version Arns" })
    .check(Schema.isMinLength(1), Schema.isMaxLength(20)),
}).annotate({
  description:
    "When the CodeSigningConfig is later on attached to a function, the function code will be expected to be signed by profiles from this list",
  identifier: "AllowedPublishers_1",
});

export type AWSCodeSigningConfigProps =
  typeof AWSCodeSigningConfigPropsSchema.Type;

export const AWSCodeSigningConfigResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "lambda",
    resource: "codesigningconfig",
    operation: "create",
    stateSecretOutputKeys: [],
    stableOutputsOnUpdate: ["CodeSigningConfigArn", "CodeSigningConfigId"],
    primaryIdentifier: ["/properties/CodeSigningConfigArn"],
  });

export const AWSCodeSigningConfigPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description: "A description of the CodeSigningConfig",
      }).check(Schema.isMaxCodePoints(256)),
    ),
    AllowedPublishers: AllowedPublishers,
    CodeSigningPolicies: Schema.optionalKey(CodeSigningPolicies),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSCodeSigningConfigResourceSchema,
);

export type AWSCodeSigningConfigOutputs =
  typeof AWSCodeSigningConfigOutputsSchema.Type;

export const AWSCodeSigningConfigOutputsSchema = Schema.Struct({
  CodeSigningConfigId: Schema.optionalKey(
    Schema.String.annotate({
      description: "A unique identifier for CodeSigningConfig resource",
    }).check(resourcePattern_2),
  ),
  CodeSigningConfigArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "A unique Arn for CodeSigningConfig resource",
    }).check(resourcePattern_3),
  ),
});

export type AWSCodeSigningConfigRequest =
  typeof AWSCodeSigningConfigRequestSchema.Type;

export const AWSCodeSigningConfigRequestSchema = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "A description of the CodeSigningConfig",
    }).check(Schema.isMaxCodePoints(256)),
  ),
  AllowedPublishers: AllowedPublishers_1,
  CodeSigningPolicies: Schema.optionalKey(CodeSigningPolicies),
  Tags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSCodeSigningConfigResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSCodeSigningConfigResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("lambda"),
  resource: Schema.tag("codesigningconfig"),
});

/**
 * The AWSCodeSigningConfigResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSCodeSigningConfigResource<
  Props = AWSCodeSigningConfigProps,
> extends ResourceDeclaration<
  typeof AWSCodeSigningConfigResourceTypeSchema.Type,
  Props
> {
  /**
   * The CodeSigningConfigId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CodeSigningConfigId() {
    return this.readOutput(
      "CodeSigningConfigId",
      Schema.requiredKey(
        AWSCodeSigningConfigOutputsSchema.fields.CodeSigningConfigId,
      ),
    );
  }
  /**
   * The CodeSigningConfigArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CodeSigningConfigArn() {
    return this.readOutput(
      "CodeSigningConfigArn",
      Schema.requiredKey(
        AWSCodeSigningConfigOutputsSchema.fields.CodeSigningConfigArn,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSCodeSigningConfigOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSCodeSigningConfigOutputsSchema.fields, name);
  }
}

/**
 * The createAWSCodeSigningConfigDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSCodeSigningConfigDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSCodeSigningConfigResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSCodeSigningConfigResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSCodeSigningConfigResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSCodeSigningConfigResource(fields);
}

/**
 * The AWSCodeSigningConfig function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSCodeSigningConfig = Effect.fn("AWSCodeSigningConfig")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSCodeSigningConfigProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSCodeSigningConfigPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSCodeSigningConfigResourceTypeSchema,
      {
        propsSchema: AWSCodeSigningConfigPropsSchema,
        requestSchema: AWSCodeSigningConfigRequestSchema,
        outputsSchema: AWSCodeSigningConfigOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSCodeSigningConfigResource =
      createAWSCodeSigningConfigDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
