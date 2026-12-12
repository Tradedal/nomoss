import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import {
  awsQueryClient as AwsClient,
  awsQueryOperationClient as AwsOperationClient,
  awsQueryOperation,
} from "@nomoss/aws-sdk/rest-xml-codecs";
import { map as FxEffect_map } from "effect/Effect";
import { Void as FxSchema_Void } from "effect/Schema";
import {
  AcceptReservedNodeExchangeInputMessage as Schemas_AcceptReservedNodeExchangeInputMessage,
  AcceptReservedNodeExchangeOutputMessage as Schemas_AcceptReservedNodeExchangeOutputMessage,
  AccessToClusterDeniedFault as Schemas_AccessToClusterDeniedFault,
  AccessToSnapshotDeniedFault as Schemas_AccessToSnapshotDeniedFault,
  AccountAttributeList as Schemas_AccountAttributeList,
  AssociateDataShareConsumerMessage as Schemas_AssociateDataShareConsumerMessage,
  AuthenticationProfileAlreadyExistsFault as Schemas_AuthenticationProfileAlreadyExistsFault,
  AuthenticationProfileNotFoundFault as Schemas_AuthenticationProfileNotFoundFault,
  AuthenticationProfileQuotaExceededFault as Schemas_AuthenticationProfileQuotaExceededFault,
  AuthorizationAlreadyExistsFault as Schemas_AuthorizationAlreadyExistsFault,
  AuthorizationNotFoundFault as Schemas_AuthorizationNotFoundFault,
  AuthorizationQuotaExceededFault as Schemas_AuthorizationQuotaExceededFault,
  AuthorizeClusterSecurityGroupIngressMessage as Schemas_AuthorizeClusterSecurityGroupIngressMessage,
  AuthorizeClusterSecurityGroupIngressResult as Schemas_AuthorizeClusterSecurityGroupIngressResult,
  AuthorizeDataShareMessage as Schemas_AuthorizeDataShareMessage,
  AuthorizeEndpointAccessMessage as Schemas_AuthorizeEndpointAccessMessage,
  AuthorizeSnapshotAccessMessage as Schemas_AuthorizeSnapshotAccessMessage,
  AuthorizeSnapshotAccessResult as Schemas_AuthorizeSnapshotAccessResult,
  BatchDeleteClusterSnapshotsRequest as Schemas_BatchDeleteClusterSnapshotsRequest,
  BatchDeleteClusterSnapshotsResult as Schemas_BatchDeleteClusterSnapshotsResult,
  BatchDeleteRequestSizeExceededFault as Schemas_BatchDeleteRequestSizeExceededFault,
  BatchModifyClusterSnapshotsLimitExceededFault as Schemas_BatchModifyClusterSnapshotsLimitExceededFault,
  BatchModifyClusterSnapshotsMessage as Schemas_BatchModifyClusterSnapshotsMessage,
  BatchModifyClusterSnapshotsOutputMessage as Schemas_BatchModifyClusterSnapshotsOutputMessage,
  BucketNotFoundFault as Schemas_BucketNotFoundFault,
  CancelResizeMessage as Schemas_CancelResizeMessage,
  ClusterAlreadyExistsFault as Schemas_ClusterAlreadyExistsFault,
  ClusterCredentials as Schemas_ClusterCredentials,
  ClusterDbRevisionsMessage as Schemas_ClusterDbRevisionsMessage,
  ClusterExtendedCredentials as Schemas_ClusterExtendedCredentials,
  ClusterNotFoundFault as Schemas_ClusterNotFoundFault,
  ClusterOnLatestRevisionFault as Schemas_ClusterOnLatestRevisionFault,
  ClusterParameterGroupAlreadyExistsFault as Schemas_ClusterParameterGroupAlreadyExistsFault,
  ClusterParameterGroupDetails as Schemas_ClusterParameterGroupDetails,
  ClusterParameterGroupNameMessage as Schemas_ClusterParameterGroupNameMessage,
  ClusterParameterGroupNotFoundFault as Schemas_ClusterParameterGroupNotFoundFault,
  ClusterParameterGroupQuotaExceededFault as Schemas_ClusterParameterGroupQuotaExceededFault,
  ClusterParameterGroupsMessage as Schemas_ClusterParameterGroupsMessage,
  ClusterQuotaExceededFault as Schemas_ClusterQuotaExceededFault,
  ClusterSecurityGroupAlreadyExistsFault as Schemas_ClusterSecurityGroupAlreadyExistsFault,
  ClusterSecurityGroupMessage as Schemas_ClusterSecurityGroupMessage,
  ClusterSecurityGroupNotFoundFault as Schemas_ClusterSecurityGroupNotFoundFault,
  ClusterSecurityGroupQuotaExceededFault as Schemas_ClusterSecurityGroupQuotaExceededFault,
  ClusterSnapshotAlreadyExistsFault as Schemas_ClusterSnapshotAlreadyExistsFault,
  ClusterSnapshotNotFoundFault as Schemas_ClusterSnapshotNotFoundFault,
  ClusterSnapshotQuotaExceededFault as Schemas_ClusterSnapshotQuotaExceededFault,
  ClusterSubnetGroupAlreadyExistsFault as Schemas_ClusterSubnetGroupAlreadyExistsFault,
  ClusterSubnetGroupMessage as Schemas_ClusterSubnetGroupMessage,
  ClusterSubnetGroupNotFoundFault as Schemas_ClusterSubnetGroupNotFoundFault,
  ClusterSubnetGroupQuotaExceededFault as Schemas_ClusterSubnetGroupQuotaExceededFault,
  ClusterSubnetQuotaExceededFault as Schemas_ClusterSubnetQuotaExceededFault,
  ClustersMessage as Schemas_ClustersMessage,
  ClusterVersionsMessage as Schemas_ClusterVersionsMessage,
  ConflictPolicyUpdateFault as Schemas_ConflictPolicyUpdateFault,
  CopyClusterSnapshotMessage as Schemas_CopyClusterSnapshotMessage,
  CopyClusterSnapshotResult as Schemas_CopyClusterSnapshotResult,
  CopyToRegionDisabledFault as Schemas_CopyToRegionDisabledFault,
  CreateAuthenticationProfileMessage as Schemas_CreateAuthenticationProfileMessage,
  CreateAuthenticationProfileResult as Schemas_CreateAuthenticationProfileResult,
  CreateClusterMessage as Schemas_CreateClusterMessage,
  CreateClusterParameterGroupMessage as Schemas_CreateClusterParameterGroupMessage,
  CreateClusterParameterGroupResult as Schemas_CreateClusterParameterGroupResult,
  CreateClusterResult as Schemas_CreateClusterResult,
  CreateClusterSecurityGroupMessage as Schemas_CreateClusterSecurityGroupMessage,
  CreateClusterSecurityGroupResult as Schemas_CreateClusterSecurityGroupResult,
  CreateClusterSnapshotMessage as Schemas_CreateClusterSnapshotMessage,
  CreateClusterSnapshotResult as Schemas_CreateClusterSnapshotResult,
  CreateClusterSubnetGroupMessage as Schemas_CreateClusterSubnetGroupMessage,
  CreateClusterSubnetGroupResult as Schemas_CreateClusterSubnetGroupResult,
  CreateCustomDomainAssociationMessage as Schemas_CreateCustomDomainAssociationMessage,
  CreateCustomDomainAssociationResult as Schemas_CreateCustomDomainAssociationResult,
  CreateEndpointAccessMessage as Schemas_CreateEndpointAccessMessage,
  CreateEventSubscriptionMessage as Schemas_CreateEventSubscriptionMessage,
  CreateEventSubscriptionResult as Schemas_CreateEventSubscriptionResult,
  CreateHsmClientCertificateMessage as Schemas_CreateHsmClientCertificateMessage,
  CreateHsmClientCertificateResult as Schemas_CreateHsmClientCertificateResult,
  CreateHsmConfigurationMessage as Schemas_CreateHsmConfigurationMessage,
  CreateHsmConfigurationResult as Schemas_CreateHsmConfigurationResult,
  CreateIntegrationMessage as Schemas_CreateIntegrationMessage,
  CreateQev2IdcApplicationMessage as Schemas_CreateQev2IdcApplicationMessage,
  CreateQev2IdcApplicationResult as Schemas_CreateQev2IdcApplicationResult,
  CreateRedshiftIdcApplicationMessage as Schemas_CreateRedshiftIdcApplicationMessage,
  CreateRedshiftIdcApplicationResult as Schemas_CreateRedshiftIdcApplicationResult,
  CreateScheduledActionMessage as Schemas_CreateScheduledActionMessage,
  CreateSnapshotCopyGrantMessage as Schemas_CreateSnapshotCopyGrantMessage,
  CreateSnapshotCopyGrantResult as Schemas_CreateSnapshotCopyGrantResult,
  CreateSnapshotScheduleMessage as Schemas_CreateSnapshotScheduleMessage,
  CreateTagsMessage as Schemas_CreateTagsMessage,
  CreateUsageLimitMessage as Schemas_CreateUsageLimitMessage,
  CustomCnameAssociationFault as Schemas_CustomCnameAssociationFault,
  CustomDomainAssociationNotFoundFault as Schemas_CustomDomainAssociationNotFoundFault,
  CustomDomainAssociationsMessage as Schemas_CustomDomainAssociationsMessage,
  CustomerStorageMessage as Schemas_CustomerStorageMessage,
  DataShare1 as Schemas_DataShare1,
  DeauthorizeDataShareMessage as Schemas_DeauthorizeDataShareMessage,
  DeleteAuthenticationProfileMessage as Schemas_DeleteAuthenticationProfileMessage,
  DeleteAuthenticationProfileResult as Schemas_DeleteAuthenticationProfileResult,
  DeleteClusterMessage as Schemas_DeleteClusterMessage,
  DeleteClusterParameterGroupMessage as Schemas_DeleteClusterParameterGroupMessage,
  DeleteClusterResult as Schemas_DeleteClusterResult,
  DeleteClusterSecurityGroupMessage as Schemas_DeleteClusterSecurityGroupMessage,
  DeleteClusterSnapshotMessage1 as Schemas_DeleteClusterSnapshotMessage1,
  DeleteClusterSnapshotResult as Schemas_DeleteClusterSnapshotResult,
  DeleteClusterSubnetGroupMessage as Schemas_DeleteClusterSubnetGroupMessage,
  DeleteCustomDomainAssociationMessage as Schemas_DeleteCustomDomainAssociationMessage,
  DeleteEndpointAccessMessage as Schemas_DeleteEndpointAccessMessage,
  DeleteEventSubscriptionMessage as Schemas_DeleteEventSubscriptionMessage,
  DeleteHsmClientCertificateMessage as Schemas_DeleteHsmClientCertificateMessage,
  DeleteHsmConfigurationMessage as Schemas_DeleteHsmConfigurationMessage,
  DeleteIntegrationMessage as Schemas_DeleteIntegrationMessage,
  DeleteQev2IdcApplicationMessage as Schemas_DeleteQev2IdcApplicationMessage,
  DeleteRedshiftIdcApplicationMessage as Schemas_DeleteRedshiftIdcApplicationMessage,
  DeleteResourcePolicyMessage as Schemas_DeleteResourcePolicyMessage,
  DeleteScheduledActionMessage as Schemas_DeleteScheduledActionMessage,
  DeleteSnapshotCopyGrantMessage as Schemas_DeleteSnapshotCopyGrantMessage,
  DeleteSnapshotScheduleMessage as Schemas_DeleteSnapshotScheduleMessage,
  DeleteTagsMessage as Schemas_DeleteTagsMessage,
  DeleteUsageLimitMessage as Schemas_DeleteUsageLimitMessage,
  DependentServiceAccessDeniedFault as Schemas_DependentServiceAccessDeniedFault,
  DependentServiceRequestThrottlingFault as Schemas_DependentServiceRequestThrottlingFault,
  DependentServiceUnavailableFault as Schemas_DependentServiceUnavailableFault,
  DeregisterNamespaceInputMessage as Schemas_DeregisterNamespaceInputMessage,
  DeregisterNamespaceOutputMessage as Schemas_DeregisterNamespaceOutputMessage,
  DescribeAccountAttributesMessage as Schemas_DescribeAccountAttributesMessage,
  DescribeAuthenticationProfilesMessage as Schemas_DescribeAuthenticationProfilesMessage,
  DescribeAuthenticationProfilesResult as Schemas_DescribeAuthenticationProfilesResult,
  DescribeClusterDbRevisionsMessage as Schemas_DescribeClusterDbRevisionsMessage,
  DescribeClusterParameterGroupsMessage as Schemas_DescribeClusterParameterGroupsMessage,
  DescribeClusterParametersMessage as Schemas_DescribeClusterParametersMessage,
  DescribeClusterSecurityGroupsMessage as Schemas_DescribeClusterSecurityGroupsMessage,
  DescribeClusterSnapshotsMessage as Schemas_DescribeClusterSnapshotsMessage,
  DescribeClusterSubnetGroupsMessage as Schemas_DescribeClusterSubnetGroupsMessage,
  DescribeClustersMessage as Schemas_DescribeClustersMessage,
  DescribeClusterTracksMessage as Schemas_DescribeClusterTracksMessage,
  DescribeClusterVersionsMessage as Schemas_DescribeClusterVersionsMessage,
  DescribeCustomDomainAssociationsMessage as Schemas_DescribeCustomDomainAssociationsMessage,
  DescribeDataSharesForConsumerMessage as Schemas_DescribeDataSharesForConsumerMessage,
  DescribeDataSharesForConsumerResult as Schemas_DescribeDataSharesForConsumerResult,
  DescribeDataSharesForProducerMessage as Schemas_DescribeDataSharesForProducerMessage,
  DescribeDataSharesForProducerResult as Schemas_DescribeDataSharesForProducerResult,
  DescribeDataSharesMessage as Schemas_DescribeDataSharesMessage,
  DescribeDataSharesResult as Schemas_DescribeDataSharesResult,
  DescribeDefaultClusterParametersMessage as Schemas_DescribeDefaultClusterParametersMessage,
  DescribeDefaultClusterParametersResult as Schemas_DescribeDefaultClusterParametersResult,
  DescribeEndpointAccessMessage as Schemas_DescribeEndpointAccessMessage,
  DescribeEndpointAuthorizationMessage as Schemas_DescribeEndpointAuthorizationMessage,
  DescribeEventCategoriesMessage as Schemas_DescribeEventCategoriesMessage,
  DescribeEventSubscriptionsMessage as Schemas_DescribeEventSubscriptionsMessage,
  DescribeEventsMessage as Schemas_DescribeEventsMessage,
  DescribeHsmClientCertificatesMessage as Schemas_DescribeHsmClientCertificatesMessage,
  DescribeHsmConfigurationsMessage as Schemas_DescribeHsmConfigurationsMessage,
  DescribeInboundIntegrationsMessage as Schemas_DescribeInboundIntegrationsMessage,
  DescribeIntegrationsMessage as Schemas_DescribeIntegrationsMessage,
  DescribeLoggingStatusMessage as Schemas_DescribeLoggingStatusMessage,
  DescribeNodeConfigurationOptionsMessage as Schemas_DescribeNodeConfigurationOptionsMessage,
  DescribeOrderableClusterOptionsMessage as Schemas_DescribeOrderableClusterOptionsMessage,
  DescribePartnersInputMessage as Schemas_DescribePartnersInputMessage,
  DescribePartnersOutputMessage as Schemas_DescribePartnersOutputMessage,
  DescribeQev2IdcApplicationsMessage as Schemas_DescribeQev2IdcApplicationsMessage,
  DescribeQev2IdcApplicationsResult as Schemas_DescribeQev2IdcApplicationsResult,
  DescribeRedshiftIdcApplicationsMessage as Schemas_DescribeRedshiftIdcApplicationsMessage,
  DescribeRedshiftIdcApplicationsResult as Schemas_DescribeRedshiftIdcApplicationsResult,
  DescribeReservedNodeExchangeStatusInputMessage as Schemas_DescribeReservedNodeExchangeStatusInputMessage,
  DescribeReservedNodeExchangeStatusOutputMessage as Schemas_DescribeReservedNodeExchangeStatusOutputMessage,
  DescribeReservedNodeOfferingsMessage as Schemas_DescribeReservedNodeOfferingsMessage,
  DescribeReservedNodesMessage as Schemas_DescribeReservedNodesMessage,
  DescribeResizeMessage as Schemas_DescribeResizeMessage,
  DescribeScheduledActionsMessage as Schemas_DescribeScheduledActionsMessage,
  DescribeSnapshotCopyGrantsMessage as Schemas_DescribeSnapshotCopyGrantsMessage,
  DescribeSnapshotSchedulesMessage as Schemas_DescribeSnapshotSchedulesMessage,
  DescribeSnapshotSchedulesOutputMessage as Schemas_DescribeSnapshotSchedulesOutputMessage,
  DescribeTableRestoreStatusMessage as Schemas_DescribeTableRestoreStatusMessage,
  DescribeTagsMessage as Schemas_DescribeTagsMessage,
  DescribeUsageLimitsMessage as Schemas_DescribeUsageLimitsMessage,
  DisableLoggingMessage as Schemas_DisableLoggingMessage,
  DisableSnapshotCopyMessage as Schemas_DisableSnapshotCopyMessage,
  DisableSnapshotCopyResult as Schemas_DisableSnapshotCopyResult,
  DisassociateDataShareConsumerMessage as Schemas_DisassociateDataShareConsumerMessage,
  EnableLoggingMessage as Schemas_EnableLoggingMessage,
  EnableSnapshotCopyMessage as Schemas_EnableSnapshotCopyMessage,
  EnableSnapshotCopyResult as Schemas_EnableSnapshotCopyResult,
  EndpointAccess1 as Schemas_EndpointAccess1,
  EndpointAccessList as Schemas_EndpointAccessList,
  EndpointAlreadyExistsFault as Schemas_EndpointAlreadyExistsFault,
  EndpointAuthorization1 as Schemas_EndpointAuthorization1,
  EndpointAuthorizationAlreadyExistsFault as Schemas_EndpointAuthorizationAlreadyExistsFault,
  EndpointAuthorizationList as Schemas_EndpointAuthorizationList,
  EndpointAuthorizationNotFoundFault as Schemas_EndpointAuthorizationNotFoundFault,
  EndpointAuthorizationsPerClusterLimitExceededFault as Schemas_EndpointAuthorizationsPerClusterLimitExceededFault,
  EndpointNotFoundFault as Schemas_EndpointNotFoundFault,
  EndpointsPerAuthorizationLimitExceededFault as Schemas_EndpointsPerAuthorizationLimitExceededFault,
  EndpointsPerClusterLimitExceededFault as Schemas_EndpointsPerClusterLimitExceededFault,
  EventCategoriesMessage as Schemas_EventCategoriesMessage,
  EventSubscriptionQuotaExceededFault as Schemas_EventSubscriptionQuotaExceededFault,
  EventSubscriptionsMessage as Schemas_EventSubscriptionsMessage,
  EventsMessage as Schemas_EventsMessage,
  FailoverPrimaryComputeInputMessage as Schemas_FailoverPrimaryComputeInputMessage,
  FailoverPrimaryComputeResult as Schemas_FailoverPrimaryComputeResult,
  GetClusterCredentialsMessage as Schemas_GetClusterCredentialsMessage,
  GetClusterCredentialsWithIAMMessage as Schemas_GetClusterCredentialsWithIAMMessage,
  GetIdentityCenterAuthTokenRequest as Schemas_GetIdentityCenterAuthTokenRequest,
  GetIdentityCenterAuthTokenResponse as Schemas_GetIdentityCenterAuthTokenResponse,
  GetReservedNodeExchangeConfigurationOptionsInputMessage as Schemas_GetReservedNodeExchangeConfigurationOptionsInputMessage,
  GetReservedNodeExchangeConfigurationOptionsOutputMessage as Schemas_GetReservedNodeExchangeConfigurationOptionsOutputMessage,
  GetReservedNodeExchangeOfferingsInputMessage as Schemas_GetReservedNodeExchangeOfferingsInputMessage,
  GetReservedNodeExchangeOfferingsOutputMessage as Schemas_GetReservedNodeExchangeOfferingsOutputMessage,
  GetResourcePolicyMessage as Schemas_GetResourcePolicyMessage,
  GetResourcePolicyResult as Schemas_GetResourcePolicyResult,
  HsmClientCertificateAlreadyExistsFault as Schemas_HsmClientCertificateAlreadyExistsFault,
  HsmClientCertificateMessage as Schemas_HsmClientCertificateMessage,
  HsmClientCertificateNotFoundFault as Schemas_HsmClientCertificateNotFoundFault,
  HsmClientCertificateQuotaExceededFault as Schemas_HsmClientCertificateQuotaExceededFault,
  HsmConfigurationAlreadyExistsFault as Schemas_HsmConfigurationAlreadyExistsFault,
  HsmConfigurationMessage as Schemas_HsmConfigurationMessage,
  HsmConfigurationNotFoundFault as Schemas_HsmConfigurationNotFoundFault,
  HsmConfigurationQuotaExceededFault as Schemas_HsmConfigurationQuotaExceededFault,
  InboundIntegrationsMessage as Schemas_InboundIntegrationsMessage,
  IncompatibleOrderableOptions as Schemas_IncompatibleOrderableOptions,
  InProgressTableRestoreQuotaExceededFault as Schemas_InProgressTableRestoreQuotaExceededFault,
  InsufficientClusterCapacityFault as Schemas_InsufficientClusterCapacityFault,
  InsufficientS3BucketPolicyFault as Schemas_InsufficientS3BucketPolicyFault,
  Integration1 as Schemas_Integration1,
  IntegrationAlreadyExistsFault as Schemas_IntegrationAlreadyExistsFault,
  IntegrationConflictOperationFault as Schemas_IntegrationConflictOperationFault,
  IntegrationConflictStateFault as Schemas_IntegrationConflictStateFault,
  IntegrationNotFoundFault as Schemas_IntegrationNotFoundFault,
  IntegrationQuotaExceededFault as Schemas_IntegrationQuotaExceededFault,
  IntegrationSourceNotFoundFault as Schemas_IntegrationSourceNotFoundFault,
  IntegrationsMessage as Schemas_IntegrationsMessage,
  IntegrationTargetNotFoundFault as Schemas_IntegrationTargetNotFoundFault,
  InvalidAuthenticationProfileRequestFault as Schemas_InvalidAuthenticationProfileRequestFault,
  InvalidAuthorizationStateFault as Schemas_InvalidAuthorizationStateFault,
  InvalidClusterParameterGroupStateFault as Schemas_InvalidClusterParameterGroupStateFault,
  InvalidClusterSecurityGroupStateFault as Schemas_InvalidClusterSecurityGroupStateFault,
  InvalidClusterSnapshotScheduleStateFault as Schemas_InvalidClusterSnapshotScheduleStateFault,
  InvalidClusterSnapshotStateFault as Schemas_InvalidClusterSnapshotStateFault,
  InvalidClusterStateFault as Schemas_InvalidClusterStateFault,
  InvalidClusterSubnetGroupStateFault as Schemas_InvalidClusterSubnetGroupStateFault,
  InvalidClusterSubnetStateFault as Schemas_InvalidClusterSubnetStateFault,
  InvalidClusterTrackFault as Schemas_InvalidClusterTrackFault,
  InvalidDataShareFault as Schemas_InvalidDataShareFault,
  InvalidElasticIpFault as Schemas_InvalidElasticIpFault,
  InvalidEndpointStateFault as Schemas_InvalidEndpointStateFault,
  InvalidHsmClientCertificateStateFault as Schemas_InvalidHsmClientCertificateStateFault,
  InvalidHsmConfigurationStateFault as Schemas_InvalidHsmConfigurationStateFault,
  InvalidNamespaceFault as Schemas_InvalidNamespaceFault,
  InvalidPolicyFault as Schemas_InvalidPolicyFault,
  InvalidReservedNodeStateFault as Schemas_InvalidReservedNodeStateFault,
  InvalidRestoreFault as Schemas_InvalidRestoreFault,
  InvalidRetentionPeriodFault as Schemas_InvalidRetentionPeriodFault,
  InvalidS3BucketNameFault as Schemas_InvalidS3BucketNameFault,
  InvalidS3KeyPrefixFault as Schemas_InvalidS3KeyPrefixFault,
  InvalidScheduledActionFault as Schemas_InvalidScheduledActionFault,
  InvalidScheduleFault as Schemas_InvalidScheduleFault,
  InvalidSnapshotCopyGrantStateFault as Schemas_InvalidSnapshotCopyGrantStateFault,
  InvalidSubnet as Schemas_InvalidSubnet,
  InvalidSubscriptionStateFault as Schemas_InvalidSubscriptionStateFault,
  InvalidTableRestoreArgumentFault as Schemas_InvalidTableRestoreArgumentFault,
  InvalidTagFault as Schemas_InvalidTagFault,
  InvalidUsageLimitFault as Schemas_InvalidUsageLimitFault,
  InvalidVPCNetworkStateFault as Schemas_InvalidVPCNetworkStateFault,
  Ipv6CidrBlockNotFoundFault as Schemas_Ipv6CidrBlockNotFoundFault,
  LakehouseConfiguration as Schemas_LakehouseConfiguration,
  LimitExceededFault as Schemas_LimitExceededFault,
  ListRecommendationsMessage as Schemas_ListRecommendationsMessage,
  ListRecommendationsResult as Schemas_ListRecommendationsResult,
  LoggingStatus as Schemas_LoggingStatus,
  ModifyAquaInputMessage as Schemas_ModifyAquaInputMessage,
  ModifyAquaOutputMessage as Schemas_ModifyAquaOutputMessage,
  ModifyAuthenticationProfileMessage as Schemas_ModifyAuthenticationProfileMessage,
  ModifyAuthenticationProfileResult as Schemas_ModifyAuthenticationProfileResult,
  ModifyClusterDbRevisionMessage as Schemas_ModifyClusterDbRevisionMessage,
  ModifyClusterDbRevisionResult as Schemas_ModifyClusterDbRevisionResult,
  ModifyClusterIamRolesMessage as Schemas_ModifyClusterIamRolesMessage,
  ModifyClusterIamRolesResult as Schemas_ModifyClusterIamRolesResult,
  ModifyClusterMaintenanceMessage as Schemas_ModifyClusterMaintenanceMessage,
  ModifyClusterMaintenanceResult as Schemas_ModifyClusterMaintenanceResult,
  ModifyClusterMessage as Schemas_ModifyClusterMessage,
  ModifyClusterParameterGroupMessage as Schemas_ModifyClusterParameterGroupMessage,
  ModifyClusterResult as Schemas_ModifyClusterResult,
  ModifyClusterSnapshotMessage as Schemas_ModifyClusterSnapshotMessage,
  ModifyClusterSnapshotResult as Schemas_ModifyClusterSnapshotResult,
  ModifyClusterSnapshotScheduleMessage as Schemas_ModifyClusterSnapshotScheduleMessage,
  ModifyClusterSubnetGroupMessage as Schemas_ModifyClusterSubnetGroupMessage,
  ModifyClusterSubnetGroupResult as Schemas_ModifyClusterSubnetGroupResult,
  ModifyCustomDomainAssociationMessage as Schemas_ModifyCustomDomainAssociationMessage,
  ModifyCustomDomainAssociationResult as Schemas_ModifyCustomDomainAssociationResult,
  ModifyEndpointAccessMessage as Schemas_ModifyEndpointAccessMessage,
  ModifyEventSubscriptionMessage as Schemas_ModifyEventSubscriptionMessage,
  ModifyEventSubscriptionResult as Schemas_ModifyEventSubscriptionResult,
  ModifyIntegrationMessage as Schemas_ModifyIntegrationMessage,
  ModifyLakehouseConfigurationMessage as Schemas_ModifyLakehouseConfigurationMessage,
  ModifyQev2IdcApplicationMessage as Schemas_ModifyQev2IdcApplicationMessage,
  ModifyQev2IdcApplicationResult as Schemas_ModifyQev2IdcApplicationResult,
  ModifyRedshiftIdcApplicationMessage as Schemas_ModifyRedshiftIdcApplicationMessage,
  ModifyRedshiftIdcApplicationResult as Schemas_ModifyRedshiftIdcApplicationResult,
  ModifyScheduledActionMessage as Schemas_ModifyScheduledActionMessage,
  ModifySnapshotCopyRetentionPeriodMessage as Schemas_ModifySnapshotCopyRetentionPeriodMessage,
  ModifySnapshotCopyRetentionPeriodResult as Schemas_ModifySnapshotCopyRetentionPeriodResult,
  ModifySnapshotScheduleMessage as Schemas_ModifySnapshotScheduleMessage,
  ModifyUsageLimitMessage as Schemas_ModifyUsageLimitMessage,
  NodeConfigurationOptionsMessage as Schemas_NodeConfigurationOptionsMessage,
  NumberOfNodesPerClusterLimitExceededFault as Schemas_NumberOfNodesPerClusterLimitExceededFault,
  NumberOfNodesQuotaExceededFault as Schemas_NumberOfNodesQuotaExceededFault,
  OrderableClusterOptionsMessage as Schemas_OrderableClusterOptionsMessage,
  PartnerIntegrationInputMessage as Schemas_PartnerIntegrationInputMessage,
  PartnerIntegrationOutputMessage as Schemas_PartnerIntegrationOutputMessage,
  PartnerNotFoundFault as Schemas_PartnerNotFoundFault,
  PauseClusterMessage1 as Schemas_PauseClusterMessage1,
  PauseClusterResult as Schemas_PauseClusterResult,
  PurchaseReservedNodeOfferingMessage as Schemas_PurchaseReservedNodeOfferingMessage,
  PurchaseReservedNodeOfferingResult as Schemas_PurchaseReservedNodeOfferingResult,
  PutResourcePolicyMessage as Schemas_PutResourcePolicyMessage,
  PutResourcePolicyResult as Schemas_PutResourcePolicyResult,
  Qev2IdcApplicationAlreadyExistsFault as Schemas_Qev2IdcApplicationAlreadyExistsFault,
  Qev2IdcApplicationNotExistsFault as Schemas_Qev2IdcApplicationNotExistsFault,
  RebootClusterMessage as Schemas_RebootClusterMessage,
  RebootClusterResult as Schemas_RebootClusterResult,
  RedshiftIdcApplicationAlreadyExistsFault as Schemas_RedshiftIdcApplicationAlreadyExistsFault,
  RedshiftIdcApplicationNotExistsFault as Schemas_RedshiftIdcApplicationNotExistsFault,
  RedshiftIdcApplicationQuotaExceededFault as Schemas_RedshiftIdcApplicationQuotaExceededFault,
  RedshiftInvalidParameterFault as Schemas_RedshiftInvalidParameterFault,
  RegisterNamespaceInputMessage as Schemas_RegisterNamespaceInputMessage,
  RegisterNamespaceOutputMessage as Schemas_RegisterNamespaceOutputMessage,
  RejectDataShareMessage as Schemas_RejectDataShareMessage,
  ReservedNodeAlreadyExistsFault as Schemas_ReservedNodeAlreadyExistsFault,
  ReservedNodeAlreadyMigratedFault as Schemas_ReservedNodeAlreadyMigratedFault,
  ReservedNodeExchangeNotFoundFault as Schemas_ReservedNodeExchangeNotFoundFault,
  ReservedNodeNotFoundFault as Schemas_ReservedNodeNotFoundFault,
  ReservedNodeOfferingNotFoundFault as Schemas_ReservedNodeOfferingNotFoundFault,
  ReservedNodeOfferingsMessage as Schemas_ReservedNodeOfferingsMessage,
  ReservedNodeQuotaExceededFault as Schemas_ReservedNodeQuotaExceededFault,
  ReservedNodesMessage as Schemas_ReservedNodesMessage,
  ResetClusterParameterGroupMessage as Schemas_ResetClusterParameterGroupMessage,
  ResizeClusterMessage1 as Schemas_ResizeClusterMessage1,
  ResizeClusterResult as Schemas_ResizeClusterResult,
  ResizeNotFoundFault as Schemas_ResizeNotFoundFault,
  ResizeProgressMessage as Schemas_ResizeProgressMessage,
  ResourceNotFoundFault as Schemas_ResourceNotFoundFault,
  RestoreFromClusterSnapshotMessage as Schemas_RestoreFromClusterSnapshotMessage,
  RestoreFromClusterSnapshotResult as Schemas_RestoreFromClusterSnapshotResult,
  RestoreTableFromClusterSnapshotMessage as Schemas_RestoreTableFromClusterSnapshotMessage,
  RestoreTableFromClusterSnapshotResult as Schemas_RestoreTableFromClusterSnapshotResult,
  ResumeClusterMessage1 as Schemas_ResumeClusterMessage1,
  ResumeClusterResult as Schemas_ResumeClusterResult,
  RevokeClusterSecurityGroupIngressMessage as Schemas_RevokeClusterSecurityGroupIngressMessage,
  RevokeClusterSecurityGroupIngressResult as Schemas_RevokeClusterSecurityGroupIngressResult,
  RevokeEndpointAccessMessage as Schemas_RevokeEndpointAccessMessage,
  RevokeSnapshotAccessMessage as Schemas_RevokeSnapshotAccessMessage,
  RevokeSnapshotAccessResult as Schemas_RevokeSnapshotAccessResult,
  RotateEncryptionKeyMessage as Schemas_RotateEncryptionKeyMessage,
  RotateEncryptionKeyResult as Schemas_RotateEncryptionKeyResult,
  ScheduleDefinitionTypeUnsupportedFault as Schemas_ScheduleDefinitionTypeUnsupportedFault,
  ScheduledAction1 as Schemas_ScheduledAction1,
  ScheduledActionAlreadyExistsFault as Schemas_ScheduledActionAlreadyExistsFault,
  ScheduledActionNotFoundFault as Schemas_ScheduledActionNotFoundFault,
  ScheduledActionQuotaExceededFault as Schemas_ScheduledActionQuotaExceededFault,
  ScheduledActionsMessage as Schemas_ScheduledActionsMessage,
  ScheduledActionTypeUnsupportedFault as Schemas_ScheduledActionTypeUnsupportedFault,
  SNSInvalidTopicFault as Schemas_SNSInvalidTopicFault,
  SNSNoAuthorizationFault as Schemas_SNSNoAuthorizationFault,
  SNSTopicArnNotFoundFault as Schemas_SNSTopicArnNotFoundFault,
  SnapshotCopyAlreadyDisabledFault as Schemas_SnapshotCopyAlreadyDisabledFault,
  SnapshotCopyAlreadyEnabledFault as Schemas_SnapshotCopyAlreadyEnabledFault,
  SnapshotCopyDisabledFault as Schemas_SnapshotCopyDisabledFault,
  SnapshotCopyGrantAlreadyExistsFault as Schemas_SnapshotCopyGrantAlreadyExistsFault,
  SnapshotCopyGrantMessage as Schemas_SnapshotCopyGrantMessage,
  SnapshotCopyGrantNotFoundFault as Schemas_SnapshotCopyGrantNotFoundFault,
  SnapshotCopyGrantQuotaExceededFault as Schemas_SnapshotCopyGrantQuotaExceededFault,
  SnapshotMessage as Schemas_SnapshotMessage,
  SnapshotSchedule1 as Schemas_SnapshotSchedule1,
  SnapshotScheduleAlreadyExistsFault as Schemas_SnapshotScheduleAlreadyExistsFault,
  SnapshotScheduleNotFoundFault as Schemas_SnapshotScheduleNotFoundFault,
  SnapshotScheduleQuotaExceededFault as Schemas_SnapshotScheduleQuotaExceededFault,
  SnapshotScheduleUpdateInProgressFault as Schemas_SnapshotScheduleUpdateInProgressFault,
  SourceNotFoundFault as Schemas_SourceNotFoundFault,
  SubnetAlreadyInUse as Schemas_SubnetAlreadyInUse,
  SubscriptionAlreadyExistFault as Schemas_SubscriptionAlreadyExistFault,
  SubscriptionCategoryNotFoundFault as Schemas_SubscriptionCategoryNotFoundFault,
  SubscriptionEventIdNotFoundFault as Schemas_SubscriptionEventIdNotFoundFault,
  SubscriptionNotFoundFault as Schemas_SubscriptionNotFoundFault,
  SubscriptionSeverityNotFoundFault as Schemas_SubscriptionSeverityNotFoundFault,
  TableLimitExceededFault as Schemas_TableLimitExceededFault,
  TableRestoreNotFoundFault as Schemas_TableRestoreNotFoundFault,
  TableRestoreStatusMessage as Schemas_TableRestoreStatusMessage,
  TaggedResourceListMessage as Schemas_TaggedResourceListMessage,
  TagLimitExceededFault as Schemas_TagLimitExceededFault,
  TrackListMessage as Schemas_TrackListMessage,
  UnauthorizedOperation as Schemas_UnauthorizedOperation,
  UnauthorizedPartnerIntegrationFault as Schemas_UnauthorizedPartnerIntegrationFault,
  Unit as Schemas_Unit,
  UnknownSnapshotCopyRegionFault as Schemas_UnknownSnapshotCopyRegionFault,
  UnsupportedOperationFault as Schemas_UnsupportedOperationFault,
  UnsupportedOptionFault as Schemas_UnsupportedOptionFault,
  UpdatePartnerStatusInputMessage as Schemas_UpdatePartnerStatusInputMessage,
  UsageLimit1 as Schemas_UsageLimit1,
  UsageLimitAlreadyExistsFault as Schemas_UsageLimitAlreadyExistsFault,
  UsageLimitList as Schemas_UsageLimitList,
  UsageLimitNotFoundFault as Schemas_UsageLimitNotFoundFault,
} from "./schemas.js";

