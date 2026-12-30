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
  new globalThis.RegExp("^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,63}", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^(https|s3):\\/\\/([^/]+)\\/?(.*)$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\t]*",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[a-z\\-]*:iam::\\d{12}:role\\/?[a-zA-Z_0-9+=,.@\\-_/]+$",
    "u",
  ),
);

const FeatureDefinition = Schema.Struct({
  FeatureName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_1,
  ),
  FeatureType: Schema.Literals(["Integral", "Fractional", "String"]),
}).annotate({ identifier: "FeatureDefinition" });

const ResourceInputItems = Schema.Array(FeatureDefinition)
  .annotate({ description: "An Array of Feature Definition" })
  .check(Schema.isMinLength(1), Schema.isMaxLength(2500));

const KmsKeyId = Schema.String.check(
  Schema.isMaxCodePoints(2048).annotate({
    expected: "a string with at most 2048 code points",
    identifier: "KmsKeyId",
  }),
);

const OnlineStoreSecurityConfig = Schema.Struct({
  KmsKeyId: Schema.optionalKey(KmsKeyId),
}).annotate({ identifier: "OnlineStoreSecurityConfig" });

const StorageType = Schema.Literals(["Standard", "InMemory"]).annotate({
  identifier: "StorageType",
});

const Unit = Schema.Literals([
  "Seconds",
  "Minutes",
  "Hours",
  "Days",
  "Weeks",
]).annotate({ description: "Unit of ttl configuration", identifier: "Unit" });

const Value = Schema.Number.annotate({
  description: "Value of ttl configuration",
}).check(
  Schema.isInt().annotate({ expected: "an integer", identifier: "Value" }),
);

const TtlDuration = Schema.Struct({
  Unit: Schema.optionalKey(Unit),
  Value: Schema.optionalKey(Value),
}).annotate({
  description: "TTL configuration of the feature group",
  identifier: "TtlDuration",
});

const ResourceInputProperties = Schema.Struct({
  SecurityConfig: Schema.optionalKey(OnlineStoreSecurityConfig),
  EnableOnlineStore: Schema.optionalKey(Schema.Boolean),
  StorageType: Schema.optionalKey(StorageType),
  TtlDuration: Schema.optionalKey(TtlDuration),
});

const S3StorageConfig = Schema.Struct({
  S3Uri: Schema.String.check(Schema.isMaxCodePoints(1024), resourcePattern_2),
  KmsKeyId: Schema.optionalKey(KmsKeyId),
}).annotate({ identifier: "S3StorageConfig" });

const DataCatalogConfig = Schema.Struct({
  TableName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_3,
  ),
  Catalog: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_3,
  ),
  Database: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_3,
  ),
}).annotate({ identifier: "DataCatalogConfig" });

const TableFormat = Schema.Literals(["Iceberg", "Glue"]).annotate({
  description:
    "Format for the offline store feature group. Iceberg is the optimal format for feature groups shared between offline and online stores.",
  identifier: "TableFormat",
});

const ResourceInputProperties_1 = Schema.Struct({
  S3StorageConfig: S3StorageConfig,
  DisableGlueTableCreation: Schema.optionalKey(Schema.Boolean),
  DataCatalogConfig: Schema.optionalKey(DataCatalogConfig),
  TableFormat: Schema.optionalKey(TableFormat),
});

const ThroughputMode = Schema.Literals(["OnDemand", "Provisioned"]).annotate({
  description: "Throughput mode configuration of the feature group",
  identifier: "ThroughputMode",
});

const ThroughputConfig = Schema.Struct({
  ThroughputMode: ThroughputMode,
  ProvisionedReadCapacityUnits: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "For provisioned feature groups with online store enabled, this indicates the read throughput you are billed for and can consume without throttling.",
    }).check(Schema.isInt()),
  ),
  ProvisionedWriteCapacityUnits: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "For provisioned feature groups, this indicates the write throughput you are billed for and can consume without throttling.",
    }).check(Schema.isInt()),
  ),
}).annotate({ identifier: "ThroughputConfig" });

const Tag = Schema.Struct({
  Value: Schema.String,
  Key: Schema.String,
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputItems_1 = Schema.Array(Tag)
  .annotate({
    description: "An array of key-value pair to apply to this resource.",
  })
  .check(Schema.isMaxLength(50));

export type AWSFeatureGroupProps = typeof AWSFeatureGroupPropsSchema.Type;

export const AWSFeatureGroupResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "sagemaker",
    resource: "featuregroup",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["FeatureGroupName"],
        ["RecordIdentifierFeatureName"],
        ["EventTimeFeatureName"],
        ["OnlineStoreConfig", "SecurityConfig"],
        ["OnlineStoreConfig", "EnableOnlineStore"],
        ["OnlineStoreConfig", "StorageType"],
        ["OfflineStoreConfig"],
        ["RoleArn"],
        ["Description"],
        ["Tags"],
      ],
    },
    primaryIdentifier: ["/properties/FeatureGroupName"],
  });

