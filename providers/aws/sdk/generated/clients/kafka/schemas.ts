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
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9A-Za-z][0-9A-Za-z-]{0,}$", "u")),
);

export const BatchAssociateScramSecretRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ClusterArn: Schema_String,
      secretArnList: Schema_Array(Schema_String),
    }),
  );

export type BatchAssociateScramSecretRequest =
  typeof BatchAssociateScramSecretRequest.Type;

export const BadRequestException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    invalidParameter: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type BadRequestException = typeof BadRequestException.Type;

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

export const BatchDisassociateScramSecretRequest =
  BatchAssociateScramSecretRequest;

export type BatchDisassociateScramSecretRequest =
  typeof BatchDisassociateScramSecretRequest.Type;

export const CreateChannelResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      channelArn: Schema_String,
      clusterOperationArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
);

export type CreateChannelResponseContent =
  typeof CreateChannelResponseContent.Type;

export const ConflictException = BadRequestException;

export type ConflictException = typeof ConflictException.Type;

export const CreateConfigurationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    kafkaVersions: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    name: Schema_String,
    serverProperties: Schema_String,
  }),
);

export type CreateConfigurationRequest = typeof CreateConfigurationRequest.Type;

export const CreateTopicRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterArn: Schema_String,
    topicName: Schema_String,
    partitionCount: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    replicationFactor: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    configs: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type CreateTopicRequest = typeof CreateTopicRequest.Type;

export const ClusterConnectivityException = BadRequestException;

export type ClusterConnectivityException =
  typeof ClusterConnectivityException.Type;

export const ControllerMovedException = BadRequestException;

export type ControllerMovedException = typeof ControllerMovedException.Type;

export const GroupSubscribedToTopicException = BadRequestException;

export type GroupSubscribedToTopicException =
  typeof GroupSubscribedToTopicException.Type;

export const KafkaRequestException = BadRequestException;

export type KafkaRequestException = typeof KafkaRequestException.Type;

export const KafkaTimeoutException = BadRequestException;

export type KafkaTimeoutException = typeof KafkaTimeoutException.Type;

export const NotControllerException = BadRequestException;

export type NotControllerException = typeof NotControllerException.Type;

export const ReassignmentInProgressException = BadRequestException;

export type ReassignmentInProgressException =
  typeof ReassignmentInProgressException.Type;

export const TopicExistsException = BadRequestException;

export type TopicExistsException = typeof TopicExistsException.Type;

export const UnknownTopicOrPartitionException = BadRequestException;

export type UnknownTopicOrPartitionException =
  typeof UnknownTopicOrPartitionException.Type;

export const DeleteChannelRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ChannelArn: Schema_String,
    ClusterArn: Schema_String,
  }),
);

export type DeleteChannelRequest = typeof DeleteChannelRequest.Type;

export const DeleteChannelResponseContent = CreateChannelResponseContent;

export type DeleteChannelResponseContent =
  typeof DeleteChannelResponseContent.Type;

export const DeleteClusterRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterArn: Schema_String,
    CurrentVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type DeleteClusterRequest = typeof DeleteClusterRequest.Type;

export const DeleteClusterPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterArn: Schema_String,
  }),
);

export type DeleteClusterPolicyRequest = typeof DeleteClusterPolicyRequest.Type;

export const DeleteConfigurationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_String,
  }),
);

export type DeleteConfigurationRequest = typeof DeleteConfigurationRequest.Type;

export const DeleteReplicatorRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CurrentVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ReplicatorArn: Schema_String,
  }),
);

export type DeleteReplicatorRequest = typeof DeleteReplicatorRequest.Type;

export const DeleteTopicRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterArn: Schema_String,
    TopicName: Schema_String,
  }),
);

export type DeleteTopicRequest = typeof DeleteTopicRequest.Type;

export const DeleteVpcConnectionRequest = DeleteConfigurationRequest;

export type DeleteVpcConnectionRequest = typeof DeleteVpcConnectionRequest.Type;

export const DescribeChannelRequest = DeleteChannelRequest;

export type DescribeChannelRequest = typeof DescribeChannelRequest.Type;

export const DescribeClusterRequest = DeleteClusterPolicyRequest;

export type DescribeClusterRequest = typeof DescribeClusterRequest.Type;

export const DescribeClusterOperationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ClusterOperationArn: Schema_String,
    }),
);

export type DescribeClusterOperationRequest =
  typeof DescribeClusterOperationRequest.Type;

export const DescribeClusterOperationV2Request =
  DescribeClusterOperationRequest;

export type DescribeClusterOperationV2Request =
  typeof DescribeClusterOperationV2Request.Type;

export const DescribeClusterV2Request = DeleteClusterPolicyRequest;

export type DescribeClusterV2Request = typeof DescribeClusterV2Request.Type;

export const DescribeConfigurationRequest = DeleteConfigurationRequest;

export type DescribeConfigurationRequest =
  typeof DescribeConfigurationRequest.Type;

export const DescribeConfigurationRevisionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Arn: Schema_String,
      Revision: Schema_Number.check(Schema_isFinite()),
    }),
  );

export type DescribeConfigurationRevisionRequest =
  typeof DescribeConfigurationRevisionRequest.Type;

export const DescribeConfigurationRevisionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      creationTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      revision: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      serverProperties: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
  );

export type DescribeConfigurationRevisionResponseContent =
  typeof DescribeConfigurationRevisionResponseContent.Type;

export const DescribeReplicatorRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ReplicatorArn: Schema_String,
  }),
);

export type DescribeReplicatorRequest = typeof DescribeReplicatorRequest.Type;

export const DescribeTopicRequest = DeleteTopicRequest;

export type DescribeTopicRequest = typeof DescribeTopicRequest.Type;

export const DescribeTopicPartitionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ClusterArn: Schema_String,
      TopicName: Schema_String,
      MaxResults: Schema_optionalKey(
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
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type DescribeTopicPartitionsRequest =
  typeof DescribeTopicPartitionsRequest.Type;

export const DescribeVpcConnectionRequest = DeleteConfigurationRequest;

export type DescribeVpcConnectionRequest =
  typeof DescribeVpcConnectionRequest.Type;

export const GetBootstrapBrokersRequest = DeleteClusterPolicyRequest;

export type GetBootstrapBrokersRequest = typeof GetBootstrapBrokersRequest.Type;

export const GetBootstrapBrokersResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      bootstrapBrokerString: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      bootstrapBrokerStringTls: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      bootstrapBrokerStringSaslScram: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      bootstrapBrokerStringSaslIam: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      bootstrapBrokerStringPublicTls: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      bootstrapBrokerStringPublicSaslScram: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      bootstrapBrokerStringPublicSaslIam: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      bootstrapBrokerStringVpcConnectivityTls: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      bootstrapBrokerStringVpcConnectivitySaslScram: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      bootstrapBrokerStringVpcConnectivitySaslIam: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      bootstrapBrokerStringIpv6: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      bootstrapBrokerStringTlsIpv6: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      bootstrapBrokerStringSaslScramIpv6: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      bootstrapBrokerStringSaslIamIpv6: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
  );

export type GetBootstrapBrokersResponseContent =
  typeof GetBootstrapBrokersResponseContent.Type;

export const GetClusterPolicyRequest = DeleteClusterPolicyRequest;

export type GetClusterPolicyRequest = typeof GetClusterPolicyRequest.Type;

export const GetClusterPolicyResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      currentVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      policy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type GetClusterPolicyResponseContent =
  typeof GetClusterPolicyResponseContent.Type;

export const GetCompatibleKafkaVersionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ClusterArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetCompatibleKafkaVersionsRequest =
  typeof GetCompatibleKafkaVersionsRequest.Type;

export const ListChannelsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterArn: Schema_String,
    MaxResults: Schema_optionalKey(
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
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    TopicNameFilter: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListChannelsRequest = typeof ListChannelsRequest.Type;

export const ListClientVpcConnectionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ClusterArn: Schema_String,
      MaxResults: Schema_optionalKey(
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
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListClientVpcConnectionsRequest =
  typeof ListClientVpcConnectionsRequest.Type;

export const ListClusterOperationsRequest = ListClientVpcConnectionsRequest;

export type ListClusterOperationsRequest =
  typeof ListClusterOperationsRequest.Type;

export const ListClusterOperationsV2Request = ListClientVpcConnectionsRequest;

export type ListClusterOperationsV2Request =
  typeof ListClusterOperationsV2Request.Type;

export const ListClustersRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterNameFilter: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    MaxResults: Schema_optionalKey(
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
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListClustersRequest = typeof ListClustersRequest.Type;

export const ListClustersV2Request = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterNameFilter: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    ClusterTypeFilter: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    MaxResults: Schema_optionalKey(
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
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListClustersV2Request = typeof ListClustersV2Request.Type;

export const ListConfigurationRevisionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Arn: Schema_String,
      MaxResults: Schema_optionalKey(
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
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListConfigurationRevisionsRequest =
  typeof ListConfigurationRevisionsRequest.Type;

export const ListConfigurationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MaxResults: Schema_optionalKey(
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
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListConfigurationsRequest = typeof ListConfigurationsRequest.Type;

export const ListKafkaVersionsRequest = ListConfigurationsRequest;

export type ListKafkaVersionsRequest = typeof ListKafkaVersionsRequest.Type;

export const ListNodesRequest = ListClientVpcConnectionsRequest;

export type ListNodesRequest = typeof ListNodesRequest.Type;

export const ListReplicatorsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MaxResults: Schema_optionalKey(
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
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ReplicatorNameFilter: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }),
);

export type ListReplicatorsRequest = typeof ListReplicatorsRequest.Type;

export const ListScramSecretsRequest = ListClientVpcConnectionsRequest;

export type ListScramSecretsRequest = typeof ListScramSecretsRequest.Type;

export const ListScramSecretsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      secretArnList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
    }),
);

export type ListScramSecretsResponseContent =
  typeof ListScramSecretsResponseContent.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const ListTopicsRequest = ListChannelsRequest;

export type ListTopicsRequest = typeof ListTopicsRequest.Type;

export const ListVpcConnectionsRequest = ListConfigurationsRequest;

export type ListVpcConnectionsRequest = typeof ListVpcConnectionsRequest.Type;

export const PutClusterPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterArn: Schema_String,
    currentVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    policy: Schema_String,
  }),
);

