import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { Empty } from "effect/http-api/HttpApiSchema";
import { encodeKeys } from "effect/Schema";
import { pick } from "effect/Struct";
import {
  BadRequestException,
  BatchAssociateScramSecretRequest,
  BatchAssociateScramSecretResponseContent,
  BatchDisassociateScramSecretRequest,
  BatchDisassociateScramSecretResponseContent,
  ClusterConnectivityException,
  ConflictException,
  ControllerMovedException,
  CreateAssessmentRequest,
  CreateAssessmentResponseContent,
  CreateChannelRequest,
  CreateChannelResponseContent,
  CreateClusterRequest,
  CreateClusterResponseContent,
  CreateClusterV2Request,
  CreateClusterV2ResponseContent,
  CreateConfigurationRequest,
  CreateConfigurationResponseContent,
  CreateReplicatorRequest,
  CreateReplicatorResponseContent,
  CreateTopicRequest,
  CreateTopicResponseContent,
  CreateVpcConnectionRequest,
  CreateVpcConnectionResponseContent,
  DeleteAssessmentRequest,
  DeleteAssessmentResponseContent,
  DeleteChannelRequest,
  DeleteChannelResponseContent,
  DeleteClusterPolicyRequest,
  DeleteClusterRequest,
  DeleteClusterResponseContent,
  DeleteConfigurationRequest,
  DeleteConfigurationResponseContent,
  DeleteReplicatorRequest,
  DeleteReplicatorResponseContent,
  DeleteTopicRequest,
  DeleteTopicResponseContent,
  DeleteVpcConnectionRequest,
  DeleteVpcConnectionResponseContent,
  DescribeAssessmentRequest,
  DescribeAssessmentResponseContent,
  DescribeChannelRequest,
  DescribeChannelResponseContent,
  DescribeClusterOperationRequest,
  DescribeClusterOperationResponseContent,
  DescribeClusterOperationV2Request,
  DescribeClusterOperationV2ResponseContent,
  DescribeClusterRequest,
  DescribeClusterResponseContent,
  DescribeClusterV2Request,
  DescribeClusterV2ResponseContent,
  DescribeConfigurationRequest,
  DescribeConfigurationResponseContent,
  DescribeConfigurationRevisionRequest,
  DescribeConfigurationRevisionResponseContent,
  DescribeReplicatorRequest,
  DescribeReplicatorResponseContent,
  DescribeTopicPartitionsRequest,
  DescribeTopicPartitionsResponseContent,
  DescribeTopicReassignmentRequest,
  DescribeTopicReassignmentResponseContent,
  DescribeTopicRequest,
  DescribeTopicResponseContent,
  DescribeVpcConnectionRequest,
  DescribeVpcConnectionResponseContent,
  ForbiddenException,
  GetBootstrapBrokersRequest,
  GetBootstrapBrokersResponseContent,
  GetClusterPolicyRequest,
  GetClusterPolicyResponseContent,
  GetCompatibleKafkaVersionsRequest,
  GetCompatibleKafkaVersionsResponseContent,
  GroupSubscribedToTopicException,
  InternalServerErrorException,
  KafkaRequestException,
  KafkaTimeoutException,
  ListAssessmentFindingsRequest,
  ListAssessmentFindingsResponseContent,
  ListAssessmentsRequest,
  ListAssessmentsResponseContent,
  ListChannelsRequest,
  ListChannelsResponseContent,
  ListClientVpcConnectionsRequest,
  ListClientVpcConnectionsResponseContent,
  ListClusterOperationsRequest,
  ListClusterOperationsResponseContent,
  ListClusterOperationsV2Request,
  ListClusterOperationsV2ResponseContent,
  ListClustersRequest,
  ListClustersResponseContent,
  ListClustersV2Request,
  ListClustersV2ResponseContent,
  ListConfigurationRevisionsRequest,
  ListConfigurationRevisionsResponseContent,
  ListConfigurationsRequest,
  ListConfigurationsResponseContent,
  ListKafkaVersionsRequest,
  ListKafkaVersionsResponseContent,
  ListNodesRequest,
  ListNodesResponseContent,
  ListReplicatorsRequest,
  ListReplicatorsResponseContent,
  ListScramSecretsRequest,
  ListScramSecretsResponseContent,
  ListTagsForResourceRequest,
  ListTagsForResourceResponseContent,
  ListTopicReassignmentsRequest,
  ListTopicReassignmentsResponseContent,
  ListTopicsRequest,
  ListTopicsResponseContent,
  ListVpcConnectionsRequest,
  ListVpcConnectionsResponseContent,
  NotControllerException,
  NotFoundException,
  PutClusterPolicyRequest,
  PutClusterPolicyResponseContent,
  ReassignmentInProgressException,
  RebootBrokerRequest,
  RebootBrokerResponseContent,
  RejectClientVpcConnectionRequest,
  ServiceUnavailableException,
  StartTopicReassignmentRequest,
  StartTopicReassignmentResponseContent,
  StopTopicReassignmentRequest,
  StopTopicReassignmentResponseContent,
  TagResourceRequest,
  TooManyRequestsException,
  TopicExistsException,
  UnauthorizedException,
  UnknownTopicOrPartitionException,
  UntagResourceRequest,
  UpdateBrokerCountRequest,
  UpdateBrokerCountResponseContent,
  UpdateBrokerStorageRequest,
  UpdateBrokerStorageResponseContent,
  UpdateBrokerTypeRequest,
  UpdateBrokerTypeResponseContent,
  UpdateChannelRequest,
  UpdateChannelResponseContent,
  UpdateClusterConfigurationRequest,
  UpdateClusterConfigurationResponseContent,
  UpdateClusterKafkaVersionRequest,
  UpdateClusterKafkaVersionResponseContent,
  UpdateConfigurationRequest,
  UpdateConfigurationResponseContent,
  UpdateConnectivityRequest,
  UpdateConnectivityResponseContent,
  UpdateMonitoringRequest,
  UpdateMonitoringResponseContent,
  UpdateRebalancingRequest,
  UpdateRebalancingResponseContent,
  UpdateReplicationInfoRequest,
  UpdateReplicationInfoResponseContent,
  UpdateSecurityRequest,
  UpdateSecurityResponseContent,
  UpdateStorageRequest,
  UpdateStorageResponseContent,
  UpdateTopicRequest,
  UpdateTopicResponseContent,
} from "./schemas.js";

export const kafkaService: AwsServiceDefinition = {
  service: "com.amazonaws.kafka#Kafka",
  version: "2018-11-14",
  protocol: "restJson1",
  signingName: "kafka",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://kafka.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://kafka.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://kafka.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://kafka.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://kafka.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://kafka.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://kafka-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://kafka.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://kafka-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://kafka-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://kafka-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://kafka-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://kafka-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://kafka-api.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://kafka-api.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://kafka.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://kafka.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://kafka.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://kafka-api.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws"],
        url: "https://kafka-api-fips.{region}.api.aws",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://kafka-api.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://kafka-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://kafka-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://kafka-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://kafka-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://kafka-fips.{region}.api.amazonwebservices.eu",
      },
    ],
    custom: [
      {
        locations: [
          "aws",
          "aws-us-gov",
          "aws-cn",
          "aws-iso",
          "aws-iso-b",
          "aws-iso-f",
          "aws-eusc",
        ],
        url: "{url}",
      },
    ],
  },
};

const kafkaErrorBadRequestException = {
  name: "BadRequestException",
  retryable: null,
  schema: BadRequestException,
};

const kafkaErrorForbiddenException = {
  name: "ForbiddenException",
  retryable: null,
  schema: ForbiddenException,
};

const kafkaErrorInternalServerErrorException = {
  name: "InternalServerErrorException",
  retryable: null,
  schema: InternalServerErrorException,
};

const kafkaErrorNotFoundException = {
  name: "NotFoundException",
  retryable: null,
  schema: NotFoundException,
};

const kafkaErrorServiceUnavailableException = {
  name: "ServiceUnavailableException",
  retryable: null,
  schema: ServiceUnavailableException,
};

const kafkaErrorTooManyRequestsException = {
  name: "TooManyRequestsException",
  retryable: null,
  schema: TooManyRequestsException,
};

const kafkaErrorUnauthorizedException = {
  name: "UnauthorizedException",
  retryable: null,
  schema: UnauthorizedException,
};

const kafkaErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const kafkaErrorClusterConnectivityException = {
  name: "ClusterConnectivityException",
  retryable: null,
  schema: ClusterConnectivityException,
};

const kafkaErrorControllerMovedException = {
  name: "ControllerMovedException",
  retryable: null,
  schema: ControllerMovedException,
};

const kafkaErrorGroupSubscribedToTopicException = {
  name: "GroupSubscribedToTopicException",
  retryable: null,
  schema: GroupSubscribedToTopicException,
};

const kafkaErrorKafkaRequestException = {
  name: "KafkaRequestException",
  retryable: null,
  schema: KafkaRequestException,
};

const kafkaErrorKafkaTimeoutException = {
  name: "KafkaTimeoutException",
  retryable: null,
  schema: KafkaTimeoutException,
};

const kafkaErrorNotControllerException = {
  name: "NotControllerException",
  retryable: null,
  schema: NotControllerException,
};

const kafkaErrorReassignmentInProgressException = {
  name: "ReassignmentInProgressException",
  retryable: null,
  schema: ReassignmentInProgressException,
};

const kafkaErrorTopicExistsException = {
  name: "TopicExistsException",
  retryable: null,
  schema: TopicExistsException,
};

const kafkaErrorUnknownTopicOrPartitionException = {
  name: "UnknownTopicOrPartitionException",
  retryable: null,
  schema: UnknownTopicOrPartitionException,
};

const batchAssociateScramSecretOperation = () =>
  ({
    name: "BatchAssociateScramSecret",
    method: "POST",
    path: "/v1/clusters/:ClusterArn/scram-secrets",
    rest: {
      status: 200,
    },
    requestFields: {
      params: BatchAssociateScramSecretRequest.mapFields(pick(["ClusterArn"])),
      payload: BatchAssociateScramSecretRequest.mapFields(
        pick(["secretArnList"]),
      ),
    },
    input: BatchAssociateScramSecretRequest,
    output: BatchAssociateScramSecretResponseContent,
    errors: [
      kafkaErrorBadRequestException,
      kafkaErrorForbiddenException,
      kafkaErrorInternalServerErrorException,
      kafkaErrorNotFoundException,
      kafkaErrorServiceUnavailableException,
      kafkaErrorTooManyRequestsException,
      kafkaErrorUnauthorizedException,
    ],
  }) as const;

const batchDisassociateScramSecretOperation = () =>
  ({
    name: "BatchDisassociateScramSecret",
    method: "PATCH",
    path: "/v1/clusters/:ClusterArn/scram-secrets",
    rest: {
      status: 200,
    },
    requestFields: {
      params: BatchDisassociateScramSecretRequest.mapFields(
        pick(["ClusterArn"]),
      ),
      payload: BatchDisassociateScramSecretRequest.mapFields(
        pick(["secretArnList"]),
      ),
    },
    input: BatchDisassociateScramSecretRequest,
    output: BatchDisassociateScramSecretResponseContent,
    errors: [
      kafkaErrorBadRequestException,
      kafkaErrorForbiddenException,
      kafkaErrorInternalServerErrorException,
      kafkaErrorNotFoundException,
      kafkaErrorServiceUnavailableException,
      kafkaErrorTooManyRequestsException,
      kafkaErrorUnauthorizedException,
    ],
  }) as const;

