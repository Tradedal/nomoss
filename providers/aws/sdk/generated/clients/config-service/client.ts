import { AwsClient } from "@nomoss/aws";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws/http-operation";
import type { AwsServiceDefinition } from "@nomoss/aws/model";
import * as Fx from "effect";
import { HttpApiSchema } from "effect/http-api";
import {
  AssociateResourceTypesRequest,
  AssociateResourceTypesResponse,
  BatchGetAggregateResourceConfigRequest,
  BatchGetAggregateResourceConfigResponse,
  BatchGetResourceConfigRequest,
  BatchGetResourceConfigResponse,
  ConflictException,
  ConformancePackTemplateValidationException,
  DeleteAggregationAuthorizationRequest,
  DeleteConfigRuleRequest,
  DeleteConfigurationAggregatorRequest,
  DeleteConfigurationRecorderRequest,
  DeleteConformancePackRequest,
  DeleteConnectorRequest,
  DeleteDeliveryChannelRequest,
  DeleteEvaluationResultsRequest,
  DeleteOrganizationConfigRuleRequest,
  DeleteOrganizationConformancePackRequest,
  DeletePendingAggregationRequestRequest,
  DeleteRemediationConfigurationRequest,
  DeleteRemediationExceptionsRequest,
  DeleteRemediationExceptionsResponse,
  DeleteResourceConfigRequest,
  DeleteRetentionConfigurationRequest,
  DeleteServiceLinkedConfigurationRecorderRequest,
  DeleteServiceLinkedConfigurationRecorderResponse,
  DeleteStoredQueryRequest,
  DeliverConfigSnapshotRequest,
  DeliverConfigSnapshotResponse,
  DescribeAggregateComplianceByConfigRulesRequest,
  DescribeAggregateComplianceByConfigRulesResponse,
  DescribeAggregateComplianceByConformancePacksRequest,
  DescribeAggregateComplianceByConformancePacksResponse,
  DescribeAggregationAuthorizationsRequest,
  DescribeAggregationAuthorizationsResponse,
  DescribeComplianceByConfigRuleRequest,
  DescribeComplianceByConfigRuleResponse,
  DescribeComplianceByResourceRequest,
  DescribeComplianceByResourceResponse,
  DescribeConfigRuleEvaluationStatusRequest,
  DescribeConfigRuleEvaluationStatusResponse,
  DescribeConfigRulesRequest,
  DescribeConfigRulesResponse,
  DescribeConfigurationAggregatorSourcesStatusRequest,
  DescribeConfigurationAggregatorSourcesStatusResponse,
  DescribeConfigurationAggregatorsRequest,
  DescribeConfigurationAggregatorsResponse,
  DescribeConfigurationRecorderStatusRequest,
  DescribeConfigurationRecorderStatusResponse,
  DescribeConfigurationRecordersRequest,
  DescribeConfigurationRecordersResponse,
  DescribeConformancePackComplianceRequest,
  DescribeConformancePackComplianceResponse,
  DescribeConformancePackStatusRequest,
  DescribeConformancePackStatusResponse,
  DescribeConformancePacksRequest,
  DescribeConformancePacksResponse,
  DescribeDeliveryChannelStatusRequest,
  DescribeDeliveryChannelStatusResponse,
  DescribeDeliveryChannelsRequest,
  DescribeDeliveryChannelsResponse,
  DescribeOrganizationConfigRuleStatusesRequest,
  DescribeOrganizationConfigRuleStatusesResponse,
  DescribeOrganizationConfigRulesRequest,
  DescribeOrganizationConfigRulesResponse,
  DescribeOrganizationConformancePackStatusesRequest,
  DescribeOrganizationConformancePackStatusesResponse,
  DescribeOrganizationConformancePacksRequest,
  DescribeOrganizationConformancePacksResponse,
  DescribePendingAggregationRequestsRequest,
  DescribePendingAggregationRequestsResponse,
  DescribeRemediationConfigurationsRequest,
  DescribeRemediationConfigurationsResponse,
  DescribeRemediationExceptionsRequest,
  DescribeRemediationExceptionsResponse,
  DescribeRemediationExecutionStatusRequest,
  DescribeRemediationExecutionStatusResponse,
  DescribeRetentionConfigurationsRequest,
  DescribeRetentionConfigurationsResponse,
  DisassociateResourceTypesRequest,
  DisassociateResourceTypesResponse,
  GetAggregateComplianceDetailsByConfigRuleRequest,
  GetAggregateComplianceDetailsByConfigRuleResponse,
  GetAggregateConfigRuleComplianceSummaryRequest,
  GetAggregateConfigRuleComplianceSummaryResponse,
  GetAggregateConformancePackComplianceSummaryRequest,
  GetAggregateConformancePackComplianceSummaryResponse,
  GetAggregateDiscoveredResourceCountsRequest,
  GetAggregateDiscoveredResourceCountsResponse,
  GetAggregateResourceConfigRequest,
  GetAggregateResourceConfigResponse,
  GetComplianceDetailsByConfigRuleRequest,
  GetComplianceDetailsByConfigRuleResponse,
  GetComplianceDetailsByResourceRequest,
  GetComplianceDetailsByResourceResponse,
  GetComplianceSummaryByConfigRuleResponse,
  GetComplianceSummaryByResourceTypeRequest,
  GetComplianceSummaryByResourceTypeResponse,
  GetConformancePackComplianceDetailsRequest,
  GetConformancePackComplianceDetailsResponse,
  GetConformancePackComplianceSummaryRequest,
  GetConformancePackComplianceSummaryResponse,
  GetConnectorRequest,
  GetConnectorResponse,
  GetCustomRulePolicyRequest,
  GetCustomRulePolicyResponse,
  GetDiscoveredResourceCountsRequest,
  GetDiscoveredResourceCountsResponse,
  GetOrganizationConfigRuleDetailedStatusRequest,
  GetOrganizationConfigRuleDetailedStatusResponse,
  GetOrganizationConformancePackDetailedStatusRequest,
  GetOrganizationConformancePackDetailedStatusResponse,
  GetOrganizationCustomRulePolicyRequest,
  GetOrganizationCustomRulePolicyResponse,
  GetResourceConfigHistoryRequest,
  GetResourceConfigHistoryResponse,
  GetResourceEvaluationSummaryRequest,
  GetResourceEvaluationSummaryResponse,
  GetStoredQueryRequest,
  GetStoredQueryResponse,
  IdempotentParameterMismatch,
  InsufficientDeliveryPolicyException,
  InsufficientPermissionsException,
  InvalidConfigurationRecorderNameException,
  InvalidDeliveryChannelNameException,
  InvalidExpressionException,
  InvalidLimitException,
  InvalidNextTokenException,
  InvalidParameterValueException,
  InvalidRecordingGroupException,
  InvalidResultTokenException,
  InvalidRoleException,
  InvalidS3KeyPrefixException,
  InvalidS3KmsKeyArnException,
  InvalidSNSTopicARNException,
  InvalidTimeRangeException,
  LastDeliveryChannelDeleteFailedException,
  LimitExceededException,
  ListAggregateDiscoveredResourcesRequest,
  ListAggregateDiscoveredResourcesResponse,
  ListConfigurationRecordersRequest,
  ListConfigurationRecordersResponse,
  ListConformancePackComplianceScoresRequest,
  ListConformancePackComplianceScoresResponse,
  ListConnectorsRequest,
  ListConnectorsResponse,
  ListDiscoveredResourcesRequest,
  ListDiscoveredResourcesResponse,
  ListResourceEvaluationsRequest,
  ListResourceEvaluationsResponse,
  ListStoredQueriesRequest,
  ListStoredQueriesResponse,
  ListTagsForResourceRequest,
  ListTagsForResourceResponse,
  MaxActiveResourcesExceededException,
  MaxNumberOfConfigRulesExceededException,
  MaxNumberOfConfigurationRecordersExceededException,
  MaxNumberOfConformancePacksExceededException,
  MaxNumberOfConnectorsExceededException,
  MaxNumberOfDeliveryChannelsExceededException,
  MaxNumberOfOrganizationConfigRulesExceededException,
  MaxNumberOfOrganizationConformancePacksExceededException,
  MaxNumberOfRetentionConfigurationsExceededException,
  NoAvailableConfigurationRecorderException,
  NoAvailableDeliveryChannelException,
  NoAvailableOrganizationException,
  NoRunningConfigurationRecorderException,
  NoSuchBucketException,
  NoSuchConfigRuleException,
  NoSuchConfigRuleInConformancePackException,
  NoSuchConfigurationAggregatorException,
  NoSuchConfigurationRecorderException,
  NoSuchConformancePackException,
  NoSuchDeliveryChannelException,
  NoSuchOrganizationConfigRuleException,
  NoSuchOrganizationConformancePackException,
  NoSuchRemediationConfigurationException,
  NoSuchRemediationExceptionException,
  NoSuchRetentionConfigurationException,
  OrganizationAccessDeniedException,
  OrganizationAllFeaturesNotEnabledException,
  OrganizationConformancePackTemplateValidationException,
  OversizedConfigurationItemException,
  PutAggregationAuthorizationRequest,
  PutAggregationAuthorizationResponse,
  PutConfigRuleRequest,
  PutConfigurationAggregatorRequest,
  PutConfigurationAggregatorResponse,
  PutConfigurationRecorderRequest,
  PutConformancePackRequest,
  PutConformancePackResponse,
  PutConnectorRequest,
  PutConnectorResponse,
  PutDeliveryChannelRequest,
  PutEvaluationsRequest,
  PutEvaluationsResponse,
  PutExternalEvaluationRequest,
  PutOrganizationConfigRuleRequest,
  PutOrganizationConfigRuleResponse,
  PutOrganizationConformancePackRequest,
  PutOrganizationConformancePackResponse,
  PutRemediationConfigurationsRequest,
  PutRemediationConfigurationsResponse,
  PutRemediationExceptionsRequest,
  PutRemediationExceptionsResponse,
  PutResourceConfigRequest,
  PutRetentionConfigurationRequest,
  PutRetentionConfigurationResponse,
  PutServiceLinkedConfigurationRecorderRequest,
  PutServiceLinkedConfigurationRecorderResponse,
  PutStoredQueryRequest,
  PutStoredQueryResponse,
  PutThirdPartyServiceLinkedConfigurationRecorderRequest,
  PutThirdPartyServiceLinkedConfigurationRecorderResponse,
  RemediationInProgressException,
  ResourceConcurrentModificationException,
  ResourceInUseException,
  ResourceNotDiscoveredException,
  ResourceNotFoundException,
  SelectAggregateResourceConfigRequest,
  SelectAggregateResourceConfigResponse,
  SelectResourceConfigRequest,
  SelectResourceConfigResponse,
  StartConfigRulesEvaluationRequest,
  StartConfigurationRecorderRequest,
  StartRemediationExecutionRequest,
  StartRemediationExecutionResponse,
  StartResourceEvaluationRequest,
  StartResourceEvaluationResponse,
  StopConfigurationRecorderRequest,
  TagResourceRequest,
  TooManyTagsException,
  Unit,
  UnmodifiableEntityException,
  UntagResourceRequest,
  ValidationException,
} from "./schemas.js";

