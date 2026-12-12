// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMaxProperties as Schema_isMaxProperties,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isMinProperties as Schema_isMinProperties,
  isPropertyNames as Schema_isPropertyNames,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

export const BadRequestException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type BadRequestException = typeof BadRequestException.Type;

export const ConflictException = BadRequestException;

export type ConflictException = typeof ConflictException.Type;

export const ForbiddenException = BadRequestException;

export type ForbiddenException = typeof ForbiddenException.Type;

export const InternalServerErrorException = BadRequestException;

export type InternalServerErrorException =
  typeof InternalServerErrorException.Type;

export const NotFoundException = BadRequestException;

export type NotFoundException = typeof NotFoundException.Type;

export const ServiceUnavailableException = BadRequestException;

export type ServiceUnavailableException =
  typeof ServiceUnavailableException.Type;

export const TooManyRequestsException = BadRequestException;

export type TooManyRequestsException = typeof TooManyRequestsException.Type;

export const UnauthorizedException = BadRequestException;

export type UnauthorizedException = typeof UnauthorizedException.Type;

export const DeleteConnectorRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    connectorArn: Schema_String,
    currentVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type DeleteConnectorRequest = typeof DeleteConnectorRequest.Type;

export const DeleteCustomPluginRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    customPluginArn: Schema_String,
  }),
);

export type DeleteCustomPluginRequest = typeof DeleteCustomPluginRequest.Type;

export const DeleteWorkerConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      workerConfigurationArn: Schema_String,
    }),
  );

export type DeleteWorkerConfigurationRequest =
  typeof DeleteWorkerConfigurationRequest.Type;

export const DescribeConnectorRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    connectorArn: Schema_String,
  }),
);

export type DescribeConnectorRequest = typeof DescribeConnectorRequest.Type;

export const DescribeConnectorOperationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      connectorOperationArn: Schema_String,
    }),
  );

export type DescribeConnectorOperationRequest =
  typeof DescribeConnectorOperationRequest.Type;

export const DescribeCustomPluginRequest = DeleteCustomPluginRequest;

export type DescribeCustomPluginRequest =
  typeof DescribeCustomPluginRequest.Type;

export const DescribeWorkerConfigurationRequest =
  DeleteWorkerConfigurationRequest;

export type DescribeWorkerConfigurationRequest =
  typeof DescribeWorkerConfigurationRequest.Type;

export const ListConnectorOperationsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      connectorArn: Schema_String,
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListConnectorOperationsRequest =
  typeof ListConnectorOperationsRequest.Type;

export const ListConnectorsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    connectorNamePrefix: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListConnectorsRequest = typeof ListConnectorsRequest.Type;

export const ListCustomPluginsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    namePrefix: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListCustomPluginsRequest = typeof ListCustomPluginsRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const ListWorkerConfigurationsRequest = ListCustomPluginsRequest;

export type ListWorkerConfigurationsRequest =
  typeof ListWorkerConfigurationsRequest.Type;

export const PauseConnectorRequest = DescribeConnectorRequest;

export type PauseConnectorRequest = typeof PauseConnectorRequest.Type;

export const PauseConnectorResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      connectorArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      connectorOperationArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
);

export type PauseConnectorResponseContent =
  typeof PauseConnectorResponseContent.Type;

export const RestartConnectorRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    connectorArn: Schema_String,
    onlyFailedTasks: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }),
);

export type RestartConnectorRequest = typeof RestartConnectorRequest.Type;

export const RestartConnectorResponseContent = PauseConnectorResponseContent;

export type RestartConnectorResponseContent =
  typeof RestartConnectorResponseContent.Type;

export const ResumeConnectorRequest = DescribeConnectorRequest;

export type ResumeConnectorRequest = typeof ResumeConnectorRequest.Type;

export const ResumeConnectorResponseContent = PauseConnectorResponseContent;

export type ResumeConnectorResponseContent =
  typeof ResumeConnectorResponseContent.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String,
    tagKeys: Schema_Array(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const ConnectorConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String)
    .annotate({ format: "password" })
    .check(
      Schema_isPropertyNames(Schema_String).annotate({
        identifier: "ConnectorConfiguration",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type ConnectorConfiguration = typeof ConnectorConfiguration.Type;

export const NetworkType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NetworkType" }),
);

export type NetworkType = typeof NetworkType.Type;

export const WorkerConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    revision: Schema_Number.annotate({ default: 0 }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(9223372036854776000).annotate({
        expected: "a value less than or equal to 9223372036854776000",
      }),
    ),
    workerConfigurationArn: Schema_String,
  }).annotate({ identifier: "WorkerConfiguration" }),
);