export const redshiftService: AwsServiceDefinition = {
  service: "com.amazonaws.redshift#RedshiftServiceVersion20121201",
  version: "2012-12-01",
  protocol: "awsQuery",
  signingName: "redshift",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://redshift.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://redshift.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://redshift.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://redshift.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://redshift.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://redshift.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://redshift-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://redshift.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://redshift-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://redshift-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://redshift-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://redshift-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://redshift-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://redshift.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://redshift.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://redshift.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://redshift.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://redshift.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://redshift.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://redshift-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://redshift-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://redshift-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://redshift-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://redshift-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://redshift-fips.{region}.api.amazonwebservices.eu",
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
  xmlNamespace: "http://redshift.amazonaws.com/doc/2012-12-01/",
};

const redshiftErrorDependentServiceUnavailableFault = {
  name: "DependentServiceUnavailableFault",
  code: "DependentServiceUnavailableFault",
  retryable: null,
  schema: Schemas_DependentServiceUnavailableFault,
};

const redshiftErrorInvalidReservedNodeStateFault = {
  name: "InvalidReservedNodeStateFault",
  code: "InvalidReservedNodeState",
  retryable: null,
  schema: Schemas_InvalidReservedNodeStateFault,
};

const redshiftErrorReservedNodeAlreadyExistsFault = {
  name: "ReservedNodeAlreadyExistsFault",
  code: "ReservedNodeAlreadyExists",
  retryable: null,
  schema: Schemas_ReservedNodeAlreadyExistsFault,
};

const redshiftErrorReservedNodeAlreadyMigratedFault = {
  name: "ReservedNodeAlreadyMigratedFault",
  code: "ReservedNodeAlreadyMigrated",
  retryable: null,
  schema: Schemas_ReservedNodeAlreadyMigratedFault,
};

const redshiftErrorReservedNodeNotFoundFault = {
  name: "ReservedNodeNotFoundFault",
  code: "ReservedNodeNotFound",
  retryable: null,
  schema: Schemas_ReservedNodeNotFoundFault,
};

const redshiftErrorReservedNodeOfferingNotFoundFault = {
  name: "ReservedNodeOfferingNotFoundFault",
  code: "ReservedNodeOfferingNotFound",
  retryable: null,
  schema: Schemas_ReservedNodeOfferingNotFoundFault,
};

const redshiftErrorUnsupportedOperationFault = {
  name: "UnsupportedOperationFault",
  code: "UnsupportedOperation",
  retryable: null,
  schema: Schemas_UnsupportedOperationFault,
};

const redshiftErrorClusterNotFoundFault = {
  name: "ClusterNotFoundFault",
  code: "ClusterNotFound",
  retryable: null,
  schema: Schemas_ClusterNotFoundFault,
};

const redshiftErrorPartnerNotFoundFault = {
  name: "PartnerNotFoundFault",
  code: "PartnerNotFound",
  retryable: null,
  schema: Schemas_PartnerNotFoundFault,
};

const redshiftErrorUnauthorizedPartnerIntegrationFault = {
  name: "UnauthorizedPartnerIntegrationFault",
  code: "UnauthorizedPartnerIntegration",
  retryable: null,
  schema: Schemas_UnauthorizedPartnerIntegrationFault,
};

const redshiftErrorInvalidDataShareFault = {
  name: "InvalidDataShareFault",
  code: "InvalidDataShareFault",
  retryable: null,
  schema: Schemas_InvalidDataShareFault,
};

const redshiftErrorInvalidNamespaceFault = {
  name: "InvalidNamespaceFault",
  code: "InvalidNamespaceFault",
  retryable: null,
  schema: Schemas_InvalidNamespaceFault,
};

const redshiftErrorAuthorizationAlreadyExistsFault = {
  name: "AuthorizationAlreadyExistsFault",
  code: "AuthorizationAlreadyExists",
  retryable: null,
  schema: Schemas_AuthorizationAlreadyExistsFault,
};

const redshiftErrorAuthorizationQuotaExceededFault = {
  name: "AuthorizationQuotaExceededFault",
  code: "AuthorizationQuotaExceeded",
  retryable: null,
  schema: Schemas_AuthorizationQuotaExceededFault,
};

const redshiftErrorClusterSecurityGroupNotFoundFault = {
  name: "ClusterSecurityGroupNotFoundFault",
  code: "ClusterSecurityGroupNotFound",
  retryable: null,
  schema: Schemas_ClusterSecurityGroupNotFoundFault,
};

const redshiftErrorInvalidClusterSecurityGroupStateFault = {
  name: "InvalidClusterSecurityGroupStateFault",
  code: "InvalidClusterSecurityGroupState",
  retryable: null,
  schema: Schemas_InvalidClusterSecurityGroupStateFault,
};

const redshiftErrorEndpointAuthorizationAlreadyExistsFault = {
  name: "EndpointAuthorizationAlreadyExistsFault",
  code: "EndpointAuthorizationAlreadyExists",
  retryable: null,
  schema: Schemas_EndpointAuthorizationAlreadyExistsFault,
};

const redshiftErrorEndpointAuthorizationsPerClusterLimitExceededFault = {
  name: "EndpointAuthorizationsPerClusterLimitExceededFault",
  code: "EndpointAuthorizationsPerClusterLimitExceeded",
  retryable: null,
  schema: Schemas_EndpointAuthorizationsPerClusterLimitExceededFault,
};

const redshiftErrorInvalidAuthorizationStateFault = {
  name: "InvalidAuthorizationStateFault",
  code: "InvalidAuthorizationState",
  retryable: null,
  schema: Schemas_InvalidAuthorizationStateFault,
};

const redshiftErrorInvalidClusterStateFault = {
  name: "InvalidClusterStateFault",
  code: "InvalidClusterState",
  retryable: null,
  schema: Schemas_InvalidClusterStateFault,
};

const redshiftErrorClusterSnapshotNotFoundFault = {
  name: "ClusterSnapshotNotFoundFault",
  code: "ClusterSnapshotNotFound",
  retryable: null,
  schema: Schemas_ClusterSnapshotNotFoundFault,
};

const redshiftErrorDependentServiceRequestThrottlingFault = {
  name: "DependentServiceRequestThrottlingFault",
  code: "DependentServiceRequestThrottlingFault",
  retryable: null,
  schema: Schemas_DependentServiceRequestThrottlingFault,
};

const redshiftErrorInvalidClusterSnapshotStateFault = {
  name: "InvalidClusterSnapshotStateFault",
  code: "InvalidClusterSnapshotState",
  retryable: null,
  schema: Schemas_InvalidClusterSnapshotStateFault,
};

const redshiftErrorLimitExceededFault = {
  name: "LimitExceededFault",
  code: "LimitExceededFault",
  retryable: null,
  schema: Schemas_LimitExceededFault,
};

const redshiftErrorBatchDeleteRequestSizeExceededFault = {
  name: "BatchDeleteRequestSizeExceededFault",
  code: "BatchDeleteRequestSizeExceeded",
  retryable: null,
  schema: Schemas_BatchDeleteRequestSizeExceededFault,
};

const redshiftErrorBatchModifyClusterSnapshotsLimitExceededFault = {
  name: "BatchModifyClusterSnapshotsLimitExceededFault",
  code: "BatchModifyClusterSnapshotsLimitExceededFault",
  retryable: null,
  schema: Schemas_BatchModifyClusterSnapshotsLimitExceededFault,
};

const redshiftErrorInvalidRetentionPeriodFault = {
  name: "InvalidRetentionPeriodFault",
  code: "InvalidRetentionPeriodFault",
  retryable: null,
  schema: Schemas_InvalidRetentionPeriodFault,
};

const redshiftErrorResizeNotFoundFault = {
  name: "ResizeNotFoundFault",
  code: "ResizeNotFound",
  retryable: null,
  schema: Schemas_ResizeNotFoundFault,
};

const redshiftErrorClusterSnapshotAlreadyExistsFault = {
  name: "ClusterSnapshotAlreadyExistsFault",
  code: "ClusterSnapshotAlreadyExists",
  retryable: null,
  schema: Schemas_ClusterSnapshotAlreadyExistsFault,
};

const redshiftErrorClusterSnapshotQuotaExceededFault = {
  name: "ClusterSnapshotQuotaExceededFault",
  code: "ClusterSnapshotQuotaExceeded",
  retryable: null,
  schema: Schemas_ClusterSnapshotQuotaExceededFault,
};

const redshiftErrorAuthenticationProfileAlreadyExistsFault = {
  name: "AuthenticationProfileAlreadyExistsFault",
  code: "AuthenticationProfileAlreadyExistsFault",
  retryable: null,
  schema: Schemas_AuthenticationProfileAlreadyExistsFault,
};

const redshiftErrorAuthenticationProfileQuotaExceededFault = {
  name: "AuthenticationProfileQuotaExceededFault",
  code: "AuthenticationProfileQuotaExceededFault",
  retryable: null,
  schema: Schemas_AuthenticationProfileQuotaExceededFault,
};

const redshiftErrorInvalidAuthenticationProfileRequestFault = {
  name: "InvalidAuthenticationProfileRequestFault",
  code: "InvalidAuthenticationProfileRequestFault",
  retryable: null,
  schema: Schemas_InvalidAuthenticationProfileRequestFault,
};

const redshiftErrorClusterAlreadyExistsFault = {
  name: "ClusterAlreadyExistsFault",
  code: "ClusterAlreadyExists",
  retryable: null,
  schema: Schemas_ClusterAlreadyExistsFault,
};

const redshiftErrorClusterParameterGroupNotFoundFault = {
  name: "ClusterParameterGroupNotFoundFault",
  code: "ClusterParameterGroupNotFound",
  retryable: null,
  schema: Schemas_ClusterParameterGroupNotFoundFault,
};

const redshiftErrorClusterQuotaExceededFault = {
  name: "ClusterQuotaExceededFault",
  code: "ClusterQuotaExceeded",
  retryable: null,
  schema: Schemas_ClusterQuotaExceededFault,
};

const redshiftErrorClusterSubnetGroupNotFoundFault = {
  name: "ClusterSubnetGroupNotFoundFault",
  code: "ClusterSubnetGroupNotFoundFault",
  retryable: null,
  schema: Schemas_ClusterSubnetGroupNotFoundFault,
};

const redshiftErrorDependentServiceAccessDeniedFault = {
  name: "DependentServiceAccessDeniedFault",
  code: "DependentServiceAccessDenied",
  retryable: null,
  schema: Schemas_DependentServiceAccessDeniedFault,
};

const redshiftErrorHsmClientCertificateNotFoundFault = {
  name: "HsmClientCertificateNotFoundFault",
  code: "HsmClientCertificateNotFoundFault",
  retryable: null,
  schema: Schemas_HsmClientCertificateNotFoundFault,
};

const redshiftErrorHsmConfigurationNotFoundFault = {
  name: "HsmConfigurationNotFoundFault",
  code: "HsmConfigurationNotFoundFault",
  retryable: null,
  schema: Schemas_HsmConfigurationNotFoundFault,
};

const redshiftErrorInsufficientClusterCapacityFault = {
  name: "InsufficientClusterCapacityFault",
  code: "InsufficientClusterCapacity",
  retryable: null,
  schema: Schemas_InsufficientClusterCapacityFault,
};

const redshiftErrorInvalidClusterSubnetGroupStateFault = {
  name: "InvalidClusterSubnetGroupStateFault",
  code: "InvalidClusterSubnetGroupStateFault",
  retryable: null,
  schema: Schemas_InvalidClusterSubnetGroupStateFault,
};

const redshiftErrorInvalidClusterTrackFault = {
  name: "InvalidClusterTrackFault",
  code: "InvalidClusterTrack",
  retryable: null,
  schema: Schemas_InvalidClusterTrackFault,
};

const redshiftErrorInvalidElasticIpFault = {
  name: "InvalidElasticIpFault",
  code: "InvalidElasticIpFault",
  retryable: null,
  schema: Schemas_InvalidElasticIpFault,
};

const redshiftErrorInvalidSubnet = {
  name: "InvalidSubnet",
  code: "InvalidSubnet",
  retryable: null,
  schema: Schemas_InvalidSubnet,
};

const redshiftErrorInvalidTagFault = {
  name: "InvalidTagFault",
  code: "InvalidTagFault",
  retryable: null,
  schema: Schemas_InvalidTagFault,
};

const redshiftErrorInvalidVPCNetworkStateFault = {
  name: "InvalidVPCNetworkStateFault",
  code: "InvalidVPCNetworkStateFault",
  retryable: null,
  schema: Schemas_InvalidVPCNetworkStateFault,
};

const redshiftErrorIpv6CidrBlockNotFoundFault = {
  name: "Ipv6CidrBlockNotFoundFault",
  code: "Ipv6CidrBlockNotFoundFault",
  retryable: null,
  schema: Schemas_Ipv6CidrBlockNotFoundFault,
};

const redshiftErrorNumberOfNodesPerClusterLimitExceededFault = {
  name: "NumberOfNodesPerClusterLimitExceededFault",
  code: "NumberOfNodesPerClusterLimitExceeded",
  retryable: null,
  schema: Schemas_NumberOfNodesPerClusterLimitExceededFault,
};

const redshiftErrorNumberOfNodesQuotaExceededFault = {
  name: "NumberOfNodesQuotaExceededFault",
  code: "NumberOfNodesQuotaExceeded",
  retryable: null,
  schema: Schemas_NumberOfNodesQuotaExceededFault,
};

const redshiftErrorRedshiftIdcApplicationNotExistsFault = {
  name: "RedshiftIdcApplicationNotExistsFault",
  code: "RedshiftIdcApplicationNotExists",
  retryable: null,
  schema: Schemas_RedshiftIdcApplicationNotExistsFault,
};

const redshiftErrorSnapshotScheduleNotFoundFault = {
  name: "SnapshotScheduleNotFoundFault",
  code: "SnapshotScheduleNotFound",
  retryable: null,
  schema: Schemas_SnapshotScheduleNotFoundFault,
};

const redshiftErrorTagLimitExceededFault = {
  name: "TagLimitExceededFault",
  code: "TagLimitExceededFault",
  retryable: null,
  schema: Schemas_TagLimitExceededFault,
};

const redshiftErrorUnauthorizedOperation = {
  name: "UnauthorizedOperation",
  code: "UnauthorizedOperation",
  retryable: null,
  schema: Schemas_UnauthorizedOperation,
};

const redshiftErrorClusterParameterGroupAlreadyExistsFault = {
  name: "ClusterParameterGroupAlreadyExistsFault",
  code: "ClusterParameterGroupAlreadyExists",
  retryable: null,
  schema: Schemas_ClusterParameterGroupAlreadyExistsFault,
};

const redshiftErrorClusterParameterGroupQuotaExceededFault = {
  name: "ClusterParameterGroupQuotaExceededFault",
  code: "ClusterParameterGroupQuotaExceeded",
  retryable: null,
  schema: Schemas_ClusterParameterGroupQuotaExceededFault,
};

const redshiftErrorClusterSecurityGroupAlreadyExistsFault = {
  name: "ClusterSecurityGroupAlreadyExistsFault",
  code: "ClusterSecurityGroupAlreadyExists",
  retryable: null,
  schema: Schemas_ClusterSecurityGroupAlreadyExistsFault,
};

const redshiftErrorClusterSecurityGroupQuotaExceededFault = {
  name: "ClusterSecurityGroupQuotaExceededFault",
  code: "QuotaExceeded.ClusterSecurityGroup",
  retryable: null,
  schema: Schemas_ClusterSecurityGroupQuotaExceededFault,
};

const redshiftErrorClusterSubnetGroupAlreadyExistsFault = {
  name: "ClusterSubnetGroupAlreadyExistsFault",
  code: "ClusterSubnetGroupAlreadyExists",
  retryable: null,
  schema: Schemas_ClusterSubnetGroupAlreadyExistsFault,
};

const redshiftErrorClusterSubnetGroupQuotaExceededFault = {
  name: "ClusterSubnetGroupQuotaExceededFault",
  code: "ClusterSubnetGroupQuotaExceeded",
  retryable: null,
  schema: Schemas_ClusterSubnetGroupQuotaExceededFault,
};

const redshiftErrorClusterSubnetQuotaExceededFault = {
  name: "ClusterSubnetQuotaExceededFault",
  code: "ClusterSubnetQuotaExceededFault",
  retryable: null,
  schema: Schemas_ClusterSubnetQuotaExceededFault,
};

const redshiftErrorCustomCnameAssociationFault = {
  name: "CustomCnameAssociationFault",
  code: "CustomCnameAssociationFault",
  retryable: null,
  schema: Schemas_CustomCnameAssociationFault,
};

const redshiftErrorAccessToClusterDeniedFault = {
  name: "AccessToClusterDeniedFault",
  code: "AccessToClusterDenied",
  retryable: null,
  schema: Schemas_AccessToClusterDeniedFault,
};

const redshiftErrorEndpointAlreadyExistsFault = {
  name: "EndpointAlreadyExistsFault",
  code: "EndpointAlreadyExists",
  retryable: null,
  schema: Schemas_EndpointAlreadyExistsFault,
};

const redshiftErrorEndpointsPerAuthorizationLimitExceededFault = {
  name: "EndpointsPerAuthorizationLimitExceededFault",
  code: "EndpointsPerAuthorizationLimitExceeded",
  retryable: null,
  schema: Schemas_EndpointsPerAuthorizationLimitExceededFault,
};

const redshiftErrorEndpointsPerClusterLimitExceededFault = {
  name: "EndpointsPerClusterLimitExceededFault",
  code: "EndpointsPerClusterLimitExceeded",
  retryable: null,
  schema: Schemas_EndpointsPerClusterLimitExceededFault,
};

