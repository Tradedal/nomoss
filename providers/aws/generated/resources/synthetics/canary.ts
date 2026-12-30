// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceOutputSchema,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\\d{12}:layer:[a-zA-Z0-9-_]+:[0-9]+",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z][a-zA-Z0-9_]+", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[0-9a-z_\\-]{1,255}$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^(s3|S3):\\/\\/", "u"),
);

const ResourceInputAlternatives = Schema.Union([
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
          source: ["BucketName"],
          target: [],
        },
      ],
    },
  ).annotate({ expected: "ResourceEntity" }),
]);

const Dependency = Schema.Struct({
  Type: Schema.optionalKey(
    Schema.Literal("LambdaLayer").annotate({
      description: "Type of dependency",
    }),
  ),
  Reference: Schema.String.annotate({
    description: "ARN of the Lambda layer",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(140),
    resourcePattern_1,
  ),
}).annotate({ identifier: "Dependency" });

const ResourceInputItems = Schema.Array(Dependency)
  .annotate({ description: "List of Lambda layers to attach to the canary" })
  .check(Schema.isMaxLength(1));

const ResourceInputItems_1 = Schema.Array(Schema.String).check(
  Schema.isMaxLength(1),
);

const ResourceInputItems_2 = Schema.Array(Dependency)
  .annotate({ description: "List of Lambda layers to attach to the canary" })
  .check(Schema.isMaxLength(1));

const ResourceInputItems_3 = Schema.Array(Schema.String).check(
  Schema.isMaxLength(1),
);

const ResourceInputItems_4 = Schema.Array(Dependency)
  .annotate({ description: "List of Lambda layers to attach to the canary" })
  .check(Schema.isMaxLength(1));

const ResourceInputItems_5 = Schema.Array(Schema.String).check(
  Schema.isMaxLength(1),
);

const ResourceInputItems_6 = Schema.Array(Dependency)
  .annotate({ description: "List of Lambda layers to attach to the canary" })
  .check(Schema.isMaxLength(1));

const ResourceInputItems_7 = Schema.Array(Schema.String).check(
  Schema.isMaxLength(1),
);

const Code = Schema.Union(
  [
    Schema.Struct({
      S3Bucket: Schema.Union([ResourceInputAlternatives, Schema.String]),
      S3Key: Schema.String,
      S3ObjectVersion: Schema.optionalKey(Schema.String),
      Script: Schema.optionalKey(Schema.String),
      Handler: Schema.String,
      SourceLocationArn: Schema.optionalKey(Schema.String),
      Dependencies: Schema.optionalKey(ResourceInputItems),
      BlueprintTypes: Schema.optionalKey(ResourceInputItems_1),
    }),
    Schema.Struct({
      S3Bucket: Schema.Union([ResourceInputAlternatives, Schema.String]),
      S3Key: Schema.String,
      S3ObjectVersion: Schema.optionalKey(Schema.String),
      Script: Schema.optionalKey(Schema.String),
      Handler: Schema.optionalKey(Schema.String),
      SourceLocationArn: Schema.optionalKey(Schema.String),
      Dependencies: Schema.optionalKey(ResourceInputItems_2),
      BlueprintTypes: ResourceInputItems_3,
    }),
    Schema.Struct({
      S3Bucket: Schema.optionalKey(
        Schema.Union([ResourceInputAlternatives, Schema.String]),
      ),
      S3Key: Schema.optionalKey(Schema.String),
      S3ObjectVersion: Schema.optionalKey(Schema.String),
      Script: Schema.String,
      Handler: Schema.String,
      SourceLocationArn: Schema.optionalKey(Schema.String),
      Dependencies: Schema.optionalKey(ResourceInputItems_4),
      BlueprintTypes: Schema.optionalKey(ResourceInputItems_5),
    }),
    Schema.Struct({
      S3Bucket: Schema.optionalKey(
        Schema.Union([ResourceInputAlternatives, Schema.String]),
      ),
      S3Key: Schema.optionalKey(Schema.String),
      S3ObjectVersion: Schema.optionalKey(Schema.String),
      Script: Schema.String,
      Handler: Schema.optionalKey(Schema.String),
      SourceLocationArn: Schema.optionalKey(Schema.String),
      Dependencies: Schema.optionalKey(ResourceInputItems_6),
      BlueprintTypes: ResourceInputItems_7,
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "Code" });

const S3Encryption = Schema.Struct({
  EncryptionMode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Encryption mode for encrypting artifacts when uploading to S3. Valid values: SSE_S3 and SSE_KMS.",
    }),
  ),
  KmsKeyArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "KMS key Arn for encrypting artifacts when uploading to S3. You must specify KMS key Arn for SSE_KMS encryption mode only.",
    }),
  ),
}).annotate({ identifier: "S3Encryption" });

