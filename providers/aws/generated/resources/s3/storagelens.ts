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
  new globalThis.RegExp("^[a-zA-Z0-9\\-_.]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^(?!aws:.*)[a-zA-Z0-9\\s_\\.\\/=\\+\\-@:]+$", "u"),
);

const AdvancedDataProtectionMetrics = Schema.Struct({
  IsEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Specifies whether advanced data protection metrics are enabled or disabled.",
    }),
  ),
}).annotate({
  description: "Enables advanced data protection metrics.",
  identifier: "AdvancedDataProtectionMetrics",
});

const StorageLensGroupArn = Schema.String.annotate({
  description: "The ARN for the Amazon S3 Storage Lens Group configuration.",
  identifier: "StorageLensGroupArn",
});

const StorageLensGroupSelectionCriteria = Schema.Struct({
  Exclude: Schema.optionalKey(
    Schema.Array(StorageLensGroupArn).check(Schema.isUnique()),
  ),
  Include: Schema.optionalKey(
    Schema.Array(StorageLensGroupArn).check(Schema.isUnique()),
  ),
}).annotate({
  description: "Selection criteria for Storage Lens Group level metrics",
  identifier: "StorageLensGroupSelectionCriteria",
});

const StorageLensGroupLevel = Schema.Struct({
  StorageLensGroupSelectionCriteria: Schema.optionalKey(
    StorageLensGroupSelectionCriteria,
  ),
}).annotate({
  description:
    "Specifies the details of Amazon S3 Storage Lens Group configuration.",
  identifier: "StorageLensGroupLevel",
});

const ActivityMetrics = Schema.Struct({
  IsEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Specifies whether activity metrics are enabled or disabled.",
    }),
  ),
}).annotate({
  description: "Enables activity metrics.",
  identifier: "ActivityMetrics",
});

const AdvancedPerformanceMetrics = Schema.Struct({
  IsEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Specifies whether the Advanced Performance Metrics is enabled or disabled.",
    }),
  ),
}).annotate({
  description: "Advanced Performance Metrics.",
  identifier: "AdvancedPerformanceMetrics",
});

const SelectionCriteria = Schema.Struct({
  Delimiter: Schema.optionalKey(
    Schema.String.annotate({
      description: "Delimiter to divide S3 key into hierarchy of prefixes.",
    }),
  ),
  MaxDepth: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Max depth of prefixes of S3 key that Amazon S3 Storage Lens will analyze.",
    }).check(Schema.isInt()),
  ),
  MinStorageBytesPercentage: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The minimum storage bytes threshold for the prefixes to be included in the analysis.",
    }).check(Schema.isFinite()),
  ),
}).annotate({
  description: "Selection criteria for prefix-level metrics.",
  identifier: "SelectionCriteria",
});

const PrefixLevelStorageMetrics = Schema.Struct({
  IsEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Specifies whether prefix-level storage metrics are enabled or disabled.",
    }),
  ),
  SelectionCriteria: Schema.optionalKey(SelectionCriteria),
}).annotate({ identifier: "PrefixLevelStorageMetrics" });

const PrefixLevel = Schema.Struct({
  StorageMetrics: PrefixLevelStorageMetrics,
}).annotate({
  description: "Prefix-level metrics configurations.",
  identifier: "PrefixLevel",
});

const AdvancedCostOptimizationMetrics = Schema.Struct({
  IsEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Specifies whether advanced cost optimization metrics are enabled or disabled.",
    }),
  ),
}).annotate({
  description: "Enables advanced cost optimization metrics.",
  identifier: "AdvancedCostOptimizationMetrics",
});

const DetailedStatusCodesMetrics = Schema.Struct({
  IsEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Specifies whether detailed status codes metrics are enabled or disabled.",
    }),
  ),
}).annotate({
  description: "Enables detailed status codes metrics.",
  identifier: "DetailedStatusCodesMetrics",
});

const BucketLevel = Schema.Struct({
  AdvancedDataProtectionMetrics: Schema.optionalKey(
    AdvancedDataProtectionMetrics,
  ),
  PrefixLevel: Schema.optionalKey(PrefixLevel),
  ActivityMetrics: Schema.optionalKey(ActivityMetrics),
  AdvancedPerformanceMetrics: Schema.optionalKey(AdvancedPerformanceMetrics),
  AdvancedCostOptimizationMetrics: Schema.optionalKey(
    AdvancedCostOptimizationMetrics,
  ),
  DetailedStatusCodesMetrics: Schema.optionalKey(DetailedStatusCodesMetrics),
}).annotate({
  description: "Bucket-level metrics configurations.",
  identifier: "BucketLevel",
});

