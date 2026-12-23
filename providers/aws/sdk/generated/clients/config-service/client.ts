import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { asJson } from "effect/http-api/HttpApiSchema";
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

const configServiceErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const configServiceErrorNoSuchConfigurationRecorderException = {
  name: "NoSuchConfigurationRecorderException",
  retryable: null,
  schema: NoSuchConfigurationRecorderException,
};

const configServiceErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const configServiceErrorNoSuchConfigurationAggregatorException = {
  name: "NoSuchConfigurationAggregatorException",
  retryable: null,
  schema: NoSuchConfigurationAggregatorException,
};

const configServiceErrorNoAvailableConfigurationRecorderException = {
  name: "NoAvailableConfigurationRecorderException",
  retryable: null,
  schema: NoAvailableConfigurationRecorderException,
};

const configServiceErrorInvalidParameterValueException = {
  name: "InvalidParameterValueException",
  retryable: null,
  schema: InvalidParameterValueException,
};

const configServiceErrorNoSuchConfigRuleException = {
  name: "NoSuchConfigRuleException",
  retryable: null,
  schema: NoSuchConfigRuleException,
};

const configServiceErrorResourceInUseException = {
  name: "ResourceInUseException",
  retryable: null,
  schema: ResourceInUseException,
};

const configServiceErrorUnmodifiableEntityException = {
  name: "UnmodifiableEntityException",
  retryable: null,
  schema: UnmodifiableEntityException,
};

const configServiceErrorNoSuchConformancePackException = {
  name: "NoSuchConformancePackException",
  retryable: null,
  schema: NoSuchConformancePackException,
};

const configServiceErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const configServiceErrorLastDeliveryChannelDeleteFailedException = {
  name: "LastDeliveryChannelDeleteFailedException",
  retryable: null,
  schema: LastDeliveryChannelDeleteFailedException,
};

const configServiceErrorNoSuchDeliveryChannelException = {
  name: "NoSuchDeliveryChannelException",
  retryable: null,
  schema: NoSuchDeliveryChannelException,
};

const configServiceErrorNoSuchOrganizationConfigRuleException = {
  name: "NoSuchOrganizationConfigRuleException",
  retryable: null,
  schema: NoSuchOrganizationConfigRuleException,
};

const configServiceErrorOrganizationAccessDeniedException = {
  name: "OrganizationAccessDeniedException",
  retryable: null,
  schema: OrganizationAccessDeniedException,
};

const configServiceErrorNoSuchOrganizationConformancePackException = {
  name: "NoSuchOrganizationConformancePackException",
  retryable: null,
  schema: NoSuchOrganizationConformancePackException,
};

const configServiceErrorInsufficientPermissionsException = {
  name: "InsufficientPermissionsException",
  retryable: null,
  schema: InsufficientPermissionsException,
};

const configServiceErrorNoSuchRemediationConfigurationException = {
  name: "NoSuchRemediationConfigurationException",
  retryable: null,
  schema: NoSuchRemediationConfigurationException,
};

const configServiceErrorRemediationInProgressException = {
  name: "RemediationInProgressException",
  retryable: null,
  schema: RemediationInProgressException,
};

const configServiceErrorNoSuchRemediationExceptionException = {
  name: "NoSuchRemediationExceptionException",
  retryable: null,
  schema: NoSuchRemediationExceptionException,
};

const configServiceErrorNoRunningConfigurationRecorderException = {
  name: "NoRunningConfigurationRecorderException",
  retryable: null,
  schema: NoRunningConfigurationRecorderException,
};

const configServiceErrorNoSuchRetentionConfigurationException = {
  name: "NoSuchRetentionConfigurationException",
  retryable: null,
  schema: NoSuchRetentionConfigurationException,
};

const configServiceErrorInvalidLimitException = {
  name: "InvalidLimitException",
  retryable: null,
  schema: InvalidLimitException,
};

const configServiceErrorInvalidNextTokenException = {
  name: "InvalidNextTokenException",
  retryable: null,
  schema: InvalidNextTokenException,
};

const configServiceErrorNoSuchConfigRuleInConformancePackException = {
  name: "NoSuchConfigRuleInConformancePackException",
  retryable: null,
  schema: NoSuchConfigRuleInConformancePackException,
};

const configServiceErrorOversizedConfigurationItemException = {
  name: "OversizedConfigurationItemException",
  retryable: null,
  schema: OversizedConfigurationItemException,
};

const configServiceErrorResourceNotDiscoveredException = {
  name: "ResourceNotDiscoveredException",
  retryable: null,
  schema: ResourceNotDiscoveredException,
};

const configServiceErrorInvalidTimeRangeException = {
  name: "InvalidTimeRangeException",
  retryable: null,
  schema: InvalidTimeRangeException,
};

const configServiceErrorMaxNumberOfConfigRulesExceededException = {
  name: "MaxNumberOfConfigRulesExceededException",
  retryable: null,
  schema: MaxNumberOfConfigRulesExceededException,
};

const configServiceErrorInvalidRoleException = {
  name: "InvalidRoleException",
  retryable: null,
  schema: InvalidRoleException,
};

const configServiceErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: LimitExceededException,
};

const configServiceErrorNoAvailableOrganizationException = {
  name: "NoAvailableOrganizationException",
  retryable: null,
  schema: NoAvailableOrganizationException,
};

const configServiceErrorOrganizationAllFeaturesNotEnabledException = {
  name: "OrganizationAllFeaturesNotEnabledException",
  retryable: null,
  schema: OrganizationAllFeaturesNotEnabledException,
};

const configServiceErrorInvalidConfigurationRecorderNameException = {
  name: "InvalidConfigurationRecorderNameException",
  retryable: null,
  schema: InvalidConfigurationRecorderNameException,
};

const configServiceErrorInvalidRecordingGroupException = {
  name: "InvalidRecordingGroupException",
  retryable: null,
  schema: InvalidRecordingGroupException,
};

const configServiceErrorMaxNumberOfConfigurationRecordersExceededException = {
  name: "MaxNumberOfConfigurationRecordersExceededException",
  retryable: null,
  schema: MaxNumberOfConfigurationRecordersExceededException,
};

const configServiceErrorConformancePackTemplateValidationException = {
  name: "ConformancePackTemplateValidationException",
  retryable: null,
  schema: ConformancePackTemplateValidationException,
};

const configServiceErrorMaxNumberOfConformancePacksExceededException = {
  name: "MaxNumberOfConformancePacksExceededException",
  retryable: null,
  schema: MaxNumberOfConformancePacksExceededException,
};

const configServiceErrorMaxNumberOfConnectorsExceededException = {
  name: "MaxNumberOfConnectorsExceededException",
  retryable: null,
  schema: MaxNumberOfConnectorsExceededException,
};

const configServiceErrorInsufficientDeliveryPolicyException = {
  name: "InsufficientDeliveryPolicyException",
  retryable: null,
  schema: InsufficientDeliveryPolicyException,
};

const configServiceErrorInvalidDeliveryChannelNameException = {
  name: "InvalidDeliveryChannelNameException",
  retryable: null,
  schema: InvalidDeliveryChannelNameException,
};

const configServiceErrorInvalidS3KeyPrefixException = {
  name: "InvalidS3KeyPrefixException",
  retryable: null,
  schema: InvalidS3KeyPrefixException,
};

const configServiceErrorInvalidS3KmsKeyArnException = {
  name: "InvalidS3KmsKeyArnException",
  retryable: null,
  schema: InvalidS3KmsKeyArnException,
};

const configServiceErrorInvalidSNSTopicARNException = {
  name: "InvalidSNSTopicARNException",
  retryable: null,
  schema: InvalidSNSTopicARNException,
};

const configServiceErrorMaxNumberOfDeliveryChannelsExceededException = {
  name: "MaxNumberOfDeliveryChannelsExceededException",
  retryable: null,
  schema: MaxNumberOfDeliveryChannelsExceededException,
};

const configServiceErrorNoSuchBucketException = {
  name: "NoSuchBucketException",
  retryable: null,
  schema: NoSuchBucketException,
};

const configServiceErrorInvalidResultTokenException = {
  name: "InvalidResultTokenException",
  retryable: null,
  schema: InvalidResultTokenException,
};

const configServiceErrorMaxNumberOfOrganizationConfigRulesExceededException = {
  name: "MaxNumberOfOrganizationConfigRulesExceededException",
  retryable: null,
  schema: MaxNumberOfOrganizationConfigRulesExceededException,
};

const configServiceErrorMaxNumberOfOrganizationConformancePacksExceededException =
  {
    name: "MaxNumberOfOrganizationConformancePacksExceededException",
    retryable: null,
    schema: MaxNumberOfOrganizationConformancePacksExceededException,
  };

const configServiceErrorOrganizationConformancePackTemplateValidationException =
  {
    name: "OrganizationConformancePackTemplateValidationException",
    retryable: null,
    schema: OrganizationConformancePackTemplateValidationException,
  };

const configServiceErrorMaxActiveResourcesExceededException = {
  name: "MaxActiveResourcesExceededException",
  retryable: null,
  schema: MaxActiveResourcesExceededException,
};

const configServiceErrorMaxNumberOfRetentionConfigurationsExceededException = {
  name: "MaxNumberOfRetentionConfigurationsExceededException",
  retryable: null,
  schema: MaxNumberOfRetentionConfigurationsExceededException,
};

const configServiceErrorResourceConcurrentModificationException = {
  name: "ResourceConcurrentModificationException",
  retryable: null,
  schema: ResourceConcurrentModificationException,
};

const configServiceErrorTooManyTagsException = {
  name: "TooManyTagsException",
  retryable: null,
  schema: TooManyTagsException,
};

const configServiceErrorInvalidExpressionException = {
  name: "InvalidExpressionException",
  retryable: null,
  schema: InvalidExpressionException,
};

const configServiceErrorNoAvailableDeliveryChannelException = {
  name: "NoAvailableDeliveryChannelException",
  retryable: null,
  schema: NoAvailableDeliveryChannelException,
};

const configServiceErrorIdempotentParameterMismatch = {
  name: "IdempotentParameterMismatch",
  retryable: null,
  schema: IdempotentParameterMismatch,
};

const associateResourceTypesOperation = () =>
  ({
    name: "AssociateResourceTypes",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.AssociateResourceTypes",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: AssociateResourceTypesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: AssociateResourceTypesRequest,
    output: AssociateResourceTypesResponse,
    errors: [
      configServiceErrorConflictException,
      configServiceErrorNoSuchConfigurationRecorderException,
      configServiceErrorValidationException,
    ],
  }) as const;

const batchGetAggregateResourceConfigOperation = () =>
  ({
    name: "BatchGetAggregateResourceConfig",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.BatchGetAggregateResourceConfig",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: BatchGetAggregateResourceConfigRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: BatchGetAggregateResourceConfigRequest,
    output: BatchGetAggregateResourceConfigResponse,
    errors: [
      configServiceErrorNoSuchConfigurationAggregatorException,
      configServiceErrorValidationException,
    ],
  }) as const;

const batchGetResourceConfigOperation = () =>
  ({
    name: "BatchGetResourceConfig",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.BatchGetResourceConfig",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: BatchGetResourceConfigRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: BatchGetResourceConfigRequest,
    output: BatchGetResourceConfigResponse,
    errors: [
      configServiceErrorNoAvailableConfigurationRecorderException,
      configServiceErrorValidationException,
    ],
  }) as const;

const deleteAggregationAuthorizationOperation = () =>
  ({
    name: "DeleteAggregationAuthorization",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.DeleteAggregationAuthorization",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteAggregationAuthorizationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteAggregationAuthorizationRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [configServiceErrorInvalidParameterValueException],
  }) as const;

const deleteConfigRuleOperation = () =>
  ({
    name: "DeleteConfigRule",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.DeleteConfigRule",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteConfigRuleRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteConfigRuleRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      configServiceErrorNoSuchConfigRuleException,
      configServiceErrorResourceInUseException,
    ],
  }) as const;

const deleteConfigurationAggregatorOperation = () =>
  ({
    name: "DeleteConfigurationAggregator",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.DeleteConfigurationAggregator",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteConfigurationAggregatorRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteConfigurationAggregatorRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [configServiceErrorNoSuchConfigurationAggregatorException],
  }) as const;

const deleteConfigurationRecorderOperation = () =>
  ({
    name: "DeleteConfigurationRecorder",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.DeleteConfigurationRecorder",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteConfigurationRecorderRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteConfigurationRecorderRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      configServiceErrorNoSuchConfigurationRecorderException,
      configServiceErrorUnmodifiableEntityException,
    ],
  }) as const;

const deleteConformancePackOperation = () =>
  ({
    name: "DeleteConformancePack",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.DeleteConformancePack",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteConformancePackRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteConformancePackRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      configServiceErrorNoSuchConformancePackException,
      configServiceErrorResourceInUseException,
    ],
  }) as const;

const deleteConnectorOperation = () =>
  ({
    name: "DeleteConnector",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.DeleteConnector",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteConnectorRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteConnectorRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      configServiceErrorResourceNotFoundException,
      configServiceErrorValidationException,
    ],
  }) as const;

const deleteDeliveryChannelOperation = () =>
  ({
    name: "DeleteDeliveryChannel",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.DeleteDeliveryChannel",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteDeliveryChannelRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteDeliveryChannelRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      configServiceErrorLastDeliveryChannelDeleteFailedException,
      configServiceErrorNoSuchDeliveryChannelException,
    ],
  }) as const;

const deleteEvaluationResultsOperation = () =>
  ({
    name: "DeleteEvaluationResults",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.DeleteEvaluationResults",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteEvaluationResultsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteEvaluationResultsRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      configServiceErrorNoSuchConfigRuleException,
      configServiceErrorResourceInUseException,
    ],
  }) as const;

const deleteOrganizationConfigRuleOperation = () =>
  ({
    name: "DeleteOrganizationConfigRule",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.DeleteOrganizationConfigRule",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteOrganizationConfigRuleRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteOrganizationConfigRuleRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      configServiceErrorNoSuchOrganizationConfigRuleException,
      configServiceErrorOrganizationAccessDeniedException,
      configServiceErrorResourceInUseException,
    ],
  }) as const;

const deleteOrganizationConformancePackOperation = () =>
  ({
    name: "DeleteOrganizationConformancePack",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.DeleteOrganizationConformancePack",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteOrganizationConformancePackRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteOrganizationConformancePackRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      configServiceErrorNoSuchOrganizationConformancePackException,
      configServiceErrorOrganizationAccessDeniedException,
      configServiceErrorResourceInUseException,
    ],
  }) as const;

const deletePendingAggregationRequestOperation = () =>
  ({
    name: "DeletePendingAggregationRequest",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.DeletePendingAggregationRequest",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeletePendingAggregationRequestRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeletePendingAggregationRequestRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [configServiceErrorInvalidParameterValueException],
  }) as const;