const ArtifactConfig = Schema.Struct({
  S3Encryption: Schema.optionalKey(S3Encryption),
}).annotate({ identifier: "ArtifactConfig" });

const RetryConfig = Schema.Struct({
  MaxRetries: Schema.Number.annotate({
    description:
      "maximum times the canary will be retried upon the scheduled run failure",
  }).check(Schema.isInt()),
}).annotate({ identifier: "RetryConfig" });

const Schedule = Schema.Struct({
  Expression: Schema.String,
  DurationInSeconds: Schema.optionalKey(Schema.String),
  RetryConfig: Schema.optionalKey(RetryConfig),
}).annotate({ identifier: "Schedule" });

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 127 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 1 to 255 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputItems_8 = Schema.Array(Tag);

const ResourceInputItems_9 = Schema.Array(Schema.String);

const VPCConfig = Schema.Struct({
  VpcId: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("ec2"),
            resource: Schema.Literal("vpc"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["VpcId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
  ),
  SubnetIds: Schema.Array(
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
  ),
  SecurityGroupIds: ResourceInputItems_9,
  Ipv6AllowedForDualStack: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Allow outbound IPv6 traffic on VPC canaries that are connected to dual-stack subnets if set to true",
    }),
  ),
}).annotate({ identifier: "VPCConfig" });

const RunConfig = Schema.Struct({
  TimeoutInSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Provide maximum canary timeout per run in seconds",
    }).check(Schema.isInt()),
  ),
  MemoryInMB: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Provide maximum memory available for canary in MB",
    }).check(Schema.isInt()),
  ),
  EphemeralStorage: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Provide ephemeralStorage available for canary in MB",
    }).check(Schema.isInt()),
  ),
  ActiveTracing: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Enable active tracing if set to true",
    }),
  ),
  EnvironmentVariables: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_2),
      Schema.Union([
        Schema.String,
        ResourceOutputSchema(Schema.String).annotate({
          expected: "ResourceOutput",
        }),
      ]),
    ).annotate({ description: "Environment variable key-value pairs." }),
  ),
}).annotate({ identifier: "RunConfig" });

const ResourceInputItems_11 = Schema.Array(
  Schema.String.annotate({
    description:
      "Coordinates of a rectangle to be ignored during visual testing",
  }),
).annotate({
  description:
    "List of coordinates of rectangles to be ignored during visual testing",
});

const BaseScreenshot = Schema.StructWithRest(
  Schema.Struct({
    ScreenshotName: Schema.String.annotate({
      description:
        "Name of the screenshot to be used as base reference for visual testing",
    }),
    IgnoreCoordinates: Schema.optionalKey(ResourceInputItems_11),
  }),
  [Schema.Record(Schema.String, ResourceInputJsonSchema)],
).annotate({ identifier: "BaseScreenshot" });

const ResourceInputItems_10 = Schema.Array(BaseScreenshot).annotate({
  description: "List of screenshots used as base reference for visual testing",
});

const BrowserType = Schema.Literals(["CHROME", "FIREFOX"]).annotate({
  identifier: "BrowserType",
});