const redshiftErrorEventSubscriptionQuotaExceededFault = {
  name: "EventSubscriptionQuotaExceededFault",
  code: "EventSubscriptionQuotaExceeded",
  retryable: null,
  schema: Schemas_EventSubscriptionQuotaExceededFault,
};

const redshiftErrorSNSInvalidTopicFault = {
  name: "SNSInvalidTopicFault",
  code: "SNSInvalidTopic",
  retryable: null,
  schema: Schemas_SNSInvalidTopicFault,
};

const redshiftErrorSNSNoAuthorizationFault = {
  name: "SNSNoAuthorizationFault",
  code: "SNSNoAuthorization",
  retryable: null,
  schema: Schemas_SNSNoAuthorizationFault,
};

const redshiftErrorSNSTopicArnNotFoundFault = {
  name: "SNSTopicArnNotFoundFault",
  code: "SNSTopicArnNotFound",
  retryable: null,
  schema: Schemas_SNSTopicArnNotFoundFault,
};

const redshiftErrorSourceNotFoundFault = {
  name: "SourceNotFoundFault",
  code: "SourceNotFound",
  retryable: null,
  schema: Schemas_SourceNotFoundFault,
};

const redshiftErrorSubscriptionAlreadyExistFault = {
  name: "SubscriptionAlreadyExistFault",
  code: "SubscriptionAlreadyExist",
  retryable: null,
  schema: Schemas_SubscriptionAlreadyExistFault,
};

const redshiftErrorSubscriptionCategoryNotFoundFault = {
  name: "SubscriptionCategoryNotFoundFault",
  code: "SubscriptionCategoryNotFound",
  retryable: null,
  schema: Schemas_SubscriptionCategoryNotFoundFault,
};

const redshiftErrorSubscriptionEventIdNotFoundFault = {
  name: "SubscriptionEventIdNotFoundFault",
  code: "SubscriptionEventIdNotFound",
  retryable: null,
  schema: Schemas_SubscriptionEventIdNotFoundFault,
};

const redshiftErrorSubscriptionSeverityNotFoundFault = {
  name: "SubscriptionSeverityNotFoundFault",
  code: "SubscriptionSeverityNotFound",
  retryable: null,
  schema: Schemas_SubscriptionSeverityNotFoundFault,
};

const redshiftErrorHsmClientCertificateAlreadyExistsFault = {
  name: "HsmClientCertificateAlreadyExistsFault",
  code: "HsmClientCertificateAlreadyExistsFault",
  retryable: null,
  schema: Schemas_HsmClientCertificateAlreadyExistsFault,
};

const redshiftErrorHsmClientCertificateQuotaExceededFault = {
  name: "HsmClientCertificateQuotaExceededFault",
  code: "HsmClientCertificateQuotaExceededFault",
  retryable: null,
  schema: Schemas_HsmClientCertificateQuotaExceededFault,
};

const redshiftErrorHsmConfigurationAlreadyExistsFault = {
  name: "HsmConfigurationAlreadyExistsFault",
  code: "HsmConfigurationAlreadyExistsFault",
  retryable: null,
  schema: Schemas_HsmConfigurationAlreadyExistsFault,
};

const redshiftErrorHsmConfigurationQuotaExceededFault = {
  name: "HsmConfigurationQuotaExceededFault",
  code: "HsmConfigurationQuotaExceededFault",
  retryable: null,
  schema: Schemas_HsmConfigurationQuotaExceededFault,
};

const redshiftErrorIntegrationAlreadyExistsFault = {
  name: "IntegrationAlreadyExistsFault",
  code: "IntegrationAlreadyExistsFault",
  retryable: null,
  schema: Schemas_IntegrationAlreadyExistsFault,
};

const redshiftErrorIntegrationConflictOperationFault = {
  name: "IntegrationConflictOperationFault",
  code: "IntegrationConflictOperationFault",
  retryable: null,
  schema: Schemas_IntegrationConflictOperationFault,
};

const redshiftErrorIntegrationQuotaExceededFault = {
  name: "IntegrationQuotaExceededFault",
  code: "IntegrationQuotaExceededFault",
  retryable: null,
  schema: Schemas_IntegrationQuotaExceededFault,
};

const redshiftErrorIntegrationSourceNotFoundFault = {
  name: "IntegrationSourceNotFoundFault",
  code: "IntegrationSourceNotFoundFault",
  retryable: null,
  schema: Schemas_IntegrationSourceNotFoundFault,
};

const redshiftErrorIntegrationTargetNotFoundFault = {
  name: "IntegrationTargetNotFoundFault",
  code: "IntegrationTargetNotFoundFault",
  retryable: null,
  schema: Schemas_IntegrationTargetNotFoundFault,
};

const redshiftErrorQev2IdcApplicationAlreadyExistsFault = {
  name: "Qev2IdcApplicationAlreadyExistsFault",
  code: "Qev2IdcApplicationAlreadyExists",
  retryable: null,
  schema: Schemas_Qev2IdcApplicationAlreadyExistsFault,
};

const redshiftErrorRedshiftIdcApplicationAlreadyExistsFault = {
  name: "RedshiftIdcApplicationAlreadyExistsFault",
  code: "RedshiftIdcApplicationAlreadyExists",
  retryable: null,
  schema: Schemas_RedshiftIdcApplicationAlreadyExistsFault,
};

const redshiftErrorRedshiftIdcApplicationQuotaExceededFault = {
  name: "RedshiftIdcApplicationQuotaExceededFault",
  code: "RedshiftIdcApplicationQuotaExceeded",
  retryable: null,
  schema: Schemas_RedshiftIdcApplicationQuotaExceededFault,
};

const redshiftErrorInvalidScheduledActionFault = {
  name: "InvalidScheduledActionFault",
  code: "InvalidScheduledAction",
  retryable: null,
  schema: Schemas_InvalidScheduledActionFault,
};

const redshiftErrorInvalidScheduleFault = {
  name: "InvalidScheduleFault",
  code: "InvalidSchedule",
  retryable: null,
  schema: Schemas_InvalidScheduleFault,
};

const redshiftErrorScheduledActionAlreadyExistsFault = {
  name: "ScheduledActionAlreadyExistsFault",
  code: "ScheduledActionAlreadyExists",
  retryable: null,
  schema: Schemas_ScheduledActionAlreadyExistsFault,
};

const redshiftErrorScheduledActionQuotaExceededFault = {
  name: "ScheduledActionQuotaExceededFault",
  code: "ScheduledActionQuotaExceeded",
  retryable: null,
  schema: Schemas_ScheduledActionQuotaExceededFault,
};

const redshiftErrorScheduledActionTypeUnsupportedFault = {
  name: "ScheduledActionTypeUnsupportedFault",
  code: "ScheduledActionTypeUnsupported",
  retryable: null,
  schema: Schemas_ScheduledActionTypeUnsupportedFault,
};

const redshiftErrorSnapshotCopyGrantAlreadyExistsFault = {
  name: "SnapshotCopyGrantAlreadyExistsFault",
  code: "SnapshotCopyGrantAlreadyExistsFault",
  retryable: null,
  schema: Schemas_SnapshotCopyGrantAlreadyExistsFault,
};

const redshiftErrorSnapshotCopyGrantQuotaExceededFault = {
  name: "SnapshotCopyGrantQuotaExceededFault",
  code: "SnapshotCopyGrantQuotaExceededFault",
  retryable: null,
  schema: Schemas_SnapshotCopyGrantQuotaExceededFault,
};

const redshiftErrorScheduleDefinitionTypeUnsupportedFault = {
  name: "ScheduleDefinitionTypeUnsupportedFault",
  code: "ScheduleDefinitionTypeUnsupported",
  retryable: null,
  schema: Schemas_ScheduleDefinitionTypeUnsupportedFault,
};

const redshiftErrorSnapshotScheduleAlreadyExistsFault = {
  name: "SnapshotScheduleAlreadyExistsFault",
  code: "SnapshotScheduleAlreadyExists",
  retryable: null,
  schema: Schemas_SnapshotScheduleAlreadyExistsFault,
};

const redshiftErrorSnapshotScheduleQuotaExceededFault = {
  name: "SnapshotScheduleQuotaExceededFault",
  code: "SnapshotScheduleQuotaExceeded",
  retryable: null,
  schema: Schemas_SnapshotScheduleQuotaExceededFault,
};

const redshiftErrorResourceNotFoundFault = {
  name: "ResourceNotFoundFault",
  code: "ResourceNotFoundFault",
  retryable: null,
  schema: Schemas_ResourceNotFoundFault,
};

const redshiftErrorInvalidUsageLimitFault = {
  name: "InvalidUsageLimitFault",
  code: "InvalidUsageLimit",
  retryable: null,
  schema: Schemas_InvalidUsageLimitFault,
};

const redshiftErrorUsageLimitAlreadyExistsFault = {
  name: "UsageLimitAlreadyExistsFault",
  code: "UsageLimitAlreadyExists",
  retryable: null,
  schema: Schemas_UsageLimitAlreadyExistsFault,
};

const redshiftErrorAuthenticationProfileNotFoundFault = {
  name: "AuthenticationProfileNotFoundFault",
  code: "AuthenticationProfileNotFoundFault",
  retryable: null,
  schema: Schemas_AuthenticationProfileNotFoundFault,
};

const redshiftErrorInvalidClusterParameterGroupStateFault = {
  name: "InvalidClusterParameterGroupStateFault",
  code: "InvalidClusterParameterGroupState",
  retryable: null,
  schema: Schemas_InvalidClusterParameterGroupStateFault,
};

const redshiftErrorInvalidClusterSubnetStateFault = {
  name: "InvalidClusterSubnetStateFault",
  code: "InvalidClusterSubnetStateFault",
  retryable: null,
  schema: Schemas_InvalidClusterSubnetStateFault,
};

const redshiftErrorCustomDomainAssociationNotFoundFault = {
  name: "CustomDomainAssociationNotFoundFault",
  code: "CustomDomainAssociationNotFoundFault",
  retryable: null,
  schema: Schemas_CustomDomainAssociationNotFoundFault,
};

const redshiftErrorEndpointNotFoundFault = {
  name: "EndpointNotFoundFault",
  code: "EndpointNotFound",
  retryable: null,
  schema: Schemas_EndpointNotFoundFault,
};

const redshiftErrorInvalidEndpointStateFault = {
  name: "InvalidEndpointStateFault",
  code: "InvalidEndpointState",
  retryable: null,
  schema: Schemas_InvalidEndpointStateFault,
};

const redshiftErrorInvalidSubscriptionStateFault = {
  name: "InvalidSubscriptionStateFault",
  code: "InvalidSubscriptionStateFault",
  retryable: null,
  schema: Schemas_InvalidSubscriptionStateFault,
};

const redshiftErrorSubscriptionNotFoundFault = {
  name: "SubscriptionNotFoundFault",
  code: "SubscriptionNotFound",
  retryable: null,
  schema: Schemas_SubscriptionNotFoundFault,
};

const redshiftErrorInvalidHsmClientCertificateStateFault = {
  name: "InvalidHsmClientCertificateStateFault",
  code: "InvalidHsmClientCertificateStateFault",
  retryable: null,
  schema: Schemas_InvalidHsmClientCertificateStateFault,
};

const redshiftErrorInvalidHsmConfigurationStateFault = {
  name: "InvalidHsmConfigurationStateFault",
  code: "InvalidHsmConfigurationStateFault",
  retryable: null,
  schema: Schemas_InvalidHsmConfigurationStateFault,
};

const redshiftErrorIntegrationConflictStateFault = {
  name: "IntegrationConflictStateFault",
  code: "IntegrationConflictStateFault",
  retryable: null,
  schema: Schemas_IntegrationConflictStateFault,
};

const redshiftErrorIntegrationNotFoundFault = {
  name: "IntegrationNotFoundFault",
  code: "IntegrationNotFoundFault",
  retryable: null,
  schema: Schemas_IntegrationNotFoundFault,
};

const redshiftErrorQev2IdcApplicationNotExistsFault = {
  name: "Qev2IdcApplicationNotExistsFault",
  code: "Qev2IdcApplicationNotExists",
  retryable: null,
  schema: Schemas_Qev2IdcApplicationNotExistsFault,
};

const redshiftErrorScheduledActionNotFoundFault = {
  name: "ScheduledActionNotFoundFault",
  code: "ScheduledActionNotFound",
  retryable: null,
  schema: Schemas_ScheduledActionNotFoundFault,
};

const redshiftErrorInvalidSnapshotCopyGrantStateFault = {
  name: "InvalidSnapshotCopyGrantStateFault",
  code: "InvalidSnapshotCopyGrantStateFault",
  retryable: null,
  schema: Schemas_InvalidSnapshotCopyGrantStateFault,
};

const redshiftErrorSnapshotCopyGrantNotFoundFault = {
  name: "SnapshotCopyGrantNotFoundFault",
  code: "SnapshotCopyGrantNotFoundFault",
  retryable: null,
  schema: Schemas_SnapshotCopyGrantNotFoundFault,
};

const redshiftErrorInvalidClusterSnapshotScheduleStateFault = {
  name: "InvalidClusterSnapshotScheduleStateFault",
  code: "InvalidClusterSnapshotScheduleState",
  retryable: null,
  schema: Schemas_InvalidClusterSnapshotScheduleStateFault,
};

const redshiftErrorUsageLimitNotFoundFault = {
  name: "UsageLimitNotFoundFault",
  code: "UsageLimitNotFound",
  retryable: null,
  schema: Schemas_UsageLimitNotFoundFault,
};

const redshiftErrorAccessToSnapshotDeniedFault = {
  name: "AccessToSnapshotDeniedFault",
  code: "AccessToSnapshotDenied",
  retryable: null,
  schema: Schemas_AccessToSnapshotDeniedFault,
};

const redshiftErrorReservedNodeExchangeNotFoundFault = {
  name: "ReservedNodeExchangeNotFoundFault",
  code: "ReservedNodeExchangeNotFond",
  retryable: null,
  schema: Schemas_ReservedNodeExchangeNotFoundFault,
};

const redshiftErrorTableRestoreNotFoundFault = {
  name: "TableRestoreNotFoundFault",
  code: "TableRestoreNotFoundFault",
  retryable: null,
  schema: Schemas_TableRestoreNotFoundFault,
};

const redshiftErrorSnapshotCopyAlreadyDisabledFault = {
  name: "SnapshotCopyAlreadyDisabledFault",
  code: "SnapshotCopyAlreadyDisabledFault",
  retryable: null,
  schema: Schemas_SnapshotCopyAlreadyDisabledFault,
};

const redshiftErrorBucketNotFoundFault = {
  name: "BucketNotFoundFault",
  code: "BucketNotFoundFault",
  retryable: null,
  schema: Schemas_BucketNotFoundFault,
};

const redshiftErrorInsufficientS3BucketPolicyFault = {
  name: "InsufficientS3BucketPolicyFault",
  code: "InsufficientS3BucketPolicyFault",
  retryable: null,
  schema: Schemas_InsufficientS3BucketPolicyFault,
};

const redshiftErrorInvalidS3BucketNameFault = {
  name: "InvalidS3BucketNameFault",
  code: "InvalidS3BucketNameFault",
  retryable: null,
  schema: Schemas_InvalidS3BucketNameFault,
};

const redshiftErrorInvalidS3KeyPrefixFault = {
  name: "InvalidS3KeyPrefixFault",
  code: "InvalidS3KeyPrefixFault",
  retryable: null,
  schema: Schemas_InvalidS3KeyPrefixFault,
};

const redshiftErrorCopyToRegionDisabledFault = {
  name: "CopyToRegionDisabledFault",
  code: "CopyToRegionDisabledFault",
  retryable: null,
  schema: Schemas_CopyToRegionDisabledFault,
};

const redshiftErrorIncompatibleOrderableOptions = {
  name: "IncompatibleOrderableOptions",
  code: "IncompatibleOrderableOptions",
  retryable: null,
  schema: Schemas_IncompatibleOrderableOptions,
};

const redshiftErrorSnapshotCopyAlreadyEnabledFault = {
  name: "SnapshotCopyAlreadyEnabledFault",
  code: "SnapshotCopyAlreadyEnabledFault",
  retryable: null,
  schema: Schemas_SnapshotCopyAlreadyEnabledFault,
};

const redshiftErrorUnknownSnapshotCopyRegionFault = {
  name: "UnknownSnapshotCopyRegionFault",
  code: "UnknownSnapshotCopyRegionFault",
  retryable: null,
  schema: Schemas_UnknownSnapshotCopyRegionFault,
};

const redshiftErrorRedshiftInvalidParameterFault = {
  name: "RedshiftInvalidParameterFault",
  code: "RedshiftInvalidParameter",
  retryable: null,
  schema: Schemas_RedshiftInvalidParameterFault,
};

const redshiftErrorInvalidPolicyFault = {
  name: "InvalidPolicyFault",
  code: "InvalidPolicyFault",
  retryable: null,
  schema: Schemas_InvalidPolicyFault,
};

const redshiftErrorTableLimitExceededFault = {
  name: "TableLimitExceededFault",
  code: "TableLimitExceeded",
  retryable: null,
  schema: Schemas_TableLimitExceededFault,
};

const redshiftErrorUnsupportedOptionFault = {
  name: "UnsupportedOptionFault",
  code: "UnsupportedOptionFault",
  retryable: null,
  schema: Schemas_UnsupportedOptionFault,
};

const redshiftErrorClusterOnLatestRevisionFault = {
  name: "ClusterOnLatestRevisionFault",
  code: "ClusterOnLatestRevision",
  retryable: null,
  schema: Schemas_ClusterOnLatestRevisionFault,
};

const redshiftErrorSubnetAlreadyInUse = {
  name: "SubnetAlreadyInUse",
  code: "SubnetAlreadyInUse",
  retryable: null,
  schema: Schemas_SubnetAlreadyInUse,
};

const redshiftErrorSnapshotCopyDisabledFault = {
  name: "SnapshotCopyDisabledFault",
  code: "SnapshotCopyDisabledFault",
  retryable: null,
  schema: Schemas_SnapshotCopyDisabledFault,
};

const redshiftErrorSnapshotScheduleUpdateInProgressFault = {
  name: "SnapshotScheduleUpdateInProgressFault",
  code: "SnapshotScheduleUpdateInProgress",
  retryable: null,
  schema: Schemas_SnapshotScheduleUpdateInProgressFault,
};

const redshiftErrorReservedNodeQuotaExceededFault = {
  name: "ReservedNodeQuotaExceededFault",
  code: "ReservedNodeQuotaExceeded",
  retryable: null,
  schema: Schemas_ReservedNodeQuotaExceededFault,
};

const redshiftErrorConflictPolicyUpdateFault = {
  name: "ConflictPolicyUpdateFault",
  code: "ConflictPolicyUpdateFault",
  retryable: null,
  schema: Schemas_ConflictPolicyUpdateFault,
};

const redshiftErrorInvalidRestoreFault = {
  name: "InvalidRestoreFault",
  code: "InvalidRestore",
  retryable: null,
  schema: Schemas_InvalidRestoreFault,
};

const redshiftErrorInProgressTableRestoreQuotaExceededFault = {
  name: "InProgressTableRestoreQuotaExceededFault",
  code: "InProgressTableRestoreQuotaExceededFault",
  retryable: null,
  schema: Schemas_InProgressTableRestoreQuotaExceededFault,
};

const redshiftErrorInvalidTableRestoreArgumentFault = {
  name: "InvalidTableRestoreArgumentFault",
  code: "InvalidTableRestoreArgument",
  retryable: null,
  schema: Schemas_InvalidTableRestoreArgumentFault,
};

const redshiftErrorAuthorizationNotFoundFault = {
  name: "AuthorizationNotFoundFault",
  code: "AuthorizationNotFound",
  retryable: null,
  schema: Schemas_AuthorizationNotFoundFault,
};

const redshiftErrorEndpointAuthorizationNotFoundFault = {
  name: "EndpointAuthorizationNotFoundFault",
  code: "EndpointAuthorizationNotFound",
  retryable: null,
  schema: Schemas_EndpointAuthorizationNotFoundFault,
};

const acceptReservedNodeExchangeOperation = () =>
  queryOperation({
    name: "AcceptReservedNodeExchange",
    input: Schemas_AcceptReservedNodeExchangeInputMessage,
    output: Schemas_AcceptReservedNodeExchangeOutputMessage,
    errors: [
      redshiftErrorDependentServiceUnavailableFault,
      redshiftErrorInvalidReservedNodeStateFault,
      redshiftErrorReservedNodeAlreadyExistsFault,
      redshiftErrorReservedNodeAlreadyMigratedFault,
      redshiftErrorReservedNodeNotFoundFault,
      redshiftErrorReservedNodeOfferingNotFoundFault,
      redshiftErrorUnsupportedOperationFault,
    ],
  } as const);

const addPartnerOperation = () =>
  queryOperation({
    name: "AddPartner",
    input: Schemas_PartnerIntegrationInputMessage,
    output: Schemas_PartnerIntegrationOutputMessage,
    errors: [
      redshiftErrorClusterNotFoundFault,
      redshiftErrorPartnerNotFoundFault,
      redshiftErrorUnauthorizedPartnerIntegrationFault,
      redshiftErrorUnsupportedOperationFault,
    ],
  } as const);

const associateDataShareConsumerOperation = () =>
  queryOperation({
    name: "AssociateDataShareConsumer",
    input: Schemas_AssociateDataShareConsumerMessage,
    output: Schemas_DataShare1,
    errors: [
      redshiftErrorInvalidDataShareFault,
      redshiftErrorInvalidNamespaceFault,
    ],
  } as const);

const authorizeClusterSecurityGroupIngressOperation = () =>
  queryOperation({
    name: "AuthorizeClusterSecurityGroupIngress",
    input: Schemas_AuthorizeClusterSecurityGroupIngressMessage,
    output: Schemas_AuthorizeClusterSecurityGroupIngressResult,
    errors: [
      redshiftErrorAuthorizationAlreadyExistsFault,
      redshiftErrorAuthorizationQuotaExceededFault,
      redshiftErrorClusterSecurityGroupNotFoundFault,
      redshiftErrorInvalidClusterSecurityGroupStateFault,
    ],
  } as const);

const authorizeDataShareOperation = () =>
  queryOperation({
    name: "AuthorizeDataShare",
    input: Schemas_AuthorizeDataShareMessage,
    output: Schemas_DataShare1,
    errors: [redshiftErrorInvalidDataShareFault],
  } as const);

const authorizeEndpointAccessOperation = () =>
  queryOperation({
    name: "AuthorizeEndpointAccess",
    input: Schemas_AuthorizeEndpointAccessMessage,
    output: Schemas_EndpointAuthorization1,
    errors: [
      redshiftErrorClusterNotFoundFault,
      redshiftErrorEndpointAuthorizationAlreadyExistsFault,
      redshiftErrorEndpointAuthorizationsPerClusterLimitExceededFault,
      redshiftErrorInvalidAuthorizationStateFault,
      redshiftErrorInvalidClusterStateFault,
      redshiftErrorUnsupportedOperationFault,
    ],
  } as const);

const authorizeSnapshotAccessOperation = () =>
  queryOperation({
    name: "AuthorizeSnapshotAccess",
    input: Schemas_AuthorizeSnapshotAccessMessage,
    output: Schemas_AuthorizeSnapshotAccessResult,
    errors: [
      redshiftErrorAuthorizationAlreadyExistsFault,
      redshiftErrorAuthorizationQuotaExceededFault,
      redshiftErrorClusterSnapshotNotFoundFault,
      redshiftErrorDependentServiceRequestThrottlingFault,
      redshiftErrorInvalidClusterSnapshotStateFault,
      redshiftErrorLimitExceededFault,
      redshiftErrorUnsupportedOperationFault,
    ],
  } as const);

const batchDeleteClusterSnapshotsOperation = () =>
  queryOperation({
    name: "BatchDeleteClusterSnapshots",
    input: Schemas_BatchDeleteClusterSnapshotsRequest,
    output: Schemas_BatchDeleteClusterSnapshotsResult,
    errors: [redshiftErrorBatchDeleteRequestSizeExceededFault],
  } as const);

const batchModifyClusterSnapshotsOperation = () =>
  queryOperation({
    name: "BatchModifyClusterSnapshots",
    input: Schemas_BatchModifyClusterSnapshotsMessage,
    output: Schemas_BatchModifyClusterSnapshotsOutputMessage,
    errors: [
      redshiftErrorBatchModifyClusterSnapshotsLimitExceededFault,
      redshiftErrorInvalidRetentionPeriodFault,
    ],
  } as const);

const cancelResizeOperation = () =>
  queryOperation({
    name: "CancelResize",
    input: Schemas_CancelResizeMessage,
    output: Schemas_ResizeProgressMessage,
    errors: [
      redshiftErrorClusterNotFoundFault,
      redshiftErrorInvalidClusterStateFault,
      redshiftErrorResizeNotFoundFault,
      redshiftErrorUnsupportedOperationFault,
    ],
  } as const);

const copyClusterSnapshotOperation = () =>
  queryOperation({
    name: "CopyClusterSnapshot",
    input: Schemas_CopyClusterSnapshotMessage,
    output: Schemas_CopyClusterSnapshotResult,
    errors: [
      redshiftErrorClusterNotFoundFault,
      redshiftErrorClusterSnapshotAlreadyExistsFault,
      redshiftErrorClusterSnapshotNotFoundFault,
      redshiftErrorClusterSnapshotQuotaExceededFault,
      redshiftErrorInvalidClusterSnapshotStateFault,
      redshiftErrorInvalidRetentionPeriodFault,
    ],
  } as const);

const createAuthenticationProfileOperation = () =>
  queryOperation({
    name: "CreateAuthenticationProfile",
    input: Schemas_CreateAuthenticationProfileMessage,
    output: Schemas_CreateAuthenticationProfileResult,
    errors: [
      redshiftErrorAuthenticationProfileAlreadyExistsFault,
      redshiftErrorAuthenticationProfileQuotaExceededFault,
      redshiftErrorInvalidAuthenticationProfileRequestFault,
    ],
  } as const);

const createClusterOperation = () =>
  queryOperation({
    name: "CreateCluster",
    input: Schemas_CreateClusterMessage,
    output: Schemas_CreateClusterResult,
    errors: [
      redshiftErrorClusterAlreadyExistsFault,
      redshiftErrorClusterParameterGroupNotFoundFault,
      redshiftErrorClusterQuotaExceededFault,
      redshiftErrorClusterSecurityGroupNotFoundFault,
      redshiftErrorClusterSubnetGroupNotFoundFault,
      redshiftErrorDependentServiceAccessDeniedFault,
      redshiftErrorDependentServiceRequestThrottlingFault,
      redshiftErrorDependentServiceUnavailableFault,
      redshiftErrorHsmClientCertificateNotFoundFault,
      redshiftErrorHsmConfigurationNotFoundFault,
      redshiftErrorInsufficientClusterCapacityFault,
      redshiftErrorInvalidClusterSubnetGroupStateFault,
      redshiftErrorInvalidClusterTrackFault,
      redshiftErrorInvalidElasticIpFault,
      redshiftErrorInvalidRetentionPeriodFault,
      redshiftErrorInvalidSubnet,
      redshiftErrorInvalidTagFault,
      redshiftErrorInvalidVPCNetworkStateFault,
      redshiftErrorIpv6CidrBlockNotFoundFault,
      redshiftErrorLimitExceededFault,
      redshiftErrorNumberOfNodesPerClusterLimitExceededFault,
      redshiftErrorNumberOfNodesQuotaExceededFault,
      redshiftErrorRedshiftIdcApplicationNotExistsFault,
      redshiftErrorSnapshotScheduleNotFoundFault,
      redshiftErrorTagLimitExceededFault,
      redshiftErrorUnauthorizedOperation,
      redshiftErrorUnsupportedOperationFault,
    ],
  } as const);