const deleteRemediationConfigurationOperation = () =>
  ({
    name: "DeleteRemediationConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.DeleteRemediationConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteRemediationConfigurationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteRemediationConfigurationRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      configServiceErrorInsufficientPermissionsException,
      configServiceErrorInvalidParameterValueException,
      configServiceErrorNoSuchRemediationConfigurationException,
      configServiceErrorRemediationInProgressException,
    ],
  }) as const;

const deleteRemediationExceptionsOperation = () =>
  ({
    name: "DeleteRemediationExceptions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.DeleteRemediationExceptions",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteRemediationExceptionsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteRemediationExceptionsRequest,
    output: DeleteRemediationExceptionsResponse,
    errors: [configServiceErrorNoSuchRemediationExceptionException],
  }) as const;

const deleteResourceConfigOperation = () =>
  ({
    name: "DeleteResourceConfig",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.DeleteResourceConfig",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteResourceConfigRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteResourceConfigRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      configServiceErrorNoRunningConfigurationRecorderException,
      configServiceErrorValidationException,
    ],
  }) as const;

const deleteRetentionConfigurationOperation = () =>
  ({
    name: "DeleteRetentionConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.DeleteRetentionConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteRetentionConfigurationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteRetentionConfigurationRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      configServiceErrorInvalidParameterValueException,
      configServiceErrorNoSuchRetentionConfigurationException,
    ],
  }) as const;

const deleteServiceLinkedConfigurationRecorderOperation = () =>
  ({
    name: "DeleteServiceLinkedConfigurationRecorder",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "StarlingDoveService.DeleteServiceLinkedConfigurationRecorder",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteServiceLinkedConfigurationRecorderRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteServiceLinkedConfigurationRecorderRequest,
    output: DeleteServiceLinkedConfigurationRecorderResponse,
    errors: [
      configServiceErrorConflictException,
      configServiceErrorNoSuchConfigurationRecorderException,
      configServiceErrorValidationException,
    ],
  }) as const;

const deleteStoredQueryOperation = () =>
  ({
    name: "DeleteStoredQuery",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.DeleteStoredQuery",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteStoredQueryRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteStoredQueryRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      configServiceErrorResourceNotFoundException,
      configServiceErrorValidationException,
    ],
  }) as const;

const deliverConfigSnapshotOperation = () =>
  ({
    name: "DeliverConfigSnapshot",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.DeliverConfigSnapshot",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeliverConfigSnapshotRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeliverConfigSnapshotRequest,
    output: DeliverConfigSnapshotResponse,
    errors: [
      configServiceErrorNoAvailableConfigurationRecorderException,
      configServiceErrorNoRunningConfigurationRecorderException,
      configServiceErrorNoSuchDeliveryChannelException,
    ],
  }) as const;

const describeAggregateComplianceByConfigRulesOperation = () =>
  ({
    name: "DescribeAggregateComplianceByConfigRules",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "StarlingDoveService.DescribeAggregateComplianceByConfigRules",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribeAggregateComplianceByConfigRulesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeAggregateComplianceByConfigRulesRequest,
    output: DescribeAggregateComplianceByConfigRulesResponse,
    errors: [
      configServiceErrorInvalidLimitException,
      configServiceErrorInvalidNextTokenException,
      configServiceErrorNoSuchConfigurationAggregatorException,
      configServiceErrorValidationException,
    ],
  }) as const;

const describeAggregateComplianceByConformancePacksOperation = () =>
  ({
    name: "DescribeAggregateComplianceByConformancePacks",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "StarlingDoveService.DescribeAggregateComplianceByConformancePacks",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribeAggregateComplianceByConformancePacksRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeAggregateComplianceByConformancePacksRequest,
    output: DescribeAggregateComplianceByConformancePacksResponse,
    errors: [
      configServiceErrorInvalidLimitException,
      configServiceErrorInvalidNextTokenException,
      configServiceErrorNoSuchConfigurationAggregatorException,
      configServiceErrorValidationException,
    ],
  }) as const;

const describeAggregationAuthorizationsOperation = () =>
  ({
    name: "DescribeAggregationAuthorizations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.DescribeAggregationAuthorizations",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribeAggregationAuthorizationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeAggregationAuthorizationsRequest,
    output: DescribeAggregationAuthorizationsResponse,
    errors: [
      configServiceErrorInvalidLimitException,
      configServiceErrorInvalidNextTokenException,
      configServiceErrorInvalidParameterValueException,
    ],
  }) as const;

const describeComplianceByConfigRuleOperation = () =>
  ({
    name: "DescribeComplianceByConfigRule",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.DescribeComplianceByConfigRule",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribeComplianceByConfigRuleRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeComplianceByConfigRuleRequest,
    output: DescribeComplianceByConfigRuleResponse,
    errors: [
      configServiceErrorInvalidNextTokenException,
      configServiceErrorInvalidParameterValueException,
      configServiceErrorNoSuchConfigRuleException,
    ],
  }) as const;

const describeComplianceByResourceOperation = () =>
  ({
    name: "DescribeComplianceByResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.DescribeComplianceByResource",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribeComplianceByResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeComplianceByResourceRequest,
    output: DescribeComplianceByResourceResponse,
    errors: [
      configServiceErrorInvalidNextTokenException,
      configServiceErrorInvalidParameterValueException,
    ],
  }) as const;

const describeConfigRuleEvaluationStatusOperation = () =>
  ({
    name: "DescribeConfigRuleEvaluationStatus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.DescribeConfigRuleEvaluationStatus",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribeConfigRuleEvaluationStatusRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeConfigRuleEvaluationStatusRequest,
    output: DescribeConfigRuleEvaluationStatusResponse,
    errors: [
      configServiceErrorInvalidNextTokenException,
      configServiceErrorInvalidParameterValueException,
      configServiceErrorNoSuchConfigRuleException,
    ],
  }) as const;

const describeConfigRulesOperation = () =>
  ({
    name: "DescribeConfigRules",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.DescribeConfigRules",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribeConfigRulesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeConfigRulesRequest,
    output: DescribeConfigRulesResponse,
    errors: [
      configServiceErrorInvalidNextTokenException,
      configServiceErrorInvalidParameterValueException,
      configServiceErrorNoSuchConfigRuleException,
    ],
  }) as const;

const describeConfigurationAggregatorSourcesStatusOperation = () =>
  ({
    name: "DescribeConfigurationAggregatorSourcesStatus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "StarlingDoveService.DescribeConfigurationAggregatorSourcesStatus",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribeConfigurationAggregatorSourcesStatusRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeConfigurationAggregatorSourcesStatusRequest,
    output: DescribeConfigurationAggregatorSourcesStatusResponse,
    errors: [
      configServiceErrorInvalidLimitException,
      configServiceErrorInvalidNextTokenException,
      configServiceErrorInvalidParameterValueException,
      configServiceErrorNoSuchConfigurationAggregatorException,
    ],
  }) as const;

const describeConfigurationAggregatorsOperation = () =>
  ({
    name: "DescribeConfigurationAggregators",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.DescribeConfigurationAggregators",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribeConfigurationAggregatorsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeConfigurationAggregatorsRequest,
    output: DescribeConfigurationAggregatorsResponse,
    errors: [
      configServiceErrorInvalidLimitException,
      configServiceErrorInvalidNextTokenException,
      configServiceErrorInvalidParameterValueException,
      configServiceErrorNoSuchConfigurationAggregatorException,
    ],
  }) as const;

const describeConfigurationRecorderStatusOperation = () =>
  ({
    name: "DescribeConfigurationRecorderStatus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.DescribeConfigurationRecorderStatus",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeConfigurationRecorderStatusRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeConfigurationRecorderStatusRequest,
    output: DescribeConfigurationRecorderStatusResponse,
    errors: [
      configServiceErrorNoSuchConfigurationRecorderException,
      configServiceErrorValidationException,
    ],
  }) as const;

const describeConfigurationRecordersOperation = () =>
  ({
    name: "DescribeConfigurationRecorders",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.DescribeConfigurationRecorders",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeConfigurationRecordersRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeConfigurationRecordersRequest,
    output: DescribeConfigurationRecordersResponse,
    errors: [
      configServiceErrorNoSuchConfigurationRecorderException,
      configServiceErrorValidationException,
    ],
  }) as const;

const describeConformancePackComplianceOperation = () =>
  ({
    name: "DescribeConformancePackCompliance",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.DescribeConformancePackCompliance",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribeConformancePackComplianceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeConformancePackComplianceRequest,
    output: DescribeConformancePackComplianceResponse,
    errors: [
      configServiceErrorInvalidLimitException,
      configServiceErrorInvalidNextTokenException,
      configServiceErrorInvalidParameterValueException,
      configServiceErrorNoSuchConfigRuleInConformancePackException,
      configServiceErrorNoSuchConformancePackException,
    ],
  }) as const;

const describeConformancePackStatusOperation = () =>
  ({
    name: "DescribeConformancePackStatus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.DescribeConformancePackStatus",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribeConformancePackStatusRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeConformancePackStatusRequest,
    output: DescribeConformancePackStatusResponse,
    errors: [
      configServiceErrorInvalidLimitException,
      configServiceErrorInvalidNextTokenException,
      configServiceErrorInvalidParameterValueException,
    ],
  }) as const;

const describeConformancePacksOperation = () =>
  ({
    name: "DescribeConformancePacks",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.DescribeConformancePacks",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribeConformancePacksRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeConformancePacksRequest,
    output: DescribeConformancePacksResponse,
    errors: [
      configServiceErrorInvalidLimitException,
      configServiceErrorInvalidNextTokenException,
      configServiceErrorInvalidParameterValueException,
      configServiceErrorNoSuchConformancePackException,
    ],
  }) as const;

const describeDeliveryChannelStatusOperation = () =>
  ({
    name: "DescribeDeliveryChannelStatus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.DescribeDeliveryChannelStatus",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeDeliveryChannelStatusRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeDeliveryChannelStatusRequest,
    output: DescribeDeliveryChannelStatusResponse,
    errors: [configServiceErrorNoSuchDeliveryChannelException],
  }) as const;

const describeDeliveryChannelsOperation = () =>
  ({
    name: "DescribeDeliveryChannels",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.DescribeDeliveryChannels",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeDeliveryChannelsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeDeliveryChannelsRequest,
    output: DescribeDeliveryChannelsResponse,
    errors: [configServiceErrorNoSuchDeliveryChannelException],
  }) as const;

const describeOrganizationConfigRuleStatusesOperation = () =>
  ({
    name: "DescribeOrganizationConfigRuleStatuses",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "StarlingDoveService.DescribeOrganizationConfigRuleStatuses",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribeOrganizationConfigRuleStatusesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeOrganizationConfigRuleStatusesRequest,
    output: DescribeOrganizationConfigRuleStatusesResponse,
    errors: [
      configServiceErrorInvalidLimitException,
      configServiceErrorInvalidNextTokenException,
      configServiceErrorNoSuchOrganizationConfigRuleException,
      configServiceErrorOrganizationAccessDeniedException,
    ],
  }) as const;

const describeOrganizationConfigRulesOperation = () =>
  ({
    name: "DescribeOrganizationConfigRules",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.DescribeOrganizationConfigRules",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribeOrganizationConfigRulesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeOrganizationConfigRulesRequest,
    output: DescribeOrganizationConfigRulesResponse,
    errors: [
      configServiceErrorInvalidLimitException,
      configServiceErrorInvalidNextTokenException,
      configServiceErrorNoSuchOrganizationConfigRuleException,
      configServiceErrorOrganizationAccessDeniedException,
    ],
  }) as const;

const describeOrganizationConformancePackStatusesOperation = () =>
  ({
    name: "DescribeOrganizationConformancePackStatuses",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "StarlingDoveService.DescribeOrganizationConformancePackStatuses",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribeOrganizationConformancePackStatusesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeOrganizationConformancePackStatusesRequest,
    output: DescribeOrganizationConformancePackStatusesResponse,
    errors: [
      configServiceErrorInvalidLimitException,
      configServiceErrorInvalidNextTokenException,
      configServiceErrorNoSuchOrganizationConformancePackException,
      configServiceErrorOrganizationAccessDeniedException,
    ],
  }) as const;

const describeOrganizationConformancePacksOperation = () =>
  ({
    name: "DescribeOrganizationConformancePacks",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "StarlingDoveService.DescribeOrganizationConformancePacks",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribeOrganizationConformancePacksRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeOrganizationConformancePacksRequest,
    output: DescribeOrganizationConformancePacksResponse,
    errors: [
      configServiceErrorInvalidLimitException,
      configServiceErrorInvalidNextTokenException,
      configServiceErrorNoSuchOrganizationConformancePackException,
      configServiceErrorOrganizationAccessDeniedException,
    ],
  }) as const;

const describePendingAggregationRequestsOperation = () =>
  ({
    name: "DescribePendingAggregationRequests",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.DescribePendingAggregationRequests",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribePendingAggregationRequestsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribePendingAggregationRequestsRequest,
    output: DescribePendingAggregationRequestsResponse,
    errors: [
      configServiceErrorInvalidLimitException,
      configServiceErrorInvalidNextTokenException,
      configServiceErrorInvalidParameterValueException,
    ],
  }) as const;

const describeRemediationConfigurationsOperation = () =>
  ({
    name: "DescribeRemediationConfigurations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.DescribeRemediationConfigurations",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeRemediationConfigurationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeRemediationConfigurationsRequest,
    output: DescribeRemediationConfigurationsResponse,
    errors: [],
  }) as const;

const describeRemediationExceptionsOperation = () =>
  ({
    name: "DescribeRemediationExceptions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.DescribeRemediationExceptions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribeRemediationExceptionsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeRemediationExceptionsRequest,
    output: DescribeRemediationExceptionsResponse,
    errors: [
      configServiceErrorInvalidNextTokenException,
      configServiceErrorInvalidParameterValueException,
    ],
  }) as const;

const describeRemediationExecutionStatusOperation = () =>
  ({
    name: "DescribeRemediationExecutionStatus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.DescribeRemediationExecutionStatus",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribeRemediationExecutionStatusRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeRemediationExecutionStatusRequest,
    output: DescribeRemediationExecutionStatusResponse,
    errors: [
      configServiceErrorInvalidNextTokenException,
      configServiceErrorInvalidParameterValueException,
      configServiceErrorNoSuchRemediationConfigurationException,
    ],
  }) as const;

const describeRetentionConfigurationsOperation = () =>
  ({
    name: "DescribeRetentionConfigurations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.DescribeRetentionConfigurations",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribeRetentionConfigurationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeRetentionConfigurationsRequest,
    output: DescribeRetentionConfigurationsResponse,
    errors: [
      configServiceErrorInvalidNextTokenException,
      configServiceErrorInvalidParameterValueException,
      configServiceErrorNoSuchRetentionConfigurationException,
    ],
  }) as const;

