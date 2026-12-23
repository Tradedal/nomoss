// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  isGreaterThanOrEqualTo,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMinCodePoints,
  isMinLength,
  isPattern,
  isPropertyNames,
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9A-Za-z][0-9A-Za-z-]{0,}$", "u")),
);

export const BatchAssociateScramSecretRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClusterArn: Schema_String,
      secretArnList: Schema_Array(Schema_String),
    }),
  );

export type BatchAssociateScramSecretRequest =
  typeof BatchAssociateScramSecretRequest.Type;

export const BadRequestException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    invalidParameter: optionalKey(optionalRestJsonMember(Schema_String)),
    message: optionalKey(optionalRestJsonMember(Schema_String)),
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

export const ConflictException = BadRequestException;

export type ConflictException = typeof ConflictException.Type;

export const CreateChannelResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      channelArn: Schema_String,
      clusterOperationArn: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type CreateChannelResponseContent =
  typeof CreateChannelResponseContent.Type;

export const CreateConfigurationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    kafkaVersions: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    name: Schema_String,
    serverProperties: Schema_String,
  }),
);

export type CreateConfigurationRequest = typeof CreateConfigurationRequest.Type;

export const CreateTopicRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClusterArn: Schema_String,
    topicName: Schema_String,
    partitionCount: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    replicationFactor: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    configs: optionalKey(optionalRestJsonMember(Schema_String)),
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

export const DeleteAssessmentRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AssessmentArn: Schema_String,
    ClusterArn: Schema_String,
  }),
);

export type DeleteAssessmentRequest = typeof DeleteAssessmentRequest.Type;

export const DeleteChannelRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ChannelArn: Schema_String,
    ClusterArn: Schema_String,
  }),
);

export type DeleteChannelRequest = typeof DeleteChannelRequest.Type;

export const DeleteChannelResponseContent = CreateChannelResponseContent;

export type DeleteChannelResponseContent =
  typeof DeleteChannelResponseContent.Type;

export const DeleteClusterRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClusterArn: Schema_String,
    CurrentVersion: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type DeleteClusterRequest = typeof DeleteClusterRequest.Type;

export const DeleteClusterPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClusterArn: Schema_String,
  }),
);

export type DeleteClusterPolicyRequest = typeof DeleteClusterPolicyRequest.Type;

export const DeleteConfigurationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: Schema_String,
  }),
);

export type DeleteConfigurationRequest = typeof DeleteConfigurationRequest.Type;

export const DeleteReplicatorRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CurrentVersion: optionalKey(optionalRestJsonMember(Schema_String)),
    ReplicatorArn: Schema_String,
  }),
);

export type DeleteReplicatorRequest = typeof DeleteReplicatorRequest.Type;

export const DeleteTopicRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClusterArn: Schema_String,
    TopicName: Schema_String,
  }),
);

export type DeleteTopicRequest = typeof DeleteTopicRequest.Type;

export const DeleteVpcConnectionRequest = DeleteConfigurationRequest;

export type DeleteVpcConnectionRequest = typeof DeleteVpcConnectionRequest.Type;

export const DescribeAssessmentRequest = DeleteAssessmentRequest;

export type DescribeAssessmentRequest = typeof DescribeAssessmentRequest.Type;

export const DescribeChannelRequest = DeleteChannelRequest;

export type DescribeChannelRequest = typeof DescribeChannelRequest.Type;

export const DescribeClusterRequest = DeleteClusterPolicyRequest;

export type DescribeClusterRequest = typeof DescribeClusterRequest.Type;

export const DescribeClusterOperationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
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
    Struct({
      Arn: Schema_String,
      Revision: Schema_Number.check(Schema_isFinite()),
    }),
  );

export type DescribeConfigurationRevisionRequest =
  typeof DescribeConfigurationRevisionRequest.Type;

export const DescribeConfigurationRevisionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      arn: optionalKey(optionalRestJsonMember(Schema_String)),
      creationTime: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      description: optionalKey(optionalRestJsonMember(Schema_String)),
      revision: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      serverProperties: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeConfigurationRevisionResponseContent =
  typeof DescribeConfigurationRevisionResponseContent.Type;

export const DescribeReplicatorRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ReplicatorArn: Schema_String,
  }),
);

export type DescribeReplicatorRequest = typeof DescribeReplicatorRequest.Type;

export const DescribeTopicRequest = DeleteTopicRequest;

export type DescribeTopicRequest = typeof DescribeTopicRequest.Type;

export const DescribeTopicPartitionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ClusterArn: Schema_String,
      TopicName: Schema_String,
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type DescribeTopicPartitionsRequest =
  typeof DescribeTopicPartitionsRequest.Type;

export const DescribeTopicReassignmentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClusterArn: Schema_String,
      TopicReassignmentOperationArn: Schema_String,
    }),
  );

export type DescribeTopicReassignmentRequest =
  typeof DescribeTopicReassignmentRequest.Type;

export const DescribeVpcConnectionRequest = DeleteConfigurationRequest;

export type DescribeVpcConnectionRequest =
  typeof DescribeVpcConnectionRequest.Type;

export const GetBootstrapBrokersRequest = DeleteClusterPolicyRequest;

export type GetBootstrapBrokersRequest = typeof GetBootstrapBrokersRequest.Type;

export const GetBootstrapBrokersResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      bootstrapBrokerString: optionalKey(optionalRestJsonMember(Schema_String)),
      bootstrapBrokerStringTls: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      bootstrapBrokerStringSaslScram: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      bootstrapBrokerStringSaslIam: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      bootstrapBrokerStringPublicTls: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      bootstrapBrokerStringPublicSaslScram: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      bootstrapBrokerStringPublicSaslIam: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      bootstrapBrokerStringVpcConnectivityTls: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      bootstrapBrokerStringVpcConnectivitySaslScram: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      bootstrapBrokerStringVpcConnectivitySaslIam: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      bootstrapBrokerStringIpv6: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      bootstrapBrokerStringTlsIpv6: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      bootstrapBrokerStringSaslScramIpv6: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      bootstrapBrokerStringSaslIamIpv6: optionalKey(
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
    Struct({
      currentVersion: optionalKey(optionalRestJsonMember(Schema_String)),
      policy: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type GetClusterPolicyResponseContent =
  typeof GetClusterPolicyResponseContent.Type;

export const GetCompatibleKafkaVersionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClusterArn: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetCompatibleKafkaVersionsRequest =
  typeof GetCompatibleKafkaVersionsRequest.Type;

export const ListAssessmentFindingsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AssessmentArn: Schema_String,
      Category: optionalKey(optionalRestJsonMember(Schema_String)),
      ClusterArn: Schema_String,
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(500).annotate({
              expected: "a value less than or equal to 500",
            }),
          ),
        ),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      Severity: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListAssessmentFindingsRequest =
  typeof ListAssessmentFindingsRequest.Type;

export const ListAssessmentsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AssessmentType: optionalKey(optionalRestJsonMember(Schema_String)),
    ClusterArn: Schema_String,
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListAssessmentsRequest = typeof ListAssessmentsRequest.Type;

export const ListChannelsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClusterArn: Schema_String,
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    TopicNameFilter: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListChannelsRequest = typeof ListChannelsRequest.Type;

export const ListClientVpcConnectionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ClusterArn: Schema_String,
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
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
  Struct({
    ClusterNameFilter: optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListClustersRequest = typeof ListClustersRequest.Type;

export const ListClustersV2Request = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClusterNameFilter: optionalKey(optionalRestJsonMember(Schema_String)),
    ClusterTypeFilter: optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListClustersV2Request = typeof ListClustersV2Request.Type;

export const ListConfigurationRevisionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Arn: Schema_String,
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListConfigurationRevisionsRequest =
  typeof ListConfigurationRevisionsRequest.Type;

export const ListConfigurationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListConfigurationsRequest = typeof ListConfigurationsRequest.Type;

export const ListKafkaVersionsRequest = ListConfigurationsRequest;

export type ListKafkaVersionsRequest = typeof ListKafkaVersionsRequest.Type;

export const ListNodesRequest = ListClientVpcConnectionsRequest;

export type ListNodesRequest = typeof ListNodesRequest.Type;

export const ListReplicatorsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    ReplicatorNameFilter: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListReplicatorsRequest = typeof ListReplicatorsRequest.Type;

export const ListScramSecretsRequest = ListClientVpcConnectionsRequest;

export type ListScramSecretsRequest = typeof ListScramSecretsRequest.Type;

export const ListScramSecretsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      secretArnList: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
    }),
);

export type ListScramSecretsResponseContent =
  typeof ListScramSecretsResponseContent.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Schema_String,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const ListTopicReassignmentsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ClusterArn: Schema_String,
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      StatusFilter: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListTopicReassignmentsRequest =
  typeof ListTopicReassignmentsRequest.Type;

export const ListTopicsRequest = ListChannelsRequest;

export type ListTopicsRequest = typeof ListTopicsRequest.Type;

export const ListVpcConnectionsRequest = ListConfigurationsRequest;

export type ListVpcConnectionsRequest = typeof ListVpcConnectionsRequest.Type;

export const PutClusterPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClusterArn: Schema_String,
    currentVersion: optionalKey(optionalRestJsonMember(Schema_String)),
    policy: Schema_String,
  }),
);

export type PutClusterPolicyRequest = typeof PutClusterPolicyRequest.Type;

export const PutClusterPolicyResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      currentVersion: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type PutClusterPolicyResponseContent =
  typeof PutClusterPolicyResponseContent.Type;

export const RebootBrokerRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    brokerIds: Schema_Array(Schema_String),
    ClusterArn: Schema_String,
  }),
);

export type RebootBrokerRequest = typeof RebootBrokerRequest.Type;

export const RebootBrokerResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      clusterArn: optionalKey(optionalRestJsonMember(Schema_String)),
      clusterOperationArn: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type RebootBrokerResponseContent =
  typeof RebootBrokerResponseContent.Type;

export const RejectClientVpcConnectionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClusterArn: Schema_String,
      vpcConnectionArn: Schema_String,
    }),
  );

export type RejectClientVpcConnectionRequest =
  typeof RejectClientVpcConnectionRequest.Type;

export const StartTopicReassignmentRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
        ),
      ),
      ClusterArn: Schema_String,
      targetInstanceType: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
      ),
      topicsToExclude: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
          ),
        ),
      ),
      topicsToInclude: Schema_Array(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    }),
);

export type StartTopicReassignmentRequest =
  typeof StartTopicReassignmentRequest.Type;

export const StopTopicReassignmentRequest = DescribeTopicReassignmentRequest;