export type PutClusterPolicyRequest = typeof PutClusterPolicyRequest.Type;

export const PutClusterPolicyResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      currentVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type PutClusterPolicyResponseContent =
  typeof PutClusterPolicyResponseContent.Type;

export const RebootBrokerRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    brokerIds: Schema_Array(Schema_String),
    ClusterArn: Schema_String,
  }),
);

export type RebootBrokerRequest = typeof RebootBrokerRequest.Type;

export const RebootBrokerResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      clusterArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      clusterOperationArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
);

export type RebootBrokerResponseContent =
  typeof RebootBrokerResponseContent.Type;

export const RejectClientVpcConnectionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ClusterArn: Schema_String,
      vpcConnectionArn: Schema_String,
    }),
  );

export type RejectClientVpcConnectionRequest =
  typeof RejectClientVpcConnectionRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String,
    TagKeys: Schema_Array(Schema_String),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateBrokerCountRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterArn: Schema_String,
    currentVersion: Schema_String,
    targetNumberOfBrokerNodes: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(15).annotate({
        expected: "a value less than or equal to 15",
      }),
    ),
  }),
);

export type UpdateBrokerCountRequest = typeof UpdateBrokerCountRequest.Type;

export const UpdateBrokerCountResponseContent = RebootBrokerResponseContent;

export type UpdateBrokerCountResponseContent =
  typeof UpdateBrokerCountResponseContent.Type;

export const UpdateBrokerStorageResponseContent = RebootBrokerResponseContent;

export type UpdateBrokerStorageResponseContent =
  typeof UpdateBrokerStorageResponseContent.Type;

export const UpdateBrokerTypeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterArn: Schema_String,
    currentVersion: Schema_String,
    targetInstanceType: Schema_String,
  }),
);

export type UpdateBrokerTypeRequest = typeof UpdateBrokerTypeRequest.Type;

export const UpdateBrokerTypeResponseContent = RebootBrokerResponseContent;

export type UpdateBrokerTypeResponseContent =
  typeof UpdateBrokerTypeResponseContent.Type;

export const UpdateChannelResponseContent = CreateChannelResponseContent;

export type UpdateChannelResponseContent =
  typeof UpdateChannelResponseContent.Type;

export const UpdateClusterConfigurationResponseContent =
  RebootBrokerResponseContent;

export type UpdateClusterConfigurationResponseContent =
  typeof UpdateClusterConfigurationResponseContent.Type;

export const UpdateClusterKafkaVersionResponseContent =
  RebootBrokerResponseContent;

export type UpdateClusterKafkaVersionResponseContent =
  typeof UpdateClusterKafkaVersionResponseContent.Type;

export const UpdateConfigurationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_String,
    description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    serverProperties: Schema_String,
  }),
);

export type UpdateConfigurationRequest = typeof UpdateConfigurationRequest.Type;

export const UpdateConnectivityResponseContent = RebootBrokerResponseContent;

export type UpdateConnectivityResponseContent =
  typeof UpdateConnectivityResponseContent.Type;

export const UpdateMonitoringResponseContent = RebootBrokerResponseContent;

export type UpdateMonitoringResponseContent =
  typeof UpdateMonitoringResponseContent.Type;

export const UpdateRebalancingResponseContent = RebootBrokerResponseContent;

export type UpdateRebalancingResponseContent =
  typeof UpdateRebalancingResponseContent.Type;

export const UpdateSecurityResponseContent = RebootBrokerResponseContent;

export type UpdateSecurityResponseContent =
  typeof UpdateSecurityResponseContent.Type;

export const UpdateStorageResponseContent = RebootBrokerResponseContent;

export type UpdateStorageResponseContent =
  typeof UpdateStorageResponseContent.Type;

export const UpdateTopicRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterArn: Schema_String,
    TopicName: Schema_String,
    configs: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    partitionCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type UpdateTopicRequest = typeof UpdateTopicRequest.Type;

export const UnprocessedScramSecret = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    errorCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    errorMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    secretArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "UnprocessedScramSecret" }),
);

export type UnprocessedScramSecret = typeof UnprocessedScramSecret.Type;

export const EncryptionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    kmsKeyArn: Schema_String,
  }).annotate({ identifier: "EncryptionConfiguration" }),
);

export type EncryptionConfiguration = typeof EncryptionConfiguration.Type;

export const __mapOf__string = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "__mapOf__string",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type __mapOf__string = typeof __mapOf__string.Type;

export const ConfigurationInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String,
    revision: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "ConfigurationInfo" }),
);

export type ConfigurationInfo = typeof ConfigurationInfo.Type;

export const EnhancedMonitoring = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EnhancedMonitoring" }),
);

export type EnhancedMonitoring = typeof EnhancedMonitoring.Type;

export const StorageMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "StorageMode" }),
);

export type StorageMode = typeof StorageMode.Type;

export const ClusterState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ClusterState" }),
);

export type ClusterState = typeof ClusterState.Type;

export const ClusterType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ClusterType" }),
);

export type ClusterType = typeof ClusterType.Type;

export const ConfigurationRevision = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    creationTime: Schema_String.annotate({ format: "date-time" }),
    description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    revision: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "ConfigurationRevision" }),
);

export type ConfigurationRevision = typeof ConfigurationRevision.Type;

export const ConfigurationState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConfigurationState" }),
);

export type ConfigurationState = typeof ConfigurationState.Type;

export const ReplicatorState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ReplicatorState" }),
);

export type ReplicatorState = typeof ReplicatorState.Type;

export const TopicState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TopicState" }),
);

export type TopicState = typeof TopicState.Type;

export const VpcConnectionState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VpcConnectionState" }),
);

export type VpcConnectionState = typeof VpcConnectionState.Type;

export const ChannelStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ChannelStatus" }),
);

export type ChannelStatus = typeof ChannelStatus.Type;

export const ChannelDestinationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ChannelDestinationType" }),
);

export type ChannelDestinationType = typeof ChannelDestinationType.Type;

export const ChannelStateInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    code: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ChannelStateInfo" }),
);

export type ChannelStateInfo = typeof ChannelStateInfo.Type;

export const ReplicationStateInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    code: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ReplicationStateInfo" }),
);

export type ReplicationStateInfo = typeof ReplicationStateInfo.Type;

export const TopicPartitionInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    partition: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    leader: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    replicas: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_Number.check(Schema_isFinite())),
      ),
    ),
    isr: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_Number.check(Schema_isFinite())),
      ),
    ),
  }).annotate({ identifier: "TopicPartitionInfo" }),
);

export type TopicPartitionInfo = typeof TopicPartitionInfo.Type;

export const CompatibleKafkaVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sourceVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    targetVersions: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "CompatibleKafkaVersion" }),
);

export type CompatibleKafkaVersion = typeof CompatibleKafkaVersion.Type;

export const TopicInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    topicArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    topicName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    replicationFactor: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    partitionCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    outOfSyncReplicaCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "TopicInfo" }),
);

export type TopicInfo = typeof TopicInfo.Type;

export const IcebergDestinationUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dataFreshnessInSeconds: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "IcebergDestinationUpdate" }),
);

export type IcebergDestinationUpdate = typeof IcebergDestinationUpdate.Type;

export const S3DestinationUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dataFreshnessInSeconds: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "S3DestinationUpdate" }),
);

export type S3DestinationUpdate = typeof S3DestinationUpdate.Type;

export const ZookeeperAccess = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "ZookeeperAccess" }),
);

export type ZookeeperAccess = typeof ZookeeperAccess.Type;

export const ConsumerGroupReplicationUpdate = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      consumerGroupsToExclude: Schema_Array(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
      consumerGroupsToReplicate: Schema_Array(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
      detectAndCopyNewConsumerGroups: Schema_Boolean,
      synchroniseConsumerGroupOffsets: Schema_Boolean,
    }).annotate({ identifier: "ConsumerGroupReplicationUpdate" }),
);

export type ConsumerGroupReplicationUpdate =
  typeof ConsumerGroupReplicationUpdate.Type;

export const TopicReplicationUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    copyAccessControlListsForTopics: Schema_Boolean,
    copyTopicConfigurations: Schema_Boolean,
    detectAndCopyNewTopics: Schema_Boolean,
    topicsToExclude: Schema_Array(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(249),
      ),
    ),
    topicsToReplicate: Schema_Array(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(249),
      ),
    ),
  }).annotate({ identifier: "TopicReplicationUpdate" }),
);

export type TopicReplicationUpdate = typeof TopicReplicationUpdate.Type;

export const ProvisionedThroughput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    volumeThroughput: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "ProvisionedThroughput" }),
);

export type ProvisionedThroughput = typeof ProvisionedThroughput.Type;

export const Catalog = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    catalogArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    warehouseLocation: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }).annotate({ identifier: "Catalog" }),
);

export type Catalog = typeof Catalog.Type;

export const DeadLetterQueueS3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bucketArn: Schema_String,
    errorOutputPrefix: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    expectedBucketOwner: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }).annotate({ identifier: "DeadLetterQueueS3" }),
);

export type DeadLetterQueueS3 = typeof DeadLetterQueueS3.Type;

export const SchemaEvolution = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    enableSchemaEvolution: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }).annotate({ identifier: "SchemaEvolution" }),
);

export type SchemaEvolution = typeof SchemaEvolution.Type;

export const TableCreation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    enableTableCreation: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }).annotate({ identifier: "TableCreation" }),
);

export type TableCreation = typeof TableCreation.Type;

export const IcebergCompressionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IcebergCompressionType" }),
);

export type IcebergCompressionType = typeof IcebergCompressionType.Type;

export const RecordSchema = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    gsrArn: Schema_String,
  }).annotate({ identifier: "RecordSchema" }),
);

export type RecordSchema = typeof RecordSchema.Type;

export const CloudWatchLogs = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    enabled: Schema_Boolean,
    logGroup: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "CloudWatchLogs" }),
);

export type CloudWatchLogs = typeof CloudWatchLogs.Type;

export const Firehose = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    deliveryStream: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    enabled: Schema_Boolean,
  }).annotate({ identifier: "Firehose" }),
);

export type Firehose = typeof Firehose.Type;

export const S3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bucket: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    enabled: Schema_Boolean,
    prefix: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "S3" }),
);

export type S3 = typeof S3.Type;