const createAssessmentOperation = () =>
  ({
    name: "CreateAssessment",
    method: "POST",
    path: "/v1/clusters/:ClusterArn/assessments",
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateAssessmentRequest.mapFields(pick(["ClusterArn"])),
      payload: CreateAssessmentRequest.mapFields(
        pick(["assessmentType", "assessmentParameters", "tags"]),
      ),
    },
    input: CreateAssessmentRequest,
    output: CreateAssessmentResponseContent,
    errors: [
      kafkaErrorBadRequestException,
      kafkaErrorConflictException,
      kafkaErrorForbiddenException,
      kafkaErrorInternalServerErrorException,
      kafkaErrorNotFoundException,
      kafkaErrorServiceUnavailableException,
      kafkaErrorTooManyRequestsException,
      kafkaErrorUnauthorizedException,
    ],
  }) as const;

const createChannelOperation = () =>
  ({
    name: "CreateChannel",
    method: "POST",
    path: "/v1/clusters/:ClusterArn/channels",
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateChannelRequest.mapFields(pick(["ClusterArn"])),
      payload: CreateChannelRequest.mapFields(
        pick([
          "channelName",
          "encryptionConfiguration",
          "icebergDestinationConfiguration",
          "s3DestinationConfiguration",
          "loggingInfo",
          "tags",
          "topicConfigurationList",
        ]),
      ),
    },
    input: CreateChannelRequest,
    output: CreateChannelResponseContent,
    errors: [
      kafkaErrorBadRequestException,
      kafkaErrorConflictException,
      kafkaErrorForbiddenException,
      kafkaErrorInternalServerErrorException,
      kafkaErrorNotFoundException,
      kafkaErrorServiceUnavailableException,
      kafkaErrorTooManyRequestsException,
      kafkaErrorUnauthorizedException,
    ],
  }) as const;

const createClusterOperation = () =>
  ({
    name: "CreateCluster",
    method: "POST",
    path: "/v1/clusters",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateClusterRequest.mapFields(
        pick([
          "kafkaVersion",
          "rebalancing",
          "numberOfBrokerNodes",
          "encryptionInfo",
          "openMonitoring",
          "storageMode",
          "configurationInfo",
          "brokerNodeGroupInfo",
          "enhancedMonitoring",
          "clusterName",
          "clientAuthentication",
          "loggingInfo",
          "tags",
        ]),
      ),
    },
    input: CreateClusterRequest,
    output: CreateClusterResponseContent,
    errors: [
      kafkaErrorBadRequestException,
      kafkaErrorConflictException,
      kafkaErrorForbiddenException,
      kafkaErrorInternalServerErrorException,
      kafkaErrorServiceUnavailableException,
      kafkaErrorTooManyRequestsException,
      kafkaErrorUnauthorizedException,
    ],
  }) as const;

const createClusterV2Operation = () =>
  ({
    name: "CreateClusterV2",
    method: "POST",
    path: "/api/v2/clusters",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateClusterV2Request.mapFields(
        pick(["clusterName", "serverless", "tags", "provisioned"]),
      ),
    },
    input: CreateClusterV2Request,
    output: CreateClusterV2ResponseContent,
    errors: [
      kafkaErrorBadRequestException,
      kafkaErrorConflictException,
      kafkaErrorForbiddenException,
      kafkaErrorInternalServerErrorException,
      kafkaErrorServiceUnavailableException,
      kafkaErrorTooManyRequestsException,
      kafkaErrorUnauthorizedException,
    ],
  }) as const;

const createConfigurationOperation = () =>
  ({
    name: "CreateConfiguration",
    method: "POST",
    path: "/v1/configurations",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateConfigurationRequest.mapFields(
        pick(["description", "serverProperties", "kafkaVersions", "name"]),
      ),
    },
    input: CreateConfigurationRequest,
    output: CreateConfigurationResponseContent,
    errors: [
      kafkaErrorBadRequestException,
      kafkaErrorConflictException,
      kafkaErrorForbiddenException,
      kafkaErrorInternalServerErrorException,
      kafkaErrorServiceUnavailableException,
      kafkaErrorTooManyRequestsException,
      kafkaErrorUnauthorizedException,
    ],
  }) as const;

const createReplicatorOperation = () =>
  ({
    name: "CreateReplicator",
    method: "POST",
    path: "/replication/v1/replicators",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateReplicatorRequest.mapFields(
        pick([
          "description",
          "serviceExecutionRoleArn",
          "replicatorName",
          "replicationInfoList",
          "kafkaClusters",
          "logDelivery",
          "tags",
        ]),
      ),
    },
    input: CreateReplicatorRequest,
    output: CreateReplicatorResponseContent,
    errors: [
      kafkaErrorBadRequestException,
      kafkaErrorConflictException,
      kafkaErrorForbiddenException,
      kafkaErrorInternalServerErrorException,
      kafkaErrorNotFoundException,
      kafkaErrorServiceUnavailableException,
      kafkaErrorTooManyRequestsException,
      kafkaErrorUnauthorizedException,
    ],
  }) as const;

const createTopicOperation = () =>
  ({
    name: "CreateTopic",
    method: "POST",
    path: "/v1/clusters/:ClusterArn/topics",
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateTopicRequest.mapFields(pick(["ClusterArn"])),
      payload: CreateTopicRequest.mapFields(
        pick(["replicationFactor", "configs", "partitionCount", "topicName"]),
      ),
    },
    input: CreateTopicRequest,
    output: CreateTopicResponseContent,
    errors: [
      kafkaErrorBadRequestException,
      kafkaErrorClusterConnectivityException,
      kafkaErrorConflictException,
      kafkaErrorControllerMovedException,
      kafkaErrorForbiddenException,
      kafkaErrorGroupSubscribedToTopicException,
      kafkaErrorInternalServerErrorException,
      kafkaErrorKafkaRequestException,
      kafkaErrorKafkaTimeoutException,
      kafkaErrorNotControllerException,
      kafkaErrorReassignmentInProgressException,
      kafkaErrorServiceUnavailableException,
      kafkaErrorTooManyRequestsException,
      kafkaErrorTopicExistsException,
      kafkaErrorUnauthorizedException,
      kafkaErrorUnknownTopicOrPartitionException,
    ],
  }) as const;

const createVpcConnectionOperation = () =>
  ({
    name: "CreateVpcConnection",
    method: "POST",
    path: "/v1/vpc-connection",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateVpcConnectionRequest.mapFields(
        pick([
          "securityGroups",
          "targetClusterArn",
          "clientSubnets",
          "vpcId",
          "authentication",
          "tags",
        ]),
      ),
    },
    input: CreateVpcConnectionRequest,
    output: CreateVpcConnectionResponseContent,
    errors: [
      kafkaErrorBadRequestException,
      kafkaErrorForbiddenException,
      kafkaErrorInternalServerErrorException,
      kafkaErrorServiceUnavailableException,
      kafkaErrorTooManyRequestsException,
      kafkaErrorUnauthorizedException,
    ],
  }) as const;

const deleteAssessmentOperation = () =>
  ({
    name: "DeleteAssessment",
    method: "DELETE",
    path: "/v1/clusters/:ClusterArn/assessments/:AssessmentArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteAssessmentRequest.mapFields(
        pick(["ClusterArn", "AssessmentArn"]),
      ),
    },
    input: DeleteAssessmentRequest,
    output: DeleteAssessmentResponseContent,
    errors: [
      kafkaErrorBadRequestException,
      kafkaErrorConflictException,
      kafkaErrorForbiddenException,
      kafkaErrorInternalServerErrorException,
      kafkaErrorNotFoundException,
      kafkaErrorServiceUnavailableException,
      kafkaErrorTooManyRequestsException,
      kafkaErrorUnauthorizedException,
    ],
  }) as const;

const deleteChannelOperation = () =>
  ({
    name: "DeleteChannel",
    method: "DELETE",
    path: "/v1/clusters/:ClusterArn/channels/:ChannelArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteChannelRequest.mapFields(
        pick(["ClusterArn", "ChannelArn"]),
      ),
    },
    input: DeleteChannelRequest,
    output: DeleteChannelResponseContent,
    errors: [
      kafkaErrorBadRequestException,
      kafkaErrorForbiddenException,
      kafkaErrorInternalServerErrorException,
      kafkaErrorNotFoundException,
      kafkaErrorServiceUnavailableException,
      kafkaErrorTooManyRequestsException,
      kafkaErrorUnauthorizedException,
    ],
  }) as const;

const deleteClusterOperation = () =>
  ({
    name: "DeleteCluster",
    method: "DELETE",
    path: "/v1/clusters/:ClusterArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteClusterRequest.mapFields(pick(["ClusterArn"])),
      query: DeleteClusterRequest.mapFields(pick(["CurrentVersion"])).pipe(
        encodeKeys({
          CurrentVersion: "currentVersion",
        }),
      ),
    },
    input: DeleteClusterRequest,
    output: DeleteClusterResponseContent,
    errors: [
      kafkaErrorBadRequestException,
      kafkaErrorForbiddenException,
      kafkaErrorInternalServerErrorException,
      kafkaErrorNotFoundException,
    ],
  }) as const;

const deleteClusterPolicyOperation = () =>
  ({
    name: "DeleteClusterPolicy",
    method: "DELETE",
    path: "/v1/clusters/:ClusterArn/policy",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteClusterPolicyRequest.mapFields(pick(["ClusterArn"])),
    },
    input: DeleteClusterPolicyRequest,
    output: Empty(200),
    errors: [
      kafkaErrorBadRequestException,
      kafkaErrorForbiddenException,
      kafkaErrorInternalServerErrorException,
      kafkaErrorNotFoundException,
    ],
  }) as const;

const deleteConfigurationOperation = () =>
  ({
    name: "DeleteConfiguration",
    method: "DELETE",
    path: "/v1/configurations/:Arn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteConfigurationRequest.mapFields(pick(["Arn"])),
    },
    input: DeleteConfigurationRequest,
    output: DeleteConfigurationResponseContent,
    errors: [
      kafkaErrorBadRequestException,
      kafkaErrorForbiddenException,
      kafkaErrorInternalServerErrorException,
      kafkaErrorNotFoundException,
    ],
  }) as const;

const deleteReplicatorOperation = () =>
  ({
    name: "DeleteReplicator",
    method: "DELETE",
    path: "/replication/v1/replicators/:ReplicatorArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteReplicatorRequest.mapFields(pick(["ReplicatorArn"])),
      query: DeleteReplicatorRequest.mapFields(pick(["CurrentVersion"])).pipe(
        encodeKeys({
          CurrentVersion: "currentVersion",
        }),
      ),
    },
    input: DeleteReplicatorRequest,
    output: DeleteReplicatorResponseContent,
    errors: [
      kafkaErrorBadRequestException,
      kafkaErrorForbiddenException,
      kafkaErrorInternalServerErrorException,
      kafkaErrorNotFoundException,
      kafkaErrorServiceUnavailableException,
      kafkaErrorTooManyRequestsException,
      kafkaErrorUnauthorizedException,
    ],
  }) as const;