export const configServiceService: AwsServiceDefinition = {
  service: "com.amazonaws.configservice#StarlingDoveService",
  version: "2014-11-12",
  protocol: "awsJson1_1",
  signingName: "config",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://config.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://config.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://config.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://config.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://config.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://config.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://config-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://config.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://config-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://config-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://config-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://config-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://config-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://config.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://config.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://config.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://config.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://config.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://config.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://config-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://config-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://config-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://config-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://config-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://config-fips.{region}.api.amazonwebservices.eu",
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

const configServiceErrors = {
  ConflictException: {
    name: "ConflictException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ConflictException,
  },
  NoSuchConfigurationRecorderException: {
    name: "NoSuchConfigurationRecorderException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: NoSuchConfigurationRecorderException,
  },
  ValidationException: {
    name: "ValidationException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ValidationException,
  },
  NoSuchConfigurationAggregatorException: {
    name: "NoSuchConfigurationAggregatorException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: NoSuchConfigurationAggregatorException,
  },
  NoAvailableConfigurationRecorderException: {
    name: "NoAvailableConfigurationRecorderException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: NoAvailableConfigurationRecorderException,
  },
  InvalidParameterValueException: {
    name: "InvalidParameterValueException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidParameterValueException,
  },
  NoSuchConfigRuleException: {
    name: "NoSuchConfigRuleException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: NoSuchConfigRuleException,
  },
  ResourceInUseException: {
    name: "ResourceInUseException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ResourceInUseException,
  },
  UnmodifiableEntityException: {
    name: "UnmodifiableEntityException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: UnmodifiableEntityException,
  },
  NoSuchConformancePackException: {
    name: "NoSuchConformancePackException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: NoSuchConformancePackException,
  },
  ResourceNotFoundException: {
    name: "ResourceNotFoundException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ResourceNotFoundException,
  },
  LastDeliveryChannelDeleteFailedException: {
    name: "LastDeliveryChannelDeleteFailedException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: LastDeliveryChannelDeleteFailedException,
  },
  NoSuchDeliveryChannelException: {
    name: "NoSuchDeliveryChannelException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: NoSuchDeliveryChannelException,
  },
  NoSuchOrganizationConfigRuleException: {
    name: "NoSuchOrganizationConfigRuleException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: NoSuchOrganizationConfigRuleException,
  },
  OrganizationAccessDeniedException: {
    name: "OrganizationAccessDeniedException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: OrganizationAccessDeniedException,
  },
  NoSuchOrganizationConformancePackException: {
    name: "NoSuchOrganizationConformancePackException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: NoSuchOrganizationConformancePackException,
  },
  InsufficientPermissionsException: {
    name: "InsufficientPermissionsException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InsufficientPermissionsException,
  },
  NoSuchRemediationConfigurationException: {
    name: "NoSuchRemediationConfigurationException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: NoSuchRemediationConfigurationException,
  },
  RemediationInProgressException: {
    name: "RemediationInProgressException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: RemediationInProgressException,
  },
  NoSuchRemediationExceptionException: {
    name: "NoSuchRemediationExceptionException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: NoSuchRemediationExceptionException,
  },
  NoRunningConfigurationRecorderException: {
    name: "NoRunningConfigurationRecorderException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: NoRunningConfigurationRecorderException,
  },
  NoSuchRetentionConfigurationException: {
    name: "NoSuchRetentionConfigurationException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: NoSuchRetentionConfigurationException,
  },
  InvalidLimitException: {
    name: "InvalidLimitException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidLimitException,
  },
  InvalidNextTokenException: {
    name: "InvalidNextTokenException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidNextTokenException,
  },
  NoSuchConfigRuleInConformancePackException: {
    name: "NoSuchConfigRuleInConformancePackException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: NoSuchConfigRuleInConformancePackException,
  },
  OversizedConfigurationItemException: {
    name: "OversizedConfigurationItemException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: OversizedConfigurationItemException,
  },
  ResourceNotDiscoveredException: {
    name: "ResourceNotDiscoveredException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ResourceNotDiscoveredException,
  },
  InvalidTimeRangeException: {
    name: "InvalidTimeRangeException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidTimeRangeException,
  },
  MaxNumberOfConfigRulesExceededException: {
    name: "MaxNumberOfConfigRulesExceededException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: MaxNumberOfConfigRulesExceededException,
  },
  InvalidRoleException: {
    name: "InvalidRoleException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidRoleException,
  },
  LimitExceededException: {
    name: "LimitExceededException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: LimitExceededException,
  },
  NoAvailableOrganizationException: {
    name: "NoAvailableOrganizationException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: NoAvailableOrganizationException,
  },
  OrganizationAllFeaturesNotEnabledException: {
    name: "OrganizationAllFeaturesNotEnabledException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: OrganizationAllFeaturesNotEnabledException,
  },
  InvalidConfigurationRecorderNameException: {
    name: "InvalidConfigurationRecorderNameException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidConfigurationRecorderNameException,
  },
  InvalidRecordingGroupException: {
    name: "InvalidRecordingGroupException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidRecordingGroupException,
  },
  MaxNumberOfConfigurationRecordersExceededException: {
    name: "MaxNumberOfConfigurationRecordersExceededException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: MaxNumberOfConfigurationRecordersExceededException,
  },
  ConformancePackTemplateValidationException: {
    name: "ConformancePackTemplateValidationException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ConformancePackTemplateValidationException,
  },
  MaxNumberOfConformancePacksExceededException: {
    name: "MaxNumberOfConformancePacksExceededException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: MaxNumberOfConformancePacksExceededException,
  },
  MaxNumberOfConnectorsExceededException: {
    name: "MaxNumberOfConnectorsExceededException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: MaxNumberOfConnectorsExceededException,
  },
  InsufficientDeliveryPolicyException: {
    name: "InsufficientDeliveryPolicyException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InsufficientDeliveryPolicyException,
  },
  InvalidDeliveryChannelNameException: {
    name: "InvalidDeliveryChannelNameException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidDeliveryChannelNameException,
  },
  InvalidS3KeyPrefixException: {
    name: "InvalidS3KeyPrefixException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidS3KeyPrefixException,
  },
  InvalidS3KmsKeyArnException: {
    name: "InvalidS3KmsKeyArnException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidS3KmsKeyArnException,
  },
  InvalidSNSTopicARNException: {
    name: "InvalidSNSTopicARNException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidSNSTopicARNException,
  },
  MaxNumberOfDeliveryChannelsExceededException: {
    name: "MaxNumberOfDeliveryChannelsExceededException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: MaxNumberOfDeliveryChannelsExceededException,
  },
  NoSuchBucketException: {
    name: "NoSuchBucketException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: NoSuchBucketException,
  },
  InvalidResultTokenException: {
    name: "InvalidResultTokenException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidResultTokenException,
  },
  MaxNumberOfOrganizationConfigRulesExceededException: {
    name: "MaxNumberOfOrganizationConfigRulesExceededException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: MaxNumberOfOrganizationConfigRulesExceededException,
  },
  MaxNumberOfOrganizationConformancePacksExceededException: {
    name: "MaxNumberOfOrganizationConformancePacksExceededException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: MaxNumberOfOrganizationConformancePacksExceededException,
  },
  OrganizationConformancePackTemplateValidationException: {
    name: "OrganizationConformancePackTemplateValidationException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: OrganizationConformancePackTemplateValidationException,
  },
  MaxActiveResourcesExceededException: {
    name: "MaxActiveResourcesExceededException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: MaxActiveResourcesExceededException,
  },
  MaxNumberOfRetentionConfigurationsExceededException: {
    name: "MaxNumberOfRetentionConfigurationsExceededException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: MaxNumberOfRetentionConfigurationsExceededException,
  },
  ResourceConcurrentModificationException: {
    name: "ResourceConcurrentModificationException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ResourceConcurrentModificationException,
  },
  TooManyTagsException: {
    name: "TooManyTagsException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: TooManyTagsException,
  },
  InvalidExpressionException: {
    name: "InvalidExpressionException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidExpressionException,
  },
  NoAvailableDeliveryChannelException: {
    name: "NoAvailableDeliveryChannelException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: NoAvailableDeliveryChannelException,
  },
  IdempotentParameterMismatch: {
    name: "IdempotentParameterMismatch",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: IdempotentParameterMismatch,
  },
};

const associateResourceTypesOperation = {
  name: "AssociateResourceTypes",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.AssociateResourceTypes",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: AssociateResourceTypesRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: AssociateResourceTypesRequest,
  output: AssociateResourceTypesResponse,
  errors: [
    configServiceErrors.ConflictException,
    configServiceErrors.NoSuchConfigurationRecorderException,
    configServiceErrors.ValidationException,
  ],
} as const;

const batchGetAggregateResourceConfigOperation = {
  name: "BatchGetAggregateResourceConfig",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.BatchGetAggregateResourceConfig",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: BatchGetAggregateResourceConfigRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: BatchGetAggregateResourceConfigRequest,
  output: BatchGetAggregateResourceConfigResponse,
  errors: [
    configServiceErrors.NoSuchConfigurationAggregatorException,
    configServiceErrors.ValidationException,
  ],
} as const;

const batchGetResourceConfigOperation = {
  name: "BatchGetResourceConfig",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.BatchGetResourceConfig",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: BatchGetResourceConfigRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: BatchGetResourceConfigRequest,
  output: BatchGetResourceConfigResponse,
  errors: [
    configServiceErrors.NoAvailableConfigurationRecorderException,
    configServiceErrors.ValidationException,
  ],
} as const;

const deleteAggregationAuthorizationOperation = {
  name: "DeleteAggregationAuthorization",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.DeleteAggregationAuthorization",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteAggregationAuthorizationRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteAggregationAuthorizationRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [configServiceErrors.InvalidParameterValueException],
} as const;

const deleteConfigRuleOperation = {
  name: "DeleteConfigRule",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.DeleteConfigRule",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteConfigRuleRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteConfigRuleRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    configServiceErrors.NoSuchConfigRuleException,
    configServiceErrors.ResourceInUseException,
  ],
} as const;

const deleteConfigurationAggregatorOperation = {
  name: "DeleteConfigurationAggregator",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.DeleteConfigurationAggregator",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteConfigurationAggregatorRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteConfigurationAggregatorRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [configServiceErrors.NoSuchConfigurationAggregatorException],
} as const;

const deleteConfigurationRecorderOperation = {
  name: "DeleteConfigurationRecorder",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.DeleteConfigurationRecorder",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteConfigurationRecorderRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteConfigurationRecorderRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    configServiceErrors.NoSuchConfigurationRecorderException,
    configServiceErrors.UnmodifiableEntityException,
  ],
} as const;

const deleteConformancePackOperation = {
  name: "DeleteConformancePack",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.DeleteConformancePack",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteConformancePackRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteConformancePackRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    configServiceErrors.NoSuchConformancePackException,
    configServiceErrors.ResourceInUseException,
  ],
} as const;

const deleteConnectorOperation = {
  name: "DeleteConnector",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.DeleteConnector",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteConnectorRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteConnectorRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    configServiceErrors.ResourceNotFoundException,
    configServiceErrors.ValidationException,
  ],
} as const;

const deleteDeliveryChannelOperation = {
  name: "DeleteDeliveryChannel",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.DeleteDeliveryChannel",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteDeliveryChannelRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteDeliveryChannelRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    configServiceErrors.LastDeliveryChannelDeleteFailedException,
    configServiceErrors.NoSuchDeliveryChannelException,
  ],
} as const;

const deleteEvaluationResultsOperation = {
  name: "DeleteEvaluationResults",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.DeleteEvaluationResults",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteEvaluationResultsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteEvaluationResultsRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    configServiceErrors.NoSuchConfigRuleException,
    configServiceErrors.ResourceInUseException,
  ],
} as const;

const deleteOrganizationConfigRuleOperation = {
  name: "DeleteOrganizationConfigRule",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.DeleteOrganizationConfigRule",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteOrganizationConfigRuleRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteOrganizationConfigRuleRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    configServiceErrors.NoSuchOrganizationConfigRuleException,
    configServiceErrors.OrganizationAccessDeniedException,
    configServiceErrors.ResourceInUseException,
  ],
} as const;

const deleteOrganizationConformancePackOperation = {
  name: "DeleteOrganizationConformancePack",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.DeleteOrganizationConformancePack",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteOrganizationConformancePackRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteOrganizationConformancePackRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    configServiceErrors.NoSuchOrganizationConformancePackException,
    configServiceErrors.OrganizationAccessDeniedException,
    configServiceErrors.ResourceInUseException,
  ],
} as const;

const deletePendingAggregationRequestOperation = {
  name: "DeletePendingAggregationRequest",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.DeletePendingAggregationRequest",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeletePendingAggregationRequestRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeletePendingAggregationRequestRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [configServiceErrors.InvalidParameterValueException],
} as const;

const deleteRemediationConfigurationOperation = {
  name: "DeleteRemediationConfiguration",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.DeleteRemediationConfiguration",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteRemediationConfigurationRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteRemediationConfigurationRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    configServiceErrors.InsufficientPermissionsException,
    configServiceErrors.InvalidParameterValueException,
    configServiceErrors.NoSuchRemediationConfigurationException,
    configServiceErrors.RemediationInProgressException,
  ],
} as const;

const deleteRemediationExceptionsOperation = {
  name: "DeleteRemediationExceptions",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.DeleteRemediationExceptions",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteRemediationExceptionsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteRemediationExceptionsRequest,
  output: DeleteRemediationExceptionsResponse,
  errors: [configServiceErrors.NoSuchRemediationExceptionException],
} as const;