export type WorkerConfiguration = typeof WorkerConfiguration.Type;

export const Tags = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinCodePoints(0), Schema_isMaxCodePoints(256)),
  ).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(200).annotate({
      expected: "a value with at most 200 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ).annotate({
      identifier: "Tags",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Tags = typeof Tags.Type;

export const ConnectorState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConnectorState" }),
);

export type ConnectorState = typeof ConnectorState.Type;

export const CustomPluginContentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CustomPluginContentType" }),
);

export type CustomPluginContentType = typeof CustomPluginContentType.Type;

export const CustomPluginState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CustomPluginState" }),
);

export type CustomPluginState = typeof CustomPluginState.Type;

export const WorkerConfigurationRevisionSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      creationTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      revision: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    }).annotate({ identifier: "WorkerConfigurationRevisionSummary" }),
  );

export type WorkerConfigurationRevisionSummary =
  typeof WorkerConfigurationRevisionSummary.Type;

export const WorkerConfigurationState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "WorkerConfigurationState" }),
);

export type WorkerConfigurationState = typeof WorkerConfigurationState.Type;

export const WorkerConfigurationDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      revision: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      workerConfigurationArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }).annotate({ identifier: "WorkerConfigurationDescription" }),
);

export type WorkerConfigurationDescription =
  typeof WorkerConfigurationDescription.Type;

export const StateDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    code: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "StateDescription" }),
);

export type StateDescription = typeof StateDescription.Type;

export const ConnectorOperationState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConnectorOperationState" }),
);

export type ConnectorOperationState = typeof ConnectorOperationState.Type;

export const ConnectorOperationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConnectorOperationType" }),
);

export type ConnectorOperationType = typeof ConnectorOperationType.Type;

export const WorkerConfigurationRevisionDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      creationTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      propertiesFileContent: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
      ),
      revision: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    }).annotate({ identifier: "WorkerConfigurationRevisionDescription" }),
  );

export type WorkerConfigurationRevisionDescription =
  typeof WorkerConfigurationRevisionDescription.Type;

export const ConnectorConfigurationUpdate = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(Schema_String, Schema_String)
      .annotate({ format: "password" })
      .check(
        Schema_isPropertyNames(Schema_String).annotate({
          identifier: "ConnectorConfigurationUpdate",
          expected: "an object with property names matching the schema",
        }),
      ),
);

export type ConnectorConfigurationUpdate =
  typeof ConnectorConfigurationUpdate.Type;

export const WorkerConfigurationUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    revision: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(9223372036854776000).annotate({
        expected: "a value less than or equal to 9223372036854776000",
      }),
    ),
    workerConfigurationArn: Schema_String,
  }).annotate({ identifier: "WorkerConfigurationUpdate" }),
);

export type WorkerConfigurationUpdate = typeof WorkerConfigurationUpdate.Type;

export const ProvisionedCapacity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    mcuCount: Schema_Number.annotate({ default: 0 }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(8).annotate({
        expected: "a value less than or equal to 8",
      }),
    ),
    workerCount: Schema_Number.annotate({ default: 0 }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "ProvisionedCapacity" }),
);

export type ProvisionedCapacity = typeof ProvisionedCapacity.Type;

export const KafkaClusterClientAuthenticationType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "KafkaClusterClientAuthenticationType",
    }),
  );

export type KafkaClusterClientAuthenticationType =
  typeof KafkaClusterClientAuthenticationType.Type;

export const KafkaClusterEncryptionInTransitType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "KafkaClusterEncryptionInTransitType",
    }),
  );

export type KafkaClusterEncryptionInTransitType =
  typeof KafkaClusterEncryptionInTransitType.Type;

export const CustomPlugin = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    customPluginArn: Schema_String,
    revision: Schema_Number.annotate({ default: 0 }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(9223372036854776000).annotate({
        expected: "a value less than or equal to 9223372036854776000",
      }),
    ),
  }).annotate({ identifier: "CustomPlugin" }),
);

export type CustomPlugin = typeof CustomPlugin.Type;

export const S3Location = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bucketArn: Schema_String,
    fileKey: Schema_String,
    objectVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "S3Location" }),
);

export type S3Location = typeof S3Location.Type;