const deleteTopicOperation = () =>
  ({
    name: "DeleteTopic",
    method: "DELETE",
    path: "/v1/clusters/:ClusterArn/topics/:TopicName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteTopicRequest.mapFields(pick(["ClusterArn", "TopicName"])),
    },
    input: DeleteTopicRequest,
    output: DeleteTopicResponseContent,
    errors: [
      kafkaErrorBadRequestException,
      kafkaErrorClusterConnectivityException,
      kafkaErrorControllerMovedException,
      kafkaErrorForbiddenException,
      kafkaErrorGroupSubscribedToTopicException,
      kafkaErrorInternalServerErrorException,
      kafkaErrorKafkaRequestException,
      kafkaErrorKafkaTimeoutException,
      kafkaErrorNotControllerException,
      kafkaErrorNotFoundException,
      kafkaErrorReassignmentInProgressException,
      kafkaErrorUnknownTopicOrPartitionException,
    ],
  }) as const;

const deleteVpcConnectionOperation = () =>
  ({
    name: "DeleteVpcConnection",
    method: "DELETE",
    path: "/v1/vpc-connection/:Arn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteVpcConnectionRequest.mapFields(pick(["Arn"])),
    },
    input: DeleteVpcConnectionRequest,
    output: DeleteVpcConnectionResponseContent,
    errors: [
      kafkaErrorBadRequestException,
      kafkaErrorForbiddenException,
      kafkaErrorInternalServerErrorException,
      kafkaErrorNotFoundException,
    ],
  }) as const;

const describeAssessmentOperation = () =>
  ({
    name: "DescribeAssessment",
    method: "GET",
    path: "/v1/clusters/:ClusterArn/assessments/:AssessmentArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribeAssessmentRequest.mapFields(
        pick(["ClusterArn", "AssessmentArn"]),
      ),
    },
    input: DescribeAssessmentRequest,
    output: DescribeAssessmentResponseContent,
    errors: [
      kafkaErrorBadRequestException,
      kafkaErrorForbiddenException,
      kafkaErrorInternalServerErrorException,
      kafkaErrorNotFoundException,
      kafkaErrorServiceUnavailableException,
      kafkaErrorTooManyRequestsException,
      kafkaErrorUnauthorizedException,
    ],
  }) as const;

const describeChannelOperation = () =>
  ({
    name: "DescribeChannel",
    method: "GET",
    path: "/v1/clusters/:ClusterArn/channels/:ChannelArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribeChannelRequest.mapFields(
        pick(["ClusterArn", "ChannelArn"]),
      ),
    },
    input: DescribeChannelRequest,
    output: DescribeChannelResponseContent,
    errors: [
      kafkaErrorBadRequestException,
      kafkaErrorForbiddenException,
      kafkaErrorInternalServerErrorException,
      kafkaErrorNotFoundException,
      kafkaErrorServiceUnavailableException,
      kafkaErrorTooManyRequestsException,
      kafkaErrorUnauthorizedException,
    ],
  }) as const;

const describeClusterOperation = () =>
  ({
    name: "DescribeCluster",
    method: "GET",
    path: "/v1/clusters/:ClusterArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribeClusterRequest.mapFields(pick(["ClusterArn"])),
    },
    input: DescribeClusterRequest,
    output: DescribeClusterResponseContent,
    errors: [
      kafkaErrorBadRequestException,
      kafkaErrorForbiddenException,
      kafkaErrorInternalServerErrorException,
      kafkaErrorNotFoundException,
      kafkaErrorUnauthorizedException,
    ],
  }) as const;

const describeClusterOperationOperation = () =>
  ({
    name: "DescribeClusterOperation",
    method: "GET",
    path: "/v1/operations/:ClusterOperationArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribeClusterOperationRequest.mapFields(
        pick(["ClusterOperationArn"]),
      ),
    },
    input: DescribeClusterOperationRequest,
    output: DescribeClusterOperationResponseContent,
    errors: [
      kafkaErrorBadRequestException,
      kafkaErrorForbiddenException,
      kafkaErrorInternalServerErrorException,
      kafkaErrorNotFoundException,
      kafkaErrorUnauthorizedException,
    ],
  }) as const;

const describeClusterOperationV2Operation = () =>
  ({
    name: "DescribeClusterOperationV2",
    method: "GET",
    path: "/api/v2/operations/:ClusterOperationArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribeClusterOperationV2Request.mapFields(
        pick(["ClusterOperationArn"]),
      ),
    },
    input: DescribeClusterOperationV2Request,
    output: DescribeClusterOperationV2ResponseContent,
    errors: [
      kafkaErrorBadRequestException,
      kafkaErrorForbiddenException,
      kafkaErrorInternalServerErrorException,
      kafkaErrorNotFoundException,
      kafkaErrorServiceUnavailableException,
      kafkaErrorTooManyRequestsException,
      kafkaErrorUnauthorizedException,
    ],
  }) as const;

const describeClusterV2Operation = () =>
  ({
    name: "DescribeClusterV2",
    method: "GET",
    path: "/api/v2/clusters/:ClusterArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribeClusterV2Request.mapFields(pick(["ClusterArn"])),
    },
    input: DescribeClusterV2Request,
    output: DescribeClusterV2ResponseContent,
    errors: [
      kafkaErrorBadRequestException,
      kafkaErrorForbiddenException,
      kafkaErrorInternalServerErrorException,
      kafkaErrorNotFoundException,
      kafkaErrorUnauthorizedException,
    ],
  }) as const;

const describeConfigurationOperation = () =>
  ({
    name: "DescribeConfiguration",
    method: "GET",
    path: "/v1/configurations/:Arn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribeConfigurationRequest.mapFields(pick(["Arn"])),
    },
    input: DescribeConfigurationRequest,
    output: DescribeConfigurationResponseContent,
    errors: [
      kafkaErrorBadRequestException,
      kafkaErrorForbiddenException,
      kafkaErrorInternalServerErrorException,
      kafkaErrorNotFoundException,
      kafkaErrorServiceUnavailableException,
      kafkaErrorUnauthorizedException,
    ],
  }) as const;

const describeConfigurationRevisionOperation = () =>
  ({
    name: "DescribeConfigurationRevision",
    method: "GET",
    path: "/v1/configurations/:Arn/revisions/:Revision",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribeConfigurationRevisionRequest.mapFields(
        pick(["Revision", "Arn"]),
      ),
    },
    input: DescribeConfigurationRevisionRequest,
    output: DescribeConfigurationRevisionResponseContent,
    errors: [
      kafkaErrorBadRequestException,
      kafkaErrorForbiddenException,
      kafkaErrorInternalServerErrorException,
      kafkaErrorNotFoundException,
      kafkaErrorServiceUnavailableException,
      kafkaErrorUnauthorizedException,
    ],
  }) as const;

const describeReplicatorOperation = () =>
  ({
    name: "DescribeReplicator",
    method: "GET",
    path: "/replication/v1/replicators/:ReplicatorArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribeReplicatorRequest.mapFields(pick(["ReplicatorArn"])),
    },
    input: DescribeReplicatorRequest,
    output: DescribeReplicatorResponseContent,
    errors: [
      kafkaErrorBadRequestException,
      kafkaErrorForbiddenException,
      kafkaErrorInternalServerErrorException,
      kafkaErrorNotFoundException,
      kafkaErrorServiceUnavailableException,
      kafkaErrorTooManyRequestsException,
      kafkaErrorUnauthorizedException,
    ],
  }) as const;

const describeTopicOperation = () =>
  ({
    name: "DescribeTopic",
    method: "GET",
    path: "/v1/clusters/:ClusterArn/topics/:TopicName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribeTopicRequest.mapFields(pick(["ClusterArn", "TopicName"])),
    },
    input: DescribeTopicRequest,
    output: DescribeTopicResponseContent,
    errors: [
      kafkaErrorBadRequestException,
      kafkaErrorForbiddenException,
      kafkaErrorInternalServerErrorException,
      kafkaErrorNotFoundException,
      kafkaErrorUnauthorizedException,
    ],
  }) as const;

const describeTopicPartitionsOperation = () =>
  ({
    name: "DescribeTopicPartitions",
    method: "GET",
    path: "/v1/clusters/:ClusterArn/topics/:TopicName/partitions",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribeTopicPartitionsRequest.mapFields(
        pick(["ClusterArn", "TopicName"]),
      ),
      query: DescribeTopicPartitionsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: DescribeTopicPartitionsRequest,
    output: DescribeTopicPartitionsResponseContent,
    errors: [
      kafkaErrorBadRequestException,
      kafkaErrorForbiddenException,
      kafkaErrorInternalServerErrorException,
      kafkaErrorNotFoundException,
      kafkaErrorUnauthorizedException,
    ],
  }) as const;

const describeTopicReassignmentOperation = () =>
  ({
    name: "DescribeTopicReassignment",
    method: "GET",
    path: "/v1/clusters/:ClusterArn/topic-reassignments/:TopicReassignmentOperationArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribeTopicReassignmentRequest.mapFields(
        pick(["ClusterArn", "TopicReassignmentOperationArn"]),
      ),
    },
    input: DescribeTopicReassignmentRequest,
    output: DescribeTopicReassignmentResponseContent,
    errors: [
      kafkaErrorBadRequestException,
      kafkaErrorForbiddenException,
      kafkaErrorInternalServerErrorException,
      kafkaErrorNotFoundException,
      kafkaErrorServiceUnavailableException,
      kafkaErrorTooManyRequestsException,
      kafkaErrorUnauthorizedException,
    ],
  }) as const;

const describeVpcConnectionOperation = () =>
  ({
    name: "DescribeVpcConnection",
    method: "GET",
    path: "/v1/vpc-connection/:Arn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribeVpcConnectionRequest.mapFields(pick(["Arn"])),
    },
    input: DescribeVpcConnectionRequest,
    output: DescribeVpcConnectionResponseContent,
    errors: [
      kafkaErrorBadRequestException,
      kafkaErrorForbiddenException,
      kafkaErrorInternalServerErrorException,
      kafkaErrorNotFoundException,
      kafkaErrorServiceUnavailableException,
      kafkaErrorUnauthorizedException,
    ],
  }) as const;

const getBootstrapBrokersOperation = () =>
  ({
    name: "GetBootstrapBrokers",
    method: "GET",
    path: "/v1/clusters/:ClusterArn/bootstrap-brokers",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetBootstrapBrokersRequest.mapFields(pick(["ClusterArn"])),
    },
    input: GetBootstrapBrokersRequest,
    output: GetBootstrapBrokersResponseContent,
    errors: [
      kafkaErrorBadRequestException,
      kafkaErrorConflictException,
      kafkaErrorForbiddenException,
      kafkaErrorInternalServerErrorException,
      kafkaErrorUnauthorizedException,
    ],
  }) as const;

const getClusterPolicyOperation = () =>
  ({
    name: "GetClusterPolicy",
    method: "GET",
    path: "/v1/clusters/:ClusterArn/policy",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetClusterPolicyRequest.mapFields(pick(["ClusterArn"])),
    },
    input: GetClusterPolicyRequest,
    output: GetClusterPolicyResponseContent,
    errors: [
      kafkaErrorBadRequestException,
      kafkaErrorForbiddenException,
      kafkaErrorInternalServerErrorException,
      kafkaErrorNotFoundException,
    ],
  }) as const;