export const BrokerAZDistribution = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BrokerAZDistribution" }),
);

export type BrokerAZDistribution = typeof BrokerAZDistribution.Type;

export const RebalancingStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RebalancingStatus" }),
);

export type RebalancingStatus = typeof RebalancingStatus.Type;

export const Tls = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    certificateAuthorityArnList: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "Tls" }),
);

export type Tls = typeof Tls.Type;

export const Unauthenticated = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "Unauthenticated" }),
);

export type Unauthenticated = typeof Unauthenticated.Type;

export const EncryptionAtRest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dataVolumeKMSKeyId: Schema_String,
  }).annotate({ identifier: "EncryptionAtRest" }),
);

export type EncryptionAtRest = typeof EncryptionAtRest.Type;

export const VpcConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    subnetIds: Schema_Array(Schema_String),
    securityGroupIds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "VpcConfig" }),
);

export type VpcConfig = typeof VpcConfig.Type;

export const AmazonMskCluster = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    mskClusterArn: Schema_String,
  }).annotate({ identifier: "AmazonMskCluster" }),
);

export type AmazonMskCluster = typeof AmazonMskCluster.Type;

export const ApacheKafkaCluster = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    apacheKafkaClusterId: Schema_String,
    bootstrapBrokerString: Schema_String,
  }).annotate({ identifier: "ApacheKafkaCluster" }),
);

export type ApacheKafkaCluster = typeof ApacheKafkaCluster.Type;

export const KafkaClusterClientVpcConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      securityGroupIds: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      subnetIds: Schema_Array(Schema_String),
    }).annotate({ identifier: "KafkaClusterClientVpcConfig" }),
);

export type KafkaClusterClientVpcConfig =
  typeof KafkaClusterClientVpcConfig.Type;

export const TargetCompressionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TargetCompressionType" }),
);

export type TargetCompressionType = typeof TargetCompressionType.Type;

export const BrokerSoftwareInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    configurationArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    configurationRevision: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    kafkaVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "BrokerSoftwareInfo" }),
);

export type BrokerSoftwareInfo = typeof BrokerSoftwareInfo.Type;

export const StateInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    code: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "StateInfo" }),
);

export type StateInfo = typeof StateInfo.Type;

export const CustomerActionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CustomerActionStatus" }),
);

export type CustomerActionStatus = typeof CustomerActionStatus.Type;

export const ErrorInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    errorCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    errorString: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ErrorInfo" }),
);

export type ErrorInfo = typeof ErrorInfo.Type;

export const KafkaVersionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "KafkaVersionStatus" }),
);

export type KafkaVersionStatus = typeof KafkaVersionStatus.Type;

export const ControllerNodeInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    endpoints: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "ControllerNodeInfo" }),
);

export type ControllerNodeInfo = typeof ControllerNodeInfo.Type;

export const NodeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NodeType" }),
);

export type NodeType = typeof NodeType.Type;

export const ZookeeperNodeInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    attachedENIId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    clientVpcIpAddress: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    endpoints: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    zookeeperId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    zookeeperVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ZookeeperNodeInfo" }),
);

export type ZookeeperNodeInfo = typeof ZookeeperNodeInfo.Type;

export const ReplicationInfoSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sourceKafkaClusterAlias: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    targetKafkaClusterAlias: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }).annotate({ identifier: "ReplicationInfoSummary" }),
);

export type ReplicationInfoSummary = typeof ReplicationInfoSummary.Type;

export const PublicAccess = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "PublicAccess" }),
);

export type PublicAccess = typeof PublicAccess.Type;

export const NetworkType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NetworkType" }),
);

export type NetworkType = typeof NetworkType.Type;

export const S3CompressionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "S3CompressionType" }),
);

export type S3CompressionType = typeof S3CompressionType.Type;

export const S3StorageClass = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "S3StorageClass" }),
);

export type S3StorageClass = typeof S3StorageClass.Type;

export const ValueConverter = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ValueConverter" }),
);

export type ValueConverter = typeof ValueConverter.Type;

export const Scram = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "Scram" }),
);

export type Scram = typeof Scram.Type;

export const Iam = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "Iam" }),
);

export type Iam = typeof Iam.Type;

export const ClientBroker = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ClientBroker" }),
);

export type ClientBroker = typeof ClientBroker.Type;

export const JmxExporterInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    enabledInBroker: Schema_Boolean,
  }).annotate({ identifier: "JmxExporterInfo" }),
);

export type JmxExporterInfo = typeof JmxExporterInfo.Type;

export const NodeExporterInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    enabledInBroker: Schema_Boolean,
  }).annotate({ identifier: "NodeExporterInfo" }),
);

export type NodeExporterInfo = typeof NodeExporterInfo.Type;

export const KafkaClusterMTLSAuthentication = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      secretArn: Schema_String,
    }).annotate({ identifier: "KafkaClusterMTLSAuthentication" }),
);

export type KafkaClusterMTLSAuthentication =
  typeof KafkaClusterMTLSAuthentication.Type;

export const KafkaClusterEncryptionInTransitType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "KafkaClusterEncryptionInTransitType",
    }),
  );

export type KafkaClusterEncryptionInTransitType =
  typeof KafkaClusterEncryptionInTransitType.Type;

export const ConsumerGroupOffsetSyncMode = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "ConsumerGroupOffsetSyncMode" }),
);

export type ConsumerGroupOffsetSyncMode =
  typeof ConsumerGroupOffsetSyncMode.Type;

export const ReplicatorCloudWatchLogs = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    enabled: Schema_Boolean,
    logGroup: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ReplicatorCloudWatchLogs" }),
);

export type ReplicatorCloudWatchLogs = typeof ReplicatorCloudWatchLogs.Type;

export const ReplicatorFirehose = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    enabled: Schema_Boolean,
    deliveryStream: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ReplicatorFirehose" }),
);

export type ReplicatorFirehose = typeof ReplicatorFirehose.Type;

export const ReplicatorS3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    enabled: Schema_Boolean,
    bucket: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    prefix: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ReplicatorS3" }),
);

export type ReplicatorS3 = typeof ReplicatorS3.Type;

export const ClusterOperationStepInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    stepStatus: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ClusterOperationStepInfo" }),
);

export type ClusterOperationStepInfo = typeof ClusterOperationStepInfo.Type;

export const BrokerCountUpdateInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    createdBrokerIds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    ),
    deletedBrokerIds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    ),
  }).annotate({ identifier: "BrokerCountUpdateInfo" }),
);

export type BrokerCountUpdateInfo = typeof BrokerCountUpdateInfo.Type;

export const PartitionStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PartitionStrategy" }),
);

export type PartitionStrategy = typeof PartitionStrategy.Type;

export const PartitionSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sourceName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "PartitionSource" }),
);

export type PartitionSource = typeof PartitionSource.Type;

export const KafkaClusterSaslScramMechanism = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "KafkaClusterSaslScramMechanism" }),
);

export type KafkaClusterSaslScramMechanism =
  typeof KafkaClusterSaslScramMechanism.Type;

export const KafkaClusterOAuthClientCredentials =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tokenRequestSecretArn: Schema_String,
    }).annotate({ identifier: "KafkaClusterOAuthClientCredentials" }),
  );

export type KafkaClusterOAuthClientCredentials =
  typeof KafkaClusterOAuthClientCredentials.Type;

export const TokenEndpointAuthenticationMethod =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "TokenEndpointAuthenticationMethod" }),
  );

export type TokenEndpointAuthenticationMethod =
  typeof TokenEndpointAuthenticationMethod.Type;

export const ReplicationStartingPositionType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "ReplicationStartingPositionType" }),
);

export type ReplicationStartingPositionType =
  typeof ReplicationStartingPositionType.Type;

export const ReplicationTopicNameConfigurationType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "ReplicationTopicNameConfigurationType",
    }),
  );

export type ReplicationTopicNameConfigurationType =
  typeof ReplicationTopicNameConfigurationType.Type;

export const JmxExporter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    enabledInBroker: Schema_Boolean,
  }).annotate({ identifier: "JmxExporter" }),
);

export type JmxExporter = typeof JmxExporter.Type;

export const NodeExporter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    enabledInBroker: Schema_Boolean,
  }).annotate({ identifier: "NodeExporter" }),
);

export type NodeExporter = typeof NodeExporter.Type;

export const UserIdentityType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "UserIdentityType" }),
);

export type UserIdentityType = typeof UserIdentityType.Type;

export const VpcConnectivityTls = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "VpcConnectivityTls" }),
);

export type VpcConnectivityTls = typeof VpcConnectivityTls.Type;

export const JwtSigningAlgorithm = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "JwtSigningAlgorithm" }),
);

export type JwtSigningAlgorithm = typeof JwtSigningAlgorithm.Type;

export const VpcConnectivityScram = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "VpcConnectivityScram" }),
);

export type VpcConnectivityScram = typeof VpcConnectivityScram.Type;

export const VpcConnectivityIam = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "VpcConnectivityIam" }),
);

export type VpcConnectivityIam = typeof VpcConnectivityIam.Type;

export const BatchAssociateScramSecretResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      clusterArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      unprocessedScramSecrets: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(UnprocessedScramSecret)),
      ),
    }),
  );

export type BatchAssociateScramSecretResponseContent =
  typeof BatchAssociateScramSecretResponseContent.Type;

export const BatchDisassociateScramSecretResponseContent =
  BatchAssociateScramSecretResponseContent;

export type BatchDisassociateScramSecretResponseContent =
  typeof BatchDisassociateScramSecretResponseContent.Type;

export const CreateVpcConnectionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    targetClusterArn: Schema_String,
    authentication: Schema_String,
    vpcId: Schema_String,
    clientSubnets: Schema_Array(Schema_String),
    securityGroups: Schema_Array(Schema_String),
    tags: Schema_optionalKey(optionalRestJsonMember(__mapOf__string)),
  }),
);

export type CreateVpcConnectionRequest = typeof CreateVpcConnectionRequest.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tags: Schema_optionalKey(optionalRestJsonMember(__mapOf__string)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String,
    tags: __mapOf__string,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const UpdateClusterConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ClusterArn: Schema_String,
      configurationInfo: ConfigurationInfo,
      currentVersion: Schema_String,
    }),
  );

export type UpdateClusterConfigurationRequest =
  typeof UpdateClusterConfigurationRequest.Type;

export const UpdateClusterKafkaVersionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ClusterArn: Schema_String,
      configurationInfo: Schema_optionalKey(
        optionalRestJsonMember(ConfigurationInfo),
      ),
      currentVersion: Schema_String,
      targetKafkaVersion: Schema_String,
    }),
  );

export type UpdateClusterKafkaVersionRequest =
  typeof UpdateClusterKafkaVersionRequest.Type;

export const CreateClusterResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      clusterArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      clusterName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      state: Schema_optionalKey(optionalRestJsonMember(ClusterState)),
    }),
);

export type CreateClusterResponseContent =
  typeof CreateClusterResponseContent.Type;

export const DeleteClusterResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      clusterArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      state: Schema_optionalKey(optionalRestJsonMember(ClusterState)),
    }),
);

export type DeleteClusterResponseContent =
  typeof DeleteClusterResponseContent.Type;

export const CreateClusterV2ResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      clusterArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      clusterName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      state: Schema_optionalKey(optionalRestJsonMember(ClusterState)),
      clusterType: Schema_optionalKey(optionalRestJsonMember(ClusterType)),
    }),
);

export type CreateClusterV2ResponseContent =
  typeof CreateClusterV2ResponseContent.Type;

export const ClusterOperationV2Summary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clusterArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    clusterType: Schema_optionalKey(optionalRestJsonMember(ClusterType)),
    startTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    endTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    operationArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    operationState: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    operationType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ClusterOperationV2Summary" }),
);

export type ClusterOperationV2Summary = typeof ClusterOperationV2Summary.Type;

export const ListConfigurationRevisionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      revisions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ConfigurationRevision)),
      ),
    }),
  );

export type ListConfigurationRevisionsResponseContent =
  typeof ListConfigurationRevisionsResponseContent.Type;

export const UpdateConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      latestRevision: Schema_optionalKey(
        optionalRestJsonMember(ConfigurationRevision),
      ),
    }),
  );

export type UpdateConfigurationResponseContent =
  typeof UpdateConfigurationResponseContent.Type;

export const CreateConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      creationTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      latestRevision: Schema_optionalKey(
        optionalRestJsonMember(ConfigurationRevision),
      ),
      name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      state: Schema_optionalKey(optionalRestJsonMember(ConfigurationState)),
    }),
  );

export type CreateConfigurationResponseContent =
  typeof CreateConfigurationResponseContent.Type;

export const DeleteConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      state: Schema_optionalKey(optionalRestJsonMember(ConfigurationState)),
    }),
  );

export type DeleteConfigurationResponseContent =
  typeof DeleteConfigurationResponseContent.Type;

export const DescribeConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      creationTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      kafkaVersions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      latestRevision: Schema_optionalKey(
        optionalRestJsonMember(ConfigurationRevision),
      ),
      name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      state: Schema_optionalKey(optionalRestJsonMember(ConfigurationState)),
    }),
  );

export type DescribeConfigurationResponseContent =
  typeof DescribeConfigurationResponseContent.Type;

export const Configuration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String,
    creationTime: Schema_String.annotate({ format: "date-time" }),
    description: Schema_String,
    kafkaVersions: Schema_Array(Schema_String),
    latestRevision: ConfigurationRevision,
    name: Schema_String,
    state: ConfigurationState,
  }).annotate({ identifier: "Configuration" }),
);

export type Configuration = typeof Configuration.Type;

export const CreateReplicatorResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      replicatorArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      replicatorName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      replicatorState: Schema_optionalKey(
        optionalRestJsonMember(ReplicatorState),
      ),
    }),
);

export type CreateReplicatorResponseContent =
  typeof CreateReplicatorResponseContent.Type;

export const DeleteReplicatorResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      replicatorArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      replicatorState: Schema_optionalKey(
        optionalRestJsonMember(ReplicatorState),
      ),
    }),
);

export type DeleteReplicatorResponseContent =
  typeof DeleteReplicatorResponseContent.Type;

export const UpdateReplicationInfoResponseContent =
  DeleteReplicatorResponseContent;

export type UpdateReplicationInfoResponseContent =
  typeof UpdateReplicationInfoResponseContent.Type;

export const CreateTopicResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    topicArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    topicName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    status: Schema_optionalKey(optionalRestJsonMember(TopicState)),
  }),
);

export type CreateTopicResponseContent = typeof CreateTopicResponseContent.Type;

export const DeleteTopicResponseContent = CreateTopicResponseContent;

export type DeleteTopicResponseContent = typeof DeleteTopicResponseContent.Type;

export const DescribeTopicResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      topicArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      topicName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      replicationFactor: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      partitionCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      configs: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      status: Schema_optionalKey(optionalRestJsonMember(TopicState)),
    }),
);

export type DescribeTopicResponseContent =
  typeof DescribeTopicResponseContent.Type;

export const UpdateTopicResponseContent = CreateTopicResponseContent;

export type UpdateTopicResponseContent = typeof UpdateTopicResponseContent.Type;

export const CreateVpcConnectionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      vpcConnectionArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      state: Schema_optionalKey(optionalRestJsonMember(VpcConnectionState)),
      authentication: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      vpcId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      clientSubnets: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      securityGroups: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      creationTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(__mapOf__string)),
    }),
  );

export type CreateVpcConnectionResponseContent =
  typeof CreateVpcConnectionResponseContent.Type;

export const DeleteVpcConnectionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      vpcConnectionArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      state: Schema_optionalKey(optionalRestJsonMember(VpcConnectionState)),
    }),
  );

export type DeleteVpcConnectionResponseContent =
  typeof DeleteVpcConnectionResponseContent.Type;

export const DescribeVpcConnectionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      vpcConnectionArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      targetClusterArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      state: Schema_optionalKey(optionalRestJsonMember(VpcConnectionState)),
      authentication: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      vpcId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      subnets: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      securityGroups: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      creationTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(__mapOf__string)),
    }),
  );

export type DescribeVpcConnectionResponseContent =
  typeof DescribeVpcConnectionResponseContent.Type;

export const ClientVpcConnection = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    authentication: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    creationTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    state: Schema_optionalKey(optionalRestJsonMember(VpcConnectionState)),
    vpcConnectionArn: Schema_String,
    owner: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ClientVpcConnection" }),
);

export type ClientVpcConnection = typeof ClientVpcConnection.Type;

export const VpcConnection = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    vpcConnectionArn: Schema_String,
    targetClusterArn: Schema_String,
    creationTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    authentication: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    vpcId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    state: Schema_optionalKey(optionalRestJsonMember(VpcConnectionState)),
  }).annotate({ identifier: "VpcConnection" }),
);

export type VpcConnection = typeof VpcConnection.Type;

export const ChannelInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    channelArn: Schema_String,
    channelName: Schema_String,
    status: ChannelStatus,
    creationTime: Schema_String.annotate({ format: "date-time" }),
    destinationType: ChannelDestinationType,
    clusterOperationArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }).annotate({ identifier: "ChannelInfo" }),
);

export type ChannelInfo = typeof ChannelInfo.Type;

export const DescribeTopicPartitionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      partitions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(TopicPartitionInfo)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeTopicPartitionsResponseContent =
  typeof DescribeTopicPartitionsResponseContent.Type;

export const GetCompatibleKafkaVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      compatibleKafkaVersions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(CompatibleKafkaVersion)),
      ),
    }),
  );

export type GetCompatibleKafkaVersionsResponseContent =
  typeof GetCompatibleKafkaVersionsResponseContent.Type;

export const ListTopicsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    topics: Schema_optionalKey(optionalRestJsonMember(Schema_Array(TopicInfo))),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListTopicsResponseContent = typeof ListTopicsResponseContent.Type;

export const UpdateChannelRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ChannelArn: Schema_String,
    ClusterArn: Schema_String,
    icebergDestinationUpdate: Schema_optionalKey(
      optionalRestJsonMember(IcebergDestinationUpdate),
    ),
    s3DestinationUpdate: Schema_optionalKey(
      optionalRestJsonMember(S3DestinationUpdate),
    ),
  }),
);

export type UpdateChannelRequest = typeof UpdateChannelRequest.Type;

export const UpdateStorageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterArn: Schema_String,
    currentVersion: Schema_String,
    provisionedThroughput: Schema_optionalKey(
      optionalRestJsonMember(ProvisionedThroughput),
    ),
    storageMode: Schema_optionalKey(optionalRestJsonMember(StorageMode)),
    volumeSizeGB: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type UpdateStorageRequest = typeof UpdateStorageRequest.Type;

export const BrokerEBSVolumeInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    kafkaBrokerNodeId: Schema_String,
    provisionedThroughput: Schema_optionalKey(
      optionalRestJsonMember(ProvisionedThroughput),
    ),
    volumeSizeGB: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "BrokerEBSVolumeInfo" }),
);

export type BrokerEBSVolumeInfo = typeof BrokerEBSVolumeInfo.Type;

export const EBSStorageInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    provisionedThroughput: Schema_optionalKey(
      optionalRestJsonMember(ProvisionedThroughput),
    ),
    volumeSize: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(16384).annotate({
            expected: "a value less than or equal to 16384",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "EBSStorageInfo" }),
);

export type EBSStorageInfo = typeof EBSStorageInfo.Type;

export const ChannelLoggingInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    cloudWatchLogs: Schema_optionalKey(optionalRestJsonMember(CloudWatchLogs)),
    firehose: Schema_optionalKey(optionalRestJsonMember(Firehose)),
    s3: Schema_optionalKey(optionalRestJsonMember(S3)),
  }).annotate({ identifier: "ChannelLoggingInfo" }),
);

export type ChannelLoggingInfo = typeof ChannelLoggingInfo.Type;

export const AuthorizerLogs = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    cloudWatchLogs: Schema_optionalKey(optionalRestJsonMember(CloudWatchLogs)),
    firehose: Schema_optionalKey(optionalRestJsonMember(Firehose)),
    s3: Schema_optionalKey(optionalRestJsonMember(S3)),
  }).annotate({ identifier: "AuthorizerLogs" }),
);

export type AuthorizerLogs = typeof AuthorizerLogs.Type;