export const ProvisionedCapacityDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      mcuCount: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      workerCount: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    }).annotate({ identifier: "ProvisionedCapacityDescription" }),
);

export type ProvisionedCapacityDescription =
  typeof ProvisionedCapacityDescription.Type;

export const CustomPluginDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    customPluginArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    revision: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "CustomPluginDescription" }),
);

export type CustomPluginDescription = typeof CustomPluginDescription.Type;

export const ConnectorOperationStepType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConnectorOperationStepType" }),
);

export type ConnectorOperationStepType = typeof ConnectorOperationStepType.Type;

export const ConnectorOperationStepState = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "ConnectorOperationStepState" }),
);

export type ConnectorOperationStepState =
  typeof ConnectorOperationStepState.Type;

export const CustomPluginFileDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      fileMd5: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      fileSize: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    }).annotate({ identifier: "CustomPluginFileDescription" }),
);

export type CustomPluginFileDescription =
  typeof CustomPluginFileDescription.Type;

export const ProvisionedCapacityUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    mcuCount: Schema_Number.annotate({ default: 0 }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(8).annotate({
        expected: "a value less than or equal to 8",
      }),
    ),
    workerCount: Schema_Number.annotate({ default: 0 }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "ProvisionedCapacityUpdate" }),
);

export type ProvisionedCapacityUpdate = typeof ProvisionedCapacityUpdate.Type;

export const CustomPluginUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    customPluginArn: Schema_String,
    revision: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(9223372036854776000).annotate({
        expected: "a value less than or equal to 9223372036854776000",
      }),
    ),
  }).annotate({ identifier: "CustomPluginUpdate" }),
);

export type CustomPluginUpdate = typeof CustomPluginUpdate.Type;

export const ScaleInPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    cpuUtilizationPercentage: Schema_Number.annotate({ default: 0 }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(100).annotate({
        expected: "a value less than or equal to 100",
      }),
    ),
  }).annotate({ identifier: "ScaleInPolicy" }),
);

export type ScaleInPolicy = typeof ScaleInPolicy.Type;

export const ScaleOutPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    cpuUtilizationPercentage: Schema_Number.annotate({ default: 0 }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(100).annotate({
        expected: "a value less than or equal to 100",
      }),
    ),
  }).annotate({ identifier: "ScaleOutPolicy" }),
);

export type ScaleOutPolicy = typeof ScaleOutPolicy.Type;

export const Vpc = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    securityGroups: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    subnets: Schema_Array(Schema_String),
  }).annotate({ identifier: "Vpc" }),
);

export type Vpc = typeof Vpc.Type;

export const CloudWatchLogsLogDelivery = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    enabled: Schema_Boolean.annotate({ default: false }),
    logGroup: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "CloudWatchLogsLogDelivery" }),
);

export type CloudWatchLogsLogDelivery = typeof CloudWatchLogsLogDelivery.Type;

export const FirehoseLogDelivery = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    deliveryStream: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    enabled: Schema_Boolean.annotate({ default: false }),
  }).annotate({ identifier: "FirehoseLogDelivery" }),
);

export type FirehoseLogDelivery = typeof FirehoseLogDelivery.Type;

export const S3LogDelivery = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bucket: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    enabled: Schema_Boolean.annotate({ default: false }),
    prefix: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "S3LogDelivery" }),
);

export type S3LogDelivery = typeof S3LogDelivery.Type;

export const ScaleInPolicyDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    cpuUtilizationPercentage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ScaleInPolicyDescription" }),
);

export type ScaleInPolicyDescription = typeof ScaleInPolicyDescription.Type;

export const ScaleOutPolicyDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    cpuUtilizationPercentage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ScaleOutPolicyDescription" }),
);

export type ScaleOutPolicyDescription = typeof ScaleOutPolicyDescription.Type;

export const VpcDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    securityGroups: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    subnets: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "VpcDescription" }),
);

export type VpcDescription = typeof VpcDescription.Type;

export const CloudWatchLogsLogDeliveryDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      enabled: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      logGroup: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "CloudWatchLogsLogDeliveryDescription" }),
  );

export type CloudWatchLogsLogDeliveryDescription =
  typeof CloudWatchLogsLogDeliveryDescription.Type;

export const FirehoseLogDeliveryDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      deliveryStream: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      enabled: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }).annotate({ identifier: "FirehoseLogDeliveryDescription" }),
);

export type FirehoseLogDeliveryDescription =
  typeof FirehoseLogDeliveryDescription.Type;