export type StopTopicReassignmentRequest =
  typeof StopTopicReassignmentRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Schema_String,
    TagKeys: Schema_Array(Schema_String),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateBrokerCountRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClusterArn: Schema_String,
    currentVersion: Schema_String,
    targetNumberOfBrokerNodes: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(15).annotate({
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
  Struct({
    Arn: Schema_String,
    description: optionalKey(optionalRestJsonMember(Schema_String)),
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
  Struct({
    ClusterArn: Schema_String,
    TopicName: Schema_String,
    configs: optionalKey(optionalRestJsonMember(Schema_String)),
    partitionCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type UpdateTopicRequest = typeof UpdateTopicRequest.Type;

export const UnprocessedScramSecret = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    errorCode: optionalKey(optionalRestJsonMember(Schema_String)),
    errorMessage: optionalKey(optionalRestJsonMember(Schema_String)),
    secretArn: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "UnprocessedScramSecret" }),
);

export type UnprocessedScramSecret = typeof UnprocessedScramSecret.Type;

export const AssessmentParameters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    targetInstanceType: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
      ),
    ),
  }).annotate({ identifier: "AssessmentParameters" }),
);

export type AssessmentParameters = typeof AssessmentParameters.Type;

export const AssessmentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AssessmentType" }),
);

export type AssessmentType = typeof AssessmentType.Type;

export const __mapOf__string = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "__mapOf__string",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type __mapOf__string = typeof __mapOf__string.Type;

export const AssessmentStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AssessmentStatus" }),
);

export type AssessmentStatus = typeof AssessmentStatus.Type;

export const EncryptionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    kmsKeyArn: Schema_String,
  }).annotate({ identifier: "EncryptionConfiguration" }),
);

export type EncryptionConfiguration = typeof EncryptionConfiguration.Type;

export const ConfigurationInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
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
  Struct({
    creationTime: Schema_String.annotate({ format: "date-time" }),
    description: optionalKey(optionalRestJsonMember(Schema_String)),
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
  Struct({
    code: optionalKey(optionalRestJsonMember(Schema_String)),
    message: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ChannelStateInfo" }),
);

export type ChannelStateInfo = typeof ChannelStateInfo.Type;

export const ReplicationStateInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    code: optionalKey(optionalRestJsonMember(Schema_String)),
    message: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ReplicationStateInfo" }),
);

export type ReplicationStateInfo = typeof ReplicationStateInfo.Type;

export const TopicPartitionInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    partition: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    leader: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    replicas: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_Number.check(Schema_isFinite())),
      ),
    ),
    isr: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_Number.check(Schema_isFinite())),
      ),
    ),
  }).annotate({ identifier: "TopicPartitionInfo" }),
);

export type TopicPartitionInfo = typeof TopicPartitionInfo.Type;

export const ErrorInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    errorCode: optionalKey(optionalRestJsonMember(Schema_String)),
    errorString: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ErrorInfo" }),
);

export type ErrorInfo = typeof ErrorInfo.Type;

export const TopicReassignmentStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TopicReassignmentStatus" }),
);

export type TopicReassignmentStatus = typeof TopicReassignmentStatus.Type;

export const CompatibleKafkaVersion = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sourceVersion: optionalKey(optionalRestJsonMember(Schema_String)),
    targetVersions: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "CompatibleKafkaVersion" }),
);

export type CompatibleKafkaVersion = typeof CompatibleKafkaVersion.Type;

export const TopicInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    topicArn: optionalKey(optionalRestJsonMember(Schema_String)),
    topicName: optionalKey(optionalRestJsonMember(Schema_String)),
    replicationFactor: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    partitionCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    outOfSyncReplicaCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    replicaIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_Number.check(Schema_isFinite())),
      ),
    ),
  }).annotate({ identifier: "TopicInfo" }),
);

export type TopicInfo = typeof TopicInfo.Type;

export const TopicReassignment = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TopicReassignment" }),
);

export type TopicReassignment = typeof TopicReassignment.Type;

export const IcebergDestinationUpdate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    dataFreshnessInSeconds: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "IcebergDestinationUpdate" }),
);

export type IcebergDestinationUpdate = typeof IcebergDestinationUpdate.Type;

export const S3DestinationUpdate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    dataFreshnessInSeconds: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "S3DestinationUpdate" }),
);

export type S3DestinationUpdate = typeof S3DestinationUpdate.Type;

export const ZookeeperAccess = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "ZookeeperAccess" }),
);

export type ZookeeperAccess = typeof ZookeeperAccess.Type;

export const ConsumerGroupReplicationUpdate = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      consumerGroupsToExclude: Schema_Array(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
      ),
      consumerGroupsToReplicate: Schema_Array(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
      ),
      detectAndCopyNewConsumerGroups: Schema_Boolean,
      synchroniseConsumerGroupOffsets: Schema_Boolean,
    }).annotate({ identifier: "ConsumerGroupReplicationUpdate" }),
);

export type ConsumerGroupReplicationUpdate =
  typeof ConsumerGroupReplicationUpdate.Type;

export const TopicReplicationUpdate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    copyAccessControlListsForTopics: Schema_Boolean,
    copyTopicConfigurations: Schema_Boolean,
    detectAndCopyNewTopics: Schema_Boolean,
    topicsToExclude: Schema_Array(
      Schema_String.check(isMinCodePoints(0), isMaxCodePoints(249)),
    ),
    topicsToReplicate: Schema_Array(
      Schema_String.check(isMinCodePoints(0), isMaxCodePoints(249)),
    ),
  }).annotate({ identifier: "TopicReplicationUpdate" }),
);

export type TopicReplicationUpdate = typeof TopicReplicationUpdate.Type;

export const ProvisionedThroughput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    volumeThroughput: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "ProvisionedThroughput" }),
);

export type ProvisionedThroughput = typeof ProvisionedThroughput.Type;

export const Catalog = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    catalogArn: optionalKey(optionalRestJsonMember(Schema_String)),
    warehouseLocation: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Catalog" }),
);

export type Catalog = typeof Catalog.Type;

export const DeadLetterQueueS3 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bucketArn: Schema_String,
    errorOutputPrefix: optionalKey(optionalRestJsonMember(Schema_String)),
    expectedBucketOwner: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "DeadLetterQueueS3" }),
);

export type DeadLetterQueueS3 = typeof DeadLetterQueueS3.Type;

export const SchemaEvolution = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    enableSchemaEvolution: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "SchemaEvolution" }),
);

export type SchemaEvolution = typeof SchemaEvolution.Type;

export const TableCreation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    enableTableCreation: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "TableCreation" }),
);

export type TableCreation = typeof TableCreation.Type;

export const IcebergCompressionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IcebergCompressionType" }),
);

export type IcebergCompressionType = typeof IcebergCompressionType.Type;

export const RecordSchema = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    gsrArn: Schema_String,
  }).annotate({ identifier: "RecordSchema" }),
);

export type RecordSchema = typeof RecordSchema.Type;

export const CloudWatchLogs = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    enabled: Schema_Boolean,
    logGroup: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "CloudWatchLogs" }),
);

export type CloudWatchLogs = typeof CloudWatchLogs.Type;

export const Firehose = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    deliveryStream: optionalKey(optionalRestJsonMember(Schema_String)),
    enabled: Schema_Boolean,
  }).annotate({ identifier: "Firehose" }),
);

export type Firehose = typeof Firehose.Type;

export const S3 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bucket: optionalKey(optionalRestJsonMember(Schema_String)),
    enabled: Schema_Boolean,
    prefix: optionalKey(optionalRestJsonMember(Schema_String)),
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
  Struct({
    certificateAuthorityArnList: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "Tls" }),
);

export type Tls = typeof Tls.Type;

export const Unauthenticated = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "Unauthenticated" }),
);

export type Unauthenticated = typeof Unauthenticated.Type;

export const EncryptionAtRest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    dataVolumeKMSKeyId: Schema_String,
  }).annotate({ identifier: "EncryptionAtRest" }),
);

export type EncryptionAtRest = typeof EncryptionAtRest.Type;

export const VpcConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    subnetIds: Schema_Array(Schema_String),
    securityGroupIds: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "VpcConfig" }),
);

export type VpcConfig = typeof VpcConfig.Type;

export const AmazonMskCluster = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    mskClusterArn: Schema_String,
  }).annotate({ identifier: "AmazonMskCluster" }),
);

export type AmazonMskCluster = typeof AmazonMskCluster.Type;

export const ApacheKafkaCluster = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    apacheKafkaClusterId: Schema_String,
    bootstrapBrokerString: Schema_String,
  }).annotate({ identifier: "ApacheKafkaCluster" }),
);

export type ApacheKafkaCluster = typeof ApacheKafkaCluster.Type;

export const KafkaClusterClientVpcConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      securityGroupIds: optionalKey(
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

export const __mapOf__integer = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Number.check(Schema_isFinite())).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "__mapOf__integer",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type __mapOf__integer = typeof __mapOf__integer.Type;

export const BrokerSoftwareInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    configurationArn: optionalKey(optionalRestJsonMember(Schema_String)),
    configurationRevision: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    kafkaVersion: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "BrokerSoftwareInfo" }),
);

export type BrokerSoftwareInfo = typeof BrokerSoftwareInfo.Type;

export const StateInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    code: optionalKey(optionalRestJsonMember(Schema_String)),
    message: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "StateInfo" }),
);

export type StateInfo = typeof StateInfo.Type;

export const CustomerActionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CustomerActionStatus" }),
);

export type CustomerActionStatus = typeof CustomerActionStatus.Type;

export const FindingCategory = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FindingCategory" }),
);

export type FindingCategory = typeof FindingCategory.Type;

export const FindingRemediation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    action: optionalKey(optionalRestJsonMember(Schema_String)),
    documentationUrl: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(2048)),
      ),
    ),
  }).annotate({ identifier: "FindingRemediation" }),
);

export type FindingRemediation = typeof FindingRemediation.Type;

export const FindingSeverity = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FindingSeverity" }),
);

export type FindingSeverity = typeof FindingSeverity.Type;

export const KafkaVersionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "KafkaVersionStatus" }),
);

export type KafkaVersionStatus = typeof KafkaVersionStatus.Type;

export const ControllerNodeInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    endpoints: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
  }).annotate({ identifier: "ControllerNodeInfo" }),
);

export type ControllerNodeInfo = typeof ControllerNodeInfo.Type;

export const NodeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NodeType" }),
);

export type NodeType = typeof NodeType.Type;

export const ZookeeperNodeInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    attachedENIId: optionalKey(optionalRestJsonMember(Schema_String)),
    clientVpcIpAddress: optionalKey(optionalRestJsonMember(Schema_String)),
    endpoints: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
    zookeeperId: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    zookeeperVersion: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ZookeeperNodeInfo" }),
);

export type ZookeeperNodeInfo = typeof ZookeeperNodeInfo.Type;

export const ReplicationInfoSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sourceKafkaClusterAlias: optionalKey(optionalRestJsonMember(Schema_String)),
    targetKafkaClusterAlias: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ReplicationInfoSummary" }),
);

export type ReplicationInfoSummary = typeof ReplicationInfoSummary.Type;

export const PublicAccess = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: optionalKey(optionalRestJsonMember(Schema_String)),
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
  Struct({
    enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "Scram" }),
);

export type Scram = typeof Scram.Type;

export const Iam = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "Iam" }),
);

export type Iam = typeof Iam.Type;

export const ClientBroker = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ClientBroker" }),
);

export type ClientBroker = typeof ClientBroker.Type;

export const JmxExporterInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    enabledInBroker: Schema_Boolean,
  }).annotate({ identifier: "JmxExporterInfo" }),
);

