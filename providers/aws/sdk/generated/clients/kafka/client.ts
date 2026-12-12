import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { Empty as HttpApiSchema_Empty } from "effect/http-api/HttpApiSchema";
import { encodeKeys as FxSchema_encodeKeys } from "effect/Schema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  BadRequestException as Schemas_BadRequestException,
  BatchAssociateScramSecretRequest as Schemas_BatchAssociateScramSecretRequest,
  BatchAssociateScramSecretResponseContent as Schemas_BatchAssociateScramSecretResponseContent,
  BatchDisassociateScramSecretRequest as Schemas_BatchDisassociateScramSecretRequest,
  BatchDisassociateScramSecretResponseContent as Schemas_BatchDisassociateScramSecretResponseContent,
  ClusterConnectivityException as Schemas_ClusterConnectivityException,
  ConflictException as Schemas_ConflictException,
  ControllerMovedException as Schemas_ControllerMovedException,
  CreateChannelRequest as Schemas_CreateChannelRequest,
  CreateChannelResponseContent as Schemas_CreateChannelResponseContent,
  CreateClusterRequest as Schemas_CreateClusterRequest,
  CreateClusterResponseContent as Schemas_CreateClusterResponseContent,
  CreateClusterV2Request as Schemas_CreateClusterV2Request,
  CreateClusterV2ResponseContent as Schemas_CreateClusterV2ResponseContent,
  CreateConfigurationRequest as Schemas_CreateConfigurationRequest,
  CreateConfigurationResponseContent as Schemas_CreateConfigurationResponseContent,
  CreateReplicatorRequest as Schemas_CreateReplicatorRequest,
  CreateReplicatorResponseContent as Schemas_CreateReplicatorResponseContent,
  CreateTopicRequest as Schemas_CreateTopicRequest,
  CreateTopicResponseContent as Schemas_CreateTopicResponseContent,
  CreateVpcConnectionRequest as Schemas_CreateVpcConnectionRequest,
  CreateVpcConnectionResponseContent as Schemas_CreateVpcConnectionResponseContent,
  DeleteChannelRequest as Schemas_DeleteChannelRequest,
  DeleteChannelResponseContent as Schemas_DeleteChannelResponseContent,
  DeleteClusterPolicyRequest as Schemas_DeleteClusterPolicyRequest,
  DeleteClusterRequest as Schemas_DeleteClusterRequest,
  DeleteClusterResponseContent as Schemas_DeleteClusterResponseContent,
  DeleteConfigurationRequest as Schemas_DeleteConfigurationRequest,
  DeleteConfigurationResponseContent as Schemas_DeleteConfigurationResponseContent,
  DeleteReplicatorRequest as Schemas_DeleteReplicatorRequest,
  DeleteReplicatorResponseContent as Schemas_DeleteReplicatorResponseContent,
  DeleteTopicRequest as Schemas_DeleteTopicRequest,
  DeleteTopicResponseContent as Schemas_DeleteTopicResponseContent,
  DeleteVpcConnectionRequest as Schemas_DeleteVpcConnectionRequest,
  DeleteVpcConnectionResponseContent as Schemas_DeleteVpcConnectionResponseContent,
  DescribeChannelRequest as Schemas_DescribeChannelRequest,
  DescribeChannelResponseContent as Schemas_DescribeChannelResponseContent,
  DescribeClusterOperationRequest as Schemas_DescribeClusterOperationRequest,
  DescribeClusterOperationResponseContent as Schemas_DescribeClusterOperationResponseContent,
  DescribeClusterOperationV2Request as Schemas_DescribeClusterOperationV2Request,
  DescribeClusterOperationV2ResponseContent as Schemas_DescribeClusterOperationV2ResponseContent,
  DescribeClusterRequest as Schemas_DescribeClusterRequest,
  DescribeClusterResponseContent as Schemas_DescribeClusterResponseContent,
  DescribeClusterV2Request as Schemas_DescribeClusterV2Request,
  DescribeClusterV2ResponseContent as Schemas_DescribeClusterV2ResponseContent,
  DescribeConfigurationRequest as Schemas_DescribeConfigurationRequest,
  DescribeConfigurationResponseContent as Schemas_DescribeConfigurationResponseContent,
  DescribeConfigurationRevisionRequest as Schemas_DescribeConfigurationRevisionRequest,
  DescribeConfigurationRevisionResponseContent as Schemas_DescribeConfigurationRevisionResponseContent,
  DescribeReplicatorRequest as Schemas_DescribeReplicatorRequest,
  DescribeReplicatorResponseContent as Schemas_DescribeReplicatorResponseContent,
  DescribeTopicPartitionsRequest as Schemas_DescribeTopicPartitionsRequest,
  DescribeTopicPartitionsResponseContent as Schemas_DescribeTopicPartitionsResponseContent,
  DescribeTopicRequest as Schemas_DescribeTopicRequest,
  DescribeTopicResponseContent as Schemas_DescribeTopicResponseContent,
  DescribeVpcConnectionRequest as Schemas_DescribeVpcConnectionRequest,
  DescribeVpcConnectionResponseContent as Schemas_DescribeVpcConnectionResponseContent,
  ForbiddenException as Schemas_ForbiddenException,
  GetBootstrapBrokersRequest as Schemas_GetBootstrapBrokersRequest,
  GetBootstrapBrokersResponseContent as Schemas_GetBootstrapBrokersResponseContent,
  GetClusterPolicyRequest as Schemas_GetClusterPolicyRequest,
  GetClusterPolicyResponseContent as Schemas_GetClusterPolicyResponseContent,
  GetCompatibleKafkaVersionsRequest as Schemas_GetCompatibleKafkaVersionsRequest,
  GetCompatibleKafkaVersionsResponseContent as Schemas_GetCompatibleKafkaVersionsResponseContent,
  GroupSubscribedToTopicException as Schemas_GroupSubscribedToTopicException,
  InternalServerErrorException as Schemas_InternalServerErrorException,
  KafkaRequestException as Schemas_KafkaRequestException,
  KafkaTimeoutException as Schemas_KafkaTimeoutException,
  ListChannelsRequest as Schemas_ListChannelsRequest,
  ListChannelsResponseContent as Schemas_ListChannelsResponseContent,
  ListClientVpcConnectionsRequest as Schemas_ListClientVpcConnectionsRequest,
  ListClientVpcConnectionsResponseContent as Schemas_ListClientVpcConnectionsResponseContent,
  ListClusterOperationsRequest as Schemas_ListClusterOperationsRequest,
  ListClusterOperationsResponseContent as Schemas_ListClusterOperationsResponseContent,
  ListClusterOperationsV2Request as Schemas_ListClusterOperationsV2Request,
  ListClusterOperationsV2ResponseContent as Schemas_ListClusterOperationsV2ResponseContent,
  ListClustersRequest as Schemas_ListClustersRequest,
  ListClustersResponseContent as Schemas_ListClustersResponseContent,
  ListClustersV2Request as Schemas_ListClustersV2Request,
  ListClustersV2ResponseContent as Schemas_ListClustersV2ResponseContent,
  ListConfigurationRevisionsRequest as Schemas_ListConfigurationRevisionsRequest,
  ListConfigurationRevisionsResponseContent as Schemas_ListConfigurationRevisionsResponseContent,
  ListConfigurationsRequest as Schemas_ListConfigurationsRequest,
  ListConfigurationsResponseContent as Schemas_ListConfigurationsResponseContent,
  ListKafkaVersionsRequest as Schemas_ListKafkaVersionsRequest,
  ListKafkaVersionsResponseContent as Schemas_ListKafkaVersionsResponseContent,
  ListNodesRequest as Schemas_ListNodesRequest,
  ListNodesResponseContent as Schemas_ListNodesResponseContent,
  ListReplicatorsRequest as Schemas_ListReplicatorsRequest,
  ListReplicatorsResponseContent as Schemas_ListReplicatorsResponseContent,
  ListScramSecretsRequest as Schemas_ListScramSecretsRequest,
  ListScramSecretsResponseContent as Schemas_ListScramSecretsResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ListTopicsRequest as Schemas_ListTopicsRequest,
  ListTopicsResponseContent as Schemas_ListTopicsResponseContent,
  ListVpcConnectionsRequest as Schemas_ListVpcConnectionsRequest,
  ListVpcConnectionsResponseContent as Schemas_ListVpcConnectionsResponseContent,
  NotControllerException as Schemas_NotControllerException,
  NotFoundException as Schemas_NotFoundException,
  PutClusterPolicyRequest as Schemas_PutClusterPolicyRequest,
  PutClusterPolicyResponseContent as Schemas_PutClusterPolicyResponseContent,
  ReassignmentInProgressException as Schemas_ReassignmentInProgressException,
  RebootBrokerRequest as Schemas_RebootBrokerRequest,
  RebootBrokerResponseContent as Schemas_RebootBrokerResponseContent,
  RejectClientVpcConnectionRequest as Schemas_RejectClientVpcConnectionRequest,
  ServiceUnavailableException as Schemas_ServiceUnavailableException,
  TagResourceRequest as Schemas_TagResourceRequest,
  TooManyRequestsException as Schemas_TooManyRequestsException,
  TopicExistsException as Schemas_TopicExistsException,
  UnauthorizedException as Schemas_UnauthorizedException,
  UnknownTopicOrPartitionException as Schemas_UnknownTopicOrPartitionException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateBrokerCountRequest as Schemas_UpdateBrokerCountRequest,
  UpdateBrokerCountResponseContent as Schemas_UpdateBrokerCountResponseContent,
  UpdateBrokerStorageRequest as Schemas_UpdateBrokerStorageRequest,
  UpdateBrokerStorageResponseContent as Schemas_UpdateBrokerStorageResponseContent,
  UpdateBrokerTypeRequest as Schemas_UpdateBrokerTypeRequest,
  UpdateBrokerTypeResponseContent as Schemas_UpdateBrokerTypeResponseContent,
  UpdateChannelRequest as Schemas_UpdateChannelRequest,
  UpdateChannelResponseContent as Schemas_UpdateChannelResponseContent,
  UpdateClusterConfigurationRequest as Schemas_UpdateClusterConfigurationRequest,
  UpdateClusterConfigurationResponseContent as Schemas_UpdateClusterConfigurationResponseContent,
  UpdateClusterKafkaVersionRequest as Schemas_UpdateClusterKafkaVersionRequest,
  UpdateClusterKafkaVersionResponseContent as Schemas_UpdateClusterKafkaVersionResponseContent,
  UpdateConfigurationRequest as Schemas_UpdateConfigurationRequest,
  UpdateConfigurationResponseContent as Schemas_UpdateConfigurationResponseContent,
  UpdateConnectivityRequest as Schemas_UpdateConnectivityRequest,
  UpdateConnectivityResponseContent as Schemas_UpdateConnectivityResponseContent,
  UpdateMonitoringRequest as Schemas_UpdateMonitoringRequest,
  UpdateMonitoringResponseContent as Schemas_UpdateMonitoringResponseContent,
  UpdateRebalancingRequest as Schemas_UpdateRebalancingRequest,
  UpdateRebalancingResponseContent as Schemas_UpdateRebalancingResponseContent,
  UpdateReplicationInfoRequest as Schemas_UpdateReplicationInfoRequest,
  UpdateReplicationInfoResponseContent as Schemas_UpdateReplicationInfoResponseContent,
  UpdateSecurityRequest as Schemas_UpdateSecurityRequest,
  UpdateSecurityResponseContent as Schemas_UpdateSecurityResponseContent,
  UpdateStorageRequest as Schemas_UpdateStorageRequest,
  UpdateStorageResponseContent as Schemas_UpdateStorageResponseContent,
  UpdateTopicRequest as Schemas_UpdateTopicRequest,
  UpdateTopicResponseContent as Schemas_UpdateTopicResponseContent,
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
  schema: Schemas_BadRequestException,
};

