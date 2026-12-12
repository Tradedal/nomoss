import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonPayloadText } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import {
  asText as HttpApiSchema_asText,
  Empty as HttpApiSchema_Empty,
} from "effect/http-api/HttpApiSchema";
import {
  encodeKeys as FxSchema_encodeKeys,
  encodeTo as FxSchema_encodeTo,
} from "effect/Schema";
import {
  forbidden as FxSchemaGetter_forbidden,
  transform as FxSchemaGetter_transform,
} from "effect/SchemaGetter";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AcceptCertificateTransferRequest as Schemas_AcceptCertificateTransferRequest,
  AddThingToBillingGroupRequest as Schemas_AddThingToBillingGroupRequest,
  AddThingToThingGroupRequest as Schemas_AddThingToThingGroupRequest,
  AssociateSbomWithPackageVersionRequest as Schemas_AssociateSbomWithPackageVersionRequest,
  AssociateSbomWithPackageVersionResponseContent as Schemas_AssociateSbomWithPackageVersionResponseContent,
  AssociateTargetsWithJobRequest as Schemas_AssociateTargetsWithJobRequest,
  AssociateTargetsWithJobResponseContent as Schemas_AssociateTargetsWithJobResponseContent,
  AttachPolicyRequest as Schemas_AttachPolicyRequest,
  AttachPrincipalPolicyRequest as Schemas_AttachPrincipalPolicyRequest,
  AttachSecurityProfileRequest as Schemas_AttachSecurityProfileRequest,
  AttachThingPrincipalRequest as Schemas_AttachThingPrincipalRequest,
  CancelAuditMitigationActionsTaskRequest as Schemas_CancelAuditMitigationActionsTaskRequest,
  CancelAuditTaskRequest as Schemas_CancelAuditTaskRequest,
  CancelCertificateTransferRequest as Schemas_CancelCertificateTransferRequest,
  CancelDetectMitigationActionsTaskRequest as Schemas_CancelDetectMitigationActionsTaskRequest,
  CancelJobExecutionRequest as Schemas_CancelJobExecutionRequest,
  CancelJobRequest as Schemas_CancelJobRequest,
  CancelJobResponseContent as Schemas_CancelJobResponseContent,
  CertificateConflictException as Schemas_CertificateConflictException,
  CertificateStateException as Schemas_CertificateStateException,
  CertificateValidationException as Schemas_CertificateValidationException,
  ClearDefaultAuthorizerRequest as Schemas_ClearDefaultAuthorizerRequest,
  ConfirmTopicRuleDestinationRequest as Schemas_ConfirmTopicRuleDestinationRequest,
  ConflictException as Schemas_ConflictException,
  ConflictingResourceUpdateException as Schemas_ConflictingResourceUpdateException,
  CreateAuditSuppressionRequest as Schemas_CreateAuditSuppressionRequest,
  CreateAuthorizerRequest as Schemas_CreateAuthorizerRequest,
  CreateAuthorizerResponseContent as Schemas_CreateAuthorizerResponseContent,
  CreateBillingGroupRequest as Schemas_CreateBillingGroupRequest,
  CreateBillingGroupResponseContent as Schemas_CreateBillingGroupResponseContent,
  CreateCertificateFromCsrRequest as Schemas_CreateCertificateFromCsrRequest,
  CreateCertificateFromCsrResponseContent as Schemas_CreateCertificateFromCsrResponseContent,
  CreateCertificateProviderRequest as Schemas_CreateCertificateProviderRequest,
  CreateCertificateProviderResponseContent as Schemas_CreateCertificateProviderResponseContent,
  CreateCommandRequest as Schemas_CreateCommandRequest,
  CreateCommandResponseContent as Schemas_CreateCommandResponseContent,
  CreateCustomMetricRequest as Schemas_CreateCustomMetricRequest,
  CreateCustomMetricResponseContent as Schemas_CreateCustomMetricResponseContent,
  CreateDimensionRequest as Schemas_CreateDimensionRequest,
  CreateDimensionResponseContent as Schemas_CreateDimensionResponseContent,
  CreateDomainConfigurationRequest as Schemas_CreateDomainConfigurationRequest,
  CreateDomainConfigurationResponseContent as Schemas_CreateDomainConfigurationResponseContent,
  CreateDynamicThingGroupRequest as Schemas_CreateDynamicThingGroupRequest,
  CreateDynamicThingGroupResponseContent as Schemas_CreateDynamicThingGroupResponseContent,
  CreateFleetMetricRequest as Schemas_CreateFleetMetricRequest,
  CreateFleetMetricResponseContent as Schemas_CreateFleetMetricResponseContent,
  CreateJobRequest as Schemas_CreateJobRequest,
  CreateJobResponseContent as Schemas_CreateJobResponseContent,
  CreateJobTemplateRequest as Schemas_CreateJobTemplateRequest,
  CreateJobTemplateResponseContent as Schemas_CreateJobTemplateResponseContent,
  CreateKeysAndCertificateRequest as Schemas_CreateKeysAndCertificateRequest,
  CreateKeysAndCertificateResponseContent as Schemas_CreateKeysAndCertificateResponseContent,
  CreateMitigationActionRequest as Schemas_CreateMitigationActionRequest,
  CreateMitigationActionResponseContent as Schemas_CreateMitigationActionResponseContent,
  CreateOTAUpdateRequest as Schemas_CreateOTAUpdateRequest,
  CreateOTAUpdateResponseContent as Schemas_CreateOTAUpdateResponseContent,
  CreatePackageRequest as Schemas_CreatePackageRequest,
  CreatePackageResponseContent as Schemas_CreatePackageResponseContent,
  CreatePackageVersionRequest as Schemas_CreatePackageVersionRequest,
  CreatePackageVersionResponseContent as Schemas_CreatePackageVersionResponseContent,
  CreatePolicyRequest as Schemas_CreatePolicyRequest,
  CreatePolicyResponseContent as Schemas_CreatePolicyResponseContent,
  CreatePolicyVersionRequest as Schemas_CreatePolicyVersionRequest,
  CreatePolicyVersionResponseContent as Schemas_CreatePolicyVersionResponseContent,
  CreateProvisioningClaimRequest as Schemas_CreateProvisioningClaimRequest,
  CreateProvisioningClaimResponseContent as Schemas_CreateProvisioningClaimResponseContent,
  CreateProvisioningTemplateRequest as Schemas_CreateProvisioningTemplateRequest,
  CreateProvisioningTemplateResponseContent as Schemas_CreateProvisioningTemplateResponseContent,
  CreateProvisioningTemplateVersionRequest as Schemas_CreateProvisioningTemplateVersionRequest,
  CreateProvisioningTemplateVersionResponseContent as Schemas_CreateProvisioningTemplateVersionResponseContent,
  CreateRoleAliasRequest as Schemas_CreateRoleAliasRequest,
  CreateRoleAliasResponseContent as Schemas_CreateRoleAliasResponseContent,
  CreateScheduledAuditRequest as Schemas_CreateScheduledAuditRequest,
  CreateScheduledAuditResponseContent as Schemas_CreateScheduledAuditResponseContent,
  CreateSecurityProfileRequest as Schemas_CreateSecurityProfileRequest,
  CreateSecurityProfileResponseContent as Schemas_CreateSecurityProfileResponseContent,
  CreateStreamRequest as Schemas_CreateStreamRequest,
  CreateStreamResponseContent as Schemas_CreateStreamResponseContent,
  CreateThingGroupRequest as Schemas_CreateThingGroupRequest,
  CreateThingGroupResponseContent as Schemas_CreateThingGroupResponseContent,
  CreateThingRequest as Schemas_CreateThingRequest,
  CreateThingResponseContent as Schemas_CreateThingResponseContent,
  CreateThingTypeRequest as Schemas_CreateThingTypeRequest,
  CreateThingTypeResponseContent as Schemas_CreateThingTypeResponseContent,
  CreateTopicRuleDestinationRequest as Schemas_CreateTopicRuleDestinationRequest,
  CreateTopicRuleDestinationResponseContent as Schemas_CreateTopicRuleDestinationResponseContent,
  CreateTopicRuleRequest as Schemas_CreateTopicRuleRequest,
  DeleteAccountAuditConfigurationRequest as Schemas_DeleteAccountAuditConfigurationRequest,
  DeleteAuditSuppressionRequest as Schemas_DeleteAuditSuppressionRequest,
  DeleteAuthorizerRequest as Schemas_DeleteAuthorizerRequest,
  DeleteBillingGroupRequest as Schemas_DeleteBillingGroupRequest,
  DeleteCACertificateRequest as Schemas_DeleteCACertificateRequest,
  DeleteCertificateProviderRequest as Schemas_DeleteCertificateProviderRequest,
  DeleteCertificateRequest as Schemas_DeleteCertificateRequest,
  DeleteCommandExecutionRequest as Schemas_DeleteCommandExecutionRequest,
  DeleteCommandRequest as Schemas_DeleteCommandRequest,
  DeleteCommandResponse as Schemas_DeleteCommandResponse,
  DeleteConflictException as Schemas_DeleteConflictException,
  DeleteCustomMetricRequest as Schemas_DeleteCustomMetricRequest,
  DeleteDimensionRequest as Schemas_DeleteDimensionRequest,
  DeleteDomainConfigurationRequest as Schemas_DeleteDomainConfigurationRequest,
  DeleteDynamicThingGroupRequest as Schemas_DeleteDynamicThingGroupRequest,
  DeleteFleetMetricRequest as Schemas_DeleteFleetMetricRequest,
  DeleteJobExecutionRequest as Schemas_DeleteJobExecutionRequest,
  DeleteJobRequest as Schemas_DeleteJobRequest,
  DeleteJobTemplateRequest as Schemas_DeleteJobTemplateRequest,
  DeleteMitigationActionRequest as Schemas_DeleteMitigationActionRequest,
  DeleteOTAUpdateRequest as Schemas_DeleteOTAUpdateRequest,
  DeletePackageRequest as Schemas_DeletePackageRequest,
  DeletePackageVersionRequest as Schemas_DeletePackageVersionRequest,
  DeletePolicyRequest as Schemas_DeletePolicyRequest,
  DeletePolicyVersionRequest as Schemas_DeletePolicyVersionRequest,
  DeleteProvisioningTemplateRequest as Schemas_DeleteProvisioningTemplateRequest,
  DeleteProvisioningTemplateVersionRequest as Schemas_DeleteProvisioningTemplateVersionRequest,
  DeleteRegistrationCodeRequest as Schemas_DeleteRegistrationCodeRequest,
  DeleteRoleAliasRequest as Schemas_DeleteRoleAliasRequest,
  DeleteScheduledAuditRequest as Schemas_DeleteScheduledAuditRequest,
  DeleteSecurityProfileRequest as Schemas_DeleteSecurityProfileRequest,
  DeleteStreamRequest as Schemas_DeleteStreamRequest,
  DeleteThingGroupRequest as Schemas_DeleteThingGroupRequest,
  DeleteThingRequest as Schemas_DeleteThingRequest,
  DeleteThingTypeRequest as Schemas_DeleteThingTypeRequest,
  DeleteTopicRuleDestinationRequest as Schemas_DeleteTopicRuleDestinationRequest,
  DeleteTopicRuleRequest as Schemas_DeleteTopicRuleRequest,
  DeleteV2LoggingLevelRequest as Schemas_DeleteV2LoggingLevelRequest,
  DeprecateThingTypeRequest as Schemas_DeprecateThingTypeRequest,
  DescribeAccountAuditConfigurationRequest as Schemas_DescribeAccountAuditConfigurationRequest,
  DescribeAccountAuditConfigurationResponseContent as Schemas_DescribeAccountAuditConfigurationResponseContent,
  DescribeAuditFindingRequest as Schemas_DescribeAuditFindingRequest,
  DescribeAuditFindingResponseContent as Schemas_DescribeAuditFindingResponseContent,
  DescribeAuditMitigationActionsTaskRequest as Schemas_DescribeAuditMitigationActionsTaskRequest,
  DescribeAuditMitigationActionsTaskResponseContent as Schemas_DescribeAuditMitigationActionsTaskResponseContent,
  DescribeAuditSuppressionRequest as Schemas_DescribeAuditSuppressionRequest,
  DescribeAuditSuppressionResponseContent as Schemas_DescribeAuditSuppressionResponseContent,
  DescribeAuditTaskRequest as Schemas_DescribeAuditTaskRequest,
  DescribeAuditTaskResponseContent as Schemas_DescribeAuditTaskResponseContent,
  DescribeAuthorizerRequest as Schemas_DescribeAuthorizerRequest,
  DescribeAuthorizerResponseContent as Schemas_DescribeAuthorizerResponseContent,
  DescribeBillingGroupRequest as Schemas_DescribeBillingGroupRequest,
  DescribeBillingGroupResponseContent as Schemas_DescribeBillingGroupResponseContent,
  DescribeCACertificateRequest as Schemas_DescribeCACertificateRequest,
  DescribeCACertificateResponseContent as Schemas_DescribeCACertificateResponseContent,
  DescribeCertificateProviderRequest as Schemas_DescribeCertificateProviderRequest,
  DescribeCertificateProviderResponseContent as Schemas_DescribeCertificateProviderResponseContent,
  DescribeCertificateRequest as Schemas_DescribeCertificateRequest,
  DescribeCertificateResponseContent as Schemas_DescribeCertificateResponseContent,
  DescribeCustomMetricRequest as Schemas_DescribeCustomMetricRequest,
  DescribeCustomMetricResponseContent as Schemas_DescribeCustomMetricResponseContent,
  DescribeDefaultAuthorizerRequest as Schemas_DescribeDefaultAuthorizerRequest,
  DescribeDefaultAuthorizerResponseContent as Schemas_DescribeDefaultAuthorizerResponseContent,
  DescribeDetectMitigationActionsTaskRequest as Schemas_DescribeDetectMitigationActionsTaskRequest,
  DescribeDetectMitigationActionsTaskResponseContent as Schemas_DescribeDetectMitigationActionsTaskResponseContent,
  DescribeDimensionRequest as Schemas_DescribeDimensionRequest,
  DescribeDimensionResponseContent as Schemas_DescribeDimensionResponseContent,
  DescribeDomainConfigurationRequest as Schemas_DescribeDomainConfigurationRequest,
  DescribeDomainConfigurationResponseContent as Schemas_DescribeDomainConfigurationResponseContent,
  DescribeEncryptionConfigurationRequest as Schemas_DescribeEncryptionConfigurationRequest,
  DescribeEncryptionConfigurationResponseContent as Schemas_DescribeEncryptionConfigurationResponseContent,
  DescribeEndpointRequest as Schemas_DescribeEndpointRequest,
  DescribeEndpointResponseContent as Schemas_DescribeEndpointResponseContent,
  DescribeEventConfigurationsRequest as Schemas_DescribeEventConfigurationsRequest,
  DescribeEventConfigurationsResponseContent as Schemas_DescribeEventConfigurationsResponseContent,
  DescribeFleetMetricRequest as Schemas_DescribeFleetMetricRequest,
  DescribeFleetMetricResponseContent as Schemas_DescribeFleetMetricResponseContent,
  DescribeIndexRequest as Schemas_DescribeIndexRequest,
  DescribeIndexResponseContent as Schemas_DescribeIndexResponseContent,
  DescribeJobExecutionRequest as Schemas_DescribeJobExecutionRequest,
  DescribeJobExecutionResponseContent as Schemas_DescribeJobExecutionResponseContent,
  DescribeJobRequest as Schemas_DescribeJobRequest,
  DescribeJobResponseContent as Schemas_DescribeJobResponseContent,
  DescribeJobTemplateRequest as Schemas_DescribeJobTemplateRequest,
  DescribeJobTemplateResponseContent as Schemas_DescribeJobTemplateResponseContent,
  DescribeManagedJobTemplateRequest as Schemas_DescribeManagedJobTemplateRequest,
  DescribeManagedJobTemplateResponseContent as Schemas_DescribeManagedJobTemplateResponseContent,
  DescribeMitigationActionRequest as Schemas_DescribeMitigationActionRequest,
  DescribeMitigationActionResponseContent as Schemas_DescribeMitigationActionResponseContent,
  DescribeProvisioningTemplateRequest as Schemas_DescribeProvisioningTemplateRequest,
  DescribeProvisioningTemplateResponseContent as Schemas_DescribeProvisioningTemplateResponseContent,
  DescribeProvisioningTemplateVersionRequest as Schemas_DescribeProvisioningTemplateVersionRequest,
  DescribeProvisioningTemplateVersionResponseContent as Schemas_DescribeProvisioningTemplateVersionResponseContent,
  DescribeRoleAliasRequest as Schemas_DescribeRoleAliasRequest,
  DescribeRoleAliasResponseContent as Schemas_DescribeRoleAliasResponseContent,
  DescribeScheduledAuditRequest as Schemas_DescribeScheduledAuditRequest,
  DescribeScheduledAuditResponseContent as Schemas_DescribeScheduledAuditResponseContent,
  DescribeSecurityProfileRequest as Schemas_DescribeSecurityProfileRequest,
  DescribeSecurityProfileResponseContent as Schemas_DescribeSecurityProfileResponseContent,
  DescribeStreamRequest as Schemas_DescribeStreamRequest,
  DescribeStreamResponseContent as Schemas_DescribeStreamResponseContent,
  DescribeThingGroupRequest as Schemas_DescribeThingGroupRequest,
  DescribeThingGroupResponseContent as Schemas_DescribeThingGroupResponseContent,
  DescribeThingRegistrationTaskRequest as Schemas_DescribeThingRegistrationTaskRequest,
  DescribeThingRegistrationTaskResponseContent as Schemas_DescribeThingRegistrationTaskResponseContent,
  DescribeThingRequest as Schemas_DescribeThingRequest,
  DescribeThingResponseContent as Schemas_DescribeThingResponseContent,
  DescribeThingTypeRequest as Schemas_DescribeThingTypeRequest,
  DescribeThingTypeResponseContent as Schemas_DescribeThingTypeResponseContent,
  DetachPolicyRequest as Schemas_DetachPolicyRequest,
  DetachPrincipalPolicyRequest as Schemas_DetachPrincipalPolicyRequest,
  DetachSecurityProfileRequest as Schemas_DetachSecurityProfileRequest,
  DetachThingPrincipalRequest as Schemas_DetachThingPrincipalRequest,
  DisableTopicRuleRequest as Schemas_DisableTopicRuleRequest,
  DisassociateSbomFromPackageVersionRequest as Schemas_DisassociateSbomFromPackageVersionRequest,
  EnableTopicRuleRequest as Schemas_EnableTopicRuleRequest,
  GetBehaviorModelTrainingSummariesRequest as Schemas_GetBehaviorModelTrainingSummariesRequest,
  GetBehaviorModelTrainingSummariesResponseContent as Schemas_GetBehaviorModelTrainingSummariesResponseContent,
  GetBucketsAggregationRequest as Schemas_GetBucketsAggregationRequest,
  GetBucketsAggregationResponseContent as Schemas_GetBucketsAggregationResponseContent,
  GetCardinalityRequest as Schemas_GetCardinalityRequest,
  GetCardinalityResponseContent as Schemas_GetCardinalityResponseContent,
  GetCommandExecutionRequest as Schemas_GetCommandExecutionRequest,
  GetCommandExecutionResponseContent as Schemas_GetCommandExecutionResponseContent,
  GetCommandRequest as Schemas_GetCommandRequest,
  GetCommandResponseContent as Schemas_GetCommandResponseContent,
  GetEffectivePoliciesRequest as Schemas_GetEffectivePoliciesRequest,
  GetEffectivePoliciesResponseContent as Schemas_GetEffectivePoliciesResponseContent,
  GetIndexingConfigurationRequest as Schemas_GetIndexingConfigurationRequest,
  GetIndexingConfigurationResponseContent as Schemas_GetIndexingConfigurationResponseContent,
  GetJobDocumentRequest as Schemas_GetJobDocumentRequest,
  GetJobDocumentResponseContent as Schemas_GetJobDocumentResponseContent,
  GetLoggingOptionsRequest as Schemas_GetLoggingOptionsRequest,
  GetLoggingOptionsResponseContent as Schemas_GetLoggingOptionsResponseContent,
  GetOTAUpdateRequest as Schemas_GetOTAUpdateRequest,
  GetOTAUpdateResponseContent as Schemas_GetOTAUpdateResponseContent,
  GetPackageConfigurationRequest as Schemas_GetPackageConfigurationRequest,
  GetPackageConfigurationResponseContent as Schemas_GetPackageConfigurationResponseContent,
  GetPackageRequest as Schemas_GetPackageRequest,
  GetPackageResponseContent as Schemas_GetPackageResponseContent,
  GetPackageVersionRequest as Schemas_GetPackageVersionRequest,
  GetPackageVersionResponseContent as Schemas_GetPackageVersionResponseContent,
  GetPercentilesRequest as Schemas_GetPercentilesRequest,
  GetPercentilesResponseContent as Schemas_GetPercentilesResponseContent,
  GetPolicyRequest as Schemas_GetPolicyRequest,
  GetPolicyResponseContent as Schemas_GetPolicyResponseContent,
  GetPolicyVersionRequest as Schemas_GetPolicyVersionRequest,
  GetPolicyVersionResponseContent as Schemas_GetPolicyVersionResponseContent,
  GetRegistrationCodeRequest as Schemas_GetRegistrationCodeRequest,
  GetRegistrationCodeResponseContent as Schemas_GetRegistrationCodeResponseContent,
  GetStatisticsRequest as Schemas_GetStatisticsRequest,
  GetStatisticsResponseContent as Schemas_GetStatisticsResponseContent,
  GetThingConnectivityDataRequest as Schemas_GetThingConnectivityDataRequest,
  GetThingConnectivityDataResponseContent as Schemas_GetThingConnectivityDataResponseContent,
  GetTopicRuleDestinationRequest as Schemas_GetTopicRuleDestinationRequest,
  GetTopicRuleDestinationResponseContent as Schemas_GetTopicRuleDestinationResponseContent,
  GetTopicRuleRequest as Schemas_GetTopicRuleRequest,
  GetTopicRuleResponseContent as Schemas_GetTopicRuleResponseContent,
  GetV2LoggingOptionsRequest as Schemas_GetV2LoggingOptionsRequest,
  GetV2LoggingOptionsResponseContent as Schemas_GetV2LoggingOptionsResponseContent,
  IndexNotReadyException as Schemas_IndexNotReadyException,
  InternalException as Schemas_InternalException,
  InternalFailureException as Schemas_InternalFailureException,
  InternalServerException as Schemas_InternalServerException,
  InvalidAggregationException as Schemas_InvalidAggregationException,
  InvalidQueryException as Schemas_InvalidQueryException,
  InvalidRequestException as Schemas_InvalidRequestException,
  InvalidResponseException as Schemas_InvalidResponseException,
  InvalidStateTransitionException as Schemas_InvalidStateTransitionException,
  LimitExceededException as Schemas_LimitExceededException,
  ListActiveViolationsRequest as Schemas_ListActiveViolationsRequest,
  ListActiveViolationsResponseContent as Schemas_ListActiveViolationsResponseContent,
  ListAttachedPoliciesRequest as Schemas_ListAttachedPoliciesRequest,
  ListAttachedPoliciesResponseContent as Schemas_ListAttachedPoliciesResponseContent,
  ListAuditFindingsRequest as Schemas_ListAuditFindingsRequest,
  ListAuditFindingsResponseContent as Schemas_ListAuditFindingsResponseContent,
  ListAuditMitigationActionsExecutionsRequest as Schemas_ListAuditMitigationActionsExecutionsRequest,
  ListAuditMitigationActionsExecutionsResponseContent as Schemas_ListAuditMitigationActionsExecutionsResponseContent,
  ListAuditMitigationActionsTasksRequest as Schemas_ListAuditMitigationActionsTasksRequest,
  ListAuditMitigationActionsTasksResponseContent as Schemas_ListAuditMitigationActionsTasksResponseContent,
  ListAuditSuppressionsRequest as Schemas_ListAuditSuppressionsRequest,
  ListAuditSuppressionsResponseContent as Schemas_ListAuditSuppressionsResponseContent,
  ListAuditTasksRequest as Schemas_ListAuditTasksRequest,
  ListAuditTasksResponseContent as Schemas_ListAuditTasksResponseContent,
  ListAuthorizersRequest as Schemas_ListAuthorizersRequest,
  ListAuthorizersResponseContent as Schemas_ListAuthorizersResponseContent,
  ListBillingGroupsRequest as Schemas_ListBillingGroupsRequest,
  ListBillingGroupsResponseContent as Schemas_ListBillingGroupsResponseContent,
  ListCACertificatesRequest as Schemas_ListCACertificatesRequest,
  ListCACertificatesResponseContent as Schemas_ListCACertificatesResponseContent,
  ListCertificateProvidersRequest as Schemas_ListCertificateProvidersRequest,
  ListCertificateProvidersResponseContent as Schemas_ListCertificateProvidersResponseContent,
  ListCertificatesByCARequest as Schemas_ListCertificatesByCARequest,
  ListCertificatesByCAResponseContent as Schemas_ListCertificatesByCAResponseContent,
  ListCertificatesRequest as Schemas_ListCertificatesRequest,
  ListCertificatesResponseContent as Schemas_ListCertificatesResponseContent,
  ListCommandExecutionsRequest as Schemas_ListCommandExecutionsRequest,
  ListCommandExecutionsResponseContent as Schemas_ListCommandExecutionsResponseContent,
  ListCommandsRequest as Schemas_ListCommandsRequest,
  ListCommandsResponseContent as Schemas_ListCommandsResponseContent,
  ListCustomMetricsRequest as Schemas_ListCustomMetricsRequest,
  ListCustomMetricsResponseContent as Schemas_ListCustomMetricsResponseContent,
  ListDetectMitigationActionsExecutionsRequest as Schemas_ListDetectMitigationActionsExecutionsRequest,
  ListDetectMitigationActionsExecutionsResponseContent as Schemas_ListDetectMitigationActionsExecutionsResponseContent,
  ListDetectMitigationActionsTasksRequest as Schemas_ListDetectMitigationActionsTasksRequest,
  ListDetectMitigationActionsTasksResponseContent as Schemas_ListDetectMitigationActionsTasksResponseContent,
  ListDimensionsRequest as Schemas_ListDimensionsRequest,
  ListDimensionsResponseContent as Schemas_ListDimensionsResponseContent,
  ListDomainConfigurationsRequest as Schemas_ListDomainConfigurationsRequest,
  ListDomainConfigurationsResponseContent as Schemas_ListDomainConfigurationsResponseContent,
  ListFleetMetricsRequest as Schemas_ListFleetMetricsRequest,
  ListFleetMetricsResponseContent as Schemas_ListFleetMetricsResponseContent,
  ListIndicesRequest as Schemas_ListIndicesRequest,
  ListIndicesResponseContent as Schemas_ListIndicesResponseContent,
  ListJobExecutionsForJobRequest as Schemas_ListJobExecutionsForJobRequest,
  ListJobExecutionsForJobResponseContent as Schemas_ListJobExecutionsForJobResponseContent,
  ListJobExecutionsForThingRequest as Schemas_ListJobExecutionsForThingRequest,
  ListJobExecutionsForThingResponseContent as Schemas_ListJobExecutionsForThingResponseContent,
  ListJobsRequest as Schemas_ListJobsRequest,
  ListJobsResponseContent as Schemas_ListJobsResponseContent,
  ListJobTemplatesRequest as Schemas_ListJobTemplatesRequest,
  ListJobTemplatesResponseContent as Schemas_ListJobTemplatesResponseContent,
  ListManagedJobTemplatesRequest as Schemas_ListManagedJobTemplatesRequest,
  ListManagedJobTemplatesResponseContent as Schemas_ListManagedJobTemplatesResponseContent,
  ListMetricValuesRequest as Schemas_ListMetricValuesRequest,
  ListMetricValuesResponseContent as Schemas_ListMetricValuesResponseContent,
  ListMitigationActionsRequest as Schemas_ListMitigationActionsRequest,
  ListMitigationActionsResponseContent as Schemas_ListMitigationActionsResponseContent,
  ListOTAUpdatesRequest as Schemas_ListOTAUpdatesRequest,
  ListOTAUpdatesResponseContent as Schemas_ListOTAUpdatesResponseContent,
  ListOutgoingCertificatesRequest as Schemas_ListOutgoingCertificatesRequest,
  ListOutgoingCertificatesResponseContent as Schemas_ListOutgoingCertificatesResponseContent,
  ListPackagesRequest as Schemas_ListPackagesRequest,
  ListPackagesResponseContent as Schemas_ListPackagesResponseContent,
  ListPackageVersionsRequest as Schemas_ListPackageVersionsRequest,
  ListPackageVersionsResponseContent as Schemas_ListPackageVersionsResponseContent,
  ListPoliciesRequest as Schemas_ListPoliciesRequest,
  ListPoliciesResponseContent as Schemas_ListPoliciesResponseContent,
  ListPolicyPrincipalsRequest as Schemas_ListPolicyPrincipalsRequest,
  ListPolicyPrincipalsResponseContent as Schemas_ListPolicyPrincipalsResponseContent,
  ListPolicyVersionsRequest as Schemas_ListPolicyVersionsRequest,
  ListPolicyVersionsResponseContent as Schemas_ListPolicyVersionsResponseContent,
  ListPrincipalPoliciesRequest as Schemas_ListPrincipalPoliciesRequest,
  ListPrincipalPoliciesResponseContent as Schemas_ListPrincipalPoliciesResponseContent,
  ListPrincipalThingsRequest as Schemas_ListPrincipalThingsRequest,
  ListPrincipalThingsResponseContent as Schemas_ListPrincipalThingsResponseContent,
  ListPrincipalThingsV2Request as Schemas_ListPrincipalThingsV2Request,
  ListPrincipalThingsV2ResponseContent as Schemas_ListPrincipalThingsV2ResponseContent,
  ListProvisioningTemplatesRequest as Schemas_ListProvisioningTemplatesRequest,
  ListProvisioningTemplatesResponseContent as Schemas_ListProvisioningTemplatesResponseContent,
  ListProvisioningTemplateVersionsRequest as Schemas_ListProvisioningTemplateVersionsRequest,
  ListProvisioningTemplateVersionsResponseContent as Schemas_ListProvisioningTemplateVersionsResponseContent,
  ListRelatedResourcesForAuditFindingRequest as Schemas_ListRelatedResourcesForAuditFindingRequest,
  ListRelatedResourcesForAuditFindingResponseContent as Schemas_ListRelatedResourcesForAuditFindingResponseContent,
  ListRoleAliasesRequest as Schemas_ListRoleAliasesRequest,
  ListRoleAliasesResponseContent as Schemas_ListRoleAliasesResponseContent,
  ListSbomValidationResultsRequest as Schemas_ListSbomValidationResultsRequest,
  ListSbomValidationResultsResponseContent as Schemas_ListSbomValidationResultsResponseContent,
  ListScheduledAuditsRequest as Schemas_ListScheduledAuditsRequest,
  ListScheduledAuditsResponseContent as Schemas_ListScheduledAuditsResponseContent,
  ListSecurityProfilesForTargetRequest as Schemas_ListSecurityProfilesForTargetRequest,
  ListSecurityProfilesForTargetResponseContent as Schemas_ListSecurityProfilesForTargetResponseContent,
  ListSecurityProfilesRequest as Schemas_ListSecurityProfilesRequest,
  ListSecurityProfilesResponseContent as Schemas_ListSecurityProfilesResponseContent,
  ListStreamsRequest as Schemas_ListStreamsRequest,
  ListStreamsResponseContent as Schemas_ListStreamsResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ListTargetsForPolicyRequest as Schemas_ListTargetsForPolicyRequest,
  ListTargetsForPolicyResponseContent as Schemas_ListTargetsForPolicyResponseContent,
  ListTargetsForSecurityProfileRequest as Schemas_ListTargetsForSecurityProfileRequest,
  ListTargetsForSecurityProfileResponseContent as Schemas_ListTargetsForSecurityProfileResponseContent,
  ListThingGroupsForThingRequest as Schemas_ListThingGroupsForThingRequest,
  ListThingGroupsForThingResponseContent as Schemas_ListThingGroupsForThingResponseContent,
  ListThingGroupsRequest as Schemas_ListThingGroupsRequest,
  ListThingGroupsResponseContent as Schemas_ListThingGroupsResponseContent,
  ListThingPrincipalsRequest as Schemas_ListThingPrincipalsRequest,
  ListThingPrincipalsResponseContent as Schemas_ListThingPrincipalsResponseContent,
  ListThingPrincipalsV2Request as Schemas_ListThingPrincipalsV2Request,
  ListThingPrincipalsV2ResponseContent as Schemas_ListThingPrincipalsV2ResponseContent,
  ListThingRegistrationTaskReportsRequest as Schemas_ListThingRegistrationTaskReportsRequest,
  ListThingRegistrationTaskReportsResponseContent as Schemas_ListThingRegistrationTaskReportsResponseContent,
  ListThingRegistrationTasksRequest as Schemas_ListThingRegistrationTasksRequest,
  ListThingRegistrationTasksResponseContent as Schemas_ListThingRegistrationTasksResponseContent,
  ListThingsInBillingGroupRequest as Schemas_ListThingsInBillingGroupRequest,
  ListThingsInBillingGroupResponseContent as Schemas_ListThingsInBillingGroupResponseContent,
  ListThingsInThingGroupRequest as Schemas_ListThingsInThingGroupRequest,
  ListThingsInThingGroupResponseContent as Schemas_ListThingsInThingGroupResponseContent,
  ListThingsRequest as Schemas_ListThingsRequest,
  ListThingsResponseContent as Schemas_ListThingsResponseContent,
  ListThingTypesRequest as Schemas_ListThingTypesRequest,
  ListThingTypesResponseContent as Schemas_ListThingTypesResponseContent,
  ListTopicRuleDestinationsRequest as Schemas_ListTopicRuleDestinationsRequest,
  ListTopicRuleDestinationsResponseContent as Schemas_ListTopicRuleDestinationsResponseContent,
  ListTopicRulesRequest as Schemas_ListTopicRulesRequest,
  ListTopicRulesResponseContent as Schemas_ListTopicRulesResponseContent,
  ListV2LoggingLevelsRequest as Schemas_ListV2LoggingLevelsRequest,
  ListV2LoggingLevelsResponseContent as Schemas_ListV2LoggingLevelsResponseContent,
  ListViolationEventsRequest as Schemas_ListViolationEventsRequest,
  ListViolationEventsResponseContent as Schemas_ListViolationEventsResponseContent,
  MalformedPolicyException as Schemas_MalformedPolicyException,
  NotConfiguredException as Schemas_NotConfiguredException,
  PutVerificationStateOnViolationRequest as Schemas_PutVerificationStateOnViolationRequest,
  RegisterCACertificateRequest as Schemas_RegisterCACertificateRequest,
  RegisterCACertificateResponseContent as Schemas_RegisterCACertificateResponseContent,
  RegisterCertificateRequest as Schemas_RegisterCertificateRequest,
  RegisterCertificateResponseContent as Schemas_RegisterCertificateResponseContent,
  RegisterCertificateWithoutCARequest as Schemas_RegisterCertificateWithoutCARequest,
  RegisterCertificateWithoutCAResponseContent as Schemas_RegisterCertificateWithoutCAResponseContent,
  RegisterThingRequest as Schemas_RegisterThingRequest,
  RegisterThingResponseContent as Schemas_RegisterThingResponseContent,
  RegistrationCodeValidationException as Schemas_RegistrationCodeValidationException,
  RejectCertificateTransferRequest as Schemas_RejectCertificateTransferRequest,
  RemoveThingFromBillingGroupRequest as Schemas_RemoveThingFromBillingGroupRequest,
  RemoveThingFromThingGroupRequest as Schemas_RemoveThingFromThingGroupRequest,
  ReplaceTopicRuleRequest as Schemas_ReplaceTopicRuleRequest,
  ResourceAlreadyExistsException as Schemas_ResourceAlreadyExistsException,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ResourceRegistrationFailureException as Schemas_ResourceRegistrationFailureException,
  SearchIndexRequest as Schemas_SearchIndexRequest,
  SearchIndexResponseContent as Schemas_SearchIndexResponseContent,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  ServiceUnavailableException as Schemas_ServiceUnavailableException,
  SetDefaultAuthorizerRequest as Schemas_SetDefaultAuthorizerRequest,
  SetDefaultAuthorizerResponseContent as Schemas_SetDefaultAuthorizerResponseContent,
  SetDefaultPolicyVersionRequest as Schemas_SetDefaultPolicyVersionRequest,
  SetLoggingOptionsRequest as Schemas_SetLoggingOptionsRequest,
  SetV2LoggingLevelRequest as Schemas_SetV2LoggingLevelRequest,
  SetV2LoggingOptionsRequest as Schemas_SetV2LoggingOptionsRequest,
  SqlParseException as Schemas_SqlParseException,
  StartAuditMitigationActionsTaskRequest as Schemas_StartAuditMitigationActionsTaskRequest,
  StartAuditMitigationActionsTaskResponseContent as Schemas_StartAuditMitigationActionsTaskResponseContent,
  StartDetectMitigationActionsTaskRequest as Schemas_StartDetectMitigationActionsTaskRequest,
  StartDetectMitigationActionsTaskResponseContent as Schemas_StartDetectMitigationActionsTaskResponseContent,
  StartOnDemandAuditTaskRequest as Schemas_StartOnDemandAuditTaskRequest,
  StartOnDemandAuditTaskResponseContent as Schemas_StartOnDemandAuditTaskResponseContent,
  StartThingRegistrationTaskRequest as Schemas_StartThingRegistrationTaskRequest,
  StartThingRegistrationTaskResponseContent as Schemas_StartThingRegistrationTaskResponseContent,
  StopThingRegistrationTaskRequest as Schemas_StopThingRegistrationTaskRequest,
  TagResourceRequest as Schemas_TagResourceRequest,
  TaskAlreadyExistsException as Schemas_TaskAlreadyExistsException,
  TestAuthorizationRequest as Schemas_TestAuthorizationRequest,
  TestAuthorizationResponseContent as Schemas_TestAuthorizationResponseContent,
  TestInvokeAuthorizerRequest as Schemas_TestInvokeAuthorizerRequest,
  TestInvokeAuthorizerResponseContent as Schemas_TestInvokeAuthorizerResponseContent,
  ThrottlingException as Schemas_ThrottlingException,
  TransferAlreadyCompletedException as Schemas_TransferAlreadyCompletedException,
  TransferCertificateRequest as Schemas_TransferCertificateRequest,
  TransferCertificateResponseContent as Schemas_TransferCertificateResponseContent,
  TransferConflictException as Schemas_TransferConflictException,
  UnauthorizedException as Schemas_UnauthorizedException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateAccountAuditConfigurationRequest as Schemas_UpdateAccountAuditConfigurationRequest,
  UpdateAuditSuppressionRequest as Schemas_UpdateAuditSuppressionRequest,
  UpdateAuthorizerRequest as Schemas_UpdateAuthorizerRequest,
  UpdateAuthorizerResponseContent as Schemas_UpdateAuthorizerResponseContent,
  UpdateBillingGroupRequest as Schemas_UpdateBillingGroupRequest,
  UpdateBillingGroupResponseContent as Schemas_UpdateBillingGroupResponseContent,
  UpdateCACertificateRequest as Schemas_UpdateCACertificateRequest,
  UpdateCertificateProviderRequest as Schemas_UpdateCertificateProviderRequest,
  UpdateCertificateProviderResponseContent as Schemas_UpdateCertificateProviderResponseContent,
  UpdateCertificateRequest as Schemas_UpdateCertificateRequest,
  UpdateCommandRequest as Schemas_UpdateCommandRequest,
  UpdateCommandResponseContent as Schemas_UpdateCommandResponseContent,
  UpdateCustomMetricRequest as Schemas_UpdateCustomMetricRequest,
  UpdateCustomMetricResponseContent as Schemas_UpdateCustomMetricResponseContent,
  UpdateDimensionRequest as Schemas_UpdateDimensionRequest,
  UpdateDimensionResponseContent as Schemas_UpdateDimensionResponseContent,
  UpdateDomainConfigurationRequest as Schemas_UpdateDomainConfigurationRequest,
  UpdateDomainConfigurationResponseContent as Schemas_UpdateDomainConfigurationResponseContent,
  UpdateDynamicThingGroupRequest as Schemas_UpdateDynamicThingGroupRequest,
  UpdateDynamicThingGroupResponseContent as Schemas_UpdateDynamicThingGroupResponseContent,
  UpdateEncryptionConfigurationRequest as Schemas_UpdateEncryptionConfigurationRequest,
  UpdateEventConfigurationsRequest as Schemas_UpdateEventConfigurationsRequest,
  UpdateFleetMetricRequest as Schemas_UpdateFleetMetricRequest,
  UpdateIndexingConfigurationRequest as Schemas_UpdateIndexingConfigurationRequest,
  UpdateJobRequest as Schemas_UpdateJobRequest,
  UpdateMitigationActionRequest as Schemas_UpdateMitigationActionRequest,
  UpdateMitigationActionResponseContent as Schemas_UpdateMitigationActionResponseContent,
  UpdatePackageConfigurationRequest as Schemas_UpdatePackageConfigurationRequest,
  UpdatePackageRequest as Schemas_UpdatePackageRequest,
  UpdatePackageVersionRequest as Schemas_UpdatePackageVersionRequest,
  UpdateProvisioningTemplateRequest as Schemas_UpdateProvisioningTemplateRequest,
  UpdateRoleAliasRequest as Schemas_UpdateRoleAliasRequest,
  UpdateRoleAliasResponseContent as Schemas_UpdateRoleAliasResponseContent,
  UpdateScheduledAuditRequest as Schemas_UpdateScheduledAuditRequest,
  UpdateScheduledAuditResponseContent as Schemas_UpdateScheduledAuditResponseContent,
  UpdateSecurityProfileRequest as Schemas_UpdateSecurityProfileRequest,
  UpdateSecurityProfileResponseContent as Schemas_UpdateSecurityProfileResponseContent,
  UpdateStreamRequest as Schemas_UpdateStreamRequest,
  UpdateStreamResponseContent as Schemas_UpdateStreamResponseContent,
  UpdateThingGroupRequest as Schemas_UpdateThingGroupRequest,
  UpdateThingGroupResponseContent as Schemas_UpdateThingGroupResponseContent,
  UpdateThingGroupsForThingRequest as Schemas_UpdateThingGroupsForThingRequest,
  UpdateThingRequest as Schemas_UpdateThingRequest,
  UpdateThingTypeRequest as Schemas_UpdateThingTypeRequest,
  UpdateTopicRuleDestinationRequest as Schemas_UpdateTopicRuleDestinationRequest,
  ValidateSecurityProfileBehaviorsRequest as Schemas_ValidateSecurityProfileBehaviorsRequest,
  ValidateSecurityProfileBehaviorsResponseContent as Schemas_ValidateSecurityProfileBehaviorsResponseContent,
  ValidationException as Schemas_ValidationException,
  VersionConflictException as Schemas_VersionConflictException,
  VersionsLimitExceededException as Schemas_VersionsLimitExceededException,
} from "./schemas.js";