const VisualReference = Schema.Struct({
  BaseCanaryRunId: Schema.String.annotate({
    description:
      "Canary run id to be used as base reference for visual testing",
  }),
  BaseScreenshots: Schema.optionalKey(ResourceInputItems_10),
  BrowserType: Schema.optionalKey(BrowserType),
}).annotate({ identifier: "VisualReference" });

const ResourceToTag = Schema.Literal("lambda-function").annotate({
  description: "Specifies which resources canary tags should be replicated to.",
  identifier: "ResourceToTag",
});

const ResourceInputItems_12 = Schema.Array(ResourceToTag)
  .annotate({
    description: "List of resources which canary tags should be replicated to.",
  })
  .check(Schema.isUnique());

const ResourceInputAlternatives_1 = Schema.Literals([
  "AUTOMATIC",
  "OFF",
]).annotate({
  description:
    "Setting to control if provisioned resources created by Synthetics are deleted alongside the canary. Default is AUTOMATIC.",
});

const BrowserConfig = Schema.Struct({ BrowserType: BrowserType }).annotate({
  identifier: "BrowserConfig",
});

const ResourceInputItems_13 = Schema.Array(BrowserConfig)
  .annotate({ description: "List of browser configurations for the canary" })
  .check(Schema.isMinLength(1), Schema.isMaxLength(2));

const VisualReference_1 = Schema.Struct({
  BaseCanaryRunId: Schema.String.annotate({
    description:
      "Canary run id to be used as base reference for visual testing",
  }),
  BaseScreenshots: Schema.optionalKey(ResourceInputItems_10),
  BrowserType: Schema.optionalKey(BrowserType),
}).annotate({ identifier: "VisualReference_1" });

const Code_1 = Schema.Union(
  [
    Schema.Struct({
      S3Bucket: Schema.String,
      S3Key: Schema.String,
      S3ObjectVersion: Schema.optionalKey(Schema.String),
      Script: Schema.optionalKey(Schema.String),
      Handler: Schema.String,
      SourceLocationArn: Schema.optionalKey(Schema.String),
      Dependencies: Schema.optionalKey(ResourceInputItems),
      BlueprintTypes: Schema.optionalKey(ResourceInputItems_1),
    }),
    Schema.Struct({
      S3Bucket: Schema.String,
      S3Key: Schema.String,
      S3ObjectVersion: Schema.optionalKey(Schema.String),
      Script: Schema.optionalKey(Schema.String),
      Handler: Schema.optionalKey(Schema.String),
      SourceLocationArn: Schema.optionalKey(Schema.String),
      Dependencies: Schema.optionalKey(ResourceInputItems_2),
      BlueprintTypes: ResourceInputItems_3,
    }),
    Schema.Struct({
      S3Bucket: Schema.optionalKey(Schema.String),
      S3Key: Schema.optionalKey(Schema.String),
      S3ObjectVersion: Schema.optionalKey(Schema.String),
      Script: Schema.String,
      Handler: Schema.String,
      SourceLocationArn: Schema.optionalKey(Schema.String),
      Dependencies: Schema.optionalKey(ResourceInputItems_4),
      BlueprintTypes: Schema.optionalKey(ResourceInputItems_5),
    }),
    Schema.Struct({
      S3Bucket: Schema.optionalKey(Schema.String),
      S3Key: Schema.optionalKey(Schema.String),
      S3ObjectVersion: Schema.optionalKey(Schema.String),
      Script: Schema.String,
      Handler: Schema.optionalKey(Schema.String),
      SourceLocationArn: Schema.optionalKey(Schema.String),
      Dependencies: Schema.optionalKey(ResourceInputItems_6),
      BlueprintTypes: ResourceInputItems_7,
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "Code_1" });

const VPCConfig_1 = Schema.Struct({
  VpcId: Schema.optionalKey(Schema.String),
  SubnetIds: Schema.Array(Schema.String),
  SecurityGroupIds: ResourceInputItems_9,
  Ipv6AllowedForDualStack: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Allow outbound IPv6 traffic on VPC canaries that are connected to dual-stack subnets if set to true",
    }),
  ),
}).annotate({ identifier: "VPCConfig_1" });