const AccountLevel = Schema.Struct({
  AdvancedDataProtectionMetrics: Schema.optionalKey(
    AdvancedDataProtectionMetrics,
  ),
  StorageLensGroupLevel: Schema.optionalKey(StorageLensGroupLevel),
  ActivityMetrics: Schema.optionalKey(ActivityMetrics),
  AdvancedPerformanceMetrics: Schema.optionalKey(AdvancedPerformanceMetrics),
  BucketLevel: BucketLevel,
  AdvancedCostOptimizationMetrics: Schema.optionalKey(
    AdvancedCostOptimizationMetrics,
  ),
  DetailedStatusCodesMetrics: Schema.optionalKey(DetailedStatusCodesMetrics),
}).annotate({
  description: "Account-level metrics configurations.",
  identifier: "AccountLevel",
});

const Arn = Schema.String.annotate({
  description: "The Amazon Resource Name (ARN) of the specified resource.",
  identifier: "Arn",
});

const BucketsAndRegions = Schema.Struct({
  Regions: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({ description: "An AWS Region." }),
    ).check(Schema.isUnique()),
  ),
  Buckets: Schema.optionalKey(Schema.Array(Arn).check(Schema.isUnique())),
}).annotate({
  description:
    "S3 buckets and Regions to include/exclude in the Amazon S3 Storage Lens configuration.",
  identifier: "BucketsAndRegions",
});

const AwsOrg = Schema.Struct({ Arn: Arn }).annotate({
  description:
    "The AWS Organizations ARN to use in the Amazon S3 Storage Lens configuration.",
  identifier: "AwsOrg",
});

const Id = Schema.String.annotate({
  description:
    "The ID that identifies the Amazon S3 Storage Lens configuration.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(64),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_.]+$",
    identifier: "Id",
  }),
);

const SSEKMS = Schema.Struct({
  KeyId: Schema.String.annotate({
    description: "The ARN of the KMS key to use for encryption.",
  }),
}).annotate({
  description: "AWS KMS server-side encryption.",
  identifier: "SSEKMS",
});

const Encryption = Schema.Union(
  [
    Schema.Struct({
      SSES3: Schema.Record(Schema.String, Schema.Never).annotate({
        description: "S3 default server-side encryption.",
      }),
    }).annotate({
      description:
        "Configures the server-side encryption for Amazon S3 Storage Lens report files with either S3-managed keys (SSE-S3) or KMS-managed keys (SSE-KMS).",
    }),
    Schema.Struct({ SSEKMS: SSEKMS }).annotate({
      description:
        "Configures the server-side encryption for Amazon S3 Storage Lens report files with either S3-managed keys (SSE-S3) or KMS-managed keys (SSE-KMS).",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "Encryption" });

const StorageLensTableDestination = Schema.Struct({
  IsEnabled: Schema.Boolean.annotate({
    description:
      "Specifies whether the export to S3 Tables is enabled or disabled.",
  }),
  Encryption: Schema.optionalKey(Encryption),
}).annotate({
  description:
    "S3 Tables destination settings for the Amazon S3 Storage Lens metrics export.",
  identifier: "StorageLensTableDestination",
});

const ResourceInputAlternatives = Schema.Literals(["CSV", "Parquet"]).annotate({
  description:
    "Specifies the file format to use when exporting Amazon S3 Storage Lens metrics export.",
});

const S3BucketDestination = Schema.Struct({
  OutputSchemaVersion: Schema.Literal("V_1").annotate({
    description:
      "The version of the output schema to use when exporting Amazon S3 Storage Lens metrics.",
  }),
  Format: ResourceInputAlternatives,
  AccountId: Schema.String.annotate({
    description: "The AWS account ID that owns the destination S3 bucket.",
  }),
  Prefix: Schema.optionalKey(
    Schema.String.annotate({
      description: "The prefix to use for Amazon S3 Storage Lens export.",
    }),
  ),
  Encryption: Schema.optionalKey(Encryption),
  Arn: Schema.Union([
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
        "The ARN of the bucket to which Amazon S3 Storage Lens exports will be placed.",
    }),
  ]),
}).annotate({
  description:
    "S3 bucket destination settings for the Amazon S3 Storage Lens metrics export.",
  identifier: "S3BucketDestination",
});