export const S3LogDeliveryDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bucket: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    enabled: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    prefix: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "S3LogDeliveryDescription" }),
);

export type S3LogDeliveryDescription = typeof S3LogDeliveryDescription.Type;

export const S3LocationDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bucketArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    fileKey: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    objectVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "S3LocationDescription" }),
);

export type S3LocationDescription = typeof S3LocationDescription.Type;

export const ScaleInPolicyUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    cpuUtilizationPercentage: Schema_Number.annotate({ default: 0 }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(100).annotate({
        expected: "a value less than or equal to 100",
      }),
    ),
  }).annotate({ identifier: "ScaleInPolicyUpdate" }),
);

export type ScaleInPolicyUpdate = typeof ScaleInPolicyUpdate.Type;

export const ScaleOutPolicyUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    cpuUtilizationPercentage: Schema_Number.annotate({ default: 0 }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(100).annotate({
        expected: "a value less than or equal to 100",
      }),
    ),
  }).annotate({ identifier: "ScaleOutPolicyUpdate" }),
);

export type ScaleOutPolicyUpdate = typeof ScaleOutPolicyUpdate.Type;

export const CreateWorkerConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
      ),
      propertiesFileContent: Schema_String.annotate({ format: "password" }),
      tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    }),
  );

export type CreateWorkerConfigurationRequest =
  typeof CreateWorkerConfigurationRequest.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String,
    tags: Tags,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreateConnectorResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      connectorArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      connectorName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      connectorState: Schema_optionalKey(
        optionalRestJsonMember(ConnectorState),
      ),
    }),
);

export type CreateConnectorResponseContent =
  typeof CreateConnectorResponseContent.Type;

export const DeleteConnectorResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      connectorArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      connectorState: Schema_optionalKey(
        optionalRestJsonMember(ConnectorState),
      ),
    }),
);

export type DeleteConnectorResponseContent =
  typeof DeleteConnectorResponseContent.Type;

export const UpdateConnectorResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      connectorArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      connectorState: Schema_optionalKey(
        optionalRestJsonMember(ConnectorState),
      ),
      connectorOperationArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
);

export type UpdateConnectorResponseContent =
  typeof UpdateConnectorResponseContent.Type;

export const CreateCustomPluginResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      customPluginArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      customPluginState: Schema_optionalKey(
        optionalRestJsonMember(CustomPluginState),
      ),
      name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      revision: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type CreateCustomPluginResponseContent =
  typeof CreateCustomPluginResponseContent.Type;

export const DeleteCustomPluginResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      customPluginArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      customPluginState: Schema_optionalKey(
        optionalRestJsonMember(CustomPluginState),
      ),
    }),
  );

export type DeleteCustomPluginResponseContent =
  typeof DeleteCustomPluginResponseContent.Type;

export const CreateWorkerConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      creationTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      latestRevision: Schema_optionalKey(
        optionalRestJsonMember(WorkerConfigurationRevisionSummary),
      ),
      name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      workerConfigurationArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      workerConfigurationState: Schema_optionalKey(
        optionalRestJsonMember(WorkerConfigurationState),
      ),
    }),
  );

export type CreateWorkerConfigurationResponseContent =
  typeof CreateWorkerConfigurationResponseContent.Type;

export const DeleteWorkerConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      workerConfigurationArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      workerConfigurationState: Schema_optionalKey(
        optionalRestJsonMember(WorkerConfigurationState),
      ),
    }),
  );

export type DeleteWorkerConfigurationResponseContent =
  typeof DeleteWorkerConfigurationResponseContent.Type;

export const WorkerConfigurationSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    creationTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    latestRevision: Schema_optionalKey(
      optionalRestJsonMember(WorkerConfigurationRevisionSummary),
    ),
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    workerConfigurationArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    workerConfigurationState: Schema_optionalKey(
      optionalRestJsonMember(WorkerConfigurationState),
    ),
  }).annotate({ identifier: "WorkerConfigurationSummary" }),
);

export type WorkerConfigurationSummary = typeof WorkerConfigurationSummary.Type;

export const ConnectorOperationSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    connectorOperationArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    connectorOperationType: Schema_optionalKey(
      optionalRestJsonMember(ConnectorOperationType),
    ),
    connectorOperationState: Schema_optionalKey(
      optionalRestJsonMember(ConnectorOperationState),
    ),
    creationTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    endTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "ConnectorOperationSummary" }),
);