const kafkaErrorForbiddenException = {
  name: "ForbiddenException",
  retryable: null,
  schema: Schemas_ForbiddenException,
};

const kafkaErrorInternalServerErrorException = {
  name: "InternalServerErrorException",
  retryable: null,
  schema: Schemas_InternalServerErrorException,
};

const kafkaErrorNotFoundException = {
  name: "NotFoundException",
  retryable: null,
  schema: Schemas_NotFoundException,
};

const kafkaErrorServiceUnavailableException = {
  name: "ServiceUnavailableException",
  retryable: null,
  schema: Schemas_ServiceUnavailableException,
};

const kafkaErrorTooManyRequestsException = {
  name: "TooManyRequestsException",
  retryable: null,
  schema: Schemas_TooManyRequestsException,
};

const kafkaErrorUnauthorizedException = {
  name: "UnauthorizedException",
  retryable: null,
  schema: Schemas_UnauthorizedException,
};

const kafkaErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const kafkaErrorClusterConnectivityException = {
  name: "ClusterConnectivityException",
  retryable: null,
  schema: Schemas_ClusterConnectivityException,
};

const kafkaErrorControllerMovedException = {
  name: "ControllerMovedException",
  retryable: null,
  schema: Schemas_ControllerMovedException,
};

const kafkaErrorGroupSubscribedToTopicException = {
  name: "GroupSubscribedToTopicException",
  retryable: null,
  schema: Schemas_GroupSubscribedToTopicException,
};