const CloudWatchMetrics = Schema.Struct({
  IsEnabled: Schema.Boolean.annotate({
    description:
      "Specifies whether CloudWatch metrics are enabled or disabled.",
  }),
}).annotate({
  description:
    "CloudWatch metrics settings for the Amazon S3 Storage Lens metrics export.",
  identifier: "CloudWatchMetrics",
});

const DataExport = Schema.Struct({
  StorageLensTableDestination: Schema.optionalKey(StorageLensTableDestination),
  S3BucketDestination: Schema.optionalKey(S3BucketDestination),
  CloudWatchMetrics: Schema.optionalKey(CloudWatchMetrics),
}).annotate({
  description:
    "Specifies how Amazon S3 Storage Lens metrics should be exported.",
  identifier: "DataExport",
});

const S3BucketDestination_1 = Schema.Struct({
  OutputSchemaVersion: Schema.Literal("V_1").annotate({
    description:
      "The version of the output schema to use when exporting Amazon S3 Storage Lens metrics.",
  }),
  Format: ResourceInputAlternatives,
  AccountId: Schema.String.annotate({
    description: "The AWS account ID that owns the destination S3 bucket.",
  }),
  Prefix: Schema.optionalKey(
    Schema.String.annotate({
      description: "The prefix to use for Amazon S3 Storage Lens export.",
    }),
  ),
  Encryption: Schema.optionalKey(Encryption),
  Arn: Schema.Union([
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
        "The ARN of the bucket to which Amazon S3 Storage Lens exports will be placed.",
    }),
  ]),
}).annotate({
  description:
    "S3 bucket destination settings for the Amazon S3 Storage Lens metrics export.",
  identifier: "S3BucketDestination_1",
});

const StorageLensExpandedPrefixesDataExport = Schema.Struct({
  StorageLensTableDestination: Schema.optionalKey(StorageLensTableDestination),
  S3BucketDestination: Schema.optionalKey(S3BucketDestination_1),
}).annotate({
  description: "Expanded Prefixes Data Export.",
  identifier: "StorageLensExpandedPrefixesDataExport",
});

const StorageLensConfiguration = Schema.Struct({
  AccountLevel: AccountLevel,
  Exclude: Schema.optionalKey(BucketsAndRegions),
  IsEnabled: Schema.Boolean.annotate({
    description:
      "Specifies whether the Amazon S3 Storage Lens configuration is enabled or disabled.",
  }),
  Include: Schema.optionalKey(BucketsAndRegions),
  PrefixDelimiter: Schema.optionalKey(
    Schema.String.annotate({
      description: "The delimiter to divide S3 key into hierarchy of prefixes.",
    }),
  ),
  AwsOrg: Schema.optionalKey(AwsOrg),
  Id: Id,
  DataExport: Schema.optionalKey(DataExport),
  ExpandedPrefixesDataExport: Schema.optionalKey(
    StorageLensExpandedPrefixesDataExport,
  ),
}).annotate({
  description: "Specifies the details of Amazon S3 Storage Lens configuration.",
  identifier: "StorageLensConfiguration",
});

const Tag = Schema.Struct({
  Value: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_2,
  ),
  Key: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(127),
    resourcePattern_2,
  ),
}).annotate({ identifier: "Tag" });

const ResourceInputItems = Schema.Array(Tag)
  .annotate({
    description:
      "A set of tags (key-value pairs) for this Amazon S3 Storage Lens configuration.",
  })
  .check(Schema.isMaxLength(50), Schema.isUnique());

const StorageLensConfiguration_1 = Schema.Struct({
  Id: Id,
  StorageLensArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ARN for the Amazon S3 Storage Lens configuration.",
    }),
  ),
}).annotate({
  description: "Specifies the details of Amazon S3 Storage Lens configuration.",
  identifier: "StorageLensConfiguration_1",
});

const S3BucketDestination_2 = Schema.Struct({
  OutputSchemaVersion: Schema.Literal("V_1").annotate({
    description:
      "The version of the output schema to use when exporting Amazon S3 Storage Lens metrics.",
  }),
  Format: ResourceInputAlternatives,
  AccountId: Schema.String.annotate({
    description: "The AWS account ID that owns the destination S3 bucket.",
  }),
  Prefix: Schema.optionalKey(
    Schema.String.annotate({
      description: "The prefix to use for Amazon S3 Storage Lens export.",
    }),
  ),
  Encryption: Schema.optionalKey(Encryption),
  Arn: Schema.String.annotate({
    description:
      "The ARN of the bucket to which Amazon S3 Storage Lens exports will be placed.",
  }),
}).annotate({
  description:
    "S3 bucket destination settings for the Amazon S3 Storage Lens metrics export.",
  identifier: "S3BucketDestination_2",
});