export type ConnectorOperationSummary = typeof ConnectorOperationSummary.Type;

export const DescribeWorkerConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      creationTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      latestRevision: Schema_optionalKey(
        optionalRestJsonMember(WorkerConfigurationRevisionDescription),
      ),
      name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      workerConfigurationArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      workerConfigurationState: Schema_optionalKey(
        optionalRestJsonMember(WorkerConfigurationState),
      ),
    }),
  );

export type DescribeWorkerConfigurationResponseContent =
  typeof DescribeWorkerConfigurationResponseContent.Type;

export const KafkaClusterClientAuthentication =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      authenticationType: KafkaClusterClientAuthenticationType,
    }).annotate({ identifier: "KafkaClusterClientAuthentication" }),
  );

export type KafkaClusterClientAuthentication =
  typeof KafkaClusterClientAuthentication.Type;

export const KafkaClusterClientAuthenticationDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      authenticationType: Schema_optionalKey(
        optionalRestJsonMember(KafkaClusterClientAuthenticationType),
      ),
    }).annotate({ identifier: "KafkaClusterClientAuthenticationDescription" }),
  );

export type KafkaClusterClientAuthenticationDescription =
  typeof KafkaClusterClientAuthenticationDescription.Type;

export const KafkaClusterEncryptionInTransit = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      encryptionType: KafkaClusterEncryptionInTransitType,
    }).annotate({ identifier: "KafkaClusterEncryptionInTransit" }),
);

export type KafkaClusterEncryptionInTransit =
  typeof KafkaClusterEncryptionInTransit.Type;

export const KafkaClusterEncryptionInTransitDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      encryptionType: Schema_optionalKey(
        optionalRestJsonMember(KafkaClusterEncryptionInTransitType),
      ),
    }).annotate({ identifier: "KafkaClusterEncryptionInTransitDescription" }),
  );

export type KafkaClusterEncryptionInTransitDescription =
  typeof KafkaClusterEncryptionInTransitDescription.Type;

export const Plugin = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    customPlugin: CustomPlugin,
  }).annotate({ identifier: "Plugin" }),
);

export type Plugin = typeof Plugin.Type;

export const CustomPluginLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    s3Location: S3Location,
  }).annotate({ identifier: "CustomPluginLocation" }),
);

export type CustomPluginLocation = typeof CustomPluginLocation.Type;

export const PluginDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    customPlugin: Schema_optionalKey(
      optionalRestJsonMember(CustomPluginDescription),
    ),
  }).annotate({ identifier: "PluginDescription" }),
);

export type PluginDescription = typeof PluginDescription.Type;

export const ConnectorOperationStep = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    stepType: Schema_optionalKey(
      optionalRestJsonMember(ConnectorOperationStepType),
    ),
    stepState: Schema_optionalKey(
      optionalRestJsonMember(ConnectorOperationStepState),
    ),
  }).annotate({ identifier: "ConnectorOperationStep" }),
);

export type ConnectorOperationStep = typeof ConnectorOperationStep.Type;

export const PluginUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    customPlugin: CustomPluginUpdate,
  }).annotate({ identifier: "PluginUpdate" }),
);

export type PluginUpdate = typeof PluginUpdate.Type;

export const AutoScaling = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maxWorkerCount: Schema_Number.annotate({ default: 0 }).check(
      Schema_isFinite(),
    ),
    mcuCount: Schema_Number.annotate({ default: 0 }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(8).annotate({
        expected: "a value less than or equal to 8",
      }),
    ),
    minWorkerCount: Schema_Number.annotate({ default: 0 }).check(
      Schema_isFinite(),
    ),
    scaleInPolicy: Schema_optionalKey(optionalRestJsonMember(ScaleInPolicy)),
    scaleOutPolicy: Schema_optionalKey(optionalRestJsonMember(ScaleOutPolicy)),
    maxAutoscalingTaskCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "AutoScaling" }),
);

export type AutoScaling = typeof AutoScaling.Type;

export const ApacheKafkaCluster = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bootstrapServers: Schema_String,
    vpc: Vpc,
  }).annotate({ identifier: "ApacheKafkaCluster" }),
);

export type ApacheKafkaCluster = typeof ApacheKafkaCluster.Type;