const deleteResourceConfigOperation = {
  name: "DeleteResourceConfig",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.DeleteResourceConfig",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteResourceConfigRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteResourceConfigRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    configServiceErrors.NoRunningConfigurationRecorderException,
    configServiceErrors.ValidationException,
  ],
} as const;

const deleteRetentionConfigurationOperation = {
  name: "DeleteRetentionConfiguration",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.DeleteRetentionConfiguration",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteRetentionConfigurationRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteRetentionConfigurationRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    configServiceErrors.InvalidParameterValueException,
    configServiceErrors.NoSuchRetentionConfigurationException,
  ],
} as const;

const deleteServiceLinkedConfigurationRecorderOperation = {
  name: "DeleteServiceLinkedConfigurationRecorder",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "StarlingDoveService.DeleteServiceLinkedConfigurationRecorder",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteServiceLinkedConfigurationRecorderRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteServiceLinkedConfigurationRecorderRequest,
  output: DeleteServiceLinkedConfigurationRecorderResponse,
  errors: [
    configServiceErrors.ConflictException,
    configServiceErrors.NoSuchConfigurationRecorderException,
    configServiceErrors.ValidationException,
  ],
} as const;

const deleteStoredQueryOperation = {
  name: "DeleteStoredQuery",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.DeleteStoredQuery",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteStoredQueryRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteStoredQueryRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    configServiceErrors.ResourceNotFoundException,
    configServiceErrors.ValidationException,
  ],
} as const;

const deliverConfigSnapshotOperation = {
  name: "DeliverConfigSnapshot",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.DeliverConfigSnapshot",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeliverConfigSnapshotRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeliverConfigSnapshotRequest,
  output: DeliverConfigSnapshotResponse,
  errors: [
    configServiceErrors.NoAvailableConfigurationRecorderException,
    configServiceErrors.NoRunningConfigurationRecorderException,
    configServiceErrors.NoSuchDeliveryChannelException,
  ],
} as const;

const describeAggregateComplianceByConfigRulesOperation = {
  name: "DescribeAggregateComplianceByConfigRules",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "StarlingDoveService.DescribeAggregateComplianceByConfigRules",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    pageSize: "Limit",
  },
  requestFields: {
    payload: DescribeAggregateComplianceByConfigRulesRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeAggregateComplianceByConfigRulesRequest,
  output: DescribeAggregateComplianceByConfigRulesResponse,
  errors: [
    configServiceErrors.InvalidLimitException,
    configServiceErrors.InvalidNextTokenException,
    configServiceErrors.NoSuchConfigurationAggregatorException,
    configServiceErrors.ValidationException,
  ],
} as const;

const describeAggregateComplianceByConformancePacksOperation = {
  name: "DescribeAggregateComplianceByConformancePacks",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "StarlingDoveService.DescribeAggregateComplianceByConformancePacks",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "AggregateComplianceByConformancePacks",
    pageSize: "Limit",
  },
  requestFields: {
    payload: DescribeAggregateComplianceByConformancePacksRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeAggregateComplianceByConformancePacksRequest,
  output: DescribeAggregateComplianceByConformancePacksResponse,
  errors: [
    configServiceErrors.InvalidLimitException,
    configServiceErrors.InvalidNextTokenException,
    configServiceErrors.NoSuchConfigurationAggregatorException,
    configServiceErrors.ValidationException,
  ],
} as const;

const describeAggregationAuthorizationsOperation = {
  name: "DescribeAggregationAuthorizations",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.DescribeAggregationAuthorizations",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "AggregationAuthorizations",
    pageSize: "Limit",
  },
  requestFields: {
    payload: DescribeAggregationAuthorizationsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeAggregationAuthorizationsRequest,
  output: DescribeAggregationAuthorizationsResponse,
  errors: [
    configServiceErrors.InvalidLimitException,
    configServiceErrors.InvalidNextTokenException,
    configServiceErrors.InvalidParameterValueException,
  ],
} as const;

const describeComplianceByConfigRuleOperation = {
  name: "DescribeComplianceByConfigRule",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.DescribeComplianceByConfigRule",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "ComplianceByConfigRules",
  },
  requestFields: {
    payload: DescribeComplianceByConfigRuleRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeComplianceByConfigRuleRequest,
  output: DescribeComplianceByConfigRuleResponse,
  errors: [
    configServiceErrors.InvalidNextTokenException,
    configServiceErrors.InvalidParameterValueException,
    configServiceErrors.NoSuchConfigRuleException,
  ],
} as const;

const describeComplianceByResourceOperation = {
  name: "DescribeComplianceByResource",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.DescribeComplianceByResource",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "ComplianceByResources",
    pageSize: "Limit",
  },
  requestFields: {
    payload: DescribeComplianceByResourceRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeComplianceByResourceRequest,
  output: DescribeComplianceByResourceResponse,
  errors: [
    configServiceErrors.InvalidNextTokenException,
    configServiceErrors.InvalidParameterValueException,
  ],
} as const;

const describeConfigRuleEvaluationStatusOperation = {
  name: "DescribeConfigRuleEvaluationStatus",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.DescribeConfigRuleEvaluationStatus",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "ConfigRulesEvaluationStatus",
    pageSize: "Limit",
  },
  requestFields: {
    payload: DescribeConfigRuleEvaluationStatusRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeConfigRuleEvaluationStatusRequest,
  output: DescribeConfigRuleEvaluationStatusResponse,
  errors: [
    configServiceErrors.InvalidNextTokenException,
    configServiceErrors.InvalidParameterValueException,
    configServiceErrors.NoSuchConfigRuleException,
  ],
} as const;

const describeConfigRulesOperation = {
  name: "DescribeConfigRules",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.DescribeConfigRules",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "ConfigRules",
  },
  requestFields: {
    payload: DescribeConfigRulesRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeConfigRulesRequest,
  output: DescribeConfigRulesResponse,
  errors: [
    configServiceErrors.InvalidNextTokenException,
    configServiceErrors.InvalidParameterValueException,
    configServiceErrors.NoSuchConfigRuleException,
  ],
} as const;

const describeConfigurationAggregatorSourcesStatusOperation = {
  name: "DescribeConfigurationAggregatorSourcesStatus",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "StarlingDoveService.DescribeConfigurationAggregatorSourcesStatus",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "AggregatedSourceStatusList",
    pageSize: "Limit",
  },
  requestFields: {
    payload: DescribeConfigurationAggregatorSourcesStatusRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeConfigurationAggregatorSourcesStatusRequest,
  output: DescribeConfigurationAggregatorSourcesStatusResponse,
  errors: [
    configServiceErrors.InvalidLimitException,
    configServiceErrors.InvalidNextTokenException,
    configServiceErrors.InvalidParameterValueException,
    configServiceErrors.NoSuchConfigurationAggregatorException,
  ],
} as const;

const describeConfigurationAggregatorsOperation = {
  name: "DescribeConfigurationAggregators",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.DescribeConfigurationAggregators",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "ConfigurationAggregators",
    pageSize: "Limit",
  },
  requestFields: {
    payload: DescribeConfigurationAggregatorsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeConfigurationAggregatorsRequest,
  output: DescribeConfigurationAggregatorsResponse,
  errors: [
    configServiceErrors.InvalidLimitException,
    configServiceErrors.InvalidNextTokenException,
    configServiceErrors.InvalidParameterValueException,
    configServiceErrors.NoSuchConfigurationAggregatorException,
  ],
} as const;

const describeConfigurationRecorderStatusOperation = {
  name: "DescribeConfigurationRecorderStatus",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.DescribeConfigurationRecorderStatus",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeConfigurationRecorderStatusRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeConfigurationRecorderStatusRequest,
  output: DescribeConfigurationRecorderStatusResponse,
  errors: [
    configServiceErrors.NoSuchConfigurationRecorderException,
    configServiceErrors.ValidationException,
  ],
} as const;

const describeConfigurationRecordersOperation = {
  name: "DescribeConfigurationRecorders",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.DescribeConfigurationRecorders",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeConfigurationRecordersRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeConfigurationRecordersRequest,
  output: DescribeConfigurationRecordersResponse,
  errors: [
    configServiceErrors.NoSuchConfigurationRecorderException,
    configServiceErrors.ValidationException,
  ],
} as const;

const describeConformancePackComplianceOperation = {
  name: "DescribeConformancePackCompliance",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.DescribeConformancePackCompliance",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "ConformancePackRuleComplianceList",
    pageSize: "Limit",
  },
  requestFields: {
    payload: DescribeConformancePackComplianceRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeConformancePackComplianceRequest,
  output: DescribeConformancePackComplianceResponse,
  errors: [
    configServiceErrors.InvalidLimitException,
    configServiceErrors.InvalidNextTokenException,
    configServiceErrors.InvalidParameterValueException,
    configServiceErrors.NoSuchConfigRuleInConformancePackException,
    configServiceErrors.NoSuchConformancePackException,
  ],
} as const;

const describeConformancePackStatusOperation = {
  name: "DescribeConformancePackStatus",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.DescribeConformancePackStatus",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "ConformancePackStatusDetails",
    pageSize: "Limit",
  },
  requestFields: {
    payload: DescribeConformancePackStatusRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeConformancePackStatusRequest,
  output: DescribeConformancePackStatusResponse,
  errors: [
    configServiceErrors.InvalidLimitException,
    configServiceErrors.InvalidNextTokenException,
    configServiceErrors.InvalidParameterValueException,
  ],
} as const;

const describeConformancePacksOperation = {
  name: "DescribeConformancePacks",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.DescribeConformancePacks",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "ConformancePackDetails",
    pageSize: "Limit",
  },
  requestFields: {
    payload: DescribeConformancePacksRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeConformancePacksRequest,
  output: DescribeConformancePacksResponse,
  errors: [
    configServiceErrors.InvalidLimitException,
    configServiceErrors.InvalidNextTokenException,
    configServiceErrors.InvalidParameterValueException,
    configServiceErrors.NoSuchConformancePackException,
  ],
} as const;

const describeDeliveryChannelStatusOperation = {
  name: "DescribeDeliveryChannelStatus",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.DescribeDeliveryChannelStatus",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeDeliveryChannelStatusRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeDeliveryChannelStatusRequest,
  output: DescribeDeliveryChannelStatusResponse,
  errors: [configServiceErrors.NoSuchDeliveryChannelException],
} as const;

const describeDeliveryChannelsOperation = {
  name: "DescribeDeliveryChannels",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.DescribeDeliveryChannels",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeDeliveryChannelsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeDeliveryChannelsRequest,
  output: DescribeDeliveryChannelsResponse,
  errors: [configServiceErrors.NoSuchDeliveryChannelException],
} as const;

const describeOrganizationConfigRuleStatusesOperation = {
  name: "DescribeOrganizationConfigRuleStatuses",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "StarlingDoveService.DescribeOrganizationConfigRuleStatuses",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "OrganizationConfigRuleStatuses",
    pageSize: "Limit",
  },
  requestFields: {
    payload: DescribeOrganizationConfigRuleStatusesRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeOrganizationConfigRuleStatusesRequest,
  output: DescribeOrganizationConfigRuleStatusesResponse,
  errors: [
    configServiceErrors.InvalidLimitException,
    configServiceErrors.InvalidNextTokenException,
    configServiceErrors.NoSuchOrganizationConfigRuleException,
    configServiceErrors.OrganizationAccessDeniedException,
  ],
} as const;

const describeOrganizationConfigRulesOperation = {
  name: "DescribeOrganizationConfigRules",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.DescribeOrganizationConfigRules",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "OrganizationConfigRules",
    pageSize: "Limit",
  },
  requestFields: {
    payload: DescribeOrganizationConfigRulesRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeOrganizationConfigRulesRequest,
  output: DescribeOrganizationConfigRulesResponse,
  errors: [
    configServiceErrors.InvalidLimitException,
    configServiceErrors.InvalidNextTokenException,
    configServiceErrors.NoSuchOrganizationConfigRuleException,
    configServiceErrors.OrganizationAccessDeniedException,
  ],
} as const;

const describeOrganizationConformancePackStatusesOperation = {
  name: "DescribeOrganizationConformancePackStatuses",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "StarlingDoveService.DescribeOrganizationConformancePackStatuses",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "OrganizationConformancePackStatuses",
    pageSize: "Limit",
  },
  requestFields: {
    payload: DescribeOrganizationConformancePackStatusesRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeOrganizationConformancePackStatusesRequest,
  output: DescribeOrganizationConformancePackStatusesResponse,
  errors: [
    configServiceErrors.InvalidLimitException,
    configServiceErrors.InvalidNextTokenException,
    configServiceErrors.NoSuchOrganizationConformancePackException,
    configServiceErrors.OrganizationAccessDeniedException,
  ],
} as const;