export const BrokerLogs = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    cloudWatchLogs: Schema_optionalKey(optionalRestJsonMember(CloudWatchLogs)),
    firehose: Schema_optionalKey(optionalRestJsonMember(Firehose)),
    s3: Schema_optionalKey(optionalRestJsonMember(S3)),
  }).annotate({ identifier: "BrokerLogs" }),
);

export type BrokerLogs = typeof BrokerLogs.Type;

export const Rebalancing = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    status: Schema_optionalKey(optionalRestJsonMember(RebalancingStatus)),
  }).annotate({ identifier: "Rebalancing" }),
);

export type Rebalancing = typeof Rebalancing.Type;

export const KafkaClusterSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    amazonMskCluster: Schema_optionalKey(
      optionalRestJsonMember(AmazonMskCluster),
    ),
    apacheKafkaCluster: Schema_optionalKey(
      optionalRestJsonMember(ApacheKafkaCluster),
    ),
    kafkaClusterAlias: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }).annotate({ identifier: "KafkaClusterSummary" }),
);

export type KafkaClusterSummary = typeof KafkaClusterSummary.Type;

export const BrokerNodeInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    attachedENIId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    brokerId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    clientSubnet: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    clientVpcIpAddress: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    currentBrokerSoftwareInfo: Schema_optionalKey(
      optionalRestJsonMember(BrokerSoftwareInfo),
    ),
    endpoints: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "BrokerNodeInfo" }),
);

export type BrokerNodeInfo = typeof BrokerNodeInfo.Type;

export const KafkaVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    version: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    status: Schema_optionalKey(optionalRestJsonMember(KafkaVersionStatus)),
  }).annotate({ identifier: "KafkaVersion" }),
);

export type KafkaVersion = typeof KafkaVersion.Type;

export const ServerlessConnectivityInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    networkType: Schema_optionalKey(optionalRestJsonMember(NetworkType)),
  }).annotate({ identifier: "ServerlessConnectivityInfo" }),
);

export type ServerlessConnectivityInfo = typeof ServerlessConnectivityInfo.Type;

export const S3Storage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bucketArn: Schema_String,
    compressionType: S3CompressionType,
    outputPrefix: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    outputKeyTemplate: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    storageClass: S3StorageClass,
    expectedBucketOwner: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }).annotate({ identifier: "S3Storage" }),
);

export type S3Storage = typeof S3Storage.Type;

export const RecordConverter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    valueConverter: ValueConverter,
  }).annotate({ identifier: "RecordConverter" }),
);

export type RecordConverter = typeof RecordConverter.Type;

export const Sasl = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    scram: Schema_optionalKey(optionalRestJsonMember(Scram)),
    iam: Schema_optionalKey(optionalRestJsonMember(Iam)),
  }).annotate({ identifier: "Sasl" }),
);

export type Sasl = typeof Sasl.Type;

export const ServerlessSasl = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    iam: Schema_optionalKey(optionalRestJsonMember(Iam)),
  }).annotate({ identifier: "ServerlessSasl" }),
);

export type ServerlessSasl = typeof ServerlessSasl.Type;

export const EncryptionInTransit = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clientBroker: Schema_optionalKey(optionalRestJsonMember(ClientBroker)),
    inCluster: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "EncryptionInTransit" }),
);

export type EncryptionInTransit = typeof EncryptionInTransit.Type;

export const PrometheusInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jmxExporter: Schema_optionalKey(optionalRestJsonMember(JmxExporterInfo)),
    nodeExporter: Schema_optionalKey(optionalRestJsonMember(NodeExporterInfo)),
  }).annotate({ identifier: "PrometheusInfo" }),
);

export type PrometheusInfo = typeof PrometheusInfo.Type;

export const KafkaClusterEncryptionInTransit = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      encryptionType: KafkaClusterEncryptionInTransitType,
      rootCaCertificate: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }).annotate({ identifier: "KafkaClusterEncryptionInTransit" }),
);

export type KafkaClusterEncryptionInTransit =
  typeof KafkaClusterEncryptionInTransit.Type;

export const ConsumerGroupReplication = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    consumerGroupsToExclude: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
    ),
    consumerGroupsToReplicate: Schema_Array(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
      ),
    ),
    detectAndCopyNewConsumerGroups: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    synchroniseConsumerGroupOffsets: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    consumerGroupOffsetSyncMode: Schema_optionalKey(
      optionalRestJsonMember(ConsumerGroupOffsetSyncMode),
    ),
  }).annotate({ identifier: "ConsumerGroupReplication" }),
);

export type ConsumerGroupReplication = typeof ConsumerGroupReplication.Type;

export const ReplicatorLogDelivery = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    cloudWatchLogs: Schema_optionalKey(
      optionalRestJsonMember(ReplicatorCloudWatchLogs),
    ),
    firehose: Schema_optionalKey(optionalRestJsonMember(ReplicatorFirehose)),
    s3: Schema_optionalKey(optionalRestJsonMember(ReplicatorS3)),
  }).annotate({ identifier: "ReplicatorLogDelivery" }),
);

export type ReplicatorLogDelivery = typeof ReplicatorLogDelivery.Type;

export const ClusterOperationStep = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    stepInfo: Schema_optionalKey(
      optionalRestJsonMember(ClusterOperationStepInfo),
    ),
    stepName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ClusterOperationStep" }),
);

export type ClusterOperationStep = typeof ClusterOperationStep.Type;

export const PartitionSpec = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    partitionStrategy: PartitionStrategy,
    sourceList: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(PartitionSource)),
    ),
  }).annotate({ identifier: "PartitionSpec" }),
);

export type PartitionSpec = typeof PartitionSpec.Type;

export const KafkaClusterSaslScramAuthentication =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      mechanism: KafkaClusterSaslScramMechanism,
      secretArn: Schema_String,
    }).annotate({ identifier: "KafkaClusterSaslScramAuthentication" }),
  );

export type KafkaClusterSaslScramAuthentication =
  typeof KafkaClusterSaslScramAuthentication.Type;

export const ReplicationStartingPosition = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      type: Schema_optionalKey(
        optionalRestJsonMember(ReplicationStartingPositionType),
      ),
    }).annotate({ identifier: "ReplicationStartingPosition" }),
);

export type ReplicationStartingPosition =
  typeof ReplicationStartingPosition.Type;

export const ReplicationTopicNameConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      type: Schema_optionalKey(
        optionalRestJsonMember(ReplicationTopicNameConfigurationType),
      ),
    }).annotate({ identifier: "ReplicationTopicNameConfiguration" }),
  );

export type ReplicationTopicNameConfiguration =
  typeof ReplicationTopicNameConfiguration.Type;

export const Prometheus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jmxExporter: Schema_optionalKey(optionalRestJsonMember(JmxExporter)),
    nodeExporter: Schema_optionalKey(optionalRestJsonMember(NodeExporter)),
  }).annotate({ identifier: "Prometheus" }),
);

export type Prometheus = typeof Prometheus.Type;

export const UserIdentity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: Schema_optionalKey(optionalRestJsonMember(UserIdentityType)),
    principalId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "UserIdentity" }),
);

export type UserIdentity = typeof UserIdentity.Type;

export const KafkaClusterOAuthIamJwtBearer = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      audience: Schema_String,
      signingAlgorithm: JwtSigningAlgorithm,
      tokenRequestSecretArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }).annotate({ identifier: "KafkaClusterOAuthIamJwtBearer" }),
);

export type KafkaClusterOAuthIamJwtBearer =
  typeof KafkaClusterOAuthIamJwtBearer.Type;

export const KafkaClusterOAuthClientCredentialsAssertion =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      audience: Schema_String,
      signingAlgorithm: JwtSigningAlgorithm,
      tokenRequestSecretArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }).annotate({ identifier: "KafkaClusterOAuthClientCredentialsAssertion" }),
  );

export type KafkaClusterOAuthClientCredentialsAssertion =
  typeof KafkaClusterOAuthClientCredentialsAssertion.Type;

export const VpcConnectivitySasl = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    scram: Schema_optionalKey(optionalRestJsonMember(VpcConnectivityScram)),
    iam: Schema_optionalKey(optionalRestJsonMember(VpcConnectivityIam)),
  }).annotate({ identifier: "VpcConnectivitySasl" }),
);

export type VpcConnectivitySasl = typeof VpcConnectivitySasl.Type;

export const ListClusterOperationsV2ResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      clusterOperationInfoList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ClusterOperationV2Summary)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListClusterOperationsV2ResponseContent =
  typeof ListClusterOperationsV2ResponseContent.Type;

export const ListConfigurationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      configurations: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Configuration)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListConfigurationsResponseContent =
  typeof ListConfigurationsResponseContent.Type;

export const ListClientVpcConnectionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      clientVpcConnections: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ClientVpcConnection)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListClientVpcConnectionsResponseContent =
  typeof ListClientVpcConnectionsResponseContent.Type;

export const ListVpcConnectionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      vpcConnections: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(VpcConnection)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListVpcConnectionsResponseContent =
  typeof ListVpcConnectionsResponseContent.Type;

export const ListChannelsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      channels: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ChannelInfo)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListChannelsResponseContent =
  typeof ListChannelsResponseContent.Type;

export const UpdateBrokerStorageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterArn: Schema_String,
    currentVersion: Schema_String,
    targetBrokerEBSVolumeInfo: Schema_Array(BrokerEBSVolumeInfo),
  }),
);

export type UpdateBrokerStorageRequest = typeof UpdateBrokerStorageRequest.Type;

export const StorageInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ebsStorageInfo: Schema_optionalKey(optionalRestJsonMember(EBSStorageInfo)),
  }).annotate({ identifier: "StorageInfo" }),
);

export type StorageInfo = typeof StorageInfo.Type;

export const LoggingInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    authorizerLogs: Schema_optionalKey(optionalRestJsonMember(AuthorizerLogs)),
    brokerLogs: BrokerLogs,
  }).annotate({ identifier: "LoggingInfo" }),
);

export type LoggingInfo = typeof LoggingInfo.Type;

export const UpdateRebalancingRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterArn: Schema_String,
    currentVersion: Schema_String,
    rebalancing: Rebalancing,
  }),
);

export type UpdateRebalancingRequest = typeof UpdateRebalancingRequest.Type;