const disassociateResourceTypesOperation = () =>
  ({
    name: "DisassociateResourceTypes",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.DisassociateResourceTypes",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DisassociateResourceTypesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DisassociateResourceTypesRequest,
    output: DisassociateResourceTypesResponse,
    errors: [
      configServiceErrorConflictException,
      configServiceErrorNoSuchConfigurationRecorderException,
      configServiceErrorValidationException,
    ],
  }) as const;

const getAggregateComplianceDetailsByConfigRuleOperation = () =>
  ({
    name: "GetAggregateComplianceDetailsByConfigRule",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "StarlingDoveService.GetAggregateComplianceDetailsByConfigRule",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: GetAggregateComplianceDetailsByConfigRuleRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetAggregateComplianceDetailsByConfigRuleRequest,
    output: GetAggregateComplianceDetailsByConfigRuleResponse,
    errors: [
      configServiceErrorInvalidLimitException,
      configServiceErrorInvalidNextTokenException,
      configServiceErrorNoSuchConfigurationAggregatorException,
      configServiceErrorValidationException,
    ],
  }) as const;

const getAggregateConfigRuleComplianceSummaryOperation = () =>
  ({
    name: "GetAggregateConfigRuleComplianceSummary",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "StarlingDoveService.GetAggregateConfigRuleComplianceSummary",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: GetAggregateConfigRuleComplianceSummaryRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetAggregateConfigRuleComplianceSummaryRequest,
    output: GetAggregateConfigRuleComplianceSummaryResponse,
    errors: [
      configServiceErrorInvalidLimitException,
      configServiceErrorInvalidNextTokenException,
      configServiceErrorNoSuchConfigurationAggregatorException,
      configServiceErrorValidationException,
    ],
  }) as const;

const getAggregateConformancePackComplianceSummaryOperation = () =>
  ({
    name: "GetAggregateConformancePackComplianceSummary",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "StarlingDoveService.GetAggregateConformancePackComplianceSummary",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: GetAggregateConformancePackComplianceSummaryRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetAggregateConformancePackComplianceSummaryRequest,
    output: GetAggregateConformancePackComplianceSummaryResponse,
    errors: [
      configServiceErrorInvalidLimitException,
      configServiceErrorInvalidNextTokenException,
      configServiceErrorNoSuchConfigurationAggregatorException,
      configServiceErrorValidationException,
    ],
  }) as const;

const getAggregateDiscoveredResourceCountsOperation = () =>
  ({
    name: "GetAggregateDiscoveredResourceCounts",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "StarlingDoveService.GetAggregateDiscoveredResourceCounts",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: GetAggregateDiscoveredResourceCountsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetAggregateDiscoveredResourceCountsRequest,
    output: GetAggregateDiscoveredResourceCountsResponse,
    errors: [
      configServiceErrorInvalidLimitException,
      configServiceErrorInvalidNextTokenException,
      configServiceErrorNoSuchConfigurationAggregatorException,
      configServiceErrorValidationException,
    ],
  }) as const;

const getAggregateResourceConfigOperation = () =>
  ({
    name: "GetAggregateResourceConfig",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.GetAggregateResourceConfig",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetAggregateResourceConfigRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetAggregateResourceConfigRequest,
    output: GetAggregateResourceConfigResponse,
    errors: [
      configServiceErrorNoSuchConfigurationAggregatorException,
      configServiceErrorOversizedConfigurationItemException,
      configServiceErrorResourceNotDiscoveredException,
      configServiceErrorValidationException,
    ],
  }) as const;

const getComplianceDetailsByConfigRuleOperation = () =>
  ({
    name: "GetComplianceDetailsByConfigRule",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.GetComplianceDetailsByConfigRule",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: GetComplianceDetailsByConfigRuleRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetComplianceDetailsByConfigRuleRequest,
    output: GetComplianceDetailsByConfigRuleResponse,
    errors: [
      configServiceErrorInvalidNextTokenException,
      configServiceErrorInvalidParameterValueException,
      configServiceErrorNoSuchConfigRuleException,
    ],
  }) as const;

const getComplianceDetailsByResourceOperation = () =>
  ({
    name: "GetComplianceDetailsByResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.GetComplianceDetailsByResource",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: GetComplianceDetailsByResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetComplianceDetailsByResourceRequest,
    output: GetComplianceDetailsByResourceResponse,
    errors: [configServiceErrorInvalidParameterValueException],
  }) as const;

const getComplianceSummaryByConfigRuleOperation = () =>
  ({
    name: "GetComplianceSummaryByConfigRule",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.GetComplianceSummaryByConfigRule",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Unit.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Unit,
    output: GetComplianceSummaryByConfigRuleResponse,
    errors: [],
  }) as const;

const getComplianceSummaryByResourceTypeOperation = () =>
  ({
    name: "GetComplianceSummaryByResourceType",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.GetComplianceSummaryByResourceType",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetComplianceSummaryByResourceTypeRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetComplianceSummaryByResourceTypeRequest,
    output: GetComplianceSummaryByResourceTypeResponse,
    errors: [configServiceErrorInvalidParameterValueException],
  }) as const;

const getConformancePackComplianceDetailsOperation = () =>
  ({
    name: "GetConformancePackComplianceDetails",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.GetConformancePackComplianceDetails",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: GetConformancePackComplianceDetailsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetConformancePackComplianceDetailsRequest,
    output: GetConformancePackComplianceDetailsResponse,
    errors: [
      configServiceErrorInvalidLimitException,
      configServiceErrorInvalidNextTokenException,
      configServiceErrorInvalidParameterValueException,
      configServiceErrorNoSuchConfigRuleInConformancePackException,
      configServiceErrorNoSuchConformancePackException,
    ],
  }) as const;

const getConformancePackComplianceSummaryOperation = () =>
  ({
    name: "GetConformancePackComplianceSummary",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.GetConformancePackComplianceSummary",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: GetConformancePackComplianceSummaryRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetConformancePackComplianceSummaryRequest,
    output: GetConformancePackComplianceSummaryResponse,
    errors: [
      configServiceErrorInvalidLimitException,
      configServiceErrorInvalidNextTokenException,
      configServiceErrorNoSuchConformancePackException,
    ],
  }) as const;

const getConnectorOperation = () =>
  ({
    name: "GetConnector",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.GetConnector",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetConnectorRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetConnectorRequest,
    output: GetConnectorResponse,
    errors: [
      configServiceErrorResourceNotFoundException,
      configServiceErrorValidationException,
    ],
  }) as const;

const getCustomRulePolicyOperation = () =>
  ({
    name: "GetCustomRulePolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.GetCustomRulePolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetCustomRulePolicyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetCustomRulePolicyRequest,
    output: GetCustomRulePolicyResponse,
    errors: [configServiceErrorNoSuchConfigRuleException],
  }) as const;

const getDiscoveredResourceCountsOperation = () =>
  ({
    name: "GetDiscoveredResourceCounts",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.GetDiscoveredResourceCounts",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: GetDiscoveredResourceCountsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetDiscoveredResourceCountsRequest,
    output: GetDiscoveredResourceCountsResponse,
    errors: [
      configServiceErrorInvalidLimitException,
      configServiceErrorInvalidNextTokenException,
      configServiceErrorValidationException,
    ],
  }) as const;

const getOrganizationConfigRuleDetailedStatusOperation = () =>
  ({
    name: "GetOrganizationConfigRuleDetailedStatus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "StarlingDoveService.GetOrganizationConfigRuleDetailedStatus",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: GetOrganizationConfigRuleDetailedStatusRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetOrganizationConfigRuleDetailedStatusRequest,
    output: GetOrganizationConfigRuleDetailedStatusResponse,
    errors: [
      configServiceErrorInvalidLimitException,
      configServiceErrorInvalidNextTokenException,
      configServiceErrorNoSuchOrganizationConfigRuleException,
      configServiceErrorOrganizationAccessDeniedException,
    ],
  }) as const;

const getOrganizationConformancePackDetailedStatusOperation = () =>
  ({
    name: "GetOrganizationConformancePackDetailedStatus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "StarlingDoveService.GetOrganizationConformancePackDetailedStatus",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: GetOrganizationConformancePackDetailedStatusRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetOrganizationConformancePackDetailedStatusRequest,
    output: GetOrganizationConformancePackDetailedStatusResponse,
    errors: [
      configServiceErrorInvalidLimitException,
      configServiceErrorInvalidNextTokenException,
      configServiceErrorNoSuchOrganizationConformancePackException,
      configServiceErrorOrganizationAccessDeniedException,
    ],
  }) as const;

const getOrganizationCustomRulePolicyOperation = () =>
  ({
    name: "GetOrganizationCustomRulePolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.GetOrganizationCustomRulePolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetOrganizationCustomRulePolicyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetOrganizationCustomRulePolicyRequest,
    output: GetOrganizationCustomRulePolicyResponse,
    errors: [
      configServiceErrorNoSuchOrganizationConfigRuleException,
      configServiceErrorOrganizationAccessDeniedException,
    ],
  }) as const;

const getResourceConfigHistoryOperation = () =>
  ({
    name: "GetResourceConfigHistory",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.GetResourceConfigHistory",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: GetResourceConfigHistoryRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetResourceConfigHistoryRequest,
    output: GetResourceConfigHistoryResponse,
    errors: [
      configServiceErrorInvalidLimitException,
      configServiceErrorInvalidNextTokenException,
      configServiceErrorInvalidTimeRangeException,
      configServiceErrorNoAvailableConfigurationRecorderException,
      configServiceErrorResourceNotDiscoveredException,
      configServiceErrorValidationException,
    ],
  }) as const;

const getResourceEvaluationSummaryOperation = () =>
  ({
    name: "GetResourceEvaluationSummary",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.GetResourceEvaluationSummary",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetResourceEvaluationSummaryRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetResourceEvaluationSummaryRequest,
    output: GetResourceEvaluationSummaryResponse,
    errors: [configServiceErrorResourceNotFoundException],
  }) as const;

const getStoredQueryOperation = () =>
  ({
    name: "GetStoredQuery",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.GetStoredQuery",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetStoredQueryRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetStoredQueryRequest,
    output: GetStoredQueryResponse,
    errors: [
      configServiceErrorResourceNotFoundException,
      configServiceErrorValidationException,
    ],
  }) as const;

const listAggregateDiscoveredResourcesOperation = () =>
  ({
    name: "ListAggregateDiscoveredResources",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.ListAggregateDiscoveredResources",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListAggregateDiscoveredResourcesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListAggregateDiscoveredResourcesRequest,
    output: ListAggregateDiscoveredResourcesResponse,
    errors: [
      configServiceErrorInvalidLimitException,
      configServiceErrorInvalidNextTokenException,
      configServiceErrorNoSuchConfigurationAggregatorException,
      configServiceErrorValidationException,
    ],
  }) as const;

const listConfigurationRecordersOperation = () =>
  ({
    name: "ListConfigurationRecorders",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.ListConfigurationRecorders",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListConfigurationRecordersRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListConfigurationRecordersRequest,
    output: ListConfigurationRecordersResponse,
    errors: [configServiceErrorValidationException],
  }) as const;

const listConformancePackComplianceScoresOperation = () =>
  ({
    name: "ListConformancePackComplianceScores",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.ListConformancePackComplianceScores",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListConformancePackComplianceScoresRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListConformancePackComplianceScoresRequest,
    output: ListConformancePackComplianceScoresResponse,
    errors: [
      configServiceErrorInvalidLimitException,
      configServiceErrorInvalidNextTokenException,
      configServiceErrorInvalidParameterValueException,
    ],
  }) as const;

const listConnectorsOperation = () =>
  ({
    name: "ListConnectors",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.ListConnectors",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListConnectorsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListConnectorsRequest,
    output: ListConnectorsResponse,
    errors: [configServiceErrorValidationException],
  }) as const;

const listDiscoveredResourcesOperation = () =>
  ({
    name: "ListDiscoveredResources",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.ListDiscoveredResources",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: ListDiscoveredResourcesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListDiscoveredResourcesRequest,
    output: ListDiscoveredResourcesResponse,
    errors: [
      configServiceErrorInvalidLimitException,
      configServiceErrorInvalidNextTokenException,
      configServiceErrorNoAvailableConfigurationRecorderException,
      configServiceErrorValidationException,
    ],
  }) as const;

const listResourceEvaluationsOperation = () =>
  ({
    name: "ListResourceEvaluations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.ListResourceEvaluations",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListResourceEvaluationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListResourceEvaluationsRequest,
    output: ListResourceEvaluationsResponse,
    errors: [
      configServiceErrorInvalidNextTokenException,
      configServiceErrorInvalidParameterValueException,
      configServiceErrorInvalidTimeRangeException,
    ],
  }) as const;

const listStoredQueriesOperation = () =>
  ({
    name: "ListStoredQueries",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.ListStoredQueries",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListStoredQueriesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListStoredQueriesRequest,
    output: ListStoredQueriesResponse,
    errors: [
      configServiceErrorInvalidNextTokenException,
      configServiceErrorValidationException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.ListTagsForResource",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListTagsForResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponse,
    errors: [
      configServiceErrorInvalidLimitException,
      configServiceErrorInvalidNextTokenException,
      configServiceErrorResourceNotFoundException,
      configServiceErrorValidationException,
    ],
  }) as const;

const putAggregationAuthorizationOperation = () =>
  ({
    name: "PutAggregationAuthorization",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.PutAggregationAuthorization",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: PutAggregationAuthorizationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PutAggregationAuthorizationRequest,
    output: PutAggregationAuthorizationResponse,
    errors: [configServiceErrorInvalidParameterValueException],
  }) as const;

const putConfigRuleOperation = () =>
  ({
    name: "PutConfigRule",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.PutConfigRule",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: PutConfigRuleRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PutConfigRuleRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      configServiceErrorInsufficientPermissionsException,
      configServiceErrorInvalidParameterValueException,
      configServiceErrorMaxNumberOfConfigRulesExceededException,
      configServiceErrorNoAvailableConfigurationRecorderException,
      configServiceErrorResourceInUseException,
    ],
  }) as const;

const putConfigurationAggregatorOperation = () =>
  ({
    name: "PutConfigurationAggregator",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.PutConfigurationAggregator",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: PutConfigurationAggregatorRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PutConfigurationAggregatorRequest,
    output: PutConfigurationAggregatorResponse,
    errors: [
      configServiceErrorInvalidParameterValueException,
      configServiceErrorInvalidRoleException,
      configServiceErrorLimitExceededException,
      configServiceErrorNoAvailableOrganizationException,
      configServiceErrorOrganizationAccessDeniedException,
      configServiceErrorOrganizationAllFeaturesNotEnabledException,
    ],
  }) as const;