const DataExport_1 = Schema.Struct({
  StorageLensTableDestination: Schema.optionalKey(StorageLensTableDestination),
  S3BucketDestination: Schema.optionalKey(S3BucketDestination_2),
  CloudWatchMetrics: Schema.optionalKey(CloudWatchMetrics),
}).annotate({
  description:
    "Specifies how Amazon S3 Storage Lens metrics should be exported.",
  identifier: "DataExport_1",
});

const StorageLensExpandedPrefixesDataExport_1 = Schema.Struct({
  StorageLensTableDestination: Schema.optionalKey(StorageLensTableDestination),
  S3BucketDestination: Schema.optionalKey(S3BucketDestination_2),
}).annotate({
  description: "Expanded Prefixes Data Export.",
  identifier: "StorageLensExpandedPrefixesDataExport_1",
});

const StorageLensConfiguration_2 = Schema.Struct({
  AccountLevel: AccountLevel,
  Exclude: Schema.optionalKey(BucketsAndRegions),
  IsEnabled: Schema.Boolean.annotate({
    description:
      "Specifies whether the Amazon S3 Storage Lens configuration is enabled or disabled.",
  }),
  Include: Schema.optionalKey(BucketsAndRegions),
  PrefixDelimiter: Schema.optionalKey(
    Schema.String.annotate({
      description: "The delimiter to divide S3 key into hierarchy of prefixes.",
    }),
  ),
  AwsOrg: Schema.optionalKey(AwsOrg),
  Id: Id,
  DataExport: Schema.optionalKey(DataExport_1),
  ExpandedPrefixesDataExport: Schema.optionalKey(
    StorageLensExpandedPrefixesDataExport_1,
  ),
}).annotate({
  description: "Specifies the details of Amazon S3 Storage Lens configuration.",
  identifier: "StorageLensConfiguration_2",
});

export type AWSStorageLensProps = typeof AWSStorageLensPropsSchema.Type;

export const AWSStorageLensResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "s3",
    resource: "storagelens",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["StorageLensConfiguration", "Id"]],
    },
    primaryIdentifier: ["/properties/StorageLensConfiguration/Id"],
  },
);

export const AWSStorageLensPropsSchema = annotateResourceSchema(
  Schema.Struct({
    StorageLensConfiguration: StorageLensConfiguration,
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSStorageLensResourceSchema,
);

export type AWSStorageLensOutputs = typeof AWSStorageLensOutputsSchema.Type;

export const AWSStorageLensOutputsSchema = Schema.Struct({
  StorageLensConfiguration: StorageLensConfiguration_1,
});

export type AWSStorageLensRequest = typeof AWSStorageLensRequestSchema.Type;

export const AWSStorageLensRequestSchema = Schema.Struct({
  StorageLensConfiguration: StorageLensConfiguration_2,
  Tags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSStorageLensResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSStorageLensResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("s3"),
  resource: Schema.tag("storagelens"),
});

/**
 * The AWSStorageLensResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSStorageLensResource<
  Props = AWSStorageLensProps,
> extends ResourceDeclaration<
  typeof AWSStorageLensResourceTypeSchema.Type,
  Props
> {
  /**
   * The StorageLensConfiguration getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StorageLensConfiguration() {
    return this.readOutput(
      "StorageLensConfiguration",
      AWSStorageLensOutputsSchema.fields.StorageLensConfiguration,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSStorageLensOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSStorageLensOutputsSchema.fields, name);
  }
}

/**
 * The createAWSStorageLensDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSStorageLensDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSStorageLensResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSStorageLensResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSStorageLensResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSStorageLensResource(fields);
}

/**
 * The AWSStorageLens function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSStorageLens = Effect.fn("AWSStorageLens")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSStorageLensProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSStorageLensPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSStorageLensResourceTypeSchema,
    {
      propsSchema: AWSStorageLensPropsSchema,
      requestSchema: AWSStorageLensRequestSchema,
      outputsSchema: AWSStorageLensOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSStorageLensResource = createAWSStorageLensDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