const getCompatibleKafkaVersionsOperation = () =>
  ({
    name: "GetCompatibleKafkaVersions",
    method: "GET",
    path: "/v1/compatible-kafka-versions",
    rest: {
      status: 200,
    },
    requestFields: {
      query: GetCompatibleKafkaVersionsRequest.mapFields(
        pick(["ClusterArn"]),
      ).pipe(
        encodeKeys({
          ClusterArn: "clusterArn",
        }),
      ),
    },
    input: GetCompatibleKafkaVersionsRequest,
    output: GetCompatibleKafkaVersionsResponseContent,
    errors: [
      kafkaErrorBadRequestException,
      kafkaErrorForbiddenException,
      kafkaErrorInternalServerErrorException,
      kafkaErrorNotFoundException,
      kafkaErrorServiceUnavailableException,
      kafkaErrorTooManyRequestsException,
      kafkaErrorUnauthorizedException,
    ],
  }) as const;

const listAssessmentFindingsOperation = () =>
  ({
    name: "ListAssessmentFindings",
    method: "GET",
    path: "/v1/clusters/:ClusterArn/assessments/:AssessmentArn/findings",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListAssessmentFindingsRequest.mapFields(
        pick(["ClusterArn", "AssessmentArn"]),
      ),
      query: ListAssessmentFindingsRequest.mapFields(
        pick(["Category", "NextToken", "MaxResults", "Severity"]),
      ).pipe(
        encodeKeys({
          Category: "category",
          NextToken: "nextToken",
          MaxResults: "maxResults",
          Severity: "severity",
        }),
      ),
    },
    input: ListAssessmentFindingsRequest,
    output: ListAssessmentFindingsResponseContent,
    errors: [
      kafkaErrorBadRequestException,
      kafkaErrorConflictException,
      kafkaErrorForbiddenException,
      kafkaErrorInternalServerErrorException,
      kafkaErrorNotFoundException,
      kafkaErrorServiceUnavailableException,
      kafkaErrorTooManyRequestsException,
      kafkaErrorUnauthorizedException,
    ],
  }) as const;

const listAssessmentsOperation = () =>
  ({
    name: "ListAssessments",
    method: "GET",
    path: "/v1/clusters/:ClusterArn/assessments",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListAssessmentsRequest.mapFields(pick(["ClusterArn"])),
      query: ListAssessmentsRequest.mapFields(
        pick(["NextToken", "MaxResults", "AssessmentType"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
          AssessmentType: "assessmentType",
        }),
      ),
    },
    input: ListAssessmentsRequest,
    output: ListAssessmentsResponseContent,
    errors: [
      kafkaErrorBadRequestException,
      kafkaErrorForbiddenException,
      kafkaErrorInternalServerErrorException,
      kafkaErrorNotFoundException,
      kafkaErrorServiceUnavailableException,
      kafkaErrorTooManyRequestsException,
      kafkaErrorUnauthorizedException,
    ],
  }) as const;

const listChannelsOperation = () =>
  ({
    name: "ListChannels",
    method: "GET",
    path: "/v1/clusters/:ClusterArn/channels",
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListChannelsRequest.mapFields(pick(["ClusterArn"])),
      query: ListChannelsRequest.mapFields(
        pick(["NextToken", "MaxResults", "TopicNameFilter"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
          TopicNameFilter: "topicNameFilter",
        }),
      ),
    },
    input: ListChannelsRequest,
    output: ListChannelsResponseContent,
    errors: [
      kafkaErrorBadRequestException,
      kafkaErrorForbiddenException,
      kafkaErrorInternalServerErrorException,
      kafkaErrorNotFoundException,
      kafkaErrorServiceUnavailableException,
      kafkaErrorTooManyRequestsException,
      kafkaErrorUnauthorizedException,
    ],
  }) as const;

const listClientVpcConnectionsOperation = () =>
  ({
    name: "ListClientVpcConnections",
    method: "GET",
    path: "/v1/clusters/:ClusterArn/client-vpc-connections",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListClientVpcConnectionsRequest.mapFields(pick(["ClusterArn"])),
      query: ListClientVpcConnectionsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListClientVpcConnectionsRequest,
    output: ListClientVpcConnectionsResponseContent,
    errors: [
      kafkaErrorBadRequestException,
      kafkaErrorForbiddenException,
      kafkaErrorInternalServerErrorException,
      kafkaErrorServiceUnavailableException,
      kafkaErrorUnauthorizedException,
    ],
  }) as const;

const listClusterOperationsOperation = () =>
  ({
    name: "ListClusterOperations",
    method: "GET",
    path: "/v1/clusters/:ClusterArn/operations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListClusterOperationsRequest.mapFields(pick(["ClusterArn"])),
      query: ListClusterOperationsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListClusterOperationsRequest,
    output: ListClusterOperationsResponseContent,
    errors: [
      kafkaErrorBadRequestException,
      kafkaErrorForbiddenException,
      kafkaErrorInternalServerErrorException,
      kafkaErrorUnauthorizedException,
    ],
  }) as const;

const listClusterOperationsV2Operation = () =>
  ({
    name: "ListClusterOperationsV2",
    method: "GET",
    path: "/api/v2/clusters/:ClusterArn/operations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListClusterOperationsV2Request.mapFields(pick(["ClusterArn"])),
      query: ListClusterOperationsV2Request.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListClusterOperationsV2Request,
    output: ListClusterOperationsV2ResponseContent,
    errors: [
      kafkaErrorBadRequestException,
      kafkaErrorForbiddenException,
      kafkaErrorInternalServerErrorException,
      kafkaErrorNotFoundException,
      kafkaErrorServiceUnavailableException,
      kafkaErrorTooManyRequestsException,
      kafkaErrorUnauthorizedException,
    ],
  }) as const;

const listClustersOperation = () =>
  ({
    name: "ListClusters",
    method: "GET",
    path: "/v1/clusters",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListClustersRequest.mapFields(
        pick(["NextToken", "MaxResults", "ClusterNameFilter"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
          ClusterNameFilter: "clusterNameFilter",
        }),
      ),
    },
    input: ListClustersRequest,
    output: ListClustersResponseContent,
    errors: [
      kafkaErrorBadRequestException,
      kafkaErrorForbiddenException,
      kafkaErrorInternalServerErrorException,
      kafkaErrorUnauthorizedException,
    ],
  }) as const;

const listClustersV2Operation = () =>
  ({
    name: "ListClustersV2",
    method: "GET",
    path: "/api/v2/clusters",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListClustersV2Request.mapFields(
        pick([
          "ClusterTypeFilter",
          "NextToken",
          "MaxResults",
          "ClusterNameFilter",
        ]),
      ).pipe(
        encodeKeys({
          ClusterTypeFilter: "clusterTypeFilter",
          NextToken: "nextToken",
          MaxResults: "maxResults",
          ClusterNameFilter: "clusterNameFilter",
        }),
      ),
    },
    input: ListClustersV2Request,
    output: ListClustersV2ResponseContent,
    errors: [
      kafkaErrorBadRequestException,
      kafkaErrorForbiddenException,
      kafkaErrorInternalServerErrorException,
      kafkaErrorUnauthorizedException,
    ],
  }) as const;

const listConfigurationRevisionsOperation = () =>
  ({
    name: "ListConfigurationRevisions",
    method: "GET",
    path: "/v1/configurations/:Arn/revisions",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListConfigurationRevisionsRequest.mapFields(pick(["Arn"])),
      query: ListConfigurationRevisionsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListConfigurationRevisionsRequest,
    output: ListConfigurationRevisionsResponseContent,
    errors: [
      kafkaErrorBadRequestException,
      kafkaErrorForbiddenException,
      kafkaErrorInternalServerErrorException,
      kafkaErrorNotFoundException,
      kafkaErrorServiceUnavailableException,
      kafkaErrorUnauthorizedException,
    ],
  }) as const;

const listConfigurationsOperation = () =>
  ({
    name: "ListConfigurations",
    method: "GET",
    path: "/v1/configurations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListConfigurationsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListConfigurationsRequest,
    output: ListConfigurationsResponseContent,
    errors: [
      kafkaErrorBadRequestException,
      kafkaErrorForbiddenException,
      kafkaErrorInternalServerErrorException,
      kafkaErrorServiceUnavailableException,
      kafkaErrorUnauthorizedException,
    ],
  }) as const;

const listKafkaVersionsOperation = () =>
  ({
    name: "ListKafkaVersions",
    method: "GET",
    path: "/v1/kafka-versions",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListKafkaVersionsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListKafkaVersionsRequest,
    output: ListKafkaVersionsResponseContent,
    errors: [
      kafkaErrorBadRequestException,
      kafkaErrorForbiddenException,
      kafkaErrorInternalServerErrorException,
      kafkaErrorUnauthorizedException,
    ],
  }) as const;

const listNodesOperation = () =>
  ({
    name: "ListNodes",
    method: "GET",
    path: "/v1/clusters/:ClusterArn/nodes",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListNodesRequest.mapFields(pick(["ClusterArn"])),
      query: ListNodesRequest.mapFields(pick(["NextToken", "MaxResults"])).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListNodesRequest,
    output: ListNodesResponseContent,
    errors: [
      kafkaErrorBadRequestException,
      kafkaErrorForbiddenException,
      kafkaErrorInternalServerErrorException,
      kafkaErrorNotFoundException,
    ],
  }) as const;