const putConfigurationRecorderOperation = () =>
  ({
    name: "PutConfigurationRecorder",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.PutConfigurationRecorder",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: PutConfigurationRecorderRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PutConfigurationRecorderRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      configServiceErrorInvalidConfigurationRecorderNameException,
      configServiceErrorInvalidRecordingGroupException,
      configServiceErrorInvalidRoleException,
      configServiceErrorMaxNumberOfConfigurationRecordersExceededException,
      configServiceErrorUnmodifiableEntityException,
      configServiceErrorValidationException,
    ],
  }) as const;

const putConformancePackOperation = () =>
  ({
    name: "PutConformancePack",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.PutConformancePack",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: PutConformancePackRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PutConformancePackRequest,
    output: PutConformancePackResponse,
    errors: [
      configServiceErrorConformancePackTemplateValidationException,
      configServiceErrorInsufficientPermissionsException,
      configServiceErrorInvalidParameterValueException,
      configServiceErrorMaxNumberOfConformancePacksExceededException,
      configServiceErrorResourceInUseException,
    ],
  }) as const;

const putConnectorOperation = () =>
  ({
    name: "PutConnector",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.PutConnector",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: PutConnectorRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PutConnectorRequest,
    output: PutConnectorResponse,
    errors: [
      configServiceErrorConflictException,
      configServiceErrorInsufficientPermissionsException,
      configServiceErrorMaxNumberOfConnectorsExceededException,
      configServiceErrorValidationException,
    ],
  }) as const;

const putDeliveryChannelOperation = () =>
  ({
    name: "PutDeliveryChannel",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.PutDeliveryChannel",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: PutDeliveryChannelRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PutDeliveryChannelRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      configServiceErrorInsufficientDeliveryPolicyException,
      configServiceErrorInvalidDeliveryChannelNameException,
      configServiceErrorInvalidS3KeyPrefixException,
      configServiceErrorInvalidS3KmsKeyArnException,
      configServiceErrorInvalidSNSTopicARNException,
      configServiceErrorMaxNumberOfDeliveryChannelsExceededException,
      configServiceErrorNoAvailableConfigurationRecorderException,
      configServiceErrorNoSuchBucketException,
    ],
  }) as const;

const putEvaluationsOperation = () =>
  ({
    name: "PutEvaluations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.PutEvaluations",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: PutEvaluationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PutEvaluationsRequest,
    output: PutEvaluationsResponse,
    errors: [
      configServiceErrorInvalidParameterValueException,
      configServiceErrorInvalidResultTokenException,
      configServiceErrorNoSuchConfigRuleException,
    ],
  }) as const;

const putExternalEvaluationOperation = () =>
  ({
    name: "PutExternalEvaluation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.PutExternalEvaluation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: PutExternalEvaluationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PutExternalEvaluationRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      configServiceErrorInvalidParameterValueException,
      configServiceErrorNoSuchConfigRuleException,
    ],
  }) as const;

const putOrganizationConfigRuleOperation = () =>
  ({
    name: "PutOrganizationConfigRule",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.PutOrganizationConfigRule",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: PutOrganizationConfigRuleRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PutOrganizationConfigRuleRequest,
    output: PutOrganizationConfigRuleResponse,
    errors: [
      configServiceErrorInsufficientPermissionsException,
      configServiceErrorInvalidParameterValueException,
      configServiceErrorMaxNumberOfOrganizationConfigRulesExceededException,
      configServiceErrorNoAvailableOrganizationException,
      configServiceErrorOrganizationAccessDeniedException,
      configServiceErrorOrganizationAllFeaturesNotEnabledException,
      configServiceErrorResourceInUseException,
      configServiceErrorValidationException,
    ],
  }) as const;

const putOrganizationConformancePackOperation = () =>
  ({
    name: "PutOrganizationConformancePack",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.PutOrganizationConformancePack",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: PutOrganizationConformancePackRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PutOrganizationConformancePackRequest,
    output: PutOrganizationConformancePackResponse,
    errors: [
      configServiceErrorInsufficientPermissionsException,
      configServiceErrorMaxNumberOfOrganizationConformancePacksExceededException,
      configServiceErrorNoAvailableOrganizationException,
      configServiceErrorOrganizationAccessDeniedException,
      configServiceErrorOrganizationAllFeaturesNotEnabledException,
      configServiceErrorOrganizationConformancePackTemplateValidationException,
      configServiceErrorResourceInUseException,
      configServiceErrorValidationException,
    ],
  }) as const;

const putRemediationConfigurationsOperation = () =>
  ({
    name: "PutRemediationConfigurations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.PutRemediationConfigurations",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: PutRemediationConfigurationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PutRemediationConfigurationsRequest,
    output: PutRemediationConfigurationsResponse,
    errors: [
      configServiceErrorInsufficientPermissionsException,
      configServiceErrorInvalidParameterValueException,
    ],
  }) as const;

const putRemediationExceptionsOperation = () =>
  ({
    name: "PutRemediationExceptions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.PutRemediationExceptions",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: PutRemediationExceptionsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PutRemediationExceptionsRequest,
    output: PutRemediationExceptionsResponse,
    errors: [
      configServiceErrorInsufficientPermissionsException,
      configServiceErrorInvalidParameterValueException,
    ],
  }) as const;

const putResourceConfigOperation = () =>
  ({
    name: "PutResourceConfig",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.PutResourceConfig",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: PutResourceConfigRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PutResourceConfigRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      configServiceErrorInsufficientPermissionsException,
      configServiceErrorMaxActiveResourcesExceededException,
      configServiceErrorNoRunningConfigurationRecorderException,
      configServiceErrorValidationException,
    ],
  }) as const;

const putRetentionConfigurationOperation = () =>
  ({
    name: "PutRetentionConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.PutRetentionConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: PutRetentionConfigurationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PutRetentionConfigurationRequest,
    output: PutRetentionConfigurationResponse,
    errors: [
      configServiceErrorInvalidParameterValueException,
      configServiceErrorMaxNumberOfRetentionConfigurationsExceededException,
    ],
  }) as const;

const putServiceLinkedConfigurationRecorderOperation = () =>
  ({
    name: "PutServiceLinkedConfigurationRecorder",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "StarlingDoveService.PutServiceLinkedConfigurationRecorder",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: PutServiceLinkedConfigurationRecorderRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PutServiceLinkedConfigurationRecorderRequest,
    output: PutServiceLinkedConfigurationRecorderResponse,
    errors: [
      configServiceErrorConflictException,
      configServiceErrorInsufficientPermissionsException,
      configServiceErrorLimitExceededException,
      configServiceErrorValidationException,
    ],
  }) as const;

const putStoredQueryOperation = () =>
  ({
    name: "PutStoredQuery",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.PutStoredQuery",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: PutStoredQueryRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PutStoredQueryRequest,
    output: PutStoredQueryResponse,
    errors: [
      configServiceErrorResourceConcurrentModificationException,
      configServiceErrorTooManyTagsException,
      configServiceErrorValidationException,
    ],
  }) as const;

const putThirdPartyServiceLinkedConfigurationRecorderOperation = () =>
  ({
    name: "PutThirdPartyServiceLinkedConfigurationRecorder",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "StarlingDoveService.PutThirdPartyServiceLinkedConfigurationRecorder",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: PutThirdPartyServiceLinkedConfigurationRecorderRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PutThirdPartyServiceLinkedConfigurationRecorderRequest,
    output: PutThirdPartyServiceLinkedConfigurationRecorderResponse,
    errors: [
      configServiceErrorConflictException,
      configServiceErrorInsufficientPermissionsException,
      configServiceErrorValidationException,
    ],
  }) as const;

const selectAggregateResourceConfigOperation = () =>
  ({
    name: "SelectAggregateResourceConfig",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.SelectAggregateResourceConfig",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: SelectAggregateResourceConfigRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: SelectAggregateResourceConfigRequest,
    output: SelectAggregateResourceConfigResponse,
    errors: [
      configServiceErrorInvalidExpressionException,
      configServiceErrorInvalidLimitException,
      configServiceErrorInvalidNextTokenException,
      configServiceErrorNoSuchConfigurationAggregatorException,
    ],
  }) as const;

const selectResourceConfigOperation = () =>
  ({
    name: "SelectResourceConfig",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.SelectResourceConfig",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: SelectResourceConfigRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: SelectResourceConfigRequest,
    output: SelectResourceConfigResponse,
    errors: [
      configServiceErrorInvalidExpressionException,
      configServiceErrorInvalidLimitException,
      configServiceErrorInvalidNextTokenException,
    ],
  }) as const;

const startConfigRulesEvaluationOperation = () =>
  ({
    name: "StartConfigRulesEvaluation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.StartConfigRulesEvaluation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: StartConfigRulesEvaluationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StartConfigRulesEvaluationRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      configServiceErrorInvalidParameterValueException,
      configServiceErrorLimitExceededException,
      configServiceErrorNoSuchConfigRuleException,
      configServiceErrorResourceInUseException,
    ],
  }) as const;

const startConfigurationRecorderOperation = () =>
  ({
    name: "StartConfigurationRecorder",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.StartConfigurationRecorder",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: StartConfigurationRecorderRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StartConfigurationRecorderRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      configServiceErrorNoAvailableDeliveryChannelException,
      configServiceErrorNoSuchConfigurationRecorderException,
      configServiceErrorUnmodifiableEntityException,
    ],
  }) as const;

const startRemediationExecutionOperation = () =>
  ({
    name: "StartRemediationExecution",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.StartRemediationExecution",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: StartRemediationExecutionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StartRemediationExecutionRequest,
    output: StartRemediationExecutionResponse,
    errors: [
      configServiceErrorInsufficientPermissionsException,
      configServiceErrorInvalidParameterValueException,
      configServiceErrorNoSuchRemediationConfigurationException,
    ],
  }) as const;

const startResourceEvaluationOperation = () =>
  ({
    name: "StartResourceEvaluation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.StartResourceEvaluation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: StartResourceEvaluationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StartResourceEvaluationRequest,
    output: StartResourceEvaluationResponse,
    errors: [
      configServiceErrorIdempotentParameterMismatch,
      configServiceErrorInvalidParameterValueException,
    ],
  }) as const;

const stopConfigurationRecorderOperation = () =>
  ({
    name: "StopConfigurationRecorder",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.StopConfigurationRecorder",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: StopConfigurationRecorderRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StopConfigurationRecorderRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      configServiceErrorNoSuchConfigurationRecorderException,
      configServiceErrorUnmodifiableEntityException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.TagResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: TagResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: TagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      configServiceErrorResourceNotFoundException,
      configServiceErrorTooManyTagsException,
      configServiceErrorValidationException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "StarlingDoveService.UntagResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UntagResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UntagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      configServiceErrorResourceNotFoundException,
      configServiceErrorValidationException,
    ],
  }) as const;

/** Adds all resource types specified in the ResourceTypes list to the RecordingGroup of specified configuration recorder and includes those resource types when recording. */
export const makeAssociateResourceTypes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(associateResourceTypesOperation()),
  );

/** Returns the current configuration items for resources that are present in your Config aggregator. The operation also returns a list of resources that are not processed in the current request. If there are no unprocessed resources, the operation returns an empty unprocessedResourceIdentifiers list. */
export const makeBatchGetAggregateResourceConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(
      batchGetAggregateResourceConfigOperation(),
    ),
  );

/** Returns the BaseConfigurationItem for one or more requested resources. The operation also returns a list of resources that are not processed in the current request. If there are no unprocessed resources, the operation returns an empty unprocessedResourceKeys list. */
export const makeBatchGetResourceConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(batchGetResourceConfigOperation()),
  );

/** Deletes the authorization granted to the specified configuration aggregator account in a specified region. Success means AWS accepted the request. */
export const makeDeleteAggregationAuthorization = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(
      deleteAggregationAuthorizationOperation(),
    ),
  );

/** Deletes the specified Config rule and all of its evaluation results. Success means AWS accepted the request. */
export const makeDeleteConfigRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(deleteConfigRuleOperation()),
  );

/** Deletes the specified configuration aggregator and the aggregated data associated with the aggregator. Success means AWS accepted the request. */
export const makeDeleteConfigurationAggregator = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(
      deleteConfigurationAggregatorOperation(),
    ),
  );

/** Deletes the customer managed configuration recorder. Success means AWS accepted the request. */
export const makeDeleteConfigurationRecorder = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(
      deleteConfigurationRecorderOperation(),
    ),
  );

/** Deletes the specified conformance pack and all the Config rules, remediation actions, and all evaluation results within that conformance pack. Success means AWS accepted the request. */
export const makeDeleteConformancePack = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(deleteConformancePackOperation()),
  );

/** Deletes the specified connector. Success means AWS accepted the request. */
export const makeDeleteConnector = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(deleteConnectorOperation()),
  );

/** Deletes the delivery channel. Success means AWS accepted the request. */
export const makeDeleteDeliveryChannel = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(deleteDeliveryChannelOperation()),
  );

/** Deletes the evaluation results for the specified Config rule. You can specify one Config rule per request. After you delete the evaluation results, you can call the StartConfigRulesEvaluation API to start evaluating your Amazon Web Services resources against the rule. Success means AWS accepted the request. */
export const makeDeleteEvaluationResults = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(deleteEvaluationResultsOperation()),
  );

/** Deletes the specified organization Config rule and all of its evaluation results from all member accounts in that organization. Success means AWS accepted the request. */
export const makeDeleteOrganizationConfigRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(
      deleteOrganizationConfigRuleOperation(),
    ),
  );

/** Deletes the specified organization conformance pack and all of the Config rules and remediation actions from all member accounts in that organization. Success means AWS accepted the request. */
export const makeDeleteOrganizationConformancePack = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(
      deleteOrganizationConformancePackOperation(),
    ),
  );

/** Deletes pending authorization requests for a specified aggregator account in a specified region. Success means AWS accepted the request. */
export const makeDeletePendingAggregationRequest = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(
      deletePendingAggregationRequestOperation(),
    ),
  );

/** Deletes the remediation configuration. Success means AWS accepted the request. */
export const makeDeleteRemediationConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(
      deleteRemediationConfigurationOperation(),
    ),
  );

/** Deletes one or more remediation exceptions mentioned in the resource keys. */
export const makeDeleteRemediationExceptions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(
      deleteRemediationExceptionsOperation(),
    ),
  );

/** Records the configuration state for a custom resource that has been deleted. This API records a new ConfigurationItem with a ResourceDeleted status. You can retrieve the ConfigurationItems recorded for this resource in your Config History. Success means AWS accepted the request. */
export const makeDeleteResourceConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(deleteResourceConfigOperation()),
  );

/** Deletes the retention configuration. Success means AWS accepted the request. */
export const makeDeleteRetentionConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(
      deleteRetentionConfigurationOperation(),
    ),
  );

/** Deletes an existing service-linked configuration recorder. */
export const makeDeleteServiceLinkedConfigurationRecorder = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(
      deleteServiceLinkedConfigurationRecorderOperation(),
    ),
  );