const kafkaErrorKafkaRequestException = {
  name: "KafkaRequestException",
  retryable: null,
  schema: Schemas_KafkaRequestException,
};

const kafkaErrorKafkaTimeoutException = {
  name: "KafkaTimeoutException",
  retryable: null,
  schema: Schemas_KafkaTimeoutException,
};

const kafkaErrorNotControllerException = {
  name: "NotControllerException",
  retryable: null,
  schema: Schemas_NotControllerException,
};

const kafkaErrorReassignmentInProgressException = {
  name: "ReassignmentInProgressException",
  retryable: null,
  schema: Schemas_ReassignmentInProgressException,
};

const kafkaErrorTopicExistsException = {
  name: "TopicExistsException",
  retryable: null,
  schema: Schemas_TopicExistsException,
};

const kafkaErrorUnknownTopicOrPartitionException = {
  name: "UnknownTopicOrPartitionException",
  retryable: null,
  schema: Schemas_UnknownTopicOrPartitionException,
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
      params: Schemas_BatchAssociateScramSecretRequest.mapFields(
        FxStruct_pick(["ClusterArn"]),
      ),
      payload: Schemas_BatchAssociateScramSecretRequest.mapFields(
        FxStruct_pick(["secretArnList"]),
      ),
    },
    input: Schemas_BatchAssociateScramSecretRequest,
    output: Schemas_BatchAssociateScramSecretResponseContent,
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
      params: Schemas_BatchDisassociateScramSecretRequest.mapFields(
        FxStruct_pick(["ClusterArn"]),
      ),
      payload: Schemas_BatchDisassociateScramSecretRequest.mapFields(
        FxStruct_pick(["secretArnList"]),
      ),
    },
    input: Schemas_BatchDisassociateScramSecretRequest,
    output: Schemas_BatchDisassociateScramSecretResponseContent,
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