export const WorkerLogDelivery = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    cloudWatchLogs: Schema_optionalKey(
      optionalRestJsonMember(CloudWatchLogsLogDelivery),
    ),
    firehose: Schema_optionalKey(optionalRestJsonMember(FirehoseLogDelivery)),
    s3: Schema_optionalKey(optionalRestJsonMember(S3LogDelivery)),
  }).annotate({ identifier: "WorkerLogDelivery" }),
);

export type WorkerLogDelivery = typeof WorkerLogDelivery.Type;

export const AutoScalingDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maxWorkerCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    mcuCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    minWorkerCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    scaleInPolicy: Schema_optionalKey(
      optionalRestJsonMember(ScaleInPolicyDescription),
    ),
    scaleOutPolicy: Schema_optionalKey(
      optionalRestJsonMember(ScaleOutPolicyDescription),
    ),
    maxAutoscalingTaskCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "AutoScalingDescription" }),
);

export type AutoScalingDescription = typeof AutoScalingDescription.Type;

export const ApacheKafkaClusterDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      bootstrapServers: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      vpc: Schema_optionalKey(optionalRestJsonMember(VpcDescription)),
    }).annotate({ identifier: "ApacheKafkaClusterDescription" }),
);

export type ApacheKafkaClusterDescription =
  typeof ApacheKafkaClusterDescription.Type;

export const WorkerLogDeliveryDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      cloudWatchLogs: Schema_optionalKey(
        optionalRestJsonMember(CloudWatchLogsLogDeliveryDescription),
      ),
      firehose: Schema_optionalKey(
        optionalRestJsonMember(FirehoseLogDeliveryDescription),
      ),
      s3: Schema_optionalKey(optionalRestJsonMember(S3LogDeliveryDescription)),
    }).annotate({ identifier: "WorkerLogDeliveryDescription" }),
);

export type WorkerLogDeliveryDescription =
  typeof WorkerLogDeliveryDescription.Type;

export const CustomPluginLocationDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      s3Location: Schema_optionalKey(
        optionalRestJsonMember(S3LocationDescription),
      ),
    }).annotate({ identifier: "CustomPluginLocationDescription" }),
);

export type CustomPluginLocationDescription =
  typeof CustomPluginLocationDescription.Type;

export const AutoScalingUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maxWorkerCount: Schema_Number.annotate({ default: 0 }).check(
      Schema_isFinite(),
    ),
    mcuCount: Schema_Number.annotate({ default: 0 }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(8).annotate({
        expected: "a value less than or equal to 8",
      }),
    ),
    minWorkerCount: Schema_Number.annotate({ default: 0 }).check(
      Schema_isFinite(),
    ),
    scaleInPolicy: ScaleInPolicyUpdate,
    scaleOutPolicy: ScaleOutPolicyUpdate,
    maxAutoscalingTaskCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "AutoScalingUpdate" }),
);

export type AutoScalingUpdate = typeof AutoScalingUpdate.Type;

export const ListWorkerConfigurationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      workerConfigurations: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(WorkerConfigurationSummary)),
      ),
    }),
  );

export type ListWorkerConfigurationsResponseContent =
  typeof ListWorkerConfigurationsResponseContent.Type;

export const ListConnectorOperationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      connectorOperations: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ConnectorOperationSummary)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListConnectorOperationsResponseContent =
  typeof ListConnectorOperationsResponseContent.Type;

export const CreateCustomPluginRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    contentType: CustomPluginContentType,
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    location: CustomPluginLocation,
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
  }),
);

export type CreateCustomPluginRequest = typeof CreateCustomPluginRequest.Type;

export const Capacity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    autoScaling: Schema_optionalKey(optionalRestJsonMember(AutoScaling)),
    provisionedCapacity: Schema_optionalKey(
      optionalRestJsonMember(ProvisionedCapacity),
    ),
  }).annotate({ identifier: "Capacity" }),
);

export type Capacity = typeof Capacity.Type;

export const KafkaCluster = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    apacheKafkaCluster: ApacheKafkaCluster,
  }).annotate({ identifier: "KafkaCluster" }),
);

export type KafkaCluster = typeof KafkaCluster.Type;

export const LogDelivery = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workerLogDelivery: WorkerLogDelivery,
  }).annotate({ identifier: "LogDelivery" }),
);

export type LogDelivery = typeof LogDelivery.Type;

export const CapacityDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    autoScaling: Schema_optionalKey(
      optionalRestJsonMember(AutoScalingDescription),
    ),
    provisionedCapacity: Schema_optionalKey(
      optionalRestJsonMember(ProvisionedCapacityDescription),
    ),
  }).annotate({ identifier: "CapacityDescription" }),
);