/** Deletes the stored query for a single Amazon Web Services account and a single Amazon Web Services Region. Success means AWS accepted the request. */
export const makeDeleteStoredQuery = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(deleteStoredQueryOperation()),
  );

/** Schedules delivery of a configuration snapshot to the Amazon S3 bucket in the specified delivery channel. After the delivery has started, Config sends the following notifications using an Amazon SNS topic that you have specified. */
export const makeDeliverConfigSnapshot = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(deliverConfigSnapshotOperation()),
  );

/** Returns a list of compliant and noncompliant rules with the number of resources for compliant and noncompliant rules. Does not display rules that do not have compliance results. This call returns one page. Use describeAggregateComplianceByConfigRulesPages to read subsequent pages. */
export const makeDescribeAggregateComplianceByConfigRules = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(
      describeAggregateComplianceByConfigRulesOperation(),
    ),
  );

/** Returns a list of the existing and deleted conformance packs and their associated compliance status with the count of compliant and noncompliant Config rules within each conformance pack. Also returns the total rule count which includes compliant rules, noncompliant rules, and rules that cannot be evaluated due to insufficient data. This call returns one page. Use describeAggregateComplianceByConformancePacksPages to read subsequent pages. */
export const makeDescribeAggregateComplianceByConformancePacks = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(
      describeAggregateComplianceByConformancePacksOperation(),
    ),
  );

/** Returns a list of authorizations granted to various aggregator accounts and regions. This call returns one page. Use describeAggregationAuthorizationsPages to read subsequent pages. */
export const makeDescribeAggregationAuthorizations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(
      describeAggregationAuthorizationsOperation(),
    ),
  );

/** Indicates whether the specified Config rules are compliant. If a rule is noncompliant, this operation returns the number of Amazon Web Services resources that do not comply with the rule. This call returns one page. Use describeComplianceByConfigRulePages to read subsequent pages. */
export const makeDescribeComplianceByConfigRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(
      describeComplianceByConfigRuleOperation(),
    ),
  );

/** Indicates whether the specified Amazon Web Services resources are compliant. If a resource is noncompliant, this operation returns the number of Config rules that the resource does not comply with. This call returns one page. Use describeComplianceByResourcePages to read subsequent pages. */
export const makeDescribeComplianceByResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(
      describeComplianceByResourceOperation(),
    ),
  );

/** Returns status information for each of your Config managed rules. The status includes information such as the last time Config invoked the rule, the last time Config failed to invoke the rule, and the related error for the last failure. This call returns one page. Use describeConfigRuleEvaluationStatusPages to read subsequent pages. */
export const makeDescribeConfigRuleEvaluationStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(
      describeConfigRuleEvaluationStatusOperation(),
    ),
  );

/** Returns details about your Config rules. This call returns one page. Use describeConfigRulesPages to read subsequent pages. */
export const makeDescribeConfigRules = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(describeConfigRulesOperation()),
  );

/** Returns status information for sources within an aggregator. The status includes information about the last time Config verified authorization between the source account and an aggregator account. In case of a failure, the status contains the related error code or message. This call returns one page. Use describeConfigurationAggregatorSourcesStatusPages to read subsequent pages. */
export const makeDescribeConfigurationAggregatorSourcesStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(
      describeConfigurationAggregatorSourcesStatusOperation(),
    ),
  );

/** Returns the details of one or more configuration aggregators. If the configuration aggregator is not specified, this operation returns the details for all the configuration aggregators associated with the account. This call returns one page. Use describeConfigurationAggregatorsPages to read subsequent pages. */
export const makeDescribeConfigurationAggregators = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(
      describeConfigurationAggregatorsOperation(),
    ),
  );

/** Returns the current status of the configuration recorder you specify as well as the status of the last recording event for the configuration recorders. */
export const makeDescribeConfigurationRecorderStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(
      describeConfigurationRecorderStatusOperation(),
    ),
  );

/** Returns details for the configuration recorder you specify. */
export const makeDescribeConfigurationRecorders = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(
      describeConfigurationRecordersOperation(),
    ),
  );

/** Returns compliance details for each rule in that conformance pack. This call returns one page. Use describeConformancePackCompliancePages to read subsequent pages. */
export const makeDescribeConformancePackCompliance = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(
      describeConformancePackComplianceOperation(),
    ),
  );

/** Provides one or more conformance packs deployment status. This call returns one page. Use describeConformancePackStatusPages to read subsequent pages. */
export const makeDescribeConformancePackStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(
      describeConformancePackStatusOperation(),
    ),
  );

/** Returns a list of one or more conformance packs. This call returns one page. Use describeConformancePacksPages to read subsequent pages. */
export const makeDescribeConformancePacks = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(
      describeConformancePacksOperation(),
    ),
  );

/** Returns the current status of the specified delivery channel. If a delivery channel is not specified, this operation returns the current status of all delivery channels associated with the account. */
export const makeDescribeDeliveryChannelStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(
      describeDeliveryChannelStatusOperation(),
    ),
  );

/** Returns details about the specified delivery channel. If a delivery channel is not specified, this operation returns the details of all delivery channels associated with the account. */
export const makeDescribeDeliveryChannels = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(
      describeDeliveryChannelsOperation(),
    ),
  );

/** Provides organization Config rule deployment status for an organization. This call returns one page. Use describeOrganizationConfigRuleStatusesPages to read subsequent pages. */
export const makeDescribeOrganizationConfigRuleStatuses = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(
      describeOrganizationConfigRuleStatusesOperation(),
    ),
  );

/** Returns a list of organization Config rules. This call returns one page. Use describeOrganizationConfigRulesPages to read subsequent pages. */
export const makeDescribeOrganizationConfigRules = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(
      describeOrganizationConfigRulesOperation(),
    ),
  );

/** Provides organization conformance pack deployment status for an organization. This call returns one page. Use describeOrganizationConformancePackStatusesPages to read subsequent pages. */
export const makeDescribeOrganizationConformancePackStatuses = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(
      describeOrganizationConformancePackStatusesOperation(),
    ),
  );

/** Returns a list of organization conformance packs. This call returns one page. Use describeOrganizationConformancePacksPages to read subsequent pages. */
export const makeDescribeOrganizationConformancePacks = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(
      describeOrganizationConformancePacksOperation(),
    ),
  );

/** Returns a list of all pending aggregation requests. This call returns one page. Use describePendingAggregationRequestsPages to read subsequent pages. */
export const makeDescribePendingAggregationRequests = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(
      describePendingAggregationRequestsOperation(),
    ),
  );

/** Returns the details of one or more remediation configurations. */
export const makeDescribeRemediationConfigurations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(
      describeRemediationConfigurationsOperation(),
    ),
  );

/** Returns the details of one or more remediation exceptions. A detailed view of a remediation exception for a set of resources that includes an explanation of an exception and the time when the exception will be deleted. When you specify the limit and the next token, you receive a paginated response. This call returns one page. Use describeRemediationExceptionsPages to read subsequent pages. */
export const makeDescribeRemediationExceptions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(
      describeRemediationExceptionsOperation(),
    ),
  );

/** Provides a detailed view of a Remediation Execution for a set of resources including state, timestamps for when steps for the remediation execution occur, and any error messages for steps that have failed. When you specify the limit and the next token, you receive a paginated response. This call returns one page. Use describeRemediationExecutionStatusPages to read subsequent pages. */
export const makeDescribeRemediationExecutionStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(
      describeRemediationExecutionStatusOperation(),
    ),
  );

/** Returns the details of one or more retention configurations. If the retention configuration name is not specified, this operation returns the details for all the retention configurations for that account. This call returns one page. Use describeRetentionConfigurationsPages to read subsequent pages. */
export const makeDescribeRetentionConfigurations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(
      describeRetentionConfigurationsOperation(),
    ),
  );

/** Removes all resource types specified in the ResourceTypes list from the RecordingGroup of configuration recorder and excludes these resource types when recording. */
export const makeDisassociateResourceTypes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(
      disassociateResourceTypesOperation(),
    ),
  );

/** Returns the evaluation results for the specified Config rule for a specific resource in a rule. The results indicate which Amazon Web Services resources were evaluated by the rule, when each resource was last evaluated, and whether each resource complies with the rule. This call returns one page. Use getAggregateComplianceDetailsByConfigRulePages to read subsequent pages. */
export const makeGetAggregateComplianceDetailsByConfigRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(
      getAggregateComplianceDetailsByConfigRuleOperation(),
    ),
  );

/** Returns the number of compliant and noncompliant rules for one or more accounts and regions in an aggregator. This call returns one page. Use getAggregateConfigRuleComplianceSummaryPages to read subsequent pages. */
export const makeGetAggregateConfigRuleComplianceSummary = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(
      getAggregateConfigRuleComplianceSummaryOperation(),
    ),
  );

/** Returns the count of compliant and noncompliant conformance packs across all Amazon Web Services accounts and Amazon Web Services Regions in an aggregator. You can filter based on Amazon Web Services account ID or Amazon Web Services Region. This call returns one page. Use getAggregateConformancePackComplianceSummaryPages to read subsequent pages. */
export const makeGetAggregateConformancePackComplianceSummary = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(
      getAggregateConformancePackComplianceSummaryOperation(),
    ),
  );

/** Returns the resource counts across accounts and regions that are present in your Config aggregator. You can request the resource counts by providing filters and GroupByKey. This call returns one page. Use getAggregateDiscoveredResourceCountsPages to read subsequent pages. */
export const makeGetAggregateDiscoveredResourceCounts = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(
      getAggregateDiscoveredResourceCountsOperation(),
    ),
  );

/** Returns configuration item that is aggregated for your specific resource in a specific source account and region. */
export const makeGetAggregateResourceConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(
      getAggregateResourceConfigOperation(),
    ),
  );

/** Returns the evaluation results for the specified Config rule. The results indicate which Amazon Web Services resources were evaluated by the rule, when each resource was last evaluated, and whether each resource complies with the rule. This call returns one page. Use getComplianceDetailsByConfigRulePages to read subsequent pages. */
export const makeGetComplianceDetailsByConfigRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(
      getComplianceDetailsByConfigRuleOperation(),
    ),
  );

/** Returns the evaluation results for the specified Amazon Web Services resource. The results indicate which Config rules were used to evaluate the resource, when each rule was last invoked, and whether the resource complies with each rule. This call returns one page. Use getComplianceDetailsByResourcePages to read subsequent pages. */
export const makeGetComplianceDetailsByResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(
      getComplianceDetailsByResourceOperation(),
    ),
  );

/** Returns the number of Config rules that are compliant and noncompliant, up to a maximum of 25 for each. */
export const makeGetComplianceSummaryByConfigRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(
      getComplianceSummaryByConfigRuleOperation(),
    ),
  );

/** Returns the number of resources that are compliant and the number that are noncompliant. You can specify one or more resource types to get these numbers for each resource type. The maximum number returned is 100. */
export const makeGetComplianceSummaryByResourceType = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(
      getComplianceSummaryByResourceTypeOperation(),
    ),
  );

/** Returns compliance details of a conformance pack for all Amazon Web Services resources that are monitered by conformance pack. This call returns one page. Use getConformancePackComplianceDetailsPages to read subsequent pages. */
export const makeGetConformancePackComplianceDetails = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(
      getConformancePackComplianceDetailsOperation(),
    ),
  );

/** Returns compliance details for the conformance pack based on the cumulative compliance results of all the rules in that conformance pack. This call returns one page. Use getConformancePackComplianceSummaryPages to read subsequent pages. */
export const makeGetConformancePackComplianceSummary = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(
      getConformancePackComplianceSummaryOperation(),
    ),
  );

/** Returns the details of the specified connector. */
export const makeGetConnector = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(getConnectorOperation()),
  );

/** Returns the policy definition containing the logic for your Config Custom Policy rule. */
export const makeGetCustomRulePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(getCustomRulePolicyOperation()),
  );

/** Returns the resource types, the number of each resource type, and the total number of resources that Config is recording in this region for your Amazon Web Services account. This call returns one page. Use getDiscoveredResourceCountsPages to read subsequent pages. */
export const makeGetDiscoveredResourceCounts = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(
      getDiscoveredResourceCountsOperation(),
    ),
  );

/** Returns detailed status for each member account within an organization for a given organization Config rule. This call returns one page. Use getOrganizationConfigRuleDetailedStatusPages to read subsequent pages. */
export const makeGetOrganizationConfigRuleDetailedStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(
      getOrganizationConfigRuleDetailedStatusOperation(),
    ),
  );

/** Returns detailed status for each member account within an organization for a given organization conformance pack. This call returns one page. Use getOrganizationConformancePackDetailedStatusPages to read subsequent pages. */
export const makeGetOrganizationConformancePackDetailedStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(
      getOrganizationConformancePackDetailedStatusOperation(),
    ),
  );

/** Returns the policy definition containing the logic for your organization Config Custom Policy rule. */
export const makeGetOrganizationCustomRulePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(
      getOrganizationCustomRulePolicyOperation(),
    ),
  );

/** For accurate reporting on the compliance status, you must record the AWS::Config::ResourceCompliance resource type. This call returns one page. Use getResourceConfigHistoryPages to read subsequent pages. */
export const makeGetResourceConfigHistory = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(
      getResourceConfigHistoryOperation(),
    ),
  );

/** Returns a summary of resource evaluation for the specified resource evaluation ID from the proactive rules that were run. The results indicate which evaluation context was used to evaluate the rules, which resource details were evaluated, the evaluation mode that was run, and whether the resource details comply with the configuration of the proactive rules. */
export const makeGetResourceEvaluationSummary = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(
      getResourceEvaluationSummaryOperation(),
    ),
  );

/** Returns the details of a specific stored query. */
export const makeGetStoredQuery = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(getStoredQueryOperation()),
  );

/** Accepts a resource type and returns a list of resource identifiers that are aggregated for a specific resource type across accounts and regions. A resource identifier includes the resource type, ID, (if available) the custom resource name, source account, and source region. You can narrow the results to include only resources that have specific resource IDs, or a resource name, or source account ID, or source region. This call returns one page. Use listAggregateDiscoveredResourcesPages to read subsequent pages. */
export const makeListAggregateDiscoveredResources = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(
      listAggregateDiscoveredResourcesOperation(),
    ),
  );

/** Returns a list of configuration recorders depending on the filters you specify. This call returns one page. Use listConfigurationRecordersPages to read subsequent pages. */
export const makeListConfigurationRecorders = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(
      listConfigurationRecordersOperation(),
    ),
  );

/** Returns a list of conformance pack compliance scores. A compliance score is the percentage of the number of compliant rule-resource combinations in a conformance pack compared to the number of total possible rule-resource combinations in the conformance pack. This metric provides you with a high-level view of the compliance state of your conformance packs. You can use it to identify, investigate, and understand the level of compliance in your conformance packs. This call returns one page. Use listConformancePackComplianceScoresPages to read subsequent pages. */
export const makeListConformancePackComplianceScores = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(
      listConformancePackComplianceScoresOperation(),
    ),
  );

