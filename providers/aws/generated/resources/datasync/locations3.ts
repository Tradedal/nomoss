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
    "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):iam::[0-9]{12}:role\\/.*$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9\\s+=._:/-]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9\\s+=._:@/-]+$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):s3:[a-z\\-0-9]*:[0-9]*:.*$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[\\p{L}\\p{M}\\p{Z}\\p{S}\\p{N}\\p{P}\\p{C}]*$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location\\/loc-[0-9a-z]{17}$",
    "u",
  ),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("^(efs|nfs|s3|smb|fsxw):\\/\\/[a-zA-Z0-9.\\-/]+$", "u"),
);

const S3Config = Schema.Struct({
  BucketAccessRoleArn: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("iam"),
          resource: Schema.Literal("role"),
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
      description: "The ARN of the IAM role of the Amazon S3 bucket.",
    }).check(Schema.isMaxCodePoints(2048), resourcePattern_1),
  ]),
}).annotate({
  description:
    "The Amazon Resource Name (ARN) of the AWS IAM role that is used to access an Amazon S3 bucket.",
  identifier: "S3Config",
});

const ResourceInputAlternatives = Schema.Literals([
  "STANDARD",
  "STANDARD_IA",
  "ONEZONE_IA",
  "INTELLIGENT_TIERING",
  "GLACIER",
  "GLACIER_INSTANT_RETRIEVAL",
  "DEEP_ARCHIVE",
]).annotate({
  description:
    "The Amazon S3 storage class you want to store your files in when this location is used as a task destination.",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description: "The key for an AWS resource tag.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_2,
  ),
  Value: Schema.String.annotate({
    description: "The value for an AWS resource tag.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_3,
  ),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputItems = Schema.Array(Tag)
  .annotate({
    description: "An array of key-value pairs to apply to this resource.",
  })
  .check(Schema.isMaxLength(50), Schema.isUnique());

const S3Config_1 = Schema.Struct({
  BucketAccessRoleArn: Schema.String.annotate({
    description: "The ARN of the IAM role of the Amazon S3 bucket.",
  }).check(Schema.isMaxCodePoints(2048), resourcePattern_1),
}).annotate({
  description:
    "The Amazon Resource Name (ARN) of the AWS IAM role that is used to access an Amazon S3 bucket.",
  identifier: "S3Config_1",
});

export type AWSLocationS3Props = typeof AWSLocationS3PropsSchema.Type;

export const AWSLocationS3ResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "datasync",
  resource: "locations3",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["S3BucketArn"]],
  },
  primaryIdentifier: ["/properties/LocationArn"],
});

export const AWSLocationS3PropsSchema = annotateResourceSchema(
  Schema.Struct({
    S3Config: S3Config,
    S3BucketArn: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("s3"),
              resource: Schema.Literal("bucket"),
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
          description:
            "The Amazon Resource Name (ARN) of the Amazon S3 bucket.",
        }).check(Schema.isMaxCodePoints(156), resourcePattern_4),
      ]),
    ),
    Subdirectory: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "A subdirectory in the Amazon S3 bucket. This subdirectory in Amazon S3 is used to read data from the S3 source location or write data to the S3 destination.",
      }).check(Schema.isMaxCodePoints(1024), resourcePattern_5),
    ),
    S3StorageClass: Schema.optionalKey(ResourceInputAlternatives),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSLocationS3ResourceSchema,
);

export type AWSLocationS3Outputs = typeof AWSLocationS3OutputsSchema.Type;

export const AWSLocationS3OutputsSchema = Schema.Struct({
  LocationArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the Amazon S3 bucket location.",
    }).check(Schema.isMaxCodePoints(128), resourcePattern_6),
  ),
  LocationUri: Schema.optionalKey(
    Schema.String.annotate({
      description: "The URL of the S3 location that was described.",
    }).check(Schema.isMaxCodePoints(4356), resourcePattern_7),
  ),
});

export type AWSLocationS3Request = typeof AWSLocationS3RequestSchema.Type;

export const AWSLocationS3RequestSchema = Schema.Struct({
  S3Config: S3Config_1,
  S3BucketArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the Amazon S3 bucket.",
    }).check(Schema.isMaxCodePoints(156), resourcePattern_4),
  ),
  Subdirectory: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A subdirectory in the Amazon S3 bucket. This subdirectory in Amazon S3 is used to read data from the S3 source location or write data to the S3 destination.",
    }).check(Schema.isMaxCodePoints(1024), resourcePattern_5),
  ),
  S3StorageClass: Schema.optionalKey(ResourceInputAlternatives),
  Tags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSLocationS3ResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSLocationS3ResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("datasync"),
  resource: Schema.tag("locations3"),
});

/**
 * The AWSLocationS3Resource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSLocationS3Resource<
  Props = AWSLocationS3Props,
> extends ResourceDeclaration<
  typeof AWSLocationS3ResourceTypeSchema.Type,
  Props
> {
  /**
   * The LocationArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LocationArn() {
    return this.readOutput(
      "LocationArn",
      Schema.requiredKey(AWSLocationS3OutputsSchema.fields.LocationArn),
    );
  }
  /**
   * The LocationUri getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LocationUri() {
    return this.readOutput(
      "LocationUri",
      Schema.requiredKey(AWSLocationS3OutputsSchema.fields.LocationUri),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSLocationS3OutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSLocationS3OutputsSchema.fields, name);
  }
}

/**
 * The createAWSLocationS3Declaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSLocationS3Declaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSLocationS3ResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSLocationS3Resource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSLocationS3ResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSLocationS3Resource(fields);
}

/**
 * The AWSLocationS3 function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSLocationS3 = Effect.fn("AWSLocationS3")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSLocationS3Props;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSLocationS3PropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSLocationS3ResourceTypeSchema,
    {
      propsSchema: AWSLocationS3PropsSchema,
      requestSchema: AWSLocationS3RequestSchema,
      outputsSchema: AWSLocationS3OutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSLocationS3Resource = createAWSLocationS3Declaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