const describeOrganizationConformancePacksOperation = {
  name: "DescribeOrganizationConformancePacks",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.DescribeOrganizationConformancePacks",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "OrganizationConformancePacks",
    pageSize: "Limit",
  },
  requestFields: {
    payload: DescribeOrganizationConformancePacksRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeOrganizationConformancePacksRequest,
  output: DescribeOrganizationConformancePacksResponse,
  errors: [
    configServiceErrors.InvalidLimitException,
    configServiceErrors.InvalidNextTokenException,
    configServiceErrors.NoSuchOrganizationConformancePackException,
    configServiceErrors.OrganizationAccessDeniedException,
  ],
} as const;

const describePendingAggregationRequestsOperation = {
  name: "DescribePendingAggregationRequests",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.DescribePendingAggregationRequests",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "PendingAggregationRequests",
    pageSize: "Limit",
  },
  requestFields: {
    payload: DescribePendingAggregationRequestsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribePendingAggregationRequestsRequest,
  output: DescribePendingAggregationRequestsResponse,
  errors: [
    configServiceErrors.InvalidLimitException,
    configServiceErrors.InvalidNextTokenException,
    configServiceErrors.InvalidParameterValueException,
  ],
} as const;

const describeRemediationConfigurationsOperation = {
  name: "DescribeRemediationConfigurations",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.DescribeRemediationConfigurations",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeRemediationConfigurationsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeRemediationConfigurationsRequest,
  output: DescribeRemediationConfigurationsResponse,
  errors: [],
} as const;

const describeRemediationExceptionsOperation = {
  name: "DescribeRemediationExceptions",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.DescribeRemediationExceptions",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    pageSize: "Limit",
  },
  requestFields: {
    payload: DescribeRemediationExceptionsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeRemediationExceptionsRequest,
  output: DescribeRemediationExceptionsResponse,
  errors: [
    configServiceErrors.InvalidNextTokenException,
    configServiceErrors.InvalidParameterValueException,
  ],
} as const;

const describeRemediationExecutionStatusOperation = {
  name: "DescribeRemediationExecutionStatus",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.DescribeRemediationExecutionStatus",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "RemediationExecutionStatuses",
    pageSize: "Limit",
  },
  requestFields: {
    payload: DescribeRemediationExecutionStatusRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeRemediationExecutionStatusRequest,
  output: DescribeRemediationExecutionStatusResponse,
  errors: [
    configServiceErrors.InvalidNextTokenException,
    configServiceErrors.InvalidParameterValueException,
    configServiceErrors.NoSuchRemediationConfigurationException,
  ],
} as const;

const describeRetentionConfigurationsOperation = {
  name: "DescribeRetentionConfigurations",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.DescribeRetentionConfigurations",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "RetentionConfigurations",
  },
  requestFields: {
    payload: DescribeRetentionConfigurationsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeRetentionConfigurationsRequest,
  output: DescribeRetentionConfigurationsResponse,
  errors: [
    configServiceErrors.InvalidNextTokenException,
    configServiceErrors.InvalidParameterValueException,
    configServiceErrors.NoSuchRetentionConfigurationException,
  ],
} as const;

const disassociateResourceTypesOperation = {
  name: "DisassociateResourceTypes",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.DisassociateResourceTypes",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DisassociateResourceTypesRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DisassociateResourceTypesRequest,
  output: DisassociateResourceTypesResponse,
  errors: [
    configServiceErrors.ConflictException,
    configServiceErrors.NoSuchConfigurationRecorderException,
    configServiceErrors.ValidationException,
  ],
} as const;

const getAggregateComplianceDetailsByConfigRuleOperation = {
  name: "GetAggregateComplianceDetailsByConfigRule",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "StarlingDoveService.GetAggregateComplianceDetailsByConfigRule",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "AggregateEvaluationResults",
    pageSize: "Limit",
  },
  requestFields: {
    payload: GetAggregateComplianceDetailsByConfigRuleRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetAggregateComplianceDetailsByConfigRuleRequest,
  output: GetAggregateComplianceDetailsByConfigRuleResponse,
  errors: [
    configServiceErrors.InvalidLimitException,
    configServiceErrors.InvalidNextTokenException,
    configServiceErrors.NoSuchConfigurationAggregatorException,
    configServiceErrors.ValidationException,
  ],
} as const;

const getAggregateConfigRuleComplianceSummaryOperation = {
  name: "GetAggregateConfigRuleComplianceSummary",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "StarlingDoveService.GetAggregateConfigRuleComplianceSummary",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    pageSize: "Limit",
  },
  requestFields: {
    payload: GetAggregateConfigRuleComplianceSummaryRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetAggregateConfigRuleComplianceSummaryRequest,
  output: GetAggregateConfigRuleComplianceSummaryResponse,
  errors: [
    configServiceErrors.InvalidLimitException,
    configServiceErrors.InvalidNextTokenException,
    configServiceErrors.NoSuchConfigurationAggregatorException,
    configServiceErrors.ValidationException,
  ],
} as const;

const getAggregateConformancePackComplianceSummaryOperation = {
  name: "GetAggregateConformancePackComplianceSummary",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "StarlingDoveService.GetAggregateConformancePackComplianceSummary",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    pageSize: "Limit",
  },
  requestFields: {
    payload: GetAggregateConformancePackComplianceSummaryRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetAggregateConformancePackComplianceSummaryRequest,
  output: GetAggregateConformancePackComplianceSummaryResponse,
  errors: [
    configServiceErrors.InvalidLimitException,
    configServiceErrors.InvalidNextTokenException,
    configServiceErrors.NoSuchConfigurationAggregatorException,
    configServiceErrors.ValidationException,
  ],
} as const;

const getAggregateDiscoveredResourceCountsOperation = {
  name: "GetAggregateDiscoveredResourceCounts",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.GetAggregateDiscoveredResourceCounts",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    pageSize: "Limit",
  },
  requestFields: {
    payload: GetAggregateDiscoveredResourceCountsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetAggregateDiscoveredResourceCountsRequest,
  output: GetAggregateDiscoveredResourceCountsResponse,
  errors: [
    configServiceErrors.InvalidLimitException,
    configServiceErrors.InvalidNextTokenException,
    configServiceErrors.NoSuchConfigurationAggregatorException,
    configServiceErrors.ValidationException,
  ],
} as const;

const getAggregateResourceConfigOperation = {
  name: "GetAggregateResourceConfig",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.GetAggregateResourceConfig",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetAggregateResourceConfigRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetAggregateResourceConfigRequest,
  output: GetAggregateResourceConfigResponse,
  errors: [
    configServiceErrors.NoSuchConfigurationAggregatorException,
    configServiceErrors.OversizedConfigurationItemException,
    configServiceErrors.ResourceNotDiscoveredException,
    configServiceErrors.ValidationException,
  ],
} as const;

const getComplianceDetailsByConfigRuleOperation = {
  name: "GetComplianceDetailsByConfigRule",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.GetComplianceDetailsByConfigRule",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "EvaluationResults",
    pageSize: "Limit",
  },
  requestFields: {
    payload: GetComplianceDetailsByConfigRuleRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetComplianceDetailsByConfigRuleRequest,
  output: GetComplianceDetailsByConfigRuleResponse,
  errors: [
    configServiceErrors.InvalidNextTokenException,
    configServiceErrors.InvalidParameterValueException,
    configServiceErrors.NoSuchConfigRuleException,
  ],
} as const;

const getComplianceDetailsByResourceOperation = {
  name: "GetComplianceDetailsByResource",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.GetComplianceDetailsByResource",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "EvaluationResults",
  },
  requestFields: {
    payload: GetComplianceDetailsByResourceRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetComplianceDetailsByResourceRequest,
  output: GetComplianceDetailsByResourceResponse,
  errors: [configServiceErrors.InvalidParameterValueException],
} as const;

const getComplianceSummaryByConfigRuleOperation = {
  name: "GetComplianceSummaryByConfigRule",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.GetComplianceSummaryByConfigRule",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: Unit.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Unit,
  output: GetComplianceSummaryByConfigRuleResponse,
  errors: [],
} as const;

const getComplianceSummaryByResourceTypeOperation = {
  name: "GetComplianceSummaryByResourceType",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.GetComplianceSummaryByResourceType",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetComplianceSummaryByResourceTypeRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetComplianceSummaryByResourceTypeRequest,
  output: GetComplianceSummaryByResourceTypeResponse,
  errors: [configServiceErrors.InvalidParameterValueException],
} as const;

const getConformancePackComplianceDetailsOperation = {
  name: "GetConformancePackComplianceDetails",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.GetConformancePackComplianceDetails",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    pageSize: "Limit",
  },
  requestFields: {
    payload: GetConformancePackComplianceDetailsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetConformancePackComplianceDetailsRequest,
  output: GetConformancePackComplianceDetailsResponse,
  errors: [
    configServiceErrors.InvalidLimitException,
    configServiceErrors.InvalidNextTokenException,
    configServiceErrors.InvalidParameterValueException,
    configServiceErrors.NoSuchConfigRuleInConformancePackException,
    configServiceErrors.NoSuchConformancePackException,
  ],
} as const;

const getConformancePackComplianceSummaryOperation = {
  name: "GetConformancePackComplianceSummary",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.GetConformancePackComplianceSummary",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "ConformancePackComplianceSummaryList",
    pageSize: "Limit",
  },
  requestFields: {
    payload: GetConformancePackComplianceSummaryRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetConformancePackComplianceSummaryRequest,
  output: GetConformancePackComplianceSummaryResponse,
  errors: [
    configServiceErrors.InvalidLimitException,
    configServiceErrors.InvalidNextTokenException,
    configServiceErrors.NoSuchConformancePackException,
  ],
} as const;

const getConnectorOperation = {
  name: "GetConnector",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.GetConnector",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetConnectorRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetConnectorRequest,
  output: GetConnectorResponse,
  errors: [
    configServiceErrors.ResourceNotFoundException,
    configServiceErrors.ValidationException,
  ],
} as const;

const getCustomRulePolicyOperation = {
  name: "GetCustomRulePolicy",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.GetCustomRulePolicy",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetCustomRulePolicyRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetCustomRulePolicyRequest,
  output: GetCustomRulePolicyResponse,
  errors: [configServiceErrors.NoSuchConfigRuleException],
} as const;

const getDiscoveredResourceCountsOperation = {
  name: "GetDiscoveredResourceCounts",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.GetDiscoveredResourceCounts",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    pageSize: "limit",
  },
  requestFields: {
    payload: GetDiscoveredResourceCountsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetDiscoveredResourceCountsRequest,
  output: GetDiscoveredResourceCountsResponse,
  errors: [
    configServiceErrors.InvalidLimitException,
    configServiceErrors.InvalidNextTokenException,
    configServiceErrors.ValidationException,
  ],
} as const;

const getOrganizationConfigRuleDetailedStatusOperation = {
  name: "GetOrganizationConfigRuleDetailedStatus",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "StarlingDoveService.GetOrganizationConfigRuleDetailedStatus",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "OrganizationConfigRuleDetailedStatus",
    pageSize: "Limit",
  },
  requestFields: {
    payload: GetOrganizationConfigRuleDetailedStatusRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetOrganizationConfigRuleDetailedStatusRequest,
  output: GetOrganizationConfigRuleDetailedStatusResponse,
  errors: [
    configServiceErrors.InvalidLimitException,
    configServiceErrors.InvalidNextTokenException,
    configServiceErrors.NoSuchOrganizationConfigRuleException,
    configServiceErrors.OrganizationAccessDeniedException,
  ],
} as const;

const getOrganizationConformancePackDetailedStatusOperation = {
  name: "GetOrganizationConformancePackDetailedStatus",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "StarlingDoveService.GetOrganizationConformancePackDetailedStatus",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "OrganizationConformancePackDetailedStatuses",
    pageSize: "Limit",
  },
  requestFields: {
    payload: GetOrganizationConformancePackDetailedStatusRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetOrganizationConformancePackDetailedStatusRequest,
  output: GetOrganizationConformancePackDetailedStatusResponse,
  errors: [
    configServiceErrors.InvalidLimitException,
    configServiceErrors.InvalidNextTokenException,
    configServiceErrors.NoSuchOrganizationConformancePackException,
    configServiceErrors.OrganizationAccessDeniedException,
  ],
} as const;