export const ioTService: AwsServiceDefinition = {
  service: "com.amazonaws.iot#AWSIotService",
  version: "2015-05-28",
  protocol: "restJson1",
  signingName: "iot",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://iot.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://iot.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://iot.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://iot.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://iot.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://iot.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://iot-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://iot-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://iot-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://iot-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://iot-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://iot-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://iot.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://iot.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://iot.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://iot.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://iot.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://iot.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://iot-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://iot-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://iot-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://iot-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://iot-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://iot-fips.{region}.api.amazonwebservices.eu",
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

const ioTErrorInternalFailureException = {
  name: "InternalFailureException",
  retryable: null,
  schema: Schemas_InternalFailureException,
};

const ioTErrorInvalidRequestException = {
  name: "InvalidRequestException",
  retryable: null,
  schema: Schemas_InvalidRequestException,
};

const ioTErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const ioTErrorServiceUnavailableException = {
  name: "ServiceUnavailableException",
  retryable: null,
  schema: Schemas_ServiceUnavailableException,
};

const ioTErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const ioTErrorTransferAlreadyCompletedException = {
  name: "TransferAlreadyCompletedException",
  retryable: null,
  schema: Schemas_TransferAlreadyCompletedException,
};

const ioTErrorUnauthorizedException = {
  name: "UnauthorizedException",
  retryable: null,
  schema: Schemas_UnauthorizedException,
};

const ioTErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const ioTErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const ioTErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const ioTErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const ioTErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: Schemas_LimitExceededException,
};

const ioTErrorVersionConflictException = {
  name: "VersionConflictException",
  retryable: null,
  schema: Schemas_VersionConflictException,
};

const ioTErrorInvalidStateTransitionException = {
  name: "InvalidStateTransitionException",
  retryable: null,
  schema: Schemas_InvalidStateTransitionException,
};

const ioTErrorConflictingResourceUpdateException = {
  name: "ConflictingResourceUpdateException",
  retryable: null,
  schema: Schemas_ConflictingResourceUpdateException,
};

const ioTErrorInternalException = {
  name: "InternalException",
  retryable: null,
  schema: Schemas_InternalException,
};

const ioTErrorResourceAlreadyExistsException = {
  name: "ResourceAlreadyExistsException",
  retryable: null,
  schema: Schemas_ResourceAlreadyExistsException,
};

const ioTErrorCertificateValidationException = {
  name: "CertificateValidationException",
  retryable: null,
  schema: Schemas_CertificateValidationException,
};

const ioTErrorInvalidQueryException = {
  name: "InvalidQueryException",
  retryable: null,
  schema: Schemas_InvalidQueryException,
};

const ioTErrorIndexNotReadyException = {
  name: "IndexNotReadyException",
  retryable: null,
  schema: Schemas_IndexNotReadyException,
};

const ioTErrorInvalidAggregationException = {
  name: "InvalidAggregationException",
  retryable: null,
  schema: Schemas_InvalidAggregationException,
};

const ioTErrorMalformedPolicyException = {
  name: "MalformedPolicyException",
  retryable: null,
  schema: Schemas_MalformedPolicyException,
};

const ioTErrorVersionsLimitExceededException = {
  name: "VersionsLimitExceededException",
  retryable: null,
  schema: Schemas_VersionsLimitExceededException,
};

const ioTErrorSqlParseException = {
  name: "SqlParseException",
  retryable: null,
  schema: Schemas_SqlParseException,
};

const ioTErrorDeleteConflictException = {
  name: "DeleteConflictException",
  retryable: null,
  schema: Schemas_DeleteConflictException,
};

const ioTErrorCertificateStateException = {
  name: "CertificateStateException",
  retryable: null,
  schema: Schemas_CertificateStateException,
};

const ioTErrorNotConfiguredException = {
  name: "NotConfiguredException",
  retryable: null,
  schema: Schemas_NotConfiguredException,
};

const ioTErrorRegistrationCodeValidationException = {
  name: "RegistrationCodeValidationException",
  retryable: null,
  schema: Schemas_RegistrationCodeValidationException,
};

const ioTErrorCertificateConflictException = {
  name: "CertificateConflictException",
  retryable: null,
  schema: Schemas_CertificateConflictException,
};

const ioTErrorResourceRegistrationFailureException = {
  name: "ResourceRegistrationFailureException",
  retryable: null,
  schema: Schemas_ResourceRegistrationFailureException,
};

const ioTErrorTaskAlreadyExistsException = {
  name: "TaskAlreadyExistsException",
  retryable: null,
  schema: Schemas_TaskAlreadyExistsException,
};

const ioTErrorInvalidResponseException = {
  name: "InvalidResponseException",
  retryable: null,
  schema: Schemas_InvalidResponseException,
};

const ioTErrorTransferConflictException = {
  name: "TransferConflictException",
  retryable: null,
  schema: Schemas_TransferConflictException,
};

const acceptCertificateTransferOperation = () =>
  ({
    name: "AcceptCertificateTransfer",
    method: "PATCH",
    path: "/accept-certificate-transfer/:certificateId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_AcceptCertificateTransferRequest.mapFields(
        FxStruct_pick(["certificateId"]),
      ),
      query: Schemas_AcceptCertificateTransferRequest.mapFields(
        FxStruct_pick(["setAsActive"]),
      ),
    },
    input: Schemas_AcceptCertificateTransferRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorTransferAlreadyCompletedException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const addThingToBillingGroupOperation = () =>
  ({
    name: "AddThingToBillingGroup",
    method: "PUT",
    path: "/billing-groups/addThingToBillingGroup",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_AddThingToBillingGroupRequest.mapFields(
        FxStruct_pick([
          "billingGroupArn",
          "thingArn",
          "billingGroupName",
          "thingName",
        ]),
      ),
    },
    input: Schemas_AddThingToBillingGroupRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const addThingToThingGroupOperation = () =>
  ({
    name: "AddThingToThingGroup",
    method: "PUT",
    path: "/thing-groups/addThingToThingGroup",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_AddThingToThingGroupRequest.mapFields(
        FxStruct_pick([
          "thingArn",
          "overrideDynamicGroups",
          "thingName",
          "thingGroupArn",
          "thingGroupName",
        ]),
      ),
    },
    input: Schemas_AddThingToThingGroupRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const associateSbomWithPackageVersionOperation = () =>
  ({
    name: "AssociateSbomWithPackageVersion",
    method: "PUT",
    path: "/packages/:packageName/versions/:versionName/sbom",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_AssociateSbomWithPackageVersionRequest.mapFields(
        FxStruct_pick(["packageName", "versionName"]),
      ),
      query: Schemas_AssociateSbomWithPackageVersionRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ),
      payload: Schemas_AssociateSbomWithPackageVersionRequest.mapFields(
        FxStruct_pick(["sbom"]),
      ),
    },
    input: Schemas_AssociateSbomWithPackageVersionRequest,
    output: Schemas_AssociateSbomWithPackageVersionResponseContent,
    errors: [
      ioTErrorConflictException,
      ioTErrorInternalServerException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceQuotaExceededException,
      ioTErrorThrottlingException,
      ioTErrorValidationException,
    ],
  }) as const;

const associateTargetsWithJobOperation = () =>
  ({
    name: "AssociateTargetsWithJob",
    method: "POST",
    path: "/jobs/:jobId/targets",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_AssociateTargetsWithJobRequest.mapFields(
        FxStruct_pick(["jobId"]),
      ),
      query: Schemas_AssociateTargetsWithJobRequest.mapFields(
        FxStruct_pick(["namespaceId"]),
      ),
      payload: Schemas_AssociateTargetsWithJobRequest.mapFields(
        FxStruct_pick(["comment", "targets"]),
      ),
    },
    input: Schemas_AssociateTargetsWithJobRequest,
    output: Schemas_AssociateTargetsWithJobResponseContent,
    errors: [
      ioTErrorInvalidRequestException,
      ioTErrorLimitExceededException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const attachPolicyOperation = () =>
  ({
    name: "AttachPolicy",
    method: "PUT",
    path: "/target-policies/:policyName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_AttachPolicyRequest.mapFields(
        FxStruct_pick(["policyName"]),
      ),
      payload: Schemas_AttachPolicyRequest.mapFields(FxStruct_pick(["target"])),
    },
    input: Schemas_AttachPolicyRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorLimitExceededException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const attachPrincipalPolicyOperation = () =>
  ({
    name: "AttachPrincipalPolicy",
    method: "PUT",
    path: "/principal-policies/:policyName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_AttachPrincipalPolicyRequest.mapFields(
        FxStruct_pick(["policyName"]),
      ),
      headers: Schemas_AttachPrincipalPolicyRequest.mapFields(
        FxStruct_pick(["principal"]),
      ).pipe(
        FxSchema_encodeKeys({
          principal: "x-amzn-iot-principal",
        }),
      ),
    },
    input: Schemas_AttachPrincipalPolicyRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorLimitExceededException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const attachSecurityProfileOperation = () =>
  ({
    name: "AttachSecurityProfile",
    method: "PUT",
    path: "/security-profiles/:securityProfileName/targets",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_AttachSecurityProfileRequest.mapFields(
        FxStruct_pick(["securityProfileName"]),
      ),
      query: Schemas_AttachSecurityProfileRequest.mapFields(
        FxStruct_pick(["securityProfileTargetArn"]),
      ),
    },
    input: Schemas_AttachSecurityProfileRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorLimitExceededException,
      ioTErrorResourceNotFoundException,
      ioTErrorThrottlingException,
      ioTErrorVersionConflictException,
    ],
  }) as const;