export type JmxExporterInfo = typeof JmxExporterInfo.Type;

export const NodeExporterInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    enabledInBroker: Schema_Boolean,
  }).annotate({ identifier: "NodeExporterInfo" }),
);

export type NodeExporterInfo = typeof NodeExporterInfo.Type;

export const KafkaClusterMTLSAuthentication = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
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
  Struct({
    enabled: Schema_Boolean,
    logGroup: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ReplicatorCloudWatchLogs" }),
);

export type ReplicatorCloudWatchLogs = typeof ReplicatorCloudWatchLogs.Type;

export const ReplicatorFirehose = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    enabled: Schema_Boolean,
    deliveryStream: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ReplicatorFirehose" }),
);

export type ReplicatorFirehose = typeof ReplicatorFirehose.Type;

export const ReplicatorS3 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    enabled: Schema_Boolean,
    bucket: optionalKey(optionalRestJsonMember(Schema_String)),
    prefix: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ReplicatorS3" }),
);

export type ReplicatorS3 = typeof ReplicatorS3.Type;

export const TopicReassignmentMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TopicReassignmentMode" }),
);

export type TopicReassignmentMode = typeof TopicReassignmentMode.Type;

export const ClusterOperationStepInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    stepStatus: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ClusterOperationStepInfo" }),
);

export type ClusterOperationStepInfo = typeof ClusterOperationStepInfo.Type;

export const BrokerCountUpdateInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    createdBrokerIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    ),
    deletedBrokerIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    ),
  }).annotate({ identifier: "BrokerCountUpdateInfo" }),
);

export type BrokerCountUpdateInfo = typeof BrokerCountUpdateInfo.Type;

export const BrokerNodeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BrokerNodeType" }),
);

export type BrokerNodeType = typeof BrokerNodeType.Type;

export const PartitionStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PartitionStrategy" }),
);

export type PartitionStrategy = typeof PartitionStrategy.Type;

export const PartitionSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sourceName: optionalKey(optionalRestJsonMember(Schema_String)),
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
    Struct({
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
  Struct({
    enabledInBroker: Schema_Boolean,
  }).annotate({ identifier: "JmxExporter" }),
);

export type JmxExporter = typeof JmxExporter.Type;

export const NodeExporter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    enabledInBroker: Schema_Boolean,
  }).annotate({ identifier: "NodeExporter" }),
);

export type NodeExporter = typeof NodeExporter.Type;

export const UserIdentityType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "UserIdentityType" }),
);

export type UserIdentityType = typeof UserIdentityType.Type;

export const VpcConnectivityTls = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "VpcConnectivityTls" }),
);

export type VpcConnectivityTls = typeof VpcConnectivityTls.Type;

export const JwtSigningAlgorithm = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "JwtSigningAlgorithm" }),
);

export type JwtSigningAlgorithm = typeof JwtSigningAlgorithm.Type;

export const VpcConnectivityScram = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "VpcConnectivityScram" }),
);

export type VpcConnectivityScram = typeof VpcConnectivityScram.Type;

export const VpcConnectivityIam = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "VpcConnectivityIam" }),
);

export type VpcConnectivityIam = typeof VpcConnectivityIam.Type;

export const BatchAssociateScramSecretResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      clusterArn: optionalKey(optionalRestJsonMember(Schema_String)),
      unprocessedScramSecrets: optionalKey(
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

export const CreateAssessmentRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    assessmentParameters: optionalKey(
      optionalRestJsonMember(AssessmentParameters),
    ),
    assessmentType: AssessmentType,
    ClusterArn: Schema_String,
    tags: optionalKey(optionalRestJsonMember(__mapOf__string)),
  }),
);

export type CreateAssessmentRequest = typeof CreateAssessmentRequest.Type;

export const CreateVpcConnectionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    targetClusterArn: Schema_String,
    authentication: Schema_String,
    vpcId: Schema_String,
    clientSubnets: Schema_Array(Schema_String),
    securityGroups: Schema_Array(Schema_String),
    tags: optionalKey(optionalRestJsonMember(__mapOf__string)),
  }),
);

export type CreateVpcConnectionRequest = typeof CreateVpcConnectionRequest.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      tags: optionalKey(optionalRestJsonMember(__mapOf__string)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Schema_String,
    tags: __mapOf__string,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreateAssessmentResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      assessmentArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(2048)),
        ),
      ),
      assessmentType: optionalKey(optionalRestJsonMember(AssessmentType)),
      clusterArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(2048)),
        ),
      ),
      creationTime: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      status: optionalKey(optionalRestJsonMember(AssessmentStatus)),
    }),
);

export type CreateAssessmentResponseContent =
  typeof CreateAssessmentResponseContent.Type;

export const DeleteAssessmentResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      assessmentArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(2048)),
        ),
      ),
      status: optionalKey(optionalRestJsonMember(AssessmentStatus)),
    }),
);

export type DeleteAssessmentResponseContent =
  typeof DeleteAssessmentResponseContent.Type;

export const AssessmentInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    assessmentArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(2048)),
      ),
    ),
    assessmentType: optionalKey(optionalRestJsonMember(AssessmentType)),
    clusterArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(2048)),
      ),
    ),
    creationTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    status: optionalKey(optionalRestJsonMember(AssessmentStatus)),
    tags: optionalKey(optionalRestJsonMember(__mapOf__string)),
  }).annotate({ identifier: "AssessmentInfo" }),
);

export type AssessmentInfo = typeof AssessmentInfo.Type;

export const UpdateClusterConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClusterArn: Schema_String,
      configurationInfo: ConfigurationInfo,
      currentVersion: Schema_String,
    }),
  );

export type UpdateClusterConfigurationRequest =
  typeof UpdateClusterConfigurationRequest.Type;

export const UpdateClusterKafkaVersionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClusterArn: Schema_String,
      configurationInfo: optionalKey(optionalRestJsonMember(ConfigurationInfo)),
      currentVersion: Schema_String,
      targetKafkaVersion: Schema_String,
    }),
  );

export type UpdateClusterKafkaVersionRequest =
  typeof UpdateClusterKafkaVersionRequest.Type;

export const CreateClusterResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      clusterArn: optionalKey(optionalRestJsonMember(Schema_String)),
      clusterName: optionalKey(optionalRestJsonMember(Schema_String)),
      state: optionalKey(optionalRestJsonMember(ClusterState)),
    }),
);

export type CreateClusterResponseContent =
  typeof CreateClusterResponseContent.Type;

export const DeleteClusterResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      clusterArn: optionalKey(optionalRestJsonMember(Schema_String)),
      state: optionalKey(optionalRestJsonMember(ClusterState)),
    }),
);

export type DeleteClusterResponseContent =
  typeof DeleteClusterResponseContent.Type;

export const CreateClusterV2ResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      clusterArn: optionalKey(optionalRestJsonMember(Schema_String)),
      clusterName: optionalKey(optionalRestJsonMember(Schema_String)),
      state: optionalKey(optionalRestJsonMember(ClusterState)),
      clusterType: optionalKey(optionalRestJsonMember(ClusterType)),
    }),
);

export type CreateClusterV2ResponseContent =
  typeof CreateClusterV2ResponseContent.Type;

export const ClusterOperationV2Summary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clusterArn: optionalKey(optionalRestJsonMember(Schema_String)),
    clusterType: optionalKey(optionalRestJsonMember(ClusterType)),
    startTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    endTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    operationArn: optionalKey(optionalRestJsonMember(Schema_String)),
    operationState: optionalKey(optionalRestJsonMember(Schema_String)),
    operationType: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ClusterOperationV2Summary" }),
);

export type ClusterOperationV2Summary = typeof ClusterOperationV2Summary.Type;

export const ListConfigurationRevisionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      revisions: optionalKey(
        optionalRestJsonMember(Schema_Array(ConfigurationRevision)),
      ),
    }),
  );

export type ListConfigurationRevisionsResponseContent =
  typeof ListConfigurationRevisionsResponseContent.Type;

export const UpdateConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      arn: optionalKey(optionalRestJsonMember(Schema_String)),
      latestRevision: optionalKey(
        optionalRestJsonMember(ConfigurationRevision),
      ),
    }),
  );

export type UpdateConfigurationResponseContent =
  typeof UpdateConfigurationResponseContent.Type;

export const CreateConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      arn: optionalKey(optionalRestJsonMember(Schema_String)),
      creationTime: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      latestRevision: optionalKey(
        optionalRestJsonMember(ConfigurationRevision),
      ),
      name: optionalKey(optionalRestJsonMember(Schema_String)),
      state: optionalKey(optionalRestJsonMember(ConfigurationState)),
    }),
  );

export type CreateConfigurationResponseContent =
  typeof CreateConfigurationResponseContent.Type;

export const DeleteConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      arn: optionalKey(optionalRestJsonMember(Schema_String)),
      state: optionalKey(optionalRestJsonMember(ConfigurationState)),
    }),
  );

export type DeleteConfigurationResponseContent =
  typeof DeleteConfigurationResponseContent.Type;

export const DescribeConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      arn: optionalKey(optionalRestJsonMember(Schema_String)),
      creationTime: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      description: optionalKey(optionalRestJsonMember(Schema_String)),
      kafkaVersions: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      latestRevision: optionalKey(
        optionalRestJsonMember(ConfigurationRevision),
      ),
      name: optionalKey(optionalRestJsonMember(Schema_String)),
      state: optionalKey(optionalRestJsonMember(ConfigurationState)),
    }),
  );

export type DescribeConfigurationResponseContent =
  typeof DescribeConfigurationResponseContent.Type;

export const Configuration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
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
    Struct({
      replicatorArn: optionalKey(optionalRestJsonMember(Schema_String)),
      replicatorName: optionalKey(optionalRestJsonMember(Schema_String)),
      replicatorState: optionalKey(optionalRestJsonMember(ReplicatorState)),
    }),
);

export type CreateReplicatorResponseContent =
  typeof CreateReplicatorResponseContent.Type;

export const DeleteReplicatorResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      replicatorArn: optionalKey(optionalRestJsonMember(Schema_String)),
      replicatorState: optionalKey(optionalRestJsonMember(ReplicatorState)),
    }),
);

export type DeleteReplicatorResponseContent =
  typeof DeleteReplicatorResponseContent.Type;

export const UpdateReplicationInfoResponseContent =
  DeleteReplicatorResponseContent;

export type UpdateReplicationInfoResponseContent =
  typeof UpdateReplicationInfoResponseContent.Type;

export const CreateTopicResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    topicArn: optionalKey(optionalRestJsonMember(Schema_String)),
    topicName: optionalKey(optionalRestJsonMember(Schema_String)),
    status: optionalKey(optionalRestJsonMember(TopicState)),
  }),
);

export type CreateTopicResponseContent = typeof CreateTopicResponseContent.Type;

export const DeleteTopicResponseContent = CreateTopicResponseContent;

export type DeleteTopicResponseContent = typeof DeleteTopicResponseContent.Type;