const listReplicatorsOperation = () =>
  ({
    name: "ListReplicators",
    method: "GET",
    path: "/replication/v1/replicators",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListReplicatorsRequest.mapFields(
        pick(["ReplicatorNameFilter", "NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          ReplicatorNameFilter: "replicatorNameFilter",
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListReplicatorsRequest,
    output: ListReplicatorsResponseContent,
    errors: [
      kafkaErrorBadRequestException,
      kafkaErrorForbiddenException,
      kafkaErrorInternalServerErrorException,
      kafkaErrorNotFoundException,
      kafkaErrorServiceUnavailableException,
      kafkaErrorTooManyRequestsException,
      kafkaErrorUnauthorizedException,
    ],
  }) as const;

const listScramSecretsOperation = () =>
  ({
    name: "ListScramSecrets",
    method: "GET",
    path: "/v1/clusters/:ClusterArn/scram-secrets",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListScramSecretsRequest.mapFields(pick(["ClusterArn"])),
      query: ListScramSecretsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListScramSecretsRequest,
    output: ListScramSecretsResponseContent,
    errors: [
      kafkaErrorBadRequestException,
      kafkaErrorForbiddenException,
      kafkaErrorInternalServerErrorException,
      kafkaErrorNotFoundException,
      kafkaErrorServiceUnavailableException,
      kafkaErrorTooManyRequestsException,
      kafkaErrorUnauthorizedException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/v1/tags/:ResourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListTagsForResourceRequest.mapFields(pick(["ResourceArn"])),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponseContent,
    errors: [
      kafkaErrorBadRequestException,
      kafkaErrorInternalServerErrorException,
      kafkaErrorNotFoundException,
    ],
  }) as const;

const listTopicReassignmentsOperation = () =>
  ({
    name: "ListTopicReassignments",
    method: "GET",
    path: "/v1/clusters/:ClusterArn/topic-reassignments",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListTopicReassignmentsRequest.mapFields(pick(["ClusterArn"])),
      query: ListTopicReassignmentsRequest.mapFields(
        pick(["NextToken", "MaxResults", "StatusFilter"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
          StatusFilter: "statusFilter",
        }),
      ),
    },
    input: ListTopicReassignmentsRequest,
    output: ListTopicReassignmentsResponseContent,
    errors: [
      kafkaErrorBadRequestException,
      kafkaErrorForbiddenException,
      kafkaErrorInternalServerErrorException,
      kafkaErrorNotFoundException,
      kafkaErrorServiceUnavailableException,
      kafkaErrorTooManyRequestsException,
      kafkaErrorUnauthorizedException,
    ],
  }) as const;

const listTopicsOperation = () =>
  ({
    name: "ListTopics",
    method: "GET",
    path: "/v1/clusters/:ClusterArn/topics",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListTopicsRequest.mapFields(pick(["ClusterArn"])),
      query: ListTopicsRequest.mapFields(
        pick(["NextToken", "MaxResults", "TopicNameFilter"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
          TopicNameFilter: "topicNameFilter",
        }),
      ),
    },
    input: ListTopicsRequest,
    output: ListTopicsResponseContent,
    errors: [
      kafkaErrorBadRequestException,
      kafkaErrorForbiddenException,
      kafkaErrorInternalServerErrorException,
      kafkaErrorServiceUnavailableException,
      kafkaErrorUnauthorizedException,
    ],
  }) as const;

const listVpcConnectionsOperation = () =>
  ({
    name: "ListVpcConnections",
    method: "GET",
    path: "/v1/vpc-connections",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListVpcConnectionsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListVpcConnectionsRequest,
    output: ListVpcConnectionsResponseContent,
    errors: [
      kafkaErrorBadRequestException,
      kafkaErrorForbiddenException,
      kafkaErrorInternalServerErrorException,
      kafkaErrorServiceUnavailableException,
      kafkaErrorUnauthorizedException,
    ],
  }) as const;

const putClusterPolicyOperation = () =>
  ({
    name: "PutClusterPolicy",
    method: "PUT",
    path: "/v1/clusters/:ClusterArn/policy",
    rest: {
      status: 200,
    },
    requestFields: {
      params: PutClusterPolicyRequest.mapFields(pick(["ClusterArn"])),
      payload: PutClusterPolicyRequest.mapFields(
        pick(["policy", "currentVersion"]),
      ),
    },
    input: PutClusterPolicyRequest,
    output: PutClusterPolicyResponseContent,
    errors: [
      kafkaErrorBadRequestException,
      kafkaErrorForbiddenException,
      kafkaErrorInternalServerErrorException,
    ],
  }) as const;

const rebootBrokerOperation = () =>
  ({
    name: "RebootBroker",
    method: "PUT",
    path: "/v1/clusters/:ClusterArn/reboot-broker",
    rest: {
      status: 200,
    },
    requestFields: {
      params: RebootBrokerRequest.mapFields(pick(["ClusterArn"])),
      payload: RebootBrokerRequest.mapFields(pick(["brokerIds"])),
    },
    input: RebootBrokerRequest,
    output: RebootBrokerResponseContent,
    errors: [
      kafkaErrorBadRequestException,
      kafkaErrorForbiddenException,
      kafkaErrorInternalServerErrorException,
      kafkaErrorNotFoundException,
      kafkaErrorServiceUnavailableException,
      kafkaErrorTooManyRequestsException,
      kafkaErrorUnauthorizedException,
    ],
  }) as const;

const rejectClientVpcConnectionOperation = () =>
  ({
    name: "RejectClientVpcConnection",
    method: "PUT",
    path: "/v1/clusters/:ClusterArn/client-vpc-connection",
    rest: {
      status: 200,
    },
    requestFields: {
      params: RejectClientVpcConnectionRequest.mapFields(pick(["ClusterArn"])),
      payload: RejectClientVpcConnectionRequest.mapFields(
        pick(["vpcConnectionArn"]),
      ),
    },
    input: RejectClientVpcConnectionRequest,
    output: Empty(200),
    errors: [
      kafkaErrorBadRequestException,
      kafkaErrorForbiddenException,
      kafkaErrorInternalServerErrorException,
      kafkaErrorServiceUnavailableException,
      kafkaErrorUnauthorizedException,
    ],
  }) as const;

const startTopicReassignmentOperation = () =>
  ({
    name: "StartTopicReassignment",
    method: "POST",
    path: "/v1/clusters/:ClusterArn/topic-reassignments",
    rest: {
      status: 200,
    },
    requestFields: {
      params: StartTopicReassignmentRequest.mapFields(pick(["ClusterArn"])),
      payload: StartTopicReassignmentRequest.mapFields(
        pick([
          "topicsToExclude",
          "topicsToInclude",
          "targetInstanceType",
          "clientToken",
        ]),
      ),
    },
    input: StartTopicReassignmentRequest,
    output: StartTopicReassignmentResponseContent,
    errors: [
      kafkaErrorBadRequestException,
      kafkaErrorConflictException,
      kafkaErrorForbiddenException,
      kafkaErrorInternalServerErrorException,
      kafkaErrorNotFoundException,
      kafkaErrorServiceUnavailableException,
      kafkaErrorTooManyRequestsException,
      kafkaErrorUnauthorizedException,
    ],
  }) as const;

const stopTopicReassignmentOperation = () =>
  ({
    name: "StopTopicReassignment",
    method: "POST",
    path: "/v1/clusters/:ClusterArn/topic-reassignments/:TopicReassignmentOperationArn/stop",
    rest: {
      status: 200,
    },
    requestFields: {
      params: StopTopicReassignmentRequest.mapFields(
        pick(["ClusterArn", "TopicReassignmentOperationArn"]),
      ),
    },
    input: StopTopicReassignmentRequest,
    output: StopTopicReassignmentResponseContent,
    errors: [
      kafkaErrorBadRequestException,
      kafkaErrorForbiddenException,
      kafkaErrorInternalServerErrorException,
      kafkaErrorNotFoundException,
      kafkaErrorServiceUnavailableException,
      kafkaErrorTooManyRequestsException,
      kafkaErrorUnauthorizedException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/v1/tags/:ResourceArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: TagResourceRequest.mapFields(pick(["ResourceArn"])),
      payload: TagResourceRequest.mapFields(pick(["tags"])),
    },
    input: TagResourceRequest,
    output: Empty(204),
    errors: [
      kafkaErrorBadRequestException,
      kafkaErrorInternalServerErrorException,
      kafkaErrorNotFoundException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/v1/tags/:ResourceArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: UntagResourceRequest.mapFields(pick(["ResourceArn"])),
      query: UntagResourceRequest.mapFields(pick(["TagKeys"])).pipe(
        encodeKeys({
          TagKeys: "tagKeys",
        }),
      ),
    },
    input: UntagResourceRequest,
    output: Empty(204),
    errors: [
      kafkaErrorBadRequestException,
      kafkaErrorInternalServerErrorException,
      kafkaErrorNotFoundException,
    ],
  }) as const;

const updateBrokerCountOperation = () =>
  ({
    name: "UpdateBrokerCount",
    method: "PUT",
    path: "/v1/clusters/:ClusterArn/nodes/count",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateBrokerCountRequest.mapFields(pick(["ClusterArn"])),
      payload: UpdateBrokerCountRequest.mapFields(
        pick(["currentVersion", "targetNumberOfBrokerNodes"]),
      ),
    },
    input: UpdateBrokerCountRequest,
    output: UpdateBrokerCountResponseContent,
    errors: [
      kafkaErrorBadRequestException,
      kafkaErrorForbiddenException,
      kafkaErrorInternalServerErrorException,
      kafkaErrorServiceUnavailableException,
      kafkaErrorUnauthorizedException,
    ],
  }) as const;

const updateBrokerStorageOperation = () =>
  ({
    name: "UpdateBrokerStorage",
    method: "PUT",
    path: "/v1/clusters/:ClusterArn/nodes/storage",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateBrokerStorageRequest.mapFields(pick(["ClusterArn"])),
      payload: UpdateBrokerStorageRequest.mapFields(
        pick(["targetBrokerEBSVolumeInfo", "currentVersion"]),
      ),
    },
    input: UpdateBrokerStorageRequest,
    output: UpdateBrokerStorageResponseContent,
    errors: [
      kafkaErrorBadRequestException,
      kafkaErrorForbiddenException,
      kafkaErrorInternalServerErrorException,
      kafkaErrorServiceUnavailableException,
      kafkaErrorUnauthorizedException,
    ],
  }) as const;

const updateBrokerTypeOperation = () =>
  ({
    name: "UpdateBrokerType",
    method: "PUT",
    path: "/v1/clusters/:ClusterArn/nodes/type",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateBrokerTypeRequest.mapFields(pick(["ClusterArn"])),
      payload: UpdateBrokerTypeRequest.mapFields(
        pick(["topicReassignment", "currentVersion", "targetInstanceType"]),
      ),
    },
    input: UpdateBrokerTypeRequest,
    output: UpdateBrokerTypeResponseContent,
    errors: [
      kafkaErrorBadRequestException,
      kafkaErrorForbiddenException,
      kafkaErrorInternalServerErrorException,
      kafkaErrorNotFoundException,
      kafkaErrorServiceUnavailableException,
      kafkaErrorTooManyRequestsException,
      kafkaErrorUnauthorizedException,
    ],
  }) as const;

const updateChannelOperation = () =>
  ({
    name: "UpdateChannel",
    method: "PUT",
    path: "/v1/clusters/:ClusterArn/channels/:ChannelArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateChannelRequest.mapFields(
        pick(["ClusterArn", "ChannelArn"]),
      ),
      payload: UpdateChannelRequest.mapFields(
        pick(["s3DestinationUpdate", "icebergDestinationUpdate"]),
      ),
    },
    input: UpdateChannelRequest,
    output: UpdateChannelResponseContent,
    errors: [
      kafkaErrorBadRequestException,
      kafkaErrorForbiddenException,
      kafkaErrorInternalServerErrorException,
      kafkaErrorNotFoundException,
      kafkaErrorServiceUnavailableException,
      kafkaErrorTooManyRequestsException,
      kafkaErrorUnauthorizedException,
    ],
  }) as const;

const updateClusterConfigurationOperation = () =>
  ({
    name: "UpdateClusterConfiguration",
    method: "PUT",
    path: "/v1/clusters/:ClusterArn/configuration",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateClusterConfigurationRequest.mapFields(pick(["ClusterArn"])),
      payload: UpdateClusterConfigurationRequest.mapFields(
        pick(["currentVersion", "configurationInfo"]),
      ),
    },
    input: UpdateClusterConfigurationRequest,
    output: UpdateClusterConfigurationResponseContent,
    errors: [
      kafkaErrorBadRequestException,
      kafkaErrorForbiddenException,
      kafkaErrorInternalServerErrorException,
      kafkaErrorNotFoundException,
      kafkaErrorServiceUnavailableException,
      kafkaErrorUnauthorizedException,
    ],
  }) as const;