const attachThingPrincipalOperation = () =>
  ({
    name: "AttachThingPrincipal",
    method: "PUT",
    path: "/things/:thingName/principals",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_AttachThingPrincipalRequest.mapFields(
        FxStruct_pick(["thingName"]),
      ),
      query: Schemas_AttachThingPrincipalRequest.mapFields(
        FxStruct_pick(["thingPrincipalType"]),
      ),
      headers: Schemas_AttachThingPrincipalRequest.mapFields(
        FxStruct_pick(["principal"]),
      ).pipe(
        FxSchema_encodeKeys({
          principal: "x-amzn-principal",
        }),
      ),
    },
    input: Schemas_AttachThingPrincipalRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const cancelAuditMitigationActionsTaskOperation = () =>
  ({
    name: "CancelAuditMitigationActionsTask",
    method: "PUT",
    path: "/audit/mitigationactions/tasks/:taskId/cancel",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CancelAuditMitigationActionsTaskRequest.mapFields(
        FxStruct_pick(["taskId"]),
      ),
    },
    input: Schemas_CancelAuditMitigationActionsTaskRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const cancelAuditTaskOperation = () =>
  ({
    name: "CancelAuditTask",
    method: "PUT",
    path: "/audit/tasks/:taskId/cancel",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CancelAuditTaskRequest.mapFields(
        FxStruct_pick(["taskId"]),
      ),
    },
    input: Schemas_CancelAuditTaskRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const cancelCertificateTransferOperation = () =>
  ({
    name: "CancelCertificateTransfer",
    method: "PATCH",
    path: "/cancel-certificate-transfer/:certificateId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CancelCertificateTransferRequest.mapFields(
        FxStruct_pick(["certificateId"]),
      ),
    },
    input: Schemas_CancelCertificateTransferRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorTransferAlreadyCompletedException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const cancelDetectMitigationActionsTaskOperation = () =>
  ({
    name: "CancelDetectMitigationActionsTask",
    method: "PUT",
    path: "/detect/mitigationactions/tasks/:taskId/cancel",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CancelDetectMitigationActionsTaskRequest.mapFields(
        FxStruct_pick(["taskId"]),
      ),
    },
    input: Schemas_CancelDetectMitigationActionsTaskRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const cancelJobOperation = () =>
  ({
    name: "CancelJob",
    method: "PUT",
    path: "/jobs/:jobId/cancel",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CancelJobRequest.mapFields(FxStruct_pick(["jobId"])),
      query: Schemas_CancelJobRequest.mapFields(FxStruct_pick(["force"])),
      payload: Schemas_CancelJobRequest.mapFields(
        FxStruct_pick(["comment", "reasonCode"]),
      ),
    },
    input: Schemas_CancelJobRequest,
    output: Schemas_CancelJobResponseContent,
    errors: [
      ioTErrorInvalidRequestException,
      ioTErrorLimitExceededException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const cancelJobExecutionOperation = () =>
  ({
    name: "CancelJobExecution",
    method: "PUT",
    path: "/things/:thingName/jobs/:jobId/cancel",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CancelJobExecutionRequest.mapFields(
        FxStruct_pick(["jobId", "thingName"]),
      ),
      query: Schemas_CancelJobExecutionRequest.mapFields(
        FxStruct_pick(["force"]),
      ),
      payload: Schemas_CancelJobExecutionRequest.mapFields(
        FxStruct_pick(["statusDetails", "expectedVersion"]),
      ),
    },
    input: Schemas_CancelJobExecutionRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorInvalidRequestException,
      ioTErrorInvalidStateTransitionException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorVersionConflictException,
    ],
  }) as const;

const clearDefaultAuthorizerOperation = () =>
  ({
    name: "ClearDefaultAuthorizer",
    method: "DELETE",
    path: "/default-authorizer",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_ClearDefaultAuthorizerRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const confirmTopicRuleDestinationOperation = () =>
  ({
    name: "ConfirmTopicRuleDestination",
    method: "GET",
    path: "/confirmdestination/{confirmationToken+}",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ConfirmTopicRuleDestinationRequest.mapFields(
        FxStruct_pick(["confirmationToken"]),
      ),
    },
    input: Schemas_ConfirmTopicRuleDestinationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorConflictingResourceUpdateException,
      ioTErrorInternalException,
      ioTErrorInvalidRequestException,
      ioTErrorServiceUnavailableException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const createAuditSuppressionOperation = () =>
  ({
    name: "CreateAuditSuppression",
    method: "POST",
    path: "/audit/suppressions/create",
    idempotencyTokens: ["clientRequestToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateAuditSuppressionRequest.mapFields(
        FxStruct_pick([
          "resourceIdentifier",
          "clientRequestToken",
          "suppressIndefinitely",
          "description",
          "checkName",
          "expirationDate",
        ]),
      ),
    },
    input: Schemas_CreateAuditSuppressionRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorLimitExceededException,
      ioTErrorResourceAlreadyExistsException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const createAuthorizerOperation = () =>
  ({
    name: "CreateAuthorizer",
    method: "POST",
    path: "/authorizer/:authorizerName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateAuthorizerRequest.mapFields(
        FxStruct_pick(["authorizerName"]),
      ),
      payload: Schemas_CreateAuthorizerRequest.mapFields(
        FxStruct_pick([
          "tokenSigningPublicKeys",
          "tokenKeyName",
          "signingDisabled",
          "authorizerFunctionArn",
          "enableCachingForHttp",
          "status",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateAuthorizerRequest,
    output: Schemas_CreateAuthorizerResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorLimitExceededException,
      ioTErrorResourceAlreadyExistsException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const createBillingGroupOperation = () =>
  ({
    name: "CreateBillingGroup",
    method: "POST",
    path: "/billing-groups/:billingGroupName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateBillingGroupRequest.mapFields(
        FxStruct_pick(["billingGroupName"]),
      ),
      payload: Schemas_CreateBillingGroupRequest.mapFields(
        FxStruct_pick(["billingGroupProperties", "tags"]),
      ),
    },
    input: Schemas_CreateBillingGroupRequest,
    output: Schemas_CreateBillingGroupResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceAlreadyExistsException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const createCertificateFromCsrOperation = () =>
  ({
    name: "CreateCertificateFromCsr",
    method: "POST",
    path: "/certificates",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_CreateCertificateFromCsrRequest.mapFields(
        FxStruct_pick(["setAsActive"]),
      ),
      payload: Schemas_CreateCertificateFromCsrRequest.mapFields(
        FxStruct_pick(["certificateSigningRequest"]),
      ),
    },
    input: Schemas_CreateCertificateFromCsrRequest,
    output: Schemas_CreateCertificateFromCsrResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const createCertificateProviderOperation = () =>
  ({
    name: "CreateCertificateProvider",
    method: "POST",
    path: "/certificate-providers/:certificateProviderName",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateCertificateProviderRequest.mapFields(
        FxStruct_pick(["certificateProviderName"]),
      ),
      payload: Schemas_CreateCertificateProviderRequest.mapFields(
        FxStruct_pick([
          "clientToken",
          "lambdaFunctionArn",
          "accountDefaultForOperations",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateCertificateProviderRequest,
    output: Schemas_CreateCertificateProviderResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorLimitExceededException,
      ioTErrorResourceAlreadyExistsException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const createCommandOperation = () =>
  ({
    name: "CreateCommand",
    method: "PUT",
    path: "/commands/:commandId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateCommandRequest.mapFields(
        FxStruct_pick(["commandId"]),
      ),
      payload: Schemas_CreateCommandRequest.mapFields(
        FxStruct_pick([
          "payload",
          "displayName",
          "roleArn",
          "preprocessor",
          "namespace",
          "description",
          "mandatoryParameters",
          "payloadTemplate",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateCommandRequest,
    output: Schemas_CreateCommandResponseContent,
    errors: [
      ioTErrorConflictException,
      ioTErrorInternalServerException,
      ioTErrorServiceQuotaExceededException,
      ioTErrorThrottlingException,
      ioTErrorValidationException,
    ],
  }) as const;

const createCustomMetricOperation = () =>
  ({
    name: "CreateCustomMetric",
    method: "POST",
    path: "/custom-metric/:metricName",
    idempotencyTokens: ["clientRequestToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateCustomMetricRequest.mapFields(
        FxStruct_pick(["metricName"]),
      ),
      payload: Schemas_CreateCustomMetricRequest.mapFields(
        FxStruct_pick([
          "metricType",
          "clientRequestToken",
          "displayName",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateCustomMetricRequest,
    output: Schemas_CreateCustomMetricResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorLimitExceededException,
      ioTErrorResourceAlreadyExistsException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const createDimensionOperation = () =>
  ({
    name: "CreateDimension",
    method: "POST",
    path: "/dimensions/:name",
    idempotencyTokens: ["clientRequestToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateDimensionRequest.mapFields(FxStruct_pick(["name"])),
      payload: Schemas_CreateDimensionRequest.mapFields(
        FxStruct_pick(["stringValues", "clientRequestToken", "type", "tags"]),
      ),
    },
    input: Schemas_CreateDimensionRequest,
    output: Schemas_CreateDimensionResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorLimitExceededException,
      ioTErrorResourceAlreadyExistsException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const createDomainConfigurationOperation = () =>
  ({
    name: "CreateDomainConfiguration",
    method: "POST",
    path: "/domainConfigurations/:domainConfigurationName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateDomainConfigurationRequest.mapFields(
        FxStruct_pick(["domainConfigurationName"]),
      ),
      payload: Schemas_CreateDomainConfigurationRequest.mapFields(
        FxStruct_pick([
          "serviceType",
          "clientCertificateConfig",
          "serverCertificateArns",
          "serverCertificateConfig",
          "domainName",
          "validationCertificateArn",
          "authorizerConfig",
          "authenticationType",
          "applicationProtocol",
          "tags",
          "tlsConfig",
        ]),
      ),
    },
    input: Schemas_CreateDomainConfigurationRequest,
    output: Schemas_CreateDomainConfigurationResponseContent,
    errors: [
      ioTErrorCertificateValidationException,
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorLimitExceededException,
      ioTErrorResourceAlreadyExistsException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const createDynamicThingGroupOperation = () =>
  ({
    name: "CreateDynamicThingGroup",
    method: "POST",
    path: "/dynamic-thing-groups/:thingGroupName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateDynamicThingGroupRequest.mapFields(
        FxStruct_pick(["thingGroupName"]),
      ),
      payload: Schemas_CreateDynamicThingGroupRequest.mapFields(
        FxStruct_pick([
          "indexName",
          "thingGroupProperties",
          "queryString",
          "queryVersion",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateDynamicThingGroupRequest,
    output: Schemas_CreateDynamicThingGroupResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidQueryException,
      ioTErrorInvalidRequestException,
      ioTErrorLimitExceededException,
      ioTErrorResourceAlreadyExistsException,
      ioTErrorResourceNotFoundException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const createFleetMetricOperation = () =>
  ({
    name: "CreateFleetMetric",
    method: "PUT",
    path: "/fleet-metric/:metricName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateFleetMetricRequest.mapFields(
        FxStruct_pick(["metricName"]),
      ),
      payload: Schemas_CreateFleetMetricRequest.mapFields(
        FxStruct_pick([
          "aggregationType",
          "period",
          "unit",
          "indexName",
          "description",
          "aggregationField",
          "queryString",
          "queryVersion",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateFleetMetricRequest,
    output: Schemas_CreateFleetMetricResponseContent,
    errors: [
      ioTErrorIndexNotReadyException,
      ioTErrorInternalFailureException,
      ioTErrorInvalidAggregationException,
      ioTErrorInvalidQueryException,
      ioTErrorInvalidRequestException,
      ioTErrorLimitExceededException,
      ioTErrorResourceAlreadyExistsException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const createJobOperation = () =>
  ({
    name: "CreateJob",
    method: "PUT",
    path: "/jobs/:jobId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateJobRequest.mapFields(FxStruct_pick(["jobId"])),
      payload: Schemas_CreateJobRequest.mapFields(
        FxStruct_pick([
          "timeoutConfig",
          "document",
          "jobExecutionsRolloutConfig",
          "description",
          "jobTemplateArn",
          "targets",
          "documentSource",
          "targetSelection",
          "tags",
          "documentParameters",
          "namespaceId",
          "destinationPackageVersions",
          "presignedUrlConfig",
          "jobExecutionsRetryConfig",
          "abortConfig",
          "schedulingConfig",
        ]),
      ),
    },
    input: Schemas_CreateJobRequest,
    output: Schemas_CreateJobResponseContent,
    errors: [
      ioTErrorInvalidRequestException,
      ioTErrorLimitExceededException,
      ioTErrorResourceAlreadyExistsException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const createJobTemplateOperation = () =>
  ({
    name: "CreateJobTemplate",
    method: "PUT",
    path: "/job-templates/:jobTemplateId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateJobTemplateRequest.mapFields(
        FxStruct_pick(["jobTemplateId"]),
      ),
      payload: Schemas_CreateJobTemplateRequest.mapFields(
        FxStruct_pick([
          "timeoutConfig",
          "document",
          "jobExecutionsRolloutConfig",
          "description",
          "jobArn",
          "documentSource",
          "tags",
          "destinationPackageVersions",
          "maintenanceWindows",
          "presignedUrlConfig",
          "jobExecutionsRetryConfig",
          "abortConfig",
        ]),
      ),
    },
    input: Schemas_CreateJobTemplateRequest,
    output: Schemas_CreateJobTemplateResponseContent,
    errors: [
      ioTErrorConflictException,
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorLimitExceededException,
      ioTErrorResourceNotFoundException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const createKeysAndCertificateOperation = () =>
  ({
    name: "CreateKeysAndCertificate",
    method: "POST",
    path: "/keys-and-certificate",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_CreateKeysAndCertificateRequest.mapFields(
        FxStruct_pick(["setAsActive"]),
      ),
    },
    input: Schemas_CreateKeysAndCertificateRequest,
    output: Schemas_CreateKeysAndCertificateResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const createMitigationActionOperation = () =>
  ({
    name: "CreateMitigationAction",
    method: "POST",
    path: "/mitigationactions/actions/:actionName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateMitigationActionRequest.mapFields(
        FxStruct_pick(["actionName"]),
      ),
      payload: Schemas_CreateMitigationActionRequest.mapFields(
        FxStruct_pick(["actionParams", "roleArn", "tags"]),
      ),
    },
    input: Schemas_CreateMitigationActionRequest,
    output: Schemas_CreateMitigationActionResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorLimitExceededException,
      ioTErrorResourceAlreadyExistsException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const createOTAUpdateOperation = () =>
  ({
    name: "CreateOTAUpdate",
    method: "POST",
    path: "/otaUpdates/:otaUpdateId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateOTAUpdateRequest.mapFields(
        FxStruct_pick(["otaUpdateId"]),
      ),
      payload: Schemas_CreateOTAUpdateRequest.mapFields(
        FxStruct_pick([
          "awsJobTimeoutConfig",
          "description",
          "targets",
          "targetSelection",
          "tags",
          "awsJobPresignedUrlConfig",
          "awsJobAbortConfig",
          "roleArn",
          "files",
          "additionalParameters",
          "awsJobExecutionsRolloutConfig",
          "protocols",
        ]),
      ),
    },
    input: Schemas_CreateOTAUpdateRequest,
    output: Schemas_CreateOTAUpdateResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorLimitExceededException,
      ioTErrorResourceAlreadyExistsException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const createPackageOperation = () =>
  ({
    name: "CreatePackage",
    method: "PUT",
    path: "/packages/:packageName",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreatePackageRequest.mapFields(
        FxStruct_pick(["packageName"]),
      ),
      query: Schemas_CreatePackageRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ),
      payload: Schemas_CreatePackageRequest.mapFields(
        FxStruct_pick(["description", "tags"]),
      ),
    },
    input: Schemas_CreatePackageRequest,
    output: Schemas_CreatePackageResponseContent,
    errors: [
      ioTErrorConflictException,
      ioTErrorInternalServerException,
      ioTErrorServiceQuotaExceededException,
      ioTErrorThrottlingException,
      ioTErrorValidationException,
    ],
  }) as const;

const createPackageVersionOperation = () =>
  ({
    name: "CreatePackageVersion",
    method: "PUT",
    path: "/packages/:packageName/versions/:versionName",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreatePackageVersionRequest.mapFields(
        FxStruct_pick(["packageName", "versionName"]),
      ),
      query: Schemas_CreatePackageVersionRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ),
      payload: Schemas_CreatePackageVersionRequest.mapFields(
        FxStruct_pick([
          "artifact",
          "recipe",
          "description",
          "attributes",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreatePackageVersionRequest,
    output: Schemas_CreatePackageVersionResponseContent,
    errors: [
      ioTErrorConflictException,
      ioTErrorInternalServerException,
      ioTErrorServiceQuotaExceededException,
      ioTErrorThrottlingException,
      ioTErrorValidationException,
    ],
  }) as const;

const createPolicyOperation = () =>
  ({
    name: "CreatePolicy",
    method: "POST",
    path: "/policies/:policyName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreatePolicyRequest.mapFields(
        FxStruct_pick(["policyName"]),
      ),
      payload: Schemas_CreatePolicyRequest.mapFields(
        FxStruct_pick(["policyDocument", "tags"]),
      ),
    },
    input: Schemas_CreatePolicyRequest,
    output: Schemas_CreatePolicyResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorMalformedPolicyException,
      ioTErrorResourceAlreadyExistsException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const createPolicyVersionOperation = () =>
  ({
    name: "CreatePolicyVersion",
    method: "POST",
    path: "/policies/:policyName/version",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreatePolicyVersionRequest.mapFields(
        FxStruct_pick(["policyName"]),
      ),
      query: Schemas_CreatePolicyVersionRequest.mapFields(
        FxStruct_pick(["setAsDefault"]),
      ),
      payload: Schemas_CreatePolicyVersionRequest.mapFields(
        FxStruct_pick(["policyDocument"]),
      ),
    },
    input: Schemas_CreatePolicyVersionRequest,
    output: Schemas_CreatePolicyVersionResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorMalformedPolicyException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
      ioTErrorVersionsLimitExceededException,
    ],
  }) as const;

const createProvisioningClaimOperation = () =>
  ({
    name: "CreateProvisioningClaim",
    method: "POST",
    path: "/provisioning-templates/:templateName/provisioning-claim",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateProvisioningClaimRequest.mapFields(
        FxStruct_pick(["templateName"]),
      ),
    },
    input: Schemas_CreateProvisioningClaimRequest,
    output: Schemas_CreateProvisioningClaimResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const createProvisioningTemplateOperation = () =>
  ({
    name: "CreateProvisioningTemplate",
    method: "POST",
    path: "/provisioning-templates",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateProvisioningTemplateRequest.mapFields(
        FxStruct_pick([
          "provisioningRoleArn",
          "preProvisioningHook",
          "templateName",
          "templateBody",
          "description",
          "type",
          "enabled",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateProvisioningTemplateRequest,
    output: Schemas_CreateProvisioningTemplateResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorLimitExceededException,
      ioTErrorResourceAlreadyExistsException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const createProvisioningTemplateVersionOperation = () =>
  ({
    name: "CreateProvisioningTemplateVersion",
    method: "POST",
    path: "/provisioning-templates/:templateName/versions",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateProvisioningTemplateVersionRequest.mapFields(
        FxStruct_pick(["templateName"]),
      ),
      query: Schemas_CreateProvisioningTemplateVersionRequest.mapFields(
        FxStruct_pick(["setAsDefault"]),
      ),
      payload: Schemas_CreateProvisioningTemplateVersionRequest.mapFields(
        FxStruct_pick(["templateBody"]),
      ),
    },
    input: Schemas_CreateProvisioningTemplateVersionRequest,
    output: Schemas_CreateProvisioningTemplateVersionResponseContent,
    errors: [
      ioTErrorConflictingResourceUpdateException,
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
      ioTErrorVersionsLimitExceededException,
    ],
  }) as const;

const createRoleAliasOperation = () =>
  ({
    name: "CreateRoleAlias",
    method: "POST",
    path: "/role-aliases/:roleAlias",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateRoleAliasRequest.mapFields(
        FxStruct_pick(["roleAlias"]),
      ),
      payload: Schemas_CreateRoleAliasRequest.mapFields(
        FxStruct_pick(["roleArn", "credentialDurationSeconds", "tags"]),
      ),
    },
    input: Schemas_CreateRoleAliasRequest,
    output: Schemas_CreateRoleAliasResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorLimitExceededException,
      ioTErrorResourceAlreadyExistsException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const createScheduledAuditOperation = () =>
  ({
    name: "CreateScheduledAudit",
    method: "POST",
    path: "/audit/scheduledaudits/:scheduledAuditName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateScheduledAuditRequest.mapFields(
        FxStruct_pick(["scheduledAuditName"]),
      ),
      payload: Schemas_CreateScheduledAuditRequest.mapFields(
        FxStruct_pick([
          "targetCheckNames",
          "dayOfWeek",
          "dayOfMonth",
          "frequency",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateScheduledAuditRequest,
    output: Schemas_CreateScheduledAuditResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorLimitExceededException,
      ioTErrorResourceAlreadyExistsException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const createSecurityProfileOperation = () =>
  ({
    name: "CreateSecurityProfile",
    method: "POST",
    path: "/security-profiles/:securityProfileName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateSecurityProfileRequest.mapFields(
        FxStruct_pick(["securityProfileName"]),
      ),
      payload: Schemas_CreateSecurityProfileRequest.mapFields(
        FxStruct_pick([
          "additionalMetricsToRetain",
          "securityProfileDescription",
          "behaviors",
          "additionalMetricsToRetainV2",
          "alertTargets",
          "tags",
          "metricsExportConfig",
        ]),
      ),
    },
    input: Schemas_CreateSecurityProfileRequest,
    output: Schemas_CreateSecurityProfileResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceAlreadyExistsException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const createStreamOperation = () =>
  ({
    name: "CreateStream",
    method: "POST",
    path: "/streams/:streamId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateStreamRequest.mapFields(
        FxStruct_pick(["streamId"]),
      ),
      payload: Schemas_CreateStreamRequest.mapFields(
        FxStruct_pick(["roleArn", "description", "files", "tags"]),
      ),
    },
    input: Schemas_CreateStreamRequest,
    output: Schemas_CreateStreamResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorLimitExceededException,
      ioTErrorResourceAlreadyExistsException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const createThingOperation = () =>
  ({
    name: "CreateThing",
    method: "POST",
    path: "/things/:thingName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateThingRequest.mapFields(
        FxStruct_pick(["thingName"]),
      ),
      payload: Schemas_CreateThingRequest.mapFields(
        FxStruct_pick([
          "attributePayload",
          "thingTypeName",
          "billingGroupName",
        ]),
      ),
    },
    input: Schemas_CreateThingRequest,
    output: Schemas_CreateThingResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceAlreadyExistsException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const createThingGroupOperation = () =>
  ({
    name: "CreateThingGroup",
    method: "POST",
    path: "/thing-groups/:thingGroupName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateThingGroupRequest.mapFields(
        FxStruct_pick(["thingGroupName"]),
      ),
      payload: Schemas_CreateThingGroupRequest.mapFields(
        FxStruct_pick(["thingGroupProperties", "parentGroupName", "tags"]),
      ),
    },
    input: Schemas_CreateThingGroupRequest,
    output: Schemas_CreateThingGroupResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceAlreadyExistsException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const createThingTypeOperation = () =>
  ({
    name: "CreateThingType",
    method: "POST",
    path: "/thing-types/:thingTypeName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateThingTypeRequest.mapFields(
        FxStruct_pick(["thingTypeName"]),
      ),
      payload: Schemas_CreateThingTypeRequest.mapFields(
        FxStruct_pick(["thingTypeProperties", "tags"]),
      ),
    },
    input: Schemas_CreateThingTypeRequest,
    output: Schemas_CreateThingTypeResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceAlreadyExistsException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const createTopicRuleOperation = () =>
  ({
    name: "CreateTopicRule",
    method: "POST",
    path: "/rules/:ruleName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateTopicRuleRequest.mapFields(
        FxStruct_pick(["ruleName"]),
      ),
      headers: Schemas_CreateTopicRuleRequest.mapFields(
        FxStruct_pick(["tags"]),
      ).pipe(
        FxSchema_encodeKeys({
          tags: "x-amz-tagging",
        }),
      ),
      payload: Schemas_CreateTopicRuleRequest.pipe(
        FxSchema_encodeTo(
          awsJsonPayloadText(
            Schemas_CreateTopicRuleRequest.fields.topicRulePayload,
          ),
          {
            encode: FxSchemaGetter_transform((value) => value.topicRulePayload),
            decode: FxSchemaGetter_forbidden(() => "Request encoder only"),
          },
        ),
        HttpApiSchema_asText({
          contentType: "application/json",
        }),
      ),
    },
    input: Schemas_CreateTopicRuleRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorConflictingResourceUpdateException,
      ioTErrorInternalException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceAlreadyExistsException,
      ioTErrorServiceUnavailableException,
      ioTErrorSqlParseException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const createTopicRuleDestinationOperation = () =>
  ({
    name: "CreateTopicRuleDestination",
    method: "POST",
    path: "/destinations",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateTopicRuleDestinationRequest.mapFields(
        FxStruct_pick(["destinationConfiguration"]),
      ),
    },
    input: Schemas_CreateTopicRuleDestinationRequest,
    output: Schemas_CreateTopicRuleDestinationResponseContent,
    errors: [
      ioTErrorConflictingResourceUpdateException,
      ioTErrorInternalException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceAlreadyExistsException,
      ioTErrorServiceUnavailableException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const deleteAccountAuditConfigurationOperation = () =>
  ({
    name: "DeleteAccountAuditConfiguration",
    method: "DELETE",
    path: "/audit/configuration",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_DeleteAccountAuditConfigurationRequest.mapFields(
        FxStruct_pick(["deleteScheduledAudits"]),
      ),
    },
    input: Schemas_DeleteAccountAuditConfigurationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const deleteAuditSuppressionOperation = () =>
  ({
    name: "DeleteAuditSuppression",
    method: "POST",
    path: "/audit/suppressions/delete",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DeleteAuditSuppressionRequest.mapFields(
        FxStruct_pick(["resourceIdentifier", "checkName"]),
      ),
    },
    input: Schemas_DeleteAuditSuppressionRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const deleteAuthorizerOperation = () =>
  ({
    name: "DeleteAuthorizer",
    method: "DELETE",
    path: "/authorizer/:authorizerName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteAuthorizerRequest.mapFields(
        FxStruct_pick(["authorizerName"]),
      ),
    },
    input: Schemas_DeleteAuthorizerRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorDeleteConflictException,
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const deleteBillingGroupOperation = () =>
  ({
    name: "DeleteBillingGroup",
    method: "DELETE",
    path: "/billing-groups/:billingGroupName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteBillingGroupRequest.mapFields(
        FxStruct_pick(["billingGroupName"]),
      ),
      query: Schemas_DeleteBillingGroupRequest.mapFields(
        FxStruct_pick(["expectedVersion"]),
      ),
    },
    input: Schemas_DeleteBillingGroupRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorThrottlingException,
      ioTErrorVersionConflictException,
    ],
  }) as const;

const deleteCACertificateOperation = () =>
  ({
    name: "DeleteCACertificate",
    method: "DELETE",
    path: "/cacertificate/:certificateId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteCACertificateRequest.mapFields(
        FxStruct_pick(["certificateId"]),
      ),
    },
    input: Schemas_DeleteCACertificateRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorCertificateStateException,
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const deleteCertificateOperation = () =>
  ({
    name: "DeleteCertificate",
    method: "DELETE",
    path: "/certificates/:certificateId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteCertificateRequest.mapFields(
        FxStruct_pick(["certificateId"]),
      ),
      query: Schemas_DeleteCertificateRequest.mapFields(
        FxStruct_pick(["forceDelete"]),
      ),
    },
    input: Schemas_DeleteCertificateRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorCertificateStateException,
      ioTErrorDeleteConflictException,
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const deleteCertificateProviderOperation = () =>
  ({
    name: "DeleteCertificateProvider",
    method: "DELETE",
    path: "/certificate-providers/:certificateProviderName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteCertificateProviderRequest.mapFields(
        FxStruct_pick(["certificateProviderName"]),
      ),
    },
    input: Schemas_DeleteCertificateProviderRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorDeleteConflictException,
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const deleteCommandOperation = () =>
  ({
    name: "DeleteCommand",
    method: "DELETE",
    path: "/commands/:commandId",
    rest: {
      status: 200,
      responseCode: "statusCode",
      responseCodeOnly: true,
    },
    requestFields: {
      params: Schemas_DeleteCommandRequest.mapFields(
        FxStruct_pick(["commandId"]),
      ),
    },
    input: Schemas_DeleteCommandRequest,
    output: Schemas_DeleteCommandResponse,
    errors: [
      ioTErrorConflictException,
      ioTErrorInternalServerException,
      ioTErrorThrottlingException,
      ioTErrorValidationException,
    ],
  }) as const;

const deleteCommandExecutionOperation = () =>
  ({
    name: "DeleteCommandExecution",
    method: "DELETE",
    path: "/command-executions/:executionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteCommandExecutionRequest.mapFields(
        FxStruct_pick(["executionId"]),
      ),
      query: Schemas_DeleteCommandExecutionRequest.mapFields(
        FxStruct_pick(["targetArn"]),
      ),
    },
    input: Schemas_DeleteCommandExecutionRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorConflictException,
      ioTErrorInternalServerException,
      ioTErrorThrottlingException,
      ioTErrorValidationException,
    ],
  }) as const;

const deleteCustomMetricOperation = () =>
  ({
    name: "DeleteCustomMetric",
    method: "DELETE",
    path: "/custom-metric/:metricName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteCustomMetricRequest.mapFields(
        FxStruct_pick(["metricName"]),
      ),
    },
    input: Schemas_DeleteCustomMetricRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const deleteDimensionOperation = () =>
  ({
    name: "DeleteDimension",
    method: "DELETE",
    path: "/dimensions/:name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteDimensionRequest.mapFields(FxStruct_pick(["name"])),
    },
    input: Schemas_DeleteDimensionRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const deleteDomainConfigurationOperation = () =>
  ({
    name: "DeleteDomainConfiguration",
    method: "DELETE",
    path: "/domainConfigurations/:domainConfigurationName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteDomainConfigurationRequest.mapFields(
        FxStruct_pick(["domainConfigurationName"]),
      ),
    },
    input: Schemas_DeleteDomainConfigurationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const deleteDynamicThingGroupOperation = () =>
  ({
    name: "DeleteDynamicThingGroup",
    method: "DELETE",
    path: "/dynamic-thing-groups/:thingGroupName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteDynamicThingGroupRequest.mapFields(
        FxStruct_pick(["thingGroupName"]),
      ),
      query: Schemas_DeleteDynamicThingGroupRequest.mapFields(
        FxStruct_pick(["expectedVersion"]),
      ),
    },
    input: Schemas_DeleteDynamicThingGroupRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorThrottlingException,
      ioTErrorVersionConflictException,
    ],
  }) as const;

const deleteFleetMetricOperation = () =>
  ({
    name: "DeleteFleetMetric",
    method: "DELETE",
    path: "/fleet-metric/:metricName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteFleetMetricRequest.mapFields(
        FxStruct_pick(["metricName"]),
      ),
      query: Schemas_DeleteFleetMetricRequest.mapFields(
        FxStruct_pick(["expectedVersion"]),
      ),
    },
    input: Schemas_DeleteFleetMetricRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
      ioTErrorVersionConflictException,
    ],
  }) as const;

const deleteJobOperation = () =>
  ({
    name: "DeleteJob",
    method: "DELETE",
    path: "/jobs/:jobId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteJobRequest.mapFields(FxStruct_pick(["jobId"])),
      query: Schemas_DeleteJobRequest.mapFields(
        FxStruct_pick(["namespaceId", "force"]),
      ),
    },
    input: Schemas_DeleteJobRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorInvalidRequestException,
      ioTErrorInvalidStateTransitionException,
      ioTErrorLimitExceededException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const deleteJobExecutionOperation = () =>
  ({
    name: "DeleteJobExecution",
    method: "DELETE",
    path: "/things/:thingName/jobs/:jobId/executionNumber/:executionNumber",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteJobExecutionRequest.mapFields(
        FxStruct_pick(["jobId", "thingName", "executionNumber"]),
      ),
      query: Schemas_DeleteJobExecutionRequest.mapFields(
        FxStruct_pick(["namespaceId", "force"]),
      ),
    },
    input: Schemas_DeleteJobExecutionRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorInvalidRequestException,
      ioTErrorInvalidStateTransitionException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const deleteJobTemplateOperation = () =>
  ({
    name: "DeleteJobTemplate",
    method: "DELETE",
    path: "/job-templates/:jobTemplateId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteJobTemplateRequest.mapFields(
        FxStruct_pick(["jobTemplateId"]),
      ),
    },
    input: Schemas_DeleteJobTemplateRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const deleteMitigationActionOperation = () =>
  ({
    name: "DeleteMitigationAction",
    method: "DELETE",
    path: "/mitigationactions/actions/:actionName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteMitigationActionRequest.mapFields(
        FxStruct_pick(["actionName"]),
      ),
    },
    input: Schemas_DeleteMitigationActionRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const deleteOTAUpdateOperation = () =>
  ({
    name: "DeleteOTAUpdate",
    method: "DELETE",
    path: "/otaUpdates/:otaUpdateId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteOTAUpdateRequest.mapFields(
        FxStruct_pick(["otaUpdateId"]),
      ),
      query: Schemas_DeleteOTAUpdateRequest.mapFields(
        FxStruct_pick(["deleteStream", "forceDeleteAWSJob"]),
      ),
    },
    input: Schemas_DeleteOTAUpdateRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
      ioTErrorVersionConflictException,
    ],
  }) as const;

const deletePackageOperation = () =>
  ({
    name: "DeletePackage",
    method: "DELETE",
    path: "/packages/:packageName",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeletePackageRequest.mapFields(
        FxStruct_pick(["packageName"]),
      ),
      query: Schemas_DeletePackageRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ),
    },
    input: Schemas_DeletePackageRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorInternalServerException,
      ioTErrorThrottlingException,
      ioTErrorValidationException,
    ],
  }) as const;

const deletePackageVersionOperation = () =>
  ({
    name: "DeletePackageVersion",
    method: "DELETE",
    path: "/packages/:packageName/versions/:versionName",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeletePackageVersionRequest.mapFields(
        FxStruct_pick(["packageName", "versionName"]),
      ),
      query: Schemas_DeletePackageVersionRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ),
    },
    input: Schemas_DeletePackageVersionRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorInternalServerException,
      ioTErrorThrottlingException,
      ioTErrorValidationException,
    ],
  }) as const;

const deletePolicyOperation = () =>
  ({
    name: "DeletePolicy",
    method: "DELETE",
    path: "/policies/:policyName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeletePolicyRequest.mapFields(
        FxStruct_pick(["policyName"]),
      ),
    },
    input: Schemas_DeletePolicyRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorDeleteConflictException,
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const deletePolicyVersionOperation = () =>
  ({
    name: "DeletePolicyVersion",
    method: "DELETE",
    path: "/policies/:policyName/version/:policyVersionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeletePolicyVersionRequest.mapFields(
        FxStruct_pick(["policyName", "policyVersionId"]),
      ),
    },
    input: Schemas_DeletePolicyVersionRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorDeleteConflictException,
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const deleteProvisioningTemplateOperation = () =>
  ({
    name: "DeleteProvisioningTemplate",
    method: "DELETE",
    path: "/provisioning-templates/:templateName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteProvisioningTemplateRequest.mapFields(
        FxStruct_pick(["templateName"]),
      ),
    },
    input: Schemas_DeleteProvisioningTemplateRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorConflictingResourceUpdateException,
      ioTErrorDeleteConflictException,
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const deleteProvisioningTemplateVersionOperation = () =>
  ({
    name: "DeleteProvisioningTemplateVersion",
    method: "DELETE",
    path: "/provisioning-templates/:templateName/versions/:versionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteProvisioningTemplateVersionRequest.mapFields(
        FxStruct_pick(["versionId", "templateName"]),
      ),
    },
    input: Schemas_DeleteProvisioningTemplateVersionRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorConflictingResourceUpdateException,
      ioTErrorDeleteConflictException,
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const deleteRegistrationCodeOperation = () =>
  ({
    name: "DeleteRegistrationCode",
    method: "DELETE",
    path: "/registrationcode",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_DeleteRegistrationCodeRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const deleteRoleAliasOperation = () =>
  ({
    name: "DeleteRoleAlias",
    method: "DELETE",
    path: "/role-aliases/:roleAlias",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteRoleAliasRequest.mapFields(
        FxStruct_pick(["roleAlias"]),
      ),
    },
    input: Schemas_DeleteRoleAliasRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorDeleteConflictException,
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const deleteScheduledAuditOperation = () =>
  ({
    name: "DeleteScheduledAudit",
    method: "DELETE",
    path: "/audit/scheduledaudits/:scheduledAuditName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteScheduledAuditRequest.mapFields(
        FxStruct_pick(["scheduledAuditName"]),
      ),
    },
    input: Schemas_DeleteScheduledAuditRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const deleteSecurityProfileOperation = () =>
  ({
    name: "DeleteSecurityProfile",
    method: "DELETE",
    path: "/security-profiles/:securityProfileName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteSecurityProfileRequest.mapFields(
        FxStruct_pick(["securityProfileName"]),
      ),
      query: Schemas_DeleteSecurityProfileRequest.mapFields(
        FxStruct_pick(["expectedVersion"]),
      ),
    },
    input: Schemas_DeleteSecurityProfileRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorThrottlingException,
      ioTErrorVersionConflictException,
    ],
  }) as const;

const deleteStreamOperation = () =>
  ({
    name: "DeleteStream",
    method: "DELETE",
    path: "/streams/:streamId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteStreamRequest.mapFields(
        FxStruct_pick(["streamId"]),
      ),
    },
    input: Schemas_DeleteStreamRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorDeleteConflictException,
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const deleteThingOperation = () =>
  ({
    name: "DeleteThing",
    method: "DELETE",
    path: "/things/:thingName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteThingRequest.mapFields(
        FxStruct_pick(["thingName"]),
      ),
      query: Schemas_DeleteThingRequest.mapFields(
        FxStruct_pick(["expectedVersion"]),
      ),
    },
    input: Schemas_DeleteThingRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
      ioTErrorVersionConflictException,
    ],
  }) as const;

const deleteThingGroupOperation = () =>
  ({
    name: "DeleteThingGroup",
    method: "DELETE",
    path: "/thing-groups/:thingGroupName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteThingGroupRequest.mapFields(
        FxStruct_pick(["thingGroupName"]),
      ),
      query: Schemas_DeleteThingGroupRequest.mapFields(
        FxStruct_pick(["expectedVersion"]),
      ),
    },
    input: Schemas_DeleteThingGroupRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorThrottlingException,
      ioTErrorVersionConflictException,
    ],
  }) as const;

const deleteThingTypeOperation = () =>
  ({
    name: "DeleteThingType",
    method: "DELETE",
    path: "/thing-types/:thingTypeName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteThingTypeRequest.mapFields(
        FxStruct_pick(["thingTypeName"]),
      ),
    },
    input: Schemas_DeleteThingTypeRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const deleteTopicRuleOperation = () =>
  ({
    name: "DeleteTopicRule",
    method: "DELETE",
    path: "/rules/:ruleName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteTopicRuleRequest.mapFields(
        FxStruct_pick(["ruleName"]),
      ),
    },
    input: Schemas_DeleteTopicRuleRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorConflictingResourceUpdateException,
      ioTErrorInternalException,
      ioTErrorInvalidRequestException,
      ioTErrorServiceUnavailableException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const deleteTopicRuleDestinationOperation = () =>
  ({
    name: "DeleteTopicRuleDestination",
    method: "DELETE",
    path: "/destinations/{arn+}",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteTopicRuleDestinationRequest.mapFields(
        FxStruct_pick(["arn"]),
      ),
    },
    input: Schemas_DeleteTopicRuleDestinationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorConflictingResourceUpdateException,
      ioTErrorInternalException,
      ioTErrorInvalidRequestException,
      ioTErrorServiceUnavailableException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const deleteV2LoggingLevelOperation = () =>
  ({
    name: "DeleteV2LoggingLevel",
    method: "DELETE",
    path: "/v2LoggingLevel",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_DeleteV2LoggingLevelRequest.mapFields(
        FxStruct_pick(["targetName", "targetType"]),
      ),
    },
    input: Schemas_DeleteV2LoggingLevelRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorInternalException,
      ioTErrorInvalidRequestException,
      ioTErrorServiceUnavailableException,
    ],
  }) as const;

const deprecateThingTypeOperation = () =>
  ({
    name: "DeprecateThingType",
    method: "POST",
    path: "/thing-types/:thingTypeName/deprecate",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeprecateThingTypeRequest.mapFields(
        FxStruct_pick(["thingTypeName"]),
      ),
      payload: Schemas_DeprecateThingTypeRequest.mapFields(
        FxStruct_pick(["undoDeprecate"]),
      ),
    },
    input: Schemas_DeprecateThingTypeRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const describeAccountAuditConfigurationOperation = () =>
  ({
    name: "DescribeAccountAuditConfiguration",
    method: "GET",
    path: "/audit/configuration",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_DescribeAccountAuditConfigurationRequest,
    output: Schemas_DescribeAccountAuditConfigurationResponseContent,
    errors: [ioTErrorInternalFailureException, ioTErrorThrottlingException],
  }) as const;

const describeAuditFindingOperation = () =>
  ({
    name: "DescribeAuditFinding",
    method: "GET",
    path: "/audit/findings/:findingId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeAuditFindingRequest.mapFields(
        FxStruct_pick(["findingId"]),
      ),
    },
    input: Schemas_DescribeAuditFindingRequest,
    output: Schemas_DescribeAuditFindingResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const describeAuditMitigationActionsTaskOperation = () =>
  ({
    name: "DescribeAuditMitigationActionsTask",
    method: "GET",
    path: "/audit/mitigationactions/tasks/:taskId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeAuditMitigationActionsTaskRequest.mapFields(
        FxStruct_pick(["taskId"]),
      ),
    },
    input: Schemas_DescribeAuditMitigationActionsTaskRequest,
    output: Schemas_DescribeAuditMitigationActionsTaskResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const describeAuditSuppressionOperation = () =>
  ({
    name: "DescribeAuditSuppression",
    method: "POST",
    path: "/audit/suppressions/describe",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DescribeAuditSuppressionRequest.mapFields(
        FxStruct_pick(["resourceIdentifier", "checkName"]),
      ),
    },
    input: Schemas_DescribeAuditSuppressionRequest,
    output: Schemas_DescribeAuditSuppressionResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const describeAuditTaskOperation = () =>
  ({
    name: "DescribeAuditTask",
    method: "GET",
    path: "/audit/tasks/:taskId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeAuditTaskRequest.mapFields(
        FxStruct_pick(["taskId"]),
      ),
    },
    input: Schemas_DescribeAuditTaskRequest,
    output: Schemas_DescribeAuditTaskResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const describeAuthorizerOperation = () =>
  ({
    name: "DescribeAuthorizer",
    method: "GET",
    path: "/authorizer/:authorizerName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeAuthorizerRequest.mapFields(
        FxStruct_pick(["authorizerName"]),
      ),
    },
    input: Schemas_DescribeAuthorizerRequest,
    output: Schemas_DescribeAuthorizerResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const describeBillingGroupOperation = () =>
  ({
    name: "DescribeBillingGroup",
    method: "GET",
    path: "/billing-groups/:billingGroupName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeBillingGroupRequest.mapFields(
        FxStruct_pick(["billingGroupName"]),
      ),
    },
    input: Schemas_DescribeBillingGroupRequest,
    output: Schemas_DescribeBillingGroupResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const describeCACertificateOperation = () =>
  ({
    name: "DescribeCACertificate",
    method: "GET",
    path: "/cacertificate/:certificateId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeCACertificateRequest.mapFields(
        FxStruct_pick(["certificateId"]),
      ),
    },
    input: Schemas_DescribeCACertificateRequest,
    output: Schemas_DescribeCACertificateResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const describeCertificateOperation = () =>
  ({
    name: "DescribeCertificate",
    method: "GET",
    path: "/certificates/:certificateId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeCertificateRequest.mapFields(
        FxStruct_pick(["certificateId"]),
      ),
    },
    input: Schemas_DescribeCertificateRequest,
    output: Schemas_DescribeCertificateResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const describeCertificateProviderOperation = () =>
  ({
    name: "DescribeCertificateProvider",
    method: "GET",
    path: "/certificate-providers/:certificateProviderName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeCertificateProviderRequest.mapFields(
        FxStruct_pick(["certificateProviderName"]),
      ),
    },
    input: Schemas_DescribeCertificateProviderRequest,
    output: Schemas_DescribeCertificateProviderResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const describeCustomMetricOperation = () =>
  ({
    name: "DescribeCustomMetric",
    method: "GET",
    path: "/custom-metric/:metricName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeCustomMetricRequest.mapFields(
        FxStruct_pick(["metricName"]),
      ),
    },
    input: Schemas_DescribeCustomMetricRequest,
    output: Schemas_DescribeCustomMetricResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const describeDefaultAuthorizerOperation = () =>
  ({
    name: "DescribeDefaultAuthorizer",
    method: "GET",
    path: "/default-authorizer",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_DescribeDefaultAuthorizerRequest,
    output: Schemas_DescribeDefaultAuthorizerResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const describeDetectMitigationActionsTaskOperation = () =>
  ({
    name: "DescribeDetectMitigationActionsTask",
    method: "GET",
    path: "/detect/mitigationactions/tasks/:taskId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeDetectMitigationActionsTaskRequest.mapFields(
        FxStruct_pick(["taskId"]),
      ),
    },
    input: Schemas_DescribeDetectMitigationActionsTaskRequest,
    output: Schemas_DescribeDetectMitigationActionsTaskResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const describeDimensionOperation = () =>
  ({
    name: "DescribeDimension",
    method: "GET",
    path: "/dimensions/:name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeDimensionRequest.mapFields(
        FxStruct_pick(["name"]),
      ),
    },
    input: Schemas_DescribeDimensionRequest,
    output: Schemas_DescribeDimensionResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const describeDomainConfigurationOperation = () =>
  ({
    name: "DescribeDomainConfiguration",
    method: "GET",
    path: "/domainConfigurations/:domainConfigurationName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeDomainConfigurationRequest.mapFields(
        FxStruct_pick(["domainConfigurationName"]),
      ),
    },
    input: Schemas_DescribeDomainConfigurationRequest,
    output: Schemas_DescribeDomainConfigurationResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const describeEncryptionConfigurationOperation = () =>
  ({
    name: "DescribeEncryptionConfiguration",
    method: "GET",
    path: "/encryption-configuration",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_DescribeEncryptionConfigurationRequest,
    output: Schemas_DescribeEncryptionConfigurationResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const describeEndpointOperation = () =>
  ({
    name: "DescribeEndpoint",
    method: "GET",
    path: "/endpoint",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_DescribeEndpointRequest.mapFields(
        FxStruct_pick(["endpointType"]),
      ),
    },
    input: Schemas_DescribeEndpointRequest,
    output: Schemas_DescribeEndpointResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const describeEventConfigurationsOperation = () =>
  ({
    name: "DescribeEventConfigurations",
    method: "GET",
    path: "/event-configurations",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_DescribeEventConfigurationsRequest,
    output: Schemas_DescribeEventConfigurationsResponseContent,
    errors: [ioTErrorInternalFailureException, ioTErrorThrottlingException],
  }) as const;

const describeFleetMetricOperation = () =>
  ({
    name: "DescribeFleetMetric",
    method: "GET",
    path: "/fleet-metric/:metricName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeFleetMetricRequest.mapFields(
        FxStruct_pick(["metricName"]),
      ),
    },
    input: Schemas_DescribeFleetMetricRequest,
    output: Schemas_DescribeFleetMetricResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const describeIndexOperation = () =>
  ({
    name: "DescribeIndex",
    method: "GET",
    path: "/indices/:indexName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeIndexRequest.mapFields(
        FxStruct_pick(["indexName"]),
      ),
    },
    input: Schemas_DescribeIndexRequest,
    output: Schemas_DescribeIndexResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const describeJobOperation = () =>
  ({
    name: "DescribeJob",
    method: "GET",
    path: "/jobs/:jobId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeJobRequest.mapFields(FxStruct_pick(["jobId"])),
      query: Schemas_DescribeJobRequest.mapFields(
        FxStruct_pick(["beforeSubstitution"]),
      ),
    },
    input: Schemas_DescribeJobRequest,
    output: Schemas_DescribeJobResponseContent,
    errors: [
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const describeJobExecutionOperation = () =>
  ({
    name: "DescribeJobExecution",
    method: "GET",
    path: "/things/:thingName/jobs/:jobId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeJobExecutionRequest.mapFields(
        FxStruct_pick(["jobId", "thingName"]),
      ),
      query: Schemas_DescribeJobExecutionRequest.mapFields(
        FxStruct_pick(["executionNumber"]),
      ),
    },
    input: Schemas_DescribeJobExecutionRequest,
    output: Schemas_DescribeJobExecutionResponseContent,
    errors: [
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const describeJobTemplateOperation = () =>
  ({
    name: "DescribeJobTemplate",
    method: "GET",
    path: "/job-templates/:jobTemplateId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeJobTemplateRequest.mapFields(
        FxStruct_pick(["jobTemplateId"]),
      ),
    },
    input: Schemas_DescribeJobTemplateRequest,
    output: Schemas_DescribeJobTemplateResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const describeManagedJobTemplateOperation = () =>
  ({
    name: "DescribeManagedJobTemplate",
    method: "GET",
    path: "/managed-job-templates/:templateName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeManagedJobTemplateRequest.mapFields(
        FxStruct_pick(["templateName"]),
      ),
      query: Schemas_DescribeManagedJobTemplateRequest.mapFields(
        FxStruct_pick(["templateVersion"]),
      ),
    },
    input: Schemas_DescribeManagedJobTemplateRequest,
    output: Schemas_DescribeManagedJobTemplateResponseContent,
    errors: [
      ioTErrorInternalServerException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const describeMitigationActionOperation = () =>
  ({
    name: "DescribeMitigationAction",
    method: "GET",
    path: "/mitigationactions/actions/:actionName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeMitigationActionRequest.mapFields(
        FxStruct_pick(["actionName"]),
      ),
    },
    input: Schemas_DescribeMitigationActionRequest,
    output: Schemas_DescribeMitigationActionResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const describeProvisioningTemplateOperation = () =>
  ({
    name: "DescribeProvisioningTemplate",
    method: "GET",
    path: "/provisioning-templates/:templateName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeProvisioningTemplateRequest.mapFields(
        FxStruct_pick(["templateName"]),
      ),
    },
    input: Schemas_DescribeProvisioningTemplateRequest,
    output: Schemas_DescribeProvisioningTemplateResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const describeProvisioningTemplateVersionOperation = () =>
  ({
    name: "DescribeProvisioningTemplateVersion",
    method: "GET",
    path: "/provisioning-templates/:templateName/versions/:versionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeProvisioningTemplateVersionRequest.mapFields(
        FxStruct_pick(["versionId", "templateName"]),
      ),
    },
    input: Schemas_DescribeProvisioningTemplateVersionRequest,
    output: Schemas_DescribeProvisioningTemplateVersionResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const describeRoleAliasOperation = () =>
  ({
    name: "DescribeRoleAlias",
    method: "GET",
    path: "/role-aliases/:roleAlias",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeRoleAliasRequest.mapFields(
        FxStruct_pick(["roleAlias"]),
      ),
    },
    input: Schemas_DescribeRoleAliasRequest,
    output: Schemas_DescribeRoleAliasResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const describeScheduledAuditOperation = () =>
  ({
    name: "DescribeScheduledAudit",
    method: "GET",
    path: "/audit/scheduledaudits/:scheduledAuditName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeScheduledAuditRequest.mapFields(
        FxStruct_pick(["scheduledAuditName"]),
      ),
    },
    input: Schemas_DescribeScheduledAuditRequest,
    output: Schemas_DescribeScheduledAuditResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const describeSecurityProfileOperation = () =>
  ({
    name: "DescribeSecurityProfile",
    method: "GET",
    path: "/security-profiles/:securityProfileName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeSecurityProfileRequest.mapFields(
        FxStruct_pick(["securityProfileName"]),
      ),
    },
    input: Schemas_DescribeSecurityProfileRequest,
    output: Schemas_DescribeSecurityProfileResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const describeStreamOperation = () =>
  ({
    name: "DescribeStream",
    method: "GET",
    path: "/streams/:streamId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeStreamRequest.mapFields(
        FxStruct_pick(["streamId"]),
      ),
    },
    input: Schemas_DescribeStreamRequest,
    output: Schemas_DescribeStreamResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const describeThingOperation = () =>
  ({
    name: "DescribeThing",
    method: "GET",
    path: "/things/:thingName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeThingRequest.mapFields(
        FxStruct_pick(["thingName"]),
      ),
    },
    input: Schemas_DescribeThingRequest,
    output: Schemas_DescribeThingResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const describeThingGroupOperation = () =>
  ({
    name: "DescribeThingGroup",
    method: "GET",
    path: "/thing-groups/:thingGroupName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeThingGroupRequest.mapFields(
        FxStruct_pick(["thingGroupName"]),
      ),
    },
    input: Schemas_DescribeThingGroupRequest,
    output: Schemas_DescribeThingGroupResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const describeThingRegistrationTaskOperation = () =>
  ({
    name: "DescribeThingRegistrationTask",
    method: "GET",
    path: "/thing-registration-tasks/:taskId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeThingRegistrationTaskRequest.mapFields(
        FxStruct_pick(["taskId"]),
      ),
    },
    input: Schemas_DescribeThingRegistrationTaskRequest,
    output: Schemas_DescribeThingRegistrationTaskResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const describeThingTypeOperation = () =>
  ({
    name: "DescribeThingType",
    method: "GET",
    path: "/thing-types/:thingTypeName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeThingTypeRequest.mapFields(
        FxStruct_pick(["thingTypeName"]),
      ),
    },
    input: Schemas_DescribeThingTypeRequest,
    output: Schemas_DescribeThingTypeResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const detachPolicyOperation = () =>
  ({
    name: "DetachPolicy",
    method: "POST",
    path: "/target-policies/:policyName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DetachPolicyRequest.mapFields(
        FxStruct_pick(["policyName"]),
      ),
      payload: Schemas_DetachPolicyRequest.mapFields(FxStruct_pick(["target"])),
    },
    input: Schemas_DetachPolicyRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorLimitExceededException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const detachPrincipalPolicyOperation = () =>
  ({
    name: "DetachPrincipalPolicy",
    method: "DELETE",
    path: "/principal-policies/:policyName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DetachPrincipalPolicyRequest.mapFields(
        FxStruct_pick(["policyName"]),
      ),
      headers: Schemas_DetachPrincipalPolicyRequest.mapFields(
        FxStruct_pick(["principal"]),
      ).pipe(
        FxSchema_encodeKeys({
          principal: "x-amzn-iot-principal",
        }),
      ),
    },
    input: Schemas_DetachPrincipalPolicyRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const detachSecurityProfileOperation = () =>
  ({
    name: "DetachSecurityProfile",
    method: "DELETE",
    path: "/security-profiles/:securityProfileName/targets",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DetachSecurityProfileRequest.mapFields(
        FxStruct_pick(["securityProfileName"]),
      ),
      query: Schemas_DetachSecurityProfileRequest.mapFields(
        FxStruct_pick(["securityProfileTargetArn"]),
      ),
    },
    input: Schemas_DetachSecurityProfileRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const detachThingPrincipalOperation = () =>
  ({
    name: "DetachThingPrincipal",
    method: "DELETE",
    path: "/things/:thingName/principals",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DetachThingPrincipalRequest.mapFields(
        FxStruct_pick(["thingName"]),
      ),
      headers: Schemas_DetachThingPrincipalRequest.mapFields(
        FxStruct_pick(["principal"]),
      ).pipe(
        FxSchema_encodeKeys({
          principal: "x-amzn-principal",
        }),
      ),
    },
    input: Schemas_DetachThingPrincipalRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const disableTopicRuleOperation = () =>
  ({
    name: "DisableTopicRule",
    method: "POST",
    path: "/rules/:ruleName/disable",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DisableTopicRuleRequest.mapFields(
        FxStruct_pick(["ruleName"]),
      ),
    },
    input: Schemas_DisableTopicRuleRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorConflictingResourceUpdateException,
      ioTErrorInternalException,
      ioTErrorInvalidRequestException,
      ioTErrorServiceUnavailableException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const disassociateSbomFromPackageVersionOperation = () =>
  ({
    name: "DisassociateSbomFromPackageVersion",
    method: "DELETE",
    path: "/packages/:packageName/versions/:versionName/sbom",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DisassociateSbomFromPackageVersionRequest.mapFields(
        FxStruct_pick(["packageName", "versionName"]),
      ),
      query: Schemas_DisassociateSbomFromPackageVersionRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ),
    },
    input: Schemas_DisassociateSbomFromPackageVersionRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorConflictException,
      ioTErrorInternalServerException,
      ioTErrorResourceNotFoundException,
      ioTErrorThrottlingException,
      ioTErrorValidationException,
    ],
  }) as const;

const enableTopicRuleOperation = () =>
  ({
    name: "EnableTopicRule",
    method: "POST",
    path: "/rules/:ruleName/enable",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_EnableTopicRuleRequest.mapFields(
        FxStruct_pick(["ruleName"]),
      ),
    },
    input: Schemas_EnableTopicRuleRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorConflictingResourceUpdateException,
      ioTErrorInternalException,
      ioTErrorInvalidRequestException,
      ioTErrorServiceUnavailableException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const getBehaviorModelTrainingSummariesOperation = () =>
  ({
    name: "GetBehaviorModelTrainingSummaries",
    method: "GET",
    path: "/behavior-model-training/summaries",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_GetBehaviorModelTrainingSummariesRequest.mapFields(
        FxStruct_pick(["securityProfileName", "maxResults", "nextToken"]),
      ),
    },
    input: Schemas_GetBehaviorModelTrainingSummariesRequest,
    output: Schemas_GetBehaviorModelTrainingSummariesResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const getBucketsAggregationOperation = () =>
  ({
    name: "GetBucketsAggregation",
    method: "POST",
    path: "/indices/buckets",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetBucketsAggregationRequest.mapFields(
        FxStruct_pick([
          "indexName",
          "bucketsAggregationType",
          "aggregationField",
          "queryString",
          "queryVersion",
        ]),
      ),
    },
    input: Schemas_GetBucketsAggregationRequest,
    output: Schemas_GetBucketsAggregationResponseContent,
    errors: [
      ioTErrorIndexNotReadyException,
      ioTErrorInternalFailureException,
      ioTErrorInvalidAggregationException,
      ioTErrorInvalidQueryException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const getCardinalityOperation = () =>
  ({
    name: "GetCardinality",
    method: "POST",
    path: "/indices/cardinality",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetCardinalityRequest.mapFields(
        FxStruct_pick([
          "indexName",
          "aggregationField",
          "queryString",
          "queryVersion",
        ]),
      ),
    },
    input: Schemas_GetCardinalityRequest,
    output: Schemas_GetCardinalityResponseContent,
    errors: [
      ioTErrorIndexNotReadyException,
      ioTErrorInternalFailureException,
      ioTErrorInvalidAggregationException,
      ioTErrorInvalidQueryException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const getCommandOperation = () =>
  ({
    name: "GetCommand",
    method: "GET",
    path: "/commands/:commandId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetCommandRequest.mapFields(FxStruct_pick(["commandId"])),
    },
    input: Schemas_GetCommandRequest,
    output: Schemas_GetCommandResponseContent,
    errors: [
      ioTErrorInternalServerException,
      ioTErrorResourceNotFoundException,
      ioTErrorThrottlingException,
      ioTErrorValidationException,
    ],
  }) as const;

const getCommandExecutionOperation = () =>
  ({
    name: "GetCommandExecution",
    method: "GET",
    path: "/command-executions/:executionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetCommandExecutionRequest.mapFields(
        FxStruct_pick(["executionId"]),
      ),
      query: Schemas_GetCommandExecutionRequest.mapFields(
        FxStruct_pick(["includeResult", "targetArn"]),
      ),
    },
    input: Schemas_GetCommandExecutionRequest,
    output: Schemas_GetCommandExecutionResponseContent,
    errors: [
      ioTErrorInternalServerException,
      ioTErrorResourceNotFoundException,
      ioTErrorThrottlingException,
      ioTErrorValidationException,
    ],
  }) as const;

const getEffectivePoliciesOperation = () =>
  ({
    name: "GetEffectivePolicies",
    method: "POST",
    path: "/effective-policies",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_GetEffectivePoliciesRequest.mapFields(
        FxStruct_pick(["thingName"]),
      ),
      payload: Schemas_GetEffectivePoliciesRequest.mapFields(
        FxStruct_pick(["principal", "cognitoIdentityPoolId"]),
      ),
    },
    input: Schemas_GetEffectivePoliciesRequest,
    output: Schemas_GetEffectivePoliciesResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorLimitExceededException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const getIndexingConfigurationOperation = () =>
  ({
    name: "GetIndexingConfiguration",
    method: "GET",
    path: "/indexing/config",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_GetIndexingConfigurationRequest,
    output: Schemas_GetIndexingConfigurationResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const getJobDocumentOperation = () =>
  ({
    name: "GetJobDocument",
    method: "GET",
    path: "/jobs/:jobId/job-document",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetJobDocumentRequest.mapFields(FxStruct_pick(["jobId"])),
      query: Schemas_GetJobDocumentRequest.mapFields(
        FxStruct_pick(["beforeSubstitution"]),
      ),
    },
    input: Schemas_GetJobDocumentRequest,
    output: Schemas_GetJobDocumentResponseContent,
    errors: [
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const getLoggingOptionsOperation = () =>
  ({
    name: "GetLoggingOptions",
    method: "GET",
    path: "/loggingOptions",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_GetLoggingOptionsRequest,
    output: Schemas_GetLoggingOptionsResponseContent,
    errors: [
      ioTErrorInternalException,
      ioTErrorInvalidRequestException,
      ioTErrorServiceUnavailableException,
    ],
  }) as const;

const getOTAUpdateOperation = () =>
  ({
    name: "GetOTAUpdate",
    method: "GET",
    path: "/otaUpdates/:otaUpdateId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetOTAUpdateRequest.mapFields(
        FxStruct_pick(["otaUpdateId"]),
      ),
    },
    input: Schemas_GetOTAUpdateRequest,
    output: Schemas_GetOTAUpdateResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const getPackageOperation = () =>
  ({
    name: "GetPackage",
    method: "GET",
    path: "/packages/:packageName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetPackageRequest.mapFields(
        FxStruct_pick(["packageName"]),
      ),
    },
    input: Schemas_GetPackageRequest,
    output: Schemas_GetPackageResponseContent,
    errors: [
      ioTErrorInternalServerException,
      ioTErrorResourceNotFoundException,
      ioTErrorThrottlingException,
      ioTErrorValidationException,
    ],
  }) as const;

const getPackageConfigurationOperation = () =>
  ({
    name: "GetPackageConfiguration",
    method: "GET",
    path: "/package-configuration",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_GetPackageConfigurationRequest,
    output: Schemas_GetPackageConfigurationResponseContent,
    errors: [ioTErrorInternalServerException, ioTErrorThrottlingException],
  }) as const;

const getPackageVersionOperation = () =>
  ({
    name: "GetPackageVersion",
    method: "GET",
    path: "/packages/:packageName/versions/:versionName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetPackageVersionRequest.mapFields(
        FxStruct_pick(["packageName", "versionName"]),
      ),
    },
    input: Schemas_GetPackageVersionRequest,
    output: Schemas_GetPackageVersionResponseContent,
    errors: [
      ioTErrorInternalServerException,
      ioTErrorResourceNotFoundException,
      ioTErrorThrottlingException,
      ioTErrorValidationException,
    ],
  }) as const;

const getPercentilesOperation = () =>
  ({
    name: "GetPercentiles",
    method: "POST",
    path: "/indices/percentiles",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetPercentilesRequest.mapFields(
        FxStruct_pick([
          "indexName",
          "aggregationField",
          "percents",
          "queryString",
          "queryVersion",
        ]),
      ),
    },
    input: Schemas_GetPercentilesRequest,
    output: Schemas_GetPercentilesResponseContent,
    errors: [
      ioTErrorIndexNotReadyException,
      ioTErrorInternalFailureException,
      ioTErrorInvalidAggregationException,
      ioTErrorInvalidQueryException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const getPolicyOperation = () =>
  ({
    name: "GetPolicy",
    method: "GET",
    path: "/policies/:policyName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetPolicyRequest.mapFields(FxStruct_pick(["policyName"])),
    },
    input: Schemas_GetPolicyRequest,
    output: Schemas_GetPolicyResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const getPolicyVersionOperation = () =>
  ({
    name: "GetPolicyVersion",
    method: "GET",
    path: "/policies/:policyName/version/:policyVersionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetPolicyVersionRequest.mapFields(
        FxStruct_pick(["policyName", "policyVersionId"]),
      ),
    },
    input: Schemas_GetPolicyVersionRequest,
    output: Schemas_GetPolicyVersionResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const getRegistrationCodeOperation = () =>
  ({
    name: "GetRegistrationCode",
    method: "GET",
    path: "/registrationcode",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_GetRegistrationCodeRequest,
    output: Schemas_GetRegistrationCodeResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const getStatisticsOperation = () =>
  ({
    name: "GetStatistics",
    method: "POST",
    path: "/indices/statistics",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetStatisticsRequest.mapFields(
        FxStruct_pick([
          "indexName",
          "aggregationField",
          "queryString",
          "queryVersion",
        ]),
      ),
    },
    input: Schemas_GetStatisticsRequest,
    output: Schemas_GetStatisticsResponseContent,
    errors: [
      ioTErrorIndexNotReadyException,
      ioTErrorInternalFailureException,
      ioTErrorInvalidAggregationException,
      ioTErrorInvalidQueryException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const getThingConnectivityDataOperation = () =>
  ({
    name: "GetThingConnectivityData",
    method: "POST",
    path: "/things/:thingName/connectivity-data",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetThingConnectivityDataRequest.mapFields(
        FxStruct_pick(["thingName"]),
      ),
      payload: Schemas_GetThingConnectivityDataRequest.mapFields(
        FxStruct_pick(["includeSocketInformation"]),
      ),
    },
    input: Schemas_GetThingConnectivityDataRequest,
    output: Schemas_GetThingConnectivityDataResponseContent,
    errors: [
      ioTErrorIndexNotReadyException,
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const getTopicRuleOperation = () =>
  ({
    name: "GetTopicRule",
    method: "GET",
    path: "/rules/:ruleName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetTopicRuleRequest.mapFields(
        FxStruct_pick(["ruleName"]),
      ),
    },
    input: Schemas_GetTopicRuleRequest,
    output: Schemas_GetTopicRuleResponseContent,
    errors: [
      ioTErrorInternalException,
      ioTErrorInvalidRequestException,
      ioTErrorServiceUnavailableException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const getTopicRuleDestinationOperation = () =>
  ({
    name: "GetTopicRuleDestination",
    method: "GET",
    path: "/destinations/{arn+}",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetTopicRuleDestinationRequest.mapFields(
        FxStruct_pick(["arn"]),
      ),
    },
    input: Schemas_GetTopicRuleDestinationRequest,
    output: Schemas_GetTopicRuleDestinationResponseContent,
    errors: [
      ioTErrorInternalException,
      ioTErrorInvalidRequestException,
      ioTErrorServiceUnavailableException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const getV2LoggingOptionsOperation = () =>
  ({
    name: "GetV2LoggingOptions",
    method: "GET",
    path: "/v2LoggingOptions",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_GetV2LoggingOptionsRequest.mapFields(
        FxStruct_pick(["verbose"]),
      ),
    },
    input: Schemas_GetV2LoggingOptionsRequest,
    output: Schemas_GetV2LoggingOptionsResponseContent,
    errors: [
      ioTErrorInternalException,
      ioTErrorNotConfiguredException,
      ioTErrorServiceUnavailableException,
    ],
  }) as const;

const listActiveViolationsOperation = () =>
  ({
    name: "ListActiveViolations",
    method: "GET",
    path: "/active-violations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListActiveViolationsRequest.mapFields(
        FxStruct_pick([
          "securityProfileName",
          "listSuppressedAlerts",
          "nextToken",
          "maxResults",
          "behaviorCriteriaType",
          "thingName",
          "verificationState",
        ]),
      ),
    },
    input: Schemas_ListActiveViolationsRequest,
    output: Schemas_ListActiveViolationsResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const listAttachedPoliciesOperation = () =>
  ({
    name: "ListAttachedPolicies",
    method: "POST",
    path: "/attached-policies/:target",
    pagination: {
      inputToken: "marker",
      outputToken: "nextMarker",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListAttachedPoliciesRequest.mapFields(
        FxStruct_pick(["target"]),
      ),
      query: Schemas_ListAttachedPoliciesRequest.mapFields(
        FxStruct_pick(["marker", "pageSize", "recursive"]),
      ),
    },
    input: Schemas_ListAttachedPoliciesRequest,
    output: Schemas_ListAttachedPoliciesResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorLimitExceededException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const listAuditFindingsOperation = () =>
  ({
    name: "ListAuditFindings",
    method: "POST",
    path: "/audit/findings",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListAuditFindingsRequest.mapFields(
        FxStruct_pick([
          "resourceIdentifier",
          "listSuppressedFindings",
          "maxResults",
          "nextToken",
          "startTime",
          "endTime",
          "checkName",
          "taskId",
        ]),
      ),
    },
    input: Schemas_ListAuditFindingsRequest,
    output: Schemas_ListAuditFindingsResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const listAuditMitigationActionsExecutionsOperation = () =>
  ({
    name: "ListAuditMitigationActionsExecutions",
    method: "GET",
    path: "/audit/mitigationactions/executions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListAuditMitigationActionsExecutionsRequest.mapFields(
        FxStruct_pick([
          "actionStatus",
          "maxResults",
          "nextToken",
          "findingId",
          "taskId",
        ]),
      ),
    },
    input: Schemas_ListAuditMitigationActionsExecutionsRequest,
    output: Schemas_ListAuditMitigationActionsExecutionsResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const listAuditMitigationActionsTasksOperation = () =>
  ({
    name: "ListAuditMitigationActionsTasks",
    method: "GET",
    path: "/audit/mitigationactions/tasks",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListAuditMitigationActionsTasksRequest.mapFields(
        FxStruct_pick([
          "maxResults",
          "nextToken",
          "findingId",
          "startTime",
          "endTime",
          "auditTaskId",
          "taskStatus",
        ]),
      ),
    },
    input: Schemas_ListAuditMitigationActionsTasksRequest,
    output: Schemas_ListAuditMitigationActionsTasksResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const listAuditSuppressionsOperation = () =>
  ({
    name: "ListAuditSuppressions",
    method: "POST",
    path: "/audit/suppressions/list",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListAuditSuppressionsRequest.mapFields(
        FxStruct_pick([
          "ascendingOrder",
          "resourceIdentifier",
          "nextToken",
          "maxResults",
          "checkName",
        ]),
      ),
    },
    input: Schemas_ListAuditSuppressionsRequest,
    output: Schemas_ListAuditSuppressionsResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const listAuditTasksOperation = () =>
  ({
    name: "ListAuditTasks",
    method: "GET",
    path: "/audit/tasks",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListAuditTasksRequest.mapFields(
        FxStruct_pick([
          "taskType",
          "nextToken",
          "maxResults",
          "startTime",
          "endTime",
          "taskStatus",
        ]),
      ),
    },
    input: Schemas_ListAuditTasksRequest,
    output: Schemas_ListAuditTasksResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const listAuthorizersOperation = () =>
  ({
    name: "ListAuthorizers",
    method: "GET",
    path: "/authorizers",
    pagination: {
      inputToken: "marker",
      outputToken: "nextMarker",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListAuthorizersRequest.mapFields(
        FxStruct_pick(["ascendingOrder", "marker", "pageSize", "status"]),
      ).pipe(
        FxSchema_encodeKeys({
          ascendingOrder: "isAscendingOrder",
        }),
      ),
    },
    input: Schemas_ListAuthorizersRequest,
    output: Schemas_ListAuthorizersResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const listBillingGroupsOperation = () =>
  ({
    name: "ListBillingGroups",
    method: "GET",
    path: "/billing-groups",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListBillingGroupsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "namePrefixFilter"]),
      ),
    },
    input: Schemas_ListBillingGroupsRequest,
    output: Schemas_ListBillingGroupsResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const listCACertificatesOperation = () =>
  ({
    name: "ListCACertificates",
    method: "GET",
    path: "/cacertificates",
    pagination: {
      inputToken: "marker",
      outputToken: "nextMarker",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListCACertificatesRequest.mapFields(
        FxStruct_pick(["ascendingOrder", "templateName", "marker", "pageSize"]),
      ).pipe(
        FxSchema_encodeKeys({
          ascendingOrder: "isAscendingOrder",
        }),
      ),
    },
    input: Schemas_ListCACertificatesRequest,
    output: Schemas_ListCACertificatesResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const listCertificateProvidersOperation = () =>
  ({
    name: "ListCertificateProviders",
    method: "GET",
    path: "/certificate-providers",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListCertificateProvidersRequest.mapFields(
        FxStruct_pick(["ascendingOrder", "nextToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          ascendingOrder: "isAscendingOrder",
        }),
      ),
    },
    input: Schemas_ListCertificateProvidersRequest,
    output: Schemas_ListCertificateProvidersResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const listCertificatesOperation = () =>
  ({
    name: "ListCertificates",
    method: "GET",
    path: "/certificates",
    pagination: {
      inputToken: "marker",
      outputToken: "nextMarker",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListCertificatesRequest.mapFields(
        FxStruct_pick(["ascendingOrder", "marker", "pageSize"]),
      ).pipe(
        FxSchema_encodeKeys({
          ascendingOrder: "isAscendingOrder",
        }),
      ),
    },
    input: Schemas_ListCertificatesRequest,
    output: Schemas_ListCertificatesResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const listCertificatesByCAOperation = () =>
  ({
    name: "ListCertificatesByCA",
    method: "GET",
    path: "/certificates-by-ca/:caCertificateId",
    pagination: {
      inputToken: "marker",
      outputToken: "nextMarker",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListCertificatesByCARequest.mapFields(
        FxStruct_pick(["caCertificateId"]),
      ),
      query: Schemas_ListCertificatesByCARequest.mapFields(
        FxStruct_pick(["ascendingOrder", "marker", "pageSize"]),
      ).pipe(
        FxSchema_encodeKeys({
          ascendingOrder: "isAscendingOrder",
        }),
      ),
    },
    input: Schemas_ListCertificatesByCARequest,
    output: Schemas_ListCertificatesByCAResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const listCommandExecutionsOperation = () =>
  ({
    name: "ListCommandExecutions",
    method: "POST",
    path: "/command-executions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListCommandExecutionsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
      payload: Schemas_ListCommandExecutionsRequest.mapFields(
        FxStruct_pick([
          "startedTimeFilter",
          "completedTimeFilter",
          "sortOrder",
          "namespace",
          "targetArn",
          "commandArn",
          "status",
        ]),
      ),
    },
    input: Schemas_ListCommandExecutionsRequest,
    output: Schemas_ListCommandExecutionsResponseContent,
    errors: [
      ioTErrorInternalServerException,
      ioTErrorResourceNotFoundException,
      ioTErrorThrottlingException,
      ioTErrorValidationException,
    ],
  }) as const;

const listCommandsOperation = () =>
  ({
    name: "ListCommands",
    method: "GET",
    path: "/commands",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListCommandsRequest.mapFields(
        FxStruct_pick([
          "maxResults",
          "nextToken",
          "sortOrder",
          "namespace",
          "commandParameterName",
        ]),
      ),
    },
    input: Schemas_ListCommandsRequest,
    output: Schemas_ListCommandsResponseContent,
    errors: [
      ioTErrorInternalServerException,
      ioTErrorThrottlingException,
      ioTErrorValidationException,
    ],
  }) as const;

const listCustomMetricsOperation = () =>
  ({
    name: "ListCustomMetrics",
    method: "GET",
    path: "/custom-metrics",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListCustomMetricsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListCustomMetricsRequest,
    output: Schemas_ListCustomMetricsResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const listDetectMitigationActionsExecutionsOperation = () =>
  ({
    name: "ListDetectMitigationActionsExecutions",
    method: "GET",
    path: "/detect/mitigationactions/executions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListDetectMitigationActionsExecutionsRequest.mapFields(
        FxStruct_pick([
          "maxResults",
          "nextToken",
          "thingName",
          "startTime",
          "endTime",
          "taskId",
          "violationId",
        ]),
      ),
    },
    input: Schemas_ListDetectMitigationActionsExecutionsRequest,
    output: Schemas_ListDetectMitigationActionsExecutionsResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const listDetectMitigationActionsTasksOperation = () =>
  ({
    name: "ListDetectMitigationActionsTasks",
    method: "GET",
    path: "/detect/mitigationactions/tasks",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListDetectMitigationActionsTasksRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "startTime", "endTime"]),
      ),
    },
    input: Schemas_ListDetectMitigationActionsTasksRequest,
    output: Schemas_ListDetectMitigationActionsTasksResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const listDimensionsOperation = () =>
  ({
    name: "ListDimensions",
    method: "GET",
    path: "/dimensions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListDimensionsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListDimensionsRequest,
    output: Schemas_ListDimensionsResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const listDomainConfigurationsOperation = () =>
  ({
    name: "ListDomainConfigurations",
    method: "GET",
    path: "/domainConfigurations",
    pagination: {
      inputToken: "marker",
      outputToken: "nextMarker",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListDomainConfigurationsRequest.mapFields(
        FxStruct_pick(["serviceType", "marker", "pageSize"]),
      ),
    },
    input: Schemas_ListDomainConfigurationsRequest,
    output: Schemas_ListDomainConfigurationsResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const listFleetMetricsOperation = () =>
  ({
    name: "ListFleetMetrics",
    method: "GET",
    path: "/fleet-metrics",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListFleetMetricsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListFleetMetricsRequest,
    output: Schemas_ListFleetMetricsResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const listIndicesOperation = () =>
  ({
    name: "ListIndices",
    method: "GET",
    path: "/indices",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListIndicesRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListIndicesRequest,
    output: Schemas_ListIndicesResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const listJobExecutionsForJobOperation = () =>
  ({
    name: "ListJobExecutionsForJob",
    method: "GET",
    path: "/jobs/:jobId/things",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListJobExecutionsForJobRequest.mapFields(
        FxStruct_pick(["jobId"]),
      ),
      query: Schemas_ListJobExecutionsForJobRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "status"]),
      ),
    },
    input: Schemas_ListJobExecutionsForJobRequest,
    output: Schemas_ListJobExecutionsForJobResponseContent,
    errors: [
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const listJobExecutionsForThingOperation = () =>
  ({
    name: "ListJobExecutionsForThing",
    method: "GET",
    path: "/things/:thingName/jobs",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListJobExecutionsForThingRequest.mapFields(
        FxStruct_pick(["thingName"]),
      ),
      query: Schemas_ListJobExecutionsForThingRequest.mapFields(
        FxStruct_pick([
          "jobId",
          "namespaceId",
          "maxResults",
          "nextToken",
          "status",
        ]),
      ),
    },
    input: Schemas_ListJobExecutionsForThingRequest,
    output: Schemas_ListJobExecutionsForThingResponseContent,
    errors: [
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const listJobTemplatesOperation = () =>
  ({
    name: "ListJobTemplates",
    method: "GET",
    path: "/job-templates",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListJobTemplatesRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListJobTemplatesRequest,
    output: Schemas_ListJobTemplatesResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const listJobsOperation = () =>
  ({
    name: "ListJobs",
    method: "GET",
    path: "/jobs",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListJobsRequest.mapFields(
        FxStruct_pick([
          "thingGroupId",
          "namespaceId",
          "maxResults",
          "nextToken",
          "thingGroupName",
          "status",
          "targetSelection",
        ]),
      ),
    },
    input: Schemas_ListJobsRequest,
    output: Schemas_ListJobsResponseContent,
    errors: [
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const listManagedJobTemplatesOperation = () =>
  ({
    name: "ListManagedJobTemplates",
    method: "GET",
    path: "/managed-job-templates",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListManagedJobTemplatesRequest.mapFields(
        FxStruct_pick(["templateName", "maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListManagedJobTemplatesRequest,
    output: Schemas_ListManagedJobTemplatesResponseContent,
    errors: [
      ioTErrorInternalServerException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const listMetricValuesOperation = () =>
  ({
    name: "ListMetricValues",
    method: "GET",
    path: "/metric-values",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListMetricValuesRequest.mapFields(
        FxStruct_pick([
          "metricName",
          "maxResults",
          "nextToken",
          "thingName",
          "startTime",
          "endTime",
          "dimensionName",
          "dimensionValueOperator",
        ]),
      ),
    },
    input: Schemas_ListMetricValuesRequest,
    output: Schemas_ListMetricValuesResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const listMitigationActionsOperation = () =>
  ({
    name: "ListMitigationActions",
    method: "GET",
    path: "/mitigationactions/actions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListMitigationActionsRequest.mapFields(
        FxStruct_pick(["actionType", "maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListMitigationActionsRequest,
    output: Schemas_ListMitigationActionsResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const listOTAUpdatesOperation = () =>
  ({
    name: "ListOTAUpdates",
    method: "GET",
    path: "/otaUpdates",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListOTAUpdatesRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "otaUpdateStatus"]),
      ),
    },
    input: Schemas_ListOTAUpdatesRequest,
    output: Schemas_ListOTAUpdatesResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const listOutgoingCertificatesOperation = () =>
  ({
    name: "ListOutgoingCertificates",
    method: "GET",
    path: "/certificates-out-going",
    pagination: {
      inputToken: "marker",
      outputToken: "nextMarker",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListOutgoingCertificatesRequest.mapFields(
        FxStruct_pick(["ascendingOrder", "marker", "pageSize"]),
      ).pipe(
        FxSchema_encodeKeys({
          ascendingOrder: "isAscendingOrder",
        }),
      ),
    },
    input: Schemas_ListOutgoingCertificatesRequest,
    output: Schemas_ListOutgoingCertificatesResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const listPackageVersionsOperation = () =>
  ({
    name: "ListPackageVersions",
    method: "GET",
    path: "/packages/:packageName/versions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListPackageVersionsRequest.mapFields(
        FxStruct_pick(["packageName"]),
      ),
      query: Schemas_ListPackageVersionsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "status"]),
      ),
    },
    input: Schemas_ListPackageVersionsRequest,
    output: Schemas_ListPackageVersionsResponseContent,
    errors: [
      ioTErrorInternalServerException,
      ioTErrorThrottlingException,
      ioTErrorValidationException,
    ],
  }) as const;

const listPackagesOperation = () =>
  ({
    name: "ListPackages",
    method: "GET",
    path: "/packages",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListPackagesRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListPackagesRequest,
    output: Schemas_ListPackagesResponseContent,
    errors: [
      ioTErrorInternalServerException,
      ioTErrorThrottlingException,
      ioTErrorValidationException,
    ],
  }) as const;

const listPoliciesOperation = () =>
  ({
    name: "ListPolicies",
    method: "GET",
    path: "/policies",
    pagination: {
      inputToken: "marker",
      outputToken: "nextMarker",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListPoliciesRequest.mapFields(
        FxStruct_pick(["ascendingOrder", "marker", "pageSize"]),
      ).pipe(
        FxSchema_encodeKeys({
          ascendingOrder: "isAscendingOrder",
        }),
      ),
    },
    input: Schemas_ListPoliciesRequest,
    output: Schemas_ListPoliciesResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const listPolicyPrincipalsOperation = () =>
  ({
    name: "ListPolicyPrincipals",
    method: "GET",
    path: "/policy-principals",
    pagination: {
      inputToken: "marker",
      outputToken: "nextMarker",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListPolicyPrincipalsRequest.mapFields(
        FxStruct_pick(["ascendingOrder", "marker", "pageSize"]),
      ).pipe(
        FxSchema_encodeKeys({
          ascendingOrder: "isAscendingOrder",
        }),
      ),
      headers: Schemas_ListPolicyPrincipalsRequest.mapFields(
        FxStruct_pick(["policyName"]),
      ).pipe(
        FxSchema_encodeKeys({
          policyName: "x-amzn-iot-policy",
        }),
      ),
    },
    input: Schemas_ListPolicyPrincipalsRequest,
    output: Schemas_ListPolicyPrincipalsResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const listPolicyVersionsOperation = () =>
  ({
    name: "ListPolicyVersions",
    method: "GET",
    path: "/policies/:policyName/version",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListPolicyVersionsRequest.mapFields(
        FxStruct_pick(["policyName"]),
      ),
    },
    input: Schemas_ListPolicyVersionsRequest,
    output: Schemas_ListPolicyVersionsResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const listPrincipalPoliciesOperation = () =>
  ({
    name: "ListPrincipalPolicies",
    method: "GET",
    path: "/principal-policies",
    pagination: {
      inputToken: "marker",
      outputToken: "nextMarker",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListPrincipalPoliciesRequest.mapFields(
        FxStruct_pick(["ascendingOrder", "marker", "pageSize"]),
      ).pipe(
        FxSchema_encodeKeys({
          ascendingOrder: "isAscendingOrder",
        }),
      ),
      headers: Schemas_ListPrincipalPoliciesRequest.mapFields(
        FxStruct_pick(["principal"]),
      ).pipe(
        FxSchema_encodeKeys({
          principal: "x-amzn-iot-principal",
        }),
      ),
    },
    input: Schemas_ListPrincipalPoliciesRequest,
    output: Schemas_ListPrincipalPoliciesResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const listPrincipalThingsOperation = () =>
  ({
    name: "ListPrincipalThings",
    method: "GET",
    path: "/principals/things",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListPrincipalThingsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
      headers: Schemas_ListPrincipalThingsRequest.mapFields(
        FxStruct_pick(["principal"]),
      ).pipe(
        FxSchema_encodeKeys({
          principal: "x-amzn-principal",
        }),
      ),
    },
    input: Schemas_ListPrincipalThingsRequest,
    output: Schemas_ListPrincipalThingsResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const listPrincipalThingsV2Operation = () =>
  ({
    name: "ListPrincipalThingsV2",
    method: "GET",
    path: "/principals/things-v2",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListPrincipalThingsV2Request.mapFields(
        FxStruct_pick(["thingPrincipalType", "nextToken", "maxResults"]),
      ),
      headers: Schemas_ListPrincipalThingsV2Request.mapFields(
        FxStruct_pick(["principal"]),
      ).pipe(
        FxSchema_encodeKeys({
          principal: "x-amzn-principal",
        }),
      ),
    },
    input: Schemas_ListPrincipalThingsV2Request,
    output: Schemas_ListPrincipalThingsV2ResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const listProvisioningTemplateVersionsOperation = () =>
  ({
    name: "ListProvisioningTemplateVersions",
    method: "GET",
    path: "/provisioning-templates/:templateName/versions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListProvisioningTemplateVersionsRequest.mapFields(
        FxStruct_pick(["templateName"]),
      ),
      query: Schemas_ListProvisioningTemplateVersionsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListProvisioningTemplateVersionsRequest,
    output: Schemas_ListProvisioningTemplateVersionsResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const listProvisioningTemplatesOperation = () =>
  ({
    name: "ListProvisioningTemplates",
    method: "GET",
    path: "/provisioning-templates",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListProvisioningTemplatesRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListProvisioningTemplatesRequest,
    output: Schemas_ListProvisioningTemplatesResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const listRelatedResourcesForAuditFindingOperation = () =>
  ({
    name: "ListRelatedResourcesForAuditFinding",
    method: "GET",
    path: "/audit/relatedResources",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListRelatedResourcesForAuditFindingRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "findingId"]),
      ),
    },
    input: Schemas_ListRelatedResourcesForAuditFindingRequest,
    output: Schemas_ListRelatedResourcesForAuditFindingResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const listRoleAliasesOperation = () =>
  ({
    name: "ListRoleAliases",
    method: "GET",
    path: "/role-aliases",
    pagination: {
      inputToken: "marker",
      outputToken: "nextMarker",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListRoleAliasesRequest.mapFields(
        FxStruct_pick(["ascendingOrder", "marker", "pageSize"]),
      ).pipe(
        FxSchema_encodeKeys({
          ascendingOrder: "isAscendingOrder",
        }),
      ),
    },
    input: Schemas_ListRoleAliasesRequest,
    output: Schemas_ListRoleAliasesResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const listSbomValidationResultsOperation = () =>
  ({
    name: "ListSbomValidationResults",
    method: "GET",
    path: "/packages/:packageName/versions/:versionName/sbom-validation-results",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListSbomValidationResultsRequest.mapFields(
        FxStruct_pick(["packageName", "versionName"]),
      ),
      query: Schemas_ListSbomValidationResultsRequest.mapFields(
        FxStruct_pick(["validationResult", "maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListSbomValidationResultsRequest,
    output: Schemas_ListSbomValidationResultsResponseContent,
    errors: [
      ioTErrorInternalServerException,
      ioTErrorResourceNotFoundException,
      ioTErrorThrottlingException,
      ioTErrorValidationException,
    ],
  }) as const;

const listScheduledAuditsOperation = () =>
  ({
    name: "ListScheduledAudits",
    method: "GET",
    path: "/audit/scheduledaudits",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListScheduledAuditsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListScheduledAuditsRequest,
    output: Schemas_ListScheduledAuditsResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const listSecurityProfilesOperation = () =>
  ({
    name: "ListSecurityProfiles",
    method: "GET",
    path: "/security-profiles",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListSecurityProfilesRequest.mapFields(
        FxStruct_pick([
          "metricName",
          "nextToken",
          "maxResults",
          "dimensionName",
        ]),
      ),
    },
    input: Schemas_ListSecurityProfilesRequest,
    output: Schemas_ListSecurityProfilesResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const listSecurityProfilesForTargetOperation = () =>
  ({
    name: "ListSecurityProfilesForTarget",
    method: "GET",
    path: "/security-profiles-for-target",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListSecurityProfilesForTargetRequest.mapFields(
        FxStruct_pick([
          "nextToken",
          "maxResults",
          "recursive",
          "securityProfileTargetArn",
        ]),
      ),
    },
    input: Schemas_ListSecurityProfilesForTargetRequest,
    output: Schemas_ListSecurityProfilesForTargetResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const listStreamsOperation = () =>
  ({
    name: "ListStreams",
    method: "GET",
    path: "/streams",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListStreamsRequest.mapFields(
        FxStruct_pick(["ascendingOrder", "maxResults", "nextToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          ascendingOrder: "isAscendingOrder",
        }),
      ),
    },
    input: Schemas_ListStreamsRequest,
    output: Schemas_ListStreamsResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/tags",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListTagsForResourceRequest.mapFields(
        FxStruct_pick(["nextToken", "resourceArn"]),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const listTargetsForPolicyOperation = () =>
  ({
    name: "ListTargetsForPolicy",
    method: "POST",
    path: "/policy-targets/:policyName",
    pagination: {
      inputToken: "marker",
      outputToken: "nextMarker",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListTargetsForPolicyRequest.mapFields(
        FxStruct_pick(["policyName"]),
      ),
      query: Schemas_ListTargetsForPolicyRequest.mapFields(
        FxStruct_pick(["marker", "pageSize"]),
      ),
    },
    input: Schemas_ListTargetsForPolicyRequest,
    output: Schemas_ListTargetsForPolicyResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorLimitExceededException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const listTargetsForSecurityProfileOperation = () =>
  ({
    name: "ListTargetsForSecurityProfile",
    method: "GET",
    path: "/security-profiles/:securityProfileName/targets",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListTargetsForSecurityProfileRequest.mapFields(
        FxStruct_pick(["securityProfileName"]),
      ),
      query: Schemas_ListTargetsForSecurityProfileRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListTargetsForSecurityProfileRequest,
    output: Schemas_ListTargetsForSecurityProfileResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const listThingGroupsOperation = () =>
  ({
    name: "ListThingGroups",
    method: "GET",
    path: "/thing-groups",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListThingGroupsRequest.mapFields(
        FxStruct_pick([
          "nextToken",
          "maxResults",
          "parentGroup",
          "namePrefixFilter",
          "recursive",
        ]),
      ),
    },
    input: Schemas_ListThingGroupsRequest,
    output: Schemas_ListThingGroupsResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const listThingGroupsForThingOperation = () =>
  ({
    name: "ListThingGroupsForThing",
    method: "GET",
    path: "/things/:thingName/thing-groups",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListThingGroupsForThingRequest.mapFields(
        FxStruct_pick(["thingName"]),
      ),
      query: Schemas_ListThingGroupsForThingRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListThingGroupsForThingRequest,
    output: Schemas_ListThingGroupsForThingResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const listThingPrincipalsOperation = () =>
  ({
    name: "ListThingPrincipals",
    method: "GET",
    path: "/things/:thingName/principals",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListThingPrincipalsRequest.mapFields(
        FxStruct_pick(["thingName"]),
      ),
      query: Schemas_ListThingPrincipalsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListThingPrincipalsRequest,
    output: Schemas_ListThingPrincipalsResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const listThingPrincipalsV2Operation = () =>
  ({
    name: "ListThingPrincipalsV2",
    method: "GET",
    path: "/things/:thingName/principals-v2",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListThingPrincipalsV2Request.mapFields(
        FxStruct_pick(["thingName"]),
      ),
      query: Schemas_ListThingPrincipalsV2Request.mapFields(
        FxStruct_pick(["thingPrincipalType", "nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListThingPrincipalsV2Request,
    output: Schemas_ListThingPrincipalsV2ResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const listThingRegistrationTaskReportsOperation = () =>
  ({
    name: "ListThingRegistrationTaskReports",
    method: "GET",
    path: "/thing-registration-tasks/:taskId/reports",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListThingRegistrationTaskReportsRequest.mapFields(
        FxStruct_pick(["taskId"]),
      ),
      query: Schemas_ListThingRegistrationTaskReportsRequest.mapFields(
        FxStruct_pick(["reportType", "nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListThingRegistrationTaskReportsRequest,
    output: Schemas_ListThingRegistrationTaskReportsResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const listThingRegistrationTasksOperation = () =>
  ({
    name: "ListThingRegistrationTasks",
    method: "GET",
    path: "/thing-registration-tasks",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListThingRegistrationTasksRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "status"]),
      ),
    },
    input: Schemas_ListThingRegistrationTasksRequest,
    output: Schemas_ListThingRegistrationTasksResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const listThingTypesOperation = () =>
  ({
    name: "ListThingTypes",
    method: "GET",
    path: "/thing-types",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListThingTypesRequest.mapFields(
        FxStruct_pick(["thingTypeName", "nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListThingTypesRequest,
    output: Schemas_ListThingTypesResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const listThingsOperation = () =>
  ({
    name: "ListThings",
    method: "GET",
    path: "/things",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListThingsRequest.mapFields(
        FxStruct_pick([
          "usePrefixAttributeValue",
          "attributeValue",
          "thingTypeName",
          "nextToken",
          "maxResults",
          "attributeName",
        ]),
      ),
    },
    input: Schemas_ListThingsRequest,
    output: Schemas_ListThingsResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const listThingsInBillingGroupOperation = () =>
  ({
    name: "ListThingsInBillingGroup",
    method: "GET",
    path: "/billing-groups/:billingGroupName/things",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListThingsInBillingGroupRequest.mapFields(
        FxStruct_pick(["billingGroupName"]),
      ),
      query: Schemas_ListThingsInBillingGroupRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListThingsInBillingGroupRequest,
    output: Schemas_ListThingsInBillingGroupResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const listThingsInThingGroupOperation = () =>
  ({
    name: "ListThingsInThingGroup",
    method: "GET",
    path: "/thing-groups/:thingGroupName/things",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListThingsInThingGroupRequest.mapFields(
        FxStruct_pick(["thingGroupName"]),
      ),
      query: Schemas_ListThingsInThingGroupRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "recursive"]),
      ),
    },
    input: Schemas_ListThingsInThingGroupRequest,
    output: Schemas_ListThingsInThingGroupResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const listTopicRuleDestinationsOperation = () =>
  ({
    name: "ListTopicRuleDestinations",
    method: "GET",
    path: "/destinations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListTopicRuleDestinationsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListTopicRuleDestinationsRequest,
    output: Schemas_ListTopicRuleDestinationsResponseContent,
    errors: [
      ioTErrorInternalException,
      ioTErrorInvalidRequestException,
      ioTErrorServiceUnavailableException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const listTopicRulesOperation = () =>
  ({
    name: "ListTopicRules",
    method: "GET",
    path: "/rules",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListTopicRulesRequest.mapFields(
        FxStruct_pick(["ruleDisabled", "maxResults", "nextToken", "topic"]),
      ),
    },
    input: Schemas_ListTopicRulesRequest,
    output: Schemas_ListTopicRulesResponseContent,
    errors: [
      ioTErrorInternalException,
      ioTErrorInvalidRequestException,
      ioTErrorServiceUnavailableException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const listV2LoggingLevelsOperation = () =>
  ({
    name: "ListV2LoggingLevels",
    method: "GET",
    path: "/v2LoggingLevel",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListV2LoggingLevelsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "targetType"]),
      ),
    },
    input: Schemas_ListV2LoggingLevelsRequest,
    output: Schemas_ListV2LoggingLevelsResponseContent,
    errors: [
      ioTErrorInternalException,
      ioTErrorInvalidRequestException,
      ioTErrorNotConfiguredException,
      ioTErrorServiceUnavailableException,
    ],
  }) as const;

const listViolationEventsOperation = () =>
  ({
    name: "ListViolationEvents",
    method: "GET",
    path: "/violation-events",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListViolationEventsRequest.mapFields(
        FxStruct_pick([
          "securityProfileName",
          "listSuppressedAlerts",
          "nextToken",
          "maxResults",
          "behaviorCriteriaType",
          "thingName",
          "startTime",
          "endTime",
          "verificationState",
        ]),
      ),
    },
    input: Schemas_ListViolationEventsRequest,
    output: Schemas_ListViolationEventsResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const putVerificationStateOnViolationOperation = () =>
  ({
    name: "PutVerificationStateOnViolation",
    method: "POST",
    path: "/violations/verification-state/:violationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PutVerificationStateOnViolationRequest.mapFields(
        FxStruct_pick(["violationId"]),
      ),
      payload: Schemas_PutVerificationStateOnViolationRequest.mapFields(
        FxStruct_pick(["verificationState", "verificationStateDescription"]),
      ),
    },
    input: Schemas_PutVerificationStateOnViolationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const registerCACertificateOperation = () =>
  ({
    name: "RegisterCACertificate",
    method: "POST",
    path: "/cacertificate",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_RegisterCACertificateRequest.mapFields(
        FxStruct_pick(["allowAutoRegistration", "setAsActive"]),
      ),
      payload: Schemas_RegisterCACertificateRequest.mapFields(
        FxStruct_pick([
          "registrationConfig",
          "verificationCertificate",
          "certificateMode",
          "caCertificate",
          "tags",
        ]),
      ),
    },
    input: Schemas_RegisterCACertificateRequest,
    output: Schemas_RegisterCACertificateResponseContent,
    errors: [
      ioTErrorCertificateValidationException,
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorLimitExceededException,
      ioTErrorRegistrationCodeValidationException,
      ioTErrorResourceAlreadyExistsException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const registerCertificateOperation = () =>
  ({
    name: "RegisterCertificate",
    method: "POST",
    path: "/certificate/register",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_RegisterCertificateRequest.mapFields(
        FxStruct_pick(["setAsActive"]),
      ),
      payload: Schemas_RegisterCertificateRequest.mapFields(
        FxStruct_pick(["certificatePem", "caCertificatePem", "status"]),
      ),
    },
    input: Schemas_RegisterCertificateRequest,
    output: Schemas_RegisterCertificateResponseContent,
    errors: [
      ioTErrorCertificateConflictException,
      ioTErrorCertificateStateException,
      ioTErrorCertificateValidationException,
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceAlreadyExistsException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const registerCertificateWithoutCAOperation = () =>
  ({
    name: "RegisterCertificateWithoutCA",
    method: "POST",
    path: "/certificate/register-no-ca",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_RegisterCertificateWithoutCARequest.mapFields(
        FxStruct_pick(["certificatePem", "status"]),
      ),
    },
    input: Schemas_RegisterCertificateWithoutCARequest,
    output: Schemas_RegisterCertificateWithoutCAResponseContent,
    errors: [
      ioTErrorCertificateStateException,
      ioTErrorCertificateValidationException,
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceAlreadyExistsException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const registerThingOperation = () =>
  ({
    name: "RegisterThing",
    method: "POST",
    path: "/things",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_RegisterThingRequest.mapFields(
        FxStruct_pick(["templateBody", "parameters"]),
      ),
    },
    input: Schemas_RegisterThingRequest,
    output: Schemas_RegisterThingResponseContent,
    errors: [
      ioTErrorConflictingResourceUpdateException,
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceRegistrationFailureException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const rejectCertificateTransferOperation = () =>
  ({
    name: "RejectCertificateTransfer",
    method: "PATCH",
    path: "/reject-certificate-transfer/:certificateId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_RejectCertificateTransferRequest.mapFields(
        FxStruct_pick(["certificateId"]),
      ),
      payload: Schemas_RejectCertificateTransferRequest.mapFields(
        FxStruct_pick(["rejectReason"]),
      ),
    },
    input: Schemas_RejectCertificateTransferRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorTransferAlreadyCompletedException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const removeThingFromBillingGroupOperation = () =>
  ({
    name: "RemoveThingFromBillingGroup",
    method: "PUT",
    path: "/billing-groups/removeThingFromBillingGroup",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_RemoveThingFromBillingGroupRequest.mapFields(
        FxStruct_pick([
          "billingGroupArn",
          "thingArn",
          "billingGroupName",
          "thingName",
        ]),
      ),
    },
    input: Schemas_RemoveThingFromBillingGroupRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const removeThingFromThingGroupOperation = () =>
  ({
    name: "RemoveThingFromThingGroup",
    method: "PUT",
    path: "/thing-groups/removeThingFromThingGroup",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_RemoveThingFromThingGroupRequest.mapFields(
        FxStruct_pick([
          "thingArn",
          "thingName",
          "thingGroupArn",
          "thingGroupName",
        ]),
      ),
    },
    input: Schemas_RemoveThingFromThingGroupRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const replaceTopicRuleOperation = () =>
  ({
    name: "ReplaceTopicRule",
    method: "PATCH",
    path: "/rules/:ruleName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ReplaceTopicRuleRequest.mapFields(
        FxStruct_pick(["ruleName"]),
      ),
      payload: Schemas_ReplaceTopicRuleRequest.pipe(
        FxSchema_encodeTo(
          awsJsonPayloadText(
            Schemas_ReplaceTopicRuleRequest.fields.topicRulePayload,
          ),
          {
            encode: FxSchemaGetter_transform((value) => value.topicRulePayload),
            decode: FxSchemaGetter_forbidden(() => "Request encoder only"),
          },
        ),
        HttpApiSchema_asText({
          contentType: "application/json",
        }),
      ),
    },
    input: Schemas_ReplaceTopicRuleRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorConflictingResourceUpdateException,
      ioTErrorInternalException,
      ioTErrorInvalidRequestException,
      ioTErrorServiceUnavailableException,
      ioTErrorSqlParseException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const searchIndexOperation = () =>
  ({
    name: "SearchIndex",
    method: "POST",
    path: "/indices/search",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_SearchIndexRequest.mapFields(
        FxStruct_pick([
          "indexName",
          "nextToken",
          "maxResults",
          "queryString",
          "queryVersion",
        ]),
      ),
    },
    input: Schemas_SearchIndexRequest,
    output: Schemas_SearchIndexResponseContent,
    errors: [
      ioTErrorIndexNotReadyException,
      ioTErrorInternalFailureException,
      ioTErrorInvalidQueryException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const setDefaultAuthorizerOperation = () =>
  ({
    name: "SetDefaultAuthorizer",
    method: "POST",
    path: "/default-authorizer",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_SetDefaultAuthorizerRequest.mapFields(
        FxStruct_pick(["authorizerName"]),
      ),
    },
    input: Schemas_SetDefaultAuthorizerRequest,
    output: Schemas_SetDefaultAuthorizerResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceAlreadyExistsException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const setDefaultPolicyVersionOperation = () =>
  ({
    name: "SetDefaultPolicyVersion",
    method: "PATCH",
    path: "/policies/:policyName/version/:policyVersionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_SetDefaultPolicyVersionRequest.mapFields(
        FxStruct_pick(["policyName", "policyVersionId"]),
      ),
    },
    input: Schemas_SetDefaultPolicyVersionRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const setLoggingOptionsOperation = () =>
  ({
    name: "SetLoggingOptions",
    method: "POST",
    path: "/loggingOptions",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_SetLoggingOptionsRequest.pipe(
        FxSchema_encodeTo(
          awsJsonPayloadText(
            Schemas_SetLoggingOptionsRequest.fields.loggingOptionsPayload,
          ),
          {
            encode: FxSchemaGetter_transform(
              (value) => value.loggingOptionsPayload,
            ),
            decode: FxSchemaGetter_forbidden(() => "Request encoder only"),
          },
        ),
        HttpApiSchema_asText({
          contentType: "application/json",
        }),
      ),
    },
    input: Schemas_SetLoggingOptionsRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorInternalException,
      ioTErrorInvalidRequestException,
      ioTErrorServiceUnavailableException,
    ],
  }) as const;

const setV2LoggingLevelOperation = () =>
  ({
    name: "SetV2LoggingLevel",
    method: "POST",
    path: "/v2LoggingLevel",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_SetV2LoggingLevelRequest.mapFields(
        FxStruct_pick(["logTarget", "logLevel"]),
      ),
    },
    input: Schemas_SetV2LoggingLevelRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorInternalException,
      ioTErrorInvalidRequestException,
      ioTErrorLimitExceededException,
      ioTErrorNotConfiguredException,
      ioTErrorServiceUnavailableException,
    ],
  }) as const;

const setV2LoggingOptionsOperation = () =>
  ({
    name: "SetV2LoggingOptions",
    method: "POST",
    path: "/v2LoggingOptions",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_SetV2LoggingOptionsRequest.mapFields(
        FxStruct_pick([
          "eventConfigurations",
          "roleArn",
          "disableAllLogs",
          "defaultLogLevel",
        ]),
      ),
    },
    input: Schemas_SetV2LoggingOptionsRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorInternalException,
      ioTErrorInvalidRequestException,
      ioTErrorServiceUnavailableException,
    ],
  }) as const;

const startAuditMitigationActionsTaskOperation = () =>
  ({
    name: "StartAuditMitigationActionsTask",
    method: "POST",
    path: "/audit/mitigationactions/tasks/:taskId",
    idempotencyTokens: ["clientRequestToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StartAuditMitigationActionsTaskRequest.mapFields(
        FxStruct_pick(["taskId"]),
      ),
      payload: Schemas_StartAuditMitigationActionsTaskRequest.mapFields(
        FxStruct_pick([
          "clientRequestToken",
          "auditCheckToActionsMapping",
          "target",
        ]),
      ),
    },
    input: Schemas_StartAuditMitigationActionsTaskRequest,
    output: Schemas_StartAuditMitigationActionsTaskResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorLimitExceededException,
      ioTErrorTaskAlreadyExistsException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const startDetectMitigationActionsTaskOperation = () =>
  ({
    name: "StartDetectMitigationActionsTask",
    method: "PUT",
    path: "/detect/mitigationactions/tasks/:taskId",
    idempotencyTokens: ["clientRequestToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StartDetectMitigationActionsTaskRequest.mapFields(
        FxStruct_pick(["taskId"]),
      ),
      payload: Schemas_StartDetectMitigationActionsTaskRequest.mapFields(
        FxStruct_pick([
          "violationEventOccurrenceRange",
          "clientRequestToken",
          "includeOnlyActiveViolations",
          "actions",
          "target",
          "includeSuppressedAlerts",
        ]),
      ),
    },
    input: Schemas_StartDetectMitigationActionsTaskRequest,
    output: Schemas_StartDetectMitigationActionsTaskResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorLimitExceededException,
      ioTErrorTaskAlreadyExistsException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const startOnDemandAuditTaskOperation = () =>
  ({
    name: "StartOnDemandAuditTask",
    method: "POST",
    path: "/audit/tasks",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_StartOnDemandAuditTaskRequest.mapFields(
        FxStruct_pick(["targetCheckNames"]),
      ),
    },
    input: Schemas_StartOnDemandAuditTaskRequest,
    output: Schemas_StartOnDemandAuditTaskResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorLimitExceededException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const startThingRegistrationTaskOperation = () =>
  ({
    name: "StartThingRegistrationTask",
    method: "POST",
    path: "/thing-registration-tasks",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_StartThingRegistrationTaskRequest.mapFields(
        FxStruct_pick([
          "roleArn",
          "templateBody",
          "inputFileBucket",
          "inputFileKey",
        ]),
      ),
    },
    input: Schemas_StartThingRegistrationTaskRequest,
    output: Schemas_StartThingRegistrationTaskResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const stopThingRegistrationTaskOperation = () =>
  ({
    name: "StopThingRegistrationTask",
    method: "PUT",
    path: "/thing-registration-tasks/:taskId/cancel",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StopThingRegistrationTaskRequest.mapFields(
        FxStruct_pick(["taskId"]),
      ),
    },
    input: Schemas_StopThingRegistrationTaskRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tags",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["resourceArn", "tags"]),
      ),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorLimitExceededException,
      ioTErrorResourceNotFoundException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const testAuthorizationOperation = () =>
  ({
    name: "TestAuthorization",
    method: "POST",
    path: "/test-authorization",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_TestAuthorizationRequest.mapFields(
        FxStruct_pick(["clientId"]),
      ),
      payload: Schemas_TestAuthorizationRequest.mapFields(
        FxStruct_pick([
          "principal",
          "cognitoIdentityPoolId",
          "policyNamesToAdd",
          "authInfos",
          "policyNamesToSkip",
        ]),
      ),
    },
    input: Schemas_TestAuthorizationRequest,
    output: Schemas_TestAuthorizationResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorLimitExceededException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const testInvokeAuthorizerOperation = () =>
  ({
    name: "TestInvokeAuthorizer",
    method: "POST",
    path: "/authorizer/:authorizerName/test",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_TestInvokeAuthorizerRequest.mapFields(
        FxStruct_pick(["authorizerName"]),
      ),
      payload: Schemas_TestInvokeAuthorizerRequest.mapFields(
        FxStruct_pick([
          "httpContext",
          "tokenSignature",
          "tlsContext",
          "mqttContext",
          "token",
        ]),
      ),
    },
    input: Schemas_TestInvokeAuthorizerRequest,
    output: Schemas_TestInvokeAuthorizerResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorInvalidResponseException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const transferCertificateOperation = () =>
  ({
    name: "TransferCertificate",
    method: "PATCH",
    path: "/transfer-certificate/:certificateId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_TransferCertificateRequest.mapFields(
        FxStruct_pick(["certificateId"]),
      ),
      query: Schemas_TransferCertificateRequest.mapFields(
        FxStruct_pick(["targetAwsAccount"]),
      ),
      payload: Schemas_TransferCertificateRequest.mapFields(
        FxStruct_pick(["transferMessage"]),
      ),
    },
    input: Schemas_TransferCertificateRequest,
    output: Schemas_TransferCertificateResponseContent,
    errors: [
      ioTErrorCertificateStateException,
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorTransferConflictException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/untag",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["tagKeys", "resourceArn"]),
      ),
    },
    input: Schemas_UntagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const updateAccountAuditConfigurationOperation = () =>
  ({
    name: "UpdateAccountAuditConfiguration",
    method: "PATCH",
    path: "/audit/configuration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateAccountAuditConfigurationRequest.mapFields(
        FxStruct_pick([
          "roleArn",
          "auditCheckConfigurations",
          "auditNotificationTargetConfigurations",
        ]),
      ),
    },
    input: Schemas_UpdateAccountAuditConfigurationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const updateAuditSuppressionOperation = () =>
  ({
    name: "UpdateAuditSuppression",
    method: "PATCH",
    path: "/audit/suppressions/update",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateAuditSuppressionRequest.mapFields(
        FxStruct_pick([
          "resourceIdentifier",
          "suppressIndefinitely",
          "description",
          "checkName",
          "expirationDate",
        ]),
      ),
    },
    input: Schemas_UpdateAuditSuppressionRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const updateAuthorizerOperation = () =>
  ({
    name: "UpdateAuthorizer",
    method: "PUT",
    path: "/authorizer/:authorizerName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateAuthorizerRequest.mapFields(
        FxStruct_pick(["authorizerName"]),
      ),
      payload: Schemas_UpdateAuthorizerRequest.mapFields(
        FxStruct_pick([
          "tokenSigningPublicKeys",
          "tokenKeyName",
          "authorizerFunctionArn",
          "enableCachingForHttp",
          "status",
        ]),
      ),
    },
    input: Schemas_UpdateAuthorizerRequest,
    output: Schemas_UpdateAuthorizerResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorLimitExceededException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const updateBillingGroupOperation = () =>
  ({
    name: "UpdateBillingGroup",
    method: "PATCH",
    path: "/billing-groups/:billingGroupName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateBillingGroupRequest.mapFields(
        FxStruct_pick(["billingGroupName"]),
      ),
      payload: Schemas_UpdateBillingGroupRequest.mapFields(
        FxStruct_pick(["billingGroupProperties", "expectedVersion"]),
      ),
    },
    input: Schemas_UpdateBillingGroupRequest,
    output: Schemas_UpdateBillingGroupResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorThrottlingException,
      ioTErrorVersionConflictException,
    ],
  }) as const;

const updateCACertificateOperation = () =>
  ({
    name: "UpdateCACertificate",
    method: "PUT",
    path: "/cacertificate/:certificateId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateCACertificateRequest.mapFields(
        FxStruct_pick(["certificateId"]),
      ),
      query: Schemas_UpdateCACertificateRequest.mapFields(
        FxStruct_pick(["newAutoRegistrationStatus", "newStatus"]),
      ),
      payload: Schemas_UpdateCACertificateRequest.mapFields(
        FxStruct_pick(["registrationConfig", "removeAutoRegistration"]),
      ),
    },
    input: Schemas_UpdateCACertificateRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const updateCertificateOperation = () =>
  ({
    name: "UpdateCertificate",
    method: "PUT",
    path: "/certificates/:certificateId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateCertificateRequest.mapFields(
        FxStruct_pick(["certificateId"]),
      ),
      query: Schemas_UpdateCertificateRequest.mapFields(
        FxStruct_pick(["newStatus"]),
      ),
    },
    input: Schemas_UpdateCertificateRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorCertificateStateException,
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const updateCertificateProviderOperation = () =>
  ({
    name: "UpdateCertificateProvider",
    method: "PUT",
    path: "/certificate-providers/:certificateProviderName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateCertificateProviderRequest.mapFields(
        FxStruct_pick(["certificateProviderName"]),
      ),
      payload: Schemas_UpdateCertificateProviderRequest.mapFields(
        FxStruct_pick(["lambdaFunctionArn", "accountDefaultForOperations"]),
      ),
    },
    input: Schemas_UpdateCertificateProviderRequest,
    output: Schemas_UpdateCertificateProviderResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const updateCommandOperation = () =>
  ({
    name: "UpdateCommand",
    method: "PATCH",
    path: "/commands/:commandId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateCommandRequest.mapFields(
        FxStruct_pick(["commandId"]),
      ),
      payload: Schemas_UpdateCommandRequest.mapFields(
        FxStruct_pick(["displayName", "deprecated", "description"]),
      ),
    },
    input: Schemas_UpdateCommandRequest,
    output: Schemas_UpdateCommandResponseContent,
    errors: [
      ioTErrorConflictException,
      ioTErrorInternalServerException,
      ioTErrorResourceNotFoundException,
      ioTErrorThrottlingException,
      ioTErrorValidationException,
    ],
  }) as const;

const updateCustomMetricOperation = () =>
  ({
    name: "UpdateCustomMetric",
    method: "PATCH",
    path: "/custom-metric/:metricName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateCustomMetricRequest.mapFields(
        FxStruct_pick(["metricName"]),
      ),
      payload: Schemas_UpdateCustomMetricRequest.mapFields(
        FxStruct_pick(["displayName"]),
      ),
    },
    input: Schemas_UpdateCustomMetricRequest,
    output: Schemas_UpdateCustomMetricResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const updateDimensionOperation = () =>
  ({
    name: "UpdateDimension",
    method: "PATCH",
    path: "/dimensions/:name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateDimensionRequest.mapFields(FxStruct_pick(["name"])),
      payload: Schemas_UpdateDimensionRequest.mapFields(
        FxStruct_pick(["stringValues"]),
      ),
    },
    input: Schemas_UpdateDimensionRequest,
    output: Schemas_UpdateDimensionResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const updateDomainConfigurationOperation = () =>
  ({
    name: "UpdateDomainConfiguration",
    method: "PUT",
    path: "/domainConfigurations/:domainConfigurationName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateDomainConfigurationRequest.mapFields(
        FxStruct_pick(["domainConfigurationName"]),
      ),
      payload: Schemas_UpdateDomainConfigurationRequest.mapFields(
        FxStruct_pick([
          "clientCertificateConfig",
          "serverCertificateConfig",
          "removeAuthorizerConfig",
          "authorizerConfig",
          "authenticationType",
          "applicationProtocol",
          "domainConfigurationStatus",
          "tlsConfig",
        ]),
      ),
    },
    input: Schemas_UpdateDomainConfigurationRequest,
    output: Schemas_UpdateDomainConfigurationResponseContent,
    errors: [
      ioTErrorCertificateValidationException,
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const updateDynamicThingGroupOperation = () =>
  ({
    name: "UpdateDynamicThingGroup",
    method: "PATCH",
    path: "/dynamic-thing-groups/:thingGroupName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateDynamicThingGroupRequest.mapFields(
        FxStruct_pick(["thingGroupName"]),
      ),
      payload: Schemas_UpdateDynamicThingGroupRequest.mapFields(
        FxStruct_pick([
          "indexName",
          "thingGroupProperties",
          "expectedVersion",
          "queryString",
          "queryVersion",
        ]),
      ),
    },
    input: Schemas_UpdateDynamicThingGroupRequest,
    output: Schemas_UpdateDynamicThingGroupResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidQueryException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorThrottlingException,
      ioTErrorVersionConflictException,
    ],
  }) as const;

const updateEncryptionConfigurationOperation = () =>
  ({
    name: "UpdateEncryptionConfiguration",
    method: "PATCH",
    path: "/encryption-configuration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateEncryptionConfigurationRequest.mapFields(
        FxStruct_pick(["kmsAccessRoleArn", "kmsKeyArn", "encryptionType"]),
      ),
    },
    input: Schemas_UpdateEncryptionConfigurationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const updateEventConfigurationsOperation = () =>
  ({
    name: "UpdateEventConfigurations",
    method: "PATCH",
    path: "/event-configurations",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateEventConfigurationsRequest.mapFields(
        FxStruct_pick(["eventConfigurations"]),
      ),
    },
    input: Schemas_UpdateEventConfigurationsRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const updateFleetMetricOperation = () =>
  ({
    name: "UpdateFleetMetric",
    method: "PATCH",
    path: "/fleet-metric/:metricName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateFleetMetricRequest.mapFields(
        FxStruct_pick(["metricName"]),
      ),
      payload: Schemas_UpdateFleetMetricRequest.mapFields(
        FxStruct_pick([
          "aggregationType",
          "period",
          "unit",
          "indexName",
          "description",
          "aggregationField",
          "expectedVersion",
          "queryString",
          "queryVersion",
        ]),
      ),
    },
    input: Schemas_UpdateFleetMetricRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorIndexNotReadyException,
      ioTErrorInternalFailureException,
      ioTErrorInvalidAggregationException,
      ioTErrorInvalidQueryException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
      ioTErrorVersionConflictException,
    ],
  }) as const;

const updateIndexingConfigurationOperation = () =>
  ({
    name: "UpdateIndexingConfiguration",
    method: "POST",
    path: "/indexing/config",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateIndexingConfigurationRequest.mapFields(
        FxStruct_pick([
          "thingGroupIndexingConfiguration",
          "thingIndexingConfiguration",
        ]),
      ),
    },
    input: Schemas_UpdateIndexingConfigurationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const updateJobOperation = () =>
  ({
    name: "UpdateJob",
    method: "PATCH",
    path: "/jobs/:jobId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateJobRequest.mapFields(FxStruct_pick(["jobId"])),
      query: Schemas_UpdateJobRequest.mapFields(FxStruct_pick(["namespaceId"])),
      payload: Schemas_UpdateJobRequest.mapFields(
        FxStruct_pick([
          "timeoutConfig",
          "jobExecutionsRolloutConfig",
          "description",
          "presignedUrlConfig",
          "jobExecutionsRetryConfig",
          "abortConfig",
        ]),
      ),
    },
    input: Schemas_UpdateJobRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const updateMitigationActionOperation = () =>
  ({
    name: "UpdateMitigationAction",
    method: "PATCH",
    path: "/mitigationactions/actions/:actionName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateMitigationActionRequest.mapFields(
        FxStruct_pick(["actionName"]),
      ),
      payload: Schemas_UpdateMitigationActionRequest.mapFields(
        FxStruct_pick(["actionParams", "roleArn"]),
      ),
    },
    input: Schemas_UpdateMitigationActionRequest,
    output: Schemas_UpdateMitigationActionResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const updatePackageOperation = () =>
  ({
    name: "UpdatePackage",
    method: "PATCH",
    path: "/packages/:packageName",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdatePackageRequest.mapFields(
        FxStruct_pick(["packageName"]),
      ),
      query: Schemas_UpdatePackageRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ),
      payload: Schemas_UpdatePackageRequest.mapFields(
        FxStruct_pick([
          "unsetDefaultVersion",
          "description",
          "defaultVersionName",
        ]),
      ),
    },
    input: Schemas_UpdatePackageRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorConflictException,
      ioTErrorInternalServerException,
      ioTErrorResourceNotFoundException,
      ioTErrorThrottlingException,
      ioTErrorValidationException,
    ],
  }) as const;

const updatePackageConfigurationOperation = () =>
  ({
    name: "UpdatePackageConfiguration",
    method: "PATCH",
    path: "/package-configuration",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_UpdatePackageConfigurationRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ),
      payload: Schemas_UpdatePackageConfigurationRequest.mapFields(
        FxStruct_pick(["versionUpdateByJobsConfig"]),
      ),
    },
    input: Schemas_UpdatePackageConfigurationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorConflictException,
      ioTErrorInternalServerException,
      ioTErrorThrottlingException,
      ioTErrorValidationException,
    ],
  }) as const;

const updatePackageVersionOperation = () =>
  ({
    name: "UpdatePackageVersion",
    method: "PATCH",
    path: "/packages/:packageName/versions/:versionName",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdatePackageVersionRequest.mapFields(
        FxStruct_pick(["packageName", "versionName"]),
      ),
      query: Schemas_UpdatePackageVersionRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ),
      payload: Schemas_UpdatePackageVersionRequest.mapFields(
        FxStruct_pick([
          "artifact",
          "recipe",
          "description",
          "action",
          "attributes",
        ]),
      ),
    },
    input: Schemas_UpdatePackageVersionRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorConflictException,
      ioTErrorInternalServerException,
      ioTErrorResourceNotFoundException,
      ioTErrorThrottlingException,
      ioTErrorValidationException,
    ],
  }) as const;

const updateProvisioningTemplateOperation = () =>
  ({
    name: "UpdateProvisioningTemplate",
    method: "PATCH",
    path: "/provisioning-templates/:templateName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateProvisioningTemplateRequest.mapFields(
        FxStruct_pick(["templateName"]),
      ),
      payload: Schemas_UpdateProvisioningTemplateRequest.mapFields(
        FxStruct_pick([
          "removePreProvisioningHook",
          "provisioningRoleArn",
          "defaultVersionId",
          "preProvisioningHook",
          "description",
          "enabled",
        ]),
      ),
    },
    input: Schemas_UpdateProvisioningTemplateRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorConflictingResourceUpdateException,
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const updateRoleAliasOperation = () =>
  ({
    name: "UpdateRoleAlias",
    method: "PUT",
    path: "/role-aliases/:roleAlias",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateRoleAliasRequest.mapFields(
        FxStruct_pick(["roleAlias"]),
      ),
      payload: Schemas_UpdateRoleAliasRequest.mapFields(
        FxStruct_pick(["roleArn", "credentialDurationSeconds"]),
      ),
    },
    input: Schemas_UpdateRoleAliasRequest,
    output: Schemas_UpdateRoleAliasResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const updateScheduledAuditOperation = () =>
  ({
    name: "UpdateScheduledAudit",
    method: "PATCH",
    path: "/audit/scheduledaudits/:scheduledAuditName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateScheduledAuditRequest.mapFields(
        FxStruct_pick(["scheduledAuditName"]),
      ),
      payload: Schemas_UpdateScheduledAuditRequest.mapFields(
        FxStruct_pick([
          "targetCheckNames",
          "dayOfWeek",
          "dayOfMonth",
          "frequency",
        ]),
      ),
    },
    input: Schemas_UpdateScheduledAuditRequest,
    output: Schemas_UpdateScheduledAuditResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const updateSecurityProfileOperation = () =>
  ({
    name: "UpdateSecurityProfile",
    method: "PATCH",
    path: "/security-profiles/:securityProfileName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateSecurityProfileRequest.mapFields(
        FxStruct_pick(["securityProfileName"]),
      ),
      query: Schemas_UpdateSecurityProfileRequest.mapFields(
        FxStruct_pick(["expectedVersion"]),
      ),
      payload: Schemas_UpdateSecurityProfileRequest.mapFields(
        FxStruct_pick([
          "deleteMetricsExportConfig",
          "deleteBehaviors",
          "additionalMetricsToRetain",
          "securityProfileDescription",
          "behaviors",
          "additionalMetricsToRetainV2",
          "deleteAlertTargets",
          "alertTargets",
          "deleteAdditionalMetricsToRetain",
          "metricsExportConfig",
        ]),
      ),
    },
    input: Schemas_UpdateSecurityProfileRequest,
    output: Schemas_UpdateSecurityProfileResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorThrottlingException,
      ioTErrorVersionConflictException,
    ],
  }) as const;

const updateStreamOperation = () =>
  ({
    name: "UpdateStream",
    method: "PUT",
    path: "/streams/:streamId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateStreamRequest.mapFields(
        FxStruct_pick(["streamId"]),
      ),
      payload: Schemas_UpdateStreamRequest.mapFields(
        FxStruct_pick(["roleArn", "description", "files"]),
      ),
    },
    input: Schemas_UpdateStreamRequest,
    output: Schemas_UpdateStreamResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorLimitExceededException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const updateThingOperation = () =>
  ({
    name: "UpdateThing",
    method: "PATCH",
    path: "/things/:thingName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateThingRequest.mapFields(
        FxStruct_pick(["thingName"]),
      ),
      payload: Schemas_UpdateThingRequest.mapFields(
        FxStruct_pick([
          "attributePayload",
          "thingTypeName",
          "expectedVersion",
          "removeThingType",
        ]),
      ),
    },
    input: Schemas_UpdateThingRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
      ioTErrorVersionConflictException,
    ],
  }) as const;

const updateThingGroupOperation = () =>
  ({
    name: "UpdateThingGroup",
    method: "PATCH",
    path: "/thing-groups/:thingGroupName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateThingGroupRequest.mapFields(
        FxStruct_pick(["thingGroupName"]),
      ),
      payload: Schemas_UpdateThingGroupRequest.mapFields(
        FxStruct_pick(["thingGroupProperties", "expectedVersion"]),
      ),
    },
    input: Schemas_UpdateThingGroupRequest,
    output: Schemas_UpdateThingGroupResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorThrottlingException,
      ioTErrorVersionConflictException,
    ],
  }) as const;

const updateThingGroupsForThingOperation = () =>
  ({
    name: "UpdateThingGroupsForThing",
    method: "PUT",
    path: "/thing-groups/updateThingGroupsForThing",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateThingGroupsForThingRequest.mapFields(
        FxStruct_pick([
          "thingGroupsToRemove",
          "overrideDynamicGroups",
          "thingName",
          "thingGroupsToAdd",
        ]),
      ),
    },
    input: Schemas_UpdateThingGroupsForThingRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorThrottlingException,
    ],
  }) as const;

const updateThingTypeOperation = () =>
  ({
    name: "UpdateThingType",
    method: "PATCH",
    path: "/thing-types/:thingTypeName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateThingTypeRequest.mapFields(
        FxStruct_pick(["thingTypeName"]),
      ),
      payload: Schemas_UpdateThingTypeRequest.mapFields(
        FxStruct_pick(["thingTypeProperties"]),
      ),
    },
    input: Schemas_UpdateThingTypeRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorResourceNotFoundException,
      ioTErrorServiceUnavailableException,
      ioTErrorThrottlingException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const updateTopicRuleDestinationOperation = () =>
  ({
    name: "UpdateTopicRuleDestination",
    method: "PATCH",
    path: "/destinations",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateTopicRuleDestinationRequest.mapFields(
        FxStruct_pick(["arn", "status"]),
      ),
    },
    input: Schemas_UpdateTopicRuleDestinationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTErrorConflictingResourceUpdateException,
      ioTErrorInternalException,
      ioTErrorInvalidRequestException,
      ioTErrorServiceUnavailableException,
      ioTErrorUnauthorizedException,
    ],
  }) as const;

const validateSecurityProfileBehaviorsOperation = () =>
  ({
    name: "ValidateSecurityProfileBehaviors",
    method: "POST",
    path: "/security-profile-behaviors/validate",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ValidateSecurityProfileBehaviorsRequest.mapFields(
        FxStruct_pick(["behaviors"]),
      ),
    },
    input: Schemas_ValidateSecurityProfileBehaviorsRequest,
    output: Schemas_ValidateSecurityProfileBehaviorsResponseContent,
    errors: [
      ioTErrorInternalFailureException,
      ioTErrorInvalidRequestException,
      ioTErrorThrottlingException,
    ],
  }) as const;

/** Accepts a pending certificate transfer. The default state of the certificate is INACTIVE. Success means AWS accepted the request. */
export const makeAcceptCertificateTransfer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(acceptCertificateTransferOperation()),
  );

/** Adds a thing to a billing group. Success means AWS accepted the request. */
export const makeAddThingToBillingGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(addThingToBillingGroupOperation()),
  );

/** Adds a thing to a thing group. Success means AWS accepted the request. */
export const makeAddThingToThingGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(addThingToThingGroupOperation()),
  );

/** Associates the selected software bill of materials (SBOM) with a specific software package version. */
export const makeAssociateSbomWithPackageVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(associateSbomWithPackageVersionOperation()),
  );

/** Associates a group with a continuous job. The following criteria must be met: */
export const makeAssociateTargetsWithJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(associateTargetsWithJobOperation()),
  );

/** Attaches the specified policy to the specified principal (certificate or other credential). Success means AWS accepted the request. */
export const makeAttachPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(attachPolicyOperation()),
  );

/** Attaches the specified policy to the specified principal (certificate or other credential). Success means AWS accepted the request. */
export const makeAttachPrincipalPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(attachPrincipalPolicyOperation()),
  );

/** The IoT Device Defender detect feature will no longer be available to new customers starting August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026. To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect feature availability change in the IoT Device Defender Developer Guide. There is no change to IoT Device Defender audit availability. Success means AWS accepted the request. */
export const makeAttachSecurityProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(attachSecurityProfileOperation()),
  );

/** Attaches the specified principal to the specified thing. A principal can be X.509 certificates, Amazon Cognito identities or federated identities. Success means AWS accepted the request. */
export const makeAttachThingPrincipal = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(attachThingPrincipalOperation()),
  );

/** Cancels a mitigation action task that is in progress. If the task is not in progress, an InvalidRequestException occurs. Success means AWS accepted the request. */
export const makeCancelAuditMitigationActionsTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(cancelAuditMitigationActionsTaskOperation()),
  );

/** Cancels an audit that is in progress. The audit can be either scheduled or on demand. If the audit isn't in progress, an "InvalidRequestException" occurs. Success means AWS accepted the request. */
export const makeCancelAuditTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(cancelAuditTaskOperation()),
  );

/** Cancels a pending transfer for the specified certificate. Success means AWS accepted the request. */
export const makeCancelCertificateTransfer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(cancelCertificateTransferOperation()),
  );

/** The IoT Device Defender detect feature will no longer be available to new customers starting August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026. To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect feature availability change in the IoT Device Defender Developer Guide. There is no change to IoT Device Defender audit availability. Success means AWS accepted the request. */
export const makeCancelDetectMitigationActionsTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(cancelDetectMitigationActionsTaskOperation()),
  );

/** Cancels a job. */
export const makeCancelJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(cancelJobOperation()),
  );

/** Cancels the execution of a job for a given thing. Success means AWS accepted the request. */
export const makeCancelJobExecution = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(cancelJobExecutionOperation()),
  );

/** Clears the default authorizer. Success means AWS accepted the request. */
export const makeClearDefaultAuthorizer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(clearDefaultAuthorizerOperation()),
  );

/** Confirms a topic rule destination. When you create a rule requiring a destination, IoT sends a confirmation message to the endpoint or base address you specify. The message includes a token which you pass back when calling ConfirmTopicRuleDestination to confirm that you own or have access to the endpoint. Success means AWS accepted the request. */
export const makeConfirmTopicRuleDestination = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(confirmTopicRuleDestinationOperation()),
  );

/** Creates a Device Defender audit suppression. Success means AWS accepted the request. */
export const makeCreateAuditSuppression = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(createAuditSuppressionOperation()),
  );

/** Creates an authorizer. */
export const makeCreateAuthorizer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(createAuthorizerOperation()),
  );

/** Creates a billing group. If this call is made multiple times using the same billing group name and configuration, the call will succeed. If this call is made with the same billing group name but different configuration a ResourceAlreadyExistsException is thrown. */
export const makeCreateBillingGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(createBillingGroupOperation()),
  );

/** Creates an X.509 certificate using the specified certificate signing request. */
export const makeCreateCertificateFromCsr = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(createCertificateFromCsrOperation()),
  );

/** Creates an Amazon Web Services IoT Core certificate provider. You can use Amazon Web Services IoT Core certificate provider to customize how to sign a certificate signing request (CSR) in IoT fleet provisioning. For more information, see Customizing certificate signing using Amazon Web Services IoT Core certificate provider from Amazon Web Services IoT Core Developer Guide. */
export const makeCreateCertificateProvider = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(createCertificateProviderOperation()),
  );

/** Creates a command. A command contains reusable configurations that can be applied before they are sent to the devices. */
export const makeCreateCommand = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(createCommandOperation()),
  );

/** The IoT Device Defender detect feature will no longer be available to new customers starting August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026. To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect feature availability change in the IoT Device Defender Developer Guide. There is no change to IoT Device Defender audit availability. */
export const makeCreateCustomMetric = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(createCustomMetricOperation()),
  );

/** The IoT Device Defender detect feature will no longer be available to new customers starting August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026. To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect feature availability change in the IoT Device Defender Developer Guide. There is no change to IoT Device Defender audit availability. */
export const makeCreateDimension = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(createDimensionOperation()),
  );

/** Creates a domain configuration. */
export const makeCreateDomainConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(createDomainConfigurationOperation()),
  );

/** Creates a dynamic thing group. */
export const makeCreateDynamicThingGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(createDynamicThingGroupOperation()),
  );

/** Creates a fleet metric. */
export const makeCreateFleetMetric = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(createFleetMetricOperation()),
  );

/** Creates a job. */
export const makeCreateJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(createJobOperation()),
  );

/** Creates a job template. */
export const makeCreateJobTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(createJobTemplateOperation()),
  );

/** Creates a 2048-bit RSA key pair and issues an X.509 certificate using the issued public key. You can also call CreateKeysAndCertificate over MQTT from a device, for more information, see Provisioning MQTT API. */
export const makeCreateKeysAndCertificate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(createKeysAndCertificateOperation()),
  );

/** Defines an action that can be applied to audit findings by using StartAuditMitigationActionsTask. Only certain types of mitigation actions can be applied to specific check names. For more information, see Mitigation actions. Each mitigation action can apply only one type of change. */
export const makeCreateMitigationAction = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(createMitigationActionOperation()),
  );

/** Creates an IoT OTA update on a target group of things or groups. */
export const makeCreateOTAUpdate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(createOTAUpdateOperation()),
  );

/** Creates an IoT software package that can be deployed to your fleet. */
export const makeCreatePackage = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(createPackageOperation()),
  );

/** Creates a new version for an existing IoT software package. */
export const makeCreatePackageVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(createPackageVersionOperation()),
  );

/** Creates an IoT policy. */
export const makeCreatePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(createPolicyOperation()),
  );

/** Creates a new version of the specified IoT policy. To update a policy, create a new policy version. A managed policy can have up to five versions. If the policy has five versions, you must use DeletePolicyVersion to delete an existing version before you create a new one. */
export const makeCreatePolicyVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(createPolicyVersionOperation()),
  );

/** Creates a provisioning claim. */
export const makeCreateProvisioningClaim = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(createProvisioningClaimOperation()),
  );

/** Creates a provisioning template. */
export const makeCreateProvisioningTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(createProvisioningTemplateOperation()),
  );

/** Creates a new version of a provisioning template. */
export const makeCreateProvisioningTemplateVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(createProvisioningTemplateVersionOperation()),
  );

/** Creates a role alias. */
export const makeCreateRoleAlias = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(createRoleAliasOperation()),
  );

/** Creates a scheduled audit that is run at a specified time interval. */
export const makeCreateScheduledAudit = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(createScheduledAuditOperation()),
  );

/** The IoT Device Defender detect feature will no longer be available to new customers starting August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026. To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect feature availability change in the IoT Device Defender Developer Guide. There is no change to IoT Device Defender audit availability. */
export const makeCreateSecurityProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(createSecurityProfileOperation()),
  );

/** Creates a stream for delivering one or more large files in chunks over MQTT. A stream transports data bytes in chunks or blocks packaged as MQTT messages from a source like S3. You can have one or more files associated with a stream. */
export const makeCreateStream = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(createStreamOperation()),
  );

/** Creates a thing record in the registry. If this call is made multiple times using the same thing name and configuration, the call will succeed. If this call is made with the same thing name but different configuration a ResourceAlreadyExistsException is thrown. */
export const makeCreateThing = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(createThingOperation()),
  );

/** Create a thing group. */
export const makeCreateThingGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(createThingGroupOperation()),
  );

/** Creates a new thing type. If this call is made multiple times using the same thing type name and configuration, the call will succeed. If this call is made with the same thing type name but different configuration a ResourceAlreadyExistsException is thrown. */
export const makeCreateThingType = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(createThingTypeOperation()),
  );

/** Creates a rule. Creating rules is an administrator-level action. Any user who has permission to create rules will be able to access data processed by the rule. Success means AWS accepted the request. */
export const makeCreateTopicRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(createTopicRuleOperation()),
  );

/** Creates a topic rule destination. The destination must be confirmed prior to use. */
export const makeCreateTopicRuleDestination = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(createTopicRuleDestinationOperation()),
  );

/** Restores the default settings for Device Defender audits for this account. Any configuration data you entered is deleted and all audit checks are reset to disabled. Success means AWS accepted the request. */
export const makeDeleteAccountAuditConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(deleteAccountAuditConfigurationOperation()),
  );

/** Deletes a Device Defender audit suppression. Success means AWS accepted the request. */
export const makeDeleteAuditSuppression = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(deleteAuditSuppressionOperation()),
  );

/** Deletes an authorizer. Success means AWS accepted the request. */
export const makeDeleteAuthorizer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(deleteAuthorizerOperation()),
  );

/** Deletes the billing group. Success means AWS accepted the request. */
export const makeDeleteBillingGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(deleteBillingGroupOperation()),
  );

/** Deletes a registered CA certificate. Success means AWS accepted the request. */
export const makeDeleteCACertificate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(deleteCACertificateOperation()),
  );

/** Deletes the specified certificate. Success means AWS accepted the request. */
export const makeDeleteCertificate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(deleteCertificateOperation()),
  );

/** Deletes a certificate provider. Success means AWS accepted the request. */
export const makeDeleteCertificateProvider = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(deleteCertificateProviderOperation()),
  );

/** Delete a command resource. */
export const makeDeleteCommand = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(deleteCommandOperation()),
  );

/** Delete a command execution. Success means AWS accepted the request. */
export const makeDeleteCommandExecution = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(deleteCommandExecutionOperation()),
  );

/** The IoT Device Defender detect feature will no longer be available to new customers starting August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026. To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect feature availability change in the IoT Device Defender Developer Guide. There is no change to IoT Device Defender audit availability. Success means AWS accepted the request. */
export const makeDeleteCustomMetric = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(deleteCustomMetricOperation()),
  );

/** The IoT Device Defender detect feature will no longer be available to new customers starting August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026. To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect feature availability change in the IoT Device Defender Developer Guide. There is no change to IoT Device Defender audit availability. Success means AWS accepted the request. */
export const makeDeleteDimension = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(deleteDimensionOperation()),
  );

/** Deletes the specified domain configuration. Success means AWS accepted the request. */
export const makeDeleteDomainConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(deleteDomainConfigurationOperation()),
  );

/** Deletes a dynamic thing group. Success means AWS accepted the request. */
export const makeDeleteDynamicThingGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(deleteDynamicThingGroupOperation()),
  );

/** Deletes the specified fleet metric. Returns successfully with no error if the deletion is successful or you specify a fleet metric that doesn't exist. Success means AWS accepted the request. */
export const makeDeleteFleetMetric = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(deleteFleetMetricOperation()),
  );

/** Deletes a job and its related job executions. Success means AWS accepted the request. */
export const makeDeleteJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(deleteJobOperation()),
  );

/** Deletes a job execution. Success means AWS accepted the request. */
export const makeDeleteJobExecution = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(deleteJobExecutionOperation()),
  );

/** Deletes the specified job template. Success means AWS accepted the request. */
export const makeDeleteJobTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(deleteJobTemplateOperation()),
  );

/** Deletes a defined mitigation action from your Amazon Web Services accounts. Success means AWS accepted the request. */
export const makeDeleteMitigationAction = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(deleteMitigationActionOperation()),
  );

/** Delete an OTA update. Success means AWS accepted the request. */
export const makeDeleteOTAUpdate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(deleteOTAUpdateOperation()),
  );

/** Deletes a specific version from a software package. Success means AWS accepted the request. */
export const makeDeletePackage = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(deletePackageOperation()),
  );

/** Deletes a specific version from a software package. Success means AWS accepted the request. */
export const makeDeletePackageVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(deletePackageVersionOperation()),
  );

/** Deletes the specified policy. Success means AWS accepted the request. */
export const makeDeletePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(deletePolicyOperation()),
  );

/** Deletes the specified version of the specified policy. You cannot delete the default version of a policy using this action. To delete the default version of a policy, use DeletePolicy. To find out which version of a policy is marked as the default version, use ListPolicyVersions. Success means AWS accepted the request. */
export const makeDeletePolicyVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(deletePolicyVersionOperation()),
  );

/** Deletes a provisioning template. Success means AWS accepted the request. */
export const makeDeleteProvisioningTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(deleteProvisioningTemplateOperation()),
  );

/** Deletes a provisioning template version. Success means AWS accepted the request. */
export const makeDeleteProvisioningTemplateVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(deleteProvisioningTemplateVersionOperation()),
  );

/** Deletes a CA certificate registration code. Success means AWS accepted the request. */
export const makeDeleteRegistrationCode = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(deleteRegistrationCodeOperation()),
  );

/** Deletes a role alias Success means AWS accepted the request. */
export const makeDeleteRoleAlias = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(deleteRoleAliasOperation()),
  );

/** Deletes a scheduled audit. Success means AWS accepted the request. */
export const makeDeleteScheduledAudit = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(deleteScheduledAuditOperation()),
  );

/** The IoT Device Defender detect feature will no longer be available to new customers starting August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026. To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect feature availability change in the IoT Device Defender Developer Guide. There is no change to IoT Device Defender audit availability. Success means AWS accepted the request. */
export const makeDeleteSecurityProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(deleteSecurityProfileOperation()),
  );

/** Deletes a stream. Success means AWS accepted the request. */
export const makeDeleteStream = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(deleteStreamOperation()),
  );

/** Deletes the specified thing. Returns successfully with no error if the deletion is successful or you specify a thing that doesn't exist. Success means AWS accepted the request. */
export const makeDeleteThing = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(deleteThingOperation()),
  );

/** Deletes a thing group. Success means AWS accepted the request. */
export const makeDeleteThingGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(deleteThingGroupOperation()),
  );

/** Deletes the specified thing type. You cannot delete a thing type if it has things associated with it. To delete a thing type, first mark it as deprecated by calling DeprecateThingType, then remove any associated things by calling UpdateThing to change the thing type on any associated thing, and finally use DeleteThingType to delete the thing type. Success means AWS accepted the request. */
export const makeDeleteThingType = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(deleteThingTypeOperation()),
  );

/** Deletes the rule. Success means AWS accepted the request. */
export const makeDeleteTopicRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(deleteTopicRuleOperation()),
  );

/** Deletes a topic rule destination. Success means AWS accepted the request. */
export const makeDeleteTopicRuleDestination = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(deleteTopicRuleDestinationOperation()),
  );

/** Deletes a logging level. Success means AWS accepted the request. */
export const makeDeleteV2LoggingLevel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(deleteV2LoggingLevelOperation()),
  );

/** Deprecates a thing type. You can not associate new things with deprecated thing type. Success means AWS accepted the request. */
export const makeDeprecateThingType = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(deprecateThingTypeOperation()),
  );

/** Gets information about the Device Defender audit settings for this account. Settings include how audit notifications are sent and which audit checks are enabled or disabled. */
export const makeDescribeAccountAuditConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(describeAccountAuditConfigurationOperation()),
  );

/** Gets information about a single audit finding. Properties include the reason for noncompliance, the severity of the issue, and the start time when the audit that returned the finding. */
export const makeDescribeAuditFinding = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(describeAuditFindingOperation()),
  );

/** Gets information about an audit mitigation task that is used to apply mitigation actions to a set of audit findings. Properties include the actions being applied, the audit checks to which they're being applied, the task status, and aggregated task statistics. */
export const makeDescribeAuditMitigationActionsTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(
      describeAuditMitigationActionsTaskOperation(),
    ),
  );

/** Gets information about a Device Defender audit suppression. */
export const makeDescribeAuditSuppression = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(describeAuditSuppressionOperation()),
  );

/** Gets information about a Device Defender audit. */
export const makeDescribeAuditTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(describeAuditTaskOperation()),
  );

/** Describes an authorizer. */
export const makeDescribeAuthorizer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(describeAuthorizerOperation()),
  );

/** Returns information about a billing group. */
export const makeDescribeBillingGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(describeBillingGroupOperation()),
  );

/** Describes a registered CA certificate. */
export const makeDescribeCACertificate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(describeCACertificateOperation()),
  );

/** Gets information about the specified certificate. */
export const makeDescribeCertificate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(describeCertificateOperation()),
  );

/** Describes a certificate provider. */
export const makeDescribeCertificateProvider = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(describeCertificateProviderOperation()),
  );

/** The IoT Device Defender detect feature will no longer be available to new customers starting August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026. To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect feature availability change in the IoT Device Defender Developer Guide. There is no change to IoT Device Defender audit availability. */
export const makeDescribeCustomMetric = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(describeCustomMetricOperation()),
  );

/** Describes the default authorizer. */
export const makeDescribeDefaultAuthorizer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(describeDefaultAuthorizerOperation()),
  );

/** The IoT Device Defender detect feature will no longer be available to new customers starting August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026. To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect feature availability change in the IoT Device Defender Developer Guide. There is no change to IoT Device Defender audit availability. */
export const makeDescribeDetectMitigationActionsTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(
      describeDetectMitigationActionsTaskOperation(),
    ),
  );

/** The IoT Device Defender detect feature will no longer be available to new customers starting August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026. To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect feature availability change in the IoT Device Defender Developer Guide. There is no change to IoT Device Defender audit availability. */
export const makeDescribeDimension = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(describeDimensionOperation()),
  );

/** Gets summary information about a domain configuration. */
export const makeDescribeDomainConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(describeDomainConfigurationOperation()),
  );

/** Retrieves the encryption configuration for resources and data of your Amazon Web Services account in Amazon Web Services IoT Core. For more information, see Data encryption at rest in the Amazon Web Services IoT Core Developer Guide. */
export const makeDescribeEncryptionConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(describeEncryptionConfigurationOperation()),
  );

/** Returns or creates a unique endpoint specific to the Amazon Web Services account making the call. */
export const makeDescribeEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(describeEndpointOperation()),
  );

/** Describes event configurations. */
export const makeDescribeEventConfigurations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(describeEventConfigurationsOperation()),
  );

/** Gets information about the specified fleet metric. */
export const makeDescribeFleetMetric = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(describeFleetMetricOperation()),
  );

/** Describes a search index. */
export const makeDescribeIndex = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(describeIndexOperation()),
  );

/** Describes a job. */
export const makeDescribeJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(describeJobOperation()),
  );

/** Describes a job execution. */
export const makeDescribeJobExecution = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(describeJobExecutionOperation()),
  );

/** Returns information about a job template. */
export const makeDescribeJobTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(describeJobTemplateOperation()),
  );

/** View details of a managed job template. */
export const makeDescribeManagedJobTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(describeManagedJobTemplateOperation()),
  );

/** Gets information about a mitigation action. */
export const makeDescribeMitigationAction = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(describeMitigationActionOperation()),
  );

/** Returns information about a provisioning template. */
export const makeDescribeProvisioningTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(describeProvisioningTemplateOperation()),
  );

/** Returns information about a provisioning template version. */
export const makeDescribeProvisioningTemplateVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(
      describeProvisioningTemplateVersionOperation(),
    ),
  );

/** Describes a role alias. */
export const makeDescribeRoleAlias = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(describeRoleAliasOperation()),
  );

/** Gets information about a scheduled audit. */
export const makeDescribeScheduledAudit = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(describeScheduledAuditOperation()),
  );