const createChannelOperation = () =>
  ({
    name: "CreateChannel",
    method: "POST",
    path: "/v1/clusters/:ClusterArn/channels",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateChannelRequest.mapFields(
        FxStruct_pick(["ClusterArn"]),
      ),
      payload: Schemas_CreateChannelRequest.mapFields(
        FxStruct_pick([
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
    input: Schemas_CreateChannelRequest,
    output: Schemas_CreateChannelResponseContent,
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
      payload: Schemas_CreateClusterRequest.mapFields(
        FxStruct_pick([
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
    input: Schemas_CreateClusterRequest,
    output: Schemas_CreateClusterResponseContent,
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
      payload: Schemas_CreateClusterV2Request.mapFields(
        FxStruct_pick(["clusterName", "serverless", "tags", "provisioned"]),
      ),
    },
    input: Schemas_CreateClusterV2Request,
    output: Schemas_CreateClusterV2ResponseContent,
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
      payload: Schemas_CreateConfigurationRequest.mapFields(
        FxStruct_pick([
          "description",
          "serverProperties",
          "kafkaVersions",
          "name",
        ]),
      ),
    },
    input: Schemas_CreateConfigurationRequest,
    output: Schemas_CreateConfigurationResponseContent,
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
      payload: Schemas_CreateReplicatorRequest.mapFields(
        FxStruct_pick([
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
    input: Schemas_CreateReplicatorRequest,
    output: Schemas_CreateReplicatorResponseContent,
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
      params: Schemas_CreateTopicRequest.mapFields(
        FxStruct_pick(["ClusterArn"]),
      ),
      payload: Schemas_CreateTopicRequest.mapFields(
        FxStruct_pick([
          "replicationFactor",
          "configs",
          "partitionCount",
          "topicName",
        ]),
      ),
    },
    input: Schemas_CreateTopicRequest,
    output: Schemas_CreateTopicResponseContent,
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
      payload: Schemas_CreateVpcConnectionRequest.mapFields(
        FxStruct_pick([
          "securityGroups",
          "targetClusterArn",
          "clientSubnets",
          "vpcId",
          "authentication",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateVpcConnectionRequest,
    output: Schemas_CreateVpcConnectionResponseContent,
    errors: [
      kafkaErrorBadRequestException,
      kafkaErrorForbiddenException,
      kafkaErrorInternalServerErrorException,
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
      params: Schemas_DeleteChannelRequest.mapFields(
        FxStruct_pick(["ClusterArn", "ChannelArn"]),
      ),
    },
    input: Schemas_DeleteChannelRequest,
    output: Schemas_DeleteChannelResponseContent,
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
      params: Schemas_DeleteClusterRequest.mapFields(
        FxStruct_pick(["ClusterArn"]),
      ),
      query: Schemas_DeleteClusterRequest.mapFields(
        FxStruct_pick(["CurrentVersion"]),
      ).pipe(
        FxSchema_encodeKeys({
          CurrentVersion: "currentVersion",
        }),
      ),
    },
    input: Schemas_DeleteClusterRequest,
    output: Schemas_DeleteClusterResponseContent,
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
      params: Schemas_DeleteClusterPolicyRequest.mapFields(
        FxStruct_pick(["ClusterArn"]),
      ),
    },
    input: Schemas_DeleteClusterPolicyRequest,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_DeleteConfigurationRequest.mapFields(
        FxStruct_pick(["Arn"]),
      ),
    },
    input: Schemas_DeleteConfigurationRequest,
    output: Schemas_DeleteConfigurationResponseContent,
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
      params: Schemas_DeleteReplicatorRequest.mapFields(
        FxStruct_pick(["ReplicatorArn"]),
      ),
      query: Schemas_DeleteReplicatorRequest.mapFields(
        FxStruct_pick(["CurrentVersion"]),
      ).pipe(
        FxSchema_encodeKeys({
          CurrentVersion: "currentVersion",
        }),
      ),
    },
    input: Schemas_DeleteReplicatorRequest,
    output: Schemas_DeleteReplicatorResponseContent,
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
      params: Schemas_DeleteTopicRequest.mapFields(
        FxStruct_pick(["ClusterArn", "TopicName"]),
      ),
    },
    input: Schemas_DeleteTopicRequest,
    output: Schemas_DeleteTopicResponseContent,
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
      params: Schemas_DeleteVpcConnectionRequest.mapFields(
        FxStruct_pick(["Arn"]),
      ),
    },
    input: Schemas_DeleteVpcConnectionRequest,
    output: Schemas_DeleteVpcConnectionResponseContent,
    errors: [
      kafkaErrorBadRequestException,
      kafkaErrorForbiddenException,
      kafkaErrorInternalServerErrorException,
      kafkaErrorNotFoundException,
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
      params: Schemas_DescribeChannelRequest.mapFields(
        FxStruct_pick(["ClusterArn", "ChannelArn"]),
      ),
    },
    input: Schemas_DescribeChannelRequest,
    output: Schemas_DescribeChannelResponseContent,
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
      params: Schemas_DescribeClusterRequest.mapFields(
        FxStruct_pick(["ClusterArn"]),
      ),
    },
    input: Schemas_DescribeClusterRequest,
    output: Schemas_DescribeClusterResponseContent,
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
      params: Schemas_DescribeClusterOperationRequest.mapFields(
        FxStruct_pick(["ClusterOperationArn"]),
      ),
    },
    input: Schemas_DescribeClusterOperationRequest,
    output: Schemas_DescribeClusterOperationResponseContent,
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
      params: Schemas_DescribeClusterOperationV2Request.mapFields(
        FxStruct_pick(["ClusterOperationArn"]),
      ),
    },
    input: Schemas_DescribeClusterOperationV2Request,
    output: Schemas_DescribeClusterOperationV2ResponseContent,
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
      params: Schemas_DescribeClusterV2Request.mapFields(
        FxStruct_pick(["ClusterArn"]),
      ),
    },
    input: Schemas_DescribeClusterV2Request,
    output: Schemas_DescribeClusterV2ResponseContent,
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
      params: Schemas_DescribeConfigurationRequest.mapFields(
        FxStruct_pick(["Arn"]),
      ),
    },
    input: Schemas_DescribeConfigurationRequest,
    output: Schemas_DescribeConfigurationResponseContent,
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
      params: Schemas_DescribeConfigurationRevisionRequest.mapFields(
        FxStruct_pick(["Revision", "Arn"]),
      ),
    },
    input: Schemas_DescribeConfigurationRevisionRequest,
    output: Schemas_DescribeConfigurationRevisionResponseContent,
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
      params: Schemas_DescribeReplicatorRequest.mapFields(
        FxStruct_pick(["ReplicatorArn"]),
      ),
    },
    input: Schemas_DescribeReplicatorRequest,
    output: Schemas_DescribeReplicatorResponseContent,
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
      params: Schemas_DescribeTopicRequest.mapFields(
        FxStruct_pick(["ClusterArn", "TopicName"]),
      ),
    },
    input: Schemas_DescribeTopicRequest,
    output: Schemas_DescribeTopicResponseContent,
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
      params: Schemas_DescribeTopicPartitionsRequest.mapFields(
        FxStruct_pick(["ClusterArn", "TopicName"]),
      ),
      query: Schemas_DescribeTopicPartitionsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_DescribeTopicPartitionsRequest,
    output: Schemas_DescribeTopicPartitionsResponseContent,
    errors: [
      kafkaErrorBadRequestException,
      kafkaErrorForbiddenException,
      kafkaErrorInternalServerErrorException,
      kafkaErrorNotFoundException,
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
      params: Schemas_DescribeVpcConnectionRequest.mapFields(
        FxStruct_pick(["Arn"]),
      ),
    },
    input: Schemas_DescribeVpcConnectionRequest,
    output: Schemas_DescribeVpcConnectionResponseContent,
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
      params: Schemas_GetBootstrapBrokersRequest.mapFields(
        FxStruct_pick(["ClusterArn"]),
      ),
    },
    input: Schemas_GetBootstrapBrokersRequest,
    output: Schemas_GetBootstrapBrokersResponseContent,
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
      params: Schemas_GetClusterPolicyRequest.mapFields(
        FxStruct_pick(["ClusterArn"]),
      ),
    },
    input: Schemas_GetClusterPolicyRequest,
    output: Schemas_GetClusterPolicyResponseContent,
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
      query: Schemas_GetCompatibleKafkaVersionsRequest.mapFields(
        FxStruct_pick(["ClusterArn"]),
      ).pipe(
        FxSchema_encodeKeys({
          ClusterArn: "clusterArn",
        }),
      ),
    },
    input: Schemas_GetCompatibleKafkaVersionsRequest,
    output: Schemas_GetCompatibleKafkaVersionsResponseContent,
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
      params: Schemas_ListChannelsRequest.mapFields(
        FxStruct_pick(["ClusterArn"]),
      ),
      query: Schemas_ListChannelsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults", "TopicNameFilter"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
          TopicNameFilter: "topicNameFilter",
        }),
      ),
    },
    input: Schemas_ListChannelsRequest,
    output: Schemas_ListChannelsResponseContent,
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
      params: Schemas_ListClientVpcConnectionsRequest.mapFields(
        FxStruct_pick(["ClusterArn"]),
      ),
      query: Schemas_ListClientVpcConnectionsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListClientVpcConnectionsRequest,
    output: Schemas_ListClientVpcConnectionsResponseContent,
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
      params: Schemas_ListClusterOperationsRequest.mapFields(
        FxStruct_pick(["ClusterArn"]),
      ),
      query: Schemas_ListClusterOperationsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListClusterOperationsRequest,
    output: Schemas_ListClusterOperationsResponseContent,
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
      params: Schemas_ListClusterOperationsV2Request.mapFields(
        FxStruct_pick(["ClusterArn"]),
      ),
      query: Schemas_ListClusterOperationsV2Request.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListClusterOperationsV2Request,
    output: Schemas_ListClusterOperationsV2ResponseContent,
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
      query: Schemas_ListClustersRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults", "ClusterNameFilter"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
          ClusterNameFilter: "clusterNameFilter",
        }),
      ),
    },
    input: Schemas_ListClustersRequest,
    output: Schemas_ListClustersResponseContent,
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
      query: Schemas_ListClustersV2Request.mapFields(
        FxStruct_pick([
          "ClusterTypeFilter",
          "NextToken",
          "MaxResults",
          "ClusterNameFilter",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          ClusterTypeFilter: "clusterTypeFilter",
          NextToken: "nextToken",
          MaxResults: "maxResults",
          ClusterNameFilter: "clusterNameFilter",
        }),
      ),
    },
    input: Schemas_ListClustersV2Request,
    output: Schemas_ListClustersV2ResponseContent,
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
      params: Schemas_ListConfigurationRevisionsRequest.mapFields(
        FxStruct_pick(["Arn"]),
      ),
      query: Schemas_ListConfigurationRevisionsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListConfigurationRevisionsRequest,
    output: Schemas_ListConfigurationRevisionsResponseContent,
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
      query: Schemas_ListConfigurationsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListConfigurationsRequest,
    output: Schemas_ListConfigurationsResponseContent,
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
      query: Schemas_ListKafkaVersionsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListKafkaVersionsRequest,
    output: Schemas_ListKafkaVersionsResponseContent,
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
      params: Schemas_ListNodesRequest.mapFields(FxStruct_pick(["ClusterArn"])),
      query: Schemas_ListNodesRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListNodesRequest,
    output: Schemas_ListNodesResponseContent,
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
      query: Schemas_ListReplicatorsRequest.mapFields(
        FxStruct_pick(["ReplicatorNameFilter", "NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          ReplicatorNameFilter: "replicatorNameFilter",
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListReplicatorsRequest,
    output: Schemas_ListReplicatorsResponseContent,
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
      params: Schemas_ListScramSecretsRequest.mapFields(
        FxStruct_pick(["ClusterArn"]),
      ),
      query: Schemas_ListScramSecretsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListScramSecretsRequest,
    output: Schemas_ListScramSecretsResponseContent,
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
      params: Schemas_ListTagsForResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponseContent,
    errors: [
      kafkaErrorBadRequestException,
      kafkaErrorInternalServerErrorException,
      kafkaErrorNotFoundException,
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
      params: Schemas_ListTopicsRequest.mapFields(
        FxStruct_pick(["ClusterArn"]),
      ),
      query: Schemas_ListTopicsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults", "TopicNameFilter"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
          TopicNameFilter: "topicNameFilter",
        }),
      ),
    },
    input: Schemas_ListTopicsRequest,
    output: Schemas_ListTopicsResponseContent,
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
      query: Schemas_ListVpcConnectionsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListVpcConnectionsRequest,
    output: Schemas_ListVpcConnectionsResponseContent,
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
      params: Schemas_PutClusterPolicyRequest.mapFields(
        FxStruct_pick(["ClusterArn"]),
      ),
      payload: Schemas_PutClusterPolicyRequest.mapFields(
        FxStruct_pick(["policy", "currentVersion"]),
      ),
    },
    input: Schemas_PutClusterPolicyRequest,
    output: Schemas_PutClusterPolicyResponseContent,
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
      params: Schemas_RebootBrokerRequest.mapFields(
        FxStruct_pick(["ClusterArn"]),
      ),
      payload: Schemas_RebootBrokerRequest.mapFields(
        FxStruct_pick(["brokerIds"]),
      ),
    },
    input: Schemas_RebootBrokerRequest,
    output: Schemas_RebootBrokerResponseContent,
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
      params: Schemas_RejectClientVpcConnectionRequest.mapFields(
        FxStruct_pick(["ClusterArn"]),
      ),
      payload: Schemas_RejectClientVpcConnectionRequest.mapFields(
        FxStruct_pick(["vpcConnectionArn"]),
      ),
    },
    input: Schemas_RejectClientVpcConnectionRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      kafkaErrorBadRequestException,
      kafkaErrorForbiddenException,
      kafkaErrorInternalServerErrorException,
      kafkaErrorServiceUnavailableException,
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
      params: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
      payload: Schemas_TagResourceRequest.mapFields(FxStruct_pick(["tags"])),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(204),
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
      params: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
      query: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["TagKeys"]),
      ).pipe(
        FxSchema_encodeKeys({
          TagKeys: "tagKeys",
        }),
      ),
    },
    input: Schemas_UntagResourceRequest,
    output: HttpApiSchema_Empty(204),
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
      params: Schemas_UpdateBrokerCountRequest.mapFields(
        FxStruct_pick(["ClusterArn"]),
      ),
      payload: Schemas_UpdateBrokerCountRequest.mapFields(
        FxStruct_pick(["currentVersion", "targetNumberOfBrokerNodes"]),
      ),
    },
    input: Schemas_UpdateBrokerCountRequest,
    output: Schemas_UpdateBrokerCountResponseContent,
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
      params: Schemas_UpdateBrokerStorageRequest.mapFields(
        FxStruct_pick(["ClusterArn"]),
      ),
      payload: Schemas_UpdateBrokerStorageRequest.mapFields(
        FxStruct_pick(["targetBrokerEBSVolumeInfo", "currentVersion"]),
      ),
    },
    input: Schemas_UpdateBrokerStorageRequest,
    output: Schemas_UpdateBrokerStorageResponseContent,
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
      params: Schemas_UpdateBrokerTypeRequest.mapFields(
        FxStruct_pick(["ClusterArn"]),
      ),
      payload: Schemas_UpdateBrokerTypeRequest.mapFields(
        FxStruct_pick(["currentVersion", "targetInstanceType"]),
      ),
    },
    input: Schemas_UpdateBrokerTypeRequest,
    output: Schemas_UpdateBrokerTypeResponseContent,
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
      params: Schemas_UpdateChannelRequest.mapFields(
        FxStruct_pick(["ClusterArn", "ChannelArn"]),
      ),
      payload: Schemas_UpdateChannelRequest.mapFields(
        FxStruct_pick(["s3DestinationUpdate", "icebergDestinationUpdate"]),
      ),
    },
    input: Schemas_UpdateChannelRequest,
    output: Schemas_UpdateChannelResponseContent,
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
      params: Schemas_UpdateClusterConfigurationRequest.mapFields(
        FxStruct_pick(["ClusterArn"]),
      ),
      payload: Schemas_UpdateClusterConfigurationRequest.mapFields(
        FxStruct_pick(["currentVersion", "configurationInfo"]),
      ),
    },
    input: Schemas_UpdateClusterConfigurationRequest,
    output: Schemas_UpdateClusterConfigurationResponseContent,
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
      params: Schemas_UpdateClusterKafkaVersionRequest.mapFields(
        FxStruct_pick(["ClusterArn"]),
      ),
      payload: Schemas_UpdateClusterKafkaVersionRequest.mapFields(
        FxStruct_pick([
          "targetKafkaVersion",
          "currentVersion",
          "configurationInfo",
        ]),
      ),
    },
    input: Schemas_UpdateClusterKafkaVersionRequest,
    output: Schemas_UpdateClusterKafkaVersionResponseContent,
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
      params: Schemas_UpdateConfigurationRequest.mapFields(
        FxStruct_pick(["Arn"]),
      ),
      payload: Schemas_UpdateConfigurationRequest.mapFields(
        FxStruct_pick(["description", "serverProperties"]),
      ),
    },
    input: Schemas_UpdateConfigurationRequest,
    output: Schemas_UpdateConfigurationResponseContent,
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
      params: Schemas_UpdateConnectivityRequest.mapFields(
        FxStruct_pick(["ClusterArn"]),
      ),
      payload: Schemas_UpdateConnectivityRequest.mapFields(
        FxStruct_pick([
          "connectivityInfo",
          "currentVersion",
          "zookeeperAccess",
        ]),
      ),
    },
    input: Schemas_UpdateConnectivityRequest,
    output: Schemas_UpdateConnectivityResponseContent,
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
      params: Schemas_UpdateMonitoringRequest.mapFields(
        FxStruct_pick(["ClusterArn"]),
      ),
      payload: Schemas_UpdateMonitoringRequest.mapFields(
        FxStruct_pick([
          "enhancedMonitoring",
          "currentVersion",
          "openMonitoring",
          "loggingInfo",
        ]),
      ),
    },
    input: Schemas_UpdateMonitoringRequest,
    output: Schemas_UpdateMonitoringResponseContent,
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
      params: Schemas_UpdateRebalancingRequest.mapFields(
        FxStruct_pick(["ClusterArn"]),
      ),
      payload: Schemas_UpdateRebalancingRequest.mapFields(
        FxStruct_pick(["rebalancing", "currentVersion"]),
      ),
    },
    input: Schemas_UpdateRebalancingRequest,
    output: Schemas_UpdateRebalancingResponseContent,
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
      params: Schemas_UpdateReplicationInfoRequest.mapFields(
        FxStruct_pick(["ReplicatorArn"]),
      ),
      payload: Schemas_UpdateReplicationInfoRequest.mapFields(
        FxStruct_pick([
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
    input: Schemas_UpdateReplicationInfoRequest,
    output: Schemas_UpdateReplicationInfoResponseContent,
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
      params: Schemas_UpdateSecurityRequest.mapFields(
        FxStruct_pick(["ClusterArn"]),
      ),
      payload: Schemas_UpdateSecurityRequest.mapFields(
        FxStruct_pick([
          "encryptionInfo",
          "currentVersion",
          "clientAuthentication",
        ]),
      ),
    },
    input: Schemas_UpdateSecurityRequest,
    output: Schemas_UpdateSecurityResponseContent,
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
      params: Schemas_UpdateStorageRequest.mapFields(
        FxStruct_pick(["ClusterArn"]),
      ),
      payload: Schemas_UpdateStorageRequest.mapFields(
        FxStruct_pick([
          "currentVersion",
          "volumeSizeGB",
          "provisionedThroughput",
          "storageMode",
        ]),
      ),
    },
    input: Schemas_UpdateStorageRequest,
    output: Schemas_UpdateStorageResponseContent,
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
      params: Schemas_UpdateTopicRequest.mapFields(
        FxStruct_pick(["ClusterArn", "TopicName"]),
      ),
      payload: Schemas_UpdateTopicRequest.mapFields(
        FxStruct_pick(["configs", "partitionCount"]),
      ),
    },
    input: Schemas_UpdateTopicRequest,
    output: Schemas_UpdateTopicResponseContent,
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
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(batchAssociateScramSecretOperation()),
  );