export const DescribeTopicResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      topicArn: optionalKey(optionalRestJsonMember(Schema_String)),
      topicName: optionalKey(optionalRestJsonMember(Schema_String)),
      replicationFactor: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      partitionCount: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      configs: optionalKey(optionalRestJsonMember(Schema_String)),
      status: optionalKey(optionalRestJsonMember(TopicState)),
      replicaIds: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_Number.check(Schema_isFinite())),
        ),
      ),
    }),
);

export type DescribeTopicResponseContent =
  typeof DescribeTopicResponseContent.Type;

export const UpdateTopicResponseContent = CreateTopicResponseContent;

export type UpdateTopicResponseContent = typeof UpdateTopicResponseContent.Type;

export const CreateVpcConnectionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      vpcConnectionArn: optionalKey(optionalRestJsonMember(Schema_String)),
      state: optionalKey(optionalRestJsonMember(VpcConnectionState)),
      authentication: optionalKey(optionalRestJsonMember(Schema_String)),
      vpcId: optionalKey(optionalRestJsonMember(Schema_String)),
      clientSubnets: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      securityGroups: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      creationTime: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      tags: optionalKey(optionalRestJsonMember(__mapOf__string)),
    }),
  );

export type CreateVpcConnectionResponseContent =
  typeof CreateVpcConnectionResponseContent.Type;

export const DeleteVpcConnectionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      vpcConnectionArn: optionalKey(optionalRestJsonMember(Schema_String)),
      state: optionalKey(optionalRestJsonMember(VpcConnectionState)),
    }),
  );

export type DeleteVpcConnectionResponseContent =
  typeof DeleteVpcConnectionResponseContent.Type;

export const DescribeVpcConnectionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      vpcConnectionArn: optionalKey(optionalRestJsonMember(Schema_String)),
      targetClusterArn: optionalKey(optionalRestJsonMember(Schema_String)),
      state: optionalKey(optionalRestJsonMember(VpcConnectionState)),
      authentication: optionalKey(optionalRestJsonMember(Schema_String)),
      vpcId: optionalKey(optionalRestJsonMember(Schema_String)),
      subnets: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
      securityGroups: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      creationTime: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      tags: optionalKey(optionalRestJsonMember(__mapOf__string)),
    }),
  );

export type DescribeVpcConnectionResponseContent =
  typeof DescribeVpcConnectionResponseContent.Type;

export const ClientVpcConnection = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    authentication: optionalKey(optionalRestJsonMember(Schema_String)),
    creationTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    state: optionalKey(optionalRestJsonMember(VpcConnectionState)),
    vpcConnectionArn: Schema_String,
    owner: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ClientVpcConnection" }),
);

export type ClientVpcConnection = typeof ClientVpcConnection.Type;

export const VpcConnection = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    vpcConnectionArn: Schema_String,
    targetClusterArn: Schema_String,
    creationTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    authentication: optionalKey(optionalRestJsonMember(Schema_String)),
    vpcId: optionalKey(optionalRestJsonMember(Schema_String)),
    state: optionalKey(optionalRestJsonMember(VpcConnectionState)),
  }).annotate({ identifier: "VpcConnection" }),
);

export type VpcConnection = typeof VpcConnection.Type;

export const ChannelInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    channelArn: Schema_String,
    channelName: Schema_String,
    status: ChannelStatus,
    creationTime: Schema_String.annotate({ format: "date-time" }),
    destinationType: ChannelDestinationType,
    clusterOperationArn: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ChannelInfo" }),
);

export type ChannelInfo = typeof ChannelInfo.Type;

export const DescribeTopicPartitionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      partitions: optionalKey(
        optionalRestJsonMember(Schema_Array(TopicPartitionInfo)),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeTopicPartitionsResponseContent =
  typeof DescribeTopicPartitionsResponseContent.Type;

export const DescribeTopicReassignmentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      clusterArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(2048)),
        ),
      ),
      completedTopics: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      creationTime: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      errorInfo: optionalKey(optionalRestJsonMember(ErrorInfo)),
      lastUpdateTime: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      migratedPartitions: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      status: optionalKey(optionalRestJsonMember(TopicReassignmentStatus)),
      targetInstanceType: optionalKey(optionalRestJsonMember(Schema_String)),
      topicReassignmentOperationArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(2048)),
        ),
      ),
      topicsToExclude: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      topicsToInclude: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      totalPartitions: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      totalTopics: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
  );

export type DescribeTopicReassignmentResponseContent =
  typeof DescribeTopicReassignmentResponseContent.Type;

export const StartTopicReassignmentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      clusterArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(2048)),
        ),
      ),
      status: optionalKey(optionalRestJsonMember(TopicReassignmentStatus)),
      topicReassignmentOperationArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type StartTopicReassignmentResponseContent =
  typeof StartTopicReassignmentResponseContent.Type;

export const StopTopicReassignmentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      status: optionalKey(optionalRestJsonMember(TopicReassignmentStatus)),
      topicReassignmentOperationArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type StopTopicReassignmentResponseContent =
  typeof StopTopicReassignmentResponseContent.Type;

export const TopicReassignmentInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    completedTopics: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    creationTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    status: optionalKey(optionalRestJsonMember(TopicReassignmentStatus)),
    targetInstanceType: optionalKey(optionalRestJsonMember(Schema_String)),
    topicReassignmentOperationArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(2048)),
      ),
    ),
    totalTopics: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "TopicReassignmentInfo" }),
);

export type TopicReassignmentInfo = typeof TopicReassignmentInfo.Type;

export const GetCompatibleKafkaVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      compatibleKafkaVersions: optionalKey(
        optionalRestJsonMember(Schema_Array(CompatibleKafkaVersion)),
      ),
    }),
  );

export type GetCompatibleKafkaVersionsResponseContent =
  typeof GetCompatibleKafkaVersionsResponseContent.Type;

export const ListTopicsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    topics: optionalKey(optionalRestJsonMember(Schema_Array(TopicInfo))),
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListTopicsResponseContent = typeof ListTopicsResponseContent.Type;

export const UpdateBrokerTypeRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClusterArn: Schema_String,
    currentVersion: Schema_String,
    targetInstanceType: Schema_String,
    topicReassignment: optionalKey(optionalRestJsonMember(TopicReassignment)),
  }),
);

export type UpdateBrokerTypeRequest = typeof UpdateBrokerTypeRequest.Type;

export const UpdateChannelRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ChannelArn: Schema_String,
    ClusterArn: Schema_String,
    icebergDestinationUpdate: optionalKey(
      optionalRestJsonMember(IcebergDestinationUpdate),
    ),
    s3DestinationUpdate: optionalKey(
      optionalRestJsonMember(S3DestinationUpdate),
    ),
  }),
);

export type UpdateChannelRequest = typeof UpdateChannelRequest.Type;

export const UpdateStorageRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClusterArn: Schema_String,
    currentVersion: Schema_String,
    provisionedThroughput: optionalKey(
      optionalRestJsonMember(ProvisionedThroughput),
    ),
    storageMode: optionalKey(optionalRestJsonMember(StorageMode)),
    volumeSizeGB: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type UpdateStorageRequest = typeof UpdateStorageRequest.Type;

export const BrokerEBSVolumeInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    kafkaBrokerNodeId: Schema_String,
    provisionedThroughput: optionalKey(
      optionalRestJsonMember(ProvisionedThroughput),
    ),
    volumeSizeGB: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "BrokerEBSVolumeInfo" }),
);

export type BrokerEBSVolumeInfo = typeof BrokerEBSVolumeInfo.Type;

export const EBSStorageInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    provisionedThroughput: optionalKey(
      optionalRestJsonMember(ProvisionedThroughput),
    ),
    volumeSize: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(16384).annotate({
            expected: "a value less than or equal to 16384",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "EBSStorageInfo" }),
);

export type EBSStorageInfo = typeof EBSStorageInfo.Type;

export const ChannelLoggingInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cloudWatchLogs: optionalKey(optionalRestJsonMember(CloudWatchLogs)),
    firehose: optionalKey(optionalRestJsonMember(Firehose)),
    s3: optionalKey(optionalRestJsonMember(S3)),
  }).annotate({ identifier: "ChannelLoggingInfo" }),
);

export type ChannelLoggingInfo = typeof ChannelLoggingInfo.Type;

export const AuthorizerLogs = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cloudWatchLogs: optionalKey(optionalRestJsonMember(CloudWatchLogs)),
    firehose: optionalKey(optionalRestJsonMember(Firehose)),
    s3: optionalKey(optionalRestJsonMember(S3)),
  }).annotate({ identifier: "AuthorizerLogs" }),
);

export type AuthorizerLogs = typeof AuthorizerLogs.Type;

export const BrokerLogs = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cloudWatchLogs: optionalKey(optionalRestJsonMember(CloudWatchLogs)),
    firehose: optionalKey(optionalRestJsonMember(Firehose)),
    s3: optionalKey(optionalRestJsonMember(S3)),
  }).annotate({ identifier: "BrokerLogs" }),
);

export type BrokerLogs = typeof BrokerLogs.Type;

export const Rebalancing = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: optionalKey(optionalRestJsonMember(RebalancingStatus)),
  }).annotate({ identifier: "Rebalancing" }),
);

export type Rebalancing = typeof Rebalancing.Type;

export const KafkaClusterSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    amazonMskCluster: optionalKey(optionalRestJsonMember(AmazonMskCluster)),
    apacheKafkaCluster: optionalKey(optionalRestJsonMember(ApacheKafkaCluster)),
    kafkaClusterAlias: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "KafkaClusterSummary" }),
);

export type KafkaClusterSummary = typeof KafkaClusterSummary.Type;

export const AssessmentSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    byCategory: optionalKey(optionalRestJsonMember(__mapOf__integer)),
    bySeverity: optionalKey(optionalRestJsonMember(__mapOf__integer)),
    findingsCapped: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    hasBlockingFindings: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    totalFindings: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "AssessmentSummary" }),
);

export type AssessmentSummary = typeof AssessmentSummary.Type;

export const AssessmentFinding = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    category: FindingCategory,
    findingId: Schema_String,
    message: Schema_String,
    remediation: optionalKey(optionalRestJsonMember(FindingRemediation)),
    resource: optionalKey(optionalRestJsonMember(Schema_String)),
    severity: FindingSeverity,
  }).annotate({ identifier: "AssessmentFinding" }),
);

export type AssessmentFinding = typeof AssessmentFinding.Type;

export const KafkaVersion = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    version: optionalKey(optionalRestJsonMember(Schema_String)),
    status: optionalKey(optionalRestJsonMember(KafkaVersionStatus)),
  }).annotate({ identifier: "KafkaVersion" }),
);

export type KafkaVersion = typeof KafkaVersion.Type;

export const ServerlessConnectivityInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    networkType: optionalKey(optionalRestJsonMember(NetworkType)),
  }).annotate({ identifier: "ServerlessConnectivityInfo" }),
);

export type ServerlessConnectivityInfo = typeof ServerlessConnectivityInfo.Type;

export const S3Storage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bucketArn: Schema_String,
    compressionType: S3CompressionType,
    outputPrefix: optionalKey(optionalRestJsonMember(Schema_String)),
    outputKeyTemplate: optionalKey(optionalRestJsonMember(Schema_String)),
    storageClass: S3StorageClass,
    expectedBucketOwner: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "S3Storage" }),
);