const createClusterParameterGroupOperation = () =>
  queryOperation({
    name: "CreateClusterParameterGroup",
    input: Schemas_CreateClusterParameterGroupMessage,
    output: Schemas_CreateClusterParameterGroupResult,
    errors: [
      redshiftErrorClusterParameterGroupAlreadyExistsFault,
      redshiftErrorClusterParameterGroupQuotaExceededFault,
      redshiftErrorInvalidTagFault,
      redshiftErrorTagLimitExceededFault,
    ],
  } as const);

const createClusterSecurityGroupOperation = () =>
  queryOperation({
    name: "CreateClusterSecurityGroup",
    input: Schemas_CreateClusterSecurityGroupMessage,
    output: Schemas_CreateClusterSecurityGroupResult,
    errors: [
      redshiftErrorClusterSecurityGroupAlreadyExistsFault,
      redshiftErrorClusterSecurityGroupQuotaExceededFault,
      redshiftErrorInvalidTagFault,
      redshiftErrorTagLimitExceededFault,
    ],
  } as const);

const createClusterSnapshotOperation = () =>
  queryOperation({
    name: "CreateClusterSnapshot",
    input: Schemas_CreateClusterSnapshotMessage,
    output: Schemas_CreateClusterSnapshotResult,
    errors: [
      redshiftErrorClusterNotFoundFault,
      redshiftErrorClusterSnapshotAlreadyExistsFault,
      redshiftErrorClusterSnapshotQuotaExceededFault,
      redshiftErrorInvalidClusterStateFault,
      redshiftErrorInvalidRetentionPeriodFault,
      redshiftErrorInvalidTagFault,
      redshiftErrorTagLimitExceededFault,
    ],
  } as const);

const createClusterSubnetGroupOperation = () =>
  queryOperation({
    name: "CreateClusterSubnetGroup",
    input: Schemas_CreateClusterSubnetGroupMessage,
    output: Schemas_CreateClusterSubnetGroupResult,
    errors: [
      redshiftErrorClusterSubnetGroupAlreadyExistsFault,
      redshiftErrorClusterSubnetGroupQuotaExceededFault,
      redshiftErrorClusterSubnetQuotaExceededFault,
      redshiftErrorDependentServiceRequestThrottlingFault,
      redshiftErrorInvalidSubnet,
      redshiftErrorInvalidTagFault,
      redshiftErrorTagLimitExceededFault,
      redshiftErrorUnauthorizedOperation,
    ],
  } as const);

const createCustomDomainAssociationOperation = () =>
  queryOperation({
    name: "CreateCustomDomainAssociation",
    input: Schemas_CreateCustomDomainAssociationMessage,
    output: Schemas_CreateCustomDomainAssociationResult,
    errors: [
      redshiftErrorClusterNotFoundFault,
      redshiftErrorCustomCnameAssociationFault,
      redshiftErrorUnsupportedOperationFault,
    ],
  } as const);

const createEndpointAccessOperation = () =>
  queryOperation({
    name: "CreateEndpointAccess",
    input: Schemas_CreateEndpointAccessMessage,
    output: Schemas_EndpointAccess1,
    errors: [
      redshiftErrorAccessToClusterDeniedFault,
      redshiftErrorClusterNotFoundFault,
      redshiftErrorClusterSubnetGroupNotFoundFault,
      redshiftErrorEndpointAlreadyExistsFault,
      redshiftErrorEndpointsPerAuthorizationLimitExceededFault,
      redshiftErrorEndpointsPerClusterLimitExceededFault,
      redshiftErrorInvalidClusterSecurityGroupStateFault,
      redshiftErrorInvalidClusterStateFault,
      redshiftErrorUnauthorizedOperation,
      redshiftErrorUnsupportedOperationFault,
    ],
  } as const);

const createEventSubscriptionOperation = () =>
  queryOperation({
    name: "CreateEventSubscription",
    input: Schemas_CreateEventSubscriptionMessage,
    output: Schemas_CreateEventSubscriptionResult,
    errors: [
      redshiftErrorEventSubscriptionQuotaExceededFault,
      redshiftErrorInvalidTagFault,
      redshiftErrorSNSInvalidTopicFault,
      redshiftErrorSNSNoAuthorizationFault,
      redshiftErrorSNSTopicArnNotFoundFault,
      redshiftErrorSourceNotFoundFault,
      redshiftErrorSubscriptionAlreadyExistFault,
      redshiftErrorSubscriptionCategoryNotFoundFault,
      redshiftErrorSubscriptionEventIdNotFoundFault,
      redshiftErrorSubscriptionSeverityNotFoundFault,
      redshiftErrorTagLimitExceededFault,
    ],
  } as const);

const createHsmClientCertificateOperation = () =>
  queryOperation({
    name: "CreateHsmClientCertificate",
    input: Schemas_CreateHsmClientCertificateMessage,
    output: Schemas_CreateHsmClientCertificateResult,
    errors: [
      redshiftErrorHsmClientCertificateAlreadyExistsFault,
      redshiftErrorHsmClientCertificateQuotaExceededFault,
      redshiftErrorInvalidTagFault,
      redshiftErrorTagLimitExceededFault,
    ],
  } as const);

const createHsmConfigurationOperation = () =>
  queryOperation({
    name: "CreateHsmConfiguration",
    input: Schemas_CreateHsmConfigurationMessage,
    output: Schemas_CreateHsmConfigurationResult,
    errors: [
      redshiftErrorHsmConfigurationAlreadyExistsFault,
      redshiftErrorHsmConfigurationQuotaExceededFault,
      redshiftErrorInvalidTagFault,
      redshiftErrorTagLimitExceededFault,
    ],
  } as const);

const createIntegrationOperation = () =>
  queryOperation({
    name: "CreateIntegration",
    input: Schemas_CreateIntegrationMessage,
    output: Schemas_Integration1,
    errors: [
      redshiftErrorIntegrationAlreadyExistsFault,
      redshiftErrorIntegrationConflictOperationFault,
      redshiftErrorIntegrationQuotaExceededFault,
      redshiftErrorIntegrationSourceNotFoundFault,
      redshiftErrorIntegrationTargetNotFoundFault,
      redshiftErrorInvalidClusterStateFault,
      redshiftErrorInvalidTagFault,
      redshiftErrorTagLimitExceededFault,
      redshiftErrorUnsupportedOperationFault,
    ],
  } as const);

const createQev2IdcApplicationOperation = () =>
  queryOperation({
    name: "CreateQev2IdcApplication",
    input: Schemas_CreateQev2IdcApplicationMessage,
    output: Schemas_CreateQev2IdcApplicationResult,
    errors: [
      redshiftErrorDependentServiceAccessDeniedFault,
      redshiftErrorDependentServiceUnavailableFault,
      redshiftErrorQev2IdcApplicationAlreadyExistsFault,
      redshiftErrorUnsupportedOperationFault,
    ],
  } as const);

const createRedshiftIdcApplicationOperation = () =>
  queryOperation({
    name: "CreateRedshiftIdcApplication",
    input: Schemas_CreateRedshiftIdcApplicationMessage,
    output: Schemas_CreateRedshiftIdcApplicationResult,
    errors: [
      redshiftErrorDependentServiceAccessDeniedFault,
      redshiftErrorDependentServiceUnavailableFault,
      redshiftErrorInvalidTagFault,
      redshiftErrorRedshiftIdcApplicationAlreadyExistsFault,
      redshiftErrorRedshiftIdcApplicationQuotaExceededFault,
      redshiftErrorTagLimitExceededFault,
      redshiftErrorUnsupportedOperationFault,
    ],
  } as const);

const createScheduledActionOperation = () =>
  queryOperation({
    name: "CreateScheduledAction",
    input: Schemas_CreateScheduledActionMessage,
    output: Schemas_ScheduledAction1,
    errors: [
      redshiftErrorClusterNotFoundFault,
      redshiftErrorInvalidScheduledActionFault,
      redshiftErrorInvalidScheduleFault,
      redshiftErrorScheduledActionAlreadyExistsFault,
      redshiftErrorScheduledActionQuotaExceededFault,
      redshiftErrorScheduledActionTypeUnsupportedFault,
      redshiftErrorUnauthorizedOperation,
      redshiftErrorUnsupportedOperationFault,
    ],
  } as const);

const createSnapshotCopyGrantOperation = () =>
  queryOperation({
    name: "CreateSnapshotCopyGrant",
    input: Schemas_CreateSnapshotCopyGrantMessage,
    output: Schemas_CreateSnapshotCopyGrantResult,
    errors: [
      redshiftErrorDependentServiceRequestThrottlingFault,
      redshiftErrorInvalidTagFault,
      redshiftErrorLimitExceededFault,
      redshiftErrorSnapshotCopyGrantAlreadyExistsFault,
      redshiftErrorSnapshotCopyGrantQuotaExceededFault,
      redshiftErrorTagLimitExceededFault,
    ],
  } as const);

const createSnapshotScheduleOperation = () =>
  queryOperation({
    name: "CreateSnapshotSchedule",
    input: Schemas_CreateSnapshotScheduleMessage,
    output: Schemas_SnapshotSchedule1,
    errors: [
      redshiftErrorInvalidScheduleFault,
      redshiftErrorInvalidTagFault,
      redshiftErrorScheduleDefinitionTypeUnsupportedFault,
      redshiftErrorSnapshotScheduleAlreadyExistsFault,
      redshiftErrorSnapshotScheduleQuotaExceededFault,
      redshiftErrorTagLimitExceededFault,
    ],
  } as const);

const createTagsOperation = () =>
  queryOperation({
    name: "CreateTags",
    input: Schemas_CreateTagsMessage,
    output: FxSchema_Void,
    errors: [
      redshiftErrorInvalidClusterStateFault,
      redshiftErrorInvalidTagFault,
      redshiftErrorResourceNotFoundFault,
      redshiftErrorTagLimitExceededFault,
    ],
  } as const);

const createUsageLimitOperation = () =>
  queryOperation({
    name: "CreateUsageLimit",
    input: Schemas_CreateUsageLimitMessage,
    output: Schemas_UsageLimit1,
    errors: [
      redshiftErrorClusterNotFoundFault,
      redshiftErrorInvalidClusterStateFault,
      redshiftErrorInvalidUsageLimitFault,
      redshiftErrorLimitExceededFault,
      redshiftErrorTagLimitExceededFault,
      redshiftErrorUnsupportedOperationFault,
      redshiftErrorUsageLimitAlreadyExistsFault,
    ],
  } as const);

const deauthorizeDataShareOperation = () =>
  queryOperation({
    name: "DeauthorizeDataShare",
    input: Schemas_DeauthorizeDataShareMessage,
    output: Schemas_DataShare1,
    errors: [redshiftErrorInvalidDataShareFault],
  } as const);

const deleteAuthenticationProfileOperation = () =>
  queryOperation({
    name: "DeleteAuthenticationProfile",
    input: Schemas_DeleteAuthenticationProfileMessage,
    output: Schemas_DeleteAuthenticationProfileResult,
    errors: [
      redshiftErrorAuthenticationProfileNotFoundFault,
      redshiftErrorInvalidAuthenticationProfileRequestFault,
    ],
  } as const);

const deleteClusterOperation = () =>
  queryOperation({
    name: "DeleteCluster",
    input: Schemas_DeleteClusterMessage,
    output: Schemas_DeleteClusterResult,
    errors: [
      redshiftErrorClusterNotFoundFault,
      redshiftErrorClusterSnapshotAlreadyExistsFault,
      redshiftErrorClusterSnapshotQuotaExceededFault,
      redshiftErrorInvalidClusterStateFault,
      redshiftErrorInvalidRetentionPeriodFault,
    ],
  } as const);

const deleteClusterParameterGroupOperation = () =>
  queryOperation({
    name: "DeleteClusterParameterGroup",
    input: Schemas_DeleteClusterParameterGroupMessage,
    output: FxSchema_Void,
    errors: [
      redshiftErrorClusterParameterGroupNotFoundFault,
      redshiftErrorInvalidClusterParameterGroupStateFault,
    ],
  } as const);

const deleteClusterSecurityGroupOperation = () =>
  queryOperation({
    name: "DeleteClusterSecurityGroup",
    input: Schemas_DeleteClusterSecurityGroupMessage,
    output: FxSchema_Void,
    errors: [
      redshiftErrorClusterSecurityGroupNotFoundFault,
      redshiftErrorInvalidClusterSecurityGroupStateFault,
    ],
  } as const);

const deleteClusterSnapshotOperation = () =>
  queryOperation({
    name: "DeleteClusterSnapshot",
    input: Schemas_DeleteClusterSnapshotMessage1,
    output: Schemas_DeleteClusterSnapshotResult,
    errors: [
      redshiftErrorClusterSnapshotNotFoundFault,
      redshiftErrorInvalidClusterSnapshotStateFault,
    ],
  } as const);

const deleteClusterSubnetGroupOperation = () =>
  queryOperation({
    name: "DeleteClusterSubnetGroup",
    input: Schemas_DeleteClusterSubnetGroupMessage,
    output: FxSchema_Void,
    errors: [
      redshiftErrorClusterSubnetGroupNotFoundFault,
      redshiftErrorInvalidClusterSubnetGroupStateFault,
      redshiftErrorInvalidClusterSubnetStateFault,
    ],
  } as const);

const deleteCustomDomainAssociationOperation = () =>
  queryOperation({
    name: "DeleteCustomDomainAssociation",
    input: Schemas_DeleteCustomDomainAssociationMessage,
    output: FxSchema_Void,
    errors: [
      redshiftErrorClusterNotFoundFault,
      redshiftErrorCustomCnameAssociationFault,
      redshiftErrorCustomDomainAssociationNotFoundFault,
      redshiftErrorUnsupportedOperationFault,
    ],
  } as const);

const deleteEndpointAccessOperation = () =>
  queryOperation({
    name: "DeleteEndpointAccess",
    input: Schemas_DeleteEndpointAccessMessage,
    output: Schemas_EndpointAccess1,
    errors: [
      redshiftErrorClusterNotFoundFault,
      redshiftErrorEndpointNotFoundFault,
      redshiftErrorInvalidClusterSecurityGroupStateFault,
      redshiftErrorInvalidClusterStateFault,
      redshiftErrorInvalidEndpointStateFault,
    ],
  } as const);

const deleteEventSubscriptionOperation = () =>
  queryOperation({
    name: "DeleteEventSubscription",
    input: Schemas_DeleteEventSubscriptionMessage,
    output: FxSchema_Void,
    errors: [
      redshiftErrorInvalidSubscriptionStateFault,
      redshiftErrorSubscriptionNotFoundFault,
    ],
  } as const);

const deleteHsmClientCertificateOperation = () =>
  queryOperation({
    name: "DeleteHsmClientCertificate",
    input: Schemas_DeleteHsmClientCertificateMessage,
    output: FxSchema_Void,
    errors: [
      redshiftErrorHsmClientCertificateNotFoundFault,
      redshiftErrorInvalidHsmClientCertificateStateFault,
    ],
  } as const);

const deleteHsmConfigurationOperation = () =>
  queryOperation({
    name: "DeleteHsmConfiguration",
    input: Schemas_DeleteHsmConfigurationMessage,
    output: FxSchema_Void,
    errors: [
      redshiftErrorHsmConfigurationNotFoundFault,
      redshiftErrorInvalidHsmConfigurationStateFault,
    ],
  } as const);

const deleteIntegrationOperation = () =>
  queryOperation({
    name: "DeleteIntegration",
    input: Schemas_DeleteIntegrationMessage,
    output: Schemas_Integration1,
    errors: [
      redshiftErrorIntegrationConflictOperationFault,
      redshiftErrorIntegrationConflictStateFault,
      redshiftErrorIntegrationNotFoundFault,
      redshiftErrorUnsupportedOperationFault,
    ],
  } as const);

const deletePartnerOperation = () =>
  queryOperation({
    name: "DeletePartner",
    input: Schemas_PartnerIntegrationInputMessage,
    output: Schemas_PartnerIntegrationOutputMessage,
    errors: [
      redshiftErrorClusterNotFoundFault,
      redshiftErrorPartnerNotFoundFault,
      redshiftErrorUnauthorizedPartnerIntegrationFault,
      redshiftErrorUnsupportedOperationFault,
    ],
  } as const);

const deleteQev2IdcApplicationOperation = () =>
  queryOperation({
    name: "DeleteQev2IdcApplication",
    input: Schemas_DeleteQev2IdcApplicationMessage,
    output: FxSchema_Void,
    errors: [
      redshiftErrorDependentServiceAccessDeniedFault,
      redshiftErrorDependentServiceUnavailableFault,
      redshiftErrorQev2IdcApplicationNotExistsFault,
      redshiftErrorUnsupportedOperationFault,
    ],
  } as const);

const deleteRedshiftIdcApplicationOperation = () =>
  queryOperation({
    name: "DeleteRedshiftIdcApplication",
    input: Schemas_DeleteRedshiftIdcApplicationMessage,
    output: FxSchema_Void,
    errors: [
      redshiftErrorDependentServiceAccessDeniedFault,
      redshiftErrorDependentServiceUnavailableFault,
      redshiftErrorRedshiftIdcApplicationNotExistsFault,
      redshiftErrorUnsupportedOperationFault,
    ],
  } as const);

const deleteResourcePolicyOperation = () =>
  queryOperation({
    name: "DeleteResourcePolicy",
    input: Schemas_DeleteResourcePolicyMessage,
    output: FxSchema_Void,
    errors: [
      redshiftErrorResourceNotFoundFault,
      redshiftErrorUnsupportedOperationFault,
    ],
  } as const);

const deleteScheduledActionOperation = () =>
  queryOperation({
    name: "DeleteScheduledAction",
    input: Schemas_DeleteScheduledActionMessage,
    output: FxSchema_Void,
    errors: [
      redshiftErrorScheduledActionNotFoundFault,
      redshiftErrorUnauthorizedOperation,
    ],
  } as const);

const deleteSnapshotCopyGrantOperation = () =>
  queryOperation({
    name: "DeleteSnapshotCopyGrant",
    input: Schemas_DeleteSnapshotCopyGrantMessage,
    output: FxSchema_Void,
    errors: [
      redshiftErrorInvalidSnapshotCopyGrantStateFault,
      redshiftErrorSnapshotCopyGrantNotFoundFault,
    ],
  } as const);

const deleteSnapshotScheduleOperation = () =>
  queryOperation({
    name: "DeleteSnapshotSchedule",
    input: Schemas_DeleteSnapshotScheduleMessage,
    output: FxSchema_Void,
    errors: [
      redshiftErrorInvalidClusterSnapshotScheduleStateFault,
      redshiftErrorSnapshotScheduleNotFoundFault,
    ],
  } as const);

const deleteTagsOperation = () =>
  queryOperation({
    name: "DeleteTags",
    input: Schemas_DeleteTagsMessage,
    output: FxSchema_Void,
    errors: [redshiftErrorInvalidTagFault, redshiftErrorResourceNotFoundFault],
  } as const);

const deleteUsageLimitOperation = () =>
  queryOperation({
    name: "DeleteUsageLimit",
    input: Schemas_DeleteUsageLimitMessage,
    output: FxSchema_Void,
    errors: [
      redshiftErrorUnsupportedOperationFault,
      redshiftErrorUsageLimitNotFoundFault,
    ],
  } as const);

const deregisterNamespaceOperation = () =>
  queryOperation({
    name: "DeregisterNamespace",
    input: Schemas_DeregisterNamespaceInputMessage,
    output: Schemas_DeregisterNamespaceOutputMessage,
    errors: [
      redshiftErrorClusterNotFoundFault,
      redshiftErrorInvalidClusterStateFault,
      redshiftErrorInvalidNamespaceFault,
    ],
  } as const);

const describeAccountAttributesOperation = () =>
  queryOperation({
    name: "DescribeAccountAttributes",
    input: Schemas_DescribeAccountAttributesMessage,
    output: Schemas_AccountAttributeList,
    errors: [],
  } as const);

const describeAuthenticationProfilesOperation = () =>
  queryOperation({
    name: "DescribeAuthenticationProfiles",
    input: Schemas_DescribeAuthenticationProfilesMessage,
    output: Schemas_DescribeAuthenticationProfilesResult,
    errors: [
      redshiftErrorAuthenticationProfileNotFoundFault,
      redshiftErrorInvalidAuthenticationProfileRequestFault,
    ],
  } as const);

const describeClusterDbRevisionsOperation = () =>
  queryOperation({
    name: "DescribeClusterDbRevisions",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas_DescribeClusterDbRevisionsMessage,
    output: Schemas_ClusterDbRevisionsMessage,
    errors: [
      redshiftErrorClusterNotFoundFault,
      redshiftErrorInvalidClusterStateFault,
    ],
  } as const);

const describeClusterParameterGroupsOperation = () =>
  queryOperation({
    name: "DescribeClusterParameterGroups",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas_DescribeClusterParameterGroupsMessage,
    output: Schemas_ClusterParameterGroupsMessage,
    errors: [
      redshiftErrorClusterParameterGroupNotFoundFault,
      redshiftErrorInvalidTagFault,
    ],
  } as const);

const describeClusterParametersOperation = () =>
  queryOperation({
    name: "DescribeClusterParameters",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas_DescribeClusterParametersMessage,
    output: Schemas_ClusterParameterGroupDetails,
    errors: [redshiftErrorClusterParameterGroupNotFoundFault],
  } as const);

const describeClusterSecurityGroupsOperation = () =>
  queryOperation({
    name: "DescribeClusterSecurityGroups",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas_DescribeClusterSecurityGroupsMessage,
    output: Schemas_ClusterSecurityGroupMessage,
    errors: [
      redshiftErrorClusterSecurityGroupNotFoundFault,
      redshiftErrorInvalidTagFault,
    ],
  } as const);

const describeClusterSnapshotsOperation = () =>
  queryOperation({
    name: "DescribeClusterSnapshots",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas_DescribeClusterSnapshotsMessage,
    output: Schemas_SnapshotMessage,
    errors: [
      redshiftErrorClusterNotFoundFault,
      redshiftErrorClusterSnapshotNotFoundFault,
      redshiftErrorInvalidTagFault,
      redshiftErrorUnsupportedOperationFault,
    ],
  } as const);

const describeClusterSubnetGroupsOperation = () =>
  queryOperation({
    name: "DescribeClusterSubnetGroups",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas_DescribeClusterSubnetGroupsMessage,
    output: Schemas_ClusterSubnetGroupMessage,
    errors: [
      redshiftErrorClusterSubnetGroupNotFoundFault,
      redshiftErrorInvalidTagFault,
    ],
  } as const);

const describeClusterTracksOperation = () =>
  queryOperation({
    name: "DescribeClusterTracks",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas_DescribeClusterTracksMessage,
    output: Schemas_TrackListMessage,
    errors: [
      redshiftErrorInvalidClusterTrackFault,
      redshiftErrorUnauthorizedOperation,
    ],
  } as const);

const describeClusterVersionsOperation = () =>
  queryOperation({
    name: "DescribeClusterVersions",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas_DescribeClusterVersionsMessage,
    output: Schemas_ClusterVersionsMessage,
    errors: [],
  } as const);

const describeClustersOperation = () =>
  queryOperation({
    name: "DescribeClusters",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas_DescribeClustersMessage,
    output: Schemas_ClustersMessage,
    errors: [redshiftErrorClusterNotFoundFault, redshiftErrorInvalidTagFault],
  } as const);

const describeCustomDomainAssociationsOperation = () =>
  queryOperation({
    name: "DescribeCustomDomainAssociations",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas_DescribeCustomDomainAssociationsMessage,
    output: Schemas_CustomDomainAssociationsMessage,
    errors: [
      redshiftErrorCustomDomainAssociationNotFoundFault,
      redshiftErrorUnsupportedOperationFault,
    ],
  } as const);

const describeDataSharesOperation = () =>
  queryOperation({
    name: "DescribeDataShares",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas_DescribeDataSharesMessage,
    output: Schemas_DescribeDataSharesResult,
    errors: [redshiftErrorInvalidDataShareFault],
  } as const);

const describeDataSharesForConsumerOperation = () =>
  queryOperation({
    name: "DescribeDataSharesForConsumer",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas_DescribeDataSharesForConsumerMessage,
    output: Schemas_DescribeDataSharesForConsumerResult,
    errors: [redshiftErrorInvalidNamespaceFault],
  } as const);

const describeDataSharesForProducerOperation = () =>
  queryOperation({
    name: "DescribeDataSharesForProducer",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas_DescribeDataSharesForProducerMessage,
    output: Schemas_DescribeDataSharesForProducerResult,
    errors: [redshiftErrorInvalidNamespaceFault],
  } as const);

const describeDefaultClusterParametersOperation = () =>
  queryOperation({
    name: "DescribeDefaultClusterParameters",
    pagination: {
      inputToken: "Marker",
      outputToken: "DefaultClusterParameters.Marker",
    },
    input: Schemas_DescribeDefaultClusterParametersMessage,
    output: Schemas_DescribeDefaultClusterParametersResult,
    errors: [],
  } as const);

const describeEndpointAccessOperation = () =>
  queryOperation({
    name: "DescribeEndpointAccess",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas_DescribeEndpointAccessMessage,
    output: Schemas_EndpointAccessList,
    errors: [
      redshiftErrorClusterNotFoundFault,
      redshiftErrorEndpointNotFoundFault,
      redshiftErrorInvalidClusterStateFault,
    ],
  } as const);

const describeEndpointAuthorizationOperation = () =>
  queryOperation({
    name: "DescribeEndpointAuthorization",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas_DescribeEndpointAuthorizationMessage,
    output: Schemas_EndpointAuthorizationList,
    errors: [
      redshiftErrorClusterNotFoundFault,
      redshiftErrorUnsupportedOperationFault,
    ],
  } as const);

const describeEventCategoriesOperation = () =>
  queryOperation({
    name: "DescribeEventCategories",
    input: Schemas_DescribeEventCategoriesMessage,
    output: Schemas_EventCategoriesMessage,
    errors: [],
  } as const);

const describeEventSubscriptionsOperation = () =>
  queryOperation({
    name: "DescribeEventSubscriptions",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas_DescribeEventSubscriptionsMessage,
    output: Schemas_EventSubscriptionsMessage,
    errors: [
      redshiftErrorInvalidTagFault,
      redshiftErrorSubscriptionNotFoundFault,
    ],
  } as const);

const describeEventsOperation = () =>
  queryOperation({
    name: "DescribeEvents",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas_DescribeEventsMessage,
    output: Schemas_EventsMessage,
    errors: [],
  } as const);

const describeHsmClientCertificatesOperation = () =>
  queryOperation({
    name: "DescribeHsmClientCertificates",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas_DescribeHsmClientCertificatesMessage,
    output: Schemas_HsmClientCertificateMessage,
    errors: [
      redshiftErrorHsmClientCertificateNotFoundFault,
      redshiftErrorInvalidTagFault,
    ],
  } as const);

const describeHsmConfigurationsOperation = () =>
  queryOperation({
    name: "DescribeHsmConfigurations",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas_DescribeHsmConfigurationsMessage,
    output: Schemas_HsmConfigurationMessage,
    errors: [
      redshiftErrorHsmConfigurationNotFoundFault,
      redshiftErrorInvalidTagFault,
    ],
  } as const);

const describeInboundIntegrationsOperation = () =>
  queryOperation({
    name: "DescribeInboundIntegrations",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas_DescribeInboundIntegrationsMessage,
    output: Schemas_InboundIntegrationsMessage,
    errors: [
      redshiftErrorIntegrationNotFoundFault,
      redshiftErrorInvalidNamespaceFault,
      redshiftErrorUnsupportedOperationFault,
    ],
  } as const);