const updateClusterKafkaVersionOperation = () =>
  ({
    name: "UpdateClusterKafkaVersion",
    method: "PUT",
    path: "/v1/clusters/:ClusterArn/version",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateClusterKafkaVersionRequest.mapFields(pick(["ClusterArn"])),
      payload: UpdateClusterKafkaVersionRequest.mapFields(
        pick(["targetKafkaVersion", "currentVersion", "configurationInfo"]),
      ),
    },
    input: UpdateClusterKafkaVersionRequest,
    output: UpdateClusterKafkaVersionResponseContent,
    errors: [
      kafkaErrorBadRequestException,
      kafkaErrorForbiddenException,
      kafkaErrorInternalServerErrorException,
      kafkaErrorNotFoundException,
      kafkaErrorServiceUnavailableException,
      kafkaErrorTooManyRequestsException,
      kafkaErrorUnauthorizedException,
    ],
  }) as const;

const updateConfigurationOperation = () =>
  ({
    name: "UpdateConfiguration",
    method: "PUT",
    path: "/v1/configurations/:Arn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateConfigurationRequest.mapFields(pick(["Arn"])),
      payload: UpdateConfigurationRequest.mapFields(
        pick(["description", "serverProperties"]),
      ),
    },
    input: UpdateConfigurationRequest,
    output: UpdateConfigurationResponseContent,
    errors: [
      kafkaErrorBadRequestException,
      kafkaErrorForbiddenException,
      kafkaErrorInternalServerErrorException,
      kafkaErrorNotFoundException,
      kafkaErrorServiceUnavailableException,
      kafkaErrorUnauthorizedException,
    ],
  }) as const;

const updateConnectivityOperation = () =>
  ({
    name: "UpdateConnectivity",
    method: "PUT",
    path: "/v1/clusters/:ClusterArn/connectivity",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateConnectivityRequest.mapFields(pick(["ClusterArn"])),
      payload: UpdateConnectivityRequest.mapFields(
        pick(["connectivityInfo", "currentVersion", "zookeeperAccess"]),
      ),
    },
    input: UpdateConnectivityRequest,
    output: UpdateConnectivityResponseContent,
    errors: [
      kafkaErrorBadRequestException,
      kafkaErrorForbiddenException,
      kafkaErrorInternalServerErrorException,
      kafkaErrorNotFoundException,
      kafkaErrorServiceUnavailableException,
      kafkaErrorUnauthorizedException,
    ],
  }) as const;

const updateMonitoringOperation = () =>
  ({
    name: "UpdateMonitoring",
    method: "PUT",
    path: "/v1/clusters/:ClusterArn/monitoring",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateMonitoringRequest.mapFields(pick(["ClusterArn"])),
      payload: UpdateMonitoringRequest.mapFields(
        pick([
          "enhancedMonitoring",
          "currentVersion",
          "openMonitoring",
          "loggingInfo",
        ]),
      ),
    },
    input: UpdateMonitoringRequest,
    output: UpdateMonitoringResponseContent,
    errors: [
      kafkaErrorBadRequestException,
      kafkaErrorForbiddenException,
      kafkaErrorInternalServerErrorException,
      kafkaErrorServiceUnavailableException,
      kafkaErrorUnauthorizedException,
    ],
  }) as const;

const updateRebalancingOperation = () =>
  ({
    name: "UpdateRebalancing",
    method: "PUT",
    path: "/v1/clusters/:ClusterArn/rebalancing",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateRebalancingRequest.mapFields(pick(["ClusterArn"])),
      payload: UpdateRebalancingRequest.mapFields(
        pick(["rebalancing", "currentVersion"]),
      ),
    },
    input: UpdateRebalancingRequest,
    output: UpdateRebalancingResponseContent,
    errors: [
      kafkaErrorBadRequestException,
      kafkaErrorForbiddenException,
      kafkaErrorInternalServerErrorException,
      kafkaErrorNotFoundException,
      kafkaErrorServiceUnavailableException,
      kafkaErrorTooManyRequestsException,
      kafkaErrorUnauthorizedException,
    ],
  }) as const;

const updateReplicationInfoOperation = () =>
  ({
    name: "UpdateReplicationInfo",
    method: "PUT",
    path: "/replication/v1/replicators/:ReplicatorArn/replication-info",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateReplicationInfoRequest.mapFields(pick(["ReplicatorArn"])),
      payload: UpdateReplicationInfoRequest.mapFields(
        pick([
          "consumerGroupReplication",
          "targetKafkaClusterId",
          "topicReplication",
          "sourceKafkaClusterArn",
          "currentVersion",
          "targetKafkaClusterArn",
          "sourceKafkaClusterId",
          "logDelivery",
        ]),
      ),
    },
    input: UpdateReplicationInfoRequest,
    output: UpdateReplicationInfoResponseContent,
    errors: [
      kafkaErrorBadRequestException,
      kafkaErrorForbiddenException,
      kafkaErrorInternalServerErrorException,
      kafkaErrorNotFoundException,
      kafkaErrorServiceUnavailableException,
      kafkaErrorTooManyRequestsException,
      kafkaErrorUnauthorizedException,
    ],
  }) as const;

const updateSecurityOperation = () =>
  ({
    name: "UpdateSecurity",
    method: "PATCH",
    path: "/v1/clusters/:ClusterArn/security",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateSecurityRequest.mapFields(pick(["ClusterArn"])),
      payload: UpdateSecurityRequest.mapFields(
        pick(["encryptionInfo", "currentVersion", "clientAuthentication"]),
      ),
    },
    input: UpdateSecurityRequest,
    output: UpdateSecurityResponseContent,
    errors: [
      kafkaErrorBadRequestException,
      kafkaErrorForbiddenException,
      kafkaErrorInternalServerErrorException,
      kafkaErrorNotFoundException,
      kafkaErrorServiceUnavailableException,
      kafkaErrorTooManyRequestsException,
      kafkaErrorUnauthorizedException,
    ],
  }) as const;

const updateStorageOperation = () =>
  ({
    name: "UpdateStorage",
    method: "PUT",
    path: "/v1/clusters/:ClusterArn/storage",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateStorageRequest.mapFields(pick(["ClusterArn"])),
      payload: UpdateStorageRequest.mapFields(
        pick([
          "currentVersion",
          "volumeSizeGB",
          "provisionedThroughput",
          "storageMode",
        ]),
      ),
    },
    input: UpdateStorageRequest,
    output: UpdateStorageResponseContent,
    errors: [
      kafkaErrorBadRequestException,
      kafkaErrorForbiddenException,
      kafkaErrorInternalServerErrorException,
      kafkaErrorNotFoundException,
      kafkaErrorServiceUnavailableException,
      kafkaErrorTooManyRequestsException,
      kafkaErrorUnauthorizedException,
    ],
  }) as const;

const updateTopicOperation = () =>
  ({
    name: "UpdateTopic",
    method: "PUT",
    path: "/v1/clusters/:ClusterArn/topics/:TopicName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateTopicRequest.mapFields(pick(["ClusterArn", "TopicName"])),
      payload: UpdateTopicRequest.mapFields(
        pick(["configs", "partitionCount"]),
      ),
    },
    input: UpdateTopicRequest,
    output: UpdateTopicResponseContent,
    errors: [
      kafkaErrorBadRequestException,
      kafkaErrorClusterConnectivityException,
      kafkaErrorControllerMovedException,
      kafkaErrorForbiddenException,
      kafkaErrorGroupSubscribedToTopicException,
      kafkaErrorInternalServerErrorException,
      kafkaErrorKafkaRequestException,
      kafkaErrorKafkaTimeoutException,
      kafkaErrorNotControllerException,
      kafkaErrorNotFoundException,
      kafkaErrorReassignmentInProgressException,
      kafkaErrorServiceUnavailableException,
      kafkaErrorUnauthorizedException,
      kafkaErrorUnknownTopicOrPartitionException,
    ],
  }) as const;

/** Associates one or more Scram Secrets with an Amazon MSK cluster. */
export const makeBatchAssociateScramSecret = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(batchAssociateScramSecretOperation()),
  );

/** Disassociates one or more Scram Secrets from an Amazon MSK cluster. */
export const makeBatchDisassociateScramSecret = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(batchDisassociateScramSecretOperation()),
  );

/** Creates a new assessment for the specified cluster. Kicks off an asynchronous scan. */
export const makeCreateAssessment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(createAssessmentOperation()),
  );

/** Creates a Channel that streams records from an Amazon MSK Express cluster topic to Amazon S3 or Apache Iceberg. */
export const makeCreateChannel = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(createChannelOperation()),
  );

/** Creates a new MSK cluster. */
export const makeCreateCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(createClusterOperation()),
  );

/** Creates a new MSK cluster. */
export const makeCreateClusterV2 = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(createClusterV2Operation()),
  );

/** Creates a new MSK configuration. */
export const makeCreateConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(createConfigurationOperation()),
  );

/** Creates the replicator. */
export const makeCreateReplicator = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(createReplicatorOperation()),
  );

/** Creates a topic in the specified MSK cluster. */
export const makeCreateTopic = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(createTopicOperation()),
  );

/** Creates a new MSK VPC connection. */
export const makeCreateVpcConnection = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(createVpcConnectionOperation()),
  );

/** Deletes an assessment and its findings. Frees one slot against the cluster's assessment quota. */
export const makeDeleteAssessment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(deleteAssessmentOperation()),
  );

/** Deletes the channel specified by channelArn from the cluster specified by clusterArn. The channel transitions through DELETING and is removed when the asynchronous delete completes. */
export const makeDeleteChannel = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(deleteChannelOperation()),
  );

/** Deletes the MSK cluster specified by the Amazon Resource Name (ARN) in the request. */
export const makeDeleteCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(deleteClusterOperation()),
  );

/** Deletes the MSK cluster policy specified by the Amazon Resource Name (ARN) in the request. Success means AWS accepted the request. */
export const makeDeleteClusterPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(deleteClusterPolicyOperation()),
  );

/** Deletes an MSK Configuration. */
export const makeDeleteConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(deleteConfigurationOperation()),
  );

/** Deletes a replicator. */
export const makeDeleteReplicator = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(deleteReplicatorOperation()),
  );

/** Deletes a topic in the specified MSK cluster. */
export const makeDeleteTopic = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(deleteTopicOperation()),
  );

/** Deletes a MSK VPC connection. */
export const makeDeleteVpcConnection = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(deleteVpcConnectionOperation()),
  );

/** Returns the status and summary of an assessment. */
export const makeDescribeAssessment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(describeAssessmentOperation()),
  );

/** Returns the current configuration and state of a channel. */
export const makeDescribeChannel = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(describeChannelOperation()),
  );

/** Returns a description of the MSK cluster whose Amazon Resource Name (ARN) is specified in the request. */
export const makeDescribeCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(describeClusterOperation()),
  );

/** Returns a description of the cluster operation specified by the ARN. */
export const makeDescribeClusterOperation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(describeClusterOperationOperation()),
  );

/** Returns a description of the cluster operation specified by the ARN. */
export const makeDescribeClusterOperationV2 = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(describeClusterOperationV2Operation()),
  );

/** Returns a description of the MSK cluster whose Amazon Resource Name (ARN) is specified in the request. */
export const makeDescribeClusterV2 = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(describeClusterV2Operation()),
  );

/** Returns a description of this MSK configuration. */
export const makeDescribeConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(describeConfigurationOperation()),
  );

/** Returns a description of this revision of the configuration. */
export const makeDescribeConfigurationRevision = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(describeConfigurationRevisionOperation()),
  );

