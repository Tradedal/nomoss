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
  new globalThis.RegExp("^(?!aws:)[a-zA-Z0-9 _\\.\\/=+:\\-@]*$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9 _\\.\\/=+:\\-@]*$", "u"),
);

const DataStorage = Schema.Struct({
  Minimum: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The minimum cached data capacity of the Serverless Cache.",
    }).check(Schema.isInt()),
  ),
  Maximum: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The maximum cached data capacity of the Serverless Cache.",
    }).check(Schema.isInt()),
  ),
  Unit: Schema.Literal("GB").annotate({
    description: "The unit of cached data capacity of the Serverless Cache.",
  }),
}).annotate({
  description: "The cached data capacity of the Serverless Cache.",
  identifier: "DataStorage",
});

const ECPUPerSecond = Schema.Struct({
  Minimum: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The minimum ECPU per second of the Serverless Cache.",
    }).check(Schema.isInt()),
  ),
  Maximum: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The maximum ECPU per second of the Serverless Cache.",
    }).check(Schema.isInt()),
  ),
}).annotate({
  description: "The ECPU per second of the Serverless Cache.",
  identifier: "ECPUPerSecond",
});

const CacheUsageLimits = Schema.Struct({
  DataStorage: Schema.optionalKey(DataStorage),
  ECPUPerSecond: Schema.optionalKey(ECPUPerSecond),
}).annotate({
  description: "The cache capacity limit of the Serverless Cache.",
  identifier: "CacheUsageLimits",
});

const ResourceInputItems = Schema.Array(Schema.String)
  .annotate({
    description: "The ARN's of snapshot to restore Serverless Cache.",
  })
  .check(Schema.isUnique());

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with 'aws:'. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  Value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
    }).check(Schema.isMaxCodePoints(256), resourcePattern_2),
  ),
}).annotate({
  description: "A key-value pair to associate with Serverless Cache.",
  identifier: "Tag",
});

const ResourceInputItems_1 = Schema.Array(Tag)
  .annotate({
    description:
      "An array of key-value pairs to apply to this Serverless Cache.",
  })
  .check(Schema.isUnique());

const Endpoint = Schema.Struct({
  Address: Schema.optionalKey(
    Schema.String.annotate({ description: "Endpoint address." }),
  ),
  Port: Schema.optionalKey(
    Schema.String.annotate({ description: "Endpoint port." }),
  ),
}).annotate({
  description: "The address and the port.",
  identifier: "Endpoint",
});

export type AWSServerlessCacheProps = typeof AWSServerlessCachePropsSchema.Type;

export const AWSServerlessCacheResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "elasticache",
    resource: "serverlesscache",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["ServerlessCacheName"],
        ["KmsKeyId"],
        ["SnapshotArnsToRestore"],
        ["SubnetIds"],
      ],
    },
    primaryIdentifier: ["/properties/ServerlessCacheName"],
  });

export const AWSServerlessCachePropsSchema = annotateResourceSchema(
  Schema.Struct({
    ServerlessCacheName: Schema.String.annotate({
      description:
        "The name of the Serverless Cache. This value must be unique.",
    }),
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description: "The description of the Serverless Cache.",
      }),
    ),
    Engine: Schema.String.annotate({
      description: "The engine name of the Serverless Cache.",
    }),
    MajorEngineVersion: Schema.optionalKey(
      Schema.String.annotate({
        description: "The major engine version of the Serverless Cache.",
      }),
    ),
    CacheUsageLimits: Schema.optionalKey(CacheUsageLimits),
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
          description: "The ID of the KMS key used to encrypt the cluster.",
        }),
      ]),
    ),
    SecurityGroupIds: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
          Schema.Union([
            ResourceReferenceSchema(
              Schema.Struct({
                provider: Schema.Literal("aws"),
                service: Schema.Literal("ec2"),
                resource: Schema.Literal("securitygroup"),
              }),
              {
                value: null,
                outputs: [
                  {
                    source: ["Id"],
                    target: [],
                  },
                ],
              },
            ).annotate({ expected: "ResourceEntity" }),
          ]),
          Schema.String,
        ]),
      )
        .annotate({
          description:
            "One or more Amazon VPC security groups associated with this Serverless Cache.",
        })
        .check(Schema.isUnique()),
    ),
    SnapshotArnsToRestore: Schema.optionalKey(ResourceInputItems),
    Tags: Schema.optionalKey(ResourceInputItems_1),
    UserGroupId: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("elasticache"),
              resource: Schema.Literal("usergroup"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["UserGroupId"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String.annotate({ description: "The ID of the user group." }),
      ]),
    ),
    SubnetIds: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
          Schema.Union([
            ResourceReferenceSchema(
              Schema.Struct({
                provider: Schema.Literal("aws"),
                service: Schema.Literal("ec2"),
                resource: Schema.Literal("subnet"),
              }),
              {
                value: null,
                outputs: [
                  {
                    source: ["SubnetId"],
                    target: [],
                  },
                ],
              },
            ).annotate({ expected: "ResourceEntity" }),
          ]),
          Schema.String,
        ]),
      )
        .annotate({ description: "The subnet id's of the Serverless Cache." })
        .check(Schema.isUnique()),
    ),
    SnapshotRetentionLimit: Schema.optionalKey(
      Schema.Number.annotate({
        description: "The snapshot retention limit of the Serverless Cache.",
      }).check(Schema.isInt()),
    ),
    DailySnapshotTime: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The daily time range (in UTC) during which the service takes automatic snapshot of the Serverless Cache.",
      }),
    ),
    Endpoint: Schema.optionalKey(Endpoint),
    ReaderEndpoint: Schema.optionalKey(Endpoint),
    FinalSnapshotName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The final snapshot name which is taken before Serverless Cache is deleted.",
      }),
    ),
  }),
  AWSServerlessCacheResourceSchema,
);