/** Disassociates one or more Scram Secrets from an Amazon MSK cluster. */
export const makeBatchDisassociateScramSecret = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(batchDisassociateScramSecretOperation()),
  );

/** Creates a Channel that streams records from an Amazon MSK Express cluster topic to Amazon S3 or Apache Iceberg. */
export const makeCreateChannel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(createChannelOperation()),
  );

/** Creates a new MSK cluster. */
export const makeCreateCluster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(createClusterOperation()),
  );

/** Creates a new MSK cluster. */
export const makeCreateClusterV2 = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(createClusterV2Operation()),
  );

/** Creates a new MSK configuration. */
export const makeCreateConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(createConfigurationOperation()),
  );

/** Creates the replicator. */
export const makeCreateReplicator = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(createReplicatorOperation()),
  );

/** Creates a topic in the specified MSK cluster. */
export const makeCreateTopic = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(createTopicOperation()),
  );

/** Creates a new MSK VPC connection. */
export const makeCreateVpcConnection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(createVpcConnectionOperation()),
  );

/** Deletes the channel specified by channelArn from the cluster specified by clusterArn. The channel transitions through DELETING and is removed when the asynchronous delete completes. */
export const makeDeleteChannel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(deleteChannelOperation()),
  );

/** Deletes the MSK cluster specified by the Amazon Resource Name (ARN) in the request. */
export const makeDeleteCluster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(deleteClusterOperation()),
  );