const getOrganizationCustomRulePolicyOperation = {
  name: "GetOrganizationCustomRulePolicy",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.GetOrganizationCustomRulePolicy",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetOrganizationCustomRulePolicyRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetOrganizationCustomRulePolicyRequest,
  output: GetOrganizationCustomRulePolicyResponse,
  errors: [
    configServiceErrors.NoSuchOrganizationConfigRuleException,
    configServiceErrors.OrganizationAccessDeniedException,
  ],
} as const;

const getResourceConfigHistoryOperation = {
  name: "GetResourceConfigHistory",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.GetResourceConfigHistory",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    items: "configurationItems",
    pageSize: "limit",
  },
  requestFields: {
    payload: GetResourceConfigHistoryRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetResourceConfigHistoryRequest,
  output: GetResourceConfigHistoryResponse,
  errors: [
    configServiceErrors.InvalidLimitException,
    configServiceErrors.InvalidNextTokenException,
    configServiceErrors.InvalidTimeRangeException,
    configServiceErrors.NoAvailableConfigurationRecorderException,
    configServiceErrors.ResourceNotDiscoveredException,
    configServiceErrors.ValidationException,
  ],
} as const;

const getResourceEvaluationSummaryOperation = {
  name: "GetResourceEvaluationSummary",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.GetResourceEvaluationSummary",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetResourceEvaluationSummaryRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetResourceEvaluationSummaryRequest,
  output: GetResourceEvaluationSummaryResponse,
  errors: [configServiceErrors.ResourceNotFoundException],
} as const;

const getStoredQueryOperation = {
  name: "GetStoredQuery",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.GetStoredQuery",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetStoredQueryRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetStoredQueryRequest,
  output: GetStoredQueryResponse,
  errors: [
    configServiceErrors.ResourceNotFoundException,
    configServiceErrors.ValidationException,
  ],
} as const;

const listAggregateDiscoveredResourcesOperation = {
  name: "ListAggregateDiscoveredResources",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.ListAggregateDiscoveredResources",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "ResourceIdentifiers",
    pageSize: "Limit",
  },
  requestFields: {
    payload: ListAggregateDiscoveredResourcesRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListAggregateDiscoveredResourcesRequest,
  output: ListAggregateDiscoveredResourcesResponse,
  errors: [
    configServiceErrors.InvalidLimitException,
    configServiceErrors.InvalidNextTokenException,
    configServiceErrors.NoSuchConfigurationAggregatorException,
    configServiceErrors.ValidationException,
  ],
} as const;

const listConfigurationRecordersOperation = {
  name: "ListConfigurationRecorders",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.ListConfigurationRecorders",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "ConfigurationRecorderSummaries",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: ListConfigurationRecordersRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListConfigurationRecordersRequest,
  output: ListConfigurationRecordersResponse,
  errors: [configServiceErrors.ValidationException],
} as const;

const listConformancePackComplianceScoresOperation = {
  name: "ListConformancePackComplianceScores",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.ListConformancePackComplianceScores",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    pageSize: "Limit",
  },
  requestFields: {
    payload: ListConformancePackComplianceScoresRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListConformancePackComplianceScoresRequest,
  output: ListConformancePackComplianceScoresResponse,
  errors: [
    configServiceErrors.InvalidLimitException,
    configServiceErrors.InvalidNextTokenException,
    configServiceErrors.InvalidParameterValueException,
  ],
} as const;

const listConnectorsOperation = {
  name: "ListConnectors",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.ListConnectors",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "ConnectorSummaries",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: ListConnectorsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListConnectorsRequest,
  output: ListConnectorsResponse,
  errors: [configServiceErrors.ValidationException],
} as const;

const listDiscoveredResourcesOperation = {
  name: "ListDiscoveredResources",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.ListDiscoveredResources",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    items: "resourceIdentifiers",
    pageSize: "limit",
  },
  requestFields: {
    payload: ListDiscoveredResourcesRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListDiscoveredResourcesRequest,
  output: ListDiscoveredResourcesResponse,
  errors: [
    configServiceErrors.InvalidLimitException,
    configServiceErrors.InvalidNextTokenException,
    configServiceErrors.NoAvailableConfigurationRecorderException,
    configServiceErrors.ValidationException,
  ],
} as const;

const listResourceEvaluationsOperation = {
  name: "ListResourceEvaluations",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.ListResourceEvaluations",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "ResourceEvaluations",
    pageSize: "Limit",
  },
  requestFields: {
    payload: ListResourceEvaluationsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListResourceEvaluationsRequest,
  output: ListResourceEvaluationsResponse,
  errors: [
    configServiceErrors.InvalidNextTokenException,
    configServiceErrors.InvalidParameterValueException,
    configServiceErrors.InvalidTimeRangeException,
  ],
} as const;

const listStoredQueriesOperation = {
  name: "ListStoredQueries",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.ListStoredQueries",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: ListStoredQueriesRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListStoredQueriesRequest,
  output: ListStoredQueriesResponse,
  errors: [
    configServiceErrors.InvalidNextTokenException,
    configServiceErrors.ValidationException,
  ],
} as const;

const listTagsForResourceOperation = {
  name: "ListTagsForResource",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.ListTagsForResource",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "Tags",
    pageSize: "Limit",
  },
  requestFields: {
    payload: ListTagsForResourceRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListTagsForResourceRequest,
  output: ListTagsForResourceResponse,
  errors: [
    configServiceErrors.InvalidLimitException,
    configServiceErrors.InvalidNextTokenException,
    configServiceErrors.ResourceNotFoundException,
    configServiceErrors.ValidationException,
  ],
} as const;

const putAggregationAuthorizationOperation = {
  name: "PutAggregationAuthorization",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.PutAggregationAuthorization",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: PutAggregationAuthorizationRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: PutAggregationAuthorizationRequest,
  output: PutAggregationAuthorizationResponse,
  errors: [configServiceErrors.InvalidParameterValueException],
} as const;

const putConfigRuleOperation = {
  name: "PutConfigRule",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.PutConfigRule",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: PutConfigRuleRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: PutConfigRuleRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    configServiceErrors.InsufficientPermissionsException,
    configServiceErrors.InvalidParameterValueException,
    configServiceErrors.MaxNumberOfConfigRulesExceededException,
    configServiceErrors.NoAvailableConfigurationRecorderException,
    configServiceErrors.ResourceInUseException,
  ],
} as const;

const putConfigurationAggregatorOperation = {
  name: "PutConfigurationAggregator",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.PutConfigurationAggregator",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: PutConfigurationAggregatorRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: PutConfigurationAggregatorRequest,
  output: PutConfigurationAggregatorResponse,
  errors: [
    configServiceErrors.InvalidParameterValueException,
    configServiceErrors.InvalidRoleException,
    configServiceErrors.LimitExceededException,
    configServiceErrors.NoAvailableOrganizationException,
    configServiceErrors.OrganizationAccessDeniedException,
    configServiceErrors.OrganizationAllFeaturesNotEnabledException,
  ],
} as const;

const putConfigurationRecorderOperation = {
  name: "PutConfigurationRecorder",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.PutConfigurationRecorder",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: PutConfigurationRecorderRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: PutConfigurationRecorderRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    configServiceErrors.InvalidConfigurationRecorderNameException,
    configServiceErrors.InvalidRecordingGroupException,
    configServiceErrors.InvalidRoleException,
    configServiceErrors.MaxNumberOfConfigurationRecordersExceededException,
    configServiceErrors.UnmodifiableEntityException,
    configServiceErrors.ValidationException,
  ],
} as const;

const putConformancePackOperation = {
  name: "PutConformancePack",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.PutConformancePack",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: PutConformancePackRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: PutConformancePackRequest,
  output: PutConformancePackResponse,
  errors: [
    configServiceErrors.ConformancePackTemplateValidationException,
    configServiceErrors.InsufficientPermissionsException,
    configServiceErrors.InvalidParameterValueException,
    configServiceErrors.MaxNumberOfConformancePacksExceededException,
    configServiceErrors.ResourceInUseException,
  ],
} as const;

const putConnectorOperation = {
  name: "PutConnector",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.PutConnector",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: PutConnectorRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: PutConnectorRequest,
  output: PutConnectorResponse,
  errors: [
    configServiceErrors.ConflictException,
    configServiceErrors.InsufficientPermissionsException,
    configServiceErrors.MaxNumberOfConnectorsExceededException,
    configServiceErrors.ValidationException,
  ],
} as const;

const putDeliveryChannelOperation = {
  name: "PutDeliveryChannel",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.PutDeliveryChannel",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: PutDeliveryChannelRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: PutDeliveryChannelRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    configServiceErrors.InsufficientDeliveryPolicyException,
    configServiceErrors.InvalidDeliveryChannelNameException,
    configServiceErrors.InvalidS3KeyPrefixException,
    configServiceErrors.InvalidS3KmsKeyArnException,
    configServiceErrors.InvalidSNSTopicARNException,
    configServiceErrors.MaxNumberOfDeliveryChannelsExceededException,
    configServiceErrors.NoAvailableConfigurationRecorderException,
    configServiceErrors.NoSuchBucketException,
  ],
} as const;

const putEvaluationsOperation = {
  name: "PutEvaluations",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.PutEvaluations",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: PutEvaluationsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: PutEvaluationsRequest,
  output: PutEvaluationsResponse,
  errors: [
    configServiceErrors.InvalidParameterValueException,
    configServiceErrors.InvalidResultTokenException,
    configServiceErrors.NoSuchConfigRuleException,
  ],
} as const;

const putExternalEvaluationOperation = {
  name: "PutExternalEvaluation",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.PutExternalEvaluation",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: PutExternalEvaluationRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: PutExternalEvaluationRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    configServiceErrors.InvalidParameterValueException,
    configServiceErrors.NoSuchConfigRuleException,
  ],
} as const;

const putOrganizationConfigRuleOperation = {
  name: "PutOrganizationConfigRule",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.PutOrganizationConfigRule",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: PutOrganizationConfigRuleRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: PutOrganizationConfigRuleRequest,
  output: PutOrganizationConfigRuleResponse,
  errors: [
    configServiceErrors.InsufficientPermissionsException,
    configServiceErrors.InvalidParameterValueException,
    configServiceErrors.MaxNumberOfOrganizationConfigRulesExceededException,
    configServiceErrors.NoAvailableOrganizationException,
    configServiceErrors.OrganizationAccessDeniedException,
    configServiceErrors.OrganizationAllFeaturesNotEnabledException,
    configServiceErrors.ResourceInUseException,
    configServiceErrors.ValidationException,
  ],
} as const;

const putOrganizationConformancePackOperation = {
  name: "PutOrganizationConformancePack",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.PutOrganizationConformancePack",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: PutOrganizationConformancePackRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: PutOrganizationConformancePackRequest,
  output: PutOrganizationConformancePackResponse,
  errors: [
    configServiceErrors.InsufficientPermissionsException,
    configServiceErrors.MaxNumberOfOrganizationConformancePacksExceededException,
    configServiceErrors.NoAvailableOrganizationException,
    configServiceErrors.OrganizationAccessDeniedException,
    configServiceErrors.OrganizationAllFeaturesNotEnabledException,
    configServiceErrors.OrganizationConformancePackTemplateValidationException,
    configServiceErrors.ResourceInUseException,
    configServiceErrors.ValidationException,
  ],
} as const;

const putRemediationConfigurationsOperation = {
  name: "PutRemediationConfigurations",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.PutRemediationConfigurations",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: PutRemediationConfigurationsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: PutRemediationConfigurationsRequest,
  output: PutRemediationConfigurationsResponse,
  errors: [
    configServiceErrors.InsufficientPermissionsException,
    configServiceErrors.InvalidParameterValueException,
  ],
} as const;

const putRemediationExceptionsOperation = {
  name: "PutRemediationExceptions",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.PutRemediationExceptions",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: PutRemediationExceptionsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: PutRemediationExceptionsRequest,
  output: PutRemediationExceptionsResponse,
  errors: [
    configServiceErrors.InsufficientPermissionsException,
    configServiceErrors.InvalidParameterValueException,
  ],
} as const;

