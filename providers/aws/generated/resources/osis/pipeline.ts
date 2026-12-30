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
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("\\/aws\\/vendedlogs\\/[\\.\\-_/#A-Za-z0-9]+", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("sg-\\w{8}(\\w{9})?", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("subnet-\\w{8}(\\w{9})?", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^((25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\.){3}(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\/(3[0-2]|[12]?[0-9])$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("[a-z][a-z0-9\\-]+", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b|aws-iso-e|aws-iso-f):iam::[0-9]+:role\\/.*$",
    "u",
  ),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):osis:.+:pipeline\\/.+$",
    "u",
  ),
);

const BufferOptions = Schema.Struct({
  PersistentBufferEnabled: Schema.Boolean.annotate({
    description: "Whether persistent buffering should be enabled.",
  }),
}).annotate({
  description: "Key-value pairs to configure buffering.",
  identifier: "BufferOptions",
});

const EncryptionAtRestOptions = Schema.Struct({
  KmsKeyArn: Schema.String.annotate({
    description:
      "The KMS key to use for encrypting data. By default an AWS owned key is used",
  }),
}).annotate({
  description: "Key-value pairs to configure encryption at rest.",
  identifier: "EncryptionAtRestOptions",
});

const LogPublishingOptions = Schema.Struct({
  IsLoggingEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Whether logs should be published.",
    }),
  ),
  CloudWatchLogDestination: Schema.optionalKey(
    Schema.Struct({
      LogGroup: Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(512),
        resourcePattern_1,
      ),
    }).annotate({
      description:
        "The destination for OpenSearch Ingestion Service logs sent to Amazon CloudWatch.",
    }),
  ),
}).annotate({
  description: "Key-value pairs to configure log publishing.",
  identifier: "LogPublishingOptions",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputItems = Schema.Array(Tag)
  .annotate({
    description: "An array of key-value pairs to apply to this resource.",
  })
  .check(Schema.isUnique());

const VpcOptions = Schema.Struct({
  SecurityGroupIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(11),
        Schema.isMaxCodePoints(20),
        resourcePattern_2,
      ),
    ).annotate({
      description:
        "A list of security groups associated with the VPC endpoint.",
    }),
  ),
  SubnetIds: Schema.Array(
    Schema.String.check(
      Schema.isMinCodePoints(15),
      Schema.isMaxCodePoints(24),
      resourcePattern_3,
    ),
  ).annotate({
    description: "A list of subnet IDs associated with the VPC endpoint.",
  }),
  VpcEndpointManagement: Schema.optionalKey(
    Schema.Literals(["CUSTOMER", "SERVICE"]).annotate({
      description:
        "Defines whether you or Amazon OpenSearch Ingestion service create and manage the VPC endpoint configured for the pipeline.",
    }),
  ),
  VpcAttachmentOptions: Schema.optionalKey(
    Schema.Struct({
      AttachToVpc: Schema.Boolean.annotate({
        description:
          "Whether the pipeline should be attached to the provided VPC",
      }),
      CidrBlock: Schema.String.annotate({
        description:
          "The CIDR block to be reserved for OpenSearch Ingestion to create elastic network interfaces (ENIs).",
      }).check(resourcePattern_4),
    }).annotate({
      description: "Options for attaching a VPC to the pipeline.",
    }),
  ),
}).annotate({
  description:
    "Container for the values required to configure VPC access for the pipeline. If you don't specify these values, OpenSearch Ingestion Service creates the pipeline with a public endpoint.",
  identifier: "VpcOptions",
});

const ResourcePolicy = Schema.Struct({
  Policy: Schema.Record(Schema.String, ResourceInputJsonSchema),
}).annotate({ identifier: "ResourcePolicy" });

const VpcEndpoint = Schema.Struct({
  VpcEndpointId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The unique identifier of the endpoint.",
    }),
  ),
  VpcId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID for your VPC. AWS Privatelink generates this value when you create a VPC.",
    }),
  ),
  VpcOptions: Schema.optionalKey(VpcOptions),
}).annotate({
  description:
    "An OpenSearch Ingestion Service-managed VPC endpoint that will access one or more pipelines.",
  identifier: "VpcEndpoint",
});

const ResourcePolicy_1 = Schema.Struct({
  Policy: Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ),
}).annotate({ identifier: "ResourcePolicy_1" });

export type AWSPipelineProps = typeof AWSPipelinePropsSchema.Type;

export const AWSPipelineResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "osis",
  resource: "pipeline",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["PipelineName"]],
  },
  primaryIdentifier: ["/properties/PipelineArn"],
});