/** The IoT Device Defender detect feature will no longer be available to new customers starting August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026. To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect feature availability change in the IoT Device Defender Developer Guide. There is no change to IoT Device Defender audit availability. */
export const makeDescribeSecurityProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(describeSecurityProfileOperation()),
  );

/** Gets information about a stream. */
export const makeDescribeStream = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(describeStreamOperation()),
  );

/** Gets information about the specified thing. */
export const makeDescribeThing = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(describeThingOperation()),
  );

/** Describe a thing group. */
export const makeDescribeThingGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(describeThingGroupOperation()),
  );

/** Describes a bulk thing provisioning task. */
export const makeDescribeThingRegistrationTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(describeThingRegistrationTaskOperation()),
  );

/** Gets information about the specified thing type. */
export const makeDescribeThingType = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(describeThingTypeOperation()),
  );

/** Detaches a policy from the specified target. Success means AWS accepted the request. */
export const makeDetachPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(detachPolicyOperation()),
  );

/** Removes the specified policy from the specified certificate. Success means AWS accepted the request. */
export const makeDetachPrincipalPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(detachPrincipalPolicyOperation()),
  );

/** The IoT Device Defender detect feature will no longer be available to new customers starting August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026. To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect feature availability change in the IoT Device Defender Developer Guide. There is no change to IoT Device Defender audit availability. Success means AWS accepted the request. */
export const makeDetachSecurityProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(detachSecurityProfileOperation()),
  );