export const ReplicatorSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    creationTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    currentVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    isReplicatorReference: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    kafkaClustersSummary: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(KafkaClusterSummary)),
    ),
    replicationInfoSummaryList: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ReplicationInfoSummary)),
    ),
    replicatorArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    replicatorName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    replicatorResourceArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    replicatorState: Schema_optionalKey(
      optionalRestJsonMember(ReplicatorState),
    ),
  }).annotate({ identifier: "ReplicatorSummary" }),
);

export type ReplicatorSummary = typeof ReplicatorSummary.Type;

export const NodeInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    addedToClusterTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    brokerNodeInfo: Schema_optionalKey(optionalRestJsonMember(BrokerNodeInfo)),
    controllerNodeInfo: Schema_optionalKey(
      optionalRestJsonMember(ControllerNodeInfo),
    ),
    instanceType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    nodeARN: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    nodeType: Schema_optionalKey(optionalRestJsonMember(NodeType)),
    zookeeperNodeInfo: Schema_optionalKey(
      optionalRestJsonMember(ZookeeperNodeInfo),
    ),
  }).annotate({ identifier: "NodeInfo" }),
);

export type NodeInfo = typeof NodeInfo.Type;

export const ListKafkaVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      kafkaVersions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(KafkaVersion)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListKafkaVersionsResponseContent =
  typeof ListKafkaVersionsResponseContent.Type;

export const S3DestinationConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dataFreshnessInSeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    deadLetterQueueS3: DeadLetterQueueS3,
    serviceExecutionRoleArn: Schema_String,
    storage: S3Storage,
  }).annotate({ identifier: "S3DestinationConfiguration" }),
);

export type S3DestinationConfiguration = typeof S3DestinationConfiguration.Type;

export const TopicConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    recordConverter: RecordConverter,
    recordSchema: Schema_optionalKey(optionalRestJsonMember(RecordSchema)),
    topicArn: Schema_String,
  }).annotate({ identifier: "TopicConfiguration" }),
);

export type TopicConfiguration = typeof TopicConfiguration.Type;

export const ClientAuthentication = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sasl: Schema_optionalKey(optionalRestJsonMember(Sasl)),
    tls: Schema_optionalKey(optionalRestJsonMember(Tls)),
    unauthenticated: Schema_optionalKey(
      optionalRestJsonMember(Unauthenticated),
    ),
  }).annotate({ identifier: "ClientAuthentication" }),
);

export type ClientAuthentication = typeof ClientAuthentication.Type;

export const ServerlessClientAuthentication = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      sasl: Schema_optionalKey(optionalRestJsonMember(ServerlessSasl)),
    }).annotate({ identifier: "ServerlessClientAuthentication" }),
);

export type ServerlessClientAuthentication =
  typeof ServerlessClientAuthentication.Type;

export const EncryptionInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    encryptionAtRest: Schema_optionalKey(
      optionalRestJsonMember(EncryptionAtRest),
    ),
    encryptionInTransit: Schema_optionalKey(
      optionalRestJsonMember(EncryptionInTransit),
    ),
  }).annotate({ identifier: "EncryptionInfo" }),
);

export type EncryptionInfo = typeof EncryptionInfo.Type;

export const OpenMonitoringInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    prometheus: PrometheusInfo,
  }).annotate({ identifier: "OpenMonitoringInfo" }),
);

export type OpenMonitoringInfo = typeof OpenMonitoringInfo.Type;

export const LogDelivery = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    replicatorLogDelivery: Schema_optionalKey(
      optionalRestJsonMember(ReplicatorLogDelivery),
    ),
  }).annotate({ identifier: "LogDelivery" }),
);

export type LogDelivery = typeof LogDelivery.Type;

export const DestinationTable = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    destinationDatabaseName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    destinationTableName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    partitionSpec: Schema_optionalKey(optionalRestJsonMember(PartitionSpec)),
  }).annotate({ identifier: "DestinationTable" }),
);

export type DestinationTable = typeof DestinationTable.Type;

export const TopicReplication = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    copyAccessControlListsForTopics: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    copyTopicConfigurations: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    detectAndCopyNewTopics: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    startingPosition: Schema_optionalKey(
      optionalRestJsonMember(ReplicationStartingPosition),
    ),
    topicNameConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ReplicationTopicNameConfiguration),
    ),
    topicsToExclude: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(249),
          ),
        ),
      ),
    ),
    topicsToReplicate: Schema_Array(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(249),
      ),
    ),
  }).annotate({ identifier: "TopicReplication" }),
);

export type TopicReplication = typeof TopicReplication.Type;

export const OpenMonitoring = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    prometheus: Prometheus,
  }).annotate({ identifier: "OpenMonitoring" }),
);

export type OpenMonitoring = typeof OpenMonitoring.Type;

export const VpcConnectionInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    vpcConnectionArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    owner: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    userIdentity: Schema_optionalKey(optionalRestJsonMember(UserIdentity)),
    creationTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "VpcConnectionInfo" }),
);

export type VpcConnectionInfo = typeof VpcConnectionInfo.Type;

export const VpcConnectionInfoServerless = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      creationTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      owner: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      userIdentity: Schema_optionalKey(optionalRestJsonMember(UserIdentity)),
      vpcConnectionArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }).annotate({ identifier: "VpcConnectionInfoServerless" }),
);

export type VpcConnectionInfoServerless =
  typeof VpcConnectionInfoServerless.Type;

export const KafkaClusterSaslOAuthBearerAuthentication =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tokenEndpointUrl: Schema_String,
      clientCredentials: Schema_optionalKey(
        optionalRestJsonMember(KafkaClusterOAuthClientCredentials),
      ),
      iamJwtBearer: Schema_optionalKey(
        optionalRestJsonMember(KafkaClusterOAuthIamJwtBearer),
      ),
      clientCredentialsAssertion: Schema_optionalKey(
        optionalRestJsonMember(KafkaClusterOAuthClientCredentialsAssertion),
      ),
      tokenEndpointAuthenticationMethod: TokenEndpointAuthenticationMethod,
      scope: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      tokenEndpointTlsCertificateArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }).annotate({ identifier: "KafkaClusterSaslOAuthBearerAuthentication" }),
  );

export type KafkaClusterSaslOAuthBearerAuthentication =
  typeof KafkaClusterSaslOAuthBearerAuthentication.Type;

export const VpcConnectivityClientAuthentication =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      sasl: Schema_optionalKey(optionalRestJsonMember(VpcConnectivitySasl)),
      tls: Schema_optionalKey(optionalRestJsonMember(VpcConnectivityTls)),
    }).annotate({ identifier: "VpcConnectivityClientAuthentication" }),
  );

export type VpcConnectivityClientAuthentication =
  typeof VpcConnectivityClientAuthentication.Type;

export const ListReplicatorsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      replicators: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ReplicatorSummary)),
      ),
    }),
);

export type ListReplicatorsResponseContent =
  typeof ListReplicatorsResponseContent.Type;

export const ListNodesResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    nodeInfoList: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(NodeInfo)),
    ),
  }),
);

export type ListNodesResponseContent = typeof ListNodesResponseContent.Type;

export const ServerlessRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    vpcConfigs: Schema_Array(VpcConfig),
    clientAuthentication: Schema_optionalKey(
      optionalRestJsonMember(ServerlessClientAuthentication),
    ),
  }).annotate({ identifier: "ServerlessRequest" }),
);

export type ServerlessRequest = typeof ServerlessRequest.Type;

export const Serverless = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    vpcConfigs: Schema_Array(VpcConfig),
    clientAuthentication: Schema_optionalKey(
      optionalRestJsonMember(ServerlessClientAuthentication),
    ),
    connectivityInfo: Schema_optionalKey(
      optionalRestJsonMember(ServerlessConnectivityInfo),
    ),
  }).annotate({ identifier: "Serverless" }),
);

export type Serverless = typeof Serverless.Type;

export const UpdateSecurityRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clientAuthentication: Schema_optionalKey(
      optionalRestJsonMember(ClientAuthentication),
    ),
    ClusterArn: Schema_String,
    currentVersion: Schema_String,
    encryptionInfo: Schema_optionalKey(optionalRestJsonMember(EncryptionInfo)),
  }),
);

export type UpdateSecurityRequest = typeof UpdateSecurityRequest.Type;

export const UpdateMonitoringRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterArn: Schema_String,
    currentVersion: Schema_String,
    enhancedMonitoring: Schema_optionalKey(
      optionalRestJsonMember(EnhancedMonitoring),
    ),
    openMonitoring: Schema_optionalKey(
      optionalRestJsonMember(OpenMonitoringInfo),
    ),
    loggingInfo: Schema_optionalKey(optionalRestJsonMember(LoggingInfo)),
  }),
);

export type UpdateMonitoringRequest = typeof UpdateMonitoringRequest.Type;

export const UpdateReplicationInfoRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      consumerGroupReplication: Schema_optionalKey(
        optionalRestJsonMember(ConsumerGroupReplicationUpdate),
      ),
      currentVersion: Schema_String,
      ReplicatorArn: Schema_String,
      sourceKafkaClusterArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      sourceKafkaClusterId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      targetKafkaClusterArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      targetKafkaClusterId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      topicReplication: Schema_optionalKey(
        optionalRestJsonMember(TopicReplicationUpdate),
      ),
      logDelivery: Schema_optionalKey(optionalRestJsonMember(LogDelivery)),
    }),
);

export type UpdateReplicationInfoRequest =
  typeof UpdateReplicationInfoRequest.Type;

export const IcebergDestinationConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      appendOnly: Schema_Boolean,
      catalog: Schema_optionalKey(optionalRestJsonMember(Catalog)),
      dataFreshnessInSeconds: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      deadLetterQueueS3: DeadLetterQueueS3,
      destinationTableList: Schema_Array(DestinationTable),
      schemaEvolution: SchemaEvolution,
      serviceExecutionRoleArn: Schema_String,
      tableCreation: TableCreation,
      compressionType: Schema_optionalKey(
        optionalRestJsonMember(IcebergCompressionType),
      ),
    }).annotate({ identifier: "IcebergDestinationConfiguration" }),
);

export type IcebergDestinationConfiguration =
  typeof IcebergDestinationConfiguration.Type;

export const ReplicationInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    consumerGroupReplication: ConsumerGroupReplication,
    sourceKafkaClusterArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    sourceKafkaClusterId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    targetCompressionType: TargetCompressionType,
    targetKafkaClusterArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    targetKafkaClusterId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    topicReplication: TopicReplication,
  }).annotate({ identifier: "ReplicationInfo" }),
);