/** Deletes the MSK cluster policy specified by the Amazon Resource Name (ARN) in the request. Success means AWS accepted the request. */
export const makeDeleteClusterPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(deleteClusterPolicyOperation()),
  );

/** Deletes an MSK Configuration. */
export const makeDeleteConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(deleteConfigurationOperation()),
  );

/** Deletes a replicator. */
export const makeDeleteReplicator = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(deleteReplicatorOperation()),
  );

/** Deletes a topic in the specified MSK cluster. */
export const makeDeleteTopic = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(deleteTopicOperation()),
  );

/** Deletes a MSK VPC connection. */
export const makeDeleteVpcConnection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(deleteVpcConnectionOperation()),
  );

/** Returns the current configuration and state of a channel. */
export const makeDescribeChannel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(describeChannelOperation()),
  );

/** Returns a description of the MSK cluster whose Amazon Resource Name (ARN) is specified in the request. */
export const makeDescribeCluster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(describeClusterOperation()),
  );

/** Returns a description of the cluster operation specified by the ARN. */
export const makeDescribeClusterOperation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(describeClusterOperationOperation()),
  );

/** Returns a description of the cluster operation specified by the ARN. */
export const makeDescribeClusterOperationV2 = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(describeClusterOperationV2Operation()),
  );