/** Returns a list of connectors depending on the filters you specify. This call returns one page. Use listConnectorsPages to read subsequent pages. */
export const makeListConnectors = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(listConnectorsOperation()),
  );

/** Returns a list of resource resource identifiers for the specified resource types for the resources of that type. A resource identifier includes the resource type, ID, and (if available) the custom resource name. This call returns one page. Use listDiscoveredResourcesPages to read subsequent pages. */
export const makeListDiscoveredResources = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(listDiscoveredResourcesOperation()),
  );

/** Returns a list of proactive resource evaluations. This call returns one page. Use listResourceEvaluationsPages to read subsequent pages. */
export const makeListResourceEvaluations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(listResourceEvaluationsOperation()),
  );

/** Lists the stored queries for a single Amazon Web Services account and a single Amazon Web Services Region. The default is 100. This call returns one page. Use listStoredQueriesPages to read subsequent pages. */
export const makeListStoredQueries = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(listStoredQueriesOperation()),
  );

/** List the tags for Config resource. This call returns one page. Use listTagsForResourcePages to read subsequent pages. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(listTagsForResourceOperation()),
  );

/** Authorizes the aggregator account and region to collect data from the source account and region. */
export const makePutAggregationAuthorization = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(
      putAggregationAuthorizationOperation(),
    ),
  );

/** Adds or updates an Config rule to evaluate if your Amazon Web Services resources comply with your desired configurations. For information on how many Config rules you can have per account, see Service Limits in the Config Developer Guide. Success means AWS accepted the request. */
export const makePutConfigRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(putConfigRuleOperation()),
  );

/** Creates and updates the configuration aggregator with the selected source accounts and regions. The source account can be individual account(s) or an organization. */
export const makePutConfigurationAggregator = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(
      putConfigurationAggregatorOperation(),
    ),
  );

/** Creates or updates the customer managed configuration recorder. Success means AWS accepted the request. */
export const makePutConfigurationRecorder = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(
      putConfigurationRecorderOperation(),
    ),
  );

/** Creates or updates a conformance pack. A conformance pack is a collection of Config rules that can be easily deployed in an account and a region and across an organization. For information on how many conformance packs you can have per account, see Service Limits in the Config Developer Guide. */
export const makePutConformancePack = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(putConformancePackOperation()),
  );

/** Creates a connector that specifies the connection between a third-party cloud service provider and Config. */
export const makePutConnector = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(putConnectorOperation()),
  );

/** Creates or updates a delivery channel to deliver configuration information and other compliance information. Success means AWS accepted the request. */
export const makePutDeliveryChannel = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(putDeliveryChannelOperation()),
  );

/** Used by an Lambda function to deliver evaluation results to Config. This operation is required in every Lambda function that is invoked by an Config rule. */
export const makePutEvaluations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(putEvaluationsOperation()),
  );

/** Add or updates the evaluations for process checks. This API checks if the rule is a process check when the name of the Config rule is provided. Success means AWS accepted the request. */
export const makePutExternalEvaluation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(putExternalEvaluationOperation()),
  );

/** Adds or updates an Config rule for your entire organization to evaluate if your Amazon Web Services resources comply with your desired configurations. For information on how many organization Config rules you can have per account, see Service Limits in the Config Developer Guide. */
export const makePutOrganizationConfigRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(
      putOrganizationConfigRuleOperation(),
    ),
  );

/** Deploys conformance packs across member accounts in an Amazon Web Services Organization. For information on how many organization conformance packs and how many Config rules you can have per account, see Service Limits in the Config Developer Guide. */
export const makePutOrganizationConformancePack = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(
      putOrganizationConformancePackOperation(),
    ),
  );

/** Adds or updates the remediation configuration with a specific Config rule with the selected target or action. The API creates the RemediationConfiguration object for the Config rule. The Config rule must already exist for you to add a remediation configuration. The target (SSM document) must exist and have permissions to use the target. */
export const makePutRemediationConfigurations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(
      putRemediationConfigurationsOperation(),
    ),
  );

/** A remediation exception is when a specified resource is no longer considered for auto-remediation. This API adds a new exception or updates an existing exception for a specified resource with a specified Config rule. */
export const makePutRemediationExceptions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(
      putRemediationExceptionsOperation(),
    ),
  );

/** Records the configuration state for the resource provided in the request. The configuration state of a resource is represented in Config as Configuration Items. Once this API records the configuration item, you can retrieve the list of configuration items for the custom resource type using existing Config APIs. Success means AWS accepted the request. */
export const makePutResourceConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(putResourceConfigOperation()),
  );

/** Creates and updates the retention configuration with details about retention period (number of days) that Config stores your historical information. The API creates the RetentionConfiguration object and names the object as default. When you have a RetentionConfiguration object named default, calling the API modifies the default object. */
export const makePutRetentionConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(
      putRetentionConfigurationOperation(),
    ),
  );

/** Creates a service-linked configuration recorder that is linked to a specific Amazon Web Services service based on the ServicePrincipal you specify. */
export const makePutServiceLinkedConfigurationRecorder = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(
      putServiceLinkedConfigurationRecorderOperation(),
    ),
  );

/** Saves a new query or updates an existing saved query. The QueryName must be unique for a single Amazon Web Services account and a single Amazon Web Services Region. You can create upto 300 queries in a single Amazon Web Services account and a single Amazon Web Services Region. */
export const makePutStoredQuery = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(putStoredQueryOperation()),
  );

/** Creates or updates a service-linked configuration recorder that is linked to a third-party cloud service provider based on the ConnectorArn you specify. */
export const makePutThirdPartyServiceLinkedConfigurationRecorder = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(
      putThirdPartyServiceLinkedConfigurationRecorderOperation(),
    ),
  );

/** Accepts a structured query language (SQL) SELECT command and an aggregator to query configuration state of Amazon Web Services resources across multiple accounts and regions, performs the corresponding search, and returns resource configurations matching the properties. This call returns one page. Use selectAggregateResourceConfigPages to read subsequent pages. */
export const makeSelectAggregateResourceConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(
      selectAggregateResourceConfigOperation(),
    ),
  );

/** Accepts a structured query language (SQL) SELECT command, performs the corresponding search, and returns resource configurations matching the properties. This call returns one page. Use selectResourceConfigPages to read subsequent pages. */
export const makeSelectResourceConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(selectResourceConfigOperation()),
  );

/** Runs an on-demand evaluation for the specified Config rules against the last known configuration state of the resources. Use StartConfigRulesEvaluation when you want to test that a rule you updated is working as expected. StartConfigRulesEvaluation does not re-record the latest configuration state for your resources. It re-runs an evaluation against the last known state of your resources. Success means AWS accepted the request. */
export const makeStartConfigRulesEvaluation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(
      startConfigRulesEvaluationOperation(),
    ),
  );

/** Starts the customer managed configuration recorder. The customer managed configuration recorder will begin recording configuration changes for the resource types you specify. Success means AWS accepted the request. */
export const makeStartConfigurationRecorder = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(
      startConfigurationRecorderOperation(),
    ),
  );

/** Runs an on-demand remediation for the specified Config rules against the last known remediation configuration. It runs an execution against the current state of your resources. Remediation execution is asynchronous. */
export const makeStartRemediationExecution = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(
      startRemediationExecutionOperation(),
    ),
  );

/** Runs an on-demand evaluation for the specified resource to determine whether the resource details will comply with configured Config rules. You can also use it for evaluation purposes. Config recommends using an evaluation context. It runs an execution against the resource details with all of the Config rules in your account that match with the specified proactive mode and resource type. */
export const makeStartResourceEvaluation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(startResourceEvaluationOperation()),
  );

/** Stops the customer managed configuration recorder. The customer managed configuration recorder will stop recording configuration changes for the resource types you have specified. Success means AWS accepted the request. */
export const makeStopConfigurationRecorder = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(
      stopConfigurationRecorderOperation(),
    ),
  );