const describeIntegrationsOperation = () =>
  queryOperation({
    name: "DescribeIntegrations",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas_DescribeIntegrationsMessage,
    output: Schemas_IntegrationsMessage,
    errors: [
      redshiftErrorIntegrationNotFoundFault,
      redshiftErrorUnsupportedOperationFault,
    ],
  } as const);

const describeLoggingStatusOperation = () =>
  queryOperation({
    name: "DescribeLoggingStatus",
    input: Schemas_DescribeLoggingStatusMessage,
    output: Schemas_LoggingStatus,
    errors: [
      redshiftErrorClusterNotFoundFault,
      redshiftErrorUnsupportedOperationFault,
    ],
  } as const);

const describeNodeConfigurationOptionsOperation = () =>
  queryOperation({
    name: "DescribeNodeConfigurationOptions",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas_DescribeNodeConfigurationOptionsMessage,
    output: Schemas_NodeConfigurationOptionsMessage,
    errors: [
      redshiftErrorAccessToSnapshotDeniedFault,
      redshiftErrorClusterNotFoundFault,
      redshiftErrorClusterSnapshotNotFoundFault,
      redshiftErrorInvalidClusterSnapshotStateFault,
      redshiftErrorUnsupportedOperationFault,
    ],
  } as const);

const describeOrderableClusterOptionsOperation = () =>
  queryOperation({
    name: "DescribeOrderableClusterOptions",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas_DescribeOrderableClusterOptionsMessage,
    output: Schemas_OrderableClusterOptionsMessage,
    errors: [],
  } as const);

const describePartnersOperation = () =>
  queryOperation({
    name: "DescribePartners",
    input: Schemas_DescribePartnersInputMessage,
    output: Schemas_DescribePartnersOutputMessage,
    errors: [
      redshiftErrorClusterNotFoundFault,
      redshiftErrorUnauthorizedPartnerIntegrationFault,
      redshiftErrorUnsupportedOperationFault,
    ],
  } as const);

const describeQev2IdcApplicationsOperation = () =>
  queryOperation({
    name: "DescribeQev2IdcApplications",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas_DescribeQev2IdcApplicationsMessage,
    output: Schemas_DescribeQev2IdcApplicationsResult,
    errors: [
      redshiftErrorDependentServiceAccessDeniedFault,
      redshiftErrorDependentServiceUnavailableFault,
      redshiftErrorQev2IdcApplicationNotExistsFault,
      redshiftErrorUnsupportedOperationFault,
    ],
  } as const);

const describeRedshiftIdcApplicationsOperation = () =>
  queryOperation({
    name: "DescribeRedshiftIdcApplications",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas_DescribeRedshiftIdcApplicationsMessage,
    output: Schemas_DescribeRedshiftIdcApplicationsResult,
    errors: [
      redshiftErrorDependentServiceAccessDeniedFault,
      redshiftErrorDependentServiceUnavailableFault,
      redshiftErrorRedshiftIdcApplicationNotExistsFault,
      redshiftErrorUnsupportedOperationFault,
    ],
  } as const);

const describeReservedNodeExchangeStatusOperation = () =>
  queryOperation({
    name: "DescribeReservedNodeExchangeStatus",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas_DescribeReservedNodeExchangeStatusInputMessage,
    output: Schemas_DescribeReservedNodeExchangeStatusOutputMessage,
    errors: [
      redshiftErrorReservedNodeExchangeNotFoundFault,
      redshiftErrorReservedNodeNotFoundFault,
      redshiftErrorUnsupportedOperationFault,
    ],
  } as const);

const describeReservedNodeOfferingsOperation = () =>
  queryOperation({
    name: "DescribeReservedNodeOfferings",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas_DescribeReservedNodeOfferingsMessage,
    output: Schemas_ReservedNodeOfferingsMessage,
    errors: [
      redshiftErrorDependentServiceUnavailableFault,
      redshiftErrorReservedNodeOfferingNotFoundFault,
      redshiftErrorUnsupportedOperationFault,
    ],
  } as const);

const describeReservedNodesOperation = () =>
  queryOperation({
    name: "DescribeReservedNodes",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas_DescribeReservedNodesMessage,
    output: Schemas_ReservedNodesMessage,
    errors: [
      redshiftErrorDependentServiceUnavailableFault,
      redshiftErrorReservedNodeNotFoundFault,
    ],
  } as const);

const describeResizeOperation = () =>
  queryOperation({
    name: "DescribeResize",
    input: Schemas_DescribeResizeMessage,
    output: Schemas_ResizeProgressMessage,
    errors: [
      redshiftErrorClusterNotFoundFault,
      redshiftErrorResizeNotFoundFault,
      redshiftErrorUnsupportedOperationFault,
    ],
  } as const);

const describeScheduledActionsOperation = () =>
  queryOperation({
    name: "DescribeScheduledActions",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas_DescribeScheduledActionsMessage,
    output: Schemas_ScheduledActionsMessage,
    errors: [
      redshiftErrorScheduledActionNotFoundFault,
      redshiftErrorUnauthorizedOperation,
    ],
  } as const);

const describeSnapshotCopyGrantsOperation = () =>
  queryOperation({
    name: "DescribeSnapshotCopyGrants",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas_DescribeSnapshotCopyGrantsMessage,
    output: Schemas_SnapshotCopyGrantMessage,
    errors: [
      redshiftErrorInvalidTagFault,
      redshiftErrorSnapshotCopyGrantNotFoundFault,
    ],
  } as const);

const describeSnapshotSchedulesOperation = () =>
  queryOperation({
    name: "DescribeSnapshotSchedules",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas_DescribeSnapshotSchedulesMessage,
    output: Schemas_DescribeSnapshotSchedulesOutputMessage,
    errors: [],
  } as const);

const describeStorageOperation = () =>
  queryOperation({
    name: "DescribeStorage",
    input: Schemas_Unit,
    output: Schemas_CustomerStorageMessage,
    errors: [],
  } as const);

const describeTableRestoreStatusOperation = () =>
  queryOperation({
    name: "DescribeTableRestoreStatus",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas_DescribeTableRestoreStatusMessage,
    output: Schemas_TableRestoreStatusMessage,
    errors: [
      redshiftErrorClusterNotFoundFault,
      redshiftErrorTableRestoreNotFoundFault,
    ],
  } as const);

const describeTagsOperation = () =>
  queryOperation({
    name: "DescribeTags",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas_DescribeTagsMessage,
    output: Schemas_TaggedResourceListMessage,
    errors: [redshiftErrorInvalidTagFault, redshiftErrorResourceNotFoundFault],
  } as const);

const describeUsageLimitsOperation = () =>
  queryOperation({
    name: "DescribeUsageLimits",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas_DescribeUsageLimitsMessage,
    output: Schemas_UsageLimitList,
    errors: [
      redshiftErrorClusterNotFoundFault,
      redshiftErrorUnsupportedOperationFault,
    ],
  } as const);

const disableLoggingOperation = () =>
  queryOperation({
    name: "DisableLogging",
    input: Schemas_DisableLoggingMessage,
    output: Schemas_LoggingStatus,
    errors: [
      redshiftErrorClusterNotFoundFault,
      redshiftErrorInvalidClusterStateFault,
      redshiftErrorUnsupportedOperationFault,
    ],
  } as const);

const disableSnapshotCopyOperation = () =>
  queryOperation({
    name: "DisableSnapshotCopy",
    input: Schemas_DisableSnapshotCopyMessage,
    output: Schemas_DisableSnapshotCopyResult,
    errors: [
      redshiftErrorClusterNotFoundFault,
      redshiftErrorInvalidClusterStateFault,
      redshiftErrorSnapshotCopyAlreadyDisabledFault,
      redshiftErrorUnauthorizedOperation,
      redshiftErrorUnsupportedOperationFault,
    ],
  } as const);

const disassociateDataShareConsumerOperation = () =>
  queryOperation({
    name: "DisassociateDataShareConsumer",
    input: Schemas_DisassociateDataShareConsumerMessage,
    output: Schemas_DataShare1,
    errors: [
      redshiftErrorInvalidDataShareFault,
      redshiftErrorInvalidNamespaceFault,
    ],
  } as const);

const enableLoggingOperation = () =>
  queryOperation({
    name: "EnableLogging",
    input: Schemas_EnableLoggingMessage,
    output: Schemas_LoggingStatus,
    errors: [
      redshiftErrorBucketNotFoundFault,
      redshiftErrorClusterNotFoundFault,
      redshiftErrorInsufficientS3BucketPolicyFault,
      redshiftErrorInvalidClusterStateFault,
      redshiftErrorInvalidS3BucketNameFault,
      redshiftErrorInvalidS3KeyPrefixFault,
      redshiftErrorUnsupportedOperationFault,
    ],
  } as const);

const enableSnapshotCopyOperation = () =>
  queryOperation({
    name: "EnableSnapshotCopy",
    input: Schemas_EnableSnapshotCopyMessage,
    output: Schemas_EnableSnapshotCopyResult,
    errors: [
      redshiftErrorClusterNotFoundFault,
      redshiftErrorCopyToRegionDisabledFault,
      redshiftErrorDependentServiceRequestThrottlingFault,
      redshiftErrorIncompatibleOrderableOptions,
      redshiftErrorInvalidClusterStateFault,
      redshiftErrorInvalidRetentionPeriodFault,
      redshiftErrorLimitExceededFault,
      redshiftErrorSnapshotCopyAlreadyEnabledFault,
      redshiftErrorSnapshotCopyGrantNotFoundFault,
      redshiftErrorUnauthorizedOperation,
      redshiftErrorUnknownSnapshotCopyRegionFault,
    ],
  } as const);

const failoverPrimaryComputeOperation = () =>
  queryOperation({
    name: "FailoverPrimaryCompute",
    input: Schemas_FailoverPrimaryComputeInputMessage,
    output: Schemas_FailoverPrimaryComputeResult,
    errors: [
      redshiftErrorClusterNotFoundFault,
      redshiftErrorInvalidClusterStateFault,
      redshiftErrorUnauthorizedOperation,
      redshiftErrorUnsupportedOperationFault,
    ],
  } as const);

const getClusterCredentialsOperation = () =>
  queryOperation({
    name: "GetClusterCredentials",
    input: Schemas_GetClusterCredentialsMessage,
    output: Schemas_ClusterCredentials,
    errors: [
      redshiftErrorClusterNotFoundFault,
      redshiftErrorUnsupportedOperationFault,
    ],
  } as const);

const getClusterCredentialsWithIAMOperation = () =>
  queryOperation({
    name: "GetClusterCredentialsWithIAM",
    input: Schemas_GetClusterCredentialsWithIAMMessage,
    output: Schemas_ClusterExtendedCredentials,
    errors: [
      redshiftErrorClusterNotFoundFault,
      redshiftErrorUnsupportedOperationFault,
    ],
  } as const);

const getIdentityCenterAuthTokenOperation = () =>
  queryOperation({
    name: "GetIdentityCenterAuthToken",
    input: Schemas_GetIdentityCenterAuthTokenRequest,
    output: Schemas_GetIdentityCenterAuthTokenResponse,
    errors: [
      redshiftErrorClusterNotFoundFault,
      redshiftErrorInvalidClusterStateFault,
      redshiftErrorRedshiftInvalidParameterFault,
      redshiftErrorUnsupportedOperationFault,
    ],
  } as const);

const getReservedNodeExchangeConfigurationOptionsOperation = () =>
  queryOperation({
    name: "GetReservedNodeExchangeConfigurationOptions",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas_GetReservedNodeExchangeConfigurationOptionsInputMessage,
    output: Schemas_GetReservedNodeExchangeConfigurationOptionsOutputMessage,
    errors: [
      redshiftErrorClusterNotFoundFault,
      redshiftErrorClusterSnapshotNotFoundFault,
      redshiftErrorDependentServiceUnavailableFault,
      redshiftErrorInvalidReservedNodeStateFault,
      redshiftErrorReservedNodeAlreadyMigratedFault,
      redshiftErrorReservedNodeNotFoundFault,
      redshiftErrorReservedNodeOfferingNotFoundFault,
      redshiftErrorUnsupportedOperationFault,
    ],
  } as const);

const getReservedNodeExchangeOfferingsOperation = () =>
  queryOperation({
    name: "GetReservedNodeExchangeOfferings",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas_GetReservedNodeExchangeOfferingsInputMessage,
    output: Schemas_GetReservedNodeExchangeOfferingsOutputMessage,
    errors: [
      redshiftErrorDependentServiceUnavailableFault,
      redshiftErrorInvalidReservedNodeStateFault,
      redshiftErrorReservedNodeAlreadyMigratedFault,
      redshiftErrorReservedNodeNotFoundFault,
      redshiftErrorReservedNodeOfferingNotFoundFault,
      redshiftErrorUnsupportedOperationFault,
    ],
  } as const);

const getResourcePolicyOperation = () =>
  queryOperation({
    name: "GetResourcePolicy",
    input: Schemas_GetResourcePolicyMessage,
    output: Schemas_GetResourcePolicyResult,
    errors: [
      redshiftErrorInvalidPolicyFault,
      redshiftErrorResourceNotFoundFault,
      redshiftErrorUnsupportedOperationFault,
    ],
  } as const);

const listRecommendationsOperation = () =>
  queryOperation({
    name: "ListRecommendations",
    pagination: {
      inputToken: "Marker",
      outputToken: "Marker",
    },
    input: Schemas_ListRecommendationsMessage,
    output: Schemas_ListRecommendationsResult,
    errors: [
      redshiftErrorClusterNotFoundFault,
      redshiftErrorUnsupportedOperationFault,
    ],
  } as const);

const modifyAquaConfigurationOperation = () =>
  queryOperation({
    name: "ModifyAquaConfiguration",
    input: Schemas_ModifyAquaInputMessage,
    output: Schemas_ModifyAquaOutputMessage,
    errors: [
      redshiftErrorClusterNotFoundFault,
      redshiftErrorInvalidClusterStateFault,
      redshiftErrorUnsupportedOperationFault,
    ],
  } as const);

const modifyAuthenticationProfileOperation = () =>
  queryOperation({
    name: "ModifyAuthenticationProfile",
    input: Schemas_ModifyAuthenticationProfileMessage,
    output: Schemas_ModifyAuthenticationProfileResult,
    errors: [
      redshiftErrorAuthenticationProfileNotFoundFault,
      redshiftErrorAuthenticationProfileQuotaExceededFault,
      redshiftErrorInvalidAuthenticationProfileRequestFault,
    ],
  } as const);

const modifyClusterOperation = () =>
  queryOperation({
    name: "ModifyCluster",
    input: Schemas_ModifyClusterMessage,
    output: Schemas_ModifyClusterResult,
    errors: [
      redshiftErrorClusterAlreadyExistsFault,
      redshiftErrorClusterNotFoundFault,
      redshiftErrorClusterParameterGroupNotFoundFault,
      redshiftErrorClusterSecurityGroupNotFoundFault,
      redshiftErrorCustomCnameAssociationFault,
      redshiftErrorDependentServiceRequestThrottlingFault,
      redshiftErrorHsmClientCertificateNotFoundFault,
      redshiftErrorHsmConfigurationNotFoundFault,
      redshiftErrorInsufficientClusterCapacityFault,
      redshiftErrorInvalidClusterSecurityGroupStateFault,
      redshiftErrorInvalidClusterStateFault,
      redshiftErrorInvalidClusterTrackFault,
      redshiftErrorInvalidElasticIpFault,
      redshiftErrorInvalidRetentionPeriodFault,
      redshiftErrorIpv6CidrBlockNotFoundFault,
      redshiftErrorLimitExceededFault,
      redshiftErrorNumberOfNodesPerClusterLimitExceededFault,
      redshiftErrorNumberOfNodesQuotaExceededFault,
      redshiftErrorTableLimitExceededFault,
      redshiftErrorUnauthorizedOperation,
      redshiftErrorUnsupportedOperationFault,
      redshiftErrorUnsupportedOptionFault,
    ],
  } as const);

const modifyClusterDbRevisionOperation = () =>
  queryOperation({
    name: "ModifyClusterDbRevision",
    input: Schemas_ModifyClusterDbRevisionMessage,
    output: Schemas_ModifyClusterDbRevisionResult,
    errors: [
      redshiftErrorClusterNotFoundFault,
      redshiftErrorClusterOnLatestRevisionFault,
      redshiftErrorInvalidClusterStateFault,
      redshiftErrorUnsupportedOperationFault,
    ],
  } as const);

const modifyClusterIamRolesOperation = () =>
  queryOperation({
    name: "ModifyClusterIamRoles",
    input: Schemas_ModifyClusterIamRolesMessage,
    output: Schemas_ModifyClusterIamRolesResult,
    errors: [
      redshiftErrorClusterNotFoundFault,
      redshiftErrorInvalidClusterStateFault,
    ],
  } as const);

const modifyClusterMaintenanceOperation = () =>
  queryOperation({
    name: "ModifyClusterMaintenance",
    input: Schemas_ModifyClusterMaintenanceMessage,
    output: Schemas_ModifyClusterMaintenanceResult,
    errors: [
      redshiftErrorClusterNotFoundFault,
      redshiftErrorInvalidClusterStateFault,
    ],
  } as const);

const modifyClusterParameterGroupOperation = () =>
  queryOperation({
    name: "ModifyClusterParameterGroup",
    input: Schemas_ModifyClusterParameterGroupMessage,
    output: Schemas_ClusterParameterGroupNameMessage,
    errors: [
      redshiftErrorClusterParameterGroupNotFoundFault,
      redshiftErrorInvalidClusterParameterGroupStateFault,
    ],
  } as const);

const modifyClusterSnapshotOperation = () =>
  queryOperation({
    name: "ModifyClusterSnapshot",
    input: Schemas_ModifyClusterSnapshotMessage,
    output: Schemas_ModifyClusterSnapshotResult,
    errors: [
      redshiftErrorClusterSnapshotNotFoundFault,
      redshiftErrorInvalidClusterSnapshotStateFault,
      redshiftErrorInvalidRetentionPeriodFault,
    ],
  } as const);

const modifyClusterSnapshotScheduleOperation = () =>
  queryOperation({
    name: "ModifyClusterSnapshotSchedule",
    input: Schemas_ModifyClusterSnapshotScheduleMessage,
    output: FxSchema_Void,
    errors: [
      redshiftErrorClusterNotFoundFault,
      redshiftErrorInvalidClusterSnapshotScheduleStateFault,
      redshiftErrorSnapshotScheduleNotFoundFault,
    ],
  } as const);

const modifyClusterSubnetGroupOperation = () =>
  queryOperation({
    name: "ModifyClusterSubnetGroup",
    input: Schemas_ModifyClusterSubnetGroupMessage,
    output: Schemas_ModifyClusterSubnetGroupResult,
    errors: [
      redshiftErrorClusterSubnetGroupNotFoundFault,
      redshiftErrorClusterSubnetQuotaExceededFault,
      redshiftErrorDependentServiceRequestThrottlingFault,
      redshiftErrorInvalidSubnet,
      redshiftErrorSubnetAlreadyInUse,
      redshiftErrorUnauthorizedOperation,
    ],
  } as const);

const modifyCustomDomainAssociationOperation = () =>
  queryOperation({
    name: "ModifyCustomDomainAssociation",
    input: Schemas_ModifyCustomDomainAssociationMessage,
    output: Schemas_ModifyCustomDomainAssociationResult,
    errors: [
      redshiftErrorClusterNotFoundFault,
      redshiftErrorCustomCnameAssociationFault,
      redshiftErrorCustomDomainAssociationNotFoundFault,
      redshiftErrorUnsupportedOperationFault,
    ],
  } as const);

const modifyEndpointAccessOperation = () =>
  queryOperation({
    name: "ModifyEndpointAccess",
    input: Schemas_ModifyEndpointAccessMessage,
    output: Schemas_EndpointAccess1,
    errors: [
      redshiftErrorClusterNotFoundFault,
      redshiftErrorEndpointNotFoundFault,
      redshiftErrorInvalidClusterSecurityGroupStateFault,
      redshiftErrorInvalidClusterStateFault,
      redshiftErrorInvalidEndpointStateFault,
      redshiftErrorUnauthorizedOperation,
    ],
  } as const);

const modifyEventSubscriptionOperation = () =>
  queryOperation({
    name: "ModifyEventSubscription",
    input: Schemas_ModifyEventSubscriptionMessage,
    output: Schemas_ModifyEventSubscriptionResult,
    errors: [
      redshiftErrorInvalidSubscriptionStateFault,
      redshiftErrorSNSInvalidTopicFault,
      redshiftErrorSNSNoAuthorizationFault,
      redshiftErrorSNSTopicArnNotFoundFault,
      redshiftErrorSourceNotFoundFault,
      redshiftErrorSubscriptionCategoryNotFoundFault,
      redshiftErrorSubscriptionEventIdNotFoundFault,
      redshiftErrorSubscriptionNotFoundFault,
      redshiftErrorSubscriptionSeverityNotFoundFault,
    ],
  } as const);

const modifyIntegrationOperation = () =>
  queryOperation({
    name: "ModifyIntegration",
    input: Schemas_ModifyIntegrationMessage,
    output: Schemas_Integration1,
    errors: [
      redshiftErrorIntegrationAlreadyExistsFault,
      redshiftErrorIntegrationConflictOperationFault,
      redshiftErrorIntegrationConflictStateFault,
      redshiftErrorIntegrationNotFoundFault,
      redshiftErrorUnsupportedOperationFault,
    ],
  } as const);

const modifyLakehouseConfigurationOperation = () =>
  queryOperation({
    name: "ModifyLakehouseConfiguration",
    input: Schemas_ModifyLakehouseConfigurationMessage,
    output: Schemas_LakehouseConfiguration,
    errors: [
      redshiftErrorClusterNotFoundFault,
      redshiftErrorDependentServiceAccessDeniedFault,
      redshiftErrorDependentServiceUnavailableFault,
      redshiftErrorInvalidClusterStateFault,
      redshiftErrorRedshiftIdcApplicationNotExistsFault,
      redshiftErrorUnauthorizedOperation,
      redshiftErrorUnsupportedOperationFault,
    ],
  } as const);

const modifyQev2IdcApplicationOperation = () =>
  queryOperation({
    name: "ModifyQev2IdcApplication",
    input: Schemas_ModifyQev2IdcApplicationMessage,
    output: Schemas_ModifyQev2IdcApplicationResult,
    errors: [
      redshiftErrorDependentServiceAccessDeniedFault,
      redshiftErrorDependentServiceUnavailableFault,
      redshiftErrorQev2IdcApplicationNotExistsFault,
      redshiftErrorUnsupportedOperationFault,
    ],
  } as const);

const modifyRedshiftIdcApplicationOperation = () =>
  queryOperation({
    name: "ModifyRedshiftIdcApplication",
    input: Schemas_ModifyRedshiftIdcApplicationMessage,
    output: Schemas_ModifyRedshiftIdcApplicationResult,
    errors: [
      redshiftErrorDependentServiceAccessDeniedFault,
      redshiftErrorDependentServiceUnavailableFault,
      redshiftErrorRedshiftIdcApplicationNotExistsFault,
      redshiftErrorUnsupportedOperationFault,
    ],
  } as const);

const modifyScheduledActionOperation = () =>
  queryOperation({
    name: "ModifyScheduledAction",
    input: Schemas_ModifyScheduledActionMessage,
    output: Schemas_ScheduledAction1,
    errors: [
      redshiftErrorClusterNotFoundFault,
      redshiftErrorInvalidScheduledActionFault,
      redshiftErrorInvalidScheduleFault,
      redshiftErrorScheduledActionNotFoundFault,
      redshiftErrorScheduledActionTypeUnsupportedFault,
      redshiftErrorUnauthorizedOperation,
      redshiftErrorUnsupportedOperationFault,
    ],
  } as const);

const modifySnapshotCopyRetentionPeriodOperation = () =>
  queryOperation({
    name: "ModifySnapshotCopyRetentionPeriod",
    input: Schemas_ModifySnapshotCopyRetentionPeriodMessage,
    output: Schemas_ModifySnapshotCopyRetentionPeriodResult,
    errors: [
      redshiftErrorClusterNotFoundFault,
      redshiftErrorInvalidClusterStateFault,
      redshiftErrorInvalidRetentionPeriodFault,
      redshiftErrorSnapshotCopyDisabledFault,
      redshiftErrorUnauthorizedOperation,
    ],
  } as const);

const modifySnapshotScheduleOperation = () =>
  queryOperation({
    name: "ModifySnapshotSchedule",
    input: Schemas_ModifySnapshotScheduleMessage,
    output: Schemas_SnapshotSchedule1,
    errors: [
      redshiftErrorInvalidScheduleFault,
      redshiftErrorSnapshotScheduleNotFoundFault,
      redshiftErrorSnapshotScheduleUpdateInProgressFault,
    ],
  } as const);

const modifyUsageLimitOperation = () =>
  queryOperation({
    name: "ModifyUsageLimit",
    input: Schemas_ModifyUsageLimitMessage,
    output: Schemas_UsageLimit1,
    errors: [
      redshiftErrorInvalidUsageLimitFault,
      redshiftErrorUnsupportedOperationFault,
      redshiftErrorUsageLimitNotFoundFault,
    ],
  } as const);

const pauseClusterOperation = () =>
  queryOperation({
    name: "PauseCluster",
    input: Schemas_PauseClusterMessage1,
    output: Schemas_PauseClusterResult,
    errors: [
      redshiftErrorClusterNotFoundFault,
      redshiftErrorInvalidClusterStateFault,
      redshiftErrorUnsupportedOperationFault,
    ],
  } as const);

const purchaseReservedNodeOfferingOperation = () =>
  queryOperation({
    name: "PurchaseReservedNodeOffering",
    input: Schemas_PurchaseReservedNodeOfferingMessage,
    output: Schemas_PurchaseReservedNodeOfferingResult,
    errors: [
      redshiftErrorReservedNodeAlreadyExistsFault,
      redshiftErrorReservedNodeOfferingNotFoundFault,
      redshiftErrorReservedNodeQuotaExceededFault,
      redshiftErrorUnsupportedOperationFault,
    ],
  } as const);

const putResourcePolicyOperation = () =>
  queryOperation({
    name: "PutResourcePolicy",
    input: Schemas_PutResourcePolicyMessage,
    output: Schemas_PutResourcePolicyResult,
    errors: [
      redshiftErrorConflictPolicyUpdateFault,
      redshiftErrorInvalidPolicyFault,
      redshiftErrorResourceNotFoundFault,
      redshiftErrorUnsupportedOperationFault,
    ],
  } as const);

const rebootClusterOperation = () =>
  queryOperation({
    name: "RebootCluster",
    input: Schemas_RebootClusterMessage,
    output: Schemas_RebootClusterResult,
    errors: [
      redshiftErrorClusterNotFoundFault,
      redshiftErrorInvalidClusterStateFault,
    ],
  } as const);

const registerNamespaceOperation = () =>
  queryOperation({
    name: "RegisterNamespace",
    input: Schemas_RegisterNamespaceInputMessage,
    output: Schemas_RegisterNamespaceOutputMessage,
    errors: [
      redshiftErrorClusterNotFoundFault,
      redshiftErrorInvalidClusterStateFault,
      redshiftErrorInvalidNamespaceFault,
    ],
  } as const);

const rejectDataShareOperation = () =>
  queryOperation({
    name: "RejectDataShare",
    input: Schemas_RejectDataShareMessage,
    output: Schemas_DataShare1,
    errors: [redshiftErrorInvalidDataShareFault],
  } as const);

const resetClusterParameterGroupOperation = () =>
  queryOperation({
    name: "ResetClusterParameterGroup",
    input: Schemas_ResetClusterParameterGroupMessage,
    output: Schemas_ClusterParameterGroupNameMessage,
    errors: [
      redshiftErrorClusterParameterGroupNotFoundFault,
      redshiftErrorInvalidClusterParameterGroupStateFault,
    ],
  } as const);