/** Detaches the specified principal from the specified thing. A principal can be X.509 certificates, IAM users, groups, and roles, Amazon Cognito identities or federated identities. Success means AWS accepted the request. */
export const makeDetachThingPrincipal = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(detachThingPrincipalOperation()),
  );

/** Disables the rule. Success means AWS accepted the request. */
export const makeDisableTopicRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(disableTopicRuleOperation()),
  );

/** Disassociates the selected software bill of materials (SBOM) from a specific software package version. Success means AWS accepted the request. */
export const makeDisassociateSbomFromPackageVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(
      disassociateSbomFromPackageVersionOperation(),
    ),
  );

/** Enables the rule. Success means AWS accepted the request. */
export const makeEnableTopicRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(enableTopicRuleOperation()),
  );

/** The IoT Device Defender detect feature will no longer be available to new customers starting August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026. To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect feature availability change in the IoT Device Defender Developer Guide. There is no change to IoT Device Defender audit availability. This call returns one page. Use getBehaviorModelTrainingSummariesPages to read subsequent pages. */
export const makeGetBehaviorModelTrainingSummaries = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(getBehaviorModelTrainingSummariesOperation()),
  );

/** Aggregates on indexed data with search queries pertaining to particular fields. */
export const makeGetBucketsAggregation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(getBucketsAggregationOperation()),
  );