const putResourceConfigOperation = {
  name: "PutResourceConfig",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.PutResourceConfig",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: PutResourceConfigRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: PutResourceConfigRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    configServiceErrors.InsufficientPermissionsException,
    configServiceErrors.MaxActiveResourcesExceededException,
    configServiceErrors.NoRunningConfigurationRecorderException,
    configServiceErrors.ValidationException,
  ],
} as const;

const putRetentionConfigurationOperation = {
  name: "PutRetentionConfiguration",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.PutRetentionConfiguration",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: PutRetentionConfigurationRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: PutRetentionConfigurationRequest,
  output: PutRetentionConfigurationResponse,
  errors: [
    configServiceErrors.InvalidParameterValueException,
    configServiceErrors.MaxNumberOfRetentionConfigurationsExceededException,
  ],
} as const;

const putServiceLinkedConfigurationRecorderOperation = {
  name: "PutServiceLinkedConfigurationRecorder",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.PutServiceLinkedConfigurationRecorder",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: PutServiceLinkedConfigurationRecorderRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: PutServiceLinkedConfigurationRecorderRequest,
  output: PutServiceLinkedConfigurationRecorderResponse,
  errors: [
    configServiceErrors.ConflictException,
    configServiceErrors.InsufficientPermissionsException,
    configServiceErrors.LimitExceededException,
    configServiceErrors.ValidationException,
  ],
} as const;

const putStoredQueryOperation = {
  name: "PutStoredQuery",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.PutStoredQuery",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: PutStoredQueryRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: PutStoredQueryRequest,
  output: PutStoredQueryResponse,
  errors: [
    configServiceErrors.ResourceConcurrentModificationException,
    configServiceErrors.TooManyTagsException,
    configServiceErrors.ValidationException,
  ],
} as const;

const putThirdPartyServiceLinkedConfigurationRecorderOperation = {
  name: "PutThirdPartyServiceLinkedConfigurationRecorder",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "StarlingDoveService.PutThirdPartyServiceLinkedConfigurationRecorder",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: PutThirdPartyServiceLinkedConfigurationRecorderRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: PutThirdPartyServiceLinkedConfigurationRecorderRequest,
  output: PutThirdPartyServiceLinkedConfigurationRecorderResponse,
  errors: [
    configServiceErrors.ConflictException,
    configServiceErrors.InsufficientPermissionsException,
    configServiceErrors.ValidationException,
  ],
} as const;

const selectAggregateResourceConfigOperation = {
  name: "SelectAggregateResourceConfig",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.SelectAggregateResourceConfig",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "Results",
    pageSize: "Limit",
  },
  requestFields: {
    payload: SelectAggregateResourceConfigRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: SelectAggregateResourceConfigRequest,
  output: SelectAggregateResourceConfigResponse,
  errors: [
    configServiceErrors.InvalidExpressionException,
    configServiceErrors.InvalidLimitException,
    configServiceErrors.InvalidNextTokenException,
    configServiceErrors.NoSuchConfigurationAggregatorException,
  ],
} as const;

const selectResourceConfigOperation = {
  name: "SelectResourceConfig",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.SelectResourceConfig",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "Results",
    pageSize: "Limit",
  },
  requestFields: {
    payload: SelectResourceConfigRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: SelectResourceConfigRequest,
  output: SelectResourceConfigResponse,
  errors: [
    configServiceErrors.InvalidExpressionException,
    configServiceErrors.InvalidLimitException,
    configServiceErrors.InvalidNextTokenException,
  ],
} as const;

const startConfigRulesEvaluationOperation = {
  name: "StartConfigRulesEvaluation",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.StartConfigRulesEvaluation",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: StartConfigRulesEvaluationRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: StartConfigRulesEvaluationRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    configServiceErrors.InvalidParameterValueException,
    configServiceErrors.LimitExceededException,
    configServiceErrors.NoSuchConfigRuleException,
    configServiceErrors.ResourceInUseException,
  ],
} as const;

const startConfigurationRecorderOperation = {
  name: "StartConfigurationRecorder",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.StartConfigurationRecorder",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: StartConfigurationRecorderRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: StartConfigurationRecorderRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    configServiceErrors.NoAvailableDeliveryChannelException,
    configServiceErrors.NoSuchConfigurationRecorderException,
    configServiceErrors.UnmodifiableEntityException,
  ],
} as const;

const startRemediationExecutionOperation = {
  name: "StartRemediationExecution",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.StartRemediationExecution",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: StartRemediationExecutionRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: StartRemediationExecutionRequest,
  output: StartRemediationExecutionResponse,
  errors: [
    configServiceErrors.InsufficientPermissionsException,
    configServiceErrors.InvalidParameterValueException,
    configServiceErrors.NoSuchRemediationConfigurationException,
  ],
} as const;

const startResourceEvaluationOperation = {
  name: "StartResourceEvaluation",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.StartResourceEvaluation",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: StartResourceEvaluationRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: StartResourceEvaluationRequest,
  output: StartResourceEvaluationResponse,
  errors: [
    configServiceErrors.IdempotentParameterMismatch,
    configServiceErrors.InvalidParameterValueException,
  ],
} as const;

const stopConfigurationRecorderOperation = {
  name: "StopConfigurationRecorder",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.StopConfigurationRecorder",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: StopConfigurationRecorderRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: StopConfigurationRecorderRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    configServiceErrors.NoSuchConfigurationRecorderException,
    configServiceErrors.UnmodifiableEntityException,
  ],
} as const;

const tagResourceOperation = {
  name: "TagResource",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.TagResource",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: TagResourceRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: TagResourceRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    configServiceErrors.ResourceNotFoundException,
    configServiceErrors.TooManyTagsException,
    configServiceErrors.ValidationException,
  ],
} as const;

const untagResourceOperation = {
  name: "UntagResource",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "StarlingDoveService.UntagResource",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UntagResourceRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UntagResourceRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    configServiceErrors.ResourceNotFoundException,
    configServiceErrors.ValidationException,
  ],
} as const;