const resizeClusterOperation = () =>
  queryOperation({
    name: "ResizeCluster",
    input: Schemas_ResizeClusterMessage1,
    output: Schemas_ResizeClusterResult,
    errors: [
      redshiftErrorClusterNotFoundFault,
      redshiftErrorDependentServiceUnavailableFault,
      redshiftErrorInsufficientClusterCapacityFault,
      redshiftErrorInvalidClusterStateFault,
      redshiftErrorInvalidReservedNodeStateFault,
      redshiftErrorLimitExceededFault,
      redshiftErrorNumberOfNodesPerClusterLimitExceededFault,
      redshiftErrorNumberOfNodesQuotaExceededFault,
      redshiftErrorReservedNodeAlreadyExistsFault,
      redshiftErrorReservedNodeAlreadyMigratedFault,
      redshiftErrorReservedNodeNotFoundFault,
      redshiftErrorReservedNodeOfferingNotFoundFault,
      redshiftErrorUnauthorizedOperation,
      redshiftErrorUnsupportedOperationFault,
      redshiftErrorUnsupportedOptionFault,
    ],
  } as const);

const restoreFromClusterSnapshotOperation = () =>
  queryOperation({
    name: "RestoreFromClusterSnapshot",
    input: Schemas_RestoreFromClusterSnapshotMessage,
    output: Schemas_RestoreFromClusterSnapshotResult,
    errors: [
      redshiftErrorAccessToSnapshotDeniedFault,
      redshiftErrorClusterAlreadyExistsFault,
      redshiftErrorClusterParameterGroupNotFoundFault,
      redshiftErrorClusterQuotaExceededFault,
      redshiftErrorClusterSecurityGroupNotFoundFault,
      redshiftErrorClusterSnapshotNotFoundFault,
      redshiftErrorClusterSubnetGroupNotFoundFault,
      redshiftErrorDependentServiceAccessDeniedFault,
      redshiftErrorDependentServiceRequestThrottlingFault,
      redshiftErrorDependentServiceUnavailableFault,
      redshiftErrorHsmClientCertificateNotFoundFault,
      redshiftErrorHsmConfigurationNotFoundFault,
      redshiftErrorInsufficientClusterCapacityFault,
      redshiftErrorInvalidClusterSnapshotStateFault,
      redshiftErrorInvalidClusterSubnetGroupStateFault,
      redshiftErrorInvalidClusterTrackFault,
      redshiftErrorInvalidElasticIpFault,
      redshiftErrorInvalidReservedNodeStateFault,
      redshiftErrorInvalidRestoreFault,
      redshiftErrorInvalidSubnet,
      redshiftErrorInvalidTagFault,
      redshiftErrorInvalidVPCNetworkStateFault,
      redshiftErrorIpv6CidrBlockNotFoundFault,
      redshiftErrorLimitExceededFault,
      redshiftErrorNumberOfNodesPerClusterLimitExceededFault,
      redshiftErrorNumberOfNodesQuotaExceededFault,
      redshiftErrorRedshiftIdcApplicationNotExistsFault,
      redshiftErrorReservedNodeAlreadyExistsFault,
      redshiftErrorReservedNodeAlreadyMigratedFault,
      redshiftErrorReservedNodeNotFoundFault,
      redshiftErrorReservedNodeOfferingNotFoundFault,
      redshiftErrorSnapshotScheduleNotFoundFault,
      redshiftErrorTagLimitExceededFault,
      redshiftErrorUnauthorizedOperation,
      redshiftErrorUnsupportedOperationFault,
    ],
  } as const);

const restoreTableFromClusterSnapshotOperation = () =>
  queryOperation({
    name: "RestoreTableFromClusterSnapshot",
    input: Schemas_RestoreTableFromClusterSnapshotMessage,
    output: Schemas_RestoreTableFromClusterSnapshotResult,
    errors: [
      redshiftErrorClusterNotFoundFault,
      redshiftErrorClusterSnapshotNotFoundFault,
      redshiftErrorInProgressTableRestoreQuotaExceededFault,
      redshiftErrorInvalidClusterSnapshotStateFault,
      redshiftErrorInvalidClusterStateFault,
      redshiftErrorInvalidTableRestoreArgumentFault,
      redshiftErrorUnsupportedOperationFault,
    ],
  } as const);

const resumeClusterOperation = () =>
  queryOperation({
    name: "ResumeCluster",
    input: Schemas_ResumeClusterMessage1,
    output: Schemas_ResumeClusterResult,
    errors: [
      redshiftErrorClusterNotFoundFault,
      redshiftErrorInsufficientClusterCapacityFault,
      redshiftErrorInvalidClusterStateFault,
      redshiftErrorUnsupportedOperationFault,
    ],
  } as const);

const revokeClusterSecurityGroupIngressOperation = () =>
  queryOperation({
    name: "RevokeClusterSecurityGroupIngress",
    input: Schemas_RevokeClusterSecurityGroupIngressMessage,
    output: Schemas_RevokeClusterSecurityGroupIngressResult,
    errors: [
      redshiftErrorAuthorizationNotFoundFault,
      redshiftErrorClusterSecurityGroupNotFoundFault,
      redshiftErrorInvalidClusterSecurityGroupStateFault,
    ],
  } as const);

const revokeEndpointAccessOperation = () =>
  queryOperation({
    name: "RevokeEndpointAccess",
    input: Schemas_RevokeEndpointAccessMessage,
    output: Schemas_EndpointAuthorization1,
    errors: [
      redshiftErrorClusterNotFoundFault,
      redshiftErrorEndpointAuthorizationNotFoundFault,
      redshiftErrorEndpointNotFoundFault,
      redshiftErrorInvalidAuthorizationStateFault,
      redshiftErrorInvalidClusterSecurityGroupStateFault,
      redshiftErrorInvalidClusterStateFault,
      redshiftErrorInvalidEndpointStateFault,
    ],
  } as const);

const revokeSnapshotAccessOperation = () =>
  queryOperation({
    name: "RevokeSnapshotAccess",
    input: Schemas_RevokeSnapshotAccessMessage,
    output: Schemas_RevokeSnapshotAccessResult,
    errors: [
      redshiftErrorAccessToSnapshotDeniedFault,
      redshiftErrorAuthorizationNotFoundFault,
      redshiftErrorClusterSnapshotNotFoundFault,
      redshiftErrorUnsupportedOperationFault,
    ],
  } as const);

const rotateEncryptionKeyOperation = () =>
  queryOperation({
    name: "RotateEncryptionKey",
    input: Schemas_RotateEncryptionKeyMessage,
    output: Schemas_RotateEncryptionKeyResult,
    errors: [
      redshiftErrorClusterNotFoundFault,
      redshiftErrorDependentServiceRequestThrottlingFault,
      redshiftErrorInvalidClusterStateFault,
      redshiftErrorUnsupportedOperationFault,
    ],
  } as const);

const updatePartnerStatusOperation = () =>
  queryOperation({
    name: "UpdatePartnerStatus",
    input: Schemas_UpdatePartnerStatusInputMessage,
    output: Schemas_PartnerIntegrationOutputMessage,
    errors: [
      redshiftErrorClusterNotFoundFault,
      redshiftErrorPartnerNotFoundFault,
      redshiftErrorUnauthorizedPartnerIntegrationFault,
      redshiftErrorUnsupportedOperationFault,
    ],
  } as const);

const queryOperation = /* @__PURE__ */ awsQueryOperation(
  redshiftService.version,
);

/** Exchanges a DC1 Reserved Node for a DC2 Reserved Node with no changes to the configuration (term, payment type, or number of nodes) and no additional costs. */
export const makeAcceptReservedNodeExchange = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(acceptReservedNodeExchangeOperation()),
  );

/** Adds a partner integration to a cluster. This operation authorizes a partner to push status updates for the specified database. To complete the integration, you also set up the integration on the partner website. */
export const makeAddPartner = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(addPartnerOperation()),
  );

/** From a datashare consumer account, associates a datashare with the account (AssociateEntireAccount) or the specified namespace (ConsumerArn). If you make this association, the consumer can consume the datashare. */
export const makeAssociateDataShareConsumer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(associateDataShareConsumerOperation()),
  );

/** Adds an inbound (ingress) rule to an Amazon Redshift security group. Depending on whether the application accessing your cluster is running on the Internet or an Amazon EC2 instance, you can authorize inbound access to either a Classless Interdomain Routing (CIDR)/Internet Protocol (IP) range or to an Amazon EC2 security group. You can add as many as 20 ingress rules to an Amazon Redshift security group. */
export const makeAuthorizeClusterSecurityGroupIngress = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(
      authorizeClusterSecurityGroupIngressOperation(),
    ),
  );

/** From a data producer account, authorizes the sharing of a datashare with one or more consumer accounts or managing entities. To authorize a datashare for a data consumer, the producer account must have the correct access permissions. */
export const makeAuthorizeDataShare = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(authorizeDataShareOperation()),
  );

/** Grants access to a cluster. */
export const makeAuthorizeEndpointAccess = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(authorizeEndpointAccessOperation()),
  );

/** Authorizes the specified Amazon Web Services account to restore the specified snapshot. */
export const makeAuthorizeSnapshotAccess = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(authorizeSnapshotAccessOperation()),
  );

/** Deletes a set of cluster snapshots. */
export const makeBatchDeleteClusterSnapshots = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(batchDeleteClusterSnapshotsOperation()),
  );

/** Modifies the settings for a set of cluster snapshots. */
export const makeBatchModifyClusterSnapshots = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(batchModifyClusterSnapshotsOperation()),
  );

/** Cancels a resize operation for a cluster. */
export const makeCancelResize = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(cancelResizeOperation()),
  );

/** Copies the specified automated cluster snapshot to a new manual cluster snapshot. The source must be an automated snapshot and it must be in the available state. */
export const makeCopyClusterSnapshot = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(copyClusterSnapshotOperation()),
  );

/** Creates an authentication profile with the specified parameters. */
export const makeCreateAuthenticationProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(createAuthenticationProfileOperation()),
  );

/** Creates a new cluster with the specified parameters. */
export const makeCreateCluster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(createClusterOperation()),
  );

/** Creates an Amazon Redshift parameter group. */
export const makeCreateClusterParameterGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(createClusterParameterGroupOperation()),
  );

/** Creates a new Amazon Redshift security group. You use security groups to control access to non-VPC clusters. */
export const makeCreateClusterSecurityGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(createClusterSecurityGroupOperation()),
  );

/** Creates a manual snapshot of the specified cluster. The cluster must be in the available state. */
export const makeCreateClusterSnapshot = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(createClusterSnapshotOperation()),
  );

/** Creates a new Amazon Redshift subnet group. You must provide a list of one or more subnets in your existing Amazon Virtual Private Cloud (Amazon VPC) when creating Amazon Redshift subnet group. */
export const makeCreateClusterSubnetGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(createClusterSubnetGroupOperation()),
  );

/** Used to create a custom domain name for a cluster. Properties include the custom domain name, the cluster the custom domain is associated with, and the certificate Amazon Resource Name (ARN). */
export const makeCreateCustomDomainAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(
      createCustomDomainAssociationOperation(),
    ),
  );

/** Creates a Redshift-managed VPC endpoint. */
export const makeCreateEndpointAccess = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(createEndpointAccessOperation()),
  );

/** Creates an Amazon Redshift event notification subscription. This action requires an ARN (Amazon Resource Name) of an Amazon SNS topic created by either the Amazon Redshift console, the Amazon SNS console, or the Amazon SNS API. To obtain an ARN with Amazon SNS, you must create a topic in Amazon SNS and subscribe to the topic. The ARN is displayed in the SNS console. */
export const makeCreateEventSubscription = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(createEventSubscriptionOperation()),
  );

/** Creates an HSM client certificate that an Amazon Redshift cluster will use to connect to the client's HSM in order to store and retrieve the keys used to encrypt the cluster databases. */
export const makeCreateHsmClientCertificate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(createHsmClientCertificateOperation()),
  );

/** Creates an HSM configuration that contains the information required by an Amazon Redshift cluster to store and use database encryption keys in a Hardware Security Module (HSM). After creating the HSM configuration, you can specify it as a parameter when creating a cluster. The cluster will then store its encryption keys in the HSM. */
export const makeCreateHsmConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(createHsmConfigurationOperation()),
  );

/** Creates a zero-ETL integration or S3 event integration with Amazon Redshift. */
export const makeCreateIntegration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(createIntegrationOperation()),
  );

/** Creates an Amazon Redshift Query Editor (QEV2) IAM Identity Center application. */
export const makeCreateQev2IdcApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(createQev2IdcApplicationOperation()),
  );

/** Creates an Amazon Redshift application for use with IAM Identity Center. */
export const makeCreateRedshiftIdcApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(createRedshiftIdcApplicationOperation()),
  );

/** Creates a scheduled action. A scheduled action contains a schedule and an Amazon Redshift API action. For example, you can create a schedule of when to run the ResizeCluster API operation. */
export const makeCreateScheduledAction = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(createScheduledActionOperation()),
  );

/** Creates a snapshot copy grant that permits Amazon Redshift to use an encrypted symmetric key from Key Management Service (KMS) to encrypt copied snapshots in a destination region. */
export const makeCreateSnapshotCopyGrant = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(createSnapshotCopyGrantOperation()),
  );

/** Create a snapshot schedule that can be associated to a cluster and which overrides the default system backup schedule. */
export const makeCreateSnapshotSchedule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(createSnapshotScheduleOperation()),
  );

/** Adds tags to a cluster. Success means AWS accepted the request. */
export const makeCreateTags = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(createTagsOperation()),
  );

/** Creates a usage limit for a specified Amazon Redshift feature on a cluster. The usage limit is identified by the returned usage limit identifier. */
export const makeCreateUsageLimit = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(createUsageLimitOperation()),
  );

/** From a datashare producer account, removes authorization from the specified datashare. */
export const makeDeauthorizeDataShare = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(deauthorizeDataShareOperation()),
  );

/** Deletes an authentication profile. */
export const makeDeleteAuthenticationProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(deleteAuthenticationProfileOperation()),
  );

/** Deletes a previously provisioned cluster without its final snapshot being created. A successful response from the web service indicates that the request was received correctly. Use DescribeClusters to monitor the status of the deletion. The delete operation cannot be canceled or reverted once submitted. For more information about managing clusters, go to Amazon Redshift Clusters in the Amazon Redshift Cluster Management Guide. */
export const makeDeleteCluster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(deleteClusterOperation()),
  );

/** Deletes a specified Amazon Redshift parameter group. Success means AWS accepted the request. */
export const makeDeleteClusterParameterGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(deleteClusterParameterGroupOperation()),
  );

/** Deletes an Amazon Redshift security group. Success means AWS accepted the request. */
export const makeDeleteClusterSecurityGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(deleteClusterSecurityGroupOperation()),
  );

/** Deletes the specified manual snapshot. The snapshot must be in the available state, with no other users authorized to access the snapshot. */
export const makeDeleteClusterSnapshot = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(deleteClusterSnapshotOperation()),
  );

/** Deletes the specified cluster subnet group. Success means AWS accepted the request. */
export const makeDeleteClusterSubnetGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(deleteClusterSubnetGroupOperation()),
  );

/** Contains information about deleting a custom domain association for a cluster. Success means AWS accepted the request. */
export const makeDeleteCustomDomainAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(
      deleteCustomDomainAssociationOperation(),
    ),
  );

/** Deletes a Redshift-managed VPC endpoint. */
export const makeDeleteEndpointAccess = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(deleteEndpointAccessOperation()),
  );

/** Deletes an Amazon Redshift event notification subscription. Success means AWS accepted the request. */
export const makeDeleteEventSubscription = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(deleteEventSubscriptionOperation()),
  );

/** Deletes the specified HSM client certificate. Success means AWS accepted the request. */
export const makeDeleteHsmClientCertificate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(deleteHsmClientCertificateOperation()),
  );

/** Deletes the specified Amazon Redshift HSM configuration. Success means AWS accepted the request. */
export const makeDeleteHsmConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(deleteHsmConfigurationOperation()),
  );

/** Deletes a zero-ETL integration or S3 event integration with Amazon Redshift. */
export const makeDeleteIntegration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(deleteIntegrationOperation()),
  );

/** Deletes a partner integration from a cluster. Data can still flow to the cluster until the integration is deleted at the partner's website. */
export const makeDeletePartner = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(deletePartnerOperation()),
  );

/** Deletes an Amazon Redshift Query Editor (QEV2) IAM Identity Center application. Success means AWS accepted the request. */
export const makeDeleteQev2IdcApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(deleteQev2IdcApplicationOperation()),
  );

/** Deletes an Amazon Redshift IAM Identity Center application. Success means AWS accepted the request. */
export const makeDeleteRedshiftIdcApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(deleteRedshiftIdcApplicationOperation()),
  );

/** Deletes the resource policy for a specified resource. Success means AWS accepted the request. */
export const makeDeleteResourcePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(deleteResourcePolicyOperation()),
  );

/** Deletes a scheduled action. Success means AWS accepted the request. */
export const makeDeleteScheduledAction = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(deleteScheduledActionOperation()),
  );

/** Deletes the specified snapshot copy grant. Success means AWS accepted the request. */
export const makeDeleteSnapshotCopyGrant = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(deleteSnapshotCopyGrantOperation()),
  );

/** Deletes a snapshot schedule. Success means AWS accepted the request. */
export const makeDeleteSnapshotSchedule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(deleteSnapshotScheduleOperation()),
  );

/** Deletes tags from a resource. You must provide the ARN of the resource from which you want to delete the tag or tags. Success means AWS accepted the request. */
export const makeDeleteTags = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(deleteTagsOperation()),
  );

/** Deletes a usage limit from a cluster. Success means AWS accepted the request. */
export const makeDeleteUsageLimit = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(deleteUsageLimitOperation()),
  );

/** Deregisters a cluster or serverless namespace from the Amazon Web Services Glue Data Catalog. */
export const makeDeregisterNamespace = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(deregisterNamespaceOperation()),
  );

/** Returns a list of attributes attached to an account */
export const makeDescribeAccountAttributes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(describeAccountAttributesOperation()),
  );

/** Describes an authentication profile. */
export const makeDescribeAuthenticationProfiles = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(
      describeAuthenticationProfilesOperation(),
    ),
  );

/** Returns an array of ClusterDbRevision objects. This call returns one page. Use describeClusterDbRevisionsPages to read subsequent pages. */
export const makeDescribeClusterDbRevisions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(describeClusterDbRevisionsOperation()),
  );

/** Returns a list of Amazon Redshift parameter groups, including parameter groups you created and the default parameter group. For each parameter group, the response includes the parameter group name, description, and parameter group family name. You can optionally specify a name to retrieve the description of a specific parameter group. This call returns one page. Use describeClusterParameterGroupsPages to read subsequent pages. */
export const makeDescribeClusterParameterGroups = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(
      describeClusterParameterGroupsOperation(),
    ),
  );

/** Returns a detailed list of parameters contained within the specified Amazon Redshift parameter group. For each parameter the response includes information such as parameter name, description, data type, value, whether the parameter value is modifiable, and so on. This call returns one page. Use describeClusterParametersPages to read subsequent pages. */
export const makeDescribeClusterParameters = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(describeClusterParametersOperation()),
  );

/** Returns information about Amazon Redshift security groups. If the name of a security group is specified, the response will contain only information about only that security group. This call returns one page. Use describeClusterSecurityGroupsPages to read subsequent pages. */
export const makeDescribeClusterSecurityGroups = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(
      describeClusterSecurityGroupsOperation(),
    ),
  );

/** Returns one or more snapshot objects, which contain metadata about your cluster snapshots. By default, this operation returns information about all snapshots of all clusters that are owned by your Amazon Web Services account. No information is returned for snapshots owned by inactive Amazon Web Services accounts. This call returns one page. Use describeClusterSnapshotsPages to read subsequent pages. */
export const makeDescribeClusterSnapshots = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(describeClusterSnapshotsOperation()),
  );

/** Returns one or more cluster subnet group objects, which contain metadata about your cluster subnet groups. By default, this operation returns information about all cluster subnet groups that are defined in your Amazon Web Services account. This call returns one page. Use describeClusterSubnetGroupsPages to read subsequent pages. */
export const makeDescribeClusterSubnetGroups = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(describeClusterSubnetGroupsOperation()),
  );

/** Returns a list of all the available maintenance tracks. This call returns one page. Use describeClusterTracksPages to read subsequent pages. */
export const makeDescribeClusterTracks = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(describeClusterTracksOperation()),
  );

/** Returns descriptions of the available Amazon Redshift cluster versions. You can call this operation even before creating any clusters to learn more about the Amazon Redshift versions. For more information about managing clusters, go to Amazon Redshift Clusters in the Amazon Redshift Cluster Management Guide. This call returns one page. Use describeClusterVersionsPages to read subsequent pages. */
export const makeDescribeClusterVersions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(describeClusterVersionsOperation()),
  );

/** Returns properties of provisioned clusters including general cluster properties, cluster database properties, maintenance and backup properties, and security and access properties. This operation supports pagination. For more information about managing clusters, go to Amazon Redshift Clusters in the Amazon Redshift Cluster Management Guide. This call returns one page. Use describeClustersPages to read subsequent pages. */
export const makeDescribeClusters = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(describeClustersOperation()),
  );

/** Contains information about custom domain associations for a cluster. This call returns one page. Use describeCustomDomainAssociationsPages to read subsequent pages. */
export const makeDescribeCustomDomainAssociations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(
      describeCustomDomainAssociationsOperation(),
    ),
  );

/** Shows the status of any inbound or outbound datashares available in the specified account. This call returns one page. Use describeDataSharesPages to read subsequent pages. */
export const makeDescribeDataShares = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(describeDataSharesOperation()),
  );

/** Returns a list of datashares where the account identifier being called is a consumer account identifier. This call returns one page. Use describeDataSharesForConsumerPages to read subsequent pages. */
export const makeDescribeDataSharesForConsumer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(
      describeDataSharesForConsumerOperation(),
    ),
  );

/** Returns a list of datashares when the account identifier being called is a producer account identifier. This call returns one page. Use describeDataSharesForProducerPages to read subsequent pages. */
export const makeDescribeDataSharesForProducer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(
      describeDataSharesForProducerOperation(),
    ),
  );

/** Returns a list of parameter settings for the specified parameter group family. This call returns one page. Use describeDefaultClusterParametersPages to read subsequent pages. */
export const makeDescribeDefaultClusterParameters = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(
      describeDefaultClusterParametersOperation(),
    ),
  );

/** Describes a Redshift-managed VPC endpoint. This call returns one page. Use describeEndpointAccessPages to read subsequent pages. */
export const makeDescribeEndpointAccess = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(describeEndpointAccessOperation()),
  );

/** Describes an endpoint authorization. This call returns one page. Use describeEndpointAuthorizationPages to read subsequent pages. */
export const makeDescribeEndpointAuthorization = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(
      describeEndpointAuthorizationOperation(),
    ),
  );

/** Displays a list of event categories for all event source types, or for a specified source type. For a list of the event categories and source types, go to Amazon Redshift Event Notifications. */
export const makeDescribeEventCategories = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(describeEventCategoriesOperation()),
  );

/** Lists descriptions of all the Amazon Redshift event notification subscriptions for a customer account. If you specify a subscription name, lists the description for that subscription. This call returns one page. Use describeEventSubscriptionsPages to read subsequent pages. */
export const makeDescribeEventSubscriptions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(describeEventSubscriptionsOperation()),
  );

/** Returns events related to clusters, security groups, snapshots, and parameter groups for the past 14 days. Events specific to a particular cluster, security group, snapshot or parameter group can be obtained by providing the name as a parameter. By default, the past hour of events are returned. This call returns one page. Use describeEventsPages to read subsequent pages. */
export const makeDescribeEvents = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(describeEventsOperation()),
  );

/** Returns information about the specified HSM client certificate. If no certificate ID is specified, returns information about all the HSM certificates owned by your Amazon Web Services account. This call returns one page. Use describeHsmClientCertificatesPages to read subsequent pages. */
export const makeDescribeHsmClientCertificates = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(
      describeHsmClientCertificatesOperation(),
    ),
  );

/** Returns information about the specified Amazon Redshift HSM configuration. If no configuration ID is specified, returns information about all the HSM configurations owned by your Amazon Web Services account. This call returns one page. Use describeHsmConfigurationsPages to read subsequent pages. */
export const makeDescribeHsmConfigurations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(describeHsmConfigurationsOperation()),
  );

/** Returns a list of inbound integrations. This call returns one page. Use describeInboundIntegrationsPages to read subsequent pages. */
export const makeDescribeInboundIntegrations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(describeInboundIntegrationsOperation()),
  );

/** Describes one or more zero-ETL or S3 event integrations with Amazon Redshift. This call returns one page. Use describeIntegrationsPages to read subsequent pages. */
export const makeDescribeIntegrations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(describeIntegrationsOperation()),
  );

/** Describes whether information, such as queries and connection attempts, is being logged for the specified Amazon Redshift cluster. */
export const makeDescribeLoggingStatus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(describeLoggingStatusOperation()),
  );

/** Returns properties of possible node configurations such as node type, number of nodes, and disk usage for the specified action type. This call returns one page. Use describeNodeConfigurationOptionsPages to read subsequent pages. */
export const makeDescribeNodeConfigurationOptions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(
      describeNodeConfigurationOptionsOperation(),
    ),
  );

/** Returns a list of orderable cluster options. Before you create a new cluster you can use this operation to find what options are available, such as the EC2 Availability Zones (AZ) in the specific Amazon Web Services Region that you can specify, and the node types you can request. The node types differ by available storage, memory, CPU and price. With the cost involved you might want to obtain a list of cluster options in the specific region and specify values when creating a cluster. For more information about managing clusters, go to Amazon Redshift Clusters in the Amazon Redshift Cluster Management Guide. This call returns one page. Use describeOrderableClusterOptionsPages to read subsequent pages. */
export const makeDescribeOrderableClusterOptions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(
      describeOrderableClusterOptionsOperation(),
    ),
  );

/** Returns information about the partner integrations defined for a cluster. */
export const makeDescribePartners = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(describePartnersOperation()),
  );

/** Lists the Amazon Redshift Query Editor (QEV2) IAM Identity Center applications. To retrieve additional results, use the MaxRecords and Marker parameters. This call returns one page. Use describeQev2IdcApplicationsPages to read subsequent pages. */
export const makeDescribeQev2IdcApplications = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(describeQev2IdcApplicationsOperation()),
  );

/** Lists the Amazon Redshift IAM Identity Center applications. This call returns one page. Use describeRedshiftIdcApplicationsPages to read subsequent pages. */
export const makeDescribeRedshiftIdcApplications = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(
      describeRedshiftIdcApplicationsOperation(),
    ),
  );

/** Returns exchange status details and associated metadata for a reserved-node exchange. Statuses include such values as in progress and requested. This call returns one page. Use describeReservedNodeExchangeStatusPages to read subsequent pages. */
export const makeDescribeReservedNodeExchangeStatus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(
      describeReservedNodeExchangeStatusOperation(),
    ),
  );

/** Returns a list of the available reserved node offerings by Amazon Redshift with their descriptions including the node type, the fixed and recurring costs of reserving the node and duration the node will be reserved for you. These descriptions help you determine which reserve node offering you want to purchase. You then use the unique offering ID in you call to PurchaseReservedNodeOffering to reserve one or more nodes for your Amazon Redshift cluster. This call returns one page. Use describeReservedNodeOfferingsPages to read subsequent pages. */
export const makeDescribeReservedNodeOfferings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(
      describeReservedNodeOfferingsOperation(),
    ),
  );