/** Returns the approximate count of unique values that match the query. */
export const makeGetCardinality = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(getCardinalityOperation()),
  );

/** Gets information about the specified command. */
export const makeGetCommand = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(getCommandOperation()),
  );

/** Gets information about the specific command execution on a single device. */
export const makeGetCommandExecution = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(getCommandExecutionOperation()),
  );

/** Gets a list of the policies that have an effect on the authorization behavior of the specified device when it connects to the IoT device gateway. */
export const makeGetEffectivePolicies = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(getEffectivePoliciesOperation()),
  );

/** Gets the indexing configuration. */
export const makeGetIndexingConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(getIndexingConfigurationOperation()),
  );

/** Gets a job document. */
export const makeGetJobDocument = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(getJobDocumentOperation()),
  );

/** Gets the logging options. */
export const makeGetLoggingOptions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(getLoggingOptionsOperation()),
  );

/** Gets an OTA update. */
export const makeGetOTAUpdate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(getOTAUpdateOperation()),
  );

/** Gets information about the specified software package. */
export const makeGetPackage = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(getPackageOperation()),
  );

/** Gets information about the specified software package's configuration. */
export const makeGetPackageConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(getPackageConfigurationOperation()),
  );

/** Gets information about the specified package version. */
export const makeGetPackageVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(getPackageVersionOperation()),
  );

/** Groups the aggregated values that match the query into percentile groupings. The default percentile groupings are: 1,5,25,50,75,95,99, although you can specify your own when you call GetPercentiles. This function returns a value for each percentile group specified (or the default percentile groupings). The percentile group "1" contains the aggregated field value that occurs in approximately one percent of the values that match the query. The percentile group "5" contains the aggregated field value that occurs in approximately five percent of the values that match the query, and so on. The result is an approximation, the more values that match the query, the more accurate the percentile values. */
export const makeGetPercentiles = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(getPercentilesOperation()),
  );

/** Gets information about the specified policy with the policy document of the default version. */
export const makeGetPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(getPolicyOperation()),
  );

/** Gets information about the specified policy version. */
export const makeGetPolicyVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(getPolicyVersionOperation()),
  );

/** Gets a registration code used to register a CA certificate with IoT. */
export const makeGetRegistrationCode = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(getRegistrationCodeOperation()),
  );

/** Returns the count, average, sum, minimum, maximum, sum of squares, variance, and standard deviation for the specified aggregated field. If the aggregation field is of type String, only the count statistic is returned. */
export const makeGetStatistics = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(getStatisticsOperation()),
  );

/** Retrieves the live connectivity status per device. If a device has never connected to IoT Core or was disconnected for more than 1 hour before fleet indexing's thingConnectivityIndexingMode was enabled, the response will have the connected field set to false with no additional session details. */
export const makeGetThingConnectivityData = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(getThingConnectivityDataOperation()),
  );

/** Gets information about the rule. */
export const makeGetTopicRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(getTopicRuleOperation()),
  );

/** Gets information about a topic rule destination. */
export const makeGetTopicRuleDestination = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(getTopicRuleDestinationOperation()),
  );

/** Gets the fine grained logging options. */
export const makeGetV2LoggingOptions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(getV2LoggingOptionsOperation()),
  );

/** The IoT Device Defender detect feature will no longer be available to new customers starting August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026. To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect feature availability change in the IoT Device Defender Developer Guide. There is no change to IoT Device Defender audit availability. This call returns one page. Use listActiveViolationsPages to read subsequent pages. */
export const makeListActiveViolations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(listActiveViolationsOperation()),
  );

/** Lists the policies attached to the specified thing group. This call returns one page. Use listAttachedPoliciesPages to read subsequent pages. */
export const makeListAttachedPolicies = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(listAttachedPoliciesOperation()),
  );

/** Lists the findings (results) of a Device Defender audit or of the audits performed during a specified time period. (Findings are retained for 90 days.) This call returns one page. Use listAuditFindingsPages to read subsequent pages. */
export const makeListAuditFindings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(listAuditFindingsOperation()),
  );

/** Gets the status of audit mitigation action tasks that were executed. This call returns one page. Use listAuditMitigationActionsExecutionsPages to read subsequent pages. */
export const makeListAuditMitigationActionsExecutions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(
      listAuditMitigationActionsExecutionsOperation(),
    ),
  );

/** Gets a list of audit mitigation action tasks that match the specified filters. This call returns one page. Use listAuditMitigationActionsTasksPages to read subsequent pages. */
export const makeListAuditMitigationActionsTasks = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(listAuditMitigationActionsTasksOperation()),
  );

/** Lists your Device Defender audit listings. This call returns one page. Use listAuditSuppressionsPages to read subsequent pages. */
export const makeListAuditSuppressions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(listAuditSuppressionsOperation()),
  );

/** Lists the Device Defender audits that have been performed during a given time period. This call returns one page. Use listAuditTasksPages to read subsequent pages. */
export const makeListAuditTasks = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(listAuditTasksOperation()),
  );

/** Lists the authorizers registered in your account. This call returns one page. Use listAuthorizersPages to read subsequent pages. */
export const makeListAuthorizers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(listAuthorizersOperation()),
  );

/** Lists the billing groups you have created. This call returns one page. Use listBillingGroupsPages to read subsequent pages. */
export const makeListBillingGroups = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(listBillingGroupsOperation()),
  );

/** Lists the CA certificates registered for your Amazon Web Services account. This call returns one page. Use listCACertificatesPages to read subsequent pages. */
export const makeListCACertificates = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(listCACertificatesOperation()),
  );

/** Lists all your certificate providers in your Amazon Web Services account. */
export const makeListCertificateProviders = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(listCertificateProvidersOperation()),
  );

/** Lists the certificates registered in your Amazon Web Services account. This call returns one page. Use listCertificatesPages to read subsequent pages. */
export const makeListCertificates = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(listCertificatesOperation()),
  );

/** List the device certificates signed by the specified CA certificate. This call returns one page. Use listCertificatesByCAPages to read subsequent pages. */
export const makeListCertificatesByCA = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(listCertificatesByCAOperation()),
  );

/** List all command executions. This call returns one page. Use listCommandExecutionsPages to read subsequent pages. */
export const makeListCommandExecutions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(listCommandExecutionsOperation()),
  );

/** List all commands in your account. This call returns one page. Use listCommandsPages to read subsequent pages. */
export const makeListCommands = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(listCommandsOperation()),
  );

/** The IoT Device Defender detect feature will no longer be available to new customers starting August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026. To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect feature availability change in the IoT Device Defender Developer Guide. There is no change to IoT Device Defender audit availability. This call returns one page. Use listCustomMetricsPages to read subsequent pages. */
export const makeListCustomMetrics = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(listCustomMetricsOperation()),
  );

/** The IoT Device Defender detect feature will no longer be available to new customers starting August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026. To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect feature availability change in the IoT Device Defender Developer Guide. There is no change to IoT Device Defender audit availability. This call returns one page. Use listDetectMitigationActionsExecutionsPages to read subsequent pages. */
export const makeListDetectMitigationActionsExecutions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(
      listDetectMitigationActionsExecutionsOperation(),
    ),
  );

/** The IoT Device Defender detect feature will no longer be available to new customers starting August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026. To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect feature availability change in the IoT Device Defender Developer Guide. There is no change to IoT Device Defender audit availability. This call returns one page. Use listDetectMitigationActionsTasksPages to read subsequent pages. */
export const makeListDetectMitigationActionsTasks = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(listDetectMitigationActionsTasksOperation()),
  );

/** The IoT Device Defender detect feature will no longer be available to new customers starting August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026. To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect feature availability change in the IoT Device Defender Developer Guide. There is no change to IoT Device Defender audit availability. This call returns one page. Use listDimensionsPages to read subsequent pages. */
export const makeListDimensions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(listDimensionsOperation()),
  );

/** Gets a list of domain configurations for the user. This list is sorted alphabetically by domain configuration name. This call returns one page. Use listDomainConfigurationsPages to read subsequent pages. */
export const makeListDomainConfigurations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(listDomainConfigurationsOperation()),
  );

/** Lists all your fleet metrics. This call returns one page. Use listFleetMetricsPages to read subsequent pages. */
export const makeListFleetMetrics = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(listFleetMetricsOperation()),
  );

/** Lists the search indices. This call returns one page. Use listIndicesPages to read subsequent pages. */
export const makeListIndices = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(listIndicesOperation()),
  );

/** Lists the job executions for a job. This call returns one page. Use listJobExecutionsForJobPages to read subsequent pages. */
export const makeListJobExecutionsForJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(listJobExecutionsForJobOperation()),
  );

/** Lists the job executions for the specified thing. This call returns one page. Use listJobExecutionsForThingPages to read subsequent pages. */
export const makeListJobExecutionsForThing = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(listJobExecutionsForThingOperation()),
  );

/** Returns a list of job templates. This call returns one page. Use listJobTemplatesPages to read subsequent pages. */
export const makeListJobTemplates = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(listJobTemplatesOperation()),
  );

/** Lists jobs. This call returns one page. Use listJobsPages to read subsequent pages. */
export const makeListJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(listJobsOperation()),
  );

/** Returns a list of managed job templates. This call returns one page. Use listManagedJobTemplatesPages to read subsequent pages. */
export const makeListManagedJobTemplates = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(listManagedJobTemplatesOperation()),
  );

/** Lists the values reported for an IoT Device Defender metric (device-side metric, cloud-side metric, or custom metric) by the given thing during the specified time period. This call returns one page. Use listMetricValuesPages to read subsequent pages. */
export const makeListMetricValues = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(listMetricValuesOperation()),
  );

/** Gets a list of all mitigation actions that match the specified filter criteria. This call returns one page. Use listMitigationActionsPages to read subsequent pages. */
export const makeListMitigationActions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(listMitigationActionsOperation()),
  );

/** Lists OTA updates. This call returns one page. Use listOTAUpdatesPages to read subsequent pages. */
export const makeListOTAUpdates = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(listOTAUpdatesOperation()),
  );

/** Lists certificates that are being transferred but not yet accepted. This call returns one page. Use listOutgoingCertificatesPages to read subsequent pages. */
export const makeListOutgoingCertificates = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(listOutgoingCertificatesOperation()),
  );

/** Lists the software package versions associated to the account. This call returns one page. Use listPackageVersionsPages to read subsequent pages. */
export const makeListPackageVersions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(listPackageVersionsOperation()),
  );

/** Lists the software packages associated to the account. This call returns one page. Use listPackagesPages to read subsequent pages. */
export const makeListPackages = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(listPackagesOperation()),
  );

/** Lists your policies. This call returns one page. Use listPoliciesPages to read subsequent pages. */
export const makeListPolicies = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(listPoliciesOperation()),
  );

/** Lists the principals associated with the specified policy. This call returns one page. Use listPolicyPrincipalsPages to read subsequent pages. */
export const makeListPolicyPrincipals = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(listPolicyPrincipalsOperation()),
  );

/** Lists the versions of the specified policy and identifies the default version. */
export const makeListPolicyVersions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(listPolicyVersionsOperation()),
  );

/** Lists the policies attached to the specified principal. If you use an Cognito identity, the ID must be in AmazonCognito Identity format. This call returns one page. Use listPrincipalPoliciesPages to read subsequent pages. */
export const makeListPrincipalPolicies = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(listPrincipalPoliciesOperation()),
  );

/** Lists the things associated with the specified principal. A principal can be X.509 certificates, IAM users, groups, and roles, Amazon Cognito identities or federated identities. This call returns one page. Use listPrincipalThingsPages to read subsequent pages. */
export const makeListPrincipalThings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(listPrincipalThingsOperation()),
  );

/** Lists the things associated with the specified principal. A principal can be an X.509 certificate or an Amazon Cognito ID. This call returns one page. Use listPrincipalThingsV2Pages to read subsequent pages. */
export const makeListPrincipalThingsV2 = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(listPrincipalThingsV2Operation()),
  );

/** A list of provisioning template versions. This call returns one page. Use listProvisioningTemplateVersionsPages to read subsequent pages. */
export const makeListProvisioningTemplateVersions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(listProvisioningTemplateVersionsOperation()),
  );

/** Lists the provisioning templates in your Amazon Web Services account. This call returns one page. Use listProvisioningTemplatesPages to read subsequent pages. */
export const makeListProvisioningTemplates = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(listProvisioningTemplatesOperation()),
  );

/** The related resources of an Audit finding. The following resources can be returned from calling this API: This call returns one page. Use listRelatedResourcesForAuditFindingPages to read subsequent pages. */
export const makeListRelatedResourcesForAuditFinding = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(
      listRelatedResourcesForAuditFindingOperation(),
    ),
  );

/** Lists the role aliases registered in your account. This call returns one page. Use listRoleAliasesPages to read subsequent pages. */
export const makeListRoleAliases = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(listRoleAliasesOperation()),
  );

/** The validation results for all software bill of materials (SBOM) attached to a specific software package version. This call returns one page. Use listSbomValidationResultsPages to read subsequent pages. */
export const makeListSbomValidationResults = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(listSbomValidationResultsOperation()),
  );

/** Lists all of your scheduled audits. This call returns one page. Use listScheduledAuditsPages to read subsequent pages. */
export const makeListScheduledAudits = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(listScheduledAuditsOperation()),
  );

/** The IoT Device Defender detect feature will no longer be available to new customers starting August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026. To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect feature availability change in the IoT Device Defender Developer Guide. There is no change to IoT Device Defender audit availability. This call returns one page. Use listSecurityProfilesPages to read subsequent pages. */
export const makeListSecurityProfiles = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(listSecurityProfilesOperation()),
  );

/** The IoT Device Defender detect feature will no longer be available to new customers starting August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026. To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect feature availability change in the IoT Device Defender Developer Guide. There is no change to IoT Device Defender audit availability. This call returns one page. Use listSecurityProfilesForTargetPages to read subsequent pages. */
export const makeListSecurityProfilesForTarget = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(listSecurityProfilesForTargetOperation()),
  );

/** Lists all of the streams in your Amazon Web Services account. This call returns one page. Use listStreamsPages to read subsequent pages. */
export const makeListStreams = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(listStreamsOperation()),
  );

/** Lists the tags (metadata) you have assigned to the resource. This call returns one page. Use listTagsForResourcePages to read subsequent pages. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(listTagsForResourceOperation()),
  );

/** List targets for the specified policy. This call returns one page. Use listTargetsForPolicyPages to read subsequent pages. */
export const makeListTargetsForPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(listTargetsForPolicyOperation()),
  );

/** The IoT Device Defender detect feature will no longer be available to new customers starting August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026. To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect feature availability change in the IoT Device Defender Developer Guide. There is no change to IoT Device Defender audit availability. This call returns one page. Use listTargetsForSecurityProfilePages to read subsequent pages. */
export const makeListTargetsForSecurityProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(listTargetsForSecurityProfileOperation()),
  );

/** List the thing groups in your account. This call returns one page. Use listThingGroupsPages to read subsequent pages. */
export const makeListThingGroups = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(listThingGroupsOperation()),
  );

/** List the thing groups to which the specified thing belongs. This call returns one page. Use listThingGroupsForThingPages to read subsequent pages. */
export const makeListThingGroupsForThing = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(listThingGroupsForThingOperation()),
  );

/** Lists the principals associated with the specified thing. A principal can be X.509 certificates, IAM users, groups, and roles, Amazon Cognito identities or federated identities. This call returns one page. Use listThingPrincipalsPages to read subsequent pages. */
export const makeListThingPrincipals = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(listThingPrincipalsOperation()),
  );

/** Lists the principals associated with the specified thing. A principal can be an X.509 certificate or an Amazon Cognito ID. This call returns one page. Use listThingPrincipalsV2Pages to read subsequent pages. */
export const makeListThingPrincipalsV2 = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(listThingPrincipalsV2Operation()),
  );

/** Information about the thing registration tasks. This call returns one page. Use listThingRegistrationTaskReportsPages to read subsequent pages. */
export const makeListThingRegistrationTaskReports = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(listThingRegistrationTaskReportsOperation()),
  );

/** List bulk thing provisioning tasks. This call returns one page. Use listThingRegistrationTasksPages to read subsequent pages. */
export const makeListThingRegistrationTasks = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(listThingRegistrationTasksOperation()),
  );

/** Lists the existing thing types. This call returns one page. Use listThingTypesPages to read subsequent pages. */
export const makeListThingTypes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(listThingTypesOperation()),
  );

/** Lists your things. Use the attributeName and attributeValue parameters to filter your things. For example, calling ListThings with attributeName=Color and attributeValue=Red retrieves all things in the registry that contain an attribute Color with the value Red. For more information, see List Things from the Amazon Web Services IoT Core Developer Guide. This call returns one page. Use listThingsPages to read subsequent pages. */
export const makeListThings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(listThingsOperation()),
  );

/** Lists the things you have added to the given billing group. This call returns one page. Use listThingsInBillingGroupPages to read subsequent pages. */
export const makeListThingsInBillingGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(listThingsInBillingGroupOperation()),
  );

/** Lists the things in the specified group. This call returns one page. Use listThingsInThingGroupPages to read subsequent pages. */
export const makeListThingsInThingGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(listThingsInThingGroupOperation()),
  );