export type ReplicationInfo = typeof ReplicationInfo.Type;

export const ReplicationInfoDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    consumerGroupReplication: Schema_optionalKey(
      optionalRestJsonMember(ConsumerGroupReplication),
    ),
    sourceKafkaClusterAlias: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    targetCompressionType: Schema_optionalKey(
      optionalRestJsonMember(TargetCompressionType),
    ),
    targetKafkaClusterAlias: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    topicReplication: Schema_optionalKey(
      optionalRestJsonMember(TopicReplication),
    ),
  }).annotate({ identifier: "ReplicationInfoDescription" }),
);

export type ReplicationInfoDescription = typeof ReplicationInfoDescription.Type;

export const ClusterOperationV2Serverless = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      sourceClusterInfo: Schema_optionalKey(
        optionalRestJsonMember(ServerlessConnectivityInfo),
      ),
      targetClusterInfo: Schema_optionalKey(
        optionalRestJsonMember(ServerlessConnectivityInfo),
      ),
      vpcConnectionInfo: Schema_optionalKey(
        optionalRestJsonMember(VpcConnectionInfoServerless),
      ),
    }).annotate({ identifier: "ClusterOperationV2Serverless" }),
);

export type ClusterOperationV2Serverless =
  typeof ClusterOperationV2Serverless.Type;

export const KafkaClusterClientAuthentication =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      saslScram: Schema_optionalKey(
        optionalRestJsonMember(KafkaClusterSaslScramAuthentication),
      ),
      mTLS: Schema_optionalKey(
        optionalRestJsonMember(KafkaClusterMTLSAuthentication),
      ),
      saslOAuthBearer: Schema_optionalKey(
        optionalRestJsonMember(KafkaClusterSaslOAuthBearerAuthentication),
      ),
    }).annotate({ identifier: "KafkaClusterClientAuthentication" }),
  );

export type KafkaClusterClientAuthentication =
  typeof KafkaClusterClientAuthentication.Type;

export const VpcConnectivity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clientAuthentication: Schema_optionalKey(
      optionalRestJsonMember(VpcConnectivityClientAuthentication),
    ),
  }).annotate({ identifier: "VpcConnectivity" }),
);

export type VpcConnectivity = typeof VpcConnectivity.Type;

export const CreateChannelRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    channelName: Schema_String,
    ClusterArn: Schema_String,
    encryptionConfiguration: Schema_optionalKey(
      optionalRestJsonMember(EncryptionConfiguration),
    ),
    icebergDestinationConfiguration: Schema_optionalKey(
      optionalRestJsonMember(IcebergDestinationConfiguration),
    ),
    s3DestinationConfiguration: Schema_optionalKey(
      optionalRestJsonMember(S3DestinationConfiguration),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(__mapOf__string)),
    topicConfigurationList: Schema_Array(TopicConfiguration),
    loggingInfo: Schema_optionalKey(optionalRestJsonMember(ChannelLoggingInfo)),
  }),
);

export type CreateChannelRequest = typeof CreateChannelRequest.Type;

export const DescribeChannelResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      channelArn: Schema_String,
      channelName: Schema_String,
      encryptionConfiguration: Schema_optionalKey(
        optionalRestJsonMember(EncryptionConfiguration),
      ),
      icebergDestinationConfiguration: Schema_optionalKey(
        optionalRestJsonMember(IcebergDestinationConfiguration),
      ),
      s3DestinationConfiguration: Schema_optionalKey(
        optionalRestJsonMember(S3DestinationConfiguration),
      ),
      status: ChannelStatus,
      destinationType: ChannelDestinationType,
      creationTime: Schema_String.annotate({ format: "date-time" }),
      topicConfigurationList: Schema_Array(TopicConfiguration),
      loggingInfo: Schema_optionalKey(
        optionalRestJsonMember(ChannelLoggingInfo),
      ),
      stateInfo: Schema_optionalKey(optionalRestJsonMember(ChannelStateInfo)),
      clusterOperationArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(__mapOf__string)),
    }),
);

export type DescribeChannelResponseContent =
  typeof DescribeChannelResponseContent.Type;

export const KafkaCluster = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    amazonMskCluster: Schema_optionalKey(
      optionalRestJsonMember(AmazonMskCluster),
    ),
    apacheKafkaCluster: Schema_optionalKey(
      optionalRestJsonMember(ApacheKafkaCluster),
    ),
    vpcConfig: Schema_optionalKey(
      optionalRestJsonMember(KafkaClusterClientVpcConfig),
    ),
    clientAuthentication: Schema_optionalKey(
      optionalRestJsonMember(KafkaClusterClientAuthentication),
    ),
    encryptionInTransit: Schema_optionalKey(
      optionalRestJsonMember(KafkaClusterEncryptionInTransit),
    ),
  }).annotate({ identifier: "KafkaCluster" }),
);

export type KafkaCluster = typeof KafkaCluster.Type;

export const KafkaClusterDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    amazonMskCluster: Schema_optionalKey(
      optionalRestJsonMember(AmazonMskCluster),
    ),
    apacheKafkaCluster: Schema_optionalKey(
      optionalRestJsonMember(ApacheKafkaCluster),
    ),
    kafkaClusterAlias: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    vpcConfig: Schema_optionalKey(
      optionalRestJsonMember(KafkaClusterClientVpcConfig),
    ),
    clientAuthentication: Schema_optionalKey(
      optionalRestJsonMember(KafkaClusterClientAuthentication),
    ),
    encryptionInTransit: Schema_optionalKey(
      optionalRestJsonMember(KafkaClusterEncryptionInTransit),
    ),
  }).annotate({ identifier: "KafkaClusterDescription" }),
);

export type KafkaClusterDescription = typeof KafkaClusterDescription.Type;

export const ConnectivityInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    publicAccess: Schema_optionalKey(optionalRestJsonMember(PublicAccess)),
    vpcConnectivity: Schema_optionalKey(
      optionalRestJsonMember(VpcConnectivity),
    ),
    networkType: Schema_optionalKey(optionalRestJsonMember(NetworkType)),
  }).annotate({ identifier: "ConnectivityInfo" }),
);

export type ConnectivityInfo = typeof ConnectivityInfo.Type;

export const CreateReplicatorRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    kafkaClusters: Schema_Array(KafkaCluster),
    replicationInfoList: Schema_Array(ReplicationInfo),
    replicatorName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
    serviceExecutionRoleArn: Schema_String,
    tags: Schema_optionalKey(optionalRestJsonMember(__mapOf__string)),
    logDelivery: Schema_optionalKey(optionalRestJsonMember(LogDelivery)),
  }),
);

export type CreateReplicatorRequest = typeof CreateReplicatorRequest.Type;

export const DescribeReplicatorResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      creationTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      currentVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      isReplicatorReference: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      kafkaClusters: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(KafkaClusterDescription)),
      ),
      replicationInfoList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ReplicationInfoDescription)),
      ),
      replicatorArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      replicatorDescription: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      replicatorName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      replicatorResourceArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      replicatorState: Schema_optionalKey(
        optionalRestJsonMember(ReplicatorState),
      ),
      serviceExecutionRoleArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      stateInfo: Schema_optionalKey(
        optionalRestJsonMember(ReplicationStateInfo),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(__mapOf__string)),
      logDelivery: Schema_optionalKey(optionalRestJsonMember(LogDelivery)),
    }),
  );

export type DescribeReplicatorResponseContent =
  typeof DescribeReplicatorResponseContent.Type;

export const UpdateConnectivityRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterArn: Schema_String,
    connectivityInfo: Schema_optionalKey(
      optionalRestJsonMember(ConnectivityInfo),
    ),
    currentVersion: Schema_String,
    zookeeperAccess: Schema_optionalKey(
      optionalRestJsonMember(ZookeeperAccess),
    ),
  }),
);

export type UpdateConnectivityRequest = typeof UpdateConnectivityRequest.Type;

export const BrokerNodeGroupInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    brokerAZDistribution: Schema_optionalKey(
      optionalRestJsonMember(BrokerAZDistribution),
    ),
    clientSubnets: Schema_Array(Schema_String),
    instanceType: Schema_String.check(
      Schema_isMinCodePoints(5),
      Schema_isMaxCodePoints(32),
    ),
    securityGroups: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    storageInfo: Schema_optionalKey(optionalRestJsonMember(StorageInfo)),
    connectivityInfo: Schema_optionalKey(
      optionalRestJsonMember(ConnectivityInfo),
    ),
    zoneIds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "BrokerNodeGroupInfo" }),
);

export type BrokerNodeGroupInfo = typeof BrokerNodeGroupInfo.Type;

export const MutableClusterInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    brokerEBSVolumeInfo: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(BrokerEBSVolumeInfo)),
    ),
    configurationInfo: Schema_optionalKey(
      optionalRestJsonMember(ConfigurationInfo),
    ),
    numberOfBrokerNodes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    enhancedMonitoring: Schema_optionalKey(
      optionalRestJsonMember(EnhancedMonitoring),
    ),
    openMonitoring: Schema_optionalKey(optionalRestJsonMember(OpenMonitoring)),
    zookeeperAccess: Schema_optionalKey(
      optionalRestJsonMember(ZookeeperAccess),
    ),
    kafkaVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    loggingInfo: Schema_optionalKey(optionalRestJsonMember(LoggingInfo)),
    instanceType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(5),
          Schema_isMaxCodePoints(32),
        ),
      ),
    ),
    clientAuthentication: Schema_optionalKey(
      optionalRestJsonMember(ClientAuthentication),
    ),
    encryptionInfo: Schema_optionalKey(optionalRestJsonMember(EncryptionInfo)),
    connectivityInfo: Schema_optionalKey(
      optionalRestJsonMember(ConnectivityInfo),
    ),
    storageMode: Schema_optionalKey(optionalRestJsonMember(StorageMode)),
    brokerCountUpdateInfo: Schema_optionalKey(
      optionalRestJsonMember(BrokerCountUpdateInfo),
    ),
    rebalancing: Schema_optionalKey(optionalRestJsonMember(Rebalancing)),
  }).annotate({ identifier: "MutableClusterInfo" }),
);

