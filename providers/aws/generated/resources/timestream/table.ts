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
  new globalThis.RegExp("^[a-zA-Z0-9_.-]{3,256}$", "u"),
);

const ResourceInputProperties = Schema.Struct({
  MemoryStoreRetentionPeriodInHours: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The duration for which data must be stored in the memory store.",
    }),
  ),
  MagneticStoreRetentionPeriodInDays: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The duration for which data must be stored in the magnetic store.",
    }),
  ),
}).annotate({
  description:
    "The retention duration of the memory store and the magnetic store.",
});

const PartitionKeyType = Schema.Literals(["DIMENSION", "MEASURE"]).annotate({
  description:
    "The type of the partition key. Options are DIMENSION (dimension key) and MEASURE (measure key).",
  identifier: "PartitionKeyType",
});

const SchemaName = Schema.String.annotate({
  description: "The name of the attribute used for a dimension key.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(2048).annotate({
    expected: "a string with at most 2048 code points",
    identifier: "SchemaName",
  }),
);

const PartitionKeyEnforcementLevel = Schema.Literals([
  "REQUIRED",
  "OPTIONAL",
]).annotate({
  description:
    "The level of enforcement for the specification of a dimension key in ingested records. Options are REQUIRED (dimension key must be specified) and OPTIONAL (dimension key does not have to be specified).",
  identifier: "PartitionKeyEnforcementLevel",
});

const PartitionKey = Schema.Struct({
  Type: PartitionKeyType,
  Name: Schema.optionalKey(SchemaName),
  EnforcementInRecord: Schema.optionalKey(PartitionKeyEnforcementLevel),
}).annotate({
  description:
    "An attribute used in partitioning data in a table. There are two types of partition keys: dimension keys and measure keys. A dimension key partitions data on a dimension name, while a measure key partitions data on the measure name.",
  identifier: "PartitionKey",
});

const PartitionKeyList = Schema.Array(PartitionKey)
  .annotate({
    description:
      "A list of partition keys defining the attributes used to partition the table data. The order of the list determines the partition hierarchy. The name and type of each partition key as well as the partition key order cannot be changed after the table is created. However, the enforcement level of each partition key can be changed.",
  })
  .check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
      identifier: "PartitionKeyList",
    }),
  );

const ResourceInputProperties_1 = Schema.Struct({
  CompositePartitionKey: Schema.optionalKey(PartitionKeyList),
}).annotate({
  description: "A Schema specifies the expected data model of the table.",
});

const Tag = Schema.Struct({
  Key: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  ),
  Value: Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(256))),
}).annotate({
  description:
    "You can use the Resource Tags property to apply tags to resources, which can help you identify and categorize those resources.",
  identifier: "Tag",
});

const ResourceInputItems = Schema.Array(Tag)
  .annotate({
    description: "An array of key-value pairs to apply to this resource.",
  })
  .check(Schema.isMaxLength(200));

export type AWSTableProps = typeof AWSTablePropsSchema.Type;

export const AWSTableResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "timestream",
  resource: "table",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["DatabaseName"], ["TableName"]],
  },
  primaryIdentifier: ["/properties/DatabaseName", "/properties/TableName"],
});

export const AWSTablePropsSchema = annotateResourceSchema(
  Schema.Struct({
    DatabaseName: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("timestream"),
            resource: Schema.Literal("database"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["DatabaseName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description:
          "The name for the database which the table to be created belongs to.",
      }).check(resourcePattern_1),
    ]),
    TableName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The name for the table. If you don't specify a name, AWS CloudFormation generates a unique physical ID and uses that ID for the table name.",
      }).check(resourcePattern_1),
    ),
    RetentionProperties: Schema.optionalKey(ResourceInputProperties),
    Schema: Schema.optionalKey(ResourceInputProperties_1),
    MagneticStoreWriteProperties: Schema.optionalKey(
      Schema.Struct({
        EnableMagneticStoreWrites: Schema.Boolean.annotate({
          description:
            "Boolean flag indicating whether magnetic store writes are enabled.",
        }),
        MagneticStoreRejectedDataLocation: Schema.optionalKey(
          Schema.Struct({
            S3Configuration: Schema.optionalKey(
              Schema.Struct({
                BucketName: Schema.String.annotate({
                  description: "The bucket name used to store the data.",
                }),
                ObjectKeyPrefix: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      "String used to prefix all data in the bucket.",
                  }),
                ),
                EncryptionOption: Schema.String.annotate({
                  description: "Either SSE_KMS or SSE_S3.",
                }),
                KmsKeyId: Schema.optionalKey(
                  Schema.Union([
                    Schema.Union([
                      ResourceReferenceSchema(
                        Schema.Struct({
                          provider: Schema.Literal("aws"),
                          service: Schema.Literal("kms"),
                          resource: Schema.Literal("key"),
                        }),
                        {
                          value: null,
                          outputs: [
                            {
                              source: ["KeyId"],
                              target: [],
                            },
                          ],
                        },
                      ).annotate({ expected: "ResourceEntity" }),
                    ]),
                    Schema.String.annotate({
                      description:
                        "Must be provided if SSE_KMS is specified as the encryption option",
                    }),
                  ]),
                ),
              }).annotate({
                description:
                  "S3 configuration for location to store rejections from magnetic store writes",
              }),
            ),
          }).annotate({
            description:
              "Location to store information about records that were asynchronously rejected during magnetic store writes.",
          }),
        ),
      }).annotate({
        description:
          "The properties that determine whether magnetic store writes are enabled.",
      }),
    ),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSTableResourceSchema,
);