/** Returns the descriptions of the reserved nodes. This call returns one page. Use describeReservedNodesPages to read subsequent pages. */
export const makeDescribeReservedNodes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(describeReservedNodesOperation()),
  );

/** Returns information about the last resize operation for the specified cluster. If no resize operation has ever been initiated for the specified cluster, a HTTP 404 error is returned. If a resize operation was initiated and completed, the status of the resize remains as SUCCEEDED until the next resize. */
export const makeDescribeResize = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(describeResizeOperation()),
  );

/** Describes properties of scheduled actions. This call returns one page. Use describeScheduledActionsPages to read subsequent pages. */
export const makeDescribeScheduledActions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(describeScheduledActionsOperation()),
  );

/** Returns a list of snapshot copy grants owned by the Amazon Web Services account in the destination region. This call returns one page. Use describeSnapshotCopyGrantsPages to read subsequent pages. */
export const makeDescribeSnapshotCopyGrants = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(describeSnapshotCopyGrantsOperation()),
  );

/** Returns a list of snapshot schedules. This call returns one page. Use describeSnapshotSchedulesPages to read subsequent pages. */
export const makeDescribeSnapshotSchedules = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(describeSnapshotSchedulesOperation()),
  );

/** Returns account level backups storage size and provisional storage. */
export const makeDescribeStorage = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(describeStorageOperation()),
  );

/** Lists the status of one or more table restore requests made using the RestoreTableFromClusterSnapshot API action. If you don't specify a value for the TableRestoreRequestId parameter, then DescribeTableRestoreStatus returns the status of all table restore requests ordered by the date and time of the request in ascending order. Otherwise DescribeTableRestoreStatus returns the status of the table specified by TableRestoreRequestId. This call returns one page. Use describeTableRestoreStatusPages to read subsequent pages. */
export const makeDescribeTableRestoreStatus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(describeTableRestoreStatusOperation()),
  );

/** Returns a list of tags. You can return tags from a specific resource by specifying an ARN, or you can return all tags for a given type of resource, such as clusters, snapshots, and so on. This call returns one page. Use describeTagsPages to read subsequent pages. */
export const makeDescribeTags = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(describeTagsOperation()),
  );

/** Shows usage limits on a cluster. Results are filtered based on the combination of input usage limit identifier, cluster identifier, and feature type parameters: This call returns one page. Use describeUsageLimitsPages to read subsequent pages. */
export const makeDescribeUsageLimits = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(describeUsageLimitsOperation()),
  );

/** Stops logging information, such as queries and connection attempts, for the specified Amazon Redshift cluster. */
export const makeDisableLogging = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(disableLoggingOperation()),
  );

/** Disables the automatic copying of snapshots from one region to another region for a specified cluster. */
export const makeDisableSnapshotCopy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(disableSnapshotCopyOperation()),
  );

/** From a datashare consumer account, remove association for the specified datashare. */
export const makeDisassociateDataShareConsumer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(
      disassociateDataShareConsumerOperation(),
    ),
  );

/** Starts logging information, such as queries and connection attempts, for the specified Amazon Redshift cluster. */
export const makeEnableLogging = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(enableLoggingOperation()),
  );

/** Enables the automatic copy of snapshots from one region to another region for a specified cluster. */
export const makeEnableSnapshotCopy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(enableSnapshotCopyOperation()),
  );

/** Fails over the primary compute unit of the specified Multi-AZ cluster to another Availability Zone. */
export const makeFailoverPrimaryCompute = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(failoverPrimaryComputeOperation()),
  );

/** Returns a database user name and temporary password with temporary authorization to log on to an Amazon Redshift database. The action returns the database user name prefixed with IAM: if AutoCreate is False or IAMA: if AutoCreate is True. You can optionally specify one or more database user groups that the user will join at log on. By default, the temporary credentials expire in 900 seconds. You can optionally specify a duration between 900 seconds (15 minutes) and 3600 seconds (60 minutes). For more information, see Using IAM Authentication to Generate Database User Credentials in the Amazon Redshift Cluster Management Guide. */
export const makeGetClusterCredentials = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(getClusterCredentialsOperation()),
  );

/** Returns a database user name and temporary password with temporary authorization to log in to an Amazon Redshift database. The database user is mapped 1:1 to the source Identity and Access Management (IAM) identity. For more information about IAM identities, see IAM Identities (users, user groups, and roles) in the Amazon Web Services Identity and Access Management User Guide. */
export const makeGetClusterCredentialsWithIAM = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(getClusterCredentialsWithIAMOperation()),
  );

/** Generates an encrypted authentication token that propagates the caller's Amazon Web Services IAM Identity Center identity to Amazon Redshift clusters. This API extracts the Amazon Web Services IAM Identity Center identity from enhanced credentials and creates a secure token that Amazon Redshift drivers can use for authentication. */
export const makeGetIdentityCenterAuthToken = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(getIdentityCenterAuthTokenOperation()),
  );

/** Gets the configuration options for the reserved-node exchange. These options include information about the source reserved node and target reserved node offering. Details include the node type, the price, the node count, and the offering type. This call returns one page. Use getReservedNodeExchangeConfigurationOptionsPages to read subsequent pages. */
export const makeGetReservedNodeExchangeConfigurationOptions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(
      getReservedNodeExchangeConfigurationOptionsOperation(),
    ),
  );

/** Returns an array of DC2 ReservedNodeOfferings that matches the payment type, term, and usage price of the given DC1 reserved node. This call returns one page. Use getReservedNodeExchangeOfferingsPages to read subsequent pages. */
export const makeGetReservedNodeExchangeOfferings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(
      getReservedNodeExchangeOfferingsOperation(),
    ),
  );

/** Get the resource policy for a specified resource. */
export const makeGetResourcePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(getResourcePolicyOperation()),
  );

/** List the Amazon Redshift Advisor recommendations for one or multiple Amazon Redshift clusters in an Amazon Web Services account. This call returns one page. Use listRecommendationsPages to read subsequent pages. */
export const makeListRecommendations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(listRecommendationsOperation()),
  );

/** This operation is retired. Calling this operation does not change AQUA configuration. Amazon Redshift automatically determines whether to use AQUA (Advanced Query Accelerator). */
export const makeModifyAquaConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(modifyAquaConfigurationOperation()),
  );

/** Modifies an authentication profile. */
export const makeModifyAuthenticationProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(modifyAuthenticationProfileOperation()),
  );

/** Modifies the settings for a cluster. */
export const makeModifyCluster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(modifyClusterOperation()),
  );

/** Modifies the database revision of a cluster. The database revision is a unique revision of the database running in a cluster. */
export const makeModifyClusterDbRevision = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(modifyClusterDbRevisionOperation()),
  );

/** Modifies the list of Identity and Access Management (IAM) roles that can be used by the cluster to access other Amazon Web Services services. */
export const makeModifyClusterIamRoles = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(modifyClusterIamRolesOperation()),
  );

/** Modifies the maintenance settings of a cluster. */
export const makeModifyClusterMaintenance = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(modifyClusterMaintenanceOperation()),
  );

/** Modifies the parameters of a parameter group. For the parameters parameter, it can't contain ASCII characters. */
export const makeModifyClusterParameterGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(modifyClusterParameterGroupOperation()),
  );

/** Modifies the settings for a snapshot. */
export const makeModifyClusterSnapshot = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(modifyClusterSnapshotOperation()),
  );

/** Modifies a snapshot schedule for a cluster. Success means AWS accepted the request. */
export const makeModifyClusterSnapshotSchedule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(
      modifyClusterSnapshotScheduleOperation(),
    ),
  );

/** Modifies a cluster subnet group to include the specified list of VPC subnets. The operation replaces the existing list of subnets with the new list of subnets. */
export const makeModifyClusterSubnetGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(modifyClusterSubnetGroupOperation()),
  );

/** Contains information for changing a custom domain association. */
export const makeModifyCustomDomainAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(
      modifyCustomDomainAssociationOperation(),
    ),
  );

/** Modifies a Redshift-managed VPC endpoint. */
export const makeModifyEndpointAccess = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(modifyEndpointAccessOperation()),
  );

/** Modifies an existing Amazon Redshift event notification subscription. */
export const makeModifyEventSubscription = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(modifyEventSubscriptionOperation()),
  );

/** Modifies a zero-ETL integration or S3 event integration with Amazon Redshift. */
export const makeModifyIntegration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(modifyIntegrationOperation()),
  );

/** Modifies the lakehouse configuration for a cluster. This operation allows you to manage Amazon Redshift federated permissions and Amazon Web Services IAM Identity Center trusted identity propagation. */
export const makeModifyLakehouseConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(modifyLakehouseConfigurationOperation()),
  );

/** Modifies an Amazon Redshift Query Editor (QEV2) IAM Identity Center application. */
export const makeModifyQev2IdcApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(modifyQev2IdcApplicationOperation()),
  );

/** Changes an existing Amazon Redshift IAM Identity Center application. */
export const makeModifyRedshiftIdcApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(modifyRedshiftIdcApplicationOperation()),
  );

/** Modifies a scheduled action. */
export const makeModifyScheduledAction = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(modifyScheduledActionOperation()),
  );

/** Modifies the number of days to retain snapshots in the destination Amazon Web Services Region after they are copied from the source Amazon Web Services Region. By default, this operation only changes the retention period of copied automated snapshots. The retention periods for both new and existing copied automated snapshots are updated with the new retention period. You can set the manual option to change only the retention periods of copied manual snapshots. If you set this option, only newly copied manual snapshots have the new retention period. */
export const makeModifySnapshotCopyRetentionPeriod = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(
      modifySnapshotCopyRetentionPeriodOperation(),
    ),
  );

/** Modifies a snapshot schedule. Any schedule associated with a cluster is modified asynchronously. */
export const makeModifySnapshotSchedule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(modifySnapshotScheduleOperation()),
  );

/** Modifies a usage limit in a cluster. You can't modify the feature type or period of a usage limit. */
export const makeModifyUsageLimit = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(modifyUsageLimitOperation()),
  );

/** Pauses a cluster. */
export const makePauseCluster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(pauseClusterOperation()),
  );

/** Allows you to purchase reserved nodes. Amazon Redshift offers a predefined set of reserved node offerings. You can purchase one or more of the offerings. You can call the DescribeReservedNodeOfferings API to obtain the available reserved node offerings. You can call this API by providing a specific reserved node offering and the number of nodes you want to reserve. */
export const makePurchaseReservedNodeOffering = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(purchaseReservedNodeOfferingOperation()),
  );

/** Updates the resource policy for a specified resource. */
export const makePutResourcePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(putResourcePolicyOperation()),
  );

/** Reboots a cluster. This action is taken as soon as possible. It results in a momentary outage to the cluster, during which the cluster status is set to rebooting. A cluster event is created when the reboot is completed. Any pending cluster modifications (see ModifyCluster) are applied at this reboot. For more information about managing clusters, go to Amazon Redshift Clusters in the Amazon Redshift Cluster Management Guide. */
export const makeRebootCluster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(rebootClusterOperation()),
  );

/** Registers a cluster or serverless namespace to the Amazon Web Services Glue Data Catalog. */
export const makeRegisterNamespace = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(registerNamespaceOperation()),
  );

/** From a datashare consumer account, rejects the specified datashare. */
export const makeRejectDataShare = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(rejectDataShareOperation()),
  );

/** Sets one or more parameters of the specified parameter group to their default values and sets the source values of the parameters to "engine-default". To reset the entire parameter group specify the ResetAllParameters parameter. For parameter changes to take effect you must reboot any associated clusters. */
export const makeResetClusterParameterGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(resetClusterParameterGroupOperation()),
  );

/** Changes the size of the cluster. You can change the cluster's type, or change the number or type of nodes. The default behavior is to use the elastic resize method. With an elastic resize, your cluster is available for read and write operations more quickly than with the classic resize method. */
export const makeResizeCluster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(resizeClusterOperation()),
  );

/** Creates a new cluster from a snapshot. By default, Amazon Redshift creates the resulting cluster with the same configuration as the original cluster from which the snapshot was created, except that the new cluster is created with the default cluster security and parameter groups. After Amazon Redshift creates the cluster, you can use the ModifyCluster API to associate a different security group and different parameter group with the restored cluster. If you are using a DS node type, you can also choose to change to another DS node type of the same size during restore. */
export const makeRestoreFromClusterSnapshot = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(restoreFromClusterSnapshotOperation()),
  );

/** Creates a new table from a table in an Amazon Redshift cluster snapshot. You must create the new table within the Amazon Redshift cluster that the snapshot was taken from. */
export const makeRestoreTableFromClusterSnapshot = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(
      restoreTableFromClusterSnapshotOperation(),
    ),
  );

/** Resumes a paused cluster. */
export const makeResumeCluster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(resumeClusterOperation()),
  );

/** Revokes an ingress rule in an Amazon Redshift security group for a previously authorized IP range or Amazon EC2 security group. To add an ingress rule, see AuthorizeClusterSecurityGroupIngress. For information about managing security groups, go to Amazon Redshift Cluster Security Groups in the Amazon Redshift Cluster Management Guide. */
export const makeRevokeClusterSecurityGroupIngress = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(
      revokeClusterSecurityGroupIngressOperation(),
    ),
  );

/** Revokes access to a cluster. */
export const makeRevokeEndpointAccess = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(revokeEndpointAccessOperation()),
  );

/** Removes the ability of the specified Amazon Web Services account to restore the specified snapshot. If the account is currently restoring the snapshot, the restore will run to completion. */
export const makeRevokeSnapshotAccess = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(revokeSnapshotAccessOperation()),
  );

/** Rotates the encryption keys for a cluster. */
export const makeRotateEncryptionKey = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(rotateEncryptionKeyOperation()),
  );

/** Updates the status of a partner integration. */
export const makeUpdatePartnerStatus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftService)(updatePartnerStatusOperation()),
  );