export type S3Storage = typeof S3Storage.Type;

export const RecordConverter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    valueConverter: ValueConverter,
  }).annotate({ identifier: "RecordConverter" }),
);

export type RecordConverter = typeof RecordConverter.Type;

export const Sasl = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    scram: optionalKey(optionalRestJsonMember(Scram)),
    iam: optionalKey(optionalRestJsonMember(Iam)),
  }).annotate({ identifier: "Sasl" }),
);

export type Sasl = typeof Sasl.Type;

export const ServerlessSasl = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    iam: optionalKey(optionalRestJsonMember(Iam)),
  }).annotate({ identifier: "ServerlessSasl" }),
);

export type ServerlessSasl = typeof ServerlessSasl.Type;

export const EncryptionInTransit = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clientBroker: optionalKey(optionalRestJsonMember(ClientBroker)),
    inCluster: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "EncryptionInTransit" }),
);

export type EncryptionInTransit = typeof EncryptionInTransit.Type;

export const PrometheusInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    jmxExporter: optionalKey(optionalRestJsonMember(JmxExporterInfo)),
    nodeExporter: optionalKey(optionalRestJsonMember(NodeExporterInfo)),
  }).annotate({ identifier: "PrometheusInfo" }),
);

export type PrometheusInfo = typeof PrometheusInfo.Type;

export const KafkaClusterEncryptionInTransit = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      encryptionType: KafkaClusterEncryptionInTransitType,
      rootCaCertificate: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "KafkaClusterEncryptionInTransit" }),
);

export type KafkaClusterEncryptionInTransit =
  typeof KafkaClusterEncryptionInTransit.Type;

export const ConsumerGroupReplication = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    consumerGroupsToExclude: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
        ),
      ),
    ),
    consumerGroupsToReplicate: Schema_Array(
      Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
    ),
    detectAndCopyNewConsumerGroups: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    synchroniseConsumerGroupOffsets: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    consumerGroupOffsetSyncMode: optionalKey(
      optionalRestJsonMember(ConsumerGroupOffsetSyncMode),
    ),
  }).annotate({ identifier: "ConsumerGroupReplication" }),
);

export type ConsumerGroupReplication = typeof ConsumerGroupReplication.Type;

export const ReplicatorLogDelivery = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cloudWatchLogs: optionalKey(
      optionalRestJsonMember(ReplicatorCloudWatchLogs),
    ),
    firehose: optionalKey(optionalRestJsonMember(ReplicatorFirehose)),
    s3: optionalKey(optionalRestJsonMember(ReplicatorS3)),
  }).annotate({ identifier: "ReplicatorLogDelivery" }),
);

export type ReplicatorLogDelivery = typeof ReplicatorLogDelivery.Type;

export const BrokerTypeUpgradeInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    topicReassignmentMode: optionalKey(
      optionalRestJsonMember(TopicReassignmentMode),
    ),
    topicReassignmentOperationArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(2048)),
      ),
    ),
  }).annotate({ identifier: "BrokerTypeUpgradeInfo" }),
);

export type BrokerTypeUpgradeInfo = typeof BrokerTypeUpgradeInfo.Type;

export const ClusterOperationStep = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    stepInfo: optionalKey(optionalRestJsonMember(ClusterOperationStepInfo)),
    stepName: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ClusterOperationStep" }),
);

export type ClusterOperationStep = typeof ClusterOperationStep.Type;

export const BrokerNodeInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    attachedENIId: optionalKey(optionalRestJsonMember(Schema_String)),
    brokerId: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    brokerNodeType: optionalKey(optionalRestJsonMember(BrokerNodeType)),
    clientSubnet: optionalKey(optionalRestJsonMember(Schema_String)),
    clientVpcIpAddress: optionalKey(optionalRestJsonMember(Schema_String)),
    currentBrokerSoftwareInfo: optionalKey(
      optionalRestJsonMember(BrokerSoftwareInfo),
    ),
    endpoints: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
  }).annotate({ identifier: "BrokerNodeInfo" }),
);

export type BrokerNodeInfo = typeof BrokerNodeInfo.Type;

export const PartitionSpec = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    partitionStrategy: PartitionStrategy,
    sourceList: optionalKey(
      optionalRestJsonMember(Schema_Array(PartitionSource)),
    ),
  }).annotate({ identifier: "PartitionSpec" }),
);

export type PartitionSpec = typeof PartitionSpec.Type;

export const KafkaClusterSaslScramAuthentication =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      mechanism: KafkaClusterSaslScramMechanism,
      secretArn: Schema_String,
    }).annotate({ identifier: "KafkaClusterSaslScramAuthentication" }),
  );

export type KafkaClusterSaslScramAuthentication =
  typeof KafkaClusterSaslScramAuthentication.Type;

export const ReplicationStartingPosition = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      type: optionalKey(
        optionalRestJsonMember(ReplicationStartingPositionType),
      ),
    }).annotate({ identifier: "ReplicationStartingPosition" }),
);

export type ReplicationStartingPosition =
  typeof ReplicationStartingPosition.Type;

export const ReplicationTopicNameConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      type: optionalKey(
        optionalRestJsonMember(ReplicationTopicNameConfigurationType),
      ),
    }).annotate({ identifier: "ReplicationTopicNameConfiguration" }),
  );

export type ReplicationTopicNameConfiguration =
  typeof ReplicationTopicNameConfiguration.Type;

export const Prometheus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    jmxExporter: optionalKey(optionalRestJsonMember(JmxExporter)),
    nodeExporter: optionalKey(optionalRestJsonMember(NodeExporter)),
  }).annotate({ identifier: "Prometheus" }),
);

export type Prometheus = typeof Prometheus.Type;

export const UserIdentity = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: optionalKey(optionalRestJsonMember(UserIdentityType)),
    principalId: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "UserIdentity" }),
);

export type UserIdentity = typeof UserIdentity.Type;

export const KafkaClusterOAuthIamJwtBearer = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      audience: Schema_String,
      signingAlgorithm: JwtSigningAlgorithm,
      tokenRequestSecretArn: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "KafkaClusterOAuthIamJwtBearer" }),
);

export type KafkaClusterOAuthIamJwtBearer =
  typeof KafkaClusterOAuthIamJwtBearer.Type;

export const KafkaClusterOAuthClientCredentialsAssertion =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      audience: Schema_String,
      signingAlgorithm: JwtSigningAlgorithm,
      tokenRequestSecretArn: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "KafkaClusterOAuthClientCredentialsAssertion" }),
  );

export type KafkaClusterOAuthClientCredentialsAssertion =
  typeof KafkaClusterOAuthClientCredentialsAssertion.Type;

export const VpcConnectivitySasl = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    scram: optionalKey(optionalRestJsonMember(VpcConnectivityScram)),
    iam: optionalKey(optionalRestJsonMember(VpcConnectivityIam)),
  }).annotate({ identifier: "VpcConnectivitySasl" }),
);

export type VpcConnectivitySasl = typeof VpcConnectivitySasl.Type;

export const ListAssessmentsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      assessments: optionalKey(
        optionalRestJsonMember(Schema_Array(AssessmentInfo)),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListAssessmentsResponseContent =
  typeof ListAssessmentsResponseContent.Type;

export const ListClusterOperationsV2ResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      clusterOperationInfoList: optionalKey(
        optionalRestJsonMember(Schema_Array(ClusterOperationV2Summary)),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListClusterOperationsV2ResponseContent =
  typeof ListClusterOperationsV2ResponseContent.Type;

export const ListConfigurationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      configurations: optionalKey(
        optionalRestJsonMember(Schema_Array(Configuration)),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListConfigurationsResponseContent =
  typeof ListConfigurationsResponseContent.Type;

export const ListClientVpcConnectionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      clientVpcConnections: optionalKey(
        optionalRestJsonMember(Schema_Array(ClientVpcConnection)),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListClientVpcConnectionsResponseContent =
  typeof ListClientVpcConnectionsResponseContent.Type;

export const ListVpcConnectionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      vpcConnections: optionalKey(
        optionalRestJsonMember(Schema_Array(VpcConnection)),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListVpcConnectionsResponseContent =
  typeof ListVpcConnectionsResponseContent.Type;

export const ListChannelsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      channels: optionalKey(optionalRestJsonMember(Schema_Array(ChannelInfo))),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListChannelsResponseContent =
  typeof ListChannelsResponseContent.Type;

export const ListTopicReassignmentsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      reassignments: optionalKey(
        optionalRestJsonMember(Schema_Array(TopicReassignmentInfo)),
      ),
    }),
  );

export type ListTopicReassignmentsResponseContent =
  typeof ListTopicReassignmentsResponseContent.Type;

export const UpdateBrokerStorageRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClusterArn: Schema_String,
    currentVersion: Schema_String,
    targetBrokerEBSVolumeInfo: Schema_Array(BrokerEBSVolumeInfo),
  }),
);

export type UpdateBrokerStorageRequest = typeof UpdateBrokerStorageRequest.Type;

export const StorageInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ebsStorageInfo: optionalKey(optionalRestJsonMember(EBSStorageInfo)),
  }).annotate({ identifier: "StorageInfo" }),
);

export type StorageInfo = typeof StorageInfo.Type;

export const LoggingInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    authorizerLogs: optionalKey(optionalRestJsonMember(AuthorizerLogs)),
    brokerLogs: BrokerLogs,
  }).annotate({ identifier: "LoggingInfo" }),
);

export type LoggingInfo = typeof LoggingInfo.Type;

export const UpdateRebalancingRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClusterArn: Schema_String,
    currentVersion: Schema_String,
    rebalancing: Rebalancing,
  }),
);

export type UpdateRebalancingRequest = typeof UpdateRebalancingRequest.Type;

export const ReplicatorSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    creationTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    currentVersion: optionalKey(optionalRestJsonMember(Schema_String)),
    isReplicatorReference: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    kafkaClustersSummary: optionalKey(
      optionalRestJsonMember(Schema_Array(KafkaClusterSummary)),
    ),
    replicationInfoSummaryList: optionalKey(
      optionalRestJsonMember(Schema_Array(ReplicationInfoSummary)),
    ),
    replicatorArn: optionalKey(optionalRestJsonMember(Schema_String)),
    replicatorName: optionalKey(optionalRestJsonMember(Schema_String)),
    replicatorResourceArn: optionalKey(optionalRestJsonMember(Schema_String)),
    replicatorState: optionalKey(optionalRestJsonMember(ReplicatorState)),
  }).annotate({ identifier: "ReplicatorSummary" }),
);

export type ReplicatorSummary = typeof ReplicatorSummary.Type;

export const DescribeAssessmentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      assessmentArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(2048)),
        ),
      ),
      assessmentParameters: optionalKey(
        optionalRestJsonMember(AssessmentParameters),
      ),
      assessmentType: optionalKey(optionalRestJsonMember(AssessmentType)),
      clusterArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(2048)),
        ),
      ),
      completionTime: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      creationTime: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      status: optionalKey(optionalRestJsonMember(AssessmentStatus)),
      statusMessage: optionalKey(optionalRestJsonMember(Schema_String)),
      summary: optionalKey(optionalRestJsonMember(AssessmentSummary)),
      tags: optionalKey(optionalRestJsonMember(__mapOf__string)),
    }),
  );