/** Lists all the topic rule destinations in your Amazon Web Services account. This call returns one page. Use listTopicRuleDestinationsPages to read subsequent pages. */
export const makeListTopicRuleDestinations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(listTopicRuleDestinationsOperation()),
  );

/** Lists the rules for the specific topic. This call returns one page. Use listTopicRulesPages to read subsequent pages. */
export const makeListTopicRules = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(listTopicRulesOperation()),
  );

/** Lists logging levels. This call returns one page. Use listV2LoggingLevelsPages to read subsequent pages. */
export const makeListV2LoggingLevels = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(listV2LoggingLevelsOperation()),
  );

/** The IoT Device Defender detect feature will no longer be available to new customers starting August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026. To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect feature availability change in the IoT Device Defender Developer Guide. There is no change to IoT Device Defender audit availability. This call returns one page. Use listViolationEventsPages to read subsequent pages. */
export const makeListViolationEvents = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(listViolationEventsOperation()),
  );

/** The IoT Device Defender detect feature will no longer be available to new customers starting August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026. To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect feature availability change in the IoT Device Defender Developer Guide. There is no change to IoT Device Defender audit availability. Success means AWS accepted the request. */
export const makePutVerificationStateOnViolation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(putVerificationStateOnViolationOperation()),
  );

/** Registers a CA certificate with Amazon Web Services IoT Core. There is no limit to the number of CA certificates you can register in your Amazon Web Services account. You can register up to 10 CA certificates with the same CA subject field per Amazon Web Services account. */
export const makeRegisterCACertificate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(registerCACertificateOperation()),
  );

/** Registers a device certificate with IoT in the same certificate mode as the signing CA. If you have more than one CA certificate that has the same subject field, you must specify the CA certificate that was used to sign the device certificate being registered. */
export const makeRegisterCertificate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(registerCertificateOperation()),
  );

/** Register a certificate that does not have a certificate authority (CA). For supported certificates, consult Certificate signing algorithms supported by IoT. */
export const makeRegisterCertificateWithoutCA = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(registerCertificateWithoutCAOperation()),
  );

/** Provisions a thing in the device registry. RegisterThing calls other IoT control plane APIs. These calls might exceed your account level IoT Throttling Limits and cause throttle errors. Please contact Amazon Web Services Customer Support to raise your throttling limits if necessary. */
export const makeRegisterThing = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(registerThingOperation()),
  );

/** Rejects a pending certificate transfer. After IoT rejects a certificate transfer, the certificate status changes from PENDING_TRANSFER to INACTIVE. Success means AWS accepted the request. */
export const makeRejectCertificateTransfer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(rejectCertificateTransferOperation()),
  );

/** Removes the given thing from the billing group. Success means AWS accepted the request. */
export const makeRemoveThingFromBillingGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(removeThingFromBillingGroupOperation()),
  );

/** Remove the specified thing from the specified group. Success means AWS accepted the request. */
export const makeRemoveThingFromThingGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(removeThingFromThingGroupOperation()),
  );

/** Replaces the rule. You must specify all parameters for the new rule. Creating rules is an administrator-level action. Any user who has permission to create rules will be able to access data processed by the rule. Success means AWS accepted the request. */
export const makeReplaceTopicRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(replaceTopicRuleOperation()),
  );

/** Searches the specified index. */
export const makeSearchIndex = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(searchIndexOperation()),
  );

/** Sets the default authorizer. This will be used if a websocket connection is made without specifying an authorizer. */
export const makeSetDefaultAuthorizer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(setDefaultAuthorizerOperation()),
  );

/** Sets the specified version of the specified policy as the policy's default (operative) version. This action affects all certificates to which the policy is attached. To list the principals the policy is attached to, use the ListPrincipalPolicies action. Success means AWS accepted the request. */
export const makeSetDefaultPolicyVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(setDefaultPolicyVersionOperation()),
  );

/** Sets the logging options. Success means AWS accepted the request. */
export const makeSetLoggingOptions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(setLoggingOptionsOperation()),
  );

/** Sets the logging level. Success means AWS accepted the request. */
export const makeSetV2LoggingLevel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(setV2LoggingLevelOperation()),
  );

/** Sets the logging options for the V2 logging service. Success means AWS accepted the request. */
export const makeSetV2LoggingOptions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(setV2LoggingOptionsOperation()),
  );

/** Starts a task that applies a set of mitigation actions to the specified target. */
export const makeStartAuditMitigationActionsTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(startAuditMitigationActionsTaskOperation()),
  );

/** The IoT Device Defender detect feature will no longer be available to new customers starting August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026. To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect feature availability change in the IoT Device Defender Developer Guide. There is no change to IoT Device Defender audit availability. */
export const makeStartDetectMitigationActionsTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(startDetectMitigationActionsTaskOperation()),
  );

/** Starts an on-demand Device Defender audit. */
export const makeStartOnDemandAuditTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(startOnDemandAuditTaskOperation()),
  );

/** Creates a bulk thing provisioning task. */
export const makeStartThingRegistrationTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(startThingRegistrationTaskOperation()),
  );

/** Cancels a bulk thing provisioning task. Success means AWS accepted the request. */
export const makeStopThingRegistrationTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(stopThingRegistrationTaskOperation()),
  );

/** Adds to or modifies the tags of the given resource. Tags are metadata which can be used to manage a resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(tagResourceOperation()),
  );

/** Tests if a specified principal is authorized to perform an IoT action on a specified resource. Use this to test and debug the authorization behavior of devices that connect to the IoT device gateway. */
export const makeTestAuthorization = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(testAuthorizationOperation()),
  );

/** Tests a custom authorization behavior by invoking a specified custom authorizer. Use this to test and debug the custom authorization behavior of devices that connect to the IoT device gateway. */
export const makeTestInvokeAuthorizer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(testInvokeAuthorizerOperation()),
  );

/** Transfers the specified certificate to the specified Amazon Web Services account. */
export const makeTransferCertificate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(transferCertificateOperation()),
  );

/** Removes the given tags (metadata) from the resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(untagResourceOperation()),
  );

/** Configures or reconfigures the Device Defender audit settings for this account. Settings include how audit notifications are sent and which audit checks are enabled or disabled. Success means AWS accepted the request. */
export const makeUpdateAccountAuditConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(updateAccountAuditConfigurationOperation()),
  );

/** Updates a Device Defender audit suppression. Success means AWS accepted the request. */
export const makeUpdateAuditSuppression = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(updateAuditSuppressionOperation()),
  );

/** Updates an authorizer. */
export const makeUpdateAuthorizer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(updateAuthorizerOperation()),
  );

/** Updates information about the billing group. */
export const makeUpdateBillingGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(updateBillingGroupOperation()),
  );

/** Updates a registered CA certificate. Success means AWS accepted the request. */
export const makeUpdateCACertificate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(updateCACertificateOperation()),
  );

/** Updates the status of the specified certificate. This operation is idempotent. Success means AWS accepted the request. */
export const makeUpdateCertificate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(updateCertificateOperation()),
  );

/** Updates a certificate provider. */
export const makeUpdateCertificateProvider = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(updateCertificateProviderOperation()),
  );

/** Update information about a command or mark a command for deprecation. */
export const makeUpdateCommand = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(updateCommandOperation()),
  );

/** The IoT Device Defender detect feature will no longer be available to new customers starting August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026. To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect feature availability change in the IoT Device Defender Developer Guide. There is no change to IoT Device Defender audit availability. */
export const makeUpdateCustomMetric = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(updateCustomMetricOperation()),
  );

/** The IoT Device Defender detect feature will no longer be available to new customers starting August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026. To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect feature availability change in the IoT Device Defender Developer Guide. There is no change to IoT Device Defender audit availability. */
export const makeUpdateDimension = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(updateDimensionOperation()),
  );

/** Updates values stored in the domain configuration. Domain configurations for default endpoints can't be updated. */
export const makeUpdateDomainConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(updateDomainConfigurationOperation()),
  );

/** Updates a dynamic thing group. */
export const makeUpdateDynamicThingGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(updateDynamicThingGroupOperation()),
  );

/** Updates the encryption configuration. By default, Amazon Web Services IoT Core encrypts your data at rest using Amazon Web Services owned keys. Amazon Web Services IoT Core also supports symmetric customer managed keys from Key Management Service (KMS). With customer managed keys, you create, own, and manage the KMS keys in your Amazon Web Services account. Success means AWS accepted the request. */
export const makeUpdateEncryptionConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(updateEncryptionConfigurationOperation()),
  );

/** Updates the event configurations. Success means AWS accepted the request. */
export const makeUpdateEventConfigurations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(updateEventConfigurationsOperation()),
  );

/** Updates the data for a fleet metric. Success means AWS accepted the request. */
export const makeUpdateFleetMetric = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(updateFleetMetricOperation()),
  );

/** Updates the search configuration. Success means AWS accepted the request. */
export const makeUpdateIndexingConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(updateIndexingConfigurationOperation()),
  );

/** Updates supported fields of the specified job. Success means AWS accepted the request. */
export const makeUpdateJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(updateJobOperation()),
  );

/** Updates the definition for the specified mitigation action. */
export const makeUpdateMitigationAction = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(updateMitigationActionOperation()),
  );

/** Updates the supported fields for a specific software package. Success means AWS accepted the request. */
export const makeUpdatePackage = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(updatePackageOperation()),
  );

/** Updates the software package configuration. Success means AWS accepted the request. */
export const makeUpdatePackageConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(updatePackageConfigurationOperation()),
  );

/** Updates the supported fields for a specific package version. Success means AWS accepted the request. */
export const makeUpdatePackageVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(updatePackageVersionOperation()),
  );

/** Updates a provisioning template. Success means AWS accepted the request. */
export const makeUpdateProvisioningTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(updateProvisioningTemplateOperation()),
  );

/** Updates a role alias. */
export const makeUpdateRoleAlias = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(updateRoleAliasOperation()),
  );

/** Updates a scheduled audit, including which checks are performed and how often the audit takes place. */
export const makeUpdateScheduledAudit = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(updateScheduledAuditOperation()),
  );

/** The IoT Device Defender detect feature will no longer be available to new customers starting August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026. To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect feature availability change in the IoT Device Defender Developer Guide. There is no change to IoT Device Defender audit availability. */
export const makeUpdateSecurityProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(updateSecurityProfileOperation()),
  );

/** Updates an existing stream. The stream version will be incremented by one. */
export const makeUpdateStream = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(updateStreamOperation()),
  );

/** Updates the data for a thing. Success means AWS accepted the request. */
export const makeUpdateThing = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(updateThingOperation()),
  );

/** Update a thing group. */
export const makeUpdateThingGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(updateThingGroupOperation()),
  );

/** Updates the groups to which the thing belongs. Success means AWS accepted the request. */
export const makeUpdateThingGroupsForThing = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(updateThingGroupsForThingOperation()),
  );

/** Updates a thing type. Success means AWS accepted the request. */
export const makeUpdateThingType = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(updateThingTypeOperation()),
  );

/** Updates a topic rule destination. You use this to change the status, endpoint URL, or confirmation URL of the destination. Success means AWS accepted the request. */
export const makeUpdateTopicRuleDestination = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(updateTopicRuleDestinationOperation()),
  );

/** The IoT Device Defender detect feature will no longer be available to new customers starting August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026. To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect feature availability change in the IoT Device Defender Developer Guide. There is no change to IoT Device Defender audit availability. */
export const makeValidateSecurityProfileBehaviors = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTService)(validateSecurityProfileBehaviorsOperation()),
  );

