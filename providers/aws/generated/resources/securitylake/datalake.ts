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
  new globalThis.RegExp(
    "^(us(-gov)?|af|ap|ca|eu|me|sa)-(central|north|(north(?:east|west))|south|south(?:east|west)|east|west)-\\d+$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^arn:.*$", "u"),
);

const EncryptionConfiguration = Schema.Struct({
  KmsKeyId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The id of KMS encryption key used by Amazon Security Lake to encrypt the Security Lake object.",
    }),
  ),
}).annotate({
  description: "Provides encryption details of Amazon Security Lake object.",
  identifier: "EncryptionConfiguration",
});

const Days = Schema.Number.annotate({
  description:
    "Number of days before data expires in the Amazon Security Lake object.",
}).check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1).annotate({
    expected: "a value greater than or equal to 1",
    identifier: "Days",
  }),
);

const Expiration = Schema.Struct({ Days: Schema.optionalKey(Days) }).annotate({
  description:
    "Provides data expiration details of Amazon Security Lake object.",
  identifier: "Expiration",
});

const Transitions = Schema.Struct({
  Days: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Number of days before data transitions to a different S3 Storage Class in the Amazon Security Lake object.",
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
  ),
  StorageClass: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The range of storage classes that you can choose from based on the data access, resiliency, and cost requirements of your workloads.",
    }),
  ),
}).annotate({ identifier: "Transitions" });

const LifecycleConfiguration = Schema.Struct({
  Expiration: Schema.optionalKey(Expiration),
  Transitions: Schema.optionalKey(
    Schema.Array(Transitions).annotate({
      description:
        "Provides data storage transition details of Amazon Security Lake object.",
    }),
  ),
}).annotate({
  description: "Provides lifecycle details of Amazon Security Lake object.",
  identifier: "LifecycleConfiguration",
});

const Regions = Schema.Array(Schema.String.check(resourcePattern_1))
  .annotate({
    description:
      "Replication enables automatic, asynchronous copying of objects across Amazon S3 buckets. Amazon S3 buckets that are configured for object replication can be owned by the same AWS account or by different accounts. You can replicate objects to a single destination bucket or to multiple destination buckets. The destination buckets can be in different AWS Regions or within the same Region as the source bucket.",
  })
  .check(
    Schema.isUnique().annotate({
      expected: "an array with unique items",
      identifier: "Regions",
    }),
  );

const ReplicationConfiguration = Schema.Struct({
  Regions: Schema.optionalKey(Regions),
  RoleArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Replication settings for the Amazon S3 buckets. This parameter uses the AWS Identity and Access Management (IAM) role you created that is managed by Security Lake, to ensure the replication setting is correct.",
    }).check(resourcePattern_2),
  ),
}).annotate({
  description: "Provides replication details of Amazon Security Lake object.",
  identifier: "ReplicationConfiguration",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, `_`, `.`, `/`, `=`, `+`, and `-`.",
  }),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 characters in length.",
  }),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  EncryptionConfiguration: Schema.optionalKey(EncryptionConfiguration),
  LifecycleConfiguration: Schema.optionalKey(LifecycleConfiguration),
  ReplicationConfiguration: Schema.optionalKey(ReplicationConfiguration),
  MetaStoreManagerRoleArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) used to index AWS Glue table partitions that are generated by the ingestion and normalization of AWS log sources and custom sources.",
    }).check(resourcePattern_2),
  ),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type AWSDataLakeProps = typeof AWSDataLakePropsSchema.Type;

export const AWSDataLakeResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "securitylake",
  resource: "datalake",
  operation: "create",
  stateSecretOutputKeys: [],
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSDataLakePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSDataLakeResourceSchema,
);

export type AWSDataLakeOutputs = typeof AWSDataLakeOutputsSchema.Type;

export const AWSDataLakeOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) created by you to provide to the subscriber.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1011)),
  ),
  S3BucketArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ARN for the Amazon Security Lake Amazon S3 bucket.",
    }),
  ),
});

export type AWSDataLakeRequest = typeof AWSDataLakeRequestSchema.Type;

export const AWSDataLakeRequestSchema = ResourceInputProperties;

/**
 * The AWSDataLakeResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDataLakeResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("securitylake"),
  resource: Schema.tag("datalake"),
});

/**
 * The AWSDataLakeResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDataLakeResource<
  Props = AWSDataLakeProps,
> extends ResourceDeclaration<
  typeof AWSDataLakeResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSDataLakeOutputsSchema.fields.Arn),
    );
  }
  /**
   * The S3BucketArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get S3BucketArn() {
    return this.readOutput(
      "S3BucketArn",
      Schema.requiredKey(AWSDataLakeOutputsSchema.fields.S3BucketArn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDataLakeOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSDataLakeOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDataLakeDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDataLakeDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDataLakeResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDataLakeResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDataLakeResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDataLakeResource(fields);
}

/**
 * The AWSDataLake function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDataLake = Effect.fn("AWSDataLake")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSDataLakeProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSDataLakePropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSDataLakeResourceTypeSchema,
    {
      propsSchema: AWSDataLakePropsSchema,
      requestSchema: AWSDataLakeRequestSchema,
      outputsSchema: AWSDataLakeOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSDataLakeResource = createAWSDataLakeDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
