// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceOutput,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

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

export const AWSCodeSigningConfigResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("lambda"),
  resource: Schema.Literal("codesigningconfig"),
});

/**
 * The AWSCodeSigningConfigResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSCodeSigningConfigResource<
  Props = AWSCodeSigningConfigProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "lambda";
  readonly resource: "codesigningconfig";
}> {
  constructor(
    key: ResourceKey,
    readonly props: Props,
    private readonly binding?: ResourceOutputBinding,
  ) {
    super({
      key,
      resourceType: {
        provider: "aws",
        service: "lambda",
        resource: "codesigningconfig",
      },
    });
  }
  /**
   * The CodeSigningConfigId getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get CodeSigningConfigId(): Required<AWSCodeSigningConfigOutputs>["CodeSigningConfigId"] {
    const value: Required<AWSCodeSigningConfigOutputs>["CodeSigningConfigId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "CodeSigningConfigId",
        Schema.requiredKey(
          AWSCodeSigningConfigOutputsSchema.fields.CodeSigningConfigId,
        ),
      );
    return value;
  }
  /**
   * The CodeSigningConfigArn getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get CodeSigningConfigArn(): Required<AWSCodeSigningConfigOutputs>["CodeSigningConfigArn"] {
    const value: Required<AWSCodeSigningConfigOutputs>["CodeSigningConfigArn"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "CodeSigningConfigArn",
        Schema.requiredKey(
          AWSCodeSigningConfigOutputsSchema.fields.CodeSigningConfigArn,
        ),
      );
    return value;
  }
  /**
   * The output method lets a dependent declaration select one field before
   * its value exists. Apply reads that field from the current resource
   * instance and validates it as a decoded value.
   *
   * @see refs/effect/packages/effect/src/Schema.ts (toType)
   */
  output<Name extends keyof typeof AWSCodeSigningConfigOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSCodeSigningConfigOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSCodeSigningConfigDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSCodeSigningConfigDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSCodeSigningConfigResource<Props> {
  const resource: AWSCodeSigningConfigResource<Props> =
    new AWSCodeSigningConfigResource<Props>(key, props, binding);
  return resource;
}

export const AWSCodeSigningConfig = Effect.fn("AWSCodeSigningConfig")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    props: AWSCodeSigningConfigProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const key: ResourceKey = { logicalId: input.logicalId };
    const declaration = yield* graph.resource(key);
    const props = yield* Schema.decodeEffect(AWSCodeSigningConfigPropsSchema)(
      input.props,
    );
    yield* declaration.registerEntity(AWSCodeSigningConfigResourceTypeSchema, {
      propsSchema: AWSCodeSigningConfigPropsSchema,
      retainOnDelete: input.retainOnDelete,
      requestSchema: AWSCodeSigningConfigRequestSchema,
      outputsSchema: AWSCodeSigningConfigOutputsSchema,
      props,
    });
    const resource: AWSCodeSigningConfigResource =
      createAWSCodeSigningConfigDeclaration(key, props, declaration.outputs);
    return resource;
  },
);