export type CapacityDescription = typeof CapacityDescription.Type;

export const KafkaClusterDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    apacheKafkaCluster: Schema_optionalKey(
      optionalRestJsonMember(ApacheKafkaClusterDescription),
    ),
  }).annotate({ identifier: "KafkaClusterDescription" }),
);

export type KafkaClusterDescription = typeof KafkaClusterDescription.Type;

export const LogDeliveryDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workerLogDelivery: Schema_optionalKey(
      optionalRestJsonMember(WorkerLogDeliveryDescription),
    ),
  }).annotate({ identifier: "LogDeliveryDescription" }),
);

export type LogDeliveryDescription = typeof LogDeliveryDescription.Type;

export const CustomPluginRevisionSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      contentType: Schema_optionalKey(
        optionalRestJsonMember(CustomPluginContentType),
      ),
      creationTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      fileDescription: Schema_optionalKey(
        optionalRestJsonMember(CustomPluginFileDescription),
      ),
      location: Schema_optionalKey(
        optionalRestJsonMember(CustomPluginLocationDescription),
      ),
      revision: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    }).annotate({ identifier: "CustomPluginRevisionSummary" }),
);

export type CustomPluginRevisionSummary =
  typeof CustomPluginRevisionSummary.Type;

export const CapacityUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    autoScaling: Schema_optionalKey(optionalRestJsonMember(AutoScalingUpdate)),
    provisionedCapacity: Schema_optionalKey(
      optionalRestJsonMember(ProvisionedCapacityUpdate),
    ),
  }).annotate({ identifier: "CapacityUpdate" }),
);

export type CapacityUpdate = typeof CapacityUpdate.Type;

export const CreateConnectorRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    capacity: Capacity,
    connectorConfiguration: ConnectorConfiguration,
    connectorDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    connectorName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
    kafkaCluster: KafkaCluster,
    kafkaClusterClientAuthentication: KafkaClusterClientAuthentication,
    kafkaClusterEncryptionInTransit: KafkaClusterEncryptionInTransit,
    kafkaConnectVersion: Schema_String,
    logDelivery: Schema_optionalKey(optionalRestJsonMember(LogDelivery)),
    networkType: Schema_optionalKey(optionalRestJsonMember(NetworkType)),
    plugins: Schema_Array(Plugin),
    serviceExecutionRoleArn: Schema_String,
    workerConfiguration: Schema_optionalKey(
      optionalRestJsonMember(WorkerConfiguration),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
  }),
);

export type CreateConnectorRequest = typeof CreateConnectorRequest.Type;

export const WorkerSetting = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    capacity: Schema_optionalKey(optionalRestJsonMember(CapacityDescription)),
    plugins: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(PluginDescription)),
    ),
    workerConfiguration: Schema_optionalKey(
      optionalRestJsonMember(WorkerConfigurationDescription),
    ),
    useDefaultWorkerConfiguration: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "WorkerSetting" }),
);

export type WorkerSetting = typeof WorkerSetting.Type;

export const DescribeConnectorResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      capacity: Schema_optionalKey(optionalRestJsonMember(CapacityDescription)),
      connectorArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      connectorConfiguration: Schema_optionalKey(
        optionalRestJsonMember(ConnectorConfiguration),
      ),
      connectorDescription: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      connectorName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      connectorState: Schema_optionalKey(
        optionalRestJsonMember(ConnectorState),
      ),
      creationTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      currentVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      kafkaCluster: Schema_optionalKey(
        optionalRestJsonMember(KafkaClusterDescription),
      ),
      kafkaClusterClientAuthentication: Schema_optionalKey(
        optionalRestJsonMember(KafkaClusterClientAuthenticationDescription),
      ),
      kafkaClusterEncryptionInTransit: Schema_optionalKey(
        optionalRestJsonMember(KafkaClusterEncryptionInTransitDescription),
      ),
      kafkaConnectVersion: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      logDelivery: Schema_optionalKey(
        optionalRestJsonMember(LogDeliveryDescription),
      ),
      networkType: Schema_optionalKey(optionalRestJsonMember(NetworkType)),
      plugins: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(PluginDescription)),
      ),
      serviceExecutionRoleArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      workerConfiguration: Schema_optionalKey(
        optionalRestJsonMember(WorkerConfigurationDescription),
      ),
      stateDescription: Schema_optionalKey(
        optionalRestJsonMember(StateDescription),
      ),
    }),
  );