const RunConfig_1 = Schema.Struct({
  TimeoutInSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Provide maximum canary timeout per run in seconds",
    }).check(Schema.isInt()),
  ),
  MemoryInMB: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Provide maximum memory available for canary in MB",
    }).check(Schema.isInt()),
  ),
  EphemeralStorage: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Provide ephemeralStorage available for canary in MB",
    }).check(Schema.isInt()),
  ),
  ActiveTracing: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Enable active tracing if set to true",
    }),
  ),
  EnvironmentVariables: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_2),
      Schema.String,
    ).annotate({ description: "Environment variable key-value pairs." }),
  ),
}).annotate({ identifier: "RunConfig_1" });

const BaseScreenshot_1 = Schema.StructWithRest(
  Schema.Struct({
    ScreenshotName: Schema.String.annotate({
      description:
        "Name of the screenshot to be used as base reference for visual testing",
    }),
    IgnoreCoordinates: Schema.optionalKey(ResourceInputItems_11),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "BaseScreenshot_1" });

const VisualReference_2 = Schema.Struct({
  BaseCanaryRunId: Schema.String.annotate({
    description:
      "Canary run id to be used as base reference for visual testing",
  }),
  BaseScreenshots: Schema.optionalKey(
    Schema.Array(BaseScreenshot_1).annotate({
      description:
        "List of screenshots used as base reference for visual testing",
    }),
  ),
  BrowserType: Schema.optionalKey(BrowserType),
}).annotate({ identifier: "VisualReference_2" });

export type AWSCanaryProps = typeof AWSCanaryPropsSchema.Type;

export const AWSCanaryResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "synthetics",
  resource: "canary",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Name"]],
  },
  primaryIdentifier: ["/properties/Name"],
});

export const AWSCanaryPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Name: Schema.String.annotate({ description: "Name of the canary." }).check(
      resourcePattern_3,
    ),
    Code: Code,
    ArtifactS3Location: Schema.String.annotate({
      description: "Provide the s3 bucket output location for test results",
    }).check(resourcePattern_4),
    ArtifactConfig: Schema.optionalKey(ArtifactConfig),
    Schedule: Schedule,
    ExecutionRoleArn: Schema.Union([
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
        description: "Lambda Execution role used to run your canaries",
      }),
    ]),
    RuntimeVersion: Schema.String.annotate({
      description: "Runtime version of Synthetics Library",
    }),
    SuccessRetentionPeriod: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "Retention period of successful canary runs represented in number of days",
      }).check(Schema.isInt()),
    ),
    FailureRetentionPeriod: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "Retention period of failed canary runs represented in number of days",
      }).check(Schema.isInt()),
    ),
    Tags: Schema.optionalKey(ResourceInputItems_8),
    VPCConfig: Schema.optionalKey(VPCConfig),
    RunConfig: Schema.optionalKey(RunConfig),
    StartCanaryAfterCreation: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: "Runs canary if set to True. Default is False",
      }),
    ),
    VisualReference: Schema.optionalKey(VisualReference),
    DeleteLambdaResourcesOnCanaryDeletion: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Deletes associated lambda resources created by Synthetics if set to True. Default is False",
      }),
    ),
    ResourcesToReplicateTags: Schema.optionalKey(ResourceInputItems_12),
    ProvisionedResourceCleanup: Schema.optionalKey(ResourceInputAlternatives_1),
    DryRunAndUpdate: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Setting to control if UpdateCanary will perform a DryRun and validate it is PASSING before performing the Update. Default is FALSE.",
      }),
    ),
    BrowserConfigs: Schema.optionalKey(ResourceInputItems_13),
    VisualReferences: Schema.optionalKey(
      Schema.Array(VisualReference_1)
        .annotate({ description: "List of visual references for the canary" })
        .check(Schema.isMinLength(1), Schema.isMaxLength(2)),
    ),
  }),
  AWSCanaryResourceSchema,
);