export type DescribeAssessmentResponseContent =
  typeof DescribeAssessmentResponseContent.Type;

export const ListAssessmentFindingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      findings: optionalKey(
        optionalRestJsonMember(Schema_Array(AssessmentFinding)),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListAssessmentFindingsResponseContent =
  typeof ListAssessmentFindingsResponseContent.Type;

export const ListKafkaVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      kafkaVersions: optionalKey(
        optionalRestJsonMember(Schema_Array(KafkaVersion)),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListKafkaVersionsResponseContent =
  typeof ListKafkaVersionsResponseContent.Type;

export const S3DestinationConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    dataFreshnessInSeconds: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    deadLetterQueueS3: DeadLetterQueueS3,
    serviceExecutionRoleArn: Schema_String,
    storage: S3Storage,
  }).annotate({ identifier: "S3DestinationConfiguration" }),
);

export type S3DestinationConfiguration = typeof S3DestinationConfiguration.Type;

export const TopicConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    recordConverter: RecordConverter,
    recordSchema: optionalKey(optionalRestJsonMember(RecordSchema)),
    topicArn: Schema_String,
  }).annotate({ identifier: "TopicConfiguration" }),
);

export type TopicConfiguration = typeof TopicConfiguration.Type;

export const ClientAuthentication = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sasl: optionalKey(optionalRestJsonMember(Sasl)),
    tls: optionalKey(optionalRestJsonMember(Tls)),
    unauthenticated: optionalKey(optionalRestJsonMember(Unauthenticated)),
  }).annotate({ identifier: "ClientAuthentication" }),
);

export type ClientAuthentication = typeof ClientAuthentication.Type;

export const ServerlessClientAuthentication = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      sasl: optionalKey(optionalRestJsonMember(ServerlessSasl)),
    }).annotate({ identifier: "ServerlessClientAuthentication" }),
);

export type ServerlessClientAuthentication =
  typeof ServerlessClientAuthentication.Type;

export const EncryptionInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    encryptionAtRest: optionalKey(optionalRestJsonMember(EncryptionAtRest)),
    encryptionInTransit: optionalKey(
      optionalRestJsonMember(EncryptionInTransit),
    ),
  }).annotate({ identifier: "EncryptionInfo" }),
);

export type EncryptionInfo = typeof EncryptionInfo.Type;

export const OpenMonitoringInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    prometheus: PrometheusInfo,
  }).annotate({ identifier: "OpenMonitoringInfo" }),
);

export type OpenMonitoringInfo = typeof OpenMonitoringInfo.Type;

export const LogDelivery = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    replicatorLogDelivery: optionalKey(
      optionalRestJsonMember(ReplicatorLogDelivery),
    ),
  }).annotate({ identifier: "LogDelivery" }),
);

export type LogDelivery = typeof LogDelivery.Type;

export const NodeInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    addedToClusterTime: optionalKey(optionalRestJsonMember(Schema_String)),
    brokerNodeInfo: optionalKey(optionalRestJsonMember(BrokerNodeInfo)),
    controllerNodeInfo: optionalKey(optionalRestJsonMember(ControllerNodeInfo)),
    instanceType: optionalKey(optionalRestJsonMember(Schema_String)),
    nodeARN: optionalKey(optionalRestJsonMember(Schema_String)),
    nodeType: optionalKey(optionalRestJsonMember(NodeType)),
    zookeeperNodeInfo: optionalKey(optionalRestJsonMember(ZookeeperNodeInfo)),
  }).annotate({ identifier: "NodeInfo" }),
);

export type NodeInfo = typeof NodeInfo.Type;

export const DestinationTable = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    destinationDatabaseName: optionalKey(optionalRestJsonMember(Schema_String)),
    destinationTableName: optionalKey(optionalRestJsonMember(Schema_String)),
    partitionSpec: optionalKey(optionalRestJsonMember(PartitionSpec)),
  }).annotate({ identifier: "DestinationTable" }),
);

export type DestinationTable = typeof DestinationTable.Type;

export const TopicReplication = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    copyAccessControlListsForTopics: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    copyTopicConfigurations: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    detectAndCopyNewTopics: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    startingPosition: optionalKey(
      optionalRestJsonMember(ReplicationStartingPosition),
    ),
    topicNameConfiguration: optionalKey(
      optionalRestJsonMember(ReplicationTopicNameConfiguration),
    ),
    topicsToExclude: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(249)),
        ),
      ),
    ),
    topicsToReplicate: Schema_Array(
      Schema_String.check(isMinCodePoints(0), isMaxCodePoints(249)),
    ),
  }).annotate({ identifier: "TopicReplication" }),
);

export type TopicReplication = typeof TopicReplication.Type;

export const OpenMonitoring = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    prometheus: Prometheus,
  }).annotate({ identifier: "OpenMonitoring" }),
);

export type OpenMonitoring = typeof OpenMonitoring.Type;

export const VpcConnectionInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    vpcConnectionArn: optionalKey(optionalRestJsonMember(Schema_String)),
    owner: optionalKey(optionalRestJsonMember(Schema_String)),
    userIdentity: optionalKey(optionalRestJsonMember(UserIdentity)),
    creationTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "VpcConnectionInfo" }),
);

export type VpcConnectionInfo = typeof VpcConnectionInfo.Type;

export const VpcConnectionInfoServerless = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      creationTime: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      owner: optionalKey(optionalRestJsonMember(Schema_String)),
      userIdentity: optionalKey(optionalRestJsonMember(UserIdentity)),
      vpcConnectionArn: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "VpcConnectionInfoServerless" }),
);

export type VpcConnectionInfoServerless =
  typeof VpcConnectionInfoServerless.Type;

export const KafkaClusterSaslOAuthBearerAuthentication =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      tokenEndpointUrl: Schema_String,
      clientCredentials: optionalKey(
        optionalRestJsonMember(KafkaClusterOAuthClientCredentials),
      ),
      iamJwtBearer: optionalKey(
        optionalRestJsonMember(KafkaClusterOAuthIamJwtBearer),
      ),
      clientCredentialsAssertion: optionalKey(
        optionalRestJsonMember(KafkaClusterOAuthClientCredentialsAssertion),
      ),
      tokenEndpointAuthenticationMethod: TokenEndpointAuthenticationMethod,
      scope: optionalKey(optionalRestJsonMember(Schema_String)),
      tokenEndpointTlsCertificateArn: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }).annotate({ identifier: "KafkaClusterSaslOAuthBearerAuthentication" }),
  );

export type KafkaClusterSaslOAuthBearerAuthentication =
  typeof KafkaClusterSaslOAuthBearerAuthentication.Type;

export const VpcConnectivityClientAuthentication =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      sasl: optionalKey(optionalRestJsonMember(VpcConnectivitySasl)),
      tls: optionalKey(optionalRestJsonMember(VpcConnectivityTls)),
    }).annotate({ identifier: "VpcConnectivityClientAuthentication" }),
  );

export type VpcConnectivityClientAuthentication =
  typeof VpcConnectivityClientAuthentication.Type;

export const ListReplicatorsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      replicators: optionalKey(
        optionalRestJsonMember(Schema_Array(ReplicatorSummary)),
      ),
    }),
);

export type ListReplicatorsResponseContent =
  typeof ListReplicatorsResponseContent.Type;

export const ServerlessRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    vpcConfigs: Schema_Array(VpcConfig),
    clientAuthentication: optionalKey(
      optionalRestJsonMember(ServerlessClientAuthentication),
    ),
  }).annotate({ identifier: "ServerlessRequest" }),
);

export type ServerlessRequest = typeof ServerlessRequest.Type;

export const Serverless = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    vpcConfigs: Schema_Array(VpcConfig),
    clientAuthentication: optionalKey(
      optionalRestJsonMember(ServerlessClientAuthentication),
    ),
    connectivityInfo: optionalKey(
      optionalRestJsonMember(ServerlessConnectivityInfo),
    ),
  }).annotate({ identifier: "Serverless" }),
);

export type Serverless = typeof Serverless.Type;

export const UpdateSecurityRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clientAuthentication: optionalKey(
      optionalRestJsonMember(ClientAuthentication),
    ),
    ClusterArn: Schema_String,
    currentVersion: Schema_String,
    encryptionInfo: optionalKey(optionalRestJsonMember(EncryptionInfo)),
  }),
);

export type UpdateSecurityRequest = typeof UpdateSecurityRequest.Type;

export const UpdateMonitoringRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClusterArn: Schema_String,
    currentVersion: Schema_String,
    enhancedMonitoring: optionalKey(optionalRestJsonMember(EnhancedMonitoring)),
    openMonitoring: optionalKey(optionalRestJsonMember(OpenMonitoringInfo)),
    loggingInfo: optionalKey(optionalRestJsonMember(LoggingInfo)),
  }),
);

export type UpdateMonitoringRequest = typeof UpdateMonitoringRequest.Type;

export const UpdateReplicationInfoRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      consumerGroupReplication: optionalKey(
        optionalRestJsonMember(ConsumerGroupReplicationUpdate),
      ),
      currentVersion: Schema_String,
      ReplicatorArn: Schema_String,
      sourceKafkaClusterArn: optionalKey(optionalRestJsonMember(Schema_String)),
      sourceKafkaClusterId: optionalKey(optionalRestJsonMember(Schema_String)),
      targetKafkaClusterArn: optionalKey(optionalRestJsonMember(Schema_String)),
      targetKafkaClusterId: optionalKey(optionalRestJsonMember(Schema_String)),
      topicReplication: optionalKey(
        optionalRestJsonMember(TopicReplicationUpdate),
      ),
      logDelivery: optionalKey(optionalRestJsonMember(LogDelivery)),
    }),
);

export type UpdateReplicationInfoRequest =
  typeof UpdateReplicationInfoRequest.Type;

export const ListNodesResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    nodeInfoList: optionalKey(optionalRestJsonMember(Schema_Array(NodeInfo))),
  }),
);

export type ListNodesResponseContent = typeof ListNodesResponseContent.Type;

export const IcebergDestinationConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      appendOnly: Schema_Boolean,
      catalog: optionalKey(optionalRestJsonMember(Catalog)),
      dataFreshnessInSeconds: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      deadLetterQueueS3: DeadLetterQueueS3,
      destinationTableList: Schema_Array(DestinationTable),
      schemaEvolution: SchemaEvolution,
      serviceExecutionRoleArn: Schema_String,
      tableCreation: TableCreation,
      compressionType: optionalKey(
        optionalRestJsonMember(IcebergCompressionType),
      ),
    }).annotate({ identifier: "IcebergDestinationConfiguration" }),
);

export type IcebergDestinationConfiguration =
  typeof IcebergDestinationConfiguration.Type;

