// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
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
interface AllowedPublishers {
  readonly SigningProfileVersionArns: globalThis.ReadonlyArray<
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "signer";
        readonly resource: "signingprofile";
      }>
    | string
  >;
}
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
        Schema.isMinCodePoints(12).annotate({
          expected: "a string with at least 12 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        )
        .check(
          resourcePattern_1.annotate({
            expected:
              "a string matching the RegExp arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-])+:((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1})?:(\\d{12})?:(.*)",
          }),
        ),
    ]),
  )
    .annotate({ description: "List of Signing profile version Arns" })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(20).annotate({
        expected: "a value with a length of at most 20",
      }),
    ),
}).annotate({
  description:
    "When the CodeSigningConfig is later on attached to a function, the function code will be expected to be signed by profiles from this list",
  identifier: "AllowedPublishers",
});
interface CodeSigningPolicies {
  readonly UntrustedArtifactOnDeployment: "Warn" | "Enforce";
}
const CodeSigningPolicies = Schema.Struct({
  UntrustedArtifactOnDeployment: Schema.Literals(["Warn", "Enforce"]).annotate({
    description:
      "Indicates how Lambda operations involve updating the code artifact will operate. Default to Warn if not provided",
  }),
}).annotate({
  description: "Policies to control how to act if a signature is invalid",
  identifier: "CodeSigningPolicies",
});
interface Tag {
  readonly Key: string;
  readonly Value?: string;
}
const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  Value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
    })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
  ),
}).annotate({ identifier: "Tag" });
type ResourceInputItems = globalThis.ReadonlyArray<Tag>;
const ResourceInputItems = Schema.Array(Tag)
  .annotate({
    description: "A list of tags to apply to CodeSigningConfig resource",
  })
  .check(
    Schema.isUnique().annotate({ expected: "an array with unique items" }),
  );
interface AllowedPublishers_1 {
  readonly SigningProfileVersionArns: globalThis.ReadonlyArray<string>;
}
const AllowedPublishers_1 = Schema.Struct({
  SigningProfileVersionArns: Schema.Array(
    Schema.String.check(
      Schema.isMinCodePoints(12).annotate({
        expected: "a string with at least 12 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        resourcePattern_1.annotate({
          expected:
            "a string matching the RegExp arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-])+:((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1})?:(\\d{12})?:(.*)",
        }),
      ),
  )
    .annotate({ description: "List of Signing profile version Arns" })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(20).annotate({
        expected: "a value with a length of at most 20",
      }),
    ),
}).annotate({
  description:
    "When the CodeSigningConfig is later on attached to a function, the function code will be expected to be signed by profiles from this list",
  identifier: "AllowedPublishers_1",
});
export interface AWSCodeSigningConfigProps {
  readonly Description?: string;
  readonly AllowedPublishers: AllowedPublishers;
  readonly CodeSigningPolicies?: CodeSigningPolicies;
  readonly Tags?: ResourceInputItems;
}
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
      })
        .check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
        )
        .check(
          Schema.isMaxCodePoints(256).annotate({
            expected: "a string with at most 256 code points",
          }),
        ),
    ),
    AllowedPublishers: AllowedPublishers,
    CodeSigningPolicies: Schema.optionalKey(CodeSigningPolicies),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSCodeSigningConfigResourceSchema,
);
export interface AWSCodeSigningConfigOutputs {
  readonly CodeSigningConfigId?: string;
  readonly CodeSigningConfigArn?: string;
}
export const AWSCodeSigningConfigOutputsSchema = Schema.Struct({
  CodeSigningConfigId: Schema.optionalKey(
    Schema.String.annotate({
      description: "A unique identifier for CodeSigningConfig resource",
    }).check(
      resourcePattern_2.annotate({
        expected: "a string matching the RegExp csc-[a-zA-Z0-9-_\\.]{17}",
      }),
    ),
  ),
  CodeSigningConfigArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "A unique Arn for CodeSigningConfig resource",
    }).check(
      resourcePattern_3.annotate({
        expected:
          "a string matching the RegExp arn:(aws[a-zA-Z-]*)?:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:code-signing-config:csc-[a-z0-9]{17}",
      }),
    ),
  ),
});
export interface AWSCodeSigningConfigRequest {
  readonly Description?: string;
  readonly AllowedPublishers: AllowedPublishers_1;
  readonly CodeSigningPolicies?: CodeSigningPolicies;
  readonly Tags?: ResourceInputItems;
}
export const AWSCodeSigningConfigRequestSchema = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "A description of the CodeSigningConfig",
    })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
  ),
  AllowedPublishers: AllowedPublishers_1,
  CodeSigningPolicies: Schema.optionalKey(CodeSigningPolicies),
  Tags: Schema.optionalKey(ResourceInputItems),
});
/**
 * The AWSCodeSigningConfigRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSCodeSigningConfigRelationshipIssues = [];
export const AWSCodeSigningConfigResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("lambda"),
  resource: Schema.Literal("codesigningconfig"),
});
/**
 * The AWSCodeSigningConfigResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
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
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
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
/**
 * The AWSCodeSigningConfig resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSCodeSigningConfig = Effect.fn("AWSCodeSigningConfig")(
  function* (input: { logicalId: string; props: AWSCodeSigningConfigProps }) {
    const graph = yield* ResourceGraphBuilder;
    const key: ResourceKey = { logicalId: input.logicalId };
    const declaration = yield* graph.resource(key);
    const props = yield* Schema.decodeEffect(AWSCodeSigningConfigPropsSchema)(
      input.props,
    );
    yield* declaration.registerEntity(AWSCodeSigningConfigResourceTypeSchema, {
      propsSchema: AWSCodeSigningConfigPropsSchema,
      requestSchema: AWSCodeSigningConfigRequestSchema,
      outputsSchema: AWSCodeSigningConfigOutputsSchema,
      props,
    });
    const resource: AWSCodeSigningConfigResource =
      createAWSCodeSigningConfigDeclaration(key, props, declaration.outputs);
    return resource;
  },
);
