// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceInputJson,
  ResourceInputJsonSchema,
  type ResourceKey,
  ResourceOutput,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

interface Tag {
  readonly Value: string;
  readonly Key: string;
}
const Tag = Schema.Struct({
  Value: Schema.String.annotate({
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
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});
type ResourceInputItems = globalThis.ReadonlyArray<Tag>;
const ResourceInputItems = Schema.Array(Tag)
  .annotate({
    description: "An array of key-value pairs to apply to this resource.",
  })
  .check(
    Schema.isUnique().annotate({ expected: "an array with unique items" }),
  );
export interface AWSReplicaKeyProps {
  readonly Description?: string;
  readonly PendingWindowInDays?: number;
  readonly KeyPolicy:
    | {
        readonly [x: string]: ResourceInputJson;
      }
    | string;
  readonly PrimaryKeyArn: string;
  readonly Enabled?: boolean;
  readonly Tags?: ResourceInputItems;
}
export const AWSReplicaKeyResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "kms",
  resource: "replicakey",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["PrimaryKeyArn"]],
  },
  primaryIdentifier: ["/properties/KeyId"],
});
export const AWSReplicaKeyPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "A description of the AWS KMS key. Use a description that helps you to distinguish this AWS KMS key from others in the account, such as its intended use.",
      })
        .check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
        )
        .check(
          Schema.isMaxCodePoints(8192).annotate({
            expected: "a string with at most 8192 code points",
          }),
        ),
    ),
    PendingWindowInDays: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "Specifies the number of days in the waiting period before AWS KMS deletes an AWS KMS key that has been removed from a CloudFormation stack. Enter a value between 7 and 30 days. The default value is 30 days.",
      })
        .check(Schema.isInt().annotate({ expected: "an integer" }))
        .check(
          Schema.isGreaterThanOrEqualTo(7).annotate({
            expected: "a value greater than or equal to 7",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(30).annotate({
            expected: "a value less than or equal to 30",
          }),
        ),
    ),
    KeyPolicy: Schema.Union([
      Schema.Record(Schema.String, ResourceInputJsonSchema),
      Schema.String,
    ]).annotate({
      description:
        "The key policy that authorizes use of the AWS KMS key. The key policy must observe the following rules.",
    }),
    PrimaryKeyArn: Schema.String.annotate({
      description:
        "Identifies the primary AWS KMS key to create a replica of. Specify the Amazon Resource Name (ARN) of the AWS KMS key. You cannot specify an alias or key ID. For help finding the ARN, see Finding the Key ID and ARN in the AWS Key Management Service Developer Guide.",
    })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
    Enabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Specifies whether the AWS KMS key is enabled. Disabled AWS KMS keys cannot be used in cryptographic operations.",
      }),
    ),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSReplicaKeyResourceSchema,
);
export interface AWSReplicaKeyOutputs {
  readonly Arn?: string;
  readonly KeyId?: string;
}
export const AWSReplicaKeyOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String),
  KeyId: Schema.optionalKey(Schema.String),
});
export interface AWSReplicaKeyRequest {
  readonly Description?: string;
  readonly PendingWindowInDays?: number;
  readonly KeyPolicy:
    | {
        readonly [x: string]: Schema.Json;
      }
    | string;
  readonly PrimaryKeyArn: string;
  readonly Enabled?: boolean;
  readonly Tags?: ResourceInputItems;
}
export const AWSReplicaKeyRequestSchema = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A description of the AWS KMS key. Use a description that helps you to distinguish this AWS KMS key from others in the account, such as its intended use.",
    })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(8192).annotate({
          expected: "a string with at most 8192 code points",
        }),
      ),
  ),
  PendingWindowInDays: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Specifies the number of days in the waiting period before AWS KMS deletes an AWS KMS key that has been removed from a CloudFormation stack. Enter a value between 7 and 30 days. The default value is 30 days.",
    })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(7).annotate({
          expected: "a value greater than or equal to 7",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(30).annotate({
          expected: "a value less than or equal to 30",
        }),
      ),
  ),
  KeyPolicy: Schema.Union([
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
    Schema.String,
  ]).annotate({
    description:
      "The key policy that authorizes use of the AWS KMS key. The key policy must observe the following rules.",
  }),
  PrimaryKeyArn: Schema.String.annotate({
    description:
      "Identifies the primary AWS KMS key to create a replica of. Specify the Amazon Resource Name (ARN) of the AWS KMS key. You cannot specify an alias or key ID. For help finding the ARN, see Finding the Key ID and ARN in the AWS Key Management Service Developer Guide.",
  })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  Enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Specifies whether the AWS KMS key is enabled. Disabled AWS KMS keys cannot be used in cryptographic operations.",
    }),
  ),
  Tags: Schema.optionalKey(ResourceInputItems),
});
/**
 * The AWSReplicaKeyRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSReplicaKeyRelationshipIssues = [];
export const AWSReplicaKeyResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("kms"),
  resource: Schema.Literal("replicakey"),
});
/**
 * The AWSReplicaKeyResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSReplicaKeyResource<
  Props = AWSReplicaKeyProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "kms";
  readonly resource: "replicakey";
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
        service: "kms",
        resource: "replicakey",
      },
    });
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get Arn(): Required<AWSReplicaKeyOutputs>["Arn"] {
    const value: Required<AWSReplicaKeyOutputs>["Arn"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Arn",
        Schema.requiredKey(AWSReplicaKeyOutputsSchema.fields.Arn),
      );
    return value;
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get KeyId(): Required<AWSReplicaKeyOutputs>["KeyId"] {
    const value: Required<AWSReplicaKeyOutputs>["KeyId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "KeyId",
        Schema.requiredKey(AWSReplicaKeyOutputsSchema.fields.KeyId),
      );
    return value;
  }
  /**
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
   */
  output<Name extends keyof typeof AWSReplicaKeyOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSReplicaKeyOutputsSchema.fields[name]),
    );
  }
}
/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSReplicaKeyDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSReplicaKeyResource<Props> {
  const resource: AWSReplicaKeyResource<Props> =
    new AWSReplicaKeyResource<Props>(key, props, binding);
  return resource;
}
/**
 * The AWSReplicaKey resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSReplicaKey = Effect.fn("AWSReplicaKey")(function* (input: {
  logicalId: string;
  props: AWSReplicaKeyProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSReplicaKeyPropsSchema)(
    input.props,
  );
  yield* declaration.registerEntity(AWSReplicaKeyResourceTypeSchema, {
    propsSchema: AWSReplicaKeyPropsSchema,
    requestSchema: AWSReplicaKeyRequestSchema,
    outputsSchema: AWSReplicaKeyOutputsSchema,
    props,
  });
  const resource: AWSReplicaKeyResource = createAWSReplicaKeyDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});