export const AWSFeatureGroupPropsSchema = annotateResourceSchema(
  Schema.Struct({
    FeatureGroupName: Schema.String.annotate({
      description: "The Name of the FeatureGroup.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_1,
    ),
    RecordIdentifierFeatureName: Schema.String.annotate({
      description: "The Record Identifier Feature Name.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_1,
    ),
    EventTimeFeatureName: Schema.String.annotate({
      description: "The Event Time Feature Name.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_1,
    ),
    FeatureDefinitions: ResourceInputItems,
    OnlineStoreConfig: Schema.optionalKey(ResourceInputProperties),
    OfflineStoreConfig: Schema.optionalKey(ResourceInputProperties_1),
    ThroughputConfig: Schema.optionalKey(ThroughputConfig),
    RoleArn: Schema.optionalKey(
      Schema.Union([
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
        Schema.String.annotate({ description: "Role Arn" }).check(
          Schema.isMinCodePoints(20),
          Schema.isMaxCodePoints(2048),
          resourcePattern_4,
        ),
      ]),
    ),
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description: "Description about the FeatureGroup.",
      }).check(Schema.isMaxCodePoints(128)),
    ),
    Tags: Schema.optionalKey(ResourceInputItems_1),
  }),
  AWSFeatureGroupResourceSchema,
);

export type AWSFeatureGroupOutputs = typeof AWSFeatureGroupOutputsSchema.Type;

export const AWSFeatureGroupOutputsSchema = Schema.Struct({
  CreationTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "A timestamp of FeatureGroup creation time.",
    }),
  ),
  FeatureGroupStatus: Schema.optionalKey(
    Schema.String.annotate({ description: "The status of the feature group." }),
  ),
  FeatureGroupName: Schema.String.annotate({
    description: "The Name of the FeatureGroup.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_1,
  ),
});

export type AWSFeatureGroupRequest = typeof AWSFeatureGroupRequestSchema.Type;

export const AWSFeatureGroupRequestSchema = Schema.Struct({
  FeatureGroupName: Schema.String.annotate({
    description: "The Name of the FeatureGroup.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_1,
  ),
  RecordIdentifierFeatureName: Schema.String.annotate({
    description: "The Record Identifier Feature Name.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_1,
  ),
  EventTimeFeatureName: Schema.String.annotate({
    description: "The Event Time Feature Name.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_1,
  ),
  FeatureDefinitions: ResourceInputItems,
  OnlineStoreConfig: Schema.optionalKey(ResourceInputProperties),
  OfflineStoreConfig: Schema.optionalKey(ResourceInputProperties_1),
  ThroughputConfig: Schema.optionalKey(ThroughputConfig),
  RoleArn: Schema.optionalKey(
    Schema.String.annotate({ description: "Role Arn" }).check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_4,
    ),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "Description about the FeatureGroup.",
    }).check(Schema.isMaxCodePoints(128)),
  ),
  Tags: Schema.optionalKey(ResourceInputItems_1),
});

/**
 * The AWSFeatureGroupResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSFeatureGroupResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("sagemaker"),
  resource: Schema.tag("featuregroup"),
});

/**
 * The AWSFeatureGroupResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSFeatureGroupResource<
  Props = AWSFeatureGroupProps,
> extends ResourceDeclaration<
  typeof AWSFeatureGroupResourceTypeSchema.Type,
  Props
> {
  /**
   * The CreationTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreationTime() {
    return this.readOutput(
      "CreationTime",
      Schema.requiredKey(AWSFeatureGroupOutputsSchema.fields.CreationTime),
    );
  }
  /**
   * The FeatureGroupStatus getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FeatureGroupStatus() {
    return this.readOutput(
      "FeatureGroupStatus",
      Schema.requiredKey(
        AWSFeatureGroupOutputsSchema.fields.FeatureGroupStatus,
      ),
    );
  }
  /**
   * The FeatureGroupName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FeatureGroupName() {
    return this.readOutput(
      "FeatureGroupName",
      AWSFeatureGroupOutputsSchema.fields.FeatureGroupName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSFeatureGroupOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSFeatureGroupOutputsSchema.fields, name);
  }
}

/**
 * The createAWSFeatureGroupDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSFeatureGroupDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSFeatureGroupResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSFeatureGroupResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSFeatureGroupResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSFeatureGroupResource(fields);
}

/**
 * The AWSFeatureGroup function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSFeatureGroup = Effect.fn("AWSFeatureGroup")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSFeatureGroupProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSFeatureGroupPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSFeatureGroupResourceTypeSchema,
    {
      propsSchema: AWSFeatureGroupPropsSchema,
      requestSchema: AWSFeatureGroupRequestSchema,
      outputsSchema: AWSFeatureGroupOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSFeatureGroupResource = createAWSFeatureGroupDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