/** Describes a replicator. */
export const makeDescribeReplicator = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(describeReplicatorOperation()),
  );

/** Returns topic details of this topic on a MSK cluster. */
export const makeDescribeTopic = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(describeTopicOperation()),
  );

/** Returns partition details of this topic on a MSK cluster. This call returns one page. Use describeTopicPartitionsPages to read subsequent pages. */
export const makeDescribeTopicPartitions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(describeTopicPartitionsOperation()),
  );

/** Returns the status and progress of a topic reassignment operation. */
export const makeDescribeTopicReassignment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(describeTopicReassignmentOperation()),
  );

/** Returns a description of this MSK VPC connection. */
export const makeDescribeVpcConnection = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(describeVpcConnectionOperation()),
  );

/** A list of brokers that a client application can use to bootstrap. This list doesn't necessarily include all of the brokers in the cluster. The following Python 3.6 example shows how you can use the Amazon Resource Name (ARN) of a cluster to get its bootstrap brokers. If you don't know the ARN of your cluster, you can use the ListClusters operation to get the ARNs of all the clusters in this account and Region. */
export const makeGetBootstrapBrokers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(getBootstrapBrokersOperation()),
  );

/** Get the MSK cluster policy specified by the Amazon Resource Name (ARN) in the request. */
export const makeGetClusterPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(getClusterPolicyOperation()),
  );

/** Gets the Apache Kafka versions to which you can update the MSK cluster. */
export const makeGetCompatibleKafkaVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(getCompatibleKafkaVersionsOperation()),
  );

/** Returns the findings for a completed assessment. Paginated. This call returns one page. Use listAssessmentFindingsPages to read subsequent pages. */
export const makeListAssessmentFindings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(listAssessmentFindingsOperation()),
  );

/** Returns a list of assessments for the specified cluster. Optionally filterable by assessment type. This call returns one page. Use listAssessmentsPages to read subsequent pages. */
export const makeListAssessments = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(listAssessmentsOperation()),
  );

/** Returns the list of channels in a cluster. */
export const makeListChannels = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(listChannelsOperation()),
  );

/** Returns a list of all the VPC connections in this Region. This call returns one page. Use listClientVpcConnectionsPages to read subsequent pages. */
export const makeListClientVpcConnections = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(listClientVpcConnectionsOperation()),
  );

/** Returns a list of all the operations that have been performed on the specified MSK cluster. This call returns one page. Use listClusterOperationsPages to read subsequent pages. */
export const makeListClusterOperations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(listClusterOperationsOperation()),
  );

/** Returns a list of all the operations that have been performed on the specified MSK cluster. This call returns one page. Use listClusterOperationsV2Pages to read subsequent pages. */
export const makeListClusterOperationsV2 = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(listClusterOperationsV2Operation()),
  );

/** Returns a list of all the MSK clusters in the current Region. This call returns one page. Use listClustersPages to read subsequent pages. */
export const makeListClusters = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(listClustersOperation()),
  );

/** Returns a list of all the MSK clusters in the current Region. This call returns one page. Use listClustersV2Pages to read subsequent pages. */
export const makeListClustersV2 = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(listClustersV2Operation()),
  );

/** Returns a list of all the MSK configurations in this Region. This call returns one page. Use listConfigurationRevisionsPages to read subsequent pages. */
export const makeListConfigurationRevisions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(listConfigurationRevisionsOperation()),
  );

/** Returns a list of all the MSK configurations in this Region. This call returns one page. Use listConfigurationsPages to read subsequent pages. */
export const makeListConfigurations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(listConfigurationsOperation()),
  );

/** Returns a list of Apache Kafka versions. This call returns one page. Use listKafkaVersionsPages to read subsequent pages. */
export const makeListKafkaVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(listKafkaVersionsOperation()),
  );

/** Returns a list of the broker nodes in the cluster. This call returns one page. Use listNodesPages to read subsequent pages. */
export const makeListNodes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(listNodesOperation()),
  );

/** Lists the replicators. This call returns one page. Use listReplicatorsPages to read subsequent pages. */
export const makeListReplicators = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(listReplicatorsOperation()),
  );

/** Returns a list of the Scram Secrets associated with an Amazon MSK cluster. This call returns one page. Use listScramSecretsPages to read subsequent pages. */
export const makeListScramSecrets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(listScramSecretsOperation()),
  );

/** Returns a list of the tags associated with the specified resource. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(listTagsForResourceOperation()),
  );

/** Lists topic reassignment operations for a cluster. This call returns one page. Use listTopicReassignmentsPages to read subsequent pages. */
export const makeListTopicReassignments = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(listTopicReassignmentsOperation()),
  );

/** List topics in a MSK cluster. This call returns one page. Use listTopicsPages to read subsequent pages. */
export const makeListTopics = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(listTopicsOperation()),
  );

/** Returns a list of all the VPC connections in this Region. This call returns one page. Use listVpcConnectionsPages to read subsequent pages. */
export const makeListVpcConnections = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(listVpcConnectionsOperation()),
  );

/** Creates or updates the MSK cluster policy specified by the cluster Amazon Resource Name (ARN) in the request. */
export const makePutClusterPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(putClusterPolicyOperation()),
  );

/** Reboots brokers. */
export const makeRebootBroker = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(rebootBrokerOperation()),
  );

/** Returns empty response. Success means AWS accepted the request. */
export const makeRejectClientVpcConnection = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(rejectClientVpcConnectionOperation()),
  );

/** Initiates topic partition reassignment between broker types in a mixed-mode cluster. */
export const makeStartTopicReassignment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(startTopicReassignmentOperation()),
  );

/** Stops an active topic reassignment operation. */
export const makeStopTopicReassignment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(stopTopicReassignmentOperation()),
  );

/** Adds tags to the specified MSK resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(tagResourceOperation()),
  );

/** Removes the tags associated with the keys that are provided in the query. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(untagResourceOperation()),
  );

/** Updates the number of broker nodes in the cluster. */
export const makeUpdateBrokerCount = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(updateBrokerCountOperation()),
  );

/** Updates the EBS storage associated with MSK brokers. */
export const makeUpdateBrokerStorage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(updateBrokerStorageOperation()),
  );

/** Updates EC2 instance type. */
export const makeUpdateBrokerType = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(updateBrokerTypeOperation()),
  );

/** Updates the destination configuration of an existing channel. Exactly one of icebergDestinationUpdate or s3DestinationUpdate must be supplied. */
export const makeUpdateChannel = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(updateChannelOperation()),
  );

/** Updates the cluster with the configuration that is specified in the request body. */
export const makeUpdateClusterConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(updateClusterConfigurationOperation()),
  );

/** Updates the Apache Kafka version for the cluster. */
export const makeUpdateClusterKafkaVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(updateClusterKafkaVersionOperation()),
  );

/** Updates an MSK configuration. */
export const makeUpdateConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(updateConfigurationOperation()),
  );

/** Updates the cluster's connectivity configuration. */
export const makeUpdateConnectivity = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(updateConnectivityOperation()),
  );

/** Updates the monitoring settings for the cluster. You can use this operation to specify which Apache Kafka metrics you want Amazon MSK to send to Amazon CloudWatch. You can also specify settings for open monitoring with Prometheus. */
export const makeUpdateMonitoring = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(updateMonitoringOperation()),
  );

/** Use this resource to update the intelligent rebalancing status of an Amazon MSK Provisioned cluster with Express brokers. */
export const makeUpdateRebalancing = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(updateRebalancingOperation()),
  );

/** Updates replication info of a replicator. */
export const makeUpdateReplicationInfo = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(updateReplicationInfoOperation()),
  );

/** Updates the security settings for the cluster. You can use this operation to specify encryption and authentication on existing clusters. */
export const makeUpdateSecurity = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(updateSecurityOperation()),
  );

/** Updates cluster broker volume size (or) sets cluster storage mode to TIERED. */
export const makeUpdateStorage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(updateStorageOperation()),
  );

/** Updates the configuration of the specified topic. */
export const makeUpdateTopic = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(updateTopicOperation()),
  );