export type AWSCanaryOutputs = typeof AWSCanaryOutputsSchema.Type;

export const AWSCanaryOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.annotate({ description: "Id of the canary" }),
  ),
  State: Schema.optionalKey(
    Schema.String.annotate({ description: "State of the canary" }),
  ),
  Name: Schema.String.annotate({ description: "Name of the canary." }).check(
    resourcePattern_3,
  ),
});

export type AWSCanaryRequest = typeof AWSCanaryRequestSchema.Type;

export const AWSCanaryRequestSchema = Schema.Struct({
  Name: Schema.String.annotate({ description: "Name of the canary." }).check(
    resourcePattern_3,
  ),
  Code: Code_1,
  ArtifactS3Location: Schema.String.annotate({
    description: "Provide the s3 bucket output location for test results",
  }).check(resourcePattern_4),
  ArtifactConfig: Schema.optionalKey(ArtifactConfig),
  Schedule: Schedule,
  ExecutionRoleArn: Schema.String.annotate({
    description: "Lambda Execution role used to run your canaries",
  }),
  RuntimeVersion: Schema.String.annotate({
    description: "Runtime version of Synthetics Library",
  }),
  SuccessRetentionPeriod: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Retention period of successful canary runs represented in number of days",
    }).check(Schema.isInt()),
  ),
  FailureRetentionPeriod: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Retention period of failed canary runs represented in number of days",
    }).check(Schema.isInt()),
  ),
  Tags: Schema.optionalKey(ResourceInputItems_8),
  VPCConfig: Schema.optionalKey(VPCConfig_1),
  RunConfig: Schema.optionalKey(RunConfig_1),
  StartCanaryAfterCreation: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Runs canary if set to True. Default is False",
    }),
  ),
  VisualReference: Schema.optionalKey(VisualReference_2),
  DeleteLambdaResourcesOnCanaryDeletion: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Deletes associated lambda resources created by Synthetics if set to True. Default is False",
    }),
  ),
  ResourcesToReplicateTags: Schema.optionalKey(ResourceInputItems_12),
  ProvisionedResourceCleanup: Schema.optionalKey(ResourceInputAlternatives_1),
  DryRunAndUpdate: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Setting to control if UpdateCanary will perform a DryRun and validate it is PASSING before performing the Update. Default is FALSE.",
    }),
  ),
  BrowserConfigs: Schema.optionalKey(ResourceInputItems_13),
  VisualReferences: Schema.optionalKey(
    Schema.Array(VisualReference_2)
      .annotate({ description: "List of visual references for the canary" })
      .check(Schema.isMinLength(1), Schema.isMaxLength(2)),
  ),
});

/**
 * The AWSCanaryResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSCanaryResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("synthetics"),
  resource: Schema.tag("canary"),
});

/**
 * The AWSCanaryResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSCanaryResource<
  Props = AWSCanaryProps,
> extends ResourceDeclaration<typeof AWSCanaryResourceTypeSchema.Type, Props> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSCanaryOutputsSchema.fields.Id),
    );
  }
  /**
   * The State getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get State() {
    return this.readOutput(
      "State",
      Schema.requiredKey(AWSCanaryOutputsSchema.fields.State),
    );
  }
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput("Name", AWSCanaryOutputsSchema.fields.Name);
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSCanaryOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSCanaryOutputsSchema.fields, name);
  }
}

/**
 * The createAWSCanaryDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSCanaryDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSCanaryResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSCanaryResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSCanaryResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSCanaryResource(fields);
}

/**
 * The AWSCanary function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSCanary = Effect.fn("AWSCanary")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSCanaryProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSCanaryPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSCanaryResourceTypeSchema,
    {
      propsSchema: AWSCanaryPropsSchema,
      requestSchema: AWSCanaryRequestSchema,
      outputsSchema: AWSCanaryOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSCanaryResource = createAWSCanaryDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