/** The makeIoTClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeIoTClient = /* @__PURE__ */ FxEffect_map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(ioTService);
  const bindOperationPages = aws.bindOperationPages(ioTService);
  const getBehaviorModelTrainingSummariesOperationDefinition =
    getBehaviorModelTrainingSummariesOperation();
  const listActiveViolationsOperationDefinition =
    listActiveViolationsOperation();
  const listAttachedPoliciesOperationDefinition =
    listAttachedPoliciesOperation();
  const listAuditFindingsOperationDefinition = listAuditFindingsOperation();
  const listAuditMitigationActionsExecutionsOperationDefinition =
    listAuditMitigationActionsExecutionsOperation();
  const listAuditMitigationActionsTasksOperationDefinition =
    listAuditMitigationActionsTasksOperation();
  const listAuditSuppressionsOperationDefinition =
    listAuditSuppressionsOperation();
  const listAuditTasksOperationDefinition = listAuditTasksOperation();
  const listAuthorizersOperationDefinition = listAuthorizersOperation();
  const listBillingGroupsOperationDefinition = listBillingGroupsOperation();
  const listCACertificatesOperationDefinition = listCACertificatesOperation();
  const listCertificatesOperationDefinition = listCertificatesOperation();
  const listCertificatesByCAOperationDefinition =
    listCertificatesByCAOperation();
  const listCommandExecutionsOperationDefinition =
    listCommandExecutionsOperation();
  const listCommandsOperationDefinition = listCommandsOperation();
  const listCustomMetricsOperationDefinition = listCustomMetricsOperation();
  const listDetectMitigationActionsExecutionsOperationDefinition =
    listDetectMitigationActionsExecutionsOperation();
  const listDetectMitigationActionsTasksOperationDefinition =
    listDetectMitigationActionsTasksOperation();
  const listDimensionsOperationDefinition = listDimensionsOperation();
  const listDomainConfigurationsOperationDefinition =
    listDomainConfigurationsOperation();
  const listFleetMetricsOperationDefinition = listFleetMetricsOperation();
  const listIndicesOperationDefinition = listIndicesOperation();
  const listJobExecutionsForJobOperationDefinition =
    listJobExecutionsForJobOperation();
  const listJobExecutionsForThingOperationDefinition =
    listJobExecutionsForThingOperation();
  const listJobTemplatesOperationDefinition = listJobTemplatesOperation();
  const listJobsOperationDefinition = listJobsOperation();
  const listManagedJobTemplatesOperationDefinition =
    listManagedJobTemplatesOperation();
  const listMetricValuesOperationDefinition = listMetricValuesOperation();
  const listMitigationActionsOperationDefinition =
    listMitigationActionsOperation();
  const listOTAUpdatesOperationDefinition = listOTAUpdatesOperation();
  const listOutgoingCertificatesOperationDefinition =
    listOutgoingCertificatesOperation();
  const listPackageVersionsOperationDefinition = listPackageVersionsOperation();
  const listPackagesOperationDefinition = listPackagesOperation();
  const listPoliciesOperationDefinition = listPoliciesOperation();
  const listPolicyPrincipalsOperationDefinition =
    listPolicyPrincipalsOperation();
  const listPrincipalPoliciesOperationDefinition =
    listPrincipalPoliciesOperation();
  const listPrincipalThingsOperationDefinition = listPrincipalThingsOperation();
  const listPrincipalThingsV2OperationDefinition =
    listPrincipalThingsV2Operation();
  const listProvisioningTemplateVersionsOperationDefinition =
    listProvisioningTemplateVersionsOperation();
  const listProvisioningTemplatesOperationDefinition =
    listProvisioningTemplatesOperation();
  const listRelatedResourcesForAuditFindingOperationDefinition =
    listRelatedResourcesForAuditFindingOperation();
  const listRoleAliasesOperationDefinition = listRoleAliasesOperation();
  const listSbomValidationResultsOperationDefinition =
    listSbomValidationResultsOperation();
  const listScheduledAuditsOperationDefinition = listScheduledAuditsOperation();
  const listSecurityProfilesOperationDefinition =
    listSecurityProfilesOperation();
  const listSecurityProfilesForTargetOperationDefinition =
    listSecurityProfilesForTargetOperation();
  const listStreamsOperationDefinition = listStreamsOperation();
  const listTagsForResourceOperationDefinition = listTagsForResourceOperation();
  const listTargetsForPolicyOperationDefinition =
    listTargetsForPolicyOperation();
  const listTargetsForSecurityProfileOperationDefinition =
    listTargetsForSecurityProfileOperation();
  const listThingGroupsOperationDefinition = listThingGroupsOperation();
  const listThingGroupsForThingOperationDefinition =
    listThingGroupsForThingOperation();
  const listThingPrincipalsOperationDefinition = listThingPrincipalsOperation();
  const listThingPrincipalsV2OperationDefinition =
    listThingPrincipalsV2Operation();
  const listThingRegistrationTaskReportsOperationDefinition =
    listThingRegistrationTaskReportsOperation();
  const listThingRegistrationTasksOperationDefinition =
    listThingRegistrationTasksOperation();
  const listThingTypesOperationDefinition = listThingTypesOperation();
  const listThingsOperationDefinition = listThingsOperation();
  const listThingsInBillingGroupOperationDefinition =
    listThingsInBillingGroupOperation();
  const listThingsInThingGroupOperationDefinition =
    listThingsInThingGroupOperation();
  const listTopicRuleDestinationsOperationDefinition =
    listTopicRuleDestinationsOperation();
  const listTopicRulesOperationDefinition = listTopicRulesOperation();
  const listV2LoggingLevelsOperationDefinition = listV2LoggingLevelsOperation();
  const listViolationEventsOperationDefinition = listViolationEventsOperation();
  return {
    /** Accepts a pending certificate transfer. The default state of the certificate is INACTIVE. Success means AWS accepted the request. */
    acceptCertificateTransfer: bindOperation(
      acceptCertificateTransferOperation(),
    ),
    /** Adds a thing to a billing group. Success means AWS accepted the request. */
    addThingToBillingGroup: bindOperation(addThingToBillingGroupOperation()),
    /** Adds a thing to a thing group. Success means AWS accepted the request. */
    addThingToThingGroup: bindOperation(addThingToThingGroupOperation()),
    /** Associates the selected software bill of materials (SBOM) with a specific software package version. */
    associateSbomWithPackageVersion: bindOperation(
      associateSbomWithPackageVersionOperation(),
    ),
    /** Associates a group with a continuous job. The following criteria must be met: */
    associateTargetsWithJob: bindOperation(associateTargetsWithJobOperation()),
    /** Attaches the specified policy to the specified principal (certificate or other credential). Success means AWS accepted the request. */
    attachPolicy: bindOperation(attachPolicyOperation()),
    /** Attaches the specified policy to the specified principal (certificate or other credential). Success means AWS accepted the request. */
    attachPrincipalPolicy: bindOperation(attachPrincipalPolicyOperation()),
    /** The IoT Device Defender detect feature will no longer be available to new customers starting August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026. To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect feature availability change in the IoT Device Defender Developer Guide. There is no change to IoT Device Defender audit availability. Success means AWS accepted the request. */
    attachSecurityProfile: bindOperation(attachSecurityProfileOperation()),
    /** Attaches the specified principal to the specified thing. A principal can be X.509 certificates, Amazon Cognito identities or federated identities. Success means AWS accepted the request. */
    attachThingPrincipal: bindOperation(attachThingPrincipalOperation()),
    /** Cancels a mitigation action task that is in progress. If the task is not in progress, an InvalidRequestException occurs. Success means AWS accepted the request. */
    cancelAuditMitigationActionsTask: bindOperation(
      cancelAuditMitigationActionsTaskOperation(),
    ),
    /** Cancels an audit that is in progress. The audit can be either scheduled or on demand. If the audit isn't in progress, an "InvalidRequestException" occurs. Success means AWS accepted the request. */
    cancelAuditTask: bindOperation(cancelAuditTaskOperation()),
    /** Cancels a pending transfer for the specified certificate. Success means AWS accepted the request. */
    cancelCertificateTransfer: bindOperation(
      cancelCertificateTransferOperation(),
    ),
    /** The IoT Device Defender detect feature will no longer be available to new customers starting August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026. To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect feature availability change in the IoT Device Defender Developer Guide. There is no change to IoT Device Defender audit availability. Success means AWS accepted the request. */
    cancelDetectMitigationActionsTask: bindOperation(
      cancelDetectMitigationActionsTaskOperation(),
    ),
    /** Cancels a job. */
    cancelJob: bindOperation(cancelJobOperation()),
    /** Cancels the execution of a job for a given thing. Success means AWS accepted the request. */
    cancelJobExecution: bindOperation(cancelJobExecutionOperation()),
    /** Clears the default authorizer. Success means AWS accepted the request. */
    clearDefaultAuthorizer: bindOperation(clearDefaultAuthorizerOperation()),
    /** Confirms a topic rule destination. When you create a rule requiring a destination, IoT sends a confirmation message to the endpoint or base address you specify. The message includes a token which you pass back when calling ConfirmTopicRuleDestination to confirm that you own or have access to the endpoint. Success means AWS accepted the request. */
    confirmTopicRuleDestination: bindOperation(
      confirmTopicRuleDestinationOperation(),
    ),
    /** Creates a Device Defender audit suppression. Success means AWS accepted the request. */
    createAuditSuppression: bindOperation(createAuditSuppressionOperation()),
    /** Creates an authorizer. */
    createAuthorizer: bindOperation(createAuthorizerOperation()),
    /** Creates a billing group. If this call is made multiple times using the same billing group name and configuration, the call will succeed. If this call is made with the same billing group name but different configuration a ResourceAlreadyExistsException is thrown. */
    createBillingGroup: bindOperation(createBillingGroupOperation()),
    /** Creates an X.509 certificate using the specified certificate signing request. */
    createCertificateFromCsr: bindOperation(
      createCertificateFromCsrOperation(),
    ),
    /** Creates an Amazon Web Services IoT Core certificate provider. You can use Amazon Web Services IoT Core certificate provider to customize how to sign a certificate signing request (CSR) in IoT fleet provisioning. For more information, see Customizing certificate signing using Amazon Web Services IoT Core certificate provider from Amazon Web Services IoT Core Developer Guide. */
    createCertificateProvider: bindOperation(
      createCertificateProviderOperation(),
    ),
    /** Creates a command. A command contains reusable configurations that can be applied before they are sent to the devices. */
    createCommand: bindOperation(createCommandOperation()),
    /** The IoT Device Defender detect feature will no longer be available to new customers starting August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026. To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect feature availability change in the IoT Device Defender Developer Guide. There is no change to IoT Device Defender audit availability. */
    createCustomMetric: bindOperation(createCustomMetricOperation()),
    /** The IoT Device Defender detect feature will no longer be available to new customers starting August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026. To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect feature availability change in the IoT Device Defender Developer Guide. There is no change to IoT Device Defender audit availability. */
    createDimension: bindOperation(createDimensionOperation()),
    /** Creates a domain configuration. */
    createDomainConfiguration: bindOperation(
      createDomainConfigurationOperation(),
    ),
    /** Creates a dynamic thing group. */
    createDynamicThingGroup: bindOperation(createDynamicThingGroupOperation()),
    /** Creates a fleet metric. */
    createFleetMetric: bindOperation(createFleetMetricOperation()),
    /** Creates a job. */
    createJob: bindOperation(createJobOperation()),
    /** Creates a job template. */
    createJobTemplate: bindOperation(createJobTemplateOperation()),
    /** Creates a 2048-bit RSA key pair and issues an X.509 certificate using the issued public key. You can also call CreateKeysAndCertificate over MQTT from a device, for more information, see Provisioning MQTT API. */
    createKeysAndCertificate: bindOperation(
      createKeysAndCertificateOperation(),
    ),
    /** Defines an action that can be applied to audit findings by using StartAuditMitigationActionsTask. Only certain types of mitigation actions can be applied to specific check names. For more information, see Mitigation actions. Each mitigation action can apply only one type of change. */
    createMitigationAction: bindOperation(createMitigationActionOperation()),
    /** Creates an IoT OTA update on a target group of things or groups. */
    createOTAUpdate: bindOperation(createOTAUpdateOperation()),
    /** Creates an IoT software package that can be deployed to your fleet. */
    createPackage: bindOperation(createPackageOperation()),
    /** Creates a new version for an existing IoT software package. */
    createPackageVersion: bindOperation(createPackageVersionOperation()),
    /** Creates an IoT policy. */
    createPolicy: bindOperation(createPolicyOperation()),
    /** Creates a new version of the specified IoT policy. To update a policy, create a new policy version. A managed policy can have up to five versions. If the policy has five versions, you must use DeletePolicyVersion to delete an existing version before you create a new one. */
    createPolicyVersion: bindOperation(createPolicyVersionOperation()),
    /** Creates a provisioning claim. */
    createProvisioningClaim: bindOperation(createProvisioningClaimOperation()),
    /** Creates a provisioning template. */
    createProvisioningTemplate: bindOperation(
      createProvisioningTemplateOperation(),
    ),
    /** Creates a new version of a provisioning template. */
    createProvisioningTemplateVersion: bindOperation(
      createProvisioningTemplateVersionOperation(),
    ),
    /** Creates a role alias. */
    createRoleAlias: bindOperation(createRoleAliasOperation()),
    /** Creates a scheduled audit that is run at a specified time interval. */
    createScheduledAudit: bindOperation(createScheduledAuditOperation()),
    /** The IoT Device Defender detect feature will no longer be available to new customers starting August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026. To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect feature availability change in the IoT Device Defender Developer Guide. There is no change to IoT Device Defender audit availability. */
    createSecurityProfile: bindOperation(createSecurityProfileOperation()),
    /** Creates a stream for delivering one or more large files in chunks over MQTT. A stream transports data bytes in chunks or blocks packaged as MQTT messages from a source like S3. You can have one or more files associated with a stream. */
    createStream: bindOperation(createStreamOperation()),
    /** Creates a thing record in the registry. If this call is made multiple times using the same thing name and configuration, the call will succeed. If this call is made with the same thing name but different configuration a ResourceAlreadyExistsException is thrown. */
    createThing: bindOperation(createThingOperation()),
    /** Create a thing group. */
    createThingGroup: bindOperation(createThingGroupOperation()),
    /** Creates a new thing type. If this call is made multiple times using the same thing type name and configuration, the call will succeed. If this call is made with the same thing type name but different configuration a ResourceAlreadyExistsException is thrown. */
    createThingType: bindOperation(createThingTypeOperation()),
    /** Creates a rule. Creating rules is an administrator-level action. Any user who has permission to create rules will be able to access data processed by the rule. Success means AWS accepted the request. */
    createTopicRule: bindOperation(createTopicRuleOperation()),
    /** Creates a topic rule destination. The destination must be confirmed prior to use. */
    createTopicRuleDestination: bindOperation(
      createTopicRuleDestinationOperation(),
    ),
    /** Restores the default settings for Device Defender audits for this account. Any configuration data you entered is deleted and all audit checks are reset to disabled. Success means AWS accepted the request. */
    deleteAccountAuditConfiguration: bindOperation(
      deleteAccountAuditConfigurationOperation(),
    ),
    /** Deletes a Device Defender audit suppression. Success means AWS accepted the request. */
    deleteAuditSuppression: bindOperation(deleteAuditSuppressionOperation()),
    /** Deletes an authorizer. Success means AWS accepted the request. */
    deleteAuthorizer: bindOperation(deleteAuthorizerOperation()),
    /** Deletes the billing group. Success means AWS accepted the request. */
    deleteBillingGroup: bindOperation(deleteBillingGroupOperation()),
    /** Deletes a registered CA certificate. Success means AWS accepted the request. */
    deleteCACertificate: bindOperation(deleteCACertificateOperation()),
    /** Deletes the specified certificate. Success means AWS accepted the request. */
    deleteCertificate: bindOperation(deleteCertificateOperation()),
    /** Deletes a certificate provider. Success means AWS accepted the request. */
    deleteCertificateProvider: bindOperation(
      deleteCertificateProviderOperation(),
    ),
    /** Delete a command resource. */
    deleteCommand: bindOperation(deleteCommandOperation()),
    /** Delete a command execution. Success means AWS accepted the request. */
    deleteCommandExecution: bindOperation(deleteCommandExecutionOperation()),
    /** The IoT Device Defender detect feature will no longer be available to new customers starting August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026. To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect feature availability change in the IoT Device Defender Developer Guide. There is no change to IoT Device Defender audit availability. Success means AWS accepted the request. */
    deleteCustomMetric: bindOperation(deleteCustomMetricOperation()),
    /** The IoT Device Defender detect feature will no longer be available to new customers starting August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026. To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect feature availability change in the IoT Device Defender Developer Guide. There is no change to IoT Device Defender audit availability. Success means AWS accepted the request. */
    deleteDimension: bindOperation(deleteDimensionOperation()),
    /** Deletes the specified domain configuration. Success means AWS accepted the request. */
    deleteDomainConfiguration: bindOperation(
      deleteDomainConfigurationOperation(),
    ),
    /** Deletes a dynamic thing group. Success means AWS accepted the request. */
    deleteDynamicThingGroup: bindOperation(deleteDynamicThingGroupOperation()),
    /** Deletes the specified fleet metric. Returns successfully with no error if the deletion is successful or you specify a fleet metric that doesn't exist. Success means AWS accepted the request. */
    deleteFleetMetric: bindOperation(deleteFleetMetricOperation()),
    /** Deletes a job and its related job executions. Success means AWS accepted the request. */
    deleteJob: bindOperation(deleteJobOperation()),
    /** Deletes a job execution. Success means AWS accepted the request. */
    deleteJobExecution: bindOperation(deleteJobExecutionOperation()),
    /** Deletes the specified job template. Success means AWS accepted the request. */
    deleteJobTemplate: bindOperation(deleteJobTemplateOperation()),
    /** Deletes a defined mitigation action from your Amazon Web Services accounts. Success means AWS accepted the request. */
    deleteMitigationAction: bindOperation(deleteMitigationActionOperation()),
    /** Delete an OTA update. Success means AWS accepted the request. */
    deleteOTAUpdate: bindOperation(deleteOTAUpdateOperation()),
    /** Deletes a specific version from a software package. Success means AWS accepted the request. */
    deletePackage: bindOperation(deletePackageOperation()),
    /** Deletes a specific version from a software package. Success means AWS accepted the request. */
    deletePackageVersion: bindOperation(deletePackageVersionOperation()),
    /** Deletes the specified policy. Success means AWS accepted the request. */
    deletePolicy: bindOperation(deletePolicyOperation()),
    /** Deletes the specified version of the specified policy. You cannot delete the default version of a policy using this action. To delete the default version of a policy, use DeletePolicy. To find out which version of a policy is marked as the default version, use ListPolicyVersions. Success means AWS accepted the request. */
    deletePolicyVersion: bindOperation(deletePolicyVersionOperation()),
    /** Deletes a provisioning template. Success means AWS accepted the request. */
    deleteProvisioningTemplate: bindOperation(
      deleteProvisioningTemplateOperation(),
    ),
    /** Deletes a provisioning template version. Success means AWS accepted the request. */
    deleteProvisioningTemplateVersion: bindOperation(
      deleteProvisioningTemplateVersionOperation(),
    ),
    /** Deletes a CA certificate registration code. Success means AWS accepted the request. */
    deleteRegistrationCode: bindOperation(deleteRegistrationCodeOperation()),
    /** Deletes a role alias Success means AWS accepted the request. */
    deleteRoleAlias: bindOperation(deleteRoleAliasOperation()),
    /** Deletes a scheduled audit. Success means AWS accepted the request. */
    deleteScheduledAudit: bindOperation(deleteScheduledAuditOperation()),
    /** The IoT Device Defender detect feature will no longer be available to new customers starting August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026. To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect feature availability change in the IoT Device Defender Developer Guide. There is no change to IoT Device Defender audit availability. Success means AWS accepted the request. */
    deleteSecurityProfile: bindOperation(deleteSecurityProfileOperation()),
    /** Deletes a stream. Success means AWS accepted the request. */
    deleteStream: bindOperation(deleteStreamOperation()),
    /** Deletes the specified thing. Returns successfully with no error if the deletion is successful or you specify a thing that doesn't exist. Success means AWS accepted the request. */
    deleteThing: bindOperation(deleteThingOperation()),
    /** Deletes a thing group. Success means AWS accepted the request. */
    deleteThingGroup: bindOperation(deleteThingGroupOperation()),
    /** Deletes the specified thing type. You cannot delete a thing type if it has things associated with it. To delete a thing type, first mark it as deprecated by calling DeprecateThingType, then remove any associated things by calling UpdateThing to change the thing type on any associated thing, and finally use DeleteThingType to delete the thing type. Success means AWS accepted the request. */
    deleteThingType: bindOperation(deleteThingTypeOperation()),
    /** Deletes the rule. Success means AWS accepted the request. */
    deleteTopicRule: bindOperation(deleteTopicRuleOperation()),
    /** Deletes a topic rule destination. Success means AWS accepted the request. */
    deleteTopicRuleDestination: bindOperation(
      deleteTopicRuleDestinationOperation(),
    ),
    /** Deletes a logging level. Success means AWS accepted the request. */
    deleteV2LoggingLevel: bindOperation(deleteV2LoggingLevelOperation()),
    /** Deprecates a thing type. You can not associate new things with deprecated thing type. Success means AWS accepted the request. */
    deprecateThingType: bindOperation(deprecateThingTypeOperation()),
    /** Gets information about the Device Defender audit settings for this account. Settings include how audit notifications are sent and which audit checks are enabled or disabled. */
    describeAccountAuditConfiguration: bindOperation(
      describeAccountAuditConfigurationOperation(),
    ),
    /** Gets information about a single audit finding. Properties include the reason for noncompliance, the severity of the issue, and the start time when the audit that returned the finding. */
    describeAuditFinding: bindOperation(describeAuditFindingOperation()),
    /** Gets information about an audit mitigation task that is used to apply mitigation actions to a set of audit findings. Properties include the actions being applied, the audit checks to which they're being applied, the task status, and aggregated task statistics. */
    describeAuditMitigationActionsTask: bindOperation(
      describeAuditMitigationActionsTaskOperation(),
    ),
    /** Gets information about a Device Defender audit suppression. */
    describeAuditSuppression: bindOperation(
      describeAuditSuppressionOperation(),
    ),
    /** Gets information about a Device Defender audit. */
    describeAuditTask: bindOperation(describeAuditTaskOperation()),
    /** Describes an authorizer. */
    describeAuthorizer: bindOperation(describeAuthorizerOperation()),
    /** Returns information about a billing group. */
    describeBillingGroup: bindOperation(describeBillingGroupOperation()),
    /** Describes a registered CA certificate. */
    describeCACertificate: bindOperation(describeCACertificateOperation()),
    /** Gets information about the specified certificate. */
    describeCertificate: bindOperation(describeCertificateOperation()),
    /** Describes a certificate provider. */
    describeCertificateProvider: bindOperation(
      describeCertificateProviderOperation(),
    ),
    /** The IoT Device Defender detect feature will no longer be available to new customers starting August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026. To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect feature availability change in the IoT Device Defender Developer Guide. There is no change to IoT Device Defender audit availability. */
    describeCustomMetric: bindOperation(describeCustomMetricOperation()),
    /** Describes the default authorizer. */
    describeDefaultAuthorizer: bindOperation(
      describeDefaultAuthorizerOperation(),
    ),
    /** The IoT Device Defender detect feature will no longer be available to new customers starting August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026. To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect feature availability change in the IoT Device Defender Developer Guide. There is no change to IoT Device Defender audit availability. */
    describeDetectMitigationActionsTask: bindOperation(
      describeDetectMitigationActionsTaskOperation(),
    ),
    /** The IoT Device Defender detect feature will no longer be available to new customers starting August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026. To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect feature availability change in the IoT Device Defender Developer Guide. There is no change to IoT Device Defender audit availability. */
    describeDimension: bindOperation(describeDimensionOperation()),
    /** Gets summary information about a domain configuration. */
    describeDomainConfiguration: bindOperation(
      describeDomainConfigurationOperation(),
    ),
    /** Retrieves the encryption configuration for resources and data of your Amazon Web Services account in Amazon Web Services IoT Core. For more information, see Data encryption at rest in the Amazon Web Services IoT Core Developer Guide. */
    describeEncryptionConfiguration: bindOperation(
      describeEncryptionConfigurationOperation(),
    ),
    /** Returns or creates a unique endpoint specific to the Amazon Web Services account making the call. */
    describeEndpoint: bindOperation(describeEndpointOperation()),
    /** Describes event configurations. */
    describeEventConfigurations: bindOperation(
      describeEventConfigurationsOperation(),
    ),
    /** Gets information about the specified fleet metric. */
    describeFleetMetric: bindOperation(describeFleetMetricOperation()),
    /** Describes a search index. */
    describeIndex: bindOperation(describeIndexOperation()),
    /** Describes a job. */
    describeJob: bindOperation(describeJobOperation()),
    /** Describes a job execution. */
    describeJobExecution: bindOperation(describeJobExecutionOperation()),
    /** Returns information about a job template. */
    describeJobTemplate: bindOperation(describeJobTemplateOperation()),
    /** View details of a managed job template. */
    describeManagedJobTemplate: bindOperation(
      describeManagedJobTemplateOperation(),
    ),
    /** Gets information about a mitigation action. */
    describeMitigationAction: bindOperation(
      describeMitigationActionOperation(),
    ),
    /** Returns information about a provisioning template. */
    describeProvisioningTemplate: bindOperation(
      describeProvisioningTemplateOperation(),
    ),
    /** Returns information about a provisioning template version. */
    describeProvisioningTemplateVersion: bindOperation(
      describeProvisioningTemplateVersionOperation(),
    ),
    /** Describes a role alias. */
    describeRoleAlias: bindOperation(describeRoleAliasOperation()),
    /** Gets information about a scheduled audit. */
    describeScheduledAudit: bindOperation(describeScheduledAuditOperation()),
    /** The IoT Device Defender detect feature will no longer be available to new customers starting August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026. To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect feature availability change in the IoT Device Defender Developer Guide. There is no change to IoT Device Defender audit availability. */
    describeSecurityProfile: bindOperation(describeSecurityProfileOperation()),
    /** Gets information about a stream. */
    describeStream: bindOperation(describeStreamOperation()),
    /** Gets information about the specified thing. */
    describeThing: bindOperation(describeThingOperation()),
    /** Describe a thing group. */
    describeThingGroup: bindOperation(describeThingGroupOperation()),
    /** Describes a bulk thing provisioning task. */
    describeThingRegistrationTask: bindOperation(
      describeThingRegistrationTaskOperation(),
    ),
    /** Gets information about the specified thing type. */
    describeThingType: bindOperation(describeThingTypeOperation()),
    /** Detaches a policy from the specified target. Success means AWS accepted the request. */
    detachPolicy: bindOperation(detachPolicyOperation()),
    /** Removes the specified policy from the specified certificate. Success means AWS accepted the request. */
    detachPrincipalPolicy: bindOperation(detachPrincipalPolicyOperation()),
    /** The IoT Device Defender detect feature will no longer be available to new customers starting August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026. To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect feature availability change in the IoT Device Defender Developer Guide. There is no change to IoT Device Defender audit availability. Success means AWS accepted the request. */
    detachSecurityProfile: bindOperation(detachSecurityProfileOperation()),
    /** Detaches the specified principal from the specified thing. A principal can be X.509 certificates, IAM users, groups, and roles, Amazon Cognito identities or federated identities. Success means AWS accepted the request. */
    detachThingPrincipal: bindOperation(detachThingPrincipalOperation()),
    /** Disables the rule. Success means AWS accepted the request. */
    disableTopicRule: bindOperation(disableTopicRuleOperation()),
    /** Disassociates the selected software bill of materials (SBOM) from a specific software package version. Success means AWS accepted the request. */
    disassociateSbomFromPackageVersion: bindOperation(
      disassociateSbomFromPackageVersionOperation(),
    ),
    /** Enables the rule. Success means AWS accepted the request. */
    enableTopicRule: bindOperation(enableTopicRuleOperation()),
    /** The IoT Device Defender detect feature will no longer be available to new customers starting August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026. To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect feature availability change in the IoT Device Defender Developer Guide. There is no change to IoT Device Defender audit availability. This call returns one page. Use getBehaviorModelTrainingSummariesPages to read subsequent pages. */
    getBehaviorModelTrainingSummaries: bindOperation(
      getBehaviorModelTrainingSummariesOperationDefinition,
    ),
    /** Aggregates on indexed data with search queries pertaining to particular fields. */
    getBucketsAggregation: bindOperation(getBucketsAggregationOperation()),
    /** Returns the approximate count of unique values that match the query. */
    getCardinality: bindOperation(getCardinalityOperation()),
    /** Gets information about the specified command. */
    getCommand: bindOperation(getCommandOperation()),
    /** Gets information about the specific command execution on a single device. */
    getCommandExecution: bindOperation(getCommandExecutionOperation()),
    /** Gets a list of the policies that have an effect on the authorization behavior of the specified device when it connects to the IoT device gateway. */
    getEffectivePolicies: bindOperation(getEffectivePoliciesOperation()),
    /** Gets the indexing configuration. */
    getIndexingConfiguration: bindOperation(
      getIndexingConfigurationOperation(),
    ),
    /** Gets a job document. */
    getJobDocument: bindOperation(getJobDocumentOperation()),
    /** Gets the logging options. */
    getLoggingOptions: bindOperation(getLoggingOptionsOperation()),
    /** Gets an OTA update. */
    getOTAUpdate: bindOperation(getOTAUpdateOperation()),
    /** Gets information about the specified software package. */
    getPackage: bindOperation(getPackageOperation()),
    /** Gets information about the specified software package's configuration. */
    getPackageConfiguration: bindOperation(getPackageConfigurationOperation()),
    /** Gets information about the specified package version. */
    getPackageVersion: bindOperation(getPackageVersionOperation()),
    /** Groups the aggregated values that match the query into percentile groupings. The default percentile groupings are: 1,5,25,50,75,95,99, although you can specify your own when you call GetPercentiles. This function returns a value for each percentile group specified (or the default percentile groupings). The percentile group "1" contains the aggregated field value that occurs in approximately one percent of the values that match the query. The percentile group "5" contains the aggregated field value that occurs in approximately five percent of the values that match the query, and so on. The result is an approximation, the more values that match the query, the more accurate the percentile values. */
    getPercentiles: bindOperation(getPercentilesOperation()),
    /** Gets information about the specified policy with the policy document of the default version. */
    getPolicy: bindOperation(getPolicyOperation()),
    /** Gets information about the specified policy version. */
    getPolicyVersion: bindOperation(getPolicyVersionOperation()),
    /** Gets a registration code used to register a CA certificate with IoT. */
    getRegistrationCode: bindOperation(getRegistrationCodeOperation()),
    /** Returns the count, average, sum, minimum, maximum, sum of squares, variance, and standard deviation for the specified aggregated field. If the aggregation field is of type String, only the count statistic is returned. */
    getStatistics: bindOperation(getStatisticsOperation()),
    /** Retrieves the live connectivity status per device. If a device has never connected to IoT Core or was disconnected for more than 1 hour before fleet indexing's thingConnectivityIndexingMode was enabled, the response will have the connected field set to false with no additional session details. */
    getThingConnectivityData: bindOperation(
      getThingConnectivityDataOperation(),
    ),
    /** Gets information about the rule. */
    getTopicRule: bindOperation(getTopicRuleOperation()),
    /** Gets information about a topic rule destination. */
    getTopicRuleDestination: bindOperation(getTopicRuleDestinationOperation()),
    /** Gets the fine grained logging options. */
    getV2LoggingOptions: bindOperation(getV2LoggingOptionsOperation()),
    /** The IoT Device Defender detect feature will no longer be available to new customers starting August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026. To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect feature availability change in the IoT Device Defender Developer Guide. There is no change to IoT Device Defender audit availability. This call returns one page. Use listActiveViolationsPages to read subsequent pages. */
    listActiveViolations: bindOperation(
      listActiveViolationsOperationDefinition,
    ),
    /** Lists the policies attached to the specified thing group. This call returns one page. Use listAttachedPoliciesPages to read subsequent pages. */
    listAttachedPolicies: bindOperation(
      listAttachedPoliciesOperationDefinition,
    ),
    /** Lists the findings (results) of a Device Defender audit or of the audits performed during a specified time period. (Findings are retained for 90 days.) This call returns one page. Use listAuditFindingsPages to read subsequent pages. */
    listAuditFindings: bindOperation(listAuditFindingsOperationDefinition),
    /** Gets the status of audit mitigation action tasks that were executed. This call returns one page. Use listAuditMitigationActionsExecutionsPages to read subsequent pages. */
    listAuditMitigationActionsExecutions: bindOperation(
      listAuditMitigationActionsExecutionsOperationDefinition,
    ),
    /** Gets a list of audit mitigation action tasks that match the specified filters. This call returns one page. Use listAuditMitigationActionsTasksPages to read subsequent pages. */
    listAuditMitigationActionsTasks: bindOperation(
      listAuditMitigationActionsTasksOperationDefinition,
    ),
    /** Lists your Device Defender audit listings. This call returns one page. Use listAuditSuppressionsPages to read subsequent pages. */
    listAuditSuppressions: bindOperation(
      listAuditSuppressionsOperationDefinition,
    ),
    /** Lists the Device Defender audits that have been performed during a given time period. This call returns one page. Use listAuditTasksPages to read subsequent pages. */
    listAuditTasks: bindOperation(listAuditTasksOperationDefinition),
    /** Lists the authorizers registered in your account. This call returns one page. Use listAuthorizersPages to read subsequent pages. */
    listAuthorizers: bindOperation(listAuthorizersOperationDefinition),
    /** Lists the billing groups you have created. This call returns one page. Use listBillingGroupsPages to read subsequent pages. */
    listBillingGroups: bindOperation(listBillingGroupsOperationDefinition),
    /** Lists the CA certificates registered for your Amazon Web Services account. This call returns one page. Use listCACertificatesPages to read subsequent pages. */
    listCACertificates: bindOperation(listCACertificatesOperationDefinition),
    /** Lists all your certificate providers in your Amazon Web Services account. */
    listCertificateProviders: bindOperation(
      listCertificateProvidersOperation(),
    ),
    /** Lists the certificates registered in your Amazon Web Services account. This call returns one page. Use listCertificatesPages to read subsequent pages. */
    listCertificates: bindOperation(listCertificatesOperationDefinition),
    /** List the device certificates signed by the specified CA certificate. This call returns one page. Use listCertificatesByCAPages to read subsequent pages. */
    listCertificatesByCA: bindOperation(
      listCertificatesByCAOperationDefinition,
    ),
    /** List all command executions. This call returns one page. Use listCommandExecutionsPages to read subsequent pages. */
    listCommandExecutions: bindOperation(
      listCommandExecutionsOperationDefinition,
    ),
    /** List all commands in your account. This call returns one page. Use listCommandsPages to read subsequent pages. */
    listCommands: bindOperation(listCommandsOperationDefinition),
    /** The IoT Device Defender detect feature will no longer be available to new customers starting August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026. To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect feature availability change in the IoT Device Defender Developer Guide. There is no change to IoT Device Defender audit availability. This call returns one page. Use listCustomMetricsPages to read subsequent pages. */
    listCustomMetrics: bindOperation(listCustomMetricsOperationDefinition),
    /** The IoT Device Defender detect feature will no longer be available to new customers starting August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026. To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect feature availability change in the IoT Device Defender Developer Guide. There is no change to IoT Device Defender audit availability. This call returns one page. Use listDetectMitigationActionsExecutionsPages to read subsequent pages. */
    listDetectMitigationActionsExecutions: bindOperation(
      listDetectMitigationActionsExecutionsOperationDefinition,
    ),
    /** The IoT Device Defender detect feature will no longer be available to new customers starting August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026. To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect feature availability change in the IoT Device Defender Developer Guide. There is no change to IoT Device Defender audit availability. This call returns one page. Use listDetectMitigationActionsTasksPages to read subsequent pages. */
    listDetectMitigationActionsTasks: bindOperation(
      listDetectMitigationActionsTasksOperationDefinition,
    ),
    /** The IoT Device Defender detect feature will no longer be available to new customers starting August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026. To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect feature availability change in the IoT Device Defender Developer Guide. There is no change to IoT Device Defender audit availability. This call returns one page. Use listDimensionsPages to read subsequent pages. */
    listDimensions: bindOperation(listDimensionsOperationDefinition),
    /** Gets a list of domain configurations for the user. This list is sorted alphabetically by domain configuration name. This call returns one page. Use listDomainConfigurationsPages to read subsequent pages. */
    listDomainConfigurations: bindOperation(
      listDomainConfigurationsOperationDefinition,
    ),
    /** Lists all your fleet metrics. This call returns one page. Use listFleetMetricsPages to read subsequent pages. */
    listFleetMetrics: bindOperation(listFleetMetricsOperationDefinition),
    /** Lists the search indices. This call returns one page. Use listIndicesPages to read subsequent pages. */
    listIndices: bindOperation(listIndicesOperationDefinition),
    /** Lists the job executions for a job. This call returns one page. Use listJobExecutionsForJobPages to read subsequent pages. */
    listJobExecutionsForJob: bindOperation(
      listJobExecutionsForJobOperationDefinition,
    ),
    /** Lists the job executions for the specified thing. This call returns one page. Use listJobExecutionsForThingPages to read subsequent pages. */
    listJobExecutionsForThing: bindOperation(
      listJobExecutionsForThingOperationDefinition,
    ),
    /** Returns a list of job templates. This call returns one page. Use listJobTemplatesPages to read subsequent pages. */
    listJobTemplates: bindOperation(listJobTemplatesOperationDefinition),
    /** Lists jobs. This call returns one page. Use listJobsPages to read subsequent pages. */
    listJobs: bindOperation(listJobsOperationDefinition),
    /** Returns a list of managed job templates. This call returns one page. Use listManagedJobTemplatesPages to read subsequent pages. */
    listManagedJobTemplates: bindOperation(
      listManagedJobTemplatesOperationDefinition,
    ),
    /** Lists the values reported for an IoT Device Defender metric (device-side metric, cloud-side metric, or custom metric) by the given thing during the specified time period. This call returns one page. Use listMetricValuesPages to read subsequent pages. */
    listMetricValues: bindOperation(listMetricValuesOperationDefinition),
    /** Gets a list of all mitigation actions that match the specified filter criteria. This call returns one page. Use listMitigationActionsPages to read subsequent pages. */
    listMitigationActions: bindOperation(
      listMitigationActionsOperationDefinition,
    ),
    /** Lists OTA updates. This call returns one page. Use listOTAUpdatesPages to read subsequent pages. */
    listOTAUpdates: bindOperation(listOTAUpdatesOperationDefinition),
    /** Lists certificates that are being transferred but not yet accepted. This call returns one page. Use listOutgoingCertificatesPages to read subsequent pages. */
    listOutgoingCertificates: bindOperation(
      listOutgoingCertificatesOperationDefinition,
    ),
    /** Lists the software package versions associated to the account. This call returns one page. Use listPackageVersionsPages to read subsequent pages. */
    listPackageVersions: bindOperation(listPackageVersionsOperationDefinition),
    /** Lists the software packages associated to the account. This call returns one page. Use listPackagesPages to read subsequent pages. */
    listPackages: bindOperation(listPackagesOperationDefinition),
    /** Lists your policies. This call returns one page. Use listPoliciesPages to read subsequent pages. */
    listPolicies: bindOperation(listPoliciesOperationDefinition),
    /** Lists the principals associated with the specified policy. This call returns one page. Use listPolicyPrincipalsPages to read subsequent pages. */
    listPolicyPrincipals: bindOperation(
      listPolicyPrincipalsOperationDefinition,
    ),
    /** Lists the versions of the specified policy and identifies the default version. */
    listPolicyVersions: bindOperation(listPolicyVersionsOperation()),
    /** Lists the policies attached to the specified principal. If you use an Cognito identity, the ID must be in AmazonCognito Identity format. This call returns one page. Use listPrincipalPoliciesPages to read subsequent pages. */
    listPrincipalPolicies: bindOperation(
      listPrincipalPoliciesOperationDefinition,
    ),
    /** Lists the things associated with the specified principal. A principal can be X.509 certificates, IAM users, groups, and roles, Amazon Cognito identities or federated identities. This call returns one page. Use listPrincipalThingsPages to read subsequent pages. */
    listPrincipalThings: bindOperation(listPrincipalThingsOperationDefinition),
    /** Lists the things associated with the specified principal. A principal can be an X.509 certificate or an Amazon Cognito ID. This call returns one page. Use listPrincipalThingsV2Pages to read subsequent pages. */
    listPrincipalThingsV2: bindOperation(
      listPrincipalThingsV2OperationDefinition,
    ),
    /** A list of provisioning template versions. This call returns one page. Use listProvisioningTemplateVersionsPages to read subsequent pages. */
    listProvisioningTemplateVersions: bindOperation(
      listProvisioningTemplateVersionsOperationDefinition,
    ),
    /** Lists the provisioning templates in your Amazon Web Services account. This call returns one page. Use listProvisioningTemplatesPages to read subsequent pages. */
    listProvisioningTemplates: bindOperation(
      listProvisioningTemplatesOperationDefinition,
    ),
    /** The related resources of an Audit finding. The following resources can be returned from calling this API: This call returns one page. Use listRelatedResourcesForAuditFindingPages to read subsequent pages. */
    listRelatedResourcesForAuditFinding: bindOperation(
      listRelatedResourcesForAuditFindingOperationDefinition,
    ),
    /** Lists the role aliases registered in your account. This call returns one page. Use listRoleAliasesPages to read subsequent pages. */
    listRoleAliases: bindOperation(listRoleAliasesOperationDefinition),
    /** The validation results for all software bill of materials (SBOM) attached to a specific software package version. This call returns one page. Use listSbomValidationResultsPages to read subsequent pages. */
    listSbomValidationResults: bindOperation(
      listSbomValidationResultsOperationDefinition,
    ),
    /** Lists all of your scheduled audits. This call returns one page. Use listScheduledAuditsPages to read subsequent pages. */
    listScheduledAudits: bindOperation(listScheduledAuditsOperationDefinition),
    /** The IoT Device Defender detect feature will no longer be available to new customers starting August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026. To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect feature availability change in the IoT Device Defender Developer Guide. There is no change to IoT Device Defender audit availability. This call returns one page. Use listSecurityProfilesPages to read subsequent pages. */
    listSecurityProfiles: bindOperation(
      listSecurityProfilesOperationDefinition,
    ),
    /** The IoT Device Defender detect feature will no longer be available to new customers starting August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026. To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect feature availability change in the IoT Device Defender Developer Guide. There is no change to IoT Device Defender audit availability. This call returns one page. Use listSecurityProfilesForTargetPages to read subsequent pages. */
    listSecurityProfilesForTarget: bindOperation(
      listSecurityProfilesForTargetOperationDefinition,
    ),
    /** Lists all of the streams in your Amazon Web Services account. This call returns one page. Use listStreamsPages to read subsequent pages. */
    listStreams: bindOperation(listStreamsOperationDefinition),
    /** Lists the tags (metadata) you have assigned to the resource. This call returns one page. Use listTagsForResourcePages to read subsequent pages. */
    listTagsForResource: bindOperation(listTagsForResourceOperationDefinition),
    /** List targets for the specified policy. This call returns one page. Use listTargetsForPolicyPages to read subsequent pages. */
    listTargetsForPolicy: bindOperation(
      listTargetsForPolicyOperationDefinition,
    ),
    /** The IoT Device Defender detect feature will no longer be available to new customers starting August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026. To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect feature availability change in the IoT Device Defender Developer Guide. There is no change to IoT Device Defender audit availability. This call returns one page. Use listTargetsForSecurityProfilePages to read subsequent pages. */
    listTargetsForSecurityProfile: bindOperation(
      listTargetsForSecurityProfileOperationDefinition,
    ),
    /** List the thing groups in your account. This call returns one page. Use listThingGroupsPages to read subsequent pages. */
    listThingGroups: bindOperation(listThingGroupsOperationDefinition),
    /** List the thing groups to which the specified thing belongs. This call returns one page. Use listThingGroupsForThingPages to read subsequent pages. */
    listThingGroupsForThing: bindOperation(
      listThingGroupsForThingOperationDefinition,
    ),
    /** Lists the principals associated with the specified thing. A principal can be X.509 certificates, IAM users, groups, and roles, Amazon Cognito identities or federated identities. This call returns one page. Use listThingPrincipalsPages to read subsequent pages. */
    listThingPrincipals: bindOperation(listThingPrincipalsOperationDefinition),
    /** Lists the principals associated with the specified thing. A principal can be an X.509 certificate or an Amazon Cognito ID. This call returns one page. Use listThingPrincipalsV2Pages to read subsequent pages. */
    listThingPrincipalsV2: bindOperation(
      listThingPrincipalsV2OperationDefinition,
    ),
    /** Information about the thing registration tasks. This call returns one page. Use listThingRegistrationTaskReportsPages to read subsequent pages. */
    listThingRegistrationTaskReports: bindOperation(
      listThingRegistrationTaskReportsOperationDefinition,
    ),
    /** List bulk thing provisioning tasks. This call returns one page. Use listThingRegistrationTasksPages to read subsequent pages. */
    listThingRegistrationTasks: bindOperation(
      listThingRegistrationTasksOperationDefinition,
    ),
    /** Lists the existing thing types. This call returns one page. Use listThingTypesPages to read subsequent pages. */
    listThingTypes: bindOperation(listThingTypesOperationDefinition),
    /** Lists your things. Use the attributeName and attributeValue parameters to filter your things. For example, calling ListThings with attributeName=Color and attributeValue=Red retrieves all things in the registry that contain an attribute Color with the value Red. For more information, see List Things from the Amazon Web Services IoT Core Developer Guide. This call returns one page. Use listThingsPages to read subsequent pages. */
    listThings: bindOperation(listThingsOperationDefinition),
    /** Lists the things you have added to the given billing group. This call returns one page. Use listThingsInBillingGroupPages to read subsequent pages. */
    listThingsInBillingGroup: bindOperation(
      listThingsInBillingGroupOperationDefinition,
    ),
    /** Lists the things in the specified group. This call returns one page. Use listThingsInThingGroupPages to read subsequent pages. */
    listThingsInThingGroup: bindOperation(
      listThingsInThingGroupOperationDefinition,
    ),
    /** Lists all the topic rule destinations in your Amazon Web Services account. This call returns one page. Use listTopicRuleDestinationsPages to read subsequent pages. */
    listTopicRuleDestinations: bindOperation(
      listTopicRuleDestinationsOperationDefinition,
    ),
    /** Lists the rules for the specific topic. This call returns one page. Use listTopicRulesPages to read subsequent pages. */
    listTopicRules: bindOperation(listTopicRulesOperationDefinition),
    /** Lists logging levels. This call returns one page. Use listV2LoggingLevelsPages to read subsequent pages. */
    listV2LoggingLevels: bindOperation(listV2LoggingLevelsOperationDefinition),
    /** The IoT Device Defender detect feature will no longer be available to new customers starting August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026. To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect feature availability change in the IoT Device Defender Developer Guide. There is no change to IoT Device Defender audit availability. This call returns one page. Use listViolationEventsPages to read subsequent pages. */
    listViolationEvents: bindOperation(listViolationEventsOperationDefinition),
    /** The IoT Device Defender detect feature will no longer be available to new customers starting August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026. To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect feature availability change in the IoT Device Defender Developer Guide. There is no change to IoT Device Defender audit availability. Success means AWS accepted the request. */
    putVerificationStateOnViolation: bindOperation(
      putVerificationStateOnViolationOperation(),
    ),
    /** Registers a CA certificate with Amazon Web Services IoT Core. There is no limit to the number of CA certificates you can register in your Amazon Web Services account. You can register up to 10 CA certificates with the same CA subject field per Amazon Web Services account. */
    registerCACertificate: bindOperation(registerCACertificateOperation()),
    /** Registers a device certificate with IoT in the same certificate mode as the signing CA. If you have more than one CA certificate that has the same subject field, you must specify the CA certificate that was used to sign the device certificate being registered. */
    registerCertificate: bindOperation(registerCertificateOperation()),
    /** Register a certificate that does not have a certificate authority (CA). For supported certificates, consult Certificate signing algorithms supported by IoT. */
    registerCertificateWithoutCA: bindOperation(
      registerCertificateWithoutCAOperation(),
    ),
    /** Provisions a thing in the device registry. RegisterThing calls other IoT control plane APIs. These calls might exceed your account level IoT Throttling Limits and cause throttle errors. Please contact Amazon Web Services Customer Support to raise your throttling limits if necessary. */
    registerThing: bindOperation(registerThingOperation()),
    /** Rejects a pending certificate transfer. After IoT rejects a certificate transfer, the certificate status changes from PENDING_TRANSFER to INACTIVE. Success means AWS accepted the request. */
    rejectCertificateTransfer: bindOperation(
      rejectCertificateTransferOperation(),
    ),
    /** Removes the given thing from the billing group. Success means AWS accepted the request. */
    removeThingFromBillingGroup: bindOperation(
      removeThingFromBillingGroupOperation(),
    ),
    /** Remove the specified thing from the specified group. Success means AWS accepted the request. */
    removeThingFromThingGroup: bindOperation(
      removeThingFromThingGroupOperation(),
    ),
    /** Replaces the rule. You must specify all parameters for the new rule. Creating rules is an administrator-level action. Any user who has permission to create rules will be able to access data processed by the rule. Success means AWS accepted the request. */
    replaceTopicRule: bindOperation(replaceTopicRuleOperation()),
    /** Searches the specified index. */
    searchIndex: bindOperation(searchIndexOperation()),
    /** Sets the default authorizer. This will be used if a websocket connection is made without specifying an authorizer. */
    setDefaultAuthorizer: bindOperation(setDefaultAuthorizerOperation()),
    /** Sets the specified version of the specified policy as the policy's default (operative) version. This action affects all certificates to which the policy is attached. To list the principals the policy is attached to, use the ListPrincipalPolicies action. Success means AWS accepted the request. */
    setDefaultPolicyVersion: bindOperation(setDefaultPolicyVersionOperation()),
    /** Sets the logging options. Success means AWS accepted the request. */
    setLoggingOptions: bindOperation(setLoggingOptionsOperation()),
    /** Sets the logging level. Success means AWS accepted the request. */
    setV2LoggingLevel: bindOperation(setV2LoggingLevelOperation()),
    /** Sets the logging options for the V2 logging service. Success means AWS accepted the request. */
    setV2LoggingOptions: bindOperation(setV2LoggingOptionsOperation()),
    /** Starts a task that applies a set of mitigation actions to the specified target. */
    startAuditMitigationActionsTask: bindOperation(
      startAuditMitigationActionsTaskOperation(),
    ),
    /** The IoT Device Defender detect feature will no longer be available to new customers starting August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026. To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect feature availability change in the IoT Device Defender Developer Guide. There is no change to IoT Device Defender audit availability. */
    startDetectMitigationActionsTask: bindOperation(
      startDetectMitigationActionsTaskOperation(),
    ),
    /** Starts an on-demand Device Defender audit. */
    startOnDemandAuditTask: bindOperation(startOnDemandAuditTaskOperation()),
    /** Creates a bulk thing provisioning task. */
    startThingRegistrationTask: bindOperation(
      startThingRegistrationTaskOperation(),
    ),
    /** Cancels a bulk thing provisioning task. Success means AWS accepted the request. */
    stopThingRegistrationTask: bindOperation(
      stopThingRegistrationTaskOperation(),
    ),
    /** Adds to or modifies the tags of the given resource. Tags are metadata which can be used to manage a resource. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation()),
    /** Tests if a specified principal is authorized to perform an IoT action on a specified resource. Use this to test and debug the authorization behavior of devices that connect to the IoT device gateway. */
    testAuthorization: bindOperation(testAuthorizationOperation()),
    /** Tests a custom authorization behavior by invoking a specified custom authorizer. Use this to test and debug the custom authorization behavior of devices that connect to the IoT device gateway. */
    testInvokeAuthorizer: bindOperation(testInvokeAuthorizerOperation()),
    /** Transfers the specified certificate to the specified Amazon Web Services account. */
    transferCertificate: bindOperation(transferCertificateOperation()),
    /** Removes the given tags (metadata) from the resource. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation()),
    /** Configures or reconfigures the Device Defender audit settings for this account. Settings include how audit notifications are sent and which audit checks are enabled or disabled. Success means AWS accepted the request. */
    updateAccountAuditConfiguration: bindOperation(
      updateAccountAuditConfigurationOperation(),
    ),
    /** Updates a Device Defender audit suppression. Success means AWS accepted the request. */
    updateAuditSuppression: bindOperation(updateAuditSuppressionOperation()),
    /** Updates an authorizer. */
    updateAuthorizer: bindOperation(updateAuthorizerOperation()),
    /** Updates information about the billing group. */
    updateBillingGroup: bindOperation(updateBillingGroupOperation()),
    /** Updates a registered CA certificate. Success means AWS accepted the request. */
    updateCACertificate: bindOperation(updateCACertificateOperation()),
    /** Updates the status of the specified certificate. This operation is idempotent. Success means AWS accepted the request. */
    updateCertificate: bindOperation(updateCertificateOperation()),
    /** Updates a certificate provider. */
    updateCertificateProvider: bindOperation(
      updateCertificateProviderOperation(),
    ),
    /** Update information about a command or mark a command for deprecation. */
    updateCommand: bindOperation(updateCommandOperation()),
    /** The IoT Device Defender detect feature will no longer be available to new customers starting August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026. To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect feature availability change in the IoT Device Defender Developer Guide. There is no change to IoT Device Defender audit availability. */
    updateCustomMetric: bindOperation(updateCustomMetricOperation()),
    /** The IoT Device Defender detect feature will no longer be available to new customers starting August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026. To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect feature availability change in the IoT Device Defender Developer Guide. There is no change to IoT Device Defender audit availability. */
    updateDimension: bindOperation(updateDimensionOperation()),
    /** Updates values stored in the domain configuration. Domain configurations for default endpoints can't be updated. */
    updateDomainConfiguration: bindOperation(
      updateDomainConfigurationOperation(),
    ),
    /** Updates a dynamic thing group. */
    updateDynamicThingGroup: bindOperation(updateDynamicThingGroupOperation()),
    /** Updates the encryption configuration. By default, Amazon Web Services IoT Core encrypts your data at rest using Amazon Web Services owned keys. Amazon Web Services IoT Core also supports symmetric customer managed keys from Key Management Service (KMS). With customer managed keys, you create, own, and manage the KMS keys in your Amazon Web Services account. Success means AWS accepted the request. */
    updateEncryptionConfiguration: bindOperation(
      updateEncryptionConfigurationOperation(),
    ),
    /** Updates the event configurations. Success means AWS accepted the request. */
    updateEventConfigurations: bindOperation(
      updateEventConfigurationsOperation(),
    ),
    /** Updates the data for a fleet metric. Success means AWS accepted the request. */
    updateFleetMetric: bindOperation(updateFleetMetricOperation()),
    /** Updates the search configuration. Success means AWS accepted the request. */
    updateIndexingConfiguration: bindOperation(
      updateIndexingConfigurationOperation(),
    ),
    /** Updates supported fields of the specified job. Success means AWS accepted the request. */
    updateJob: bindOperation(updateJobOperation()),
    /** Updates the definition for the specified mitigation action. */
    updateMitigationAction: bindOperation(updateMitigationActionOperation()),
    /** Updates the supported fields for a specific software package. Success means AWS accepted the request. */
    updatePackage: bindOperation(updatePackageOperation()),
    /** Updates the software package configuration. Success means AWS accepted the request. */
    updatePackageConfiguration: bindOperation(
      updatePackageConfigurationOperation(),
    ),
    /** Updates the supported fields for a specific package version. Success means AWS accepted the request. */
    updatePackageVersion: bindOperation(updatePackageVersionOperation()),
    /** Updates a provisioning template. Success means AWS accepted the request. */
    updateProvisioningTemplate: bindOperation(
      updateProvisioningTemplateOperation(),
    ),
    /** Updates a role alias. */
    updateRoleAlias: bindOperation(updateRoleAliasOperation()),
    /** Updates a scheduled audit, including which checks are performed and how often the audit takes place. */
    updateScheduledAudit: bindOperation(updateScheduledAuditOperation()),
    /** The IoT Device Defender detect feature will no longer be available to new customers starting August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026. To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect feature availability change in the IoT Device Defender Developer Guide. There is no change to IoT Device Defender audit availability. */
    updateSecurityProfile: bindOperation(updateSecurityProfileOperation()),
    /** Updates an existing stream. The stream version will be incremented by one. */
    updateStream: bindOperation(updateStreamOperation()),
    /** Updates the data for a thing. Success means AWS accepted the request. */
    updateThing: bindOperation(updateThingOperation()),
    /** Update a thing group. */
    updateThingGroup: bindOperation(updateThingGroupOperation()),
    /** Updates the groups to which the thing belongs. Success means AWS accepted the request. */
    updateThingGroupsForThing: bindOperation(
      updateThingGroupsForThingOperation(),
    ),
    /** Updates a thing type. Success means AWS accepted the request. */
    updateThingType: bindOperation(updateThingTypeOperation()),
    /** Updates a topic rule destination. You use this to change the status, endpoint URL, or confirmation URL of the destination. Success means AWS accepted the request. */
    updateTopicRuleDestination: bindOperation(
      updateTopicRuleDestinationOperation(),
    ),
    /** The IoT Device Defender detect feature will no longer be available to new customers starting August 31, 2026. If you would like to use the detect feature, sign up prior to August 31, 2026. To learn about alternatives to IoT Device Defender detect, see IoT Device Defender detect feature availability change in the IoT Device Defender Developer Guide. There is no change to IoT Device Defender audit availability. */
    validateSecurityProfileBehaviors: bindOperation(
      validateSecurityProfileBehaviorsOperation(),
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getBehaviorModelTrainingSummariesPages: bindOperationPages(
      getBehaviorModelTrainingSummariesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listActiveViolationsPages: bindOperationPages(
      listActiveViolationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAttachedPoliciesPages: bindOperationPages(
      listAttachedPoliciesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAuditFindingsPages: bindOperationPages(
      listAuditFindingsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAuditMitigationActionsExecutionsPages: bindOperationPages(
      listAuditMitigationActionsExecutionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAuditMitigationActionsTasksPages: bindOperationPages(
      listAuditMitigationActionsTasksOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAuditSuppressionsPages: bindOperationPages(
      listAuditSuppressionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAuditTasksPages: bindOperationPages(listAuditTasksOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAuthorizersPages: bindOperationPages(
      listAuthorizersOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listBillingGroupsPages: bindOperationPages(
      listBillingGroupsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listCACertificatesPages: bindOperationPages(
      listCACertificatesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listCertificatesPages: bindOperationPages(
      listCertificatesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listCertificatesByCAPages: bindOperationPages(
      listCertificatesByCAOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listCommandExecutionsPages: bindOperationPages(
      listCommandExecutionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listCommandsPages: bindOperationPages(listCommandsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listCustomMetricsPages: bindOperationPages(
      listCustomMetricsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listDetectMitigationActionsExecutionsPages: bindOperationPages(
      listDetectMitigationActionsExecutionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listDetectMitigationActionsTasksPages: bindOperationPages(
      listDetectMitigationActionsTasksOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listDimensionsPages: bindOperationPages(listDimensionsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listDomainConfigurationsPages: bindOperationPages(
      listDomainConfigurationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listFleetMetricsPages: bindOperationPages(
      listFleetMetricsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listIndicesPages: bindOperationPages(listIndicesOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listJobExecutionsForJobPages: bindOperationPages(
      listJobExecutionsForJobOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listJobExecutionsForThingPages: bindOperationPages(
      listJobExecutionsForThingOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listJobTemplatesPages: bindOperationPages(
      listJobTemplatesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listJobsPages: bindOperationPages(listJobsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listManagedJobTemplatesPages: bindOperationPages(
      listManagedJobTemplatesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listMetricValuesPages: bindOperationPages(
      listMetricValuesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listMitigationActionsPages: bindOperationPages(
      listMitigationActionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listOTAUpdatesPages: bindOperationPages(listOTAUpdatesOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listOutgoingCertificatesPages: bindOperationPages(
      listOutgoingCertificatesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPackageVersionsPages: bindOperationPages(
      listPackageVersionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPackagesPages: bindOperationPages(listPackagesOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPoliciesPages: bindOperationPages(listPoliciesOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPolicyPrincipalsPages: bindOperationPages(
      listPolicyPrincipalsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPrincipalPoliciesPages: bindOperationPages(
      listPrincipalPoliciesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPrincipalThingsPages: bindOperationPages(
      listPrincipalThingsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPrincipalThingsV2Pages: bindOperationPages(
      listPrincipalThingsV2OperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listProvisioningTemplateVersionsPages: bindOperationPages(
      listProvisioningTemplateVersionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listProvisioningTemplatesPages: bindOperationPages(
      listProvisioningTemplatesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listRelatedResourcesForAuditFindingPages: bindOperationPages(
      listRelatedResourcesForAuditFindingOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listRoleAliasesPages: bindOperationPages(
      listRoleAliasesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listSbomValidationResultsPages: bindOperationPages(
      listSbomValidationResultsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listScheduledAuditsPages: bindOperationPages(
      listScheduledAuditsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listSecurityProfilesPages: bindOperationPages(
      listSecurityProfilesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listSecurityProfilesForTargetPages: bindOperationPages(
      listSecurityProfilesForTargetOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listStreamsPages: bindOperationPages(listStreamsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listTagsForResourcePages: bindOperationPages(
      listTagsForResourceOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listTargetsForPolicyPages: bindOperationPages(
      listTargetsForPolicyOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listTargetsForSecurityProfilePages: bindOperationPages(
      listTargetsForSecurityProfileOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listThingGroupsPages: bindOperationPages(
      listThingGroupsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listThingGroupsForThingPages: bindOperationPages(
      listThingGroupsForThingOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listThingPrincipalsPages: bindOperationPages(
      listThingPrincipalsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listThingPrincipalsV2Pages: bindOperationPages(
      listThingPrincipalsV2OperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listThingRegistrationTaskReportsPages: bindOperationPages(
      listThingRegistrationTaskReportsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listThingRegistrationTasksPages: bindOperationPages(
      listThingRegistrationTasksOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listThingTypesPages: bindOperationPages(listThingTypesOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listThingsPages: bindOperationPages(listThingsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listThingsInBillingGroupPages: bindOperationPages(
      listThingsInBillingGroupOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listThingsInThingGroupPages: bindOperationPages(
      listThingsInThingGroupOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listTopicRuleDestinationsPages: bindOperationPages(
      listTopicRuleDestinationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listTopicRulesPages: bindOperationPages(listTopicRulesOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listV2LoggingLevelsPages: bindOperationPages(
      listV2LoggingLevelsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listViolationEventsPages: bindOperationPages(
      listViolationEventsOperationDefinition,
    ),
  };
});