/** The makeKafkaClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeKafkaClient = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(kafkaService);
  const bindOperationPages = aws.bindOperationPages(kafkaService);
  const describeTopicPartitionsOperationDefinition =
    describeTopicPartitionsOperation();
  const listAssessmentFindingsOperationDefinition =
    listAssessmentFindingsOperation();
  const listAssessmentsOperationDefinition = listAssessmentsOperation();
  const listClientVpcConnectionsOperationDefinition =
    listClientVpcConnectionsOperation();
  const listClusterOperationsOperationDefinition =
    listClusterOperationsOperation();
  const listClusterOperationsV2OperationDefinition =
    listClusterOperationsV2Operation();
  const listClustersOperationDefinition = listClustersOperation();
  const listClustersV2OperationDefinition = listClustersV2Operation();
  const listConfigurationRevisionsOperationDefinition =
    listConfigurationRevisionsOperation();
  const listConfigurationsOperationDefinition = listConfigurationsOperation();
  const listKafkaVersionsOperationDefinition = listKafkaVersionsOperation();
  const listNodesOperationDefinition = listNodesOperation();
  const listReplicatorsOperationDefinition = listReplicatorsOperation();
  const listScramSecretsOperationDefinition = listScramSecretsOperation();
  const listTopicReassignmentsOperationDefinition =
    listTopicReassignmentsOperation();
  const listTopicsOperationDefinition = listTopicsOperation();
  const listVpcConnectionsOperationDefinition = listVpcConnectionsOperation();
  return {
    /** Associates one or more Scram Secrets with an Amazon MSK cluster. */
    batchAssociateScramSecret: bindOperation(
      batchAssociateScramSecretOperation(),
    ),
    /** Disassociates one or more Scram Secrets from an Amazon MSK cluster. */
    batchDisassociateScramSecret: bindOperation(
      batchDisassociateScramSecretOperation(),
    ),
    /** Creates a new assessment for the specified cluster. Kicks off an asynchronous scan. */
    createAssessment: bindOperation(createAssessmentOperation()),
    /** Creates a Channel that streams records from an Amazon MSK Express cluster topic to Amazon S3 or Apache Iceberg. */
    createChannel: bindOperation(createChannelOperation()),
    /** Creates a new MSK cluster. */
    createCluster: bindOperation(createClusterOperation()),
    /** Creates a new MSK cluster. */
    createClusterV2: bindOperation(createClusterV2Operation()),
    /** Creates a new MSK configuration. */
    createConfiguration: bindOperation(createConfigurationOperation()),
    /** Creates the replicator. */
    createReplicator: bindOperation(createReplicatorOperation()),
    /** Creates a topic in the specified MSK cluster. */
    createTopic: bindOperation(createTopicOperation()),
    /** Creates a new MSK VPC connection. */
    createVpcConnection: bindOperation(createVpcConnectionOperation()),
    /** Deletes an assessment and its findings. Frees one slot against the cluster's assessment quota. */
    deleteAssessment: bindOperation(deleteAssessmentOperation()),
    /** Deletes the channel specified by channelArn from the cluster specified by clusterArn. The channel transitions through DELETING and is removed when the asynchronous delete completes. */
    deleteChannel: bindOperation(deleteChannelOperation()),
    /** Deletes the MSK cluster specified by the Amazon Resource Name (ARN) in the request. */
    deleteCluster: bindOperation(deleteClusterOperation()),
    /** Deletes the MSK cluster policy specified by the Amazon Resource Name (ARN) in the request. Success means AWS accepted the request. */
    deleteClusterPolicy: bindOperation(deleteClusterPolicyOperation()),
    /** Deletes an MSK Configuration. */
    deleteConfiguration: bindOperation(deleteConfigurationOperation()),
    /** Deletes a replicator. */
    deleteReplicator: bindOperation(deleteReplicatorOperation()),
    /** Deletes a topic in the specified MSK cluster. */
    deleteTopic: bindOperation(deleteTopicOperation()),
    /** Deletes a MSK VPC connection. */
    deleteVpcConnection: bindOperation(deleteVpcConnectionOperation()),
    /** Returns the status and summary of an assessment. */
    describeAssessment: bindOperation(describeAssessmentOperation()),
    /** Returns the current configuration and state of a channel. */
    describeChannel: bindOperation(describeChannelOperation()),
    /** Returns a description of the MSK cluster whose Amazon Resource Name (ARN) is specified in the request. */
    describeCluster: bindOperation(describeClusterOperation()),
    /** Returns a description of the cluster operation specified by the ARN. */
    describeClusterOperation: bindOperation(
      describeClusterOperationOperation(),
    ),
    /** Returns a description of the cluster operation specified by the ARN. */
    describeClusterOperationV2: bindOperation(
      describeClusterOperationV2Operation(),
    ),
    /** Returns a description of the MSK cluster whose Amazon Resource Name (ARN) is specified in the request. */
    describeClusterV2: bindOperation(describeClusterV2Operation()),
    /** Returns a description of this MSK configuration. */
    describeConfiguration: bindOperation(describeConfigurationOperation()),
    /** Returns a description of this revision of the configuration. */
    describeConfigurationRevision: bindOperation(
      describeConfigurationRevisionOperation(),
    ),
    /** Describes a replicator. */
    describeReplicator: bindOperation(describeReplicatorOperation()),
    /** Returns topic details of this topic on a MSK cluster. */
    describeTopic: bindOperation(describeTopicOperation()),
    /** Returns partition details of this topic on a MSK cluster. This call returns one page. Use describeTopicPartitionsPages to read subsequent pages. */
    describeTopicPartitions: bindOperation(
      describeTopicPartitionsOperationDefinition,
    ),
    /** Returns the status and progress of a topic reassignment operation. */
    describeTopicReassignment: bindOperation(
      describeTopicReassignmentOperation(),
    ),
    /** Returns a description of this MSK VPC connection. */
    describeVpcConnection: bindOperation(describeVpcConnectionOperation()),
    /** A list of brokers that a client application can use to bootstrap. This list doesn't necessarily include all of the brokers in the cluster. The following Python 3.6 example shows how you can use the Amazon Resource Name (ARN) of a cluster to get its bootstrap brokers. If you don't know the ARN of your cluster, you can use the ListClusters operation to get the ARNs of all the clusters in this account and Region. */
    getBootstrapBrokers: bindOperation(getBootstrapBrokersOperation()),
    /** Get the MSK cluster policy specified by the Amazon Resource Name (ARN) in the request. */
    getClusterPolicy: bindOperation(getClusterPolicyOperation()),
    /** Gets the Apache Kafka versions to which you can update the MSK cluster. */
    getCompatibleKafkaVersions: bindOperation(
      getCompatibleKafkaVersionsOperation(),
    ),
    /** Returns the findings for a completed assessment. Paginated. This call returns one page. Use listAssessmentFindingsPages to read subsequent pages. */
    listAssessmentFindings: bindOperation(
      listAssessmentFindingsOperationDefinition,
    ),
    /** Returns a list of assessments for the specified cluster. Optionally filterable by assessment type. This call returns one page. Use listAssessmentsPages to read subsequent pages. */
    listAssessments: bindOperation(listAssessmentsOperationDefinition),
    /** Returns the list of channels in a cluster. */
    listChannels: bindOperation(listChannelsOperation()),
    /** Returns a list of all the VPC connections in this Region. This call returns one page. Use listClientVpcConnectionsPages to read subsequent pages. */
    listClientVpcConnections: bindOperation(
      listClientVpcConnectionsOperationDefinition,
    ),
    /** Returns a list of all the operations that have been performed on the specified MSK cluster. This call returns one page. Use listClusterOperationsPages to read subsequent pages. */
    listClusterOperations: bindOperation(
      listClusterOperationsOperationDefinition,
    ),
    /** Returns a list of all the operations that have been performed on the specified MSK cluster. This call returns one page. Use listClusterOperationsV2Pages to read subsequent pages. */
    listClusterOperationsV2: bindOperation(
      listClusterOperationsV2OperationDefinition,
    ),
    /** Returns a list of all the MSK clusters in the current Region. This call returns one page. Use listClustersPages to read subsequent pages. */
    listClusters: bindOperation(listClustersOperationDefinition),
    /** Returns a list of all the MSK clusters in the current Region. This call returns one page. Use listClustersV2Pages to read subsequent pages. */
    listClustersV2: bindOperation(listClustersV2OperationDefinition),
    /** Returns a list of all the MSK configurations in this Region. This call returns one page. Use listConfigurationRevisionsPages to read subsequent pages. */
    listConfigurationRevisions: bindOperation(
      listConfigurationRevisionsOperationDefinition,
    ),
    /** Returns a list of all the MSK configurations in this Region. This call returns one page. Use listConfigurationsPages to read subsequent pages. */
    listConfigurations: bindOperation(listConfigurationsOperationDefinition),
    /** Returns a list of Apache Kafka versions. This call returns one page. Use listKafkaVersionsPages to read subsequent pages. */
    listKafkaVersions: bindOperation(listKafkaVersionsOperationDefinition),
    /** Returns a list of the broker nodes in the cluster. This call returns one page. Use listNodesPages to read subsequent pages. */
    listNodes: bindOperation(listNodesOperationDefinition),
    /** Lists the replicators. This call returns one page. Use listReplicatorsPages to read subsequent pages. */
    listReplicators: bindOperation(listReplicatorsOperationDefinition),
    /** Returns a list of the Scram Secrets associated with an Amazon MSK cluster. This call returns one page. Use listScramSecretsPages to read subsequent pages. */
    listScramSecrets: bindOperation(listScramSecretsOperationDefinition),
    /** Returns a list of the tags associated with the specified resource. */
    listTagsForResource: bindOperation(listTagsForResourceOperation()),
    /** Lists topic reassignment operations for a cluster. This call returns one page. Use listTopicReassignmentsPages to read subsequent pages. */
    listTopicReassignments: bindOperation(
      listTopicReassignmentsOperationDefinition,
    ),
    /** List topics in a MSK cluster. This call returns one page. Use listTopicsPages to read subsequent pages. */
    listTopics: bindOperation(listTopicsOperationDefinition),
    /** Returns a list of all the VPC connections in this Region. This call returns one page. Use listVpcConnectionsPages to read subsequent pages. */
    listVpcConnections: bindOperation(listVpcConnectionsOperationDefinition),
    /** Creates or updates the MSK cluster policy specified by the cluster Amazon Resource Name (ARN) in the request. */
    putClusterPolicy: bindOperation(putClusterPolicyOperation()),
    /** Reboots brokers. */
    rebootBroker: bindOperation(rebootBrokerOperation()),
    /** Returns empty response. Success means AWS accepted the request. */
    rejectClientVpcConnection: bindOperation(
      rejectClientVpcConnectionOperation(),
    ),
    /** Initiates topic partition reassignment between broker types in a mixed-mode cluster. */
    startTopicReassignment: bindOperation(startTopicReassignmentOperation()),
    /** Stops an active topic reassignment operation. */
    stopTopicReassignment: bindOperation(stopTopicReassignmentOperation()),
    /** Adds tags to the specified MSK resource. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation()),
    /** Removes the tags associated with the keys that are provided in the query. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation()),
    /** Updates the number of broker nodes in the cluster. */
    updateBrokerCount: bindOperation(updateBrokerCountOperation()),
    /** Updates the EBS storage associated with MSK brokers. */
    updateBrokerStorage: bindOperation(updateBrokerStorageOperation()),
    /** Updates EC2 instance type. */
    updateBrokerType: bindOperation(updateBrokerTypeOperation()),
    /** Updates the destination configuration of an existing channel. Exactly one of icebergDestinationUpdate or s3DestinationUpdate must be supplied. */
    updateChannel: bindOperation(updateChannelOperation()),
    /** Updates the cluster with the configuration that is specified in the request body. */
    updateClusterConfiguration: bindOperation(
      updateClusterConfigurationOperation(),
    ),
    /** Updates the Apache Kafka version for the cluster. */
    updateClusterKafkaVersion: bindOperation(
      updateClusterKafkaVersionOperation(),
    ),
    /** Updates an MSK configuration. */
    updateConfiguration: bindOperation(updateConfigurationOperation()),
    /** Updates the cluster's connectivity configuration. */
    updateConnectivity: bindOperation(updateConnectivityOperation()),
    /** Updates the monitoring settings for the cluster. You can use this operation to specify which Apache Kafka metrics you want Amazon MSK to send to Amazon CloudWatch. You can also specify settings for open monitoring with Prometheus. */
    updateMonitoring: bindOperation(updateMonitoringOperation()),
    /** Use this resource to update the intelligent rebalancing status of an Amazon MSK Provisioned cluster with Express brokers. */
    updateRebalancing: bindOperation(updateRebalancingOperation()),
    /** Updates replication info of a replicator. */
    updateReplicationInfo: bindOperation(updateReplicationInfoOperation()),
    /** Updates the security settings for the cluster. You can use this operation to specify encryption and authentication on existing clusters. */
    updateSecurity: bindOperation(updateSecurityOperation()),
    /** Updates cluster broker volume size (or) sets cluster storage mode to TIERED. */
    updateStorage: bindOperation(updateStorageOperation()),
    /** Updates the configuration of the specified topic. */
    updateTopic: bindOperation(updateTopicOperation()),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeTopicPartitionsPages: bindOperationPages(
      describeTopicPartitionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAssessmentFindingsPages: bindOperationPages(
      listAssessmentFindingsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAssessmentsPages: bindOperationPages(
      listAssessmentsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listClientVpcConnectionsPages: bindOperationPages(
      listClientVpcConnectionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listClusterOperationsPages: bindOperationPages(
      listClusterOperationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listClusterOperationsV2Pages: bindOperationPages(
      listClusterOperationsV2OperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listClustersPages: bindOperationPages(listClustersOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listClustersV2Pages: bindOperationPages(listClustersV2OperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listConfigurationRevisionsPages: bindOperationPages(
      listConfigurationRevisionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listConfigurationsPages: bindOperationPages(
      listConfigurationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listKafkaVersionsPages: bindOperationPages(
      listKafkaVersionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listNodesPages: bindOperationPages(listNodesOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listReplicatorsPages: bindOperationPages(
      listReplicatorsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listScramSecretsPages: bindOperationPages(
      listScramSecretsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listTopicReassignmentsPages: bindOperationPages(
      listTopicReassignmentsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listTopicsPages: bindOperationPages(listTopicsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listVpcConnectionsPages: bindOperationPages(
      listVpcConnectionsOperationDefinition,
    ),
  };
});