export const ReplicationInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    consumerGroupReplication: ConsumerGroupReplication,
    sourceKafkaClusterArn: optionalKey(optionalRestJsonMember(Schema_String)),
    sourceKafkaClusterId: optionalKey(optionalRestJsonMember(Schema_String)),
    targetCompressionType: TargetCompressionType,
    targetKafkaClusterArn: optionalKey(optionalRestJsonMember(Schema_String)),
    targetKafkaClusterId: optionalKey(optionalRestJsonMember(Schema_String)),
    topicReplication: TopicReplication,
  }).annotate({ identifier: "ReplicationInfo" }),
);

export type ReplicationInfo = typeof ReplicationInfo.Type;

export const ReplicationInfoDescription = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    consumerGroupReplication: optionalKey(
      optionalRestJsonMember(ConsumerGroupReplication),
    ),
    sourceKafkaClusterAlias: optionalKey(optionalRestJsonMember(Schema_String)),
    targetCompressionType: optionalKey(
      optionalRestJsonMember(TargetCompressionType),
    ),
    targetKafkaClusterAlias: optionalKey(optionalRestJsonMember(Schema_String)),
    topicReplication: optionalKey(optionalRestJsonMember(TopicReplication)),
  }).annotate({ identifier: "ReplicationInfoDescription" }),
);

export type ReplicationInfoDescription = typeof ReplicationInfoDescription.Type;

export const ClusterOperationV2Serverless = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      sourceClusterInfo: optionalKey(
        optionalRestJsonMember(ServerlessConnectivityInfo),
      ),
      targetClusterInfo: optionalKey(
        optionalRestJsonMember(ServerlessConnectivityInfo),
      ),
      vpcConnectionInfo: optionalKey(
        optionalRestJsonMember(VpcConnectionInfoServerless),
      ),
    }).annotate({ identifier: "ClusterOperationV2Serverless" }),
);

export type ClusterOperationV2Serverless =
  typeof ClusterOperationV2Serverless.Type;

export const KafkaClusterClientAuthentication =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      saslScram: optionalKey(
        optionalRestJsonMember(KafkaClusterSaslScramAuthentication),
      ),
      mTLS: optionalKey(optionalRestJsonMember(KafkaClusterMTLSAuthentication)),
      saslOAuthBearer: optionalKey(
        optionalRestJsonMember(KafkaClusterSaslOAuthBearerAuthentication),
      ),
    }).annotate({ identifier: "KafkaClusterClientAuthentication" }),
  );

export type KafkaClusterClientAuthentication =
  typeof KafkaClusterClientAuthentication.Type;

export const VpcConnectivity = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clientAuthentication: optionalKey(
      optionalRestJsonMember(VpcConnectivityClientAuthentication),
    ),
  }).annotate({ identifier: "VpcConnectivity" }),
);

export type VpcConnectivity = typeof VpcConnectivity.Type;

export const CreateChannelRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    channelName: Schema_String,
    ClusterArn: Schema_String,
    encryptionConfiguration: optionalKey(
      optionalRestJsonMember(EncryptionConfiguration),
    ),
    icebergDestinationConfiguration: optionalKey(
      optionalRestJsonMember(IcebergDestinationConfiguration),
    ),
    s3DestinationConfiguration: optionalKey(
      optionalRestJsonMember(S3DestinationConfiguration),
    ),
    tags: optionalKey(optionalRestJsonMember(__mapOf__string)),
    topicConfigurationList: Schema_Array(TopicConfiguration),
    loggingInfo: optionalKey(optionalRestJsonMember(ChannelLoggingInfo)),
  }),
);

export type CreateChannelRequest = typeof CreateChannelRequest.Type;

export const DescribeChannelResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      channelArn: Schema_String,
      channelName: Schema_String,
      encryptionConfiguration: optionalKey(
        optionalRestJsonMember(EncryptionConfiguration),
      ),
      icebergDestinationConfiguration: optionalKey(
        optionalRestJsonMember(IcebergDestinationConfiguration),
      ),
      s3DestinationConfiguration: optionalKey(
        optionalRestJsonMember(S3DestinationConfiguration),
      ),
      status: ChannelStatus,
      destinationType: ChannelDestinationType,
      creationTime: Schema_String.annotate({ format: "date-time" }),
      topicConfigurationList: Schema_Array(TopicConfiguration),
      loggingInfo: optionalKey(optionalRestJsonMember(ChannelLoggingInfo)),
      stateInfo: optionalKey(optionalRestJsonMember(ChannelStateInfo)),
      clusterOperationArn: optionalKey(optionalRestJsonMember(Schema_String)),
      tags: optionalKey(optionalRestJsonMember(__mapOf__string)),
    }),
);

export type DescribeChannelResponseContent =
  typeof DescribeChannelResponseContent.Type;

export const KafkaCluster = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    amazonMskCluster: optionalKey(optionalRestJsonMember(AmazonMskCluster)),
    apacheKafkaCluster: optionalKey(optionalRestJsonMember(ApacheKafkaCluster)),
    vpcConfig: optionalKey(optionalRestJsonMember(KafkaClusterClientVpcConfig)),
    clientAuthentication: optionalKey(
      optionalRestJsonMember(KafkaClusterClientAuthentication),
    ),
    encryptionInTransit: optionalKey(
      optionalRestJsonMember(KafkaClusterEncryptionInTransit),
    ),
  }).annotate({ identifier: "KafkaCluster" }),
);

export type KafkaCluster = typeof KafkaCluster.Type;

export const KafkaClusterDescription = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    amazonMskCluster: optionalKey(optionalRestJsonMember(AmazonMskCluster)),
    apacheKafkaCluster: optionalKey(optionalRestJsonMember(ApacheKafkaCluster)),
    kafkaClusterAlias: optionalKey(optionalRestJsonMember(Schema_String)),
    vpcConfig: optionalKey(optionalRestJsonMember(KafkaClusterClientVpcConfig)),
    clientAuthentication: optionalKey(
      optionalRestJsonMember(KafkaClusterClientAuthentication),
    ),
    encryptionInTransit: optionalKey(
      optionalRestJsonMember(KafkaClusterEncryptionInTransit),
    ),
  }).annotate({ identifier: "KafkaClusterDescription" }),
);

export type KafkaClusterDescription = typeof KafkaClusterDescription.Type;

export const ConnectivityInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    publicAccess: optionalKey(optionalRestJsonMember(PublicAccess)),
    vpcConnectivity: optionalKey(optionalRestJsonMember(VpcConnectivity)),
    networkType: optionalKey(optionalRestJsonMember(NetworkType)),
  }).annotate({ identifier: "ConnectivityInfo" }),
);

export type ConnectivityInfo = typeof ConnectivityInfo.Type;

export const CreateReplicatorRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    ),
    kafkaClusters: Schema_Array(KafkaCluster),
    replicationInfoList: Schema_Array(ReplicationInfo),
    replicatorName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern,
    ),
    serviceExecutionRoleArn: Schema_String,
    tags: optionalKey(optionalRestJsonMember(__mapOf__string)),
    logDelivery: optionalKey(optionalRestJsonMember(LogDelivery)),
  }),
);

export type CreateReplicatorRequest = typeof CreateReplicatorRequest.Type;

export const DescribeReplicatorResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      creationTime: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      currentVersion: optionalKey(optionalRestJsonMember(Schema_String)),
      isReplicatorReference: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      kafkaClusters: optionalKey(
        optionalRestJsonMember(Schema_Array(KafkaClusterDescription)),
      ),
      replicationInfoList: optionalKey(
        optionalRestJsonMember(Schema_Array(ReplicationInfoDescription)),
      ),
      replicatorArn: optionalKey(optionalRestJsonMember(Schema_String)),
      replicatorDescription: optionalKey(optionalRestJsonMember(Schema_String)),
      replicatorName: optionalKey(optionalRestJsonMember(Schema_String)),
      replicatorResourceArn: optionalKey(optionalRestJsonMember(Schema_String)),
      replicatorState: optionalKey(optionalRestJsonMember(ReplicatorState)),
      serviceExecutionRoleArn: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      stateInfo: optionalKey(optionalRestJsonMember(ReplicationStateInfo)),
      tags: optionalKey(optionalRestJsonMember(__mapOf__string)),
      logDelivery: optionalKey(optionalRestJsonMember(LogDelivery)),
    }),
  );

export type DescribeReplicatorResponseContent =
  typeof DescribeReplicatorResponseContent.Type;

export const UpdateConnectivityRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClusterArn: Schema_String,
    connectivityInfo: optionalKey(optionalRestJsonMember(ConnectivityInfo)),
    currentVersion: Schema_String,
    zookeeperAccess: optionalKey(optionalRestJsonMember(ZookeeperAccess)),
  }),
);

export type UpdateConnectivityRequest = typeof UpdateConnectivityRequest.Type;

export const BrokerNodeGroupInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    brokerAZDistribution: optionalKey(
      optionalRestJsonMember(BrokerAZDistribution),
    ),
    clientSubnets: Schema_Array(Schema_String),
    instanceType: Schema_String.check(isMinCodePoints(5), isMaxCodePoints(64)),
    securityGroups: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    storageInfo: optionalKey(optionalRestJsonMember(StorageInfo)),
    connectivityInfo: optionalKey(optionalRestJsonMember(ConnectivityInfo)),
    zoneIds: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
  }).annotate({ identifier: "BrokerNodeGroupInfo" }),
);

export type BrokerNodeGroupInfo = typeof BrokerNodeGroupInfo.Type;

export const MutableClusterInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    brokerEBSVolumeInfo: optionalKey(
      optionalRestJsonMember(Schema_Array(BrokerEBSVolumeInfo)),
    ),
    configurationInfo: optionalKey(optionalRestJsonMember(ConfigurationInfo)),
    numberOfBrokerNodes: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    enhancedMonitoring: optionalKey(optionalRestJsonMember(EnhancedMonitoring)),
    openMonitoring: optionalKey(optionalRestJsonMember(OpenMonitoring)),
    zookeeperAccess: optionalKey(optionalRestJsonMember(ZookeeperAccess)),
    kafkaVersion: optionalKey(optionalRestJsonMember(Schema_String)),
    loggingInfo: optionalKey(optionalRestJsonMember(LoggingInfo)),
    instanceType: optionalKey(optionalRestJsonMember(Schema_String)),
    clientAuthentication: optionalKey(
      optionalRestJsonMember(ClientAuthentication),
    ),
    encryptionInfo: optionalKey(optionalRestJsonMember(EncryptionInfo)),
    connectivityInfo: optionalKey(optionalRestJsonMember(ConnectivityInfo)),
    storageMode: optionalKey(optionalRestJsonMember(StorageMode)),
    brokerCountUpdateInfo: optionalKey(
      optionalRestJsonMember(BrokerCountUpdateInfo),
    ),
    rebalancing: optionalKey(optionalRestJsonMember(Rebalancing)),
  }).annotate({ identifier: "MutableClusterInfo" }),
);

export type MutableClusterInfo = typeof MutableClusterInfo.Type;