export type DescribeConnectorResponseContent =
  typeof DescribeConnectorResponseContent.Type;

export const ConnectorSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    capacity: Schema_optionalKey(optionalRestJsonMember(CapacityDescription)),
    connectorArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    connectorDescription: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    connectorName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    connectorState: Schema_optionalKey(optionalRestJsonMember(ConnectorState)),
    creationTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    currentVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    kafkaCluster: Schema_optionalKey(
      optionalRestJsonMember(KafkaClusterDescription),
    ),
    kafkaClusterClientAuthentication: Schema_optionalKey(
      optionalRestJsonMember(KafkaClusterClientAuthenticationDescription),
    ),
    kafkaClusterEncryptionInTransit: Schema_optionalKey(
      optionalRestJsonMember(KafkaClusterEncryptionInTransitDescription),
    ),
    kafkaConnectVersion: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    logDelivery: Schema_optionalKey(
      optionalRestJsonMember(LogDeliveryDescription),
    ),
    networkType: Schema_optionalKey(optionalRestJsonMember(NetworkType)),
    plugins: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(PluginDescription)),
    ),
    serviceExecutionRoleArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    workerConfiguration: Schema_optionalKey(
      optionalRestJsonMember(WorkerConfigurationDescription),
    ),
  }).annotate({ identifier: "ConnectorSummary" }),
);

export type ConnectorSummary = typeof ConnectorSummary.Type;

export const DescribeCustomPluginResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      creationTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      customPluginArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      customPluginState: Schema_optionalKey(
        optionalRestJsonMember(CustomPluginState),
      ),
      description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      latestRevision: Schema_optionalKey(
        optionalRestJsonMember(CustomPluginRevisionSummary),
      ),
      name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      stateDescription: Schema_optionalKey(
        optionalRestJsonMember(StateDescription),
      ),
    }),
  );

export type DescribeCustomPluginResponseContent =
  typeof DescribeCustomPluginResponseContent.Type;

export const CustomPluginSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    creationTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    customPluginArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    customPluginState: Schema_optionalKey(
      optionalRestJsonMember(CustomPluginState),
    ),
    description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    latestRevision: Schema_optionalKey(
      optionalRestJsonMember(CustomPluginRevisionSummary),
    ),
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "CustomPluginSummary" }),
);

export type CustomPluginSummary = typeof CustomPluginSummary.Type;

export const UpdateConnectorRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    capacity: Schema_optionalKey(optionalRestJsonMember(CapacityUpdate)),
    connectorConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ConnectorConfigurationUpdate),
    ),
    skipHealthValidation: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    connectorArn: Schema_String,
    currentVersion: Schema_String,
    plugins: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(PluginUpdate)),
    ),
    workerConfiguration: Schema_optionalKey(
      optionalRestJsonMember(WorkerConfigurationUpdate),
    ),
    useDefaultWorkerConfiguration: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }),
);

export type UpdateConnectorRequest = typeof UpdateConnectorRequest.Type;

export const DescribeConnectorOperationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      connectorArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      connectorOperationArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      connectorOperationState: Schema_optionalKey(
        optionalRestJsonMember(ConnectorOperationState),
      ),
      connectorOperationType: Schema_optionalKey(
        optionalRestJsonMember(ConnectorOperationType),
      ),
      operationSteps: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ConnectorOperationStep)),
      ),
      originWorkerSetting: Schema_optionalKey(
        optionalRestJsonMember(WorkerSetting),
      ),
      originConnectorConfiguration: Schema_optionalKey(
        optionalRestJsonMember(ConnectorConfiguration),
      ),
      targetWorkerSetting: Schema_optionalKey(
        optionalRestJsonMember(WorkerSetting),
      ),
      targetConnectorConfiguration: Schema_optionalKey(
        optionalRestJsonMember(ConnectorConfiguration),
      ),
      errorInfo: Schema_optionalKey(optionalRestJsonMember(StateDescription)),
      creationTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      endTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }),
  );

export type DescribeConnectorOperationResponseContent =
  typeof DescribeConnectorOperationResponseContent.Type;

export const ListConnectorsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      connectors: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ConnectorSummary)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListConnectorsResponseContent =
  typeof ListConnectorsResponseContent.Type;

export const ListCustomPluginsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      customPlugins: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(CustomPluginSummary)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListCustomPluginsResponseContent =
  typeof ListCustomPluginsResponseContent.Type;