/** The makeConfigServiceClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeConfigServiceClient = Fx.Effect.map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(configServiceService);
  const bindOperationPages = aws.bindOperationPages(configServiceService);
  return {
    /** Adds all resource types specified in the ResourceTypes list to the RecordingGroup of specified configuration recorder and includes those resource types when recording. */
    associateResourceTypes: bindOperation(associateResourceTypesOperation),
    /** Returns the current configuration items for resources that are present in your Config aggregator. The operation also returns a list of resources that are not processed in the current request. If there are no unprocessed resources, the operation returns an empty unprocessedResourceIdentifiers list. */
    batchGetAggregateResourceConfig: bindOperation(
      batchGetAggregateResourceConfigOperation,
    ),
    /** Returns the BaseConfigurationItem for one or more requested resources. The operation also returns a list of resources that are not processed in the current request. If there are no unprocessed resources, the operation returns an empty unprocessedResourceKeys list. */
    batchGetResourceConfig: bindOperation(batchGetResourceConfigOperation),
    /** Deletes the authorization granted to the specified configuration aggregator account in a specified region. Success means AWS accepted the request. */
    deleteAggregationAuthorization: bindOperation(
      deleteAggregationAuthorizationOperation,
    ),
    /** Deletes the specified Config rule and all of its evaluation results. Success means AWS accepted the request. */
    deleteConfigRule: bindOperation(deleteConfigRuleOperation),
    /** Deletes the specified configuration aggregator and the aggregated data associated with the aggregator. Success means AWS accepted the request. */
    deleteConfigurationAggregator: bindOperation(
      deleteConfigurationAggregatorOperation,
    ),
    /** Deletes the customer managed configuration recorder. Success means AWS accepted the request. */
    deleteConfigurationRecorder: bindOperation(
      deleteConfigurationRecorderOperation,
    ),
    /** Deletes the specified conformance pack and all the Config rules, remediation actions, and all evaluation results within that conformance pack. Success means AWS accepted the request. */
    deleteConformancePack: bindOperation(deleteConformancePackOperation),
    /** Deletes the specified connector. Success means AWS accepted the request. */
    deleteConnector: bindOperation(deleteConnectorOperation),
    /** Deletes the delivery channel. Success means AWS accepted the request. */
    deleteDeliveryChannel: bindOperation(deleteDeliveryChannelOperation),
    /** Deletes the evaluation results for the specified Config rule. You can specify one Config rule per request. After you delete the evaluation results, you can call the StartConfigRulesEvaluation API to start evaluating your Amazon Web Services resources against the rule. Success means AWS accepted the request. */
    deleteEvaluationResults: bindOperation(deleteEvaluationResultsOperation),
    /** Deletes the specified organization Config rule and all of its evaluation results from all member accounts in that organization. Success means AWS accepted the request. */
    deleteOrganizationConfigRule: bindOperation(
      deleteOrganizationConfigRuleOperation,
    ),
    /** Deletes the specified organization conformance pack and all of the Config rules and remediation actions from all member accounts in that organization. Success means AWS accepted the request. */
    deleteOrganizationConformancePack: bindOperation(
      deleteOrganizationConformancePackOperation,
    ),
    /** Deletes pending authorization requests for a specified aggregator account in a specified region. Success means AWS accepted the request. */
    deletePendingAggregationRequest: bindOperation(
      deletePendingAggregationRequestOperation,
    ),
    /** Deletes the remediation configuration. Success means AWS accepted the request. */
    deleteRemediationConfiguration: bindOperation(
      deleteRemediationConfigurationOperation,
    ),
    /** Deletes one or more remediation exceptions mentioned in the resource keys. */
    deleteRemediationExceptions: bindOperation(
      deleteRemediationExceptionsOperation,
    ),
    /** Records the configuration state for a custom resource that has been deleted. This API records a new ConfigurationItem with a ResourceDeleted status. You can retrieve the ConfigurationItems recorded for this resource in your Config History. Success means AWS accepted the request. */
    deleteResourceConfig: bindOperation(deleteResourceConfigOperation),
    /** Deletes the retention configuration. Success means AWS accepted the request. */
    deleteRetentionConfiguration: bindOperation(
      deleteRetentionConfigurationOperation,
    ),
    /** Deletes an existing service-linked configuration recorder. */
    deleteServiceLinkedConfigurationRecorder: bindOperation(
      deleteServiceLinkedConfigurationRecorderOperation,
    ),
    /** Deletes the stored query for a single Amazon Web Services account and a single Amazon Web Services Region. Success means AWS accepted the request. */
    deleteStoredQuery: bindOperation(deleteStoredQueryOperation),
    /** Schedules delivery of a configuration snapshot to the Amazon S3 bucket in the specified delivery channel. After the delivery has started, Config sends the following notifications using an Amazon SNS topic that you have specified. */
    deliverConfigSnapshot: bindOperation(deliverConfigSnapshotOperation),
    /** Returns a list of compliant and noncompliant rules with the number of resources for compliant and noncompliant rules. Does not display rules that do not have compliance results. This call returns one page. Use describeAggregateComplianceByConfigRulesPages to read subsequent pages. */
    describeAggregateComplianceByConfigRules: bindOperation(
      describeAggregateComplianceByConfigRulesOperation,
    ),
    /** Returns a list of the existing and deleted conformance packs and their associated compliance status with the count of compliant and noncompliant Config rules within each conformance pack. Also returns the total rule count which includes compliant rules, noncompliant rules, and rules that cannot be evaluated due to insufficient data. This call returns one page. Use describeAggregateComplianceByConformancePacksPages to read subsequent pages. */
    describeAggregateComplianceByConformancePacks: bindOperation(
      describeAggregateComplianceByConformancePacksOperation,
    ),
    /** Returns a list of authorizations granted to various aggregator accounts and regions. This call returns one page. Use describeAggregationAuthorizationsPages to read subsequent pages. */
    describeAggregationAuthorizations: bindOperation(
      describeAggregationAuthorizationsOperation,
    ),
    /** Indicates whether the specified Config rules are compliant. If a rule is noncompliant, this operation returns the number of Amazon Web Services resources that do not comply with the rule. This call returns one page. Use describeComplianceByConfigRulePages to read subsequent pages. */
    describeComplianceByConfigRule: bindOperation(
      describeComplianceByConfigRuleOperation,
    ),
    /** Indicates whether the specified Amazon Web Services resources are compliant. If a resource is noncompliant, this operation returns the number of Config rules that the resource does not comply with. This call returns one page. Use describeComplianceByResourcePages to read subsequent pages. */
    describeComplianceByResource: bindOperation(
      describeComplianceByResourceOperation,
    ),
    /** Returns status information for each of your Config managed rules. The status includes information such as the last time Config invoked the rule, the last time Config failed to invoke the rule, and the related error for the last failure. This call returns one page. Use describeConfigRuleEvaluationStatusPages to read subsequent pages. */
    describeConfigRuleEvaluationStatus: bindOperation(
      describeConfigRuleEvaluationStatusOperation,
    ),
    /** Returns details about your Config rules. This call returns one page. Use describeConfigRulesPages to read subsequent pages. */
    describeConfigRules: bindOperation(describeConfigRulesOperation),
    /** Returns status information for sources within an aggregator. The status includes information about the last time Config verified authorization between the source account and an aggregator account. In case of a failure, the status contains the related error code or message. This call returns one page. Use describeConfigurationAggregatorSourcesStatusPages to read subsequent pages. */
    describeConfigurationAggregatorSourcesStatus: bindOperation(
      describeConfigurationAggregatorSourcesStatusOperation,
    ),
    /** Returns the details of one or more configuration aggregators. If the configuration aggregator is not specified, this operation returns the details for all the configuration aggregators associated with the account. This call returns one page. Use describeConfigurationAggregatorsPages to read subsequent pages. */
    describeConfigurationAggregators: bindOperation(
      describeConfigurationAggregatorsOperation,
    ),
    /** Returns the current status of the configuration recorder you specify as well as the status of the last recording event for the configuration recorders. */
    describeConfigurationRecorderStatus: bindOperation(
      describeConfigurationRecorderStatusOperation,
    ),
    /** Returns details for the configuration recorder you specify. */
    describeConfigurationRecorders: bindOperation(
      describeConfigurationRecordersOperation,
    ),
    /** Returns compliance details for each rule in that conformance pack. This call returns one page. Use describeConformancePackCompliancePages to read subsequent pages. */
    describeConformancePackCompliance: bindOperation(
      describeConformancePackComplianceOperation,
    ),
    /** Provides one or more conformance packs deployment status. This call returns one page. Use describeConformancePackStatusPages to read subsequent pages. */
    describeConformancePackStatus: bindOperation(
      describeConformancePackStatusOperation,
    ),
    /** Returns a list of one or more conformance packs. This call returns one page. Use describeConformancePacksPages to read subsequent pages. */
    describeConformancePacks: bindOperation(describeConformancePacksOperation),
    /** Returns the current status of the specified delivery channel. If a delivery channel is not specified, this operation returns the current status of all delivery channels associated with the account. */
    describeDeliveryChannelStatus: bindOperation(
      describeDeliveryChannelStatusOperation,
    ),
    /** Returns details about the specified delivery channel. If a delivery channel is not specified, this operation returns the details of all delivery channels associated with the account. */
    describeDeliveryChannels: bindOperation(describeDeliveryChannelsOperation),
    /** Provides organization Config rule deployment status for an organization. This call returns one page. Use describeOrganizationConfigRuleStatusesPages to read subsequent pages. */
    describeOrganizationConfigRuleStatuses: bindOperation(
      describeOrganizationConfigRuleStatusesOperation,
    ),
    /** Returns a list of organization Config rules. This call returns one page. Use describeOrganizationConfigRulesPages to read subsequent pages. */
    describeOrganizationConfigRules: bindOperation(
      describeOrganizationConfigRulesOperation,
    ),
    /** Provides organization conformance pack deployment status for an organization. This call returns one page. Use describeOrganizationConformancePackStatusesPages to read subsequent pages. */
    describeOrganizationConformancePackStatuses: bindOperation(
      describeOrganizationConformancePackStatusesOperation,
    ),
    /** Returns a list of organization conformance packs. This call returns one page. Use describeOrganizationConformancePacksPages to read subsequent pages. */
    describeOrganizationConformancePacks: bindOperation(
      describeOrganizationConformancePacksOperation,
    ),
    /** Returns a list of all pending aggregation requests. This call returns one page. Use describePendingAggregationRequestsPages to read subsequent pages. */
    describePendingAggregationRequests: bindOperation(
      describePendingAggregationRequestsOperation,
    ),
    /** Returns the details of one or more remediation configurations. */
    describeRemediationConfigurations: bindOperation(
      describeRemediationConfigurationsOperation,
    ),
    /** Returns the details of one or more remediation exceptions. A detailed view of a remediation exception for a set of resources that includes an explanation of an exception and the time when the exception will be deleted. When you specify the limit and the next token, you receive a paginated response. This call returns one page. Use describeRemediationExceptionsPages to read subsequent pages. */
    describeRemediationExceptions: bindOperation(
      describeRemediationExceptionsOperation,
    ),
    /** Provides a detailed view of a Remediation Execution for a set of resources including state, timestamps for when steps for the remediation execution occur, and any error messages for steps that have failed. When you specify the limit and the next token, you receive a paginated response. This call returns one page. Use describeRemediationExecutionStatusPages to read subsequent pages. */
    describeRemediationExecutionStatus: bindOperation(
      describeRemediationExecutionStatusOperation,
    ),
    /** Returns the details of one or more retention configurations. If the retention configuration name is not specified, this operation returns the details for all the retention configurations for that account. This call returns one page. Use describeRetentionConfigurationsPages to read subsequent pages. */
    describeRetentionConfigurations: bindOperation(
      describeRetentionConfigurationsOperation,
    ),
    /** Removes all resource types specified in the ResourceTypes list from the RecordingGroup of configuration recorder and excludes these resource types when recording. */
    disassociateResourceTypes: bindOperation(
      disassociateResourceTypesOperation,
    ),
    /** Returns the evaluation results for the specified Config rule for a specific resource in a rule. The results indicate which Amazon Web Services resources were evaluated by the rule, when each resource was last evaluated, and whether each resource complies with the rule. This call returns one page. Use getAggregateComplianceDetailsByConfigRulePages to read subsequent pages. */
    getAggregateComplianceDetailsByConfigRule: bindOperation(
      getAggregateComplianceDetailsByConfigRuleOperation,
    ),
    /** Returns the number of compliant and noncompliant rules for one or more accounts and regions in an aggregator. This call returns one page. Use getAggregateConfigRuleComplianceSummaryPages to read subsequent pages. */
    getAggregateConfigRuleComplianceSummary: bindOperation(
      getAggregateConfigRuleComplianceSummaryOperation,
    ),
    /** Returns the count of compliant and noncompliant conformance packs across all Amazon Web Services accounts and Amazon Web Services Regions in an aggregator. You can filter based on Amazon Web Services account ID or Amazon Web Services Region. This call returns one page. Use getAggregateConformancePackComplianceSummaryPages to read subsequent pages. */
    getAggregateConformancePackComplianceSummary: bindOperation(
      getAggregateConformancePackComplianceSummaryOperation,
    ),
    /** Returns the resource counts across accounts and regions that are present in your Config aggregator. You can request the resource counts by providing filters and GroupByKey. This call returns one page. Use getAggregateDiscoveredResourceCountsPages to read subsequent pages. */
    getAggregateDiscoveredResourceCounts: bindOperation(
      getAggregateDiscoveredResourceCountsOperation,
    ),
    /** Returns configuration item that is aggregated for your specific resource in a specific source account and region. */
    getAggregateResourceConfig: bindOperation(
      getAggregateResourceConfigOperation,
    ),
    /** Returns the evaluation results for the specified Config rule. The results indicate which Amazon Web Services resources were evaluated by the rule, when each resource was last evaluated, and whether each resource complies with the rule. This call returns one page. Use getComplianceDetailsByConfigRulePages to read subsequent pages. */
    getComplianceDetailsByConfigRule: bindOperation(
      getComplianceDetailsByConfigRuleOperation,
    ),
    /** Returns the evaluation results for the specified Amazon Web Services resource. The results indicate which Config rules were used to evaluate the resource, when each rule was last invoked, and whether the resource complies with each rule. This call returns one page. Use getComplianceDetailsByResourcePages to read subsequent pages. */
    getComplianceDetailsByResource: bindOperation(
      getComplianceDetailsByResourceOperation,
    ),
    /** Returns the number of Config rules that are compliant and noncompliant, up to a maximum of 25 for each. */
    getComplianceSummaryByConfigRule: bindOperation(
      getComplianceSummaryByConfigRuleOperation,
    ),
    /** Returns the number of resources that are compliant and the number that are noncompliant. You can specify one or more resource types to get these numbers for each resource type. The maximum number returned is 100. */
    getComplianceSummaryByResourceType: bindOperation(
      getComplianceSummaryByResourceTypeOperation,
    ),
    /** Returns compliance details of a conformance pack for all Amazon Web Services resources that are monitered by conformance pack. This call returns one page. Use getConformancePackComplianceDetailsPages to read subsequent pages. */
    getConformancePackComplianceDetails: bindOperation(
      getConformancePackComplianceDetailsOperation,
    ),
    /** Returns compliance details for the conformance pack based on the cumulative compliance results of all the rules in that conformance pack. This call returns one page. Use getConformancePackComplianceSummaryPages to read subsequent pages. */
    getConformancePackComplianceSummary: bindOperation(
      getConformancePackComplianceSummaryOperation,
    ),
    /** Returns the details of the specified connector. */
    getConnector: bindOperation(getConnectorOperation),
    /** Returns the policy definition containing the logic for your Config Custom Policy rule. */
    getCustomRulePolicy: bindOperation(getCustomRulePolicyOperation),
    /** Returns the resource types, the number of each resource type, and the total number of resources that Config is recording in this region for your Amazon Web Services account. This call returns one page. Use getDiscoveredResourceCountsPages to read subsequent pages. */
    getDiscoveredResourceCounts: bindOperation(
      getDiscoveredResourceCountsOperation,
    ),
    /** Returns detailed status for each member account within an organization for a given organization Config rule. This call returns one page. Use getOrganizationConfigRuleDetailedStatusPages to read subsequent pages. */
    getOrganizationConfigRuleDetailedStatus: bindOperation(
      getOrganizationConfigRuleDetailedStatusOperation,
    ),
    /** Returns detailed status for each member account within an organization for a given organization conformance pack. This call returns one page. Use getOrganizationConformancePackDetailedStatusPages to read subsequent pages. */
    getOrganizationConformancePackDetailedStatus: bindOperation(
      getOrganizationConformancePackDetailedStatusOperation,
    ),
    /** Returns the policy definition containing the logic for your organization Config Custom Policy rule. */
    getOrganizationCustomRulePolicy: bindOperation(
      getOrganizationCustomRulePolicyOperation,
    ),
    /** For accurate reporting on the compliance status, you must record the AWS::Config::ResourceCompliance resource type. This call returns one page. Use getResourceConfigHistoryPages to read subsequent pages. */
    getResourceConfigHistory: bindOperation(getResourceConfigHistoryOperation),
    /** Returns a summary of resource evaluation for the specified resource evaluation ID from the proactive rules that were run. The results indicate which evaluation context was used to evaluate the rules, which resource details were evaluated, the evaluation mode that was run, and whether the resource details comply with the configuration of the proactive rules. */
    getResourceEvaluationSummary: bindOperation(
      getResourceEvaluationSummaryOperation,
    ),
    /** Returns the details of a specific stored query. */
    getStoredQuery: bindOperation(getStoredQueryOperation),
    /** Accepts a resource type and returns a list of resource identifiers that are aggregated for a specific resource type across accounts and regions. A resource identifier includes the resource type, ID, (if available) the custom resource name, source account, and source region. You can narrow the results to include only resources that have specific resource IDs, or a resource name, or source account ID, or source region. This call returns one page. Use listAggregateDiscoveredResourcesPages to read subsequent pages. */
    listAggregateDiscoveredResources: bindOperation(
      listAggregateDiscoveredResourcesOperation,
    ),
    /** Returns a list of configuration recorders depending on the filters you specify. This call returns one page. Use listConfigurationRecordersPages to read subsequent pages. */
    listConfigurationRecorders: bindOperation(
      listConfigurationRecordersOperation,
    ),
    /** Returns a list of conformance pack compliance scores. A compliance score is the percentage of the number of compliant rule-resource combinations in a conformance pack compared to the number of total possible rule-resource combinations in the conformance pack. This metric provides you with a high-level view of the compliance state of your conformance packs. You can use it to identify, investigate, and understand the level of compliance in your conformance packs. This call returns one page. Use listConformancePackComplianceScoresPages to read subsequent pages. */
    listConformancePackComplianceScores: bindOperation(
      listConformancePackComplianceScoresOperation,
    ),
    /** Returns a list of connectors depending on the filters you specify. This call returns one page. Use listConnectorsPages to read subsequent pages. */
    listConnectors: bindOperation(listConnectorsOperation),
    /** Returns a list of resource resource identifiers for the specified resource types for the resources of that type. A resource identifier includes the resource type, ID, and (if available) the custom resource name. This call returns one page. Use listDiscoveredResourcesPages to read subsequent pages. */
    listDiscoveredResources: bindOperation(listDiscoveredResourcesOperation),
    /** Returns a list of proactive resource evaluations. This call returns one page. Use listResourceEvaluationsPages to read subsequent pages. */
    listResourceEvaluations: bindOperation(listResourceEvaluationsOperation),
    /** Lists the stored queries for a single Amazon Web Services account and a single Amazon Web Services Region. The default is 100. This call returns one page. Use listStoredQueriesPages to read subsequent pages. */
    listStoredQueries: bindOperation(listStoredQueriesOperation),
    /** List the tags for Config resource. This call returns one page. Use listTagsForResourcePages to read subsequent pages. */
    listTagsForResource: bindOperation(listTagsForResourceOperation),
    /** Authorizes the aggregator account and region to collect data from the source account and region. */
    putAggregationAuthorization: bindOperation(
      putAggregationAuthorizationOperation,
    ),
    /** Adds or updates an Config rule to evaluate if your Amazon Web Services resources comply with your desired configurations. For information on how many Config rules you can have per account, see Service Limits in the Config Developer Guide. Success means AWS accepted the request. */
    putConfigRule: bindOperation(putConfigRuleOperation),
    /** Creates and updates the configuration aggregator with the selected source accounts and regions. The source account can be individual account(s) or an organization. */
    putConfigurationAggregator: bindOperation(
      putConfigurationAggregatorOperation,
    ),
    /** Creates or updates the customer managed configuration recorder. Success means AWS accepted the request. */
    putConfigurationRecorder: bindOperation(putConfigurationRecorderOperation),
    /** Creates or updates a conformance pack. A conformance pack is a collection of Config rules that can be easily deployed in an account and a region and across an organization. For information on how many conformance packs you can have per account, see Service Limits in the Config Developer Guide. */
    putConformancePack: bindOperation(putConformancePackOperation),
    /** Creates a connector that specifies the connection between a third-party cloud service provider and Config. */
    putConnector: bindOperation(putConnectorOperation),
    /** Creates or updates a delivery channel to deliver configuration information and other compliance information. Success means AWS accepted the request. */
    putDeliveryChannel: bindOperation(putDeliveryChannelOperation),
    /** Used by an Lambda function to deliver evaluation results to Config. This operation is required in every Lambda function that is invoked by an Config rule. */
    putEvaluations: bindOperation(putEvaluationsOperation),
    /** Add or updates the evaluations for process checks. This API checks if the rule is a process check when the name of the Config rule is provided. Success means AWS accepted the request. */
    putExternalEvaluation: bindOperation(putExternalEvaluationOperation),
    /** Adds or updates an Config rule for your entire organization to evaluate if your Amazon Web Services resources comply with your desired configurations. For information on how many organization Config rules you can have per account, see Service Limits in the Config Developer Guide. */
    putOrganizationConfigRule: bindOperation(
      putOrganizationConfigRuleOperation,
    ),
    /** Deploys conformance packs across member accounts in an Amazon Web Services Organization. For information on how many organization conformance packs and how many Config rules you can have per account, see Service Limits in the Config Developer Guide. */
    putOrganizationConformancePack: bindOperation(
      putOrganizationConformancePackOperation,
    ),
    /** Adds or updates the remediation configuration with a specific Config rule with the selected target or action. The API creates the RemediationConfiguration object for the Config rule. The Config rule must already exist for you to add a remediation configuration. The target (SSM document) must exist and have permissions to use the target. */
    putRemediationConfigurations: bindOperation(
      putRemediationConfigurationsOperation,
    ),
    /** A remediation exception is when a specified resource is no longer considered for auto-remediation. This API adds a new exception or updates an existing exception for a specified resource with a specified Config rule. */
    putRemediationExceptions: bindOperation(putRemediationExceptionsOperation),
    /** Records the configuration state for the resource provided in the request. The configuration state of a resource is represented in Config as Configuration Items. Once this API records the configuration item, you can retrieve the list of configuration items for the custom resource type using existing Config APIs. Success means AWS accepted the request. */
    putResourceConfig: bindOperation(putResourceConfigOperation),
    /** Creates and updates the retention configuration with details about retention period (number of days) that Config stores your historical information. The API creates the RetentionConfiguration object and names the object as default. When you have a RetentionConfiguration object named default, calling the API modifies the default object. */
    putRetentionConfiguration: bindOperation(
      putRetentionConfigurationOperation,
    ),
    /** Creates a service-linked configuration recorder that is linked to a specific Amazon Web Services service based on the ServicePrincipal you specify. */
    putServiceLinkedConfigurationRecorder: bindOperation(
      putServiceLinkedConfigurationRecorderOperation,
    ),
    /** Saves a new query or updates an existing saved query. The QueryName must be unique for a single Amazon Web Services account and a single Amazon Web Services Region. You can create upto 300 queries in a single Amazon Web Services account and a single Amazon Web Services Region. */
    putStoredQuery: bindOperation(putStoredQueryOperation),
    /** Creates or updates a service-linked configuration recorder that is linked to a third-party cloud service provider based on the ConnectorArn you specify. */
    putThirdPartyServiceLinkedConfigurationRecorder: bindOperation(
      putThirdPartyServiceLinkedConfigurationRecorderOperation,
    ),
    /** Accepts a structured query language (SQL) SELECT command and an aggregator to query configuration state of Amazon Web Services resources across multiple accounts and regions, performs the corresponding search, and returns resource configurations matching the properties. This call returns one page. Use selectAggregateResourceConfigPages to read subsequent pages. */
    selectAggregateResourceConfig: bindOperation(
      selectAggregateResourceConfigOperation,
    ),
    /** Accepts a structured query language (SQL) SELECT command, performs the corresponding search, and returns resource configurations matching the properties. This call returns one page. Use selectResourceConfigPages to read subsequent pages. */
    selectResourceConfig: bindOperation(selectResourceConfigOperation),
    /** Runs an on-demand evaluation for the specified Config rules against the last known configuration state of the resources. Use StartConfigRulesEvaluation when you want to test that a rule you updated is working as expected. StartConfigRulesEvaluation does not re-record the latest configuration state for your resources. It re-runs an evaluation against the last known state of your resources. Success means AWS accepted the request. */
    startConfigRulesEvaluation: bindOperation(
      startConfigRulesEvaluationOperation,
    ),
    /** Starts the customer managed configuration recorder. The customer managed configuration recorder will begin recording configuration changes for the resource types you specify. Success means AWS accepted the request. */
    startConfigurationRecorder: bindOperation(
      startConfigurationRecorderOperation,
    ),
    /** Runs an on-demand remediation for the specified Config rules against the last known remediation configuration. It runs an execution against the current state of your resources. Remediation execution is asynchronous. */
    startRemediationExecution: bindOperation(
      startRemediationExecutionOperation,
    ),
    /** Runs an on-demand evaluation for the specified resource to determine whether the resource details will comply with configured Config rules. You can also use it for evaluation purposes. Config recommends using an evaluation context. It runs an execution against the resource details with all of the Config rules in your account that match with the specified proactive mode and resource type. */
    startResourceEvaluation: bindOperation(startResourceEvaluationOperation),
    /** Stops the customer managed configuration recorder. The customer managed configuration recorder will stop recording configuration changes for the resource types you have specified. Success means AWS accepted the request. */
    stopConfigurationRecorder: bindOperation(
      stopConfigurationRecorderOperation,
    ),
    /** Associates the specified tags to a resource with the specified ResourceArn. If existing tags on a resource are not specified in the request parameters, they are not changed. If existing tags are specified, however, then their values will be updated. When a resource is deleted, the tags associated with that resource are deleted as well. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation),
    /** Deletes specified tags from a resource. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeAggregateComplianceByConfigRulesPages: bindOperationPages(
      describeAggregateComplianceByConfigRulesOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeAggregateComplianceByConformancePacksPages: bindOperationPages(
      describeAggregateComplianceByConformancePacksOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeAggregationAuthorizationsPages: bindOperationPages(
      describeAggregationAuthorizationsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeComplianceByConfigRulePages: bindOperationPages(
      describeComplianceByConfigRuleOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeComplianceByResourcePages: bindOperationPages(
      describeComplianceByResourceOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeConfigRuleEvaluationStatusPages: bindOperationPages(
      describeConfigRuleEvaluationStatusOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeConfigRulesPages: bindOperationPages(describeConfigRulesOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeConfigurationAggregatorSourcesStatusPages: bindOperationPages(
      describeConfigurationAggregatorSourcesStatusOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeConfigurationAggregatorsPages: bindOperationPages(
      describeConfigurationAggregatorsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeConformancePackCompliancePages: bindOperationPages(
      describeConformancePackComplianceOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeConformancePackStatusPages: bindOperationPages(
      describeConformancePackStatusOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeConformancePacksPages: bindOperationPages(
      describeConformancePacksOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeOrganizationConfigRuleStatusesPages: bindOperationPages(
      describeOrganizationConfigRuleStatusesOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeOrganizationConfigRulesPages: bindOperationPages(
      describeOrganizationConfigRulesOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeOrganizationConformancePackStatusesPages: bindOperationPages(
      describeOrganizationConformancePackStatusesOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeOrganizationConformancePacksPages: bindOperationPages(
      describeOrganizationConformancePacksOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describePendingAggregationRequestsPages: bindOperationPages(
      describePendingAggregationRequestsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeRemediationExceptionsPages: bindOperationPages(
      describeRemediationExceptionsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeRemediationExecutionStatusPages: bindOperationPages(
      describeRemediationExecutionStatusOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeRetentionConfigurationsPages: bindOperationPages(
      describeRetentionConfigurationsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getAggregateComplianceDetailsByConfigRulePages: bindOperationPages(
      getAggregateComplianceDetailsByConfigRuleOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getAggregateConfigRuleComplianceSummaryPages: bindOperationPages(
      getAggregateConfigRuleComplianceSummaryOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getAggregateConformancePackComplianceSummaryPages: bindOperationPages(
      getAggregateConformancePackComplianceSummaryOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getAggregateDiscoveredResourceCountsPages: bindOperationPages(
      getAggregateDiscoveredResourceCountsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getComplianceDetailsByConfigRulePages: bindOperationPages(
      getComplianceDetailsByConfigRuleOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getComplianceDetailsByResourcePages: bindOperationPages(
      getComplianceDetailsByResourceOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getConformancePackComplianceDetailsPages: bindOperationPages(
      getConformancePackComplianceDetailsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getConformancePackComplianceSummaryPages: bindOperationPages(
      getConformancePackComplianceSummaryOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getDiscoveredResourceCountsPages: bindOperationPages(
      getDiscoveredResourceCountsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getOrganizationConfigRuleDetailedStatusPages: bindOperationPages(
      getOrganizationConfigRuleDetailedStatusOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getOrganizationConformancePackDetailedStatusPages: bindOperationPages(
      getOrganizationConformancePackDetailedStatusOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getResourceConfigHistoryPages: bindOperationPages(
      getResourceConfigHistoryOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAggregateDiscoveredResourcesPages: bindOperationPages(
      listAggregateDiscoveredResourcesOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listConfigurationRecordersPages: bindOperationPages(
      listConfigurationRecordersOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listConformancePackComplianceScoresPages: bindOperationPages(
      listConformancePackComplianceScoresOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listConnectorsPages: bindOperationPages(listConnectorsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listDiscoveredResourcesPages: bindOperationPages(
      listDiscoveredResourcesOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listResourceEvaluationsPages: bindOperationPages(
      listResourceEvaluationsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listStoredQueriesPages: bindOperationPages(listStoredQueriesOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listTagsForResourcePages: bindOperationPages(listTagsForResourceOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    selectAggregateResourceConfigPages: bindOperationPages(
      selectAggregateResourceConfigOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    selectResourceConfigPages: bindOperationPages(
      selectResourceConfigOperation,
    ),
  };
});