/** The makeRedshiftClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeRedshiftClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(redshiftService);
    const bindOperationPages = aws.bindOperationPages(redshiftService);
    const describeClusterDbRevisionsOperationDefinition =
      describeClusterDbRevisionsOperation();
    const describeClusterParameterGroupsOperationDefinition =
      describeClusterParameterGroupsOperation();
    const describeClusterParametersOperationDefinition =
      describeClusterParametersOperation();
    const describeClusterSecurityGroupsOperationDefinition =
      describeClusterSecurityGroupsOperation();
    const describeClusterSnapshotsOperationDefinition =
      describeClusterSnapshotsOperation();
    const describeClusterSubnetGroupsOperationDefinition =
      describeClusterSubnetGroupsOperation();
    const describeClusterTracksOperationDefinition =
      describeClusterTracksOperation();
    const describeClusterVersionsOperationDefinition =
      describeClusterVersionsOperation();
    const describeClustersOperationDefinition = describeClustersOperation();
    const describeCustomDomainAssociationsOperationDefinition =
      describeCustomDomainAssociationsOperation();
    const describeDataSharesOperationDefinition = describeDataSharesOperation();
    const describeDataSharesForConsumerOperationDefinition =
      describeDataSharesForConsumerOperation();
    const describeDataSharesForProducerOperationDefinition =
      describeDataSharesForProducerOperation();
    const describeDefaultClusterParametersOperationDefinition =
      describeDefaultClusterParametersOperation();
    const describeEndpointAccessOperationDefinition =
      describeEndpointAccessOperation();
    const describeEndpointAuthorizationOperationDefinition =
      describeEndpointAuthorizationOperation();
    const describeEventSubscriptionsOperationDefinition =
      describeEventSubscriptionsOperation();
    const describeEventsOperationDefinition = describeEventsOperation();
    const describeHsmClientCertificatesOperationDefinition =
      describeHsmClientCertificatesOperation();
    const describeHsmConfigurationsOperationDefinition =
      describeHsmConfigurationsOperation();
    const describeInboundIntegrationsOperationDefinition =
      describeInboundIntegrationsOperation();
    const describeIntegrationsOperationDefinition =
      describeIntegrationsOperation();
    const describeNodeConfigurationOptionsOperationDefinition =
      describeNodeConfigurationOptionsOperation();
    const describeOrderableClusterOptionsOperationDefinition =
      describeOrderableClusterOptionsOperation();
    const describeQev2IdcApplicationsOperationDefinition =
      describeQev2IdcApplicationsOperation();
    const describeRedshiftIdcApplicationsOperationDefinition =
      describeRedshiftIdcApplicationsOperation();
    const describeReservedNodeExchangeStatusOperationDefinition =
      describeReservedNodeExchangeStatusOperation();
    const describeReservedNodeOfferingsOperationDefinition =
      describeReservedNodeOfferingsOperation();
    const describeReservedNodesOperationDefinition =
      describeReservedNodesOperation();
    const describeScheduledActionsOperationDefinition =
      describeScheduledActionsOperation();
    const describeSnapshotCopyGrantsOperationDefinition =
      describeSnapshotCopyGrantsOperation();
    const describeSnapshotSchedulesOperationDefinition =
      describeSnapshotSchedulesOperation();
    const describeTableRestoreStatusOperationDefinition =
      describeTableRestoreStatusOperation();
    const describeTagsOperationDefinition = describeTagsOperation();
    const describeUsageLimitsOperationDefinition =
      describeUsageLimitsOperation();
    const getReservedNodeExchangeConfigurationOptionsOperationDefinition =
      getReservedNodeExchangeConfigurationOptionsOperation();
    const getReservedNodeExchangeOfferingsOperationDefinition =
      getReservedNodeExchangeOfferingsOperation();
    const listRecommendationsOperationDefinition =
      listRecommendationsOperation();
    return {
      /** Exchanges a DC1 Reserved Node for a DC2 Reserved Node with no changes to the configuration (term, payment type, or number of nodes) and no additional costs. */
      acceptReservedNodeExchange: bindOperation(
        acceptReservedNodeExchangeOperation(),
      ),
      /** Adds a partner integration to a cluster. This operation authorizes a partner to push status updates for the specified database. To complete the integration, you also set up the integration on the partner website. */
      addPartner: bindOperation(addPartnerOperation()),
      /** From a datashare consumer account, associates a datashare with the account (AssociateEntireAccount) or the specified namespace (ConsumerArn). If you make this association, the consumer can consume the datashare. */
      associateDataShareConsumer: bindOperation(
        associateDataShareConsumerOperation(),
      ),
      /** Adds an inbound (ingress) rule to an Amazon Redshift security group. Depending on whether the application accessing your cluster is running on the Internet or an Amazon EC2 instance, you can authorize inbound access to either a Classless Interdomain Routing (CIDR)/Internet Protocol (IP) range or to an Amazon EC2 security group. You can add as many as 20 ingress rules to an Amazon Redshift security group. */
      authorizeClusterSecurityGroupIngress: bindOperation(
        authorizeClusterSecurityGroupIngressOperation(),
      ),
      /** From a data producer account, authorizes the sharing of a datashare with one or more consumer accounts or managing entities. To authorize a datashare for a data consumer, the producer account must have the correct access permissions. */
      authorizeDataShare: bindOperation(authorizeDataShareOperation()),
      /** Grants access to a cluster. */
      authorizeEndpointAccess: bindOperation(
        authorizeEndpointAccessOperation(),
      ),
      /** Authorizes the specified Amazon Web Services account to restore the specified snapshot. */
      authorizeSnapshotAccess: bindOperation(
        authorizeSnapshotAccessOperation(),
      ),
      /** Deletes a set of cluster snapshots. */
      batchDeleteClusterSnapshots: bindOperation(
        batchDeleteClusterSnapshotsOperation(),
      ),
      /** Modifies the settings for a set of cluster snapshots. */
      batchModifyClusterSnapshots: bindOperation(
        batchModifyClusterSnapshotsOperation(),
      ),
      /** Cancels a resize operation for a cluster. */
      cancelResize: bindOperation(cancelResizeOperation()),
      /** Copies the specified automated cluster snapshot to a new manual cluster snapshot. The source must be an automated snapshot and it must be in the available state. */
      copyClusterSnapshot: bindOperation(copyClusterSnapshotOperation()),
      /** Creates an authentication profile with the specified parameters. */
      createAuthenticationProfile: bindOperation(
        createAuthenticationProfileOperation(),
      ),
      /** Creates a new cluster with the specified parameters. */
      createCluster: bindOperation(createClusterOperation()),
      /** Creates an Amazon Redshift parameter group. */
      createClusterParameterGroup: bindOperation(
        createClusterParameterGroupOperation(),
      ),
      /** Creates a new Amazon Redshift security group. You use security groups to control access to non-VPC clusters. */
      createClusterSecurityGroup: bindOperation(
        createClusterSecurityGroupOperation(),
      ),
      /** Creates a manual snapshot of the specified cluster. The cluster must be in the available state. */
      createClusterSnapshot: bindOperation(createClusterSnapshotOperation()),
      /** Creates a new Amazon Redshift subnet group. You must provide a list of one or more subnets in your existing Amazon Virtual Private Cloud (Amazon VPC) when creating Amazon Redshift subnet group. */
      createClusterSubnetGroup: bindOperation(
        createClusterSubnetGroupOperation(),
      ),
      /** Used to create a custom domain name for a cluster. Properties include the custom domain name, the cluster the custom domain is associated with, and the certificate Amazon Resource Name (ARN). */
      createCustomDomainAssociation: bindOperation(
        createCustomDomainAssociationOperation(),
      ),
      /** Creates a Redshift-managed VPC endpoint. */
      createEndpointAccess: bindOperation(createEndpointAccessOperation()),
      /** Creates an Amazon Redshift event notification subscription. This action requires an ARN (Amazon Resource Name) of an Amazon SNS topic created by either the Amazon Redshift console, the Amazon SNS console, or the Amazon SNS API. To obtain an ARN with Amazon SNS, you must create a topic in Amazon SNS and subscribe to the topic. The ARN is displayed in the SNS console. */
      createEventSubscription: bindOperation(
        createEventSubscriptionOperation(),
      ),
      /** Creates an HSM client certificate that an Amazon Redshift cluster will use to connect to the client's HSM in order to store and retrieve the keys used to encrypt the cluster databases. */
      createHsmClientCertificate: bindOperation(
        createHsmClientCertificateOperation(),
      ),
      /** Creates an HSM configuration that contains the information required by an Amazon Redshift cluster to store and use database encryption keys in a Hardware Security Module (HSM). After creating the HSM configuration, you can specify it as a parameter when creating a cluster. The cluster will then store its encryption keys in the HSM. */
      createHsmConfiguration: bindOperation(createHsmConfigurationOperation()),
      /** Creates a zero-ETL integration or S3 event integration with Amazon Redshift. */
      createIntegration: bindOperation(createIntegrationOperation()),
      /** Creates an Amazon Redshift Query Editor (QEV2) IAM Identity Center application. */
      createQev2IdcApplication: bindOperation(
        createQev2IdcApplicationOperation(),
      ),
      /** Creates an Amazon Redshift application for use with IAM Identity Center. */
      createRedshiftIdcApplication: bindOperation(
        createRedshiftIdcApplicationOperation(),
      ),
      /** Creates a scheduled action. A scheduled action contains a schedule and an Amazon Redshift API action. For example, you can create a schedule of when to run the ResizeCluster API operation. */
      createScheduledAction: bindOperation(createScheduledActionOperation()),
      /** Creates a snapshot copy grant that permits Amazon Redshift to use an encrypted symmetric key from Key Management Service (KMS) to encrypt copied snapshots in a destination region. */
      createSnapshotCopyGrant: bindOperation(
        createSnapshotCopyGrantOperation(),
      ),
      /** Create a snapshot schedule that can be associated to a cluster and which overrides the default system backup schedule. */
      createSnapshotSchedule: bindOperation(createSnapshotScheduleOperation()),
      /** Adds tags to a cluster. Success means AWS accepted the request. */
      createTags: bindOperation(createTagsOperation()),
      /** Creates a usage limit for a specified Amazon Redshift feature on a cluster. The usage limit is identified by the returned usage limit identifier. */
      createUsageLimit: bindOperation(createUsageLimitOperation()),
      /** From a datashare producer account, removes authorization from the specified datashare. */
      deauthorizeDataShare: bindOperation(deauthorizeDataShareOperation()),
      /** Deletes an authentication profile. */
      deleteAuthenticationProfile: bindOperation(
        deleteAuthenticationProfileOperation(),
      ),
      /** Deletes a previously provisioned cluster without its final snapshot being created. A successful response from the web service indicates that the request was received correctly. Use DescribeClusters to monitor the status of the deletion. The delete operation cannot be canceled or reverted once submitted. For more information about managing clusters, go to Amazon Redshift Clusters in the Amazon Redshift Cluster Management Guide. */
      deleteCluster: bindOperation(deleteClusterOperation()),
      /** Deletes a specified Amazon Redshift parameter group. Success means AWS accepted the request. */
      deleteClusterParameterGroup: bindOperation(
        deleteClusterParameterGroupOperation(),
      ),
      /** Deletes an Amazon Redshift security group. Success means AWS accepted the request. */
      deleteClusterSecurityGroup: bindOperation(
        deleteClusterSecurityGroupOperation(),
      ),
      /** Deletes the specified manual snapshot. The snapshot must be in the available state, with no other users authorized to access the snapshot. */
      deleteClusterSnapshot: bindOperation(deleteClusterSnapshotOperation()),
      /** Deletes the specified cluster subnet group. Success means AWS accepted the request. */
      deleteClusterSubnetGroup: bindOperation(
        deleteClusterSubnetGroupOperation(),
      ),
      /** Contains information about deleting a custom domain association for a cluster. Success means AWS accepted the request. */
      deleteCustomDomainAssociation: bindOperation(
        deleteCustomDomainAssociationOperation(),
      ),
      /** Deletes a Redshift-managed VPC endpoint. */
      deleteEndpointAccess: bindOperation(deleteEndpointAccessOperation()),
      /** Deletes an Amazon Redshift event notification subscription. Success means AWS accepted the request. */
      deleteEventSubscription: bindOperation(
        deleteEventSubscriptionOperation(),
      ),
      /** Deletes the specified HSM client certificate. Success means AWS accepted the request. */
      deleteHsmClientCertificate: bindOperation(
        deleteHsmClientCertificateOperation(),
      ),
      /** Deletes the specified Amazon Redshift HSM configuration. Success means AWS accepted the request. */
      deleteHsmConfiguration: bindOperation(deleteHsmConfigurationOperation()),
      /** Deletes a zero-ETL integration or S3 event integration with Amazon Redshift. */
      deleteIntegration: bindOperation(deleteIntegrationOperation()),
      /** Deletes a partner integration from a cluster. Data can still flow to the cluster until the integration is deleted at the partner's website. */
      deletePartner: bindOperation(deletePartnerOperation()),
      /** Deletes an Amazon Redshift Query Editor (QEV2) IAM Identity Center application. Success means AWS accepted the request. */
      deleteQev2IdcApplication: bindOperation(
        deleteQev2IdcApplicationOperation(),
      ),
      /** Deletes an Amazon Redshift IAM Identity Center application. Success means AWS accepted the request. */
      deleteRedshiftIdcApplication: bindOperation(
        deleteRedshiftIdcApplicationOperation(),
      ),
      /** Deletes the resource policy for a specified resource. Success means AWS accepted the request. */
      deleteResourcePolicy: bindOperation(deleteResourcePolicyOperation()),
      /** Deletes a scheduled action. Success means AWS accepted the request. */
      deleteScheduledAction: bindOperation(deleteScheduledActionOperation()),
      /** Deletes the specified snapshot copy grant. Success means AWS accepted the request. */
      deleteSnapshotCopyGrant: bindOperation(
        deleteSnapshotCopyGrantOperation(),
      ),
      /** Deletes a snapshot schedule. Success means AWS accepted the request. */
      deleteSnapshotSchedule: bindOperation(deleteSnapshotScheduleOperation()),
      /** Deletes tags from a resource. You must provide the ARN of the resource from which you want to delete the tag or tags. Success means AWS accepted the request. */
      deleteTags: bindOperation(deleteTagsOperation()),
      /** Deletes a usage limit from a cluster. Success means AWS accepted the request. */
      deleteUsageLimit: bindOperation(deleteUsageLimitOperation()),
      /** Deregisters a cluster or serverless namespace from the Amazon Web Services Glue Data Catalog. */
      deregisterNamespace: bindOperation(deregisterNamespaceOperation()),
      /** Returns a list of attributes attached to an account */
      describeAccountAttributes: bindOperation(
        describeAccountAttributesOperation(),
      ),
      /** Describes an authentication profile. */
      describeAuthenticationProfiles: bindOperation(
        describeAuthenticationProfilesOperation(),
      ),
      /** Returns an array of ClusterDbRevision objects. This call returns one page. Use describeClusterDbRevisionsPages to read subsequent pages. */
      describeClusterDbRevisions: bindOperation(
        describeClusterDbRevisionsOperationDefinition,
      ),
      /** Returns a list of Amazon Redshift parameter groups, including parameter groups you created and the default parameter group. For each parameter group, the response includes the parameter group name, description, and parameter group family name. You can optionally specify a name to retrieve the description of a specific parameter group. This call returns one page. Use describeClusterParameterGroupsPages to read subsequent pages. */
      describeClusterParameterGroups: bindOperation(
        describeClusterParameterGroupsOperationDefinition,
      ),
      /** Returns a detailed list of parameters contained within the specified Amazon Redshift parameter group. For each parameter the response includes information such as parameter name, description, data type, value, whether the parameter value is modifiable, and so on. This call returns one page. Use describeClusterParametersPages to read subsequent pages. */
      describeClusterParameters: bindOperation(
        describeClusterParametersOperationDefinition,
      ),
      /** Returns information about Amazon Redshift security groups. If the name of a security group is specified, the response will contain only information about only that security group. This call returns one page. Use describeClusterSecurityGroupsPages to read subsequent pages. */
      describeClusterSecurityGroups: bindOperation(
        describeClusterSecurityGroupsOperationDefinition,
      ),
      /** Returns one or more snapshot objects, which contain metadata about your cluster snapshots. By default, this operation returns information about all snapshots of all clusters that are owned by your Amazon Web Services account. No information is returned for snapshots owned by inactive Amazon Web Services accounts. This call returns one page. Use describeClusterSnapshotsPages to read subsequent pages. */
      describeClusterSnapshots: bindOperation(
        describeClusterSnapshotsOperationDefinition,
      ),
      /** Returns one or more cluster subnet group objects, which contain metadata about your cluster subnet groups. By default, this operation returns information about all cluster subnet groups that are defined in your Amazon Web Services account. This call returns one page. Use describeClusterSubnetGroupsPages to read subsequent pages. */
      describeClusterSubnetGroups: bindOperation(
        describeClusterSubnetGroupsOperationDefinition,
      ),
      /** Returns a list of all the available maintenance tracks. This call returns one page. Use describeClusterTracksPages to read subsequent pages. */
      describeClusterTracks: bindOperation(
        describeClusterTracksOperationDefinition,
      ),
      /** Returns descriptions of the available Amazon Redshift cluster versions. You can call this operation even before creating any clusters to learn more about the Amazon Redshift versions. For more information about managing clusters, go to Amazon Redshift Clusters in the Amazon Redshift Cluster Management Guide. This call returns one page. Use describeClusterVersionsPages to read subsequent pages. */
      describeClusterVersions: bindOperation(
        describeClusterVersionsOperationDefinition,
      ),
      /** Returns properties of provisioned clusters including general cluster properties, cluster database properties, maintenance and backup properties, and security and access properties. This operation supports pagination. For more information about managing clusters, go to Amazon Redshift Clusters in the Amazon Redshift Cluster Management Guide. This call returns one page. Use describeClustersPages to read subsequent pages. */
      describeClusters: bindOperation(describeClustersOperationDefinition),
      /** Contains information about custom domain associations for a cluster. This call returns one page. Use describeCustomDomainAssociationsPages to read subsequent pages. */
      describeCustomDomainAssociations: bindOperation(
        describeCustomDomainAssociationsOperationDefinition,
      ),
      /** Shows the status of any inbound or outbound datashares available in the specified account. This call returns one page. Use describeDataSharesPages to read subsequent pages. */
      describeDataShares: bindOperation(describeDataSharesOperationDefinition),
      /** Returns a list of datashares where the account identifier being called is a consumer account identifier. This call returns one page. Use describeDataSharesForConsumerPages to read subsequent pages. */
      describeDataSharesForConsumer: bindOperation(
        describeDataSharesForConsumerOperationDefinition,
      ),
      /** Returns a list of datashares when the account identifier being called is a producer account identifier. This call returns one page. Use describeDataSharesForProducerPages to read subsequent pages. */
      describeDataSharesForProducer: bindOperation(
        describeDataSharesForProducerOperationDefinition,
      ),
      /** Returns a list of parameter settings for the specified parameter group family. This call returns one page. Use describeDefaultClusterParametersPages to read subsequent pages. */
      describeDefaultClusterParameters: bindOperation(
        describeDefaultClusterParametersOperationDefinition,
      ),
      /** Describes a Redshift-managed VPC endpoint. This call returns one page. Use describeEndpointAccessPages to read subsequent pages. */
      describeEndpointAccess: bindOperation(
        describeEndpointAccessOperationDefinition,
      ),
      /** Describes an endpoint authorization. This call returns one page. Use describeEndpointAuthorizationPages to read subsequent pages. */
      describeEndpointAuthorization: bindOperation(
        describeEndpointAuthorizationOperationDefinition,
      ),
      /** Displays a list of event categories for all event source types, or for a specified source type. For a list of the event categories and source types, go to Amazon Redshift Event Notifications. */
      describeEventCategories: bindOperation(
        describeEventCategoriesOperation(),
      ),
      /** Lists descriptions of all the Amazon Redshift event notification subscriptions for a customer account. If you specify a subscription name, lists the description for that subscription. This call returns one page. Use describeEventSubscriptionsPages to read subsequent pages. */
      describeEventSubscriptions: bindOperation(
        describeEventSubscriptionsOperationDefinition,
      ),
      /** Returns events related to clusters, security groups, snapshots, and parameter groups for the past 14 days. Events specific to a particular cluster, security group, snapshot or parameter group can be obtained by providing the name as a parameter. By default, the past hour of events are returned. This call returns one page. Use describeEventsPages to read subsequent pages. */
      describeEvents: bindOperation(describeEventsOperationDefinition),
      /** Returns information about the specified HSM client certificate. If no certificate ID is specified, returns information about all the HSM certificates owned by your Amazon Web Services account. This call returns one page. Use describeHsmClientCertificatesPages to read subsequent pages. */
      describeHsmClientCertificates: bindOperation(
        describeHsmClientCertificatesOperationDefinition,
      ),
      /** Returns information about the specified Amazon Redshift HSM configuration. If no configuration ID is specified, returns information about all the HSM configurations owned by your Amazon Web Services account. This call returns one page. Use describeHsmConfigurationsPages to read subsequent pages. */
      describeHsmConfigurations: bindOperation(
        describeHsmConfigurationsOperationDefinition,
      ),
      /** Returns a list of inbound integrations. This call returns one page. Use describeInboundIntegrationsPages to read subsequent pages. */
      describeInboundIntegrations: bindOperation(
        describeInboundIntegrationsOperationDefinition,
      ),
      /** Describes one or more zero-ETL or S3 event integrations with Amazon Redshift. This call returns one page. Use describeIntegrationsPages to read subsequent pages. */
      describeIntegrations: bindOperation(
        describeIntegrationsOperationDefinition,
      ),
      /** Describes whether information, such as queries and connection attempts, is being logged for the specified Amazon Redshift cluster. */
      describeLoggingStatus: bindOperation(describeLoggingStatusOperation()),
      /** Returns properties of possible node configurations such as node type, number of nodes, and disk usage for the specified action type. This call returns one page. Use describeNodeConfigurationOptionsPages to read subsequent pages. */
      describeNodeConfigurationOptions: bindOperation(
        describeNodeConfigurationOptionsOperationDefinition,
      ),
      /** Returns a list of orderable cluster options. Before you create a new cluster you can use this operation to find what options are available, such as the EC2 Availability Zones (AZ) in the specific Amazon Web Services Region that you can specify, and the node types you can request. The node types differ by available storage, memory, CPU and price. With the cost involved you might want to obtain a list of cluster options in the specific region and specify values when creating a cluster. For more information about managing clusters, go to Amazon Redshift Clusters in the Amazon Redshift Cluster Management Guide. This call returns one page. Use describeOrderableClusterOptionsPages to read subsequent pages. */
      describeOrderableClusterOptions: bindOperation(
        describeOrderableClusterOptionsOperationDefinition,
      ),
      /** Returns information about the partner integrations defined for a cluster. */
      describePartners: bindOperation(describePartnersOperation()),
      /** Lists the Amazon Redshift Query Editor (QEV2) IAM Identity Center applications. To retrieve additional results, use the MaxRecords and Marker parameters. This call returns one page. Use describeQev2IdcApplicationsPages to read subsequent pages. */
      describeQev2IdcApplications: bindOperation(
        describeQev2IdcApplicationsOperationDefinition,
      ),
      /** Lists the Amazon Redshift IAM Identity Center applications. This call returns one page. Use describeRedshiftIdcApplicationsPages to read subsequent pages. */
      describeRedshiftIdcApplications: bindOperation(
        describeRedshiftIdcApplicationsOperationDefinition,
      ),
      /** Returns exchange status details and associated metadata for a reserved-node exchange. Statuses include such values as in progress and requested. This call returns one page. Use describeReservedNodeExchangeStatusPages to read subsequent pages. */
      describeReservedNodeExchangeStatus: bindOperation(
        describeReservedNodeExchangeStatusOperationDefinition,
      ),
      /** Returns a list of the available reserved node offerings by Amazon Redshift with their descriptions including the node type, the fixed and recurring costs of reserving the node and duration the node will be reserved for you. These descriptions help you determine which reserve node offering you want to purchase. You then use the unique offering ID in you call to PurchaseReservedNodeOffering to reserve one or more nodes for your Amazon Redshift cluster. This call returns one page. Use describeReservedNodeOfferingsPages to read subsequent pages. */
      describeReservedNodeOfferings: bindOperation(
        describeReservedNodeOfferingsOperationDefinition,
      ),
      /** Returns the descriptions of the reserved nodes. This call returns one page. Use describeReservedNodesPages to read subsequent pages. */
      describeReservedNodes: bindOperation(
        describeReservedNodesOperationDefinition,
      ),
      /** Returns information about the last resize operation for the specified cluster. If no resize operation has ever been initiated for the specified cluster, a HTTP 404 error is returned. If a resize operation was initiated and completed, the status of the resize remains as SUCCEEDED until the next resize. */
      describeResize: bindOperation(describeResizeOperation()),
      /** Describes properties of scheduled actions. This call returns one page. Use describeScheduledActionsPages to read subsequent pages. */
      describeScheduledActions: bindOperation(
        describeScheduledActionsOperationDefinition,
      ),
      /** Returns a list of snapshot copy grants owned by the Amazon Web Services account in the destination region. This call returns one page. Use describeSnapshotCopyGrantsPages to read subsequent pages. */
      describeSnapshotCopyGrants: bindOperation(
        describeSnapshotCopyGrantsOperationDefinition,
      ),
      /** Returns a list of snapshot schedules. This call returns one page. Use describeSnapshotSchedulesPages to read subsequent pages. */
      describeSnapshotSchedules: bindOperation(
        describeSnapshotSchedulesOperationDefinition,
      ),
      /** Returns account level backups storage size and provisional storage. */
      describeStorage: bindOperation(describeStorageOperation()),
      /** Lists the status of one or more table restore requests made using the RestoreTableFromClusterSnapshot API action. If you don't specify a value for the TableRestoreRequestId parameter, then DescribeTableRestoreStatus returns the status of all table restore requests ordered by the date and time of the request in ascending order. Otherwise DescribeTableRestoreStatus returns the status of the table specified by TableRestoreRequestId. This call returns one page. Use describeTableRestoreStatusPages to read subsequent pages. */
      describeTableRestoreStatus: bindOperation(
        describeTableRestoreStatusOperationDefinition,
      ),
      /** Returns a list of tags. You can return tags from a specific resource by specifying an ARN, or you can return all tags for a given type of resource, such as clusters, snapshots, and so on. This call returns one page. Use describeTagsPages to read subsequent pages. */
      describeTags: bindOperation(describeTagsOperationDefinition),
      /** Shows usage limits on a cluster. Results are filtered based on the combination of input usage limit identifier, cluster identifier, and feature type parameters: This call returns one page. Use describeUsageLimitsPages to read subsequent pages. */
      describeUsageLimits: bindOperation(
        describeUsageLimitsOperationDefinition,
      ),
      /** Stops logging information, such as queries and connection attempts, for the specified Amazon Redshift cluster. */
      disableLogging: bindOperation(disableLoggingOperation()),
      /** Disables the automatic copying of snapshots from one region to another region for a specified cluster. */
      disableSnapshotCopy: bindOperation(disableSnapshotCopyOperation()),
      /** From a datashare consumer account, remove association for the specified datashare. */
      disassociateDataShareConsumer: bindOperation(
        disassociateDataShareConsumerOperation(),
      ),
      /** Starts logging information, such as queries and connection attempts, for the specified Amazon Redshift cluster. */
      enableLogging: bindOperation(enableLoggingOperation()),
      /** Enables the automatic copy of snapshots from one region to another region for a specified cluster. */
      enableSnapshotCopy: bindOperation(enableSnapshotCopyOperation()),
      /** Fails over the primary compute unit of the specified Multi-AZ cluster to another Availability Zone. */
      failoverPrimaryCompute: bindOperation(failoverPrimaryComputeOperation()),
      /** Returns a database user name and temporary password with temporary authorization to log on to an Amazon Redshift database. The action returns the database user name prefixed with IAM: if AutoCreate is False or IAMA: if AutoCreate is True. You can optionally specify one or more database user groups that the user will join at log on. By default, the temporary credentials expire in 900 seconds. You can optionally specify a duration between 900 seconds (15 minutes) and 3600 seconds (60 minutes). For more information, see Using IAM Authentication to Generate Database User Credentials in the Amazon Redshift Cluster Management Guide. */
      getClusterCredentials: bindOperation(getClusterCredentialsOperation()),
      /** Returns a database user name and temporary password with temporary authorization to log in to an Amazon Redshift database. The database user is mapped 1:1 to the source Identity and Access Management (IAM) identity. For more information about IAM identities, see IAM Identities (users, user groups, and roles) in the Amazon Web Services Identity and Access Management User Guide. */
      getClusterCredentialsWithIAM: bindOperation(
        getClusterCredentialsWithIAMOperation(),
      ),
      /** Generates an encrypted authentication token that propagates the caller's Amazon Web Services IAM Identity Center identity to Amazon Redshift clusters. This API extracts the Amazon Web Services IAM Identity Center identity from enhanced credentials and creates a secure token that Amazon Redshift drivers can use for authentication. */
      getIdentityCenterAuthToken: bindOperation(
        getIdentityCenterAuthTokenOperation(),
      ),
      /** Gets the configuration options for the reserved-node exchange. These options include information about the source reserved node and target reserved node offering. Details include the node type, the price, the node count, and the offering type. This call returns one page. Use getReservedNodeExchangeConfigurationOptionsPages to read subsequent pages. */
      getReservedNodeExchangeConfigurationOptions: bindOperation(
        getReservedNodeExchangeConfigurationOptionsOperationDefinition,
      ),
      /** Returns an array of DC2 ReservedNodeOfferings that matches the payment type, term, and usage price of the given DC1 reserved node. This call returns one page. Use getReservedNodeExchangeOfferingsPages to read subsequent pages. */
      getReservedNodeExchangeOfferings: bindOperation(
        getReservedNodeExchangeOfferingsOperationDefinition,
      ),
      /** Get the resource policy for a specified resource. */
      getResourcePolicy: bindOperation(getResourcePolicyOperation()),
      /** List the Amazon Redshift Advisor recommendations for one or multiple Amazon Redshift clusters in an Amazon Web Services account. This call returns one page. Use listRecommendationsPages to read subsequent pages. */
      listRecommendations: bindOperation(
        listRecommendationsOperationDefinition,
      ),
      /** This operation is retired. Calling this operation does not change AQUA configuration. Amazon Redshift automatically determines whether to use AQUA (Advanced Query Accelerator). */
      modifyAquaConfiguration: bindOperation(
        modifyAquaConfigurationOperation(),
      ),
      /** Modifies an authentication profile. */
      modifyAuthenticationProfile: bindOperation(
        modifyAuthenticationProfileOperation(),
      ),
      /** Modifies the settings for a cluster. */
      modifyCluster: bindOperation(modifyClusterOperation()),
      /** Modifies the database revision of a cluster. The database revision is a unique revision of the database running in a cluster. */
      modifyClusterDbRevision: bindOperation(
        modifyClusterDbRevisionOperation(),
      ),
      /** Modifies the list of Identity and Access Management (IAM) roles that can be used by the cluster to access other Amazon Web Services services. */
      modifyClusterIamRoles: bindOperation(modifyClusterIamRolesOperation()),
      /** Modifies the maintenance settings of a cluster. */
      modifyClusterMaintenance: bindOperation(
        modifyClusterMaintenanceOperation(),
      ),
      /** Modifies the parameters of a parameter group. For the parameters parameter, it can't contain ASCII characters. */
      modifyClusterParameterGroup: bindOperation(
        modifyClusterParameterGroupOperation(),
      ),
      /** Modifies the settings for a snapshot. */
      modifyClusterSnapshot: bindOperation(modifyClusterSnapshotOperation()),
      /** Modifies a snapshot schedule for a cluster. Success means AWS accepted the request. */
      modifyClusterSnapshotSchedule: bindOperation(
        modifyClusterSnapshotScheduleOperation(),
      ),
      /** Modifies a cluster subnet group to include the specified list of VPC subnets. The operation replaces the existing list of subnets with the new list of subnets. */
      modifyClusterSubnetGroup: bindOperation(
        modifyClusterSubnetGroupOperation(),
      ),
      /** Contains information for changing a custom domain association. */
      modifyCustomDomainAssociation: bindOperation(
        modifyCustomDomainAssociationOperation(),
      ),
      /** Modifies a Redshift-managed VPC endpoint. */
      modifyEndpointAccess: bindOperation(modifyEndpointAccessOperation()),
      /** Modifies an existing Amazon Redshift event notification subscription. */
      modifyEventSubscription: bindOperation(
        modifyEventSubscriptionOperation(),
      ),
      /** Modifies a zero-ETL integration or S3 event integration with Amazon Redshift. */
      modifyIntegration: bindOperation(modifyIntegrationOperation()),
      /** Modifies the lakehouse configuration for a cluster. This operation allows you to manage Amazon Redshift federated permissions and Amazon Web Services IAM Identity Center trusted identity propagation. */
      modifyLakehouseConfiguration: bindOperation(
        modifyLakehouseConfigurationOperation(),
      ),
      /** Modifies an Amazon Redshift Query Editor (QEV2) IAM Identity Center application. */
      modifyQev2IdcApplication: bindOperation(
        modifyQev2IdcApplicationOperation(),
      ),
      /** Changes an existing Amazon Redshift IAM Identity Center application. */
      modifyRedshiftIdcApplication: bindOperation(
        modifyRedshiftIdcApplicationOperation(),
      ),
      /** Modifies a scheduled action. */
      modifyScheduledAction: bindOperation(modifyScheduledActionOperation()),
      /** Modifies the number of days to retain snapshots in the destination Amazon Web Services Region after they are copied from the source Amazon Web Services Region. By default, this operation only changes the retention period of copied automated snapshots. The retention periods for both new and existing copied automated snapshots are updated with the new retention period. You can set the manual option to change only the retention periods of copied manual snapshots. If you set this option, only newly copied manual snapshots have the new retention period. */
      modifySnapshotCopyRetentionPeriod: bindOperation(
        modifySnapshotCopyRetentionPeriodOperation(),
      ),
      /** Modifies a snapshot schedule. Any schedule associated with a cluster is modified asynchronously. */
      modifySnapshotSchedule: bindOperation(modifySnapshotScheduleOperation()),
      /** Modifies a usage limit in a cluster. You can't modify the feature type or period of a usage limit. */
      modifyUsageLimit: bindOperation(modifyUsageLimitOperation()),
      /** Pauses a cluster. */
      pauseCluster: bindOperation(pauseClusterOperation()),
      /** Allows you to purchase reserved nodes. Amazon Redshift offers a predefined set of reserved node offerings. You can purchase one or more of the offerings. You can call the DescribeReservedNodeOfferings API to obtain the available reserved node offerings. You can call this API by providing a specific reserved node offering and the number of nodes you want to reserve. */
      purchaseReservedNodeOffering: bindOperation(
        purchaseReservedNodeOfferingOperation(),
      ),
      /** Updates the resource policy for a specified resource. */
      putResourcePolicy: bindOperation(putResourcePolicyOperation()),
      /** Reboots a cluster. This action is taken as soon as possible. It results in a momentary outage to the cluster, during which the cluster status is set to rebooting. A cluster event is created when the reboot is completed. Any pending cluster modifications (see ModifyCluster) are applied at this reboot. For more information about managing clusters, go to Amazon Redshift Clusters in the Amazon Redshift Cluster Management Guide. */
      rebootCluster: bindOperation(rebootClusterOperation()),
      /** Registers a cluster or serverless namespace to the Amazon Web Services Glue Data Catalog. */
      registerNamespace: bindOperation(registerNamespaceOperation()),
      /** From a datashare consumer account, rejects the specified datashare. */
      rejectDataShare: bindOperation(rejectDataShareOperation()),
      /** Sets one or more parameters of the specified parameter group to their default values and sets the source values of the parameters to "engine-default". To reset the entire parameter group specify the ResetAllParameters parameter. For parameter changes to take effect you must reboot any associated clusters. */
      resetClusterParameterGroup: bindOperation(
        resetClusterParameterGroupOperation(),
      ),
      /** Changes the size of the cluster. You can change the cluster's type, or change the number or type of nodes. The default behavior is to use the elastic resize method. With an elastic resize, your cluster is available for read and write operations more quickly than with the classic resize method. */
      resizeCluster: bindOperation(resizeClusterOperation()),
      /** Creates a new cluster from a snapshot. By default, Amazon Redshift creates the resulting cluster with the same configuration as the original cluster from which the snapshot was created, except that the new cluster is created with the default cluster security and parameter groups. After Amazon Redshift creates the cluster, you can use the ModifyCluster API to associate a different security group and different parameter group with the restored cluster. If you are using a DS node type, you can also choose to change to another DS node type of the same size during restore. */
      restoreFromClusterSnapshot: bindOperation(
        restoreFromClusterSnapshotOperation(),
      ),
      /** Creates a new table from a table in an Amazon Redshift cluster snapshot. You must create the new table within the Amazon Redshift cluster that the snapshot was taken from. */
      restoreTableFromClusterSnapshot: bindOperation(
        restoreTableFromClusterSnapshotOperation(),
      ),
      /** Resumes a paused cluster. */
      resumeCluster: bindOperation(resumeClusterOperation()),
      /** Revokes an ingress rule in an Amazon Redshift security group for a previously authorized IP range or Amazon EC2 security group. To add an ingress rule, see AuthorizeClusterSecurityGroupIngress. For information about managing security groups, go to Amazon Redshift Cluster Security Groups in the Amazon Redshift Cluster Management Guide. */
      revokeClusterSecurityGroupIngress: bindOperation(
        revokeClusterSecurityGroupIngressOperation(),
      ),
      /** Revokes access to a cluster. */
      revokeEndpointAccess: bindOperation(revokeEndpointAccessOperation()),
      /** Removes the ability of the specified Amazon Web Services account to restore the specified snapshot. If the account is currently restoring the snapshot, the restore will run to completion. */
      revokeSnapshotAccess: bindOperation(revokeSnapshotAccessOperation()),
      /** Rotates the encryption keys for a cluster. */
      rotateEncryptionKey: bindOperation(rotateEncryptionKeyOperation()),
      /** Updates the status of a partner integration. */
      updatePartnerStatus: bindOperation(updatePartnerStatusOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeClusterDbRevisionsPages: bindOperationPages(
        describeClusterDbRevisionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeClusterParameterGroupsPages: bindOperationPages(
        describeClusterParameterGroupsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeClusterParametersPages: bindOperationPages(
        describeClusterParametersOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeClusterSecurityGroupsPages: bindOperationPages(
        describeClusterSecurityGroupsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeClusterSnapshotsPages: bindOperationPages(
        describeClusterSnapshotsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeClusterSubnetGroupsPages: bindOperationPages(
        describeClusterSubnetGroupsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeClusterTracksPages: bindOperationPages(
        describeClusterTracksOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeClusterVersionsPages: bindOperationPages(
        describeClusterVersionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeClustersPages: bindOperationPages(
        describeClustersOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeCustomDomainAssociationsPages: bindOperationPages(
        describeCustomDomainAssociationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeDataSharesPages: bindOperationPages(
        describeDataSharesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeDataSharesForConsumerPages: bindOperationPages(
        describeDataSharesForConsumerOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeDataSharesForProducerPages: bindOperationPages(
        describeDataSharesForProducerOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeDefaultClusterParametersPages: bindOperationPages(
        describeDefaultClusterParametersOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeEndpointAccessPages: bindOperationPages(
        describeEndpointAccessOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeEndpointAuthorizationPages: bindOperationPages(
        describeEndpointAuthorizationOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeEventSubscriptionsPages: bindOperationPages(
        describeEventSubscriptionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeEventsPages: bindOperationPages(
        describeEventsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeHsmClientCertificatesPages: bindOperationPages(
        describeHsmClientCertificatesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeHsmConfigurationsPages: bindOperationPages(
        describeHsmConfigurationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeInboundIntegrationsPages: bindOperationPages(
        describeInboundIntegrationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeIntegrationsPages: bindOperationPages(
        describeIntegrationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeNodeConfigurationOptionsPages: bindOperationPages(
        describeNodeConfigurationOptionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeOrderableClusterOptionsPages: bindOperationPages(
        describeOrderableClusterOptionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeQev2IdcApplicationsPages: bindOperationPages(
        describeQev2IdcApplicationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeRedshiftIdcApplicationsPages: bindOperationPages(
        describeRedshiftIdcApplicationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeReservedNodeExchangeStatusPages: bindOperationPages(
        describeReservedNodeExchangeStatusOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeReservedNodeOfferingsPages: bindOperationPages(
        describeReservedNodeOfferingsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeReservedNodesPages: bindOperationPages(
        describeReservedNodesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeScheduledActionsPages: bindOperationPages(
        describeScheduledActionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeSnapshotCopyGrantsPages: bindOperationPages(
        describeSnapshotCopyGrantsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeSnapshotSchedulesPages: bindOperationPages(
        describeSnapshotSchedulesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeTableRestoreStatusPages: bindOperationPages(
        describeTableRestoreStatusOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeTagsPages: bindOperationPages(describeTagsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeUsageLimitsPages: bindOperationPages(
        describeUsageLimitsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getReservedNodeExchangeConfigurationOptionsPages: bindOperationPages(
        getReservedNodeExchangeConfigurationOptionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getReservedNodeExchangeOfferingsPages: bindOperationPages(
        getReservedNodeExchangeOfferingsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRecommendationsPages: bindOperationPages(
        listRecommendationsOperationDefinition,
      ),
    };
  },
);