export type MutableClusterInfo = typeof MutableClusterInfo.Type;

export const CreateClusterRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    brokerNodeGroupInfo: BrokerNodeGroupInfo,
    rebalancing: Schema_optionalKey(optionalRestJsonMember(Rebalancing)),
    clientAuthentication: Schema_optionalKey(
      optionalRestJsonMember(ClientAuthentication),
    ),
    clusterName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
    configurationInfo: Schema_optionalKey(
      optionalRestJsonMember(ConfigurationInfo),
    ),
    encryptionInfo: Schema_optionalKey(optionalRestJsonMember(EncryptionInfo)),
    enhancedMonitoring: Schema_optionalKey(
      optionalRestJsonMember(EnhancedMonitoring),
    ),
    openMonitoring: Schema_optionalKey(
      optionalRestJsonMember(OpenMonitoringInfo),
    ),
    kafkaVersion: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
    loggingInfo: Schema_optionalKey(optionalRestJsonMember(LoggingInfo)),
    numberOfBrokerNodes: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(15).annotate({
        expected: "a value less than or equal to 15",
      }),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(__mapOf__string)),
    storageMode: Schema_optionalKey(optionalRestJsonMember(StorageMode)),
  }),
);

export type CreateClusterRequest = typeof CreateClusterRequest.Type;

export const ProvisionedRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    brokerNodeGroupInfo: BrokerNodeGroupInfo,
    rebalancing: Schema_optionalKey(optionalRestJsonMember(Rebalancing)),
    clientAuthentication: Schema_optionalKey(
      optionalRestJsonMember(ClientAuthentication),
    ),
    configurationInfo: Schema_optionalKey(
      optionalRestJsonMember(ConfigurationInfo),
    ),
    encryptionInfo: Schema_optionalKey(optionalRestJsonMember(EncryptionInfo)),
    enhancedMonitoring: Schema_optionalKey(
      optionalRestJsonMember(EnhancedMonitoring),
    ),
    openMonitoring: Schema_optionalKey(
      optionalRestJsonMember(OpenMonitoringInfo),
    ),
    kafkaVersion: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
    loggingInfo: Schema_optionalKey(optionalRestJsonMember(LoggingInfo)),
    numberOfBrokerNodes: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(15).annotate({
        expected: "a value less than or equal to 15",
      }),
    ),
    storageMode: Schema_optionalKey(optionalRestJsonMember(StorageMode)),
  }).annotate({ identifier: "ProvisionedRequest" }),
);

export type ProvisionedRequest = typeof ProvisionedRequest.Type;

export const ClusterInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    activeOperationArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    brokerNodeGroupInfo: Schema_optionalKey(
      optionalRestJsonMember(BrokerNodeGroupInfo),
    ),
    rebalancing: Schema_optionalKey(optionalRestJsonMember(Rebalancing)),
    clientAuthentication: Schema_optionalKey(
      optionalRestJsonMember(ClientAuthentication),
    ),
    clusterArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    clusterName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    creationTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    currentBrokerSoftwareInfo: Schema_optionalKey(
      optionalRestJsonMember(BrokerSoftwareInfo),
    ),
    currentVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    encryptionInfo: Schema_optionalKey(optionalRestJsonMember(EncryptionInfo)),
    enhancedMonitoring: Schema_optionalKey(
      optionalRestJsonMember(EnhancedMonitoring),
    ),
    openMonitoring: Schema_optionalKey(optionalRestJsonMember(OpenMonitoring)),
    loggingInfo: Schema_optionalKey(optionalRestJsonMember(LoggingInfo)),
    numberOfBrokerNodes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    state: Schema_optionalKey(optionalRestJsonMember(ClusterState)),
    stateInfo: Schema_optionalKey(optionalRestJsonMember(StateInfo)),
    tags: Schema_optionalKey(optionalRestJsonMember(__mapOf__string)),
    zookeeperConnectString: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    zookeeperConnectStringTls: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    storageMode: Schema_optionalKey(optionalRestJsonMember(StorageMode)),
    customerActionStatus: Schema_optionalKey(
      optionalRestJsonMember(CustomerActionStatus),
    ),
  }).annotate({ identifier: "ClusterInfo" }),
);

export type ClusterInfo = typeof ClusterInfo.Type;

export const Provisioned = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    brokerNodeGroupInfo: BrokerNodeGroupInfo,
    rebalancing: Schema_optionalKey(optionalRestJsonMember(Rebalancing)),
    currentBrokerSoftwareInfo: Schema_optionalKey(
      optionalRestJsonMember(BrokerSoftwareInfo),
    ),
    clientAuthentication: Schema_optionalKey(
      optionalRestJsonMember(ClientAuthentication),
    ),
    encryptionInfo: Schema_optionalKey(optionalRestJsonMember(EncryptionInfo)),
    enhancedMonitoring: Schema_optionalKey(
      optionalRestJsonMember(EnhancedMonitoring),
    ),
    openMonitoring: Schema_optionalKey(
      optionalRestJsonMember(OpenMonitoringInfo),
    ),
    loggingInfo: Schema_optionalKey(optionalRestJsonMember(LoggingInfo)),
    numberOfBrokerNodes: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(15).annotate({
        expected: "a value less than or equal to 15",
      }),
    ),
    zookeeperConnectString: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    zookeeperConnectStringTls: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    storageMode: Schema_optionalKey(optionalRestJsonMember(StorageMode)),
    customerActionStatus: Schema_optionalKey(
      optionalRestJsonMember(CustomerActionStatus),
    ),
  }).annotate({ identifier: "Provisioned" }),
);

export type Provisioned = typeof Provisioned.Type;

export const ClusterOperationInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clientRequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    clusterArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    creationTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    endTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    errorInfo: Schema_optionalKey(optionalRestJsonMember(ErrorInfo)),
    operationArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    operationState: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    operationSteps: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ClusterOperationStep)),
    ),
    operationType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    sourceClusterInfo: Schema_optionalKey(
      optionalRestJsonMember(MutableClusterInfo),
    ),
    targetClusterInfo: Schema_optionalKey(
      optionalRestJsonMember(MutableClusterInfo),
    ),
    vpcConnectionInfo: Schema_optionalKey(
      optionalRestJsonMember(VpcConnectionInfo),
    ),
  }).annotate({ identifier: "ClusterOperationInfo" }),
);

export type ClusterOperationInfo = typeof ClusterOperationInfo.Type;

export const ClusterOperationV2Provisioned = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      operationSteps: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ClusterOperationStep)),
      ),
      sourceClusterInfo: Schema_optionalKey(
        optionalRestJsonMember(MutableClusterInfo),
      ),
      targetClusterInfo: Schema_optionalKey(
        optionalRestJsonMember(MutableClusterInfo),
      ),
      vpcConnectionInfo: Schema_optionalKey(
        optionalRestJsonMember(VpcConnectionInfo),
      ),
    }).annotate({ identifier: "ClusterOperationV2Provisioned" }),
);

export type ClusterOperationV2Provisioned =
  typeof ClusterOperationV2Provisioned.Type;

export const CreateClusterV2Request = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clusterName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(__mapOf__string)),
    provisioned: Schema_optionalKey(optionalRestJsonMember(ProvisionedRequest)),
    serverless: Schema_optionalKey(optionalRestJsonMember(ServerlessRequest)),
  }),
);

export type CreateClusterV2Request = typeof CreateClusterV2Request.Type;

export const DescribeClusterResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      clusterInfo: Schema_optionalKey(optionalRestJsonMember(ClusterInfo)),
    }),
);

export type DescribeClusterResponseContent =
  typeof DescribeClusterResponseContent.Type;

export const ListClustersResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      clusterInfoList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ClusterInfo)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListClustersResponseContent =
  typeof ListClustersResponseContent.Type;

export const Cluster = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    activeOperationArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    clusterType: Schema_optionalKey(optionalRestJsonMember(ClusterType)),
    clusterArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    clusterName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    creationTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    currentVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    state: Schema_optionalKey(optionalRestJsonMember(ClusterState)),
    stateInfo: Schema_optionalKey(optionalRestJsonMember(StateInfo)),
    tags: Schema_optionalKey(optionalRestJsonMember(__mapOf__string)),
    provisioned: Schema_optionalKey(optionalRestJsonMember(Provisioned)),
    serverless: Schema_optionalKey(optionalRestJsonMember(Serverless)),
  }).annotate({ identifier: "Cluster" }),
);

export type Cluster = typeof Cluster.Type;

export const DescribeClusterOperationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      clusterOperationInfo: Schema_optionalKey(
        optionalRestJsonMember(ClusterOperationInfo),
      ),
    }),
  );

export type DescribeClusterOperationResponseContent =
  typeof DescribeClusterOperationResponseContent.Type;

export const ListClusterOperationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      clusterOperationInfoList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ClusterOperationInfo)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListClusterOperationsResponseContent =
  typeof ListClusterOperationsResponseContent.Type;

export const ClusterOperationV2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clusterArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    clusterType: Schema_optionalKey(optionalRestJsonMember(ClusterType)),
    startTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    endTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    errorInfo: Schema_optionalKey(optionalRestJsonMember(ErrorInfo)),
    operationArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    operationState: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    operationType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    provisioned: Schema_optionalKey(
      optionalRestJsonMember(ClusterOperationV2Provisioned),
    ),
    serverless: Schema_optionalKey(
      optionalRestJsonMember(ClusterOperationV2Serverless),
    ),
  }).annotate({ identifier: "ClusterOperationV2" }),
);

export type ClusterOperationV2 = typeof ClusterOperationV2.Type;

export const DescribeClusterV2ResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      clusterInfo: Schema_optionalKey(optionalRestJsonMember(Cluster)),
    }),
  );

export type DescribeClusterV2ResponseContent =
  typeof DescribeClusterV2ResponseContent.Type;

export const ListClustersV2ResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      clusterInfoList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Cluster)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListClustersV2ResponseContent =
  typeof ListClustersV2ResponseContent.Type;

export const DescribeClusterOperationV2ResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      clusterOperationInfo: Schema_optionalKey(
        optionalRestJsonMember(ClusterOperationV2),
      ),
    }),
  );

export type DescribeClusterOperationV2ResponseContent =
  typeof DescribeClusterOperationV2ResponseContent.Type;