/** Returns a description of the MSK cluster whose Amazon Resource Name (ARN) is specified in the request. */
export const makeDescribeClusterV2 = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(describeClusterV2Operation()),
  );

/** Returns a description of this MSK configuration. */
export const makeDescribeConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(describeConfigurationOperation()),
  );

/** Returns a description of this revision of the configuration. */
export const makeDescribeConfigurationRevision = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(describeConfigurationRevisionOperation()),
  );

/** Describes a replicator. */
export const makeDescribeReplicator = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(describeReplicatorOperation()),
  );

/** Returns topic details of this topic on a MSK cluster. */
export const makeDescribeTopic = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(describeTopicOperation()),
  );

/** Returns partition details of this topic on a MSK cluster. This call returns one page. Use describeTopicPartitionsPages to read subsequent pages. */
export const makeDescribeTopicPartitions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(describeTopicPartitionsOperation()),
  );

/** Returns a description of this MSK VPC connection. */
export const makeDescribeVpcConnection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(describeVpcConnectionOperation()),
  );

/** A list of brokers that a client application can use to bootstrap. This list doesn't necessarily include all of the brokers in the cluster. The following Python 3.6 example shows how you can use the Amazon Resource Name (ARN) of a cluster to get its bootstrap brokers. If you don't know the ARN of your cluster, you can use the ListClusters operation to get the ARNs of all the clusters in this account and Region. */
export const makeGetBootstrapBrokers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(getBootstrapBrokersOperation()),
  );

/** Get the MSK cluster policy specified by the Amazon Resource Name (ARN) in the request. */
export const makeGetClusterPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(getClusterPolicyOperation()),
  );

/** Gets the Apache Kafka versions to which you can update the MSK cluster. */
export const makeGetCompatibleKafkaVersions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(getCompatibleKafkaVersionsOperation()),
  );

/** Returns the list of channels in a cluster. */
export const makeListChannels = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(listChannelsOperation()),
  );

/** Returns a list of all the VPC connections in this Region. This call returns one page. Use listClientVpcConnectionsPages to read subsequent pages. */
export const makeListClientVpcConnections = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(listClientVpcConnectionsOperation()),
  );