export type AWSTableOutputs = typeof AWSTableOutputsSchema.Type;

export const AWSTableOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String),
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The table name exposed as a read-only attribute.",
    }),
  ),
  DatabaseName: Schema.String.annotate({
    description:
      "The name for the database which the table to be created belongs to.",
  }).check(resourcePattern_1),
  TableName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name for the table. If you don't specify a name, AWS CloudFormation generates a unique physical ID and uses that ID for the table name.",
    }).check(resourcePattern_1),
  ),
});

export type AWSTableRequest = typeof AWSTableRequestSchema.Type;

export const AWSTableRequestSchema = Schema.Struct({
  DatabaseName: Schema.String.annotate({
    description:
      "The name for the database which the table to be created belongs to.",
  }).check(resourcePattern_1),
  TableName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name for the table. If you don't specify a name, AWS CloudFormation generates a unique physical ID and uses that ID for the table name.",
    }).check(resourcePattern_1),
  ),
  RetentionProperties: Schema.optionalKey(ResourceInputProperties),
  Schema: Schema.optionalKey(ResourceInputProperties_1),
  MagneticStoreWriteProperties: Schema.optionalKey(
    Schema.Struct({
      EnableMagneticStoreWrites: Schema.Boolean.annotate({
        description:
          "Boolean flag indicating whether magnetic store writes are enabled.",
      }),
      MagneticStoreRejectedDataLocation: Schema.optionalKey(
        Schema.Struct({
          S3Configuration: Schema.optionalKey(
            Schema.Struct({
              BucketName: Schema.String.annotate({
                description: "The bucket name used to store the data.",
              }),
              ObjectKeyPrefix: Schema.optionalKey(
                Schema.String.annotate({
                  description: "String used to prefix all data in the bucket.",
                }),
              ),
              EncryptionOption: Schema.String.annotate({
                description: "Either SSE_KMS or SSE_S3.",
              }),
              KmsKeyId: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "Must be provided if SSE_KMS is specified as the encryption option",
                }),
              ),
            }).annotate({
              description:
                "S3 configuration for location to store rejections from magnetic store writes",
            }),
          ),
        }).annotate({
          description:
            "Location to store information about records that were asynchronously rejected during magnetic store writes.",
        }),
      ),
    }).annotate({
      description:
        "The properties that determine whether magnetic store writes are enabled.",
    }),
  ),
  Tags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSTableResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSTableResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("timestream"),
  resource: Schema.tag("table"),
});

/**
 * The AWSTableResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSTableResource<
  Props = AWSTableProps,
> extends ResourceDeclaration<typeof AWSTableResourceTypeSchema.Type, Props> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSTableOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput(
      "Name",
      Schema.requiredKey(AWSTableOutputsSchema.fields.Name),
    );
  }
  /**
   * The DatabaseName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DatabaseName() {
    return this.readOutput(
      "DatabaseName",
      AWSTableOutputsSchema.fields.DatabaseName,
    );
  }
  /**
   * The TableName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TableName() {
    return this.readOutput(
      "TableName",
      Schema.requiredKey(AWSTableOutputsSchema.fields.TableName),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSTableOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSTableOutputsSchema.fields, name);
  }
}

/**
 * The createAWSTableDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSTableDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSTableResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSTableResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSTableResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSTableResource(fields);
}

/**
 * The AWSTable function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSTable = Effect.fn("AWSTable")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSTableProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSTablePropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSTableResourceTypeSchema, {
    propsSchema: AWSTablePropsSchema,
    requestSchema: AWSTableRequestSchema,
    outputsSchema: AWSTableOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSTableResource = createAWSTableDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