export const AWSPipelinePropsSchema = annotateResourceSchema(
  Schema.Struct({
    BufferOptions: Schema.optionalKey(BufferOptions),
    EncryptionAtRestOptions: Schema.optionalKey(EncryptionAtRestOptions),
    LogPublishingOptions: Schema.optionalKey(LogPublishingOptions),
    MaxUnits: Schema.Number.annotate({
      description:
        "The maximum pipeline capacity, in Ingestion OpenSearch Compute Units (OCUs).",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(384),
    ),
    MinUnits: Schema.Number.annotate({
      description:
        "The minimum pipeline capacity, in Ingestion OpenSearch Compute Units (OCUs).",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(384),
    ),
    PipelineConfigurationBody: Schema.String.annotate({
      description: "The Data Prepper pipeline configuration.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(100000)),
    PipelineName: Schema.String.annotate({
      description:
        "Name of the OpenSearch Ingestion Service pipeline to create. Pipeline names are unique across the pipelines owned by an account within an AWS Region.",
    }).check(
      Schema.isMinCodePoints(3),
      Schema.isMaxCodePoints(28),
      resourcePattern_5,
    ),
    Tags: Schema.optionalKey(ResourceInputItems),
    VpcOptions: Schema.optionalKey(VpcOptions),
    PipelineRoleArn: Schema.optionalKey(
      Schema.String.annotate({
        description: "The Pipeline Role (ARN) for the pipeline.",
      }).check(
        Schema.isMinCodePoints(20),
        Schema.isMaxCodePoints(2048),
        resourcePattern_6,
      ),
    ),
    ResourcePolicy: Schema.optionalKey(ResourcePolicy),
  }),
  AWSPipelineResourceSchema,
);

export type AWSPipelineOutputs = typeof AWSPipelineOutputsSchema.Type;

export const AWSPipelineOutputsSchema = Schema.Struct({
  PipelineArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the pipeline.",
    }).check(
      Schema.isMinCodePoints(46),
      Schema.isMaxCodePoints(78),
      resourcePattern_7,
    ),
  ),
  IngestEndpointUrls: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "A list of endpoints that can be used for ingesting data into a pipeline",
    }),
  ),
  VpcEndpoints: Schema.optionalKey(
    Schema.Array(VpcEndpoint).annotate({
      description:
        "The VPC interface endpoints that have access to the pipeline.",
    }),
  ),
  VpcEndpointService: Schema.optionalKey(
    Schema.String.annotate({
      description: "The VPC endpoint service name for the pipeline.",
    }).check(Schema.isMaxCodePoints(128)),
  ),
});

export type AWSPipelineRequest = typeof AWSPipelineRequestSchema.Type;

export const AWSPipelineRequestSchema = Schema.Struct({
  BufferOptions: Schema.optionalKey(BufferOptions),
  EncryptionAtRestOptions: Schema.optionalKey(EncryptionAtRestOptions),
  LogPublishingOptions: Schema.optionalKey(LogPublishingOptions),
  MaxUnits: Schema.Number.annotate({
    description:
      "The maximum pipeline capacity, in Ingestion OpenSearch Compute Units (OCUs).",
  }).check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(384),
  ),
  MinUnits: Schema.Number.annotate({
    description:
      "The minimum pipeline capacity, in Ingestion OpenSearch Compute Units (OCUs).",
  }).check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(384),
  ),
  PipelineConfigurationBody: Schema.String.annotate({
    description: "The Data Prepper pipeline configuration.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(100000)),
  PipelineName: Schema.String.annotate({
    description:
      "Name of the OpenSearch Ingestion Service pipeline to create. Pipeline names are unique across the pipelines owned by an account within an AWS Region.",
  }).check(
    Schema.isMinCodePoints(3),
    Schema.isMaxCodePoints(28),
    resourcePattern_5,
  ),
  Tags: Schema.optionalKey(ResourceInputItems),
  VpcOptions: Schema.optionalKey(VpcOptions),
  PipelineRoleArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Pipeline Role (ARN) for the pipeline.",
    }).check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_6,
    ),
  ),
  ResourcePolicy: Schema.optionalKey(ResourcePolicy_1),
});

/**
 * The AWSPipelineResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSPipelineResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("osis"),
  resource: Schema.tag("pipeline"),
});

/**
 * The AWSPipelineResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSPipelineResource<
  Props = AWSPipelineProps,
> extends ResourceDeclaration<
  typeof AWSPipelineResourceTypeSchema.Type,
  Props
> {
  /**
   * The PipelineArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PipelineArn() {
    return this.readOutput(
      "PipelineArn",
      Schema.requiredKey(AWSPipelineOutputsSchema.fields.PipelineArn),
    );
  }
  /**
   * The IngestEndpointUrls getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IngestEndpointUrls() {
    return this.readOutput(
      "IngestEndpointUrls",
      Schema.requiredKey(AWSPipelineOutputsSchema.fields.IngestEndpointUrls),
    );
  }
  /**
   * The VpcEndpoints getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get VpcEndpoints() {
    return this.readOutput(
      "VpcEndpoints",
      Schema.requiredKey(AWSPipelineOutputsSchema.fields.VpcEndpoints),
    );
  }
  /**
   * The VpcEndpointService getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get VpcEndpointService() {
    return this.readOutput(
      "VpcEndpointService",
      Schema.requiredKey(AWSPipelineOutputsSchema.fields.VpcEndpointService),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSPipelineOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSPipelineOutputsSchema.fields, name);
  }
}

/**
 * The createAWSPipelineDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSPipelineDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSPipelineResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPipelineResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSPipelineResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSPipelineResource(fields);
}

/**
 * The AWSPipeline function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSPipeline = Effect.fn("AWSPipeline")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSPipelineProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSPipelinePropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSPipelineResourceTypeSchema,
    {
      propsSchema: AWSPipelinePropsSchema,
      requestSchema: AWSPipelineRequestSchema,
      outputsSchema: AWSPipelineOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSPipelineResource = createAWSPipelineDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