export type AWSServerlessCacheOutputs =
  typeof AWSServerlessCacheOutputsSchema.Type;

export const AWSServerlessCacheOutputsSchema = Schema.Struct({
  FullEngineVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: "The full engine version of the Serverless Cache.",
    }),
  ),
  CreateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "The creation time of the Serverless Cache.",
    }),
  ),
  Status: Schema.optionalKey(
    Schema.String.annotate({
      description: "The status of the Serverless Cache.",
    }),
  ),
  ARN: Schema.optionalKey(
    Schema.String.annotate({ description: "The ARN of the Serverless Cache." }),
  ),
  ServerlessCacheName: Schema.String.annotate({
    description: "The name of the Serverless Cache. This value must be unique.",
  }),
});

export type AWSServerlessCacheRequest =
  typeof AWSServerlessCacheRequestSchema.Type;

export const AWSServerlessCacheRequestSchema = Schema.Struct({
  ServerlessCacheName: Schema.String.annotate({
    description: "The name of the Serverless Cache. This value must be unique.",
  }),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the Serverless Cache.",
    }),
  ),
  Engine: Schema.String.annotate({
    description: "The engine name of the Serverless Cache.",
  }),
  MajorEngineVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: "The major engine version of the Serverless Cache.",
    }),
  ),
  CacheUsageLimits: Schema.optionalKey(CacheUsageLimits),
  KmsKeyId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the KMS key used to encrypt the cluster.",
    }),
  ),
  SecurityGroupIds: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description:
          "One or more Amazon VPC security groups associated with this Serverless Cache.",
      })
      .check(Schema.isUnique()),
  ),
  SnapshotArnsToRestore: Schema.optionalKey(ResourceInputItems),
  Tags: Schema.optionalKey(ResourceInputItems_1),
  UserGroupId: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the user group." }),
  ),
  SubnetIds: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({ description: "The subnet id's of the Serverless Cache." })
      .check(Schema.isUnique()),
  ),
  SnapshotRetentionLimit: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The snapshot retention limit of the Serverless Cache.",
    }).check(Schema.isInt()),
  ),
  DailySnapshotTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The daily time range (in UTC) during which the service takes automatic snapshot of the Serverless Cache.",
    }),
  ),
  Endpoint: Schema.optionalKey(Endpoint),
  ReaderEndpoint: Schema.optionalKey(Endpoint),
  FinalSnapshotName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The final snapshot name which is taken before Serverless Cache is deleted.",
    }),
  ),
});

/**
 * The AWSServerlessCacheResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSServerlessCacheResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("elasticache"),
  resource: Schema.tag("serverlesscache"),
});

/**
 * The AWSServerlessCacheResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSServerlessCacheResource<
  Props = AWSServerlessCacheProps,
> extends ResourceDeclaration<
  typeof AWSServerlessCacheResourceTypeSchema.Type,
  Props
> {
  /**
   * The FullEngineVersion getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FullEngineVersion() {
    return this.readOutput(
      "FullEngineVersion",
      Schema.requiredKey(
        AWSServerlessCacheOutputsSchema.fields.FullEngineVersion,
      ),
    );
  }
  /**
   * The CreateTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreateTime() {
    return this.readOutput(
      "CreateTime",
      Schema.requiredKey(AWSServerlessCacheOutputsSchema.fields.CreateTime),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSServerlessCacheOutputsSchema.fields.Status),
    );
  }
  /**
   * The ARN getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ARN() {
    return this.readOutput(
      "ARN",
      Schema.requiredKey(AWSServerlessCacheOutputsSchema.fields.ARN),
    );
  }
  /**
   * The ServerlessCacheName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ServerlessCacheName() {
    return this.readOutput(
      "ServerlessCacheName",
      AWSServerlessCacheOutputsSchema.fields.ServerlessCacheName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSServerlessCacheOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSServerlessCacheOutputsSchema.fields, name);
  }
}

/**
 * The createAWSServerlessCacheDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSServerlessCacheDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSServerlessCacheResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSServerlessCacheResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSServerlessCacheResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSServerlessCacheResource(fields);
}

/**
 * The AWSServerlessCache function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSServerlessCache = Effect.fn("AWSServerlessCache")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSServerlessCacheProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSServerlessCachePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSServerlessCacheResourceTypeSchema,
      {
        propsSchema: AWSServerlessCachePropsSchema,
        requestSchema: AWSServerlessCacheRequestSchema,
        outputsSchema: AWSServerlessCacheOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSServerlessCacheResource =
      createAWSServerlessCacheDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