/** Returns a list of all the operations that have been performed on the specified MSK cluster. This call returns one page. Use listClusterOperationsPages to read subsequent pages. */
export const makeListClusterOperations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(listClusterOperationsOperation()),
  );

/** Returns a list of all the operations that have been performed on the specified MSK cluster. This call returns one page. Use listClusterOperationsV2Pages to read subsequent pages. */
export const makeListClusterOperationsV2 = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(listClusterOperationsV2Operation()),
  );

/** Returns a list of all the MSK clusters in the current Region. This call returns one page. Use listClustersPages to read subsequent pages. */
export const makeListClusters = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(listClustersOperation()),
  );

/** Returns a list of all the MSK clusters in the current Region. This call returns one page. Use listClustersV2Pages to read subsequent pages. */
export const makeListClustersV2 = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(listClustersV2Operation()),
  );

/** Returns a list of all the MSK configurations in this Region. This call returns one page. Use listConfigurationRevisionsPages to read subsequent pages. */
export const makeListConfigurationRevisions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(listConfigurationRevisionsOperation()),
  );

/** Returns a list of all the MSK configurations in this Region. This call returns one page. Use listConfigurationsPages to read subsequent pages. */
export const makeListConfigurations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(listConfigurationsOperation()),
  );

/** Returns a list of Apache Kafka versions. This call returns one page. Use listKafkaVersionsPages to read subsequent pages. */
export const makeListKafkaVersions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(listKafkaVersionsOperation()),
  );

/** Returns a list of the broker nodes in the cluster. This call returns one page. Use listNodesPages to read subsequent pages. */
export const makeListNodes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(listNodesOperation()),
  );

/** Lists the replicators. This call returns one page. Use listReplicatorsPages to read subsequent pages. */
export const makeListReplicators = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(listReplicatorsOperation()),
  );

/** Returns a list of the Scram Secrets associated with an Amazon MSK cluster. This call returns one page. Use listScramSecretsPages to read subsequent pages. */
export const makeListScramSecrets = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(listScramSecretsOperation()),
  );

/** Returns a list of the tags associated with the specified resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(listTagsForResourceOperation()),
  );

/** List topics in a MSK cluster. This call returns one page. Use listTopicsPages to read subsequent pages. */
export const makeListTopics = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(listTopicsOperation()),
  );

/** Returns a list of all the VPC connections in this Region. This call returns one page. Use listVpcConnectionsPages to read subsequent pages. */
export const makeListVpcConnections = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(listVpcConnectionsOperation()),
  );

/** Creates or updates the MSK cluster policy specified by the cluster Amazon Resource Name (ARN) in the request. */
export const makePutClusterPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(putClusterPolicyOperation()),
  );

/** Reboots brokers. */
export const makeRebootBroker = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(rebootBrokerOperation()),
  );

/** Returns empty response. Success means AWS accepted the request. */
export const makeRejectClientVpcConnection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(rejectClientVpcConnectionOperation()),
  );

/** Adds tags to the specified MSK resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(tagResourceOperation()),
  );

/** Removes the tags associated with the keys that are provided in the query. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(untagResourceOperation()),
  );

/** Updates the number of broker nodes in the cluster. */
export const makeUpdateBrokerCount = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(updateBrokerCountOperation()),
  );

/** Updates the EBS storage associated with MSK brokers. */
export const makeUpdateBrokerStorage = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(updateBrokerStorageOperation()),
  );

/** Updates EC2 instance type. */
export const makeUpdateBrokerType = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(updateBrokerTypeOperation()),
  );

/** Updates the destination configuration of an existing channel. Exactly one of icebergDestinationUpdate or s3DestinationUpdate must be supplied. */
export const makeUpdateChannel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(updateChannelOperation()),
  );

/** Updates the cluster with the configuration that is specified in the request body. */
export const makeUpdateClusterConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(updateClusterConfigurationOperation()),
  );

/** Updates the Apache Kafka version for the cluster. */
export const makeUpdateClusterKafkaVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(updateClusterKafkaVersionOperation()),
  );

/** Updates an MSK configuration. */
export const makeUpdateConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(updateConfigurationOperation()),
  );

/** Updates the cluster's connectivity configuration. */
export const makeUpdateConnectivity = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(updateConnectivityOperation()),
  );

/** Updates the monitoring settings for the cluster. You can use this operation to specify which Apache Kafka metrics you want Amazon MSK to send to Amazon CloudWatch. You can also specify settings for open monitoring with Prometheus. */
export const makeUpdateMonitoring = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(updateMonitoringOperation()),
  );

/** Use this resource to update the intelligent rebalancing status of an Amazon MSK Provisioned cluster with Express brokers. */
export const makeUpdateRebalancing = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(updateRebalancingOperation()),
  );

/** Updates replication info of a replicator. */
export const makeUpdateReplicationInfo = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(updateReplicationInfoOperation()),
  );

/** Updates the security settings for the cluster. You can use this operation to specify encryption and authentication on existing clusters. */
export const makeUpdateSecurity = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(updateSecurityOperation()),
  );

/** Updates cluster broker volume size (or) sets cluster storage mode to TIERED. */
export const makeUpdateStorage = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(updateStorageOperation()),
  );

/** Updates the configuration of the specified topic. */
export const makeUpdateTopic = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kafkaService)(updateTopicOperation()),
  );

/** The makeKafkaClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeKafkaClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(kafkaService);
    const bindOperationPages = aws.bindOperationPages(kafkaService);
    const describeTopicPartitionsOperationDefinition =
      describeTopicPartitionsOperation();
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
      listClustersV2Pages: bindOperationPages(
        listClustersV2OperationDefinition,
      ),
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
      listTopicsPages: bindOperationPages(listTopicsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listVpcConnectionsPages: bindOperationPages(
        listVpcConnectionsOperationDefinition,
      ),
    };
  },
);