/** Associates the specified tags to a resource with the specified ResourceArn. If existing tags on a resource are not specified in the request parameters, they are not changed. If existing tags are specified, however, then their values will be updated. When a resource is deleted, the tags associated with that resource are deleted as well. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(tagResourceOperation()),
  );

/** Deletes specified tags from a resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(configServiceService)(untagResourceOperation()),
  );

/** The makeConfigServiceClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeConfigServiceClient = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(configServiceService);
  const bindOperationPages = aws.bindOperationPages(configServiceService);
  const describeAggregateComplianceByConfigRulesOperationDefinition =
    describeAggregateComplianceByConfigRulesOperation();
  const describeAggregateComplianceByConformancePacksOperationDefinition =
    describeAggregateComplianceByConformancePacksOperation();
  const describeAggregationAuthorizationsOperationDefinition =
    describeAggregationAuthorizationsOperation();
  const describeComplianceByConfigRuleOperationDefinition =
    describeComplianceByConfigRuleOperation();
  const describeComplianceByResourceOperationDefinition =
    describeComplianceByResourceOperation();
  const describeConfigRuleEvaluationStatusOperationDefinition =
    describeConfigRuleEvaluationStatusOperation();
  const describeConfigRulesOperationDefinition = describeConfigRulesOperation();
  const describeConfigurationAggregatorSourcesStatusOperationDefinition =
    describeConfigurationAggregatorSourcesStatusOperation();
  const describeConfigurationAggregatorsOperationDefinition =
    describeConfigurationAggregatorsOperation();
  const describeConformancePackComplianceOperationDefinition =
    describeConformancePackComplianceOperation();
  const describeConformancePackStatusOperationDefinition =
    describeConformancePackStatusOperation();
  const describeConformancePacksOperationDefinition =
    describeConformancePacksOperation();
  const describeOrganizationConfigRuleStatusesOperationDefinition =
    describeOrganizationConfigRuleStatusesOperation();
  const describeOrganizationConfigRulesOperationDefinition =
    describeOrganizationConfigRulesOperation();
  const describeOrganizationConformancePackStatusesOperationDefinition =
    describeOrganizationConformancePackStatusesOperation();
  const describeOrganizationConformancePacksOperationDefinition =
    describeOrganizationConformancePacksOperation();
  const describePendingAggregationRequestsOperationDefinition =
    describePendingAggregationRequestsOperation();
  const describeRemediationExceptionsOperationDefinition =
    describeRemediationExceptionsOperation();
  const describeRemediationExecutionStatusOperationDefinition =
    describeRemediationExecutionStatusOperation();
  const describeRetentionConfigurationsOperationDefinition =
    describeRetentionConfigurationsOperation();
  const getAggregateComplianceDetailsByConfigRuleOperationDefinition =
    getAggregateComplianceDetailsByConfigRuleOperation();
  const getAggregateConfigRuleComplianceSummaryOperationDefinition =
    getAggregateConfigRuleComplianceSummaryOperation();
  const getAggregateConformancePackComplianceSummaryOperationDefinition =
    getAggregateConformancePackComplianceSummaryOperation();
  const getAggregateDiscoveredResourceCountsOperationDefinition =
    getAggregateDiscoveredResourceCountsOperation();
  const getComplianceDetailsByConfigRuleOperationDefinition =
    getComplianceDetailsByConfigRuleOperation();
  const getComplianceDetailsByResourceOperationDefinition =
    getComplianceDetailsByResourceOperation();
  const getConformancePackComplianceDetailsOperationDefinition =
    getConformancePackComplianceDetailsOperation();
  const getConformancePackComplianceSummaryOperationDefinition =
    getConformancePackComplianceSummaryOperation();
  const getDiscoveredResourceCountsOperationDefinition =
    getDiscoveredResourceCountsOperation();
  const getOrganizationConfigRuleDetailedStatusOperationDefinition =
    getOrganizationConfigRuleDetailedStatusOperation();
  const getOrganizationConformancePackDetailedStatusOperationDefinition =
    getOrganizationConformancePackDetailedStatusOperation();
  const getResourceConfigHistoryOperationDefinition =
    getResourceConfigHistoryOperation();
  const listAggregateDiscoveredResourcesOperationDefinition =
    listAggregateDiscoveredResourcesOperation();
  const listConfigurationRecordersOperationDefinition =
    listConfigurationRecordersOperation();
  const listConformancePackComplianceScoresOperationDefinition =
    listConformancePackComplianceScoresOperation();
  const listConnectorsOperationDefinition = listConnectorsOperation();
  const listDiscoveredResourcesOperationDefinition =
    listDiscoveredResourcesOperation();
  const listResourceEvaluationsOperationDefinition =
    listResourceEvaluationsOperation();
  const listStoredQueriesOperationDefinition = listStoredQueriesOperation();
  const listTagsForResourceOperationDefinition = listTagsForResourceOperation();
  const selectAggregateResourceConfigOperationDefinition =
    selectAggregateResourceConfigOperation();
  const selectResourceConfigOperationDefinition =
    selectResourceConfigOperation();
  return {
    /** Adds all resource types specified in the ResourceTypes list to the RecordingGroup of specified configuration recorder and includes those resource types when recording. */
    associateResourceTypes: bindOperation(associateResourceTypesOperation()),
    /** Returns the current configuration items for resources that are present in your Config aggregator. The operation also returns a list of resources that are not processed in the current request. If there are no unprocessed resources, the operation returns an empty unprocessedResourceIdentifiers list. */
    batchGetAggregateResourceConfig: bindOperation(
      batchGetAggregateResourceConfigOperation(),
    ),
    /** Returns the BaseConfigurationItem for one or more requested resources. The operation also returns a list of resources that are not processed in the current request. If there are no unprocessed resources, the operation returns an empty unprocessedResourceKeys list. */
    batchGetResourceConfig: bindOperation(batchGetResourceConfigOperation()),
    /** Deletes the authorization granted to the specified configuration aggregator account in a specified region. Success means AWS accepted the request. */
    deleteAggregationAuthorization: bindOperation(
      deleteAggregationAuthorizationOperation(),
    ),
    /** Deletes the specified Config rule and all of its evaluation results. Success means AWS accepted the request. */
    deleteConfigRule: bindOperation(deleteConfigRuleOperation()),
    /** Deletes the specified configuration aggregator and the aggregated data associated with the aggregator. Success means AWS accepted the request. */
    deleteConfigurationAggregator: bindOperation(
      deleteConfigurationAggregatorOperation(),
    ),
    /** Deletes the customer managed configuration recorder. Success means AWS accepted the request. */
    deleteConfigurationRecorder: bindOperation(
      deleteConfigurationRecorderOperation(),
    ),
    /** Deletes the specified conformance pack and all the Config rules, remediation actions, and all evaluation results within that conformance pack. Success means AWS accepted the request. */
    deleteConformancePack: bindOperation(deleteConformancePackOperation()),
    /** Deletes the specified connector. Success means AWS accepted the request. */
    deleteConnector: bindOperation(deleteConnectorOperation()),
    /** Deletes the delivery channel. Success means AWS accepted the request. */
    deleteDeliveryChannel: bindOperation(deleteDeliveryChannelOperation()),
    /** Deletes the evaluation results for the specified Config rule. You can specify one Config rule per request. After you delete the evaluation results, you can call the StartConfigRulesEvaluation API to start evaluating your Amazon Web Services resources against the rule. Success means AWS accepted the request. */
    deleteEvaluationResults: bindOperation(deleteEvaluationResultsOperation()),
    /** Deletes the specified organization Config rule and all of its evaluation results from all member accounts in that organization. Success means AWS accepted the request. */
    deleteOrganizationConfigRule: bindOperation(
      deleteOrganizationConfigRuleOperation(),
    ),
    /** Deletes the specified organization conformance pack and all of the Config rules and remediation actions from all member accounts in that organization. Success means AWS accepted the request. */
    deleteOrganizationConformancePack: bindOperation(
      deleteOrganizationConformancePackOperation(),
    ),
    /** Deletes pending authorization requests for a specified aggregator account in a specified region. Success means AWS accepted the request. */
    deletePendingAggregationRequest: bindOperation(
      deletePendingAggregationRequestOperation(),
    ),
    /** Deletes the remediation configuration. Success means AWS accepted the request. */
    deleteRemediationConfiguration: bindOperation(
      deleteRemediationConfigurationOperation(),
    ),
    /** Deletes one or more remediation exceptions mentioned in the resource keys. */
    deleteRemediationExceptions: bindOperation(
      deleteRemediationExceptionsOperation(),
    ),
    /** Records the configuration state for a custom resource that has been deleted. This API records a new ConfigurationItem with a ResourceDeleted status. You can retrieve the ConfigurationItems recorded for this resource in your Config History. Success means AWS accepted the request. */
    deleteResourceConfig: bindOperation(deleteResourceConfigOperation()),
    /** Deletes the retention configuration. Success means AWS accepted the request. */
    deleteRetentionConfiguration: bindOperation(
      deleteRetentionConfigurationOperation(),
    ),
    /** Deletes an existing service-linked configuration recorder. */
    deleteServiceLinkedConfigurationRecorder: bindOperation(
      deleteServiceLinkedConfigurationRecorderOperation(),
    ),
    /** Deletes the stored query for a single Amazon Web Services account and a single Amazon Web Services Region. Success means AWS accepted the request. */
    deleteStoredQuery: bindOperation(deleteStoredQueryOperation()),
    /** Schedules delivery of a configuration snapshot to the Amazon S3 bucket in the specified delivery channel. After the delivery has started, Config sends the following notifications using an Amazon SNS topic that you have specified. */
    deliverConfigSnapshot: bindOperation(deliverConfigSnapshotOperation()),
    /** Returns a list of compliant and noncompliant rules with the number of resources for compliant and noncompliant rules. Does not display rules that do not have compliance results. This call returns one page. Use describeAggregateComplianceByConfigRulesPages to read subsequent pages. */
    describeAggregateComplianceByConfigRules: bindOperation(
      describeAggregateComplianceByConfigRulesOperationDefinition,
    ),
    /** Returns a list of the existing and deleted conformance packs and their associated compliance status with the count of compliant and noncompliant Config rules within each conformance pack. Also returns the total rule count which includes compliant rules, noncompliant rules, and rules that cannot be evaluated due to insufficient data. This call returns one page. Use describeAggregateComplianceByConformancePacksPages to read subsequent pages. */
    describeAggregateComplianceByConformancePacks: bindOperation(
      describeAggregateComplianceByConformancePacksOperationDefinition,
    ),
    /** Returns a list of authorizations granted to various aggregator accounts and regions. This call returns one page. Use describeAggregationAuthorizationsPages to read subsequent pages. */
    describeAggregationAuthorizations: bindOperation(
      describeAggregationAuthorizationsOperationDefinition,
    ),
    /** Indicates whether the specified Config rules are compliant. If a rule is noncompliant, this operation returns the number of Amazon Web Services resources that do not comply with the rule. This call returns one page. Use describeComplianceByConfigRulePages to read subsequent pages. */
    describeComplianceByConfigRule: bindOperation(
      describeComplianceByConfigRuleOperationDefinition,
    ),
    /** Indicates whether the specified Amazon Web Services resources are compliant. If a resource is noncompliant, this operation returns the number of Config rules that the resource does not comply with. This call returns one page. Use describeComplianceByResourcePages to read subsequent pages. */
    describeComplianceByResource: bindOperation(
      describeComplianceByResourceOperationDefinition,
    ),
    /** Returns status information for each of your Config managed rules. The status includes information such as the last time Config invoked the rule, the last time Config failed to invoke the rule, and the related error for the last failure. This call returns one page. Use describeConfigRuleEvaluationStatusPages to read subsequent pages. */
    describeConfigRuleEvaluationStatus: bindOperation(
      describeConfigRuleEvaluationStatusOperationDefinition,
    ),
    /** Returns details about your Config rules. This call returns one page. Use describeConfigRulesPages to read subsequent pages. */
    describeConfigRules: bindOperation(describeConfigRulesOperationDefinition),
    /** Returns status information for sources within an aggregator. The status includes information about the last time Config verified authorization between the source account and an aggregator account. In case of a failure, the status contains the related error code or message. This call returns one page. Use describeConfigurationAggregatorSourcesStatusPages to read subsequent pages. */
    describeConfigurationAggregatorSourcesStatus: bindOperation(
      describeConfigurationAggregatorSourcesStatusOperationDefinition,
    ),
    /** Returns the details of one or more configuration aggregators. If the configuration aggregator is not specified, this operation returns the details for all the configuration aggregators associated with the account. This call returns one page. Use describeConfigurationAggregatorsPages to read subsequent pages. */
    describeConfigurationAggregators: bindOperation(
      describeConfigurationAggregatorsOperationDefinition,
    ),
    /** Returns the current status of the configuration recorder you specify as well as the status of the last recording event for the configuration recorders. */
    describeConfigurationRecorderStatus: bindOperation(
      describeConfigurationRecorderStatusOperation(),
    ),
    /** Returns details for the configuration recorder you specify. */
    describeConfigurationRecorders: bindOperation(
      describeConfigurationRecordersOperation(),
    ),
    /** Returns compliance details for each rule in that conformance pack. This call returns one page. Use describeConformancePackCompliancePages to read subsequent pages. */
    describeConformancePackCompliance: bindOperation(
      describeConformancePackComplianceOperationDefinition,
    ),
    /** Provides one or more conformance packs deployment status. This call returns one page. Use describeConformancePackStatusPages to read subsequent pages. */
    describeConformancePackStatus: bindOperation(
      describeConformancePackStatusOperationDefinition,
    ),
    /** Returns a list of one or more conformance packs. This call returns one page. Use describeConformancePacksPages to read subsequent pages. */
    describeConformancePacks: bindOperation(
      describeConformancePacksOperationDefinition,
    ),
    /** Returns the current status of the specified delivery channel. If a delivery channel is not specified, this operation returns the current status of all delivery channels associated with the account. */
    describeDeliveryChannelStatus: bindOperation(
      describeDeliveryChannelStatusOperation(),
    ),
    /** Returns details about the specified delivery channel. If a delivery channel is not specified, this operation returns the details of all delivery channels associated with the account. */
    describeDeliveryChannels: bindOperation(
      describeDeliveryChannelsOperation(),
    ),
    /** Provides organization Config rule deployment status for an organization. This call returns one page. Use describeOrganizationConfigRuleStatusesPages to read subsequent pages. */
    describeOrganizationConfigRuleStatuses: bindOperation(
      describeOrganizationConfigRuleStatusesOperationDefinition,
    ),
    /** Returns a list of organization Config rules. This call returns one page. Use describeOrganizationConfigRulesPages to read subsequent pages. */
    describeOrganizationConfigRules: bindOperation(
      describeOrganizationConfigRulesOperationDefinition,
    ),
    /** Provides organization conformance pack deployment status for an organization. This call returns one page. Use describeOrganizationConformancePackStatusesPages to read subsequent pages. */
    describeOrganizationConformancePackStatuses: bindOperation(
      describeOrganizationConformancePackStatusesOperationDefinition,
    ),
    /** Returns a list of organization conformance packs. This call returns one page. Use describeOrganizationConformancePacksPages to read subsequent pages. */
    describeOrganizationConformancePacks: bindOperation(
      describeOrganizationConformancePacksOperationDefinition,
    ),
    /** Returns a list of all pending aggregation requests. This call returns one page. Use describePendingAggregationRequestsPages to read subsequent pages. */
    describePendingAggregationRequests: bindOperation(
      describePendingAggregationRequestsOperationDefinition,
    ),
    /** Returns the details of one or more remediation configurations. */
    describeRemediationConfigurations: bindOperation(
      describeRemediationConfigurationsOperation(),
    ),
    /** Returns the details of one or more remediation exceptions. A detailed view of a remediation exception for a set of resources that includes an explanation of an exception and the time when the exception will be deleted. When you specify the limit and the next token, you receive a paginated response. This call returns one page. Use describeRemediationExceptionsPages to read subsequent pages. */
    describeRemediationExceptions: bindOperation(
      describeRemediationExceptionsOperationDefinition,
    ),
    /** Provides a detailed view of a Remediation Execution for a set of resources including state, timestamps for when steps for the remediation execution occur, and any error messages for steps that have failed. When you specify the limit and the next token, you receive a paginated response. This call returns one page. Use describeRemediationExecutionStatusPages to read subsequent pages. */
    describeRemediationExecutionStatus: bindOperation(
      describeRemediationExecutionStatusOperationDefinition,
    ),
    /** Returns the details of one or more retention configurations. If the retention configuration name is not specified, this operation returns the details for all the retention configurations for that account. This call returns one page. Use describeRetentionConfigurationsPages to read subsequent pages. */
    describeRetentionConfigurations: bindOperation(
      describeRetentionConfigurationsOperationDefinition,
    ),
    /** Removes all resource types specified in the ResourceTypes list from the RecordingGroup of configuration recorder and excludes these resource types when recording. */
    disassociateResourceTypes: bindOperation(
      disassociateResourceTypesOperation(),
    ),
    /** Returns the evaluation results for the specified Config rule for a specific resource in a rule. The results indicate which Amazon Web Services resources were evaluated by the rule, when each resource was last evaluated, and whether each resource complies with the rule. This call returns one page. Use getAggregateComplianceDetailsByConfigRulePages to read subsequent pages. */
    getAggregateComplianceDetailsByConfigRule: bindOperation(
      getAggregateComplianceDetailsByConfigRuleOperationDefinition,
    ),
    /** Returns the number of compliant and noncompliant rules for one or more accounts and regions in an aggregator. This call returns one page. Use getAggregateConfigRuleComplianceSummaryPages to read subsequent pages. */
    getAggregateConfigRuleComplianceSummary: bindOperation(
      getAggregateConfigRuleComplianceSummaryOperationDefinition,
    ),
    /** Returns the count of compliant and noncompliant conformance packs across all Amazon Web Services accounts and Amazon Web Services Regions in an aggregator. You can filter based on Amazon Web Services account ID or Amazon Web Services Region. This call returns one page. Use getAggregateConformancePackComplianceSummaryPages to read subsequent pages. */
    getAggregateConformancePackComplianceSummary: bindOperation(
      getAggregateConformancePackComplianceSummaryOperationDefinition,
    ),
    /** Returns the resource counts across accounts and regions that are present in your Config aggregator. You can request the resource counts by providing filters and GroupByKey. This call returns one page. Use getAggregateDiscoveredResourceCountsPages to read subsequent pages. */
    getAggregateDiscoveredResourceCounts: bindOperation(
      getAggregateDiscoveredResourceCountsOperationDefinition,
    ),
    /** Returns configuration item that is aggregated for your specific resource in a specific source account and region. */
    getAggregateResourceConfig: bindOperation(
      getAggregateResourceConfigOperation(),
    ),
    /** Returns the evaluation results for the specified Config rule. The results indicate which Amazon Web Services resources were evaluated by the rule, when each resource was last evaluated, and whether each resource complies with the rule. This call returns one page. Use getComplianceDetailsByConfigRulePages to read subsequent pages. */
    getComplianceDetailsByConfigRule: bindOperation(
      getComplianceDetailsByConfigRuleOperationDefinition,
    ),
    /** Returns the evaluation results for the specified Amazon Web Services resource. The results indicate which Config rules were used to evaluate the resource, when each rule was last invoked, and whether the resource complies with each rule. This call returns one page. Use getComplianceDetailsByResourcePages to read subsequent pages. */
    getComplianceDetailsByResource: bindOperation(
      getComplianceDetailsByResourceOperationDefinition,
    ),
    /** Returns the number of Config rules that are compliant and noncompliant, up to a maximum of 25 for each. */
    getComplianceSummaryByConfigRule: bindOperation(
      getComplianceSummaryByConfigRuleOperation(),
    ),
    /** Returns the number of resources that are compliant and the number that are noncompliant. You can specify one or more resource types to get these numbers for each resource type. The maximum number returned is 100. */
    getComplianceSummaryByResourceType: bindOperation(
      getComplianceSummaryByResourceTypeOperation(),
    ),
    /** Returns compliance details of a conformance pack for all Amazon Web Services resources that are monitered by conformance pack. This call returns one page. Use getConformancePackComplianceDetailsPages to read subsequent pages. */
    getConformancePackComplianceDetails: bindOperation(
      getConformancePackComplianceDetailsOperationDefinition,
    ),
    /** Returns compliance details for the conformance pack based on the cumulative compliance results of all the rules in that conformance pack. This call returns one page. Use getConformancePackComplianceSummaryPages to read subsequent pages. */
    getConformancePackComplianceSummary: bindOperation(
      getConformancePackComplianceSummaryOperationDefinition,
    ),
    /** Returns the details of the specified connector. */
    getConnector: bindOperation(getConnectorOperation()),
    /** Returns the policy definition containing the logic for your Config Custom Policy rule. */
    getCustomRulePolicy: bindOperation(getCustomRulePolicyOperation()),
    /** Returns the resource types, the number of each resource type, and the total number of resources that Config is recording in this region for your Amazon Web Services account. This call returns one page. Use getDiscoveredResourceCountsPages to read subsequent pages. */
    getDiscoveredResourceCounts: bindOperation(
      getDiscoveredResourceCountsOperationDefinition,
    ),
    /** Returns detailed status for each member account within an organization for a given organization Config rule. This call returns one page. Use getOrganizationConfigRuleDetailedStatusPages to read subsequent pages. */
    getOrganizationConfigRuleDetailedStatus: bindOperation(
      getOrganizationConfigRuleDetailedStatusOperationDefinition,
    ),
    /** Returns detailed status for each member account within an organization for a given organization conformance pack. This call returns one page. Use getOrganizationConformancePackDetailedStatusPages to read subsequent pages. */
    getOrganizationConformancePackDetailedStatus: bindOperation(
      getOrganizationConformancePackDetailedStatusOperationDefinition,
    ),
    /** Returns the policy definition containing the logic for your organization Config Custom Policy rule. */
    getOrganizationCustomRulePolicy: bindOperation(
      getOrganizationCustomRulePolicyOperation(),
    ),
    /** For accurate reporting on the compliance status, you must record the AWS::Config::ResourceCompliance resource type. This call returns one page. Use getResourceConfigHistoryPages to read subsequent pages. */
    getResourceConfigHistory: bindOperation(
      getResourceConfigHistoryOperationDefinition,
    ),
    /** Returns a summary of resource evaluation for the specified resource evaluation ID from the proactive rules that were run. The results indicate which evaluation context was used to evaluate the rules, which resource details were evaluated, the evaluation mode that was run, and whether the resource details comply with the configuration of the proactive rules. */
    getResourceEvaluationSummary: bindOperation(
      getResourceEvaluationSummaryOperation(),
    ),
    /** Returns the details of a specific stored query. */
    getStoredQuery: bindOperation(getStoredQueryOperation()),
    /** Accepts a resource type and returns a list of resource identifiers that are aggregated for a specific resource type across accounts and regions. A resource identifier includes the resource type, ID, (if available) the custom resource name, source account, and source region. You can narrow the results to include only resources that have specific resource IDs, or a resource name, or source account ID, or source region. This call returns one page. Use listAggregateDiscoveredResourcesPages to read subsequent pages. */
    listAggregateDiscoveredResources: bindOperation(
      listAggregateDiscoveredResourcesOperationDefinition,
    ),
    /** Returns a list of configuration recorders depending on the filters you specify. This call returns one page. Use listConfigurationRecordersPages to read subsequent pages. */
    listConfigurationRecorders: bindOperation(
      listConfigurationRecordersOperationDefinition,
    ),
    /** Returns a list of conformance pack compliance scores. A compliance score is the percentage of the number of compliant rule-resource combinations in a conformance pack compared to the number of total possible rule-resource combinations in the conformance pack. This metric provides you with a high-level view of the compliance state of your conformance packs. You can use it to identify, investigate, and understand the level of compliance in your conformance packs. This call returns one page. Use listConformancePackComplianceScoresPages to read subsequent pages. */
    listConformancePackComplianceScores: bindOperation(
      listConformancePackComplianceScoresOperationDefinition,
    ),
    /** Returns a list of connectors depending on the filters you specify. This call returns one page. Use listConnectorsPages to read subsequent pages. */
    listConnectors: bindOperation(listConnectorsOperationDefinition),
    /** Returns a list of resource resource identifiers for the specified resource types for the resources of that type. A resource identifier includes the resource type, ID, and (if available) the custom resource name. This call returns one page. Use listDiscoveredResourcesPages to read subsequent pages. */
    listDiscoveredResources: bindOperation(
      listDiscoveredResourcesOperationDefinition,
    ),
    /** Returns a list of proactive resource evaluations. This call returns one page. Use listResourceEvaluationsPages to read subsequent pages. */
    listResourceEvaluations: bindOperation(
      listResourceEvaluationsOperationDefinition,
    ),
    /** Lists the stored queries for a single Amazon Web Services account and a single Amazon Web Services Region. The default is 100. This call returns one page. Use listStoredQueriesPages to read subsequent pages. */
    listStoredQueries: bindOperation(listStoredQueriesOperationDefinition),
    /** List the tags for Config resource. This call returns one page. Use listTagsForResourcePages to read subsequent pages. */
    listTagsForResource: bindOperation(listTagsForResourceOperationDefinition),
    /** Authorizes the aggregator account and region to collect data from the source account and region. */
    putAggregationAuthorization: bindOperation(
      putAggregationAuthorizationOperation(),
    ),
    /** Adds or updates an Config rule to evaluate if your Amazon Web Services resources comply with your desired configurations. For information on how many Config rules you can have per account, see Service Limits in the Config Developer Guide. Success means AWS accepted the request. */
    putConfigRule: bindOperation(putConfigRuleOperation()),
    /** Creates and updates the configuration aggregator with the selected source accounts and regions. The source account can be individual account(s) or an organization. */
    putConfigurationAggregator: bindOperation(
      putConfigurationAggregatorOperation(),
    ),
    /** Creates or updates the customer managed configuration recorder. Success means AWS accepted the request. */
    putConfigurationRecorder: bindOperation(
      putConfigurationRecorderOperation(),
    ),
    /** Creates or updates a conformance pack. A conformance pack is a collection of Config rules that can be easily deployed in an account and a region and across an organization. For information on how many conformance packs you can have per account, see Service Limits in the Config Developer Guide. */
    putConformancePack: bindOperation(putConformancePackOperation()),
    /** Creates a connector that specifies the connection between a third-party cloud service provider and Config. */
    putConnector: bindOperation(putConnectorOperation()),
    /** Creates or updates a delivery channel to deliver configuration information and other compliance information. Success means AWS accepted the request. */
    putDeliveryChannel: bindOperation(putDeliveryChannelOperation()),
    /** Used by an Lambda function to deliver evaluation results to Config. This operation is required in every Lambda function that is invoked by an Config rule. */
    putEvaluations: bindOperation(putEvaluationsOperation()),
    /** Add or updates the evaluations for process checks. This API checks if the rule is a process check when the name of the Config rule is provided. Success means AWS accepted the request. */
    putExternalEvaluation: bindOperation(putExternalEvaluationOperation()),
    /** Adds or updates an Config rule for your entire organization to evaluate if your Amazon Web Services resources comply with your desired configurations. For information on how many organization Config rules you can have per account, see Service Limits in the Config Developer Guide. */
    putOrganizationConfigRule: bindOperation(
      putOrganizationConfigRuleOperation(),
    ),
    /** Deploys conformance packs across member accounts in an Amazon Web Services Organization. For information on how many organization conformance packs and how many Config rules you can have per account, see Service Limits in the Config Developer Guide. */
    putOrganizationConformancePack: bindOperation(
      putOrganizationConformancePackOperation(),
    ),
    /** Adds or updates the remediation configuration with a specific Config rule with the selected target or action. The API creates the RemediationConfiguration object for the Config rule. The Config rule must already exist for you to add a remediation configuration. The target (SSM document) must exist and have permissions to use the target. */
    putRemediationConfigurations: bindOperation(
      putRemediationConfigurationsOperation(),
    ),
    /** A remediation exception is when a specified resource is no longer considered for auto-remediation. This API adds a new exception or updates an existing exception for a specified resource with a specified Config rule. */
    putRemediationExceptions: bindOperation(
      putRemediationExceptionsOperation(),
    ),
    /** Records the configuration state for the resource provided in the request. The configuration state of a resource is represented in Config as Configuration Items. Once this API records the configuration item, you can retrieve the list of configuration items for the custom resource type using existing Config APIs. Success means AWS accepted the request. */
    putResourceConfig: bindOperation(putResourceConfigOperation()),
    /** Creates and updates the retention configuration with details about retention period (number of days) that Config stores your historical information. The API creates the RetentionConfiguration object and names the object as default. When you have a RetentionConfiguration object named default, calling the API modifies the default object. */
    putRetentionConfiguration: bindOperation(
      putRetentionConfigurationOperation(),
    ),
    /** Creates a service-linked configuration recorder that is linked to a specific Amazon Web Services service based on the ServicePrincipal you specify. */
    putServiceLinkedConfigurationRecorder: bindOperation(
      putServiceLinkedConfigurationRecorderOperation(),
    ),
    /** Saves a new query or updates an existing saved query. The QueryName must be unique for a single Amazon Web Services account and a single Amazon Web Services Region. You can create upto 300 queries in a single Amazon Web Services account and a single Amazon Web Services Region. */
    putStoredQuery: bindOperation(putStoredQueryOperation()),
    /** Creates or updates a service-linked configuration recorder that is linked to a third-party cloud service provider based on the ConnectorArn you specify. */
    putThirdPartyServiceLinkedConfigurationRecorder: bindOperation(
      putThirdPartyServiceLinkedConfigurationRecorderOperation(),
    ),
    /** Accepts a structured query language (SQL) SELECT command and an aggregator to query configuration state of Amazon Web Services resources across multiple accounts and regions, performs the corresponding search, and returns resource configurations matching the properties. This call returns one page. Use selectAggregateResourceConfigPages to read subsequent pages. */
    selectAggregateResourceConfig: bindOperation(
      selectAggregateResourceConfigOperationDefinition,
    ),
    /** Accepts a structured query language (SQL) SELECT command, performs the corresponding search, and returns resource configurations matching the properties. This call returns one page. Use selectResourceConfigPages to read subsequent pages. */
    selectResourceConfig: bindOperation(
      selectResourceConfigOperationDefinition,
    ),
    /** Runs an on-demand evaluation for the specified Config rules against the last known configuration state of the resources. Use StartConfigRulesEvaluation when you want to test that a rule you updated is working as expected. StartConfigRulesEvaluation does not re-record the latest configuration state for your resources. It re-runs an evaluation against the last known state of your resources. Success means AWS accepted the request. */
    startConfigRulesEvaluation: bindOperation(
      startConfigRulesEvaluationOperation(),
    ),
    /** Starts the customer managed configuration recorder. The customer managed configuration recorder will begin recording configuration changes for the resource types you specify. Success means AWS accepted the request. */
    startConfigurationRecorder: bindOperation(
      startConfigurationRecorderOperation(),
    ),
    /** Runs an on-demand remediation for the specified Config rules against the last known remediation configuration. It runs an execution against the current state of your resources. Remediation execution is asynchronous. */
    startRemediationExecution: bindOperation(
      startRemediationExecutionOperation(),
    ),
    /** Runs an on-demand evaluation for the specified resource to determine whether the resource details will comply with configured Config rules. You can also use it for evaluation purposes. Config recommends using an evaluation context. It runs an execution against the resource details with all of the Config rules in your account that match with the specified proactive mode and resource type. */
    startResourceEvaluation: bindOperation(startResourceEvaluationOperation()),
    /** Stops the customer managed configuration recorder. The customer managed configuration recorder will stop recording configuration changes for the resource types you have specified. Success means AWS accepted the request. */
    stopConfigurationRecorder: bindOperation(
      stopConfigurationRecorderOperation(),
    ),
    /** Associates the specified tags to a resource with the specified ResourceArn. If existing tags on a resource are not specified in the request parameters, they are not changed. If existing tags are specified, however, then their values will be updated. When a resource is deleted, the tags associated with that resource are deleted as well. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation()),
    /** Deletes specified tags from a resource. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation()),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeAggregateComplianceByConfigRulesPages: bindOperationPages(
      describeAggregateComplianceByConfigRulesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeAggregateComplianceByConformancePacksPages: bindOperationPages(
      describeAggregateComplianceByConformancePacksOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeAggregationAuthorizationsPages: bindOperationPages(
      describeAggregationAuthorizationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeComplianceByConfigRulePages: bindOperationPages(
      describeComplianceByConfigRuleOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeComplianceByResourcePages: bindOperationPages(
      describeComplianceByResourceOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeConfigRuleEvaluationStatusPages: bindOperationPages(
      describeConfigRuleEvaluationStatusOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeConfigRulesPages: bindOperationPages(
      describeConfigRulesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeConfigurationAggregatorSourcesStatusPages: bindOperationPages(
      describeConfigurationAggregatorSourcesStatusOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeConfigurationAggregatorsPages: bindOperationPages(
      describeConfigurationAggregatorsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeConformancePackCompliancePages: bindOperationPages(
      describeConformancePackComplianceOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeConformancePackStatusPages: bindOperationPages(
      describeConformancePackStatusOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeConformancePacksPages: bindOperationPages(
      describeConformancePacksOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeOrganizationConfigRuleStatusesPages: bindOperationPages(
      describeOrganizationConfigRuleStatusesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeOrganizationConfigRulesPages: bindOperationPages(
      describeOrganizationConfigRulesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeOrganizationConformancePackStatusesPages: bindOperationPages(
      describeOrganizationConformancePackStatusesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeOrganizationConformancePacksPages: bindOperationPages(
      describeOrganizationConformancePacksOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describePendingAggregationRequestsPages: bindOperationPages(
      describePendingAggregationRequestsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeRemediationExceptionsPages: bindOperationPages(
      describeRemediationExceptionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeRemediationExecutionStatusPages: bindOperationPages(
      describeRemediationExecutionStatusOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeRetentionConfigurationsPages: bindOperationPages(
      describeRetentionConfigurationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getAggregateComplianceDetailsByConfigRulePages: bindOperationPages(
      getAggregateComplianceDetailsByConfigRuleOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getAggregateConfigRuleComplianceSummaryPages: bindOperationPages(
      getAggregateConfigRuleComplianceSummaryOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getAggregateConformancePackComplianceSummaryPages: bindOperationPages(
      getAggregateConformancePackComplianceSummaryOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getAggregateDiscoveredResourceCountsPages: bindOperationPages(
      getAggregateDiscoveredResourceCountsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getComplianceDetailsByConfigRulePages: bindOperationPages(
      getComplianceDetailsByConfigRuleOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getComplianceDetailsByResourcePages: bindOperationPages(
      getComplianceDetailsByResourceOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getConformancePackComplianceDetailsPages: bindOperationPages(
      getConformancePackComplianceDetailsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getConformancePackComplianceSummaryPages: bindOperationPages(
      getConformancePackComplianceSummaryOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getDiscoveredResourceCountsPages: bindOperationPages(
      getDiscoveredResourceCountsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getOrganizationConfigRuleDetailedStatusPages: bindOperationPages(
      getOrganizationConfigRuleDetailedStatusOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getOrganizationConformancePackDetailedStatusPages: bindOperationPages(
      getOrganizationConformancePackDetailedStatusOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getResourceConfigHistoryPages: bindOperationPages(
      getResourceConfigHistoryOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAggregateDiscoveredResourcesPages: bindOperationPages(
      listAggregateDiscoveredResourcesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listConfigurationRecordersPages: bindOperationPages(
      listConfigurationRecordersOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listConformancePackComplianceScoresPages: bindOperationPages(
      listConformancePackComplianceScoresOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listConnectorsPages: bindOperationPages(listConnectorsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listDiscoveredResourcesPages: bindOperationPages(
      listDiscoveredResourcesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listResourceEvaluationsPages: bindOperationPages(
      listResourceEvaluationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listStoredQueriesPages: bindOperationPages(
      listStoredQueriesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listTagsForResourcePages: bindOperationPages(
      listTagsForResourceOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    selectAggregateResourceConfigPages: bindOperationPages(
      selectAggregateResourceConfigOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    selectResourceConfigPages: bindOperationPages(
      selectResourceConfigOperationDefinition,
    ),
  };
});