export const CreateClusterRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    brokerNodeGroupInfo: BrokerNodeGroupInfo,
    rebalancing: optionalKey(optionalRestJsonMember(Rebalancing)),
    clientAuthentication: optionalKey(
      optionalRestJsonMember(ClientAuthentication),
    ),
    clusterName: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    configurationInfo: optionalKey(optionalRestJsonMember(ConfigurationInfo)),
    encryptionInfo: optionalKey(optionalRestJsonMember(EncryptionInfo)),
    enhancedMonitoring: optionalKey(optionalRestJsonMember(EnhancedMonitoring)),
    openMonitoring: optionalKey(optionalRestJsonMember(OpenMonitoringInfo)),
    kafkaVersion: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    loggingInfo: optionalKey(optionalRestJsonMember(LoggingInfo)),
    numberOfBrokerNodes: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(15).annotate({
        expected: "a value less than or equal to 15",
      }),
    ),
    tags: optionalKey(optionalRestJsonMember(__mapOf__string)),
    storageMode: optionalKey(optionalRestJsonMember(StorageMode)),
  }),
);

export type CreateClusterRequest = typeof CreateClusterRequest.Type;

export const ProvisionedRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    brokerNodeGroupInfo: BrokerNodeGroupInfo,
    rebalancing: optionalKey(optionalRestJsonMember(Rebalancing)),
    clientAuthentication: optionalKey(
      optionalRestJsonMember(ClientAuthentication),
    ),
    configurationInfo: optionalKey(optionalRestJsonMember(ConfigurationInfo)),
    encryptionInfo: optionalKey(optionalRestJsonMember(EncryptionInfo)),
    enhancedMonitoring: optionalKey(optionalRestJsonMember(EnhancedMonitoring)),
    openMonitoring: optionalKey(optionalRestJsonMember(OpenMonitoringInfo)),
    kafkaVersion: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    loggingInfo: optionalKey(optionalRestJsonMember(LoggingInfo)),
    numberOfBrokerNodes: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(15).annotate({
        expected: "a value less than or equal to 15",
      }),
    ),
    storageMode: optionalKey(optionalRestJsonMember(StorageMode)),
  }).annotate({ identifier: "ProvisionedRequest" }),
);

export type ProvisionedRequest = typeof ProvisionedRequest.Type;

export const ClusterInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    activeOperationArn: optionalKey(optionalRestJsonMember(Schema_String)),
    brokerNodeGroupInfo: optionalKey(
      optionalRestJsonMember(BrokerNodeGroupInfo),
    ),
    rebalancing: optionalKey(optionalRestJsonMember(Rebalancing)),
    clientAuthentication: optionalKey(
      optionalRestJsonMember(ClientAuthentication),
    ),
    clusterArn: optionalKey(optionalRestJsonMember(Schema_String)),
    clusterName: optionalKey(optionalRestJsonMember(Schema_String)),
    creationTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    currentBrokerSoftwareInfo: optionalKey(
      optionalRestJsonMember(BrokerSoftwareInfo),
    ),
    currentVersion: optionalKey(optionalRestJsonMember(Schema_String)),
    encryptionInfo: optionalKey(optionalRestJsonMember(EncryptionInfo)),
    enhancedMonitoring: optionalKey(optionalRestJsonMember(EnhancedMonitoring)),
    openMonitoring: optionalKey(optionalRestJsonMember(OpenMonitoring)),
    loggingInfo: optionalKey(optionalRestJsonMember(LoggingInfo)),
    numberOfBrokerNodes: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    state: optionalKey(optionalRestJsonMember(ClusterState)),
    stateInfo: optionalKey(optionalRestJsonMember(StateInfo)),
    tags: optionalKey(optionalRestJsonMember(__mapOf__string)),
    zookeeperConnectString: optionalKey(optionalRestJsonMember(Schema_String)),
    zookeeperConnectStringTls: optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    storageMode: optionalKey(optionalRestJsonMember(StorageMode)),
    customerActionStatus: optionalKey(
      optionalRestJsonMember(CustomerActionStatus),
    ),
  }).annotate({ identifier: "ClusterInfo" }),
);

export type ClusterInfo = typeof ClusterInfo.Type;

export const Provisioned = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    brokerNodeGroupInfo: BrokerNodeGroupInfo,
    rebalancing: optionalKey(optionalRestJsonMember(Rebalancing)),
    currentBrokerSoftwareInfo: optionalKey(
      optionalRestJsonMember(BrokerSoftwareInfo),
    ),
    clientAuthentication: optionalKey(
      optionalRestJsonMember(ClientAuthentication),
    ),
    encryptionInfo: optionalKey(optionalRestJsonMember(EncryptionInfo)),
    enhancedMonitoring: optionalKey(optionalRestJsonMember(EnhancedMonitoring)),
    openMonitoring: optionalKey(optionalRestJsonMember(OpenMonitoringInfo)),
    loggingInfo: optionalKey(optionalRestJsonMember(LoggingInfo)),
    numberOfBrokerNodes: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(15).annotate({
        expected: "a value less than or equal to 15",
      }),
    ),
    zookeeperConnectString: optionalKey(optionalRestJsonMember(Schema_String)),
    zookeeperConnectStringTls: optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    storageMode: optionalKey(optionalRestJsonMember(StorageMode)),
    customerActionStatus: optionalKey(
      optionalRestJsonMember(CustomerActionStatus),
    ),
  }).annotate({ identifier: "Provisioned" }),
);

export type Provisioned = typeof Provisioned.Type;

export const ClusterOperationInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    brokerTypeUpgradeInfo: optionalKey(
      optionalRestJsonMember(BrokerTypeUpgradeInfo),
    ),
    clientRequestId: optionalKey(optionalRestJsonMember(Schema_String)),
    clusterArn: optionalKey(optionalRestJsonMember(Schema_String)),
    creationTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    endTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    errorInfo: optionalKey(optionalRestJsonMember(ErrorInfo)),
    operationArn: optionalKey(optionalRestJsonMember(Schema_String)),
    operationState: optionalKey(optionalRestJsonMember(Schema_String)),
    operationSteps: optionalKey(
      optionalRestJsonMember(Schema_Array(ClusterOperationStep)),
    ),
    operationType: optionalKey(optionalRestJsonMember(Schema_String)),
    sourceClusterInfo: optionalKey(optionalRestJsonMember(MutableClusterInfo)),
    targetClusterInfo: optionalKey(optionalRestJsonMember(MutableClusterInfo)),
    vpcConnectionInfo: optionalKey(optionalRestJsonMember(VpcConnectionInfo)),
  }).annotate({ identifier: "ClusterOperationInfo" }),
);

export type ClusterOperationInfo = typeof ClusterOperationInfo.Type;

export const ClusterOperationV2Provisioned = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      brokerTypeUpgradeInfo: optionalKey(
        optionalRestJsonMember(BrokerTypeUpgradeInfo),
      ),
      operationSteps: optionalKey(
        optionalRestJsonMember(Schema_Array(ClusterOperationStep)),
      ),
      sourceClusterInfo: optionalKey(
        optionalRestJsonMember(MutableClusterInfo),
      ),
      targetClusterInfo: optionalKey(
        optionalRestJsonMember(MutableClusterInfo),
      ),
      vpcConnectionInfo: optionalKey(optionalRestJsonMember(VpcConnectionInfo)),
    }).annotate({ identifier: "ClusterOperationV2Provisioned" }),
);

export type ClusterOperationV2Provisioned =
  typeof ClusterOperationV2Provisioned.Type;

export const CreateClusterV2Request = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clusterName: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    tags: optionalKey(optionalRestJsonMember(__mapOf__string)),
    provisioned: optionalKey(optionalRestJsonMember(ProvisionedRequest)),
    serverless: optionalKey(optionalRestJsonMember(ServerlessRequest)),
  }),
);

export type CreateClusterV2Request = typeof CreateClusterV2Request.Type;

export const DescribeClusterResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      clusterInfo: optionalKey(optionalRestJsonMember(ClusterInfo)),
    }),
);

export type DescribeClusterResponseContent =
  typeof DescribeClusterResponseContent.Type;

export const ListClustersResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      clusterInfoList: optionalKey(
        optionalRestJsonMember(Schema_Array(ClusterInfo)),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListClustersResponseContent =
  typeof ListClustersResponseContent.Type;

export const Cluster = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    activeOperationArn: optionalKey(optionalRestJsonMember(Schema_String)),
    clusterType: optionalKey(optionalRestJsonMember(ClusterType)),
    clusterArn: optionalKey(optionalRestJsonMember(Schema_String)),
    clusterName: optionalKey(optionalRestJsonMember(Schema_String)),
    creationTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    currentVersion: optionalKey(optionalRestJsonMember(Schema_String)),
    state: optionalKey(optionalRestJsonMember(ClusterState)),
    stateInfo: optionalKey(optionalRestJsonMember(StateInfo)),
    tags: optionalKey(optionalRestJsonMember(__mapOf__string)),
    provisioned: optionalKey(optionalRestJsonMember(Provisioned)),
    serverless: optionalKey(optionalRestJsonMember(Serverless)),
  }).annotate({ identifier: "Cluster" }),
);

export type Cluster = typeof Cluster.Type;

export const DescribeClusterOperationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      clusterOperationInfo: optionalKey(
        optionalRestJsonMember(ClusterOperationInfo),
      ),
    }),
  );

export type DescribeClusterOperationResponseContent =
  typeof DescribeClusterOperationResponseContent.Type;

export const ListClusterOperationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      clusterOperationInfoList: optionalKey(
        optionalRestJsonMember(Schema_Array(ClusterOperationInfo)),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListClusterOperationsResponseContent =
  typeof ListClusterOperationsResponseContent.Type;

export const ClusterOperationV2 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clusterArn: optionalKey(optionalRestJsonMember(Schema_String)),
    clusterType: optionalKey(optionalRestJsonMember(ClusterType)),
    startTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    endTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    errorInfo: optionalKey(optionalRestJsonMember(ErrorInfo)),
    operationArn: optionalKey(optionalRestJsonMember(Schema_String)),
    operationState: optionalKey(optionalRestJsonMember(Schema_String)),
    operationType: optionalKey(optionalRestJsonMember(Schema_String)),
    provisioned: optionalKey(
      optionalRestJsonMember(ClusterOperationV2Provisioned),
    ),
    serverless: optionalKey(
      optionalRestJsonMember(ClusterOperationV2Serverless),
    ),
  }).annotate({ identifier: "ClusterOperationV2" }),
);

export type ClusterOperationV2 = typeof ClusterOperationV2.Type;

export const DescribeClusterV2ResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      clusterInfo: optionalKey(optionalRestJsonMember(Cluster)),
    }),
  );

export type DescribeClusterV2ResponseContent =
  typeof DescribeClusterV2ResponseContent.Type;

export const ListClustersV2ResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      clusterInfoList: optionalKey(
        optionalRestJsonMember(Schema_Array(Cluster)),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListClustersV2ResponseContent =
  typeof ListClustersV2ResponseContent.Type;

export const DescribeClusterOperationV2ResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      clusterOperationInfo: optionalKey(
        optionalRestJsonMember(ClusterOperationV2),
      ),
    }),
  );

export type DescribeClusterOperationV2ResponseContent =
  typeof DescribeClusterOperationV2ResponseContent.Type;
