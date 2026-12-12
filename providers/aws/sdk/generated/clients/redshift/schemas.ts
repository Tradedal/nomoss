// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import {
  awsXmlList,
  awsXmlMap,
  awsXmlStruct,
} from "@nomoss/aws-sdk/rest-xml-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Literal as Schema_Literal,
  Never as Schema_Never,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\-]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[\\p{L}_][\\p{L}\\p{N}@$#_]+$", "u"),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\-_]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-z0-9_-]*[a-z]+[a-z0-9_-]*$", "u"),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[\\w+=/,.@-]+:acm:[\\w+=/,.@-]*:[0-9]+:[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:(s3|dynamodb):.*:.*:[a-zA-Z0-9._\\-\\/]+$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:redshift(-serverless)?:[a-z0-9\\-]+:[0-9]{12}:(namespace\\/|namespace:)[a-z0-9\\-]+$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*$", "u"),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^.*$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:redshift:[a-z0-9\\-]*:[0-9]*:integration:[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z][a-z0-9]*(-[a-z0-9]+)*$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_+.#@$-]+$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:.+:[a-z0-9\\-]*:[0-9]*:integration:[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*$", "u"),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\x20-\\x7E]+$", "u")),
);

export const DependentServiceUnavailableFault =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        message: Schema_optionalKey(Schema_String),
      }),
    ),
  );

export type DependentServiceUnavailableFault =
  typeof DependentServiceUnavailableFault.Type;

export const InvalidReservedNodeStateFault = DependentServiceUnavailableFault;

export type InvalidReservedNodeStateFault =
  typeof InvalidReservedNodeStateFault.Type;

export const ReservedNodeAlreadyExistsFault = DependentServiceUnavailableFault;

export type ReservedNodeAlreadyExistsFault =
  typeof ReservedNodeAlreadyExistsFault.Type;

export const ReservedNodeAlreadyMigratedFault =
  DependentServiceUnavailableFault;

export type ReservedNodeAlreadyMigratedFault =
  typeof ReservedNodeAlreadyMigratedFault.Type;

export const ReservedNodeNotFoundFault = DependentServiceUnavailableFault;

export type ReservedNodeNotFoundFault = typeof ReservedNodeNotFoundFault.Type;

export const ReservedNodeOfferingNotFoundFault =
  DependentServiceUnavailableFault;

export type ReservedNodeOfferingNotFoundFault =
  typeof ReservedNodeOfferingNotFoundFault.Type;

export const UnsupportedOperationFault = DependentServiceUnavailableFault;

export type UnsupportedOperationFault = typeof UnsupportedOperationFault.Type;

export const ClusterNotFoundFault = DependentServiceUnavailableFault;

export type ClusterNotFoundFault = typeof ClusterNotFoundFault.Type;

export const PartnerNotFoundFault = DependentServiceUnavailableFault;

export type PartnerNotFoundFault = typeof PartnerNotFoundFault.Type;

export const UnauthorizedPartnerIntegrationFault =
  DependentServiceUnavailableFault;

export type UnauthorizedPartnerIntegrationFault =
  typeof UnauthorizedPartnerIntegrationFault.Type;

export const InvalidDataShareFault = DependentServiceUnavailableFault;

export type InvalidDataShareFault = typeof InvalidDataShareFault.Type;

export const InvalidNamespaceFault = DependentServiceUnavailableFault;

export type InvalidNamespaceFault = typeof InvalidNamespaceFault.Type;

export const AuthorizationAlreadyExistsFault = DependentServiceUnavailableFault;

export type AuthorizationAlreadyExistsFault =
  typeof AuthorizationAlreadyExistsFault.Type;

export const AuthorizationQuotaExceededFault = DependentServiceUnavailableFault;

export type AuthorizationQuotaExceededFault =
  typeof AuthorizationQuotaExceededFault.Type;

export const ClusterSecurityGroupNotFoundFault =
  DependentServiceUnavailableFault;

export type ClusterSecurityGroupNotFoundFault =
  typeof ClusterSecurityGroupNotFoundFault.Type;

export const InvalidClusterSecurityGroupStateFault =
  DependentServiceUnavailableFault;

export type InvalidClusterSecurityGroupStateFault =
  typeof InvalidClusterSecurityGroupStateFault.Type;

export const EndpointAuthorizationAlreadyExistsFault =
  DependentServiceUnavailableFault;

export type EndpointAuthorizationAlreadyExistsFault =
  typeof EndpointAuthorizationAlreadyExistsFault.Type;

export const EndpointAuthorizationsPerClusterLimitExceededFault =
  DependentServiceUnavailableFault;

export type EndpointAuthorizationsPerClusterLimitExceededFault =
  typeof EndpointAuthorizationsPerClusterLimitExceededFault.Type;

export const InvalidAuthorizationStateFault = DependentServiceUnavailableFault;

export type InvalidAuthorizationStateFault =
  typeof InvalidAuthorizationStateFault.Type;

export const InvalidClusterStateFault = DependentServiceUnavailableFault;

export type InvalidClusterStateFault = typeof InvalidClusterStateFault.Type;

export const ClusterSnapshotNotFoundFault = DependentServiceUnavailableFault;

export type ClusterSnapshotNotFoundFault =
  typeof ClusterSnapshotNotFoundFault.Type;

export const DependentServiceRequestThrottlingFault =
  DependentServiceUnavailableFault;

export type DependentServiceRequestThrottlingFault =
  typeof DependentServiceRequestThrottlingFault.Type;

export const InvalidClusterSnapshotStateFault =
  DependentServiceUnavailableFault;

export type InvalidClusterSnapshotStateFault =
  typeof InvalidClusterSnapshotStateFault.Type;

export const LimitExceededFault = DependentServiceUnavailableFault;

export type LimitExceededFault = typeof LimitExceededFault.Type;

export const BatchDeleteRequestSizeExceededFault =
  DependentServiceUnavailableFault;

export type BatchDeleteRequestSizeExceededFault =
  typeof BatchDeleteRequestSizeExceededFault.Type;

export const BatchModifyClusterSnapshotsLimitExceededFault =
  DependentServiceUnavailableFault;

export type BatchModifyClusterSnapshotsLimitExceededFault =
  typeof BatchModifyClusterSnapshotsLimitExceededFault.Type;

export const InvalidRetentionPeriodFault = DependentServiceUnavailableFault;

export type InvalidRetentionPeriodFault =
  typeof InvalidRetentionPeriodFault.Type;

export const ResizeNotFoundFault = DependentServiceUnavailableFault;

export type ResizeNotFoundFault = typeof ResizeNotFoundFault.Type;

export const ClusterSnapshotAlreadyExistsFault =
  DependentServiceUnavailableFault;

export type ClusterSnapshotAlreadyExistsFault =
  typeof ClusterSnapshotAlreadyExistsFault.Type;

export const ClusterSnapshotQuotaExceededFault =
  DependentServiceUnavailableFault;

export type ClusterSnapshotQuotaExceededFault =
  typeof ClusterSnapshotQuotaExceededFault.Type;

export const AuthenticationProfileAlreadyExistsFault =
  DependentServiceUnavailableFault;

export type AuthenticationProfileAlreadyExistsFault =
  typeof AuthenticationProfileAlreadyExistsFault.Type;

export const AuthenticationProfileQuotaExceededFault =
  DependentServiceUnavailableFault;

export type AuthenticationProfileQuotaExceededFault =
  typeof AuthenticationProfileQuotaExceededFault.Type;

export const InvalidAuthenticationProfileRequestFault =
  DependentServiceUnavailableFault;

export type InvalidAuthenticationProfileRequestFault =
  typeof InvalidAuthenticationProfileRequestFault.Type;

export const ClusterAlreadyExistsFault = DependentServiceUnavailableFault;

export type ClusterAlreadyExistsFault = typeof ClusterAlreadyExistsFault.Type;

export const ClusterParameterGroupNotFoundFault =
  DependentServiceUnavailableFault;

export type ClusterParameterGroupNotFoundFault =
  typeof ClusterParameterGroupNotFoundFault.Type;

export const ClusterQuotaExceededFault = DependentServiceUnavailableFault;

export type ClusterQuotaExceededFault = typeof ClusterQuotaExceededFault.Type;

export const ClusterSubnetGroupNotFoundFault = DependentServiceUnavailableFault;

export type ClusterSubnetGroupNotFoundFault =
  typeof ClusterSubnetGroupNotFoundFault.Type;

export const DependentServiceAccessDeniedFault =
  DependentServiceUnavailableFault;

export type DependentServiceAccessDeniedFault =
  typeof DependentServiceAccessDeniedFault.Type;

export const HsmClientCertificateNotFoundFault =
  DependentServiceUnavailableFault;

export type HsmClientCertificateNotFoundFault =
  typeof HsmClientCertificateNotFoundFault.Type;

export const HsmConfigurationNotFoundFault = DependentServiceUnavailableFault;

export type HsmConfigurationNotFoundFault =
  typeof HsmConfigurationNotFoundFault.Type;

export const InsufficientClusterCapacityFault =
  DependentServiceUnavailableFault;

export type InsufficientClusterCapacityFault =
  typeof InsufficientClusterCapacityFault.Type;

export const InvalidClusterSubnetGroupStateFault =
  DependentServiceUnavailableFault;

export type InvalidClusterSubnetGroupStateFault =
  typeof InvalidClusterSubnetGroupStateFault.Type;

export const InvalidClusterTrackFault = DependentServiceUnavailableFault;

export type InvalidClusterTrackFault = typeof InvalidClusterTrackFault.Type;

export const InvalidElasticIpFault = DependentServiceUnavailableFault;

export type InvalidElasticIpFault = typeof InvalidElasticIpFault.Type;

export const InvalidSubnet = DependentServiceUnavailableFault;

export type InvalidSubnet = typeof InvalidSubnet.Type;

export const InvalidTagFault = DependentServiceUnavailableFault;

export type InvalidTagFault = typeof InvalidTagFault.Type;

export const InvalidVPCNetworkStateFault = DependentServiceUnavailableFault;

export type InvalidVPCNetworkStateFault =
  typeof InvalidVPCNetworkStateFault.Type;

export const Ipv6CidrBlockNotFoundFault = DependentServiceUnavailableFault;

export type Ipv6CidrBlockNotFoundFault = typeof Ipv6CidrBlockNotFoundFault.Type;

export const NumberOfNodesPerClusterLimitExceededFault =
  DependentServiceUnavailableFault;

export type NumberOfNodesPerClusterLimitExceededFault =
  typeof NumberOfNodesPerClusterLimitExceededFault.Type;

export const NumberOfNodesQuotaExceededFault = DependentServiceUnavailableFault;

export type NumberOfNodesQuotaExceededFault =
  typeof NumberOfNodesQuotaExceededFault.Type;

export const RedshiftIdcApplicationNotExistsFault =
  DependentServiceUnavailableFault;

export type RedshiftIdcApplicationNotExistsFault =
  typeof RedshiftIdcApplicationNotExistsFault.Type;

export const SnapshotScheduleNotFoundFault = DependentServiceUnavailableFault;

export type SnapshotScheduleNotFoundFault =
  typeof SnapshotScheduleNotFoundFault.Type;

export const TagLimitExceededFault = DependentServiceUnavailableFault;

export type TagLimitExceededFault = typeof TagLimitExceededFault.Type;

export const UnauthorizedOperation = DependentServiceUnavailableFault;

export type UnauthorizedOperation = typeof UnauthorizedOperation.Type;

export const ClusterParameterGroupAlreadyExistsFault =
  DependentServiceUnavailableFault;

export type ClusterParameterGroupAlreadyExistsFault =
  typeof ClusterParameterGroupAlreadyExistsFault.Type;

export const ClusterParameterGroupQuotaExceededFault =
  DependentServiceUnavailableFault;

export type ClusterParameterGroupQuotaExceededFault =
  typeof ClusterParameterGroupQuotaExceededFault.Type;

export const ClusterSecurityGroupAlreadyExistsFault =
  DependentServiceUnavailableFault;

export type ClusterSecurityGroupAlreadyExistsFault =
  typeof ClusterSecurityGroupAlreadyExistsFault.Type;

export const ClusterSecurityGroupQuotaExceededFault =
  DependentServiceUnavailableFault;

export type ClusterSecurityGroupQuotaExceededFault =
  typeof ClusterSecurityGroupQuotaExceededFault.Type;

export const ClusterSubnetGroupAlreadyExistsFault =
  DependentServiceUnavailableFault;

export type ClusterSubnetGroupAlreadyExistsFault =
  typeof ClusterSubnetGroupAlreadyExistsFault.Type;

export const ClusterSubnetGroupQuotaExceededFault =
  DependentServiceUnavailableFault;

export type ClusterSubnetGroupQuotaExceededFault =
  typeof ClusterSubnetGroupQuotaExceededFault.Type;

export const ClusterSubnetQuotaExceededFault = DependentServiceUnavailableFault;

export type ClusterSubnetQuotaExceededFault =
  typeof ClusterSubnetQuotaExceededFault.Type;

export const CustomCnameAssociationFault = DependentServiceUnavailableFault;

export type CustomCnameAssociationFault =
  typeof CustomCnameAssociationFault.Type;

export const AccessToClusterDeniedFault = DependentServiceUnavailableFault;

export type AccessToClusterDeniedFault = typeof AccessToClusterDeniedFault.Type;

export const EndpointAlreadyExistsFault = DependentServiceUnavailableFault;

export type EndpointAlreadyExistsFault = typeof EndpointAlreadyExistsFault.Type;

export const EndpointsPerAuthorizationLimitExceededFault =
  DependentServiceUnavailableFault;

export type EndpointsPerAuthorizationLimitExceededFault =
  typeof EndpointsPerAuthorizationLimitExceededFault.Type;

export const EndpointsPerClusterLimitExceededFault =
  DependentServiceUnavailableFault;

export type EndpointsPerClusterLimitExceededFault =
  typeof EndpointsPerClusterLimitExceededFault.Type;

export const EventSubscriptionQuotaExceededFault =
  DependentServiceUnavailableFault;

export type EventSubscriptionQuotaExceededFault =
  typeof EventSubscriptionQuotaExceededFault.Type;

export const SNSInvalidTopicFault = DependentServiceUnavailableFault;

export type SNSInvalidTopicFault = typeof SNSInvalidTopicFault.Type;

export const SNSNoAuthorizationFault = DependentServiceUnavailableFault;

export type SNSNoAuthorizationFault = typeof SNSNoAuthorizationFault.Type;

export const SNSTopicArnNotFoundFault = DependentServiceUnavailableFault;

export type SNSTopicArnNotFoundFault = typeof SNSTopicArnNotFoundFault.Type;

export const SourceNotFoundFault = DependentServiceUnavailableFault;

export type SourceNotFoundFault = typeof SourceNotFoundFault.Type;

export const SubscriptionAlreadyExistFault = DependentServiceUnavailableFault;

export type SubscriptionAlreadyExistFault =
  typeof SubscriptionAlreadyExistFault.Type;

export const SubscriptionCategoryNotFoundFault =
  DependentServiceUnavailableFault;

export type SubscriptionCategoryNotFoundFault =
  typeof SubscriptionCategoryNotFoundFault.Type;

export const SubscriptionEventIdNotFoundFault =
  DependentServiceUnavailableFault;

export type SubscriptionEventIdNotFoundFault =
  typeof SubscriptionEventIdNotFoundFault.Type;

export const SubscriptionSeverityNotFoundFault =
  DependentServiceUnavailableFault;

export type SubscriptionSeverityNotFoundFault =
  typeof SubscriptionSeverityNotFoundFault.Type;

export const HsmClientCertificateAlreadyExistsFault =
  DependentServiceUnavailableFault;

export type HsmClientCertificateAlreadyExistsFault =
  typeof HsmClientCertificateAlreadyExistsFault.Type;

export const HsmClientCertificateQuotaExceededFault =
  DependentServiceUnavailableFault;

export type HsmClientCertificateQuotaExceededFault =
  typeof HsmClientCertificateQuotaExceededFault.Type;

export const HsmConfigurationAlreadyExistsFault =
  DependentServiceUnavailableFault;

export type HsmConfigurationAlreadyExistsFault =
  typeof HsmConfigurationAlreadyExistsFault.Type;

export const HsmConfigurationQuotaExceededFault =
  DependentServiceUnavailableFault;

export type HsmConfigurationQuotaExceededFault =
  typeof HsmConfigurationQuotaExceededFault.Type;

export const IntegrationAlreadyExistsFault = DependentServiceUnavailableFault;

export type IntegrationAlreadyExistsFault =
  typeof IntegrationAlreadyExistsFault.Type;

export const IntegrationConflictOperationFault =
  DependentServiceUnavailableFault;

export type IntegrationConflictOperationFault =
  typeof IntegrationConflictOperationFault.Type;

export const IntegrationQuotaExceededFault = DependentServiceUnavailableFault;

export type IntegrationQuotaExceededFault =
  typeof IntegrationQuotaExceededFault.Type;

export const IntegrationSourceNotFoundFault = DependentServiceUnavailableFault;

export type IntegrationSourceNotFoundFault =
  typeof IntegrationSourceNotFoundFault.Type;

export const IntegrationTargetNotFoundFault = DependentServiceUnavailableFault;

export type IntegrationTargetNotFoundFault =
  typeof IntegrationTargetNotFoundFault.Type;

export const Qev2IdcApplicationAlreadyExistsFault =
  DependentServiceUnavailableFault;

export type Qev2IdcApplicationAlreadyExistsFault =
  typeof Qev2IdcApplicationAlreadyExistsFault.Type;

export const RedshiftIdcApplicationAlreadyExistsFault =
  DependentServiceUnavailableFault;

export type RedshiftIdcApplicationAlreadyExistsFault =
  typeof RedshiftIdcApplicationAlreadyExistsFault.Type;

export const RedshiftIdcApplicationQuotaExceededFault =
  DependentServiceUnavailableFault;

export type RedshiftIdcApplicationQuotaExceededFault =
  typeof RedshiftIdcApplicationQuotaExceededFault.Type;

export const InvalidScheduledActionFault = DependentServiceUnavailableFault;

export type InvalidScheduledActionFault =
  typeof InvalidScheduledActionFault.Type;

export const InvalidScheduleFault = DependentServiceUnavailableFault;

export type InvalidScheduleFault = typeof InvalidScheduleFault.Type;

export const ScheduledActionAlreadyExistsFault =
  DependentServiceUnavailableFault;

export type ScheduledActionAlreadyExistsFault =
  typeof ScheduledActionAlreadyExistsFault.Type;

export const ScheduledActionQuotaExceededFault =
  DependentServiceUnavailableFault;

export type ScheduledActionQuotaExceededFault =
  typeof ScheduledActionQuotaExceededFault.Type;

export const ScheduledActionTypeUnsupportedFault =
  DependentServiceUnavailableFault;

export type ScheduledActionTypeUnsupportedFault =
  typeof ScheduledActionTypeUnsupportedFault.Type;

export const SnapshotCopyGrantAlreadyExistsFault =
  DependentServiceUnavailableFault;

export type SnapshotCopyGrantAlreadyExistsFault =
  typeof SnapshotCopyGrantAlreadyExistsFault.Type;

export const SnapshotCopyGrantQuotaExceededFault =
  DependentServiceUnavailableFault;

export type SnapshotCopyGrantQuotaExceededFault =
  typeof SnapshotCopyGrantQuotaExceededFault.Type;

export const ScheduleDefinitionTypeUnsupportedFault =
  DependentServiceUnavailableFault;

export type ScheduleDefinitionTypeUnsupportedFault =
  typeof ScheduleDefinitionTypeUnsupportedFault.Type;

export const SnapshotScheduleAlreadyExistsFault =
  DependentServiceUnavailableFault;

export type SnapshotScheduleAlreadyExistsFault =
  typeof SnapshotScheduleAlreadyExistsFault.Type;

export const SnapshotScheduleQuotaExceededFault =
  DependentServiceUnavailableFault;

export type SnapshotScheduleQuotaExceededFault =
  typeof SnapshotScheduleQuotaExceededFault.Type;

export const ResourceNotFoundFault = DependentServiceUnavailableFault;

export type ResourceNotFoundFault = typeof ResourceNotFoundFault.Type;

export const InvalidUsageLimitFault = DependentServiceUnavailableFault;

export type InvalidUsageLimitFault = typeof InvalidUsageLimitFault.Type;

export const UsageLimitAlreadyExistsFault = DependentServiceUnavailableFault;

export type UsageLimitAlreadyExistsFault =
  typeof UsageLimitAlreadyExistsFault.Type;

export const AuthenticationProfileNotFoundFault =
  DependentServiceUnavailableFault;

export type AuthenticationProfileNotFoundFault =
  typeof AuthenticationProfileNotFoundFault.Type;

export const InvalidClusterParameterGroupStateFault =
  DependentServiceUnavailableFault;

export type InvalidClusterParameterGroupStateFault =
  typeof InvalidClusterParameterGroupStateFault.Type;

export const InvalidClusterSubnetStateFault = DependentServiceUnavailableFault;

export type InvalidClusterSubnetStateFault =
  typeof InvalidClusterSubnetStateFault.Type;

export const CustomDomainAssociationNotFoundFault =
  DependentServiceUnavailableFault;

export type CustomDomainAssociationNotFoundFault =
  typeof CustomDomainAssociationNotFoundFault.Type;

export const EndpointNotFoundFault = DependentServiceUnavailableFault;

export type EndpointNotFoundFault = typeof EndpointNotFoundFault.Type;

export const InvalidEndpointStateFault = DependentServiceUnavailableFault;

export type InvalidEndpointStateFault = typeof InvalidEndpointStateFault.Type;

export const InvalidSubscriptionStateFault = DependentServiceUnavailableFault;

export type InvalidSubscriptionStateFault =
  typeof InvalidSubscriptionStateFault.Type;

export const SubscriptionNotFoundFault = DependentServiceUnavailableFault;

export type SubscriptionNotFoundFault = typeof SubscriptionNotFoundFault.Type;

export const InvalidHsmClientCertificateStateFault =
  DependentServiceUnavailableFault;

export type InvalidHsmClientCertificateStateFault =
  typeof InvalidHsmClientCertificateStateFault.Type;

export const InvalidHsmConfigurationStateFault =
  DependentServiceUnavailableFault;

export type InvalidHsmConfigurationStateFault =
  typeof InvalidHsmConfigurationStateFault.Type;

export const IntegrationConflictStateFault = DependentServiceUnavailableFault;

export type IntegrationConflictStateFault =
  typeof IntegrationConflictStateFault.Type;

export const IntegrationNotFoundFault = DependentServiceUnavailableFault;

export type IntegrationNotFoundFault = typeof IntegrationNotFoundFault.Type;

export const Qev2IdcApplicationNotExistsFault =
  DependentServiceUnavailableFault;

export type Qev2IdcApplicationNotExistsFault =
  typeof Qev2IdcApplicationNotExistsFault.Type;

export const ScheduledActionNotFoundFault = DependentServiceUnavailableFault;

export type ScheduledActionNotFoundFault =
  typeof ScheduledActionNotFoundFault.Type;

export const InvalidSnapshotCopyGrantStateFault =
  DependentServiceUnavailableFault;

export type InvalidSnapshotCopyGrantStateFault =
  typeof InvalidSnapshotCopyGrantStateFault.Type;

export const SnapshotCopyGrantNotFoundFault = DependentServiceUnavailableFault;

export type SnapshotCopyGrantNotFoundFault =
  typeof SnapshotCopyGrantNotFoundFault.Type;

export const InvalidClusterSnapshotScheduleStateFault =
  DependentServiceUnavailableFault;

export type InvalidClusterSnapshotScheduleStateFault =
  typeof InvalidClusterSnapshotScheduleStateFault.Type;

export const UsageLimitNotFoundFault = DependentServiceUnavailableFault;

export type UsageLimitNotFoundFault = typeof UsageLimitNotFoundFault.Type;

export const AccessToSnapshotDeniedFault = DependentServiceUnavailableFault;

export type AccessToSnapshotDeniedFault =
  typeof AccessToSnapshotDeniedFault.Type;

export const ReservedNodeExchangeNotFoundFault =
  DependentServiceUnavailableFault;

export type ReservedNodeExchangeNotFoundFault =
  typeof ReservedNodeExchangeNotFoundFault.Type;

export const Unit = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Never),
);

export type Unit = typeof Unit.Type;

export const CustomerStorageMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      TotalBackupSizeInMegaBytes: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      TotalProvisionedStorageInMegaBytes: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
  ),
);

export type CustomerStorageMessage = typeof CustomerStorageMessage.Type;

export const TableRestoreNotFoundFault = DependentServiceUnavailableFault;

export type TableRestoreNotFoundFault = typeof TableRestoreNotFoundFault.Type;

export const SnapshotCopyAlreadyDisabledFault =
  DependentServiceUnavailableFault;

export type SnapshotCopyAlreadyDisabledFault =
  typeof SnapshotCopyAlreadyDisabledFault.Type;

export const BucketNotFoundFault = DependentServiceUnavailableFault;

export type BucketNotFoundFault = typeof BucketNotFoundFault.Type;

export const InsufficientS3BucketPolicyFault = DependentServiceUnavailableFault;

export type InsufficientS3BucketPolicyFault =
  typeof InsufficientS3BucketPolicyFault.Type;

export const InvalidS3BucketNameFault = DependentServiceUnavailableFault;

export type InvalidS3BucketNameFault = typeof InvalidS3BucketNameFault.Type;

export const InvalidS3KeyPrefixFault = DependentServiceUnavailableFault;

export type InvalidS3KeyPrefixFault = typeof InvalidS3KeyPrefixFault.Type;

export const CopyToRegionDisabledFault = DependentServiceUnavailableFault;

export type CopyToRegionDisabledFault = typeof CopyToRegionDisabledFault.Type;

export const IncompatibleOrderableOptions = DependentServiceUnavailableFault;

export type IncompatibleOrderableOptions =
  typeof IncompatibleOrderableOptions.Type;

export const SnapshotCopyAlreadyEnabledFault = DependentServiceUnavailableFault;

export type SnapshotCopyAlreadyEnabledFault =
  typeof SnapshotCopyAlreadyEnabledFault.Type;

export const UnknownSnapshotCopyRegionFault = DependentServiceUnavailableFault;

export type UnknownSnapshotCopyRegionFault =
  typeof UnknownSnapshotCopyRegionFault.Type;

export const GetIdentityCenterAuthTokenResponse =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        Token: Schema_optionalKey(
          Schema_String.annotate({ format: "password" }),
        ),
        ExpirationTime: Schema_optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
      }),
    ),
  );

export type GetIdentityCenterAuthTokenResponse =
  typeof GetIdentityCenterAuthTokenResponse.Type;

export const RedshiftInvalidParameterFault = DependentServiceUnavailableFault;

export type RedshiftInvalidParameterFault =
  typeof RedshiftInvalidParameterFault.Type;

export const InvalidPolicyFault = DependentServiceUnavailableFault;

export type InvalidPolicyFault = typeof InvalidPolicyFault.Type;

export const TableLimitExceededFault = DependentServiceUnavailableFault;

export type TableLimitExceededFault = typeof TableLimitExceededFault.Type;

export const UnsupportedOptionFault = DependentServiceUnavailableFault;

export type UnsupportedOptionFault = typeof UnsupportedOptionFault.Type;

export const ClusterOnLatestRevisionFault = DependentServiceUnavailableFault;

export type ClusterOnLatestRevisionFault =
  typeof ClusterOnLatestRevisionFault.Type;

export const SubnetAlreadyInUse = DependentServiceUnavailableFault;

export type SubnetAlreadyInUse = typeof SubnetAlreadyInUse.Type;

export const SnapshotCopyDisabledFault = DependentServiceUnavailableFault;

export type SnapshotCopyDisabledFault = typeof SnapshotCopyDisabledFault.Type;

export const SnapshotScheduleUpdateInProgressFault =
  DependentServiceUnavailableFault;

export type SnapshotScheduleUpdateInProgressFault =
  typeof SnapshotScheduleUpdateInProgressFault.Type;

export const ReservedNodeQuotaExceededFault = DependentServiceUnavailableFault;

export type ReservedNodeQuotaExceededFault =
  typeof ReservedNodeQuotaExceededFault.Type;

export const ConflictPolicyUpdateFault = DependentServiceUnavailableFault;

export type ConflictPolicyUpdateFault = typeof ConflictPolicyUpdateFault.Type;

export const InvalidRestoreFault = DependentServiceUnavailableFault;

export type InvalidRestoreFault = typeof InvalidRestoreFault.Type;

export const InProgressTableRestoreQuotaExceededFault =
  DependentServiceUnavailableFault;

export type InProgressTableRestoreQuotaExceededFault =
  typeof InProgressTableRestoreQuotaExceededFault.Type;

export const InvalidTableRestoreArgumentFault =
  DependentServiceUnavailableFault;

export type InvalidTableRestoreArgumentFault =
  typeof InvalidTableRestoreArgumentFault.Type;

export const AuthorizationNotFoundFault = DependentServiceUnavailableFault;

export type AuthorizationNotFoundFault = typeof AuthorizationNotFoundFault.Type;

export const EndpointAuthorizationNotFoundFault =
  DependentServiceUnavailableFault;

export type EndpointAuthorizationNotFoundFault =
  typeof EndpointAuthorizationNotFoundFault.Type;

export const String1 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(2147483647).annotate({ identifier: "String" }),
  ),
);

export type String1 = typeof String1.Type;

export const PartnerIntegrationAccountId = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern.annotate({ identifier: "PartnerIntegrationAccountId" }),
    ),
);

export type PartnerIntegrationAccountId =
  typeof PartnerIntegrationAccountId.Type;

export const PartnerIntegrationClusterIdentifier =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(63),
      schemaPattern_2.annotate({
        identifier: "PartnerIntegrationClusterIdentifier",
      }),
    ),
  );

export type PartnerIntegrationClusterIdentifier =
  typeof PartnerIntegrationClusterIdentifier.Type;

export const PartnerIntegrationDatabaseName = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(127),
      schemaPattern_3.annotate({
        identifier: "PartnerIntegrationDatabaseName",
      }),
    ),
);

export type PartnerIntegrationDatabaseName =
  typeof PartnerIntegrationDatabaseName.Type;

export const PartnerIntegrationPartnerName = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(255),
      schemaPattern_4.annotate({ identifier: "PartnerIntegrationPartnerName" }),
    ),
);

export type PartnerIntegrationPartnerName =
  typeof PartnerIntegrationPartnerName.Type;

export const DataShareType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("INTERNAL").annotate({ identifier: "DataShareType" }),
);

export type DataShareType = typeof DataShareType.Type;

export const AuthorizationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Authorized"),
    Schema_Literal("Revoking"),
  ]).annotate({ identifier: "AuthorizationStatus" }),
);

export type AuthorizationStatus = typeof AuthorizationStatus.Type;

export const AuthenticationProfileNameString = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(63),
      schemaPattern_2.annotate({
        identifier: "AuthenticationProfileNameString",
      }),
    ),
);

export type AuthenticationProfileNameString =
  typeof AuthenticationProfileNameString.Type;

export const AquaConfigurationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("enabled"),
    Schema_Literal("disabled"),
    Schema_Literal("auto"),
  ]).annotate({ identifier: "AquaConfigurationStatus" }),
);

export type AquaConfigurationStatus = typeof AquaConfigurationStatus.Type;

export const CatalogNameString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_5.annotate({ identifier: "CatalogNameString" }),
  ),
);

export type CatalogNameString = typeof CatalogNameString.Type;

export const CustomDomainNameString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(253),
    schemaPattern_6.annotate({ identifier: "CustomDomainNameString" }),
  ),
);

export type CustomDomainNameString = typeof CustomDomainNameString.Type;

export const CustomDomainCertificateArnString =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_7.annotate({
        identifier: "CustomDomainCertificateArnString",
      }),
    ),
  );

export type CustomDomainCertificateArnString =
  typeof CustomDomainCertificateArnString.Type;

export const SourceArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255),
    schemaPattern_8.annotate({ identifier: "SourceArn" }),
  ),
);

export type SourceArn = typeof SourceArn.Type;

export const TargetArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(20),
    Schema_isMaxCodePoints(2048),
    schemaPattern_9.annotate({ identifier: "TargetArn" }),
  ),
);

export type TargetArn = typeof TargetArn.Type;

export const IntegrationName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(63),
    schemaPattern_10.annotate({ identifier: "IntegrationName" }),
  ),
);

export type IntegrationName = typeof IntegrationName.Type;

export const IntegrationDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1000),
    schemaPattern_11.annotate({ identifier: "IntegrationDescription" }),
  ),
);

export type IntegrationDescription = typeof IntegrationDescription.Type;

export const IntegrationArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255),
    schemaPattern_12.annotate({ identifier: "IntegrationArn" }),
  ),
);

export type IntegrationArn = typeof IntegrationArn.Type;

export const ZeroETLIntegrationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("creating"),
    Schema_Literal("active"),
    Schema_Literal("modifying"),
    Schema_Literal("failed"),
    Schema_Literal("deleting"),
    Schema_Literal("syncing"),
    Schema_Literal("needs_attention"),
  ]).annotate({ identifier: "ZeroETLIntegrationStatus" }),
);

export type ZeroETLIntegrationStatus = typeof ZeroETLIntegrationStatus.Type;

export const Description = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1000),
    schemaPattern_11.annotate({ identifier: "Description" }),
  ),
);

export type Description = typeof Description.Type;

export const Qev2IdcApplicationName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(63),
    schemaPattern_13.annotate({ identifier: "Qev2IdcApplicationName" }),
  ),
);

export type Qev2IdcApplicationName = typeof Qev2IdcApplicationName.Type;

export const IdcDisplayNameString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(127),
    schemaPattern_14.annotate({ identifier: "IdcDisplayNameString" }),
  ),
);

export type IdcDisplayNameString = typeof IdcDisplayNameString.Type;

export const RedshiftIdcApplicationName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(63),
    schemaPattern_13.annotate({ identifier: "RedshiftIdcApplicationName" }),
  ),
);

export type RedshiftIdcApplicationName = typeof RedshiftIdcApplicationName.Type;

export const IdentityNamespaceString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(127),
    schemaPattern_15.annotate({ identifier: "IdentityNamespaceString" }),
  ),
);

export type IdentityNamespaceString = typeof IdentityNamespaceString.Type;

export const ApplicationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("None"), Schema_Literal("Lakehouse")]).annotate({
    identifier: "ApplicationType",
  }),
);

export type ApplicationType = typeof ApplicationType.Type;

export const ScheduledActionState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("ACTIVE"), Schema_Literal("DISABLED")]).annotate(
    { identifier: "ScheduledActionState" },
  ),
);

export type ScheduledActionState = typeof ScheduledActionState.Type;

export const UsageLimitFeatureType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("spectrum"),
    Schema_Literal("concurrency-scaling"),
    Schema_Literal("cross-region-datasharing"),
    Schema_Literal("extra-compute-for-automatic-optimization"),
  ]).annotate({ identifier: "UsageLimitFeatureType" }),
);

export type UsageLimitFeatureType = typeof UsageLimitFeatureType.Type;

export const UsageLimitLimitType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("time"),
    Schema_Literal("data-scanned"),
  ]).annotate({ identifier: "UsageLimitLimitType" }),
);

export type UsageLimitLimitType = typeof UsageLimitLimitType.Type;

export const UsageLimitPeriod = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("daily"),
    Schema_Literal("weekly"),
    Schema_Literal("monthly"),
  ]).annotate({ identifier: "UsageLimitPeriod" }),
);

export type UsageLimitPeriod = typeof UsageLimitPeriod.Type;

export const UsageLimitBreachAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("log"),
    Schema_Literal("emit-metric"),
    Schema_Literal("disable"),
  ]).annotate({ identifier: "UsageLimitBreachAction" }),
);

export type UsageLimitBreachAction = typeof UsageLimitBreachAction.Type;

export const NamespaceRegistrationStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("Registering"),
      Schema_Literal("Deregistering"),
    ]).annotate({ identifier: "NamespaceRegistrationStatus" }),
);

export type NamespaceRegistrationStatus =
  typeof NamespaceRegistrationStatus.Type;

export const DataShareStatusForConsumer = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ACTIVE"),
    Schema_Literal("AVAILABLE"),
  ]).annotate({ identifier: "DataShareStatusForConsumer" }),
);

export type DataShareStatusForConsumer = typeof DataShareStatusForConsumer.Type;

export const DataShareStatusForProducer = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ACTIVE"),
    Schema_Literal("AUTHORIZED"),
    Schema_Literal("PENDING_AUTHORIZATION"),
    Schema_Literal("DEAUTHORIZED"),
    Schema_Literal("REJECTED"),
  ]).annotate({ identifier: "DataShareStatusForProducer" }),
);

export type DataShareStatusForProducer = typeof DataShareStatusForProducer.Type;

export const SourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("cluster"),
    Schema_Literal("cluster-parameter-group"),
    Schema_Literal("cluster-security-group"),
    Schema_Literal("cluster-snapshot"),
    Schema_Literal("scheduled-action"),
  ]).annotate({ identifier: "SourceType" }),
);

export type SourceType = typeof SourceType.Type;

export const InboundIntegrationArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255),
    schemaPattern_16.annotate({ identifier: "InboundIntegrationArn" }),
  ),
);

export type InboundIntegrationArn = typeof InboundIntegrationArn.Type;

export const S3KeyPrefixValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_17.annotate({ identifier: "S3KeyPrefixValue" }),
  ),
);

export type S3KeyPrefixValue = typeof S3KeyPrefixValue.Type;

export const LogDestinationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("s3"),
    Schema_Literal("cloudwatch"),
    Schema_Literal("s3table"),
  ]).annotate({ identifier: "LogDestinationType" }),
);

export type LogDestinationType = typeof LogDestinationType.Type;

export const ActionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("restore-cluster"),
    Schema_Literal("recommend-node-config"),
    Schema_Literal("resize-cluster"),
  ]).annotate({ identifier: "ActionType" }),
);

export type ActionType = typeof ActionType.Type;

export const ScheduledActionTypeValues = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ResizeCluster"),
    Schema_Literal("PauseCluster"),
    Schema_Literal("ResumeCluster"),
  ]).annotate({ identifier: "ScheduledActionTypeValues" }),
);

export type ScheduledActionTypeValues = typeof ScheduledActionTypeValues.Type;

export const ReservedNodeExchangeActionType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("restore-cluster"),
      Schema_Literal("resize-cluster"),
    ]).annotate({ identifier: "ReservedNodeExchangeActionType" }),
);

export type ReservedNodeExchangeActionType =
  typeof ReservedNodeExchangeActionType.Type;

export const LakehouseRegistration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Register"),
    Schema_Literal("Deregister"),
  ]).annotate({ identifier: "LakehouseRegistration" }),
);

export type LakehouseRegistration = typeof LakehouseRegistration.Type;

export const LakehouseIdcRegistration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Associate"),
    Schema_Literal("Disassociate"),
  ]).annotate({ identifier: "LakehouseIdcRegistration" }),
);

export type LakehouseIdcRegistration = typeof LakehouseIdcRegistration.Type;

export const PartnerIntegrationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Active"),
    Schema_Literal("Inactive"),
    Schema_Literal("RuntimeFailure"),
    Schema_Literal("ConnectionFailure"),
  ]).annotate({ identifier: "PartnerIntegrationStatus" }),
);

export type PartnerIntegrationStatus = typeof PartnerIntegrationStatus.Type;

export const PartnerIntegrationStatusMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(262144),
      schemaPattern_18.annotate({
        identifier: "PartnerIntegrationStatusMessage",
      }),
    ),
);

export type PartnerIntegrationStatusMessage =
  typeof PartnerIntegrationStatusMessage.Type;

export const ReservedNodeOfferingType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Regular"),
    Schema_Literal("Upgradable"),
  ]).annotate({ identifier: "ReservedNodeOfferingType" }),
);

export type ReservedNodeOfferingType = typeof ReservedNodeOfferingType.Type;

export const DataShareStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ACTIVE"),
    Schema_Literal("PENDING_AUTHORIZATION"),
    Schema_Literal("AUTHORIZED"),
    Schema_Literal("DEAUTHORIZED"),
    Schema_Literal("REJECTED"),
    Schema_Literal("AVAILABLE"),
  ]).annotate({ identifier: "DataShareStatus" }),
);

export type DataShareStatus = typeof DataShareStatus.Type;

export const ScheduleState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("MODIFYING"),
    Schema_Literal("ACTIVE"),
    Schema_Literal("FAILED"),
  ]).annotate({ identifier: "ScheduleState" }),
);

export type ScheduleState = typeof ScheduleState.Type;

export const ParameterApplyType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("static"), Schema_Literal("dynamic")]).annotate({
    identifier: "ParameterApplyType",
  }),
);

export type ParameterApplyType = typeof ParameterApplyType.Type;

export const SnapshotAttributeToSortBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SOURCE_TYPE"),
    Schema_Literal("TOTAL_SIZE"),
    Schema_Literal("CREATE_TIME"),
  ]).annotate({ identifier: "SnapshotAttributeToSortBy" }),
);

export type SnapshotAttributeToSortBy = typeof SnapshotAttributeToSortBy.Type;

export const SortByOrder = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("ASC"), Schema_Literal("DESC")]).annotate({
    identifier: "SortByOrder",
  }),
);

export type SortByOrder = typeof SortByOrder.Type;

export const DescribeIntegrationsFilterName = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("integration-arn"),
      Schema_Literal("source-arn"),
      Schema_Literal("source-types"),
      Schema_Literal("status"),
    ]).annotate({ identifier: "DescribeIntegrationsFilterName" }),
);

export type DescribeIntegrationsFilterName =
  typeof DescribeIntegrationsFilterName.Type;

export const NodeConfigurationOptionsFilterName =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("NodeType"),
      Schema_Literal("NumberOfNodes"),
      Schema_Literal("EstimatedDiskUtilizationPercent"),
      Schema_Literal("Mode"),
    ]).annotate({ identifier: "NodeConfigurationOptionsFilterName" }),
  );

export type NodeConfigurationOptionsFilterName =
  typeof NodeConfigurationOptionsFilterName.Type;

export const OperatorType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("eq"),
    Schema_Literal("lt"),
    Schema_Literal("gt"),
    Schema_Literal("le"),
    Schema_Literal("ge"),
    Schema_Literal("in"),
    Schema_Literal("between"),
  ]).annotate({ identifier: "OperatorType" }),
);

export type OperatorType = typeof OperatorType.Type;

export const Mode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("standard"),
    Schema_Literal("high-performance"),
  ]).annotate({ identifier: "Mode" }),
);

export type Mode = typeof Mode.Type;

export const ReservedNodeExchangeStatusType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("REQUESTED"),
      Schema_Literal("PENDING"),
      Schema_Literal("IN_PROGRESS"),
      Schema_Literal("RETRYING"),
      Schema_Literal("SUCCEEDED"),
      Schema_Literal("FAILED"),
    ]).annotate({ identifier: "ReservedNodeExchangeStatusType" }),
);

export type ReservedNodeExchangeStatusType =
  typeof ReservedNodeExchangeStatusType.Type;

export const ScheduledActionFilterName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("cluster-identifier"),
    Schema_Literal("iam-role"),
  ]).annotate({ identifier: "ScheduledActionFilterName" }),
);

export type ScheduledActionFilterName = typeof ScheduledActionFilterName.Type;

export const TableRestoreStatusType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PENDING"),
    Schema_Literal("IN_PROGRESS"),
    Schema_Literal("SUCCEEDED"),
    Schema_Literal("FAILED"),
    Schema_Literal("CANCELED"),
  ]).annotate({ identifier: "TableRestoreStatusType" }),
);

export type TableRestoreStatusType = typeof TableRestoreStatusType.Type;

export const ImpactRankingType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("HIGH"),
    Schema_Literal("MEDIUM"),
    Schema_Literal("LOW"),
  ]).annotate({ identifier: "ImpactRankingType" }),
);

export type ImpactRankingType = typeof ImpactRankingType.Type;

export const AquaStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("enabled"),
    Schema_Literal("disabled"),
    Schema_Literal("applying"),
  ]).annotate({ identifier: "AquaStatus" }),
);

export type AquaStatus = typeof AquaStatus.Type;

export const RecommendedActionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("SQL"), Schema_Literal("CLI")]).annotate({
    identifier: "RecommendedActionType",
  }),
);

export type RecommendedActionType = typeof RecommendedActionType.Type;

export const ServiceAuthorization = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Enabled"),
    Schema_Literal("Disabled"),
  ]).annotate({ identifier: "ServiceAuthorization" }),
);

export type ServiceAuthorization = typeof ServiceAuthorization.Type;

export const AcceptReservedNodeExchangeInputMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ReservedNodeId: String1,
      TargetReservedNodeOfferingId: String1,
    }),
  );

export type AcceptReservedNodeExchangeInputMessage =
  typeof AcceptReservedNodeExchangeInputMessage.Type;

export const AssociateDataShareConsumerMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DataShareArn: String1,
      AssociateEntireAccount: Schema_optionalKey(Schema_Boolean),
      ConsumerArn: Schema_optionalKey(String1),
      ConsumerRegion: Schema_optionalKey(String1),
      AllowWrites: Schema_optionalKey(Schema_Boolean),
    }),
  );

export type AssociateDataShareConsumerMessage =
  typeof AssociateDataShareConsumerMessage.Type;

export const AuthorizeClusterSecurityGroupIngressMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ClusterSecurityGroupName: String1,
      CIDRIP: Schema_optionalKey(String1),
      EC2SecurityGroupName: Schema_optionalKey(String1),
      EC2SecurityGroupOwnerId: Schema_optionalKey(String1),
    }),
  );

export type AuthorizeClusterSecurityGroupIngressMessage =
  typeof AuthorizeClusterSecurityGroupIngressMessage.Type;

export const AuthorizeDataShareMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DataShareArn: String1,
    ConsumerIdentifier: String1,
    AllowWrites: Schema_optionalKey(Schema_Boolean),
  }),
);

export type AuthorizeDataShareMessage = typeof AuthorizeDataShareMessage.Type;

export const AuthorizeEndpointAccessMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ClusterIdentifier: Schema_optionalKey(String1),
      Account: String1,
      VpcIds: Schema_optionalKey(
        awsXmlList(Schema_Array(String1), "VpcIdentifier", true),
      ),
    }),
);

export type AuthorizeEndpointAccessMessage =
  typeof AuthorizeEndpointAccessMessage.Type;

export const AuthorizeSnapshotAccessMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SnapshotIdentifier: Schema_optionalKey(String1),
      SnapshotArn: Schema_optionalKey(String1),
      SnapshotClusterIdentifier: Schema_optionalKey(String1),
      AccountWithRestoreAccess: String1,
    }),
);

export type AuthorizeSnapshotAccessMessage =
  typeof AuthorizeSnapshotAccessMessage.Type;

export const BatchModifyClusterSnapshotsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SnapshotIdentifierList: awsXmlList(Schema_Array(String1), "String", true),
      ManualSnapshotRetentionPeriod: Schema_optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      Force: Schema_optionalKey(Schema_Boolean),
    }),
  );

export type BatchModifyClusterSnapshotsMessage =
  typeof BatchModifyClusterSnapshotsMessage.Type;

export const CancelResizeMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterIdentifier: String1,
  }),
);

export type CancelResizeMessage = typeof CancelResizeMessage.Type;

export const ResizeProgressMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      TargetNodeType: Schema_optionalKey(String1),
      TargetNumberOfNodes: Schema_optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      TargetClusterType: Schema_optionalKey(String1),
      Status: Schema_optionalKey(String1),
      ImportTablesCompleted: Schema_optionalKey(
        awsXmlList(Schema_Array(String1), "member", true),
      ),
      ImportTablesInProgress: Schema_optionalKey(
        awsXmlList(Schema_Array(String1), "member", true),
      ),
      ImportTablesNotStarted: Schema_optionalKey(
        awsXmlList(Schema_Array(String1), "member", true),
      ),
      AvgResizeRateInMegaBytesPerSecond: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      TotalResizeDataInMegaBytes: Schema_optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      ProgressInMegaBytes: Schema_optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      ElapsedTimeInSeconds: Schema_optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      EstimatedTimeToCompletionInSeconds: Schema_optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      ResizeType: Schema_optionalKey(String1),
      Message: Schema_optionalKey(String1),
      TargetEncryptionType: Schema_optionalKey(String1),
      DataTransferProgressPercent: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
  ),
);

export type ResizeProgressMessage = typeof ResizeProgressMessage.Type;

export const CopyClusterSnapshotMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SourceSnapshotIdentifier: String1,
    SourceSnapshotClusterIdentifier: Schema_optionalKey(String1),
    TargetSnapshotIdentifier: String1,
    ManualSnapshotRetentionPeriod: Schema_optionalKey(
      Schema_Number.check(Schema_isFinite()),
    ),
  }),
);

export type CopyClusterSnapshotMessage = typeof CopyClusterSnapshotMessage.Type;

export const CreateEndpointAccessMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ClusterIdentifier: Schema_optionalKey(String1),
      ResourceOwner: Schema_optionalKey(String1),
      EndpointName: String1,
      SubnetGroupName: String1,
      VpcSecurityGroupIds: Schema_optionalKey(
        awsXmlList(Schema_Array(String1), "VpcSecurityGroupId", true),
      ),
    }),
);

export type CreateEndpointAccessMessage =
  typeof CreateEndpointAccessMessage.Type;

export const DeauthorizeDataShareMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DataShareArn: String1,
      ConsumerIdentifier: String1,
    }),
);

export type DeauthorizeDataShareMessage =
  typeof DeauthorizeDataShareMessage.Type;

export const DeleteClusterMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterIdentifier: String1,
    SkipFinalClusterSnapshot: Schema_optionalKey(Schema_Boolean),
    FinalClusterSnapshotIdentifier: Schema_optionalKey(String1),
    FinalClusterSnapshotRetentionPeriod: Schema_optionalKey(
      Schema_Number.check(Schema_isFinite()),
    ),
  }),
);

export type DeleteClusterMessage = typeof DeleteClusterMessage.Type;

export const DeleteClusterParameterGroupMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ParameterGroupName: String1,
    }),
  );

export type DeleteClusterParameterGroupMessage =
  typeof DeleteClusterParameterGroupMessage.Type;

export const DeleteClusterSecurityGroupMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ClusterSecurityGroupName: String1,
    }),
  );

export type DeleteClusterSecurityGroupMessage =
  typeof DeleteClusterSecurityGroupMessage.Type;

export const DeleteClusterSnapshotMessage1 = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SnapshotIdentifier: String1,
      SnapshotClusterIdentifier: Schema_optionalKey(String1),
    }),
);

export type DeleteClusterSnapshotMessage1 =
  typeof DeleteClusterSnapshotMessage1.Type;

export const DeleteClusterSubnetGroupMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ClusterSubnetGroupName: String1,
    }),
);

export type DeleteClusterSubnetGroupMessage =
  typeof DeleteClusterSubnetGroupMessage.Type;

export const DeleteEndpointAccessMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      EndpointName: String1,
    }),
);

export type DeleteEndpointAccessMessage =
  typeof DeleteEndpointAccessMessage.Type;

export const DeleteEventSubscriptionMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SubscriptionName: String1,
    }),
);

export type DeleteEventSubscriptionMessage =
  typeof DeleteEventSubscriptionMessage.Type;

export const DeleteHsmClientCertificateMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      HsmClientCertificateIdentifier: String1,
    }),
  );

export type DeleteHsmClientCertificateMessage =
  typeof DeleteHsmClientCertificateMessage.Type;

export const DeleteHsmConfigurationMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      HsmConfigurationIdentifier: String1,
    }),
);

export type DeleteHsmConfigurationMessage =
  typeof DeleteHsmConfigurationMessage.Type;

export const DeleteQev2IdcApplicationMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Qev2IdcApplicationArn: String1,
    }),
);

export type DeleteQev2IdcApplicationMessage =
  typeof DeleteQev2IdcApplicationMessage.Type;

export const DeleteRedshiftIdcApplicationMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RedshiftIdcApplicationArn: String1,
    }),
  );

export type DeleteRedshiftIdcApplicationMessage =
  typeof DeleteRedshiftIdcApplicationMessage.Type;

export const DeleteResourcePolicyMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ResourceArn: String1,
    }),
);

export type DeleteResourcePolicyMessage =
  typeof DeleteResourcePolicyMessage.Type;

export const DeleteScheduledActionMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ScheduledActionName: String1,
    }),
);

export type DeleteScheduledActionMessage =
  typeof DeleteScheduledActionMessage.Type;

export const DeleteSnapshotCopyGrantMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SnapshotCopyGrantName: String1,
    }),
);

export type DeleteSnapshotCopyGrantMessage =
  typeof DeleteSnapshotCopyGrantMessage.Type;

export const DeleteSnapshotScheduleMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ScheduleIdentifier: String1,
    }),
);

export type DeleteSnapshotScheduleMessage =
  typeof DeleteSnapshotScheduleMessage.Type;

export const DeleteTagsMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceName: String1,
    TagKeys: awsXmlList(Schema_Array(String1), "TagKey", true),
  }),
);

export type DeleteTagsMessage = typeof DeleteTagsMessage.Type;

export const DeleteUsageLimitMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    UsageLimitId: String1,
  }),
);

export type DeleteUsageLimitMessage = typeof DeleteUsageLimitMessage.Type;

export const DescribeAccountAttributesMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        AttributeNames: Schema_optionalKey(
          awsXmlList(Schema_Array(String1), "AttributeName", true),
        ),
      }),
    ),
  );

export type DescribeAccountAttributesMessage =
  typeof DescribeAccountAttributesMessage.Type;

export const DescribeClusterDbRevisionsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        ClusterIdentifier: Schema_optionalKey(String1),
        MaxRecords: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: Schema_optionalKey(String1),
      }),
    ),
  );

export type DescribeClusterDbRevisionsMessage =
  typeof DescribeClusterDbRevisionsMessage.Type;

export const DescribeClusterParameterGroupsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        ParameterGroupName: Schema_optionalKey(String1),
        MaxRecords: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: Schema_optionalKey(String1),
        TagKeys: Schema_optionalKey(
          awsXmlList(Schema_Array(String1), "TagKey", true),
        ),
        TagValues: Schema_optionalKey(
          awsXmlList(Schema_Array(String1), "TagValue", true),
        ),
      }),
    ),
  );

export type DescribeClusterParameterGroupsMessage =
  typeof DescribeClusterParameterGroupsMessage.Type;

export const DescribeClusterParametersMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ParameterGroupName: String1,
      Source: Schema_optionalKey(String1),
      MaxRecords: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      Marker: Schema_optionalKey(String1),
    }),
  );

export type DescribeClusterParametersMessage =
  typeof DescribeClusterParametersMessage.Type;

export const DescribeClusterSecurityGroupsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        ClusterSecurityGroupName: Schema_optionalKey(String1),
        MaxRecords: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: Schema_optionalKey(String1),
        TagKeys: Schema_optionalKey(
          awsXmlList(Schema_Array(String1), "TagKey", true),
        ),
        TagValues: Schema_optionalKey(
          awsXmlList(Schema_Array(String1), "TagValue", true),
        ),
      }),
    ),
  );

export type DescribeClusterSecurityGroupsMessage =
  typeof DescribeClusterSecurityGroupsMessage.Type;

export const DescribeClusterSubnetGroupsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        ClusterSubnetGroupName: Schema_optionalKey(String1),
        MaxRecords: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: Schema_optionalKey(String1),
        TagKeys: Schema_optionalKey(
          awsXmlList(Schema_Array(String1), "TagKey", true),
        ),
        TagValues: Schema_optionalKey(
          awsXmlList(Schema_Array(String1), "TagValue", true),
        ),
      }),
    ),
  );

export type DescribeClusterSubnetGroupsMessage =
  typeof DescribeClusterSubnetGroupsMessage.Type;

export const DescribeClusterTracksMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        MaintenanceTrackName: Schema_optionalKey(String1),
        MaxRecords: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: Schema_optionalKey(String1),
      }),
    ),
);

export type DescribeClusterTracksMessage =
  typeof DescribeClusterTracksMessage.Type;

export const DescribeClusterVersionsMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        ClusterVersion: Schema_optionalKey(String1),
        ClusterParameterGroupFamily: Schema_optionalKey(String1),
        MaxRecords: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: Schema_optionalKey(String1),
      }),
    ),
);

export type DescribeClusterVersionsMessage =
  typeof DescribeClusterVersionsMessage.Type;

export const DescribeClustersMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      ClusterIdentifier: Schema_optionalKey(String1),
      MaxRecords: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      Marker: Schema_optionalKey(String1),
      TagKeys: Schema_optionalKey(
        awsXmlList(Schema_Array(String1), "TagKey", true),
      ),
      TagValues: Schema_optionalKey(
        awsXmlList(Schema_Array(String1), "TagValue", true),
      ),
    }),
  ),
);

export type DescribeClustersMessage = typeof DescribeClustersMessage.Type;

export const DescribeDataSharesMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      DataShareArn: Schema_optionalKey(String1),
      MaxRecords: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      Marker: Schema_optionalKey(String1),
    }),
  ),
);

export type DescribeDataSharesMessage = typeof DescribeDataSharesMessage.Type;

export const DescribeDefaultClusterParametersMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ParameterGroupFamily: String1,
      MaxRecords: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      Marker: Schema_optionalKey(String1),
    }),
  );

export type DescribeDefaultClusterParametersMessage =
  typeof DescribeDefaultClusterParametersMessage.Type;

export const DescribeEndpointAccessMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        ClusterIdentifier: Schema_optionalKey(String1),
        ResourceOwner: Schema_optionalKey(String1),
        EndpointName: Schema_optionalKey(String1),
        VpcId: Schema_optionalKey(String1),
        MaxRecords: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: Schema_optionalKey(String1),
      }),
    ),
);

export type DescribeEndpointAccessMessage =
  typeof DescribeEndpointAccessMessage.Type;

export const DescribeEndpointAuthorizationMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        ClusterIdentifier: Schema_optionalKey(String1),
        Account: Schema_optionalKey(String1),
        Grantee: Schema_optionalKey(Schema_Boolean),
        MaxRecords: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: Schema_optionalKey(String1),
      }),
    ),
  );

export type DescribeEndpointAuthorizationMessage =
  typeof DescribeEndpointAuthorizationMessage.Type;

export const DescribeEventCategoriesMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        SourceType: Schema_optionalKey(String1),
      }),
    ),
);

export type DescribeEventCategoriesMessage =
  typeof DescribeEventCategoriesMessage.Type;

export const DescribeEventSubscriptionsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        SubscriptionName: Schema_optionalKey(String1),
        MaxRecords: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: Schema_optionalKey(String1),
        TagKeys: Schema_optionalKey(
          awsXmlList(Schema_Array(String1), "TagKey", true),
        ),
        TagValues: Schema_optionalKey(
          awsXmlList(Schema_Array(String1), "TagValue", true),
        ),
      }),
    ),
  );

export type DescribeEventSubscriptionsMessage =
  typeof DescribeEventSubscriptionsMessage.Type;

export const DescribeHsmClientCertificatesMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        HsmClientCertificateIdentifier: Schema_optionalKey(String1),
        MaxRecords: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: Schema_optionalKey(String1),
        TagKeys: Schema_optionalKey(
          awsXmlList(Schema_Array(String1), "TagKey", true),
        ),
        TagValues: Schema_optionalKey(
          awsXmlList(Schema_Array(String1), "TagValue", true),
        ),
      }),
    ),
  );

export type DescribeHsmClientCertificatesMessage =
  typeof DescribeHsmClientCertificatesMessage.Type;

export const DescribeHsmConfigurationsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        HsmConfigurationIdentifier: Schema_optionalKey(String1),
        MaxRecords: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: Schema_optionalKey(String1),
        TagKeys: Schema_optionalKey(
          awsXmlList(Schema_Array(String1), "TagKey", true),
        ),
        TagValues: Schema_optionalKey(
          awsXmlList(Schema_Array(String1), "TagValue", true),
        ),
      }),
    ),
  );

export type DescribeHsmConfigurationsMessage =
  typeof DescribeHsmConfigurationsMessage.Type;

export const DescribeLoggingStatusMessage = CancelResizeMessage;

export type DescribeLoggingStatusMessage =
  typeof DescribeLoggingStatusMessage.Type;

export const DescribeOrderableClusterOptionsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        ClusterVersion: Schema_optionalKey(String1),
        NodeType: Schema_optionalKey(String1),
        MaxRecords: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: Schema_optionalKey(String1),
      }),
    ),
  );

export type DescribeOrderableClusterOptionsMessage =
  typeof DescribeOrderableClusterOptionsMessage.Type;

export const DescribeQev2IdcApplicationsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        Qev2IdcApplicationArn: Schema_optionalKey(String1),
        MaxRecords: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: Schema_optionalKey(String1),
      }),
    ),
  );

export type DescribeQev2IdcApplicationsMessage =
  typeof DescribeQev2IdcApplicationsMessage.Type;

export const DescribeRedshiftIdcApplicationsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        RedshiftIdcApplicationArn: Schema_optionalKey(String1),
        MaxRecords: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: Schema_optionalKey(String1),
      }),
    ),
  );

export type DescribeRedshiftIdcApplicationsMessage =
  typeof DescribeRedshiftIdcApplicationsMessage.Type;

export const DescribeReservedNodeExchangeStatusInputMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        ReservedNodeId: Schema_optionalKey(String1),
        ReservedNodeExchangeRequestId: Schema_optionalKey(String1),
        MaxRecords: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: Schema_optionalKey(String1),
      }),
    ),
  );

export type DescribeReservedNodeExchangeStatusInputMessage =
  typeof DescribeReservedNodeExchangeStatusInputMessage.Type;

export const DescribeReservedNodeOfferingsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        ReservedNodeOfferingId: Schema_optionalKey(String1),
        MaxRecords: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: Schema_optionalKey(String1),
      }),
    ),
  );

export type DescribeReservedNodeOfferingsMessage =
  typeof DescribeReservedNodeOfferingsMessage.Type;

export const DescribeReservedNodesMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        ReservedNodeId: Schema_optionalKey(String1),
        MaxRecords: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: Schema_optionalKey(String1),
      }),
    ),
);

export type DescribeReservedNodesMessage =
  typeof DescribeReservedNodesMessage.Type;

export const DescribeResizeMessage = CancelResizeMessage;

export type DescribeResizeMessage = typeof DescribeResizeMessage.Type;

export const DescribeSnapshotCopyGrantsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        SnapshotCopyGrantName: Schema_optionalKey(String1),
        MaxRecords: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: Schema_optionalKey(String1),
        TagKeys: Schema_optionalKey(
          awsXmlList(Schema_Array(String1), "TagKey", true),
        ),
        TagValues: Schema_optionalKey(
          awsXmlList(Schema_Array(String1), "TagValue", true),
        ),
      }),
    ),
  );

export type DescribeSnapshotCopyGrantsMessage =
  typeof DescribeSnapshotCopyGrantsMessage.Type;

export const DescribeSnapshotSchedulesMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        ClusterIdentifier: Schema_optionalKey(String1),
        ScheduleIdentifier: Schema_optionalKey(String1),
        TagKeys: Schema_optionalKey(
          awsXmlList(Schema_Array(String1), "TagKey", true),
        ),
        TagValues: Schema_optionalKey(
          awsXmlList(Schema_Array(String1), "TagValue", true),
        ),
        Marker: Schema_optionalKey(String1),
        MaxRecords: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      }),
    ),
  );

export type DescribeSnapshotSchedulesMessage =
  typeof DescribeSnapshotSchedulesMessage.Type;

export const DescribeTableRestoreStatusMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        ClusterIdentifier: Schema_optionalKey(String1),
        TableRestoreRequestId: Schema_optionalKey(String1),
        MaxRecords: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: Schema_optionalKey(String1),
      }),
    ),
  );

export type DescribeTableRestoreStatusMessage =
  typeof DescribeTableRestoreStatusMessage.Type;

export const DescribeTagsMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      ResourceName: Schema_optionalKey(String1),
      ResourceType: Schema_optionalKey(String1),
      MaxRecords: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      Marker: Schema_optionalKey(String1),
      TagKeys: Schema_optionalKey(
        awsXmlList(Schema_Array(String1), "TagKey", true),
      ),
      TagValues: Schema_optionalKey(
        awsXmlList(Schema_Array(String1), "TagValue", true),
      ),
    }),
  ),
);

export type DescribeTagsMessage = typeof DescribeTagsMessage.Type;

export const DisableSnapshotCopyMessage = CancelResizeMessage;

export type DisableSnapshotCopyMessage = typeof DisableSnapshotCopyMessage.Type;

export const DisassociateDataShareConsumerMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DataShareArn: String1,
      DisassociateEntireAccount: Schema_optionalKey(Schema_Boolean),
      ConsumerArn: Schema_optionalKey(String1),
      ConsumerRegion: Schema_optionalKey(String1),
    }),
  );

export type DisassociateDataShareConsumerMessage =
  typeof DisassociateDataShareConsumerMessage.Type;

export const EnableSnapshotCopyMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterIdentifier: String1,
    DestinationRegion: String1,
    RetentionPeriod: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
    SnapshotCopyGrantName: Schema_optionalKey(String1),
    ManualSnapshotRetentionPeriod: Schema_optionalKey(
      Schema_Number.check(Schema_isFinite()),
    ),
  }),
);

export type EnableSnapshotCopyMessage = typeof EnableSnapshotCopyMessage.Type;

export const FailoverPrimaryComputeInputMessage = CancelResizeMessage;

export type FailoverPrimaryComputeInputMessage =
  typeof FailoverPrimaryComputeInputMessage.Type;

export const GetClusterCredentialsMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DbUser: String1,
      DbName: Schema_optionalKey(String1),
      ClusterIdentifier: Schema_optionalKey(String1),
      DurationSeconds: Schema_optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      AutoCreate: Schema_optionalKey(Schema_Boolean),
      DbGroups: Schema_optionalKey(
        awsXmlList(Schema_Array(String1), "DbGroup", true),
      ),
      CustomDomainName: Schema_optionalKey(String1),
    }),
);

export type GetClusterCredentialsMessage =
  typeof GetClusterCredentialsMessage.Type;

export const ClusterCredentials = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      DbUser: Schema_optionalKey(String1),
      DbPassword: Schema_optionalKey(
        Schema_String.annotate({ format: "password" }),
      ),
      Expiration: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
    }),
  ),
);

export type ClusterCredentials = typeof ClusterCredentials.Type;

export const GetClusterCredentialsWithIAMMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        DbName: Schema_optionalKey(String1),
        ClusterIdentifier: Schema_optionalKey(String1),
        DurationSeconds: Schema_optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
        CustomDomainName: Schema_optionalKey(String1),
      }),
    ),
  );

export type GetClusterCredentialsWithIAMMessage =
  typeof GetClusterCredentialsWithIAMMessage.Type;

export const ClusterExtendedCredentials = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      DbUser: Schema_optionalKey(String1),
      DbPassword: Schema_optionalKey(
        Schema_String.annotate({ format: "password" }),
      ),
      Expiration: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      NextRefreshTime: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
    }),
  ),
);

export type ClusterExtendedCredentials = typeof ClusterExtendedCredentials.Type;

export const GetIdentityCenterAuthTokenRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ClusterIds: awsXmlList(Schema_Array(String1), "ClusterIdentifier", true),
    }),
  );

export type GetIdentityCenterAuthTokenRequest =
  typeof GetIdentityCenterAuthTokenRequest.Type;

export const GetReservedNodeExchangeOfferingsInputMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ReservedNodeId: String1,
      MaxRecords: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      Marker: Schema_optionalKey(String1),
    }),
  );

export type GetReservedNodeExchangeOfferingsInputMessage =
  typeof GetReservedNodeExchangeOfferingsInputMessage.Type;

export const GetResourcePolicyMessage = DeleteResourcePolicyMessage;

export type GetResourcePolicyMessage = typeof GetResourcePolicyMessage.Type;

export const ListRecommendationsMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      ClusterIdentifier: Schema_optionalKey(String1),
      NamespaceArn: Schema_optionalKey(String1),
      MaxRecords: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      Marker: Schema_optionalKey(String1),
    }),
  ),
);

export type ListRecommendationsMessage = typeof ListRecommendationsMessage.Type;

export const ModifyClusterMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterIdentifier: String1,
    ClusterType: Schema_optionalKey(String1),
    NodeType: Schema_optionalKey(String1),
    NumberOfNodes: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
    ClusterSecurityGroups: Schema_optionalKey(
      awsXmlList(Schema_Array(String1), "ClusterSecurityGroupName", true),
    ),
    VpcSecurityGroupIds: Schema_optionalKey(
      awsXmlList(Schema_Array(String1), "VpcSecurityGroupId", true),
    ),
    MasterUserPassword: Schema_optionalKey(
      Schema_String.annotate({ format: "password" }),
    ),
    ClusterParameterGroupName: Schema_optionalKey(String1),
    AutomatedSnapshotRetentionPeriod: Schema_optionalKey(
      Schema_Number.check(Schema_isFinite()),
    ),
    ManualSnapshotRetentionPeriod: Schema_optionalKey(
      Schema_Number.check(Schema_isFinite()),
    ),
    PreferredMaintenanceWindow: Schema_optionalKey(String1),
    ClusterVersion: Schema_optionalKey(String1),
    AllowVersionUpgrade: Schema_optionalKey(Schema_Boolean),
    HsmClientCertificateIdentifier: Schema_optionalKey(String1),
    HsmConfigurationIdentifier: Schema_optionalKey(String1),
    NewClusterIdentifier: Schema_optionalKey(String1),
    PubliclyAccessible: Schema_optionalKey(Schema_Boolean),
    ElasticIp: Schema_optionalKey(String1),
    EnhancedVpcRouting: Schema_optionalKey(Schema_Boolean),
    MaintenanceTrackName: Schema_optionalKey(String1),
    Encrypted: Schema_optionalKey(Schema_Boolean),
    KmsKeyId: Schema_optionalKey(String1),
    AvailabilityZoneRelocation: Schema_optionalKey(Schema_Boolean),
    AvailabilityZone: Schema_optionalKey(String1),
    Port: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
    ManageMasterPassword: Schema_optionalKey(Schema_Boolean),
    MasterPasswordSecretKmsKeyId: Schema_optionalKey(String1),
    IpAddressType: Schema_optionalKey(String1),
    MultiAZ: Schema_optionalKey(Schema_Boolean),
    ExtraComputeForAutomaticOptimization: Schema_optionalKey(Schema_Boolean),
  }),
);

export type ModifyClusterMessage = typeof ModifyClusterMessage.Type;

export const ModifyClusterDbRevisionMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ClusterIdentifier: String1,
      RevisionTarget: String1,
    }),
);

export type ModifyClusterDbRevisionMessage =
  typeof ModifyClusterDbRevisionMessage.Type;

export const ModifyClusterIamRolesMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ClusterIdentifier: String1,
      AddIamRoles: Schema_optionalKey(
        awsXmlList(Schema_Array(String1), "IamRoleArn", true),
      ),
      RemoveIamRoles: Schema_optionalKey(
        awsXmlList(Schema_Array(String1), "IamRoleArn", true),
      ),
      DefaultIamRoleArn: Schema_optionalKey(String1),
    }),
);

export type ModifyClusterIamRolesMessage =
  typeof ModifyClusterIamRolesMessage.Type;

export const ModifyClusterMaintenanceMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ClusterIdentifier: String1,
      DeferMaintenance: Schema_optionalKey(Schema_Boolean),
      DeferMaintenanceIdentifier: Schema_optionalKey(String1),
      DeferMaintenanceStartTime: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      DeferMaintenanceEndTime: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      DeferMaintenanceDuration: Schema_optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
    }),
);

export type ModifyClusterMaintenanceMessage =
  typeof ModifyClusterMaintenanceMessage.Type;

export const ClusterParameterGroupNameMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        ParameterGroupName: Schema_optionalKey(String1),
        ParameterGroupStatus: Schema_optionalKey(String1),
      }),
    ),
  );

export type ClusterParameterGroupNameMessage =
  typeof ClusterParameterGroupNameMessage.Type;

export const ModifyClusterSnapshotMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SnapshotIdentifier: String1,
      ManualSnapshotRetentionPeriod: Schema_optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      Force: Schema_optionalKey(Schema_Boolean),
    }),
);

export type ModifyClusterSnapshotMessage =
  typeof ModifyClusterSnapshotMessage.Type;

export const ModifyClusterSnapshotScheduleMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ClusterIdentifier: String1,
      ScheduleIdentifier: Schema_optionalKey(String1),
      DisassociateSchedule: Schema_optionalKey(Schema_Boolean),
    }),
  );

export type ModifyClusterSnapshotScheduleMessage =
  typeof ModifyClusterSnapshotScheduleMessage.Type;

export const ModifyClusterSubnetGroupMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ClusterSubnetGroupName: String1,
      Description: Schema_optionalKey(String1),
      SubnetIds: awsXmlList(Schema_Array(String1), "SubnetIdentifier", true),
    }),
);

export type ModifyClusterSubnetGroupMessage =
  typeof ModifyClusterSubnetGroupMessage.Type;

export const ModifyEndpointAccessMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      EndpointName: String1,
      VpcSecurityGroupIds: Schema_optionalKey(
        awsXmlList(Schema_Array(String1), "VpcSecurityGroupId", true),
      ),
    }),
);

export type ModifyEndpointAccessMessage =
  typeof ModifyEndpointAccessMessage.Type;

export const ModifyEventSubscriptionMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SubscriptionName: String1,
      SnsTopicArn: Schema_optionalKey(String1),
      SourceType: Schema_optionalKey(String1),
      SourceIds: Schema_optionalKey(
        awsXmlList(Schema_Array(String1), "SourceId", true),
      ),
      EventCategories: Schema_optionalKey(
        awsXmlList(Schema_Array(String1), "EventCategory", true),
      ),
      Severity: Schema_optionalKey(String1),
      Enabled: Schema_optionalKey(Schema_Boolean),
    }),
);

export type ModifyEventSubscriptionMessage =
  typeof ModifyEventSubscriptionMessage.Type;

export const LakehouseConfiguration = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      ClusterIdentifier: Schema_optionalKey(String1),
      LakehouseIdcApplicationArn: Schema_optionalKey(String1),
      LakehouseRegistrationStatus: Schema_optionalKey(String1),
      CatalogArn: Schema_optionalKey(String1),
    }),
  ),
);

export type LakehouseConfiguration = typeof LakehouseConfiguration.Type;

export const ModifySnapshotCopyRetentionPeriodMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ClusterIdentifier: String1,
      RetentionPeriod: Schema_Number.check(Schema_isFinite()),
      Manual: Schema_optionalKey(Schema_Boolean),
    }),
  );

export type ModifySnapshotCopyRetentionPeriodMessage =
  typeof ModifySnapshotCopyRetentionPeriodMessage.Type;

export const ModifySnapshotScheduleMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ScheduleIdentifier: String1,
      ScheduleDefinitions: awsXmlList(
        Schema_Array(String1),
        "ScheduleDefinition",
        true,
      ),
    }),
);

export type ModifySnapshotScheduleMessage =
  typeof ModifySnapshotScheduleMessage.Type;

export const PauseClusterMessage1 = CancelResizeMessage;

export type PauseClusterMessage1 = typeof PauseClusterMessage1.Type;

export const PurchaseReservedNodeOfferingMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ReservedNodeOfferingId: String1,
      NodeCount: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
    }),
  );

export type PurchaseReservedNodeOfferingMessage =
  typeof PurchaseReservedNodeOfferingMessage.Type;

export const PutResourcePolicyMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: String1,
    Policy: String1,
  }),
);

export type PutResourcePolicyMessage = typeof PutResourcePolicyMessage.Type;

export const RebootClusterMessage = CancelResizeMessage;

export type RebootClusterMessage = typeof RebootClusterMessage.Type;

export const RejectDataShareMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DataShareArn: String1,
  }),
);

export type RejectDataShareMessage = typeof RejectDataShareMessage.Type;

export const ResizeClusterMessage1 = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterIdentifier: String1,
    ClusterType: Schema_optionalKey(String1),
    NodeType: Schema_optionalKey(String1),
    NumberOfNodes: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
    Classic: Schema_optionalKey(Schema_Boolean),
    ReservedNodeId: Schema_optionalKey(String1),
    TargetReservedNodeOfferingId: Schema_optionalKey(String1),
  }),
);

export type ResizeClusterMessage1 = typeof ResizeClusterMessage1.Type;

export const RestoreTableFromClusterSnapshotMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ClusterIdentifier: String1,
      SnapshotIdentifier: String1,
      SourceDatabaseName: String1,
      SourceSchemaName: Schema_optionalKey(String1),
      SourceTableName: String1,
      TargetDatabaseName: Schema_optionalKey(String1),
      TargetSchemaName: Schema_optionalKey(String1),
      NewTableName: String1,
      EnableCaseSensitiveIdentifier: Schema_optionalKey(Schema_Boolean),
    }),
  );

export type RestoreTableFromClusterSnapshotMessage =
  typeof RestoreTableFromClusterSnapshotMessage.Type;

export const ResumeClusterMessage1 = CancelResizeMessage;

export type ResumeClusterMessage1 = typeof ResumeClusterMessage1.Type;

export const RevokeClusterSecurityGroupIngressMessage =
  AuthorizeClusterSecurityGroupIngressMessage;

export type RevokeClusterSecurityGroupIngressMessage =
  typeof RevokeClusterSecurityGroupIngressMessage.Type;

export const RevokeEndpointAccessMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        ClusterIdentifier: Schema_optionalKey(String1),
        Account: Schema_optionalKey(String1),
        VpcIds: Schema_optionalKey(
          awsXmlList(Schema_Array(String1), "VpcIdentifier", true),
        ),
        Force: Schema_optionalKey(Schema_Boolean),
      }),
    ),
);

export type RevokeEndpointAccessMessage =
  typeof RevokeEndpointAccessMessage.Type;

export const RevokeSnapshotAccessMessage = AuthorizeSnapshotAccessMessage;

export type RevokeSnapshotAccessMessage =
  typeof RevokeSnapshotAccessMessage.Type;

export const RotateEncryptionKeyMessage = CancelResizeMessage;

export type RotateEncryptionKeyMessage = typeof RotateEncryptionKeyMessage.Type;

export const DeleteClusterSnapshotMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SnapshotIdentifier: String1,
      SnapshotClusterIdentifier: Schema_optionalKey(String1),
    }).annotate({ identifier: "DeleteClusterSnapshotMessage" }),
);

export type DeleteClusterSnapshotMessage =
  typeof DeleteClusterSnapshotMessage.Type;

export const SnapshotErrorMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      SnapshotIdentifier: Schema_optionalKey(String1),
      SnapshotClusterIdentifier: Schema_optionalKey(String1),
      FailureCode: Schema_optionalKey(String1),
      FailureReason: Schema_optionalKey(String1),
    }).annotate({ identifier: "SnapshotErrorMessage" }),
  ),
);

export type SnapshotErrorMessage = typeof SnapshotErrorMessage.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Key: Schema_optionalKey(String1),
      Value: Schema_optionalKey(String1),
    }).annotate({ identifier: "Tag" }),
  ),
);

export type Tag = typeof Tag.Type;

export const VpcSecurityGroupMembership = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      VpcSecurityGroupId: Schema_optionalKey(String1),
      Status: Schema_optionalKey(String1),
    }).annotate({ identifier: "VpcSecurityGroupMembership" }),
  ),
);

export type VpcSecurityGroupMembership = typeof VpcSecurityGroupMembership.Type;

export const EncryptionContextMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, String1).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(2147483647),
      ),
    ).annotate({
      identifier: "EncryptionContextMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type EncryptionContextMap = typeof EncryptionContextMap.Type;

export const IntegrationError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ErrorCode: String1,
    ErrorMessage: Schema_optionalKey(String1),
  }).annotate({ identifier: "IntegrationError" }),
);

export type IntegrationError = typeof IntegrationError.Type;

export const AuthorizedTokenIssuer = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      TrustedTokenIssuerArn: Schema_optionalKey(String1),
      AuthorizedAudiencesList: Schema_optionalKey(
        awsXmlList(Schema_Array(String1), "member", true),
      ),
    }).annotate({ identifier: "AuthorizedTokenIssuer" }),
  ),
);

export type AuthorizedTokenIssuer = typeof AuthorizedTokenIssuer.Type;

export const ClusterVersion = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      ClusterVersion: Schema_optionalKey(String1),
      ClusterParameterGroupFamily: Schema_optionalKey(String1),
      Description: Schema_optionalKey(String1),
    }).annotate({ identifier: "ClusterVersion" }),
  ),
);

export type ClusterVersion = typeof ClusterVersion.Type;

export const ResourcePolicy = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      ResourceArn: Schema_optionalKey(String1),
      Policy: Schema_optionalKey(String1),
    }).annotate({ identifier: "ResourcePolicy" }),
  ),
);

export type ResourcePolicy = typeof ResourcePolicy.Type;

export const RecurringCharge = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      RecurringChargeAmount: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      RecurringChargeFrequency: Schema_optionalKey(String1),
    }).annotate({ identifier: "RecurringCharge" }),
  ),
);

export type RecurringCharge = typeof RecurringCharge.Type;

export const AccountWithRestoreAccess = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      AccountId: Schema_optionalKey(String1),
      AccountAlias: Schema_optionalKey(String1),
    }).annotate({ identifier: "AccountWithRestoreAccess" }),
  ),
);

export type AccountWithRestoreAccess = typeof AccountWithRestoreAccess.Type;

export const ClusterSecurityGroupMembership = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        ClusterSecurityGroupName: Schema_optionalKey(String1),
        Status: Schema_optionalKey(String1),
      }).annotate({ identifier: "ClusterSecurityGroupMembership" }),
    ),
);

export type ClusterSecurityGroupMembership =
  typeof ClusterSecurityGroupMembership.Type;

export const PendingModifiedValues = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      MasterUserPassword: Schema_optionalKey(
        Schema_String.annotate({ format: "password" }),
      ),
      NodeType: Schema_optionalKey(String1),
      NumberOfNodes: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      ClusterType: Schema_optionalKey(String1),
      ClusterVersion: Schema_optionalKey(String1),
      AutomatedSnapshotRetentionPeriod: Schema_optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      ClusterIdentifier: Schema_optionalKey(String1),
      PubliclyAccessible: Schema_optionalKey(Schema_Boolean),
      EnhancedVpcRouting: Schema_optionalKey(Schema_Boolean),
      MaintenanceTrackName: Schema_optionalKey(String1),
      EncryptionType: Schema_optionalKey(String1),
    }).annotate({ identifier: "PendingModifiedValues" }),
  ),
);

export type PendingModifiedValues = typeof PendingModifiedValues.Type;

export const RestoreStatus = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Status: Schema_optionalKey(String1),
      CurrentRestoreRateInMegaBytesPerSecond: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      SnapshotSizeInMegaBytes: Schema_optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      ProgressInMegaBytes: Schema_optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      ElapsedTimeInSeconds: Schema_optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      EstimatedTimeToCompletionInSeconds: Schema_optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "RestoreStatus" }),
  ),
);

export type RestoreStatus = typeof RestoreStatus.Type;

export const DataTransferProgress = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Status: Schema_optionalKey(String1),
      CurrentRateInMegaBytesPerSecond: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      TotalDataInMegaBytes: Schema_optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      DataTransferredInMegaBytes: Schema_optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      EstimatedTimeToCompletionInSeconds: Schema_optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      ElapsedTimeInSeconds: Schema_optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "DataTransferProgress" }),
  ),
);

export type DataTransferProgress = typeof DataTransferProgress.Type;

export const HsmStatus = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      HsmClientCertificateIdentifier: Schema_optionalKey(String1),
      HsmConfigurationIdentifier: Schema_optionalKey(String1),
      Status: Schema_optionalKey(String1),
    }).annotate({ identifier: "HsmStatus" }),
  ),
);

export type HsmStatus = typeof HsmStatus.Type;

export const ClusterSnapshotCopyStatus = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      DestinationRegion: Schema_optionalKey(String1),
      RetentionPeriod: Schema_optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      ManualSnapshotRetentionPeriod: Schema_optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      SnapshotCopyGrantName: Schema_optionalKey(String1),
    }).annotate({ identifier: "ClusterSnapshotCopyStatus" }),
  ),
);

export type ClusterSnapshotCopyStatus = typeof ClusterSnapshotCopyStatus.Type;

export const ClusterNode = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      NodeRole: Schema_optionalKey(String1),
      PrivateIPAddress: Schema_optionalKey(String1),
      PublicIPAddress: Schema_optionalKey(String1),
    }).annotate({ identifier: "ClusterNode" }),
  ),
);

export type ClusterNode = typeof ClusterNode.Type;

export const ElasticIpStatus = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      ElasticIp: Schema_optionalKey(String1),
      Status: Schema_optionalKey(String1),
    }).annotate({ identifier: "ElasticIpStatus" }),
  ),
);

export type ElasticIpStatus = typeof ElasticIpStatus.Type;

export const ClusterIamRole = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      IamRoleArn: Schema_optionalKey(String1),
      ApplyStatus: Schema_optionalKey(String1),
    }).annotate({ identifier: "ClusterIamRole" }),
  ),
);

export type ClusterIamRole = typeof ClusterIamRole.Type;

export const DeferredMaintenanceWindow = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      DeferMaintenanceIdentifier: Schema_optionalKey(String1),
      DeferMaintenanceStartTime: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      DeferMaintenanceEndTime: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
    }).annotate({ identifier: "DeferredMaintenanceWindow" }),
  ),
);

export type DeferredMaintenanceWindow = typeof DeferredMaintenanceWindow.Type;

export const ResizeInfo = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      ResizeType: Schema_optionalKey(String1),
      AllowCancelResize: Schema_optionalKey(Schema_Boolean),
    }).annotate({ identifier: "ResizeInfo" }),
  ),
);

export type ResizeInfo = typeof ResizeInfo.Type;

export const NetworkInterface = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      NetworkInterfaceId: Schema_optionalKey(String1),
      SubnetId: Schema_optionalKey(String1),
      PrivateIpAddress: Schema_optionalKey(String1),
      AvailabilityZone: Schema_optionalKey(String1),
      Ipv6Address: Schema_optionalKey(String1),
    }).annotate({ identifier: "NetworkInterface" }),
  ),
);

export type NetworkInterface = typeof NetworkInterface.Type;

export const ResizeClusterMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterIdentifier: String1,
    ClusterType: Schema_optionalKey(String1),
    NodeType: Schema_optionalKey(String1),
    NumberOfNodes: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
    Classic: Schema_optionalKey(Schema_Boolean),
    ReservedNodeId: Schema_optionalKey(String1),
    TargetReservedNodeOfferingId: Schema_optionalKey(String1),
  }).annotate({ identifier: "ResizeClusterMessage" }),
);

export type ResizeClusterMessage = typeof ResizeClusterMessage.Type;

export const PauseClusterMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterIdentifier: String1,
  }).annotate({ identifier: "PauseClusterMessage" }),
);

export type PauseClusterMessage = typeof PauseClusterMessage.Type;

export const ResumeClusterMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterIdentifier: String1,
  }).annotate({ identifier: "ResumeClusterMessage" }),
);

export type ResumeClusterMessage = typeof ResumeClusterMessage.Type;

export const ServerlessIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NamespaceIdentifier: String1,
    WorkgroupIdentifier: String1,
  }).annotate({ identifier: "ServerlessIdentifier" }),
);

export type ServerlessIdentifier = typeof ServerlessIdentifier.Type;

export const ProvisionedIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterIdentifier: String1,
  }).annotate({ identifier: "ProvisionedIdentifier" }),
);

export type ProvisionedIdentifier = typeof ProvisionedIdentifier.Type;

export const AttributeValueTarget = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      AttributeValue: Schema_optionalKey(String1),
    }).annotate({ identifier: "AttributeValueTarget" }),
  ),
);

export type AttributeValueTarget = typeof AttributeValueTarget.Type;

export const RevisionTarget = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      DatabaseRevision: Schema_optionalKey(String1),
      Description: Schema_optionalKey(String1),
      DatabaseRevisionReleaseDate: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
    }).annotate({ identifier: "RevisionTarget" }),
  ),
);

export type RevisionTarget = typeof RevisionTarget.Type;

export const CertificateAssociation = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      CustomDomainName: Schema_optionalKey(String1),
      ClusterIdentifier: Schema_optionalKey(String1),
    }).annotate({ identifier: "CertificateAssociation" }),
  ),
);

export type CertificateAssociation = typeof CertificateAssociation.Type;

export const EventInfoMap = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      EventId: Schema_optionalKey(String1),
      EventCategories: Schema_optionalKey(
        awsXmlList(Schema_Array(String1), "EventCategory", true),
      ),
      EventDescription: Schema_optionalKey(String1),
      Severity: Schema_optionalKey(String1),
    }).annotate({ identifier: "EventInfoMap" }),
  ),
);

export type EventInfoMap = typeof EventInfoMap.Type;

export const S3TableLastIngestionTimeMap = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(Schema_String, String1).check(
      Schema_isPropertyNames(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2147483647),
        ),
      ).annotate({
        identifier: "S3TableLastIngestionTimeMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type S3TableLastIngestionTimeMap =
  typeof S3TableLastIngestionTimeMap.Type;

export const ReferenceLink = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Text: Schema_optionalKey(String1),
      Link: Schema_optionalKey(String1),
    }).annotate({ identifier: "ReferenceLink" }),
  ),
);

export type ReferenceLink = typeof ReferenceLink.Type;

export const ClusterParameterStatus = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      ParameterName: Schema_optionalKey(String1),
      ParameterApplyStatus: Schema_optionalKey(String1),
      ParameterApplyErrorDescription: Schema_optionalKey(String1),
    }).annotate({ identifier: "ClusterParameterStatus" }),
  ),
);

export type ClusterParameterStatus = typeof ClusterParameterStatus.Type;

export const SupportedOperation = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      OperationName: Schema_optionalKey(String1),
    }).annotate({ identifier: "SupportedOperation" }),
  ),
);

export type SupportedOperation = typeof SupportedOperation.Type;

export const SupportedPlatform = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Name: Schema_optionalKey(String1),
    }).annotate({ identifier: "SupportedPlatform" }),
  ),
);

export type SupportedPlatform = typeof SupportedPlatform.Type;

export const PartnerIntegrationInputMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AccountId: PartnerIntegrationAccountId,
      ClusterIdentifier: PartnerIntegrationClusterIdentifier,
      DatabaseName: PartnerIntegrationDatabaseName,
      PartnerName: PartnerIntegrationPartnerName,
    }),
);

export type PartnerIntegrationInputMessage =
  typeof PartnerIntegrationInputMessage.Type;

export const PartnerIntegrationOutputMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        DatabaseName: Schema_optionalKey(PartnerIntegrationDatabaseName),
        PartnerName: Schema_optionalKey(PartnerIntegrationPartnerName),
      }),
    ),
);

export type PartnerIntegrationOutputMessage =
  typeof PartnerIntegrationOutputMessage.Type;

export const DescribePartnersInputMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AccountId: PartnerIntegrationAccountId,
      ClusterIdentifier: PartnerIntegrationClusterIdentifier,
      DatabaseName: Schema_optionalKey(PartnerIntegrationDatabaseName),
      PartnerName: Schema_optionalKey(PartnerIntegrationPartnerName),
    }),
);

export type DescribePartnersInputMessage =
  typeof DescribePartnersInputMessage.Type;

export const EndpointAuthorization1 = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Grantor: Schema_optionalKey(String1),
      Grantee: Schema_optionalKey(String1),
      ClusterIdentifier: Schema_optionalKey(String1),
      AuthorizeTime: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      ClusterStatus: Schema_optionalKey(String1),
      Status: Schema_optionalKey(AuthorizationStatus),
      AllowedAllVPCs: Schema_optionalKey(Schema_Boolean),
      AllowedVPCs: Schema_optionalKey(
        awsXmlList(Schema_Array(String1), "VpcIdentifier", true),
      ),
      EndpointCount: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
    }),
  ),
);

export type EndpointAuthorization1 = typeof EndpointAuthorization1.Type;

export const EndpointAuthorization = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Grantor: Schema_optionalKey(String1),
      Grantee: Schema_optionalKey(String1),
      ClusterIdentifier: Schema_optionalKey(String1),
      AuthorizeTime: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      ClusterStatus: Schema_optionalKey(String1),
      Status: Schema_optionalKey(AuthorizationStatus),
      AllowedAllVPCs: Schema_optionalKey(Schema_Boolean),
      AllowedVPCs: Schema_optionalKey(
        awsXmlList(Schema_Array(String1), "VpcIdentifier", true),
      ),
      EndpointCount: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
    }).annotate({ identifier: "EndpointAuthorization" }),
  ),
);

export type EndpointAuthorization = typeof EndpointAuthorization.Type;

export const CreateAuthenticationProfileMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AuthenticationProfileName: AuthenticationProfileNameString,
      AuthenticationProfileContent: String1,
    }),
  );

export type CreateAuthenticationProfileMessage =
  typeof CreateAuthenticationProfileMessage.Type;

export const CreateAuthenticationProfileResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        AuthenticationProfileName: Schema_optionalKey(
          AuthenticationProfileNameString,
        ),
        AuthenticationProfileContent: Schema_optionalKey(String1),
      }),
    ),
  );

export type CreateAuthenticationProfileResult =
  typeof CreateAuthenticationProfileResult.Type;

export const DeleteAuthenticationProfileMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AuthenticationProfileName: AuthenticationProfileNameString,
    }),
  );

export type DeleteAuthenticationProfileMessage =
  typeof DeleteAuthenticationProfileMessage.Type;

export const DeleteAuthenticationProfileResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        AuthenticationProfileName: Schema_optionalKey(
          AuthenticationProfileNameString,
        ),
      }),
    ),
  );

export type DeleteAuthenticationProfileResult =
  typeof DeleteAuthenticationProfileResult.Type;

export const DescribeAuthenticationProfilesMessage =
  DeleteAuthenticationProfileResult;

export type DescribeAuthenticationProfilesMessage =
  typeof DescribeAuthenticationProfilesMessage.Type;

export const ModifyAuthenticationProfileMessage =
  CreateAuthenticationProfileMessage;

export type ModifyAuthenticationProfileMessage =
  typeof ModifyAuthenticationProfileMessage.Type;

export const ModifyAuthenticationProfileResult =
  CreateAuthenticationProfileResult;

export type ModifyAuthenticationProfileResult =
  typeof ModifyAuthenticationProfileResult.Type;

export const AuthenticationProfile = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      AuthenticationProfileName: Schema_optionalKey(
        AuthenticationProfileNameString,
      ),
      AuthenticationProfileContent: Schema_optionalKey(String1),
    }).annotate({ identifier: "AuthenticationProfile" }),
  ),
);

export type AuthenticationProfile = typeof AuthenticationProfile.Type;

export const ModifyAquaInputMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterIdentifier: String1,
    AquaConfigurationStatus: Schema_optionalKey(AquaConfigurationStatus),
  }),
);

export type ModifyAquaInputMessage = typeof ModifyAquaInputMessage.Type;

export const RestoreFromClusterSnapshotMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ClusterIdentifier: String1,
      SnapshotIdentifier: Schema_optionalKey(String1),
      SnapshotArn: Schema_optionalKey(String1),
      SnapshotClusterIdentifier: Schema_optionalKey(String1),
      Port: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      AvailabilityZone: Schema_optionalKey(String1),
      AllowVersionUpgrade: Schema_optionalKey(Schema_Boolean),
      ClusterSubnetGroupName: Schema_optionalKey(String1),
      PubliclyAccessible: Schema_optionalKey(Schema_Boolean),
      OwnerAccount: Schema_optionalKey(String1),
      HsmClientCertificateIdentifier: Schema_optionalKey(String1),
      HsmConfigurationIdentifier: Schema_optionalKey(String1),
      ElasticIp: Schema_optionalKey(String1),
      ClusterParameterGroupName: Schema_optionalKey(String1),
      ClusterSecurityGroups: Schema_optionalKey(
        awsXmlList(Schema_Array(String1), "ClusterSecurityGroupName", true),
      ),
      VpcSecurityGroupIds: Schema_optionalKey(
        awsXmlList(Schema_Array(String1), "VpcSecurityGroupId", true),
      ),
      PreferredMaintenanceWindow: Schema_optionalKey(String1),
      AutomatedSnapshotRetentionPeriod: Schema_optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      ManualSnapshotRetentionPeriod: Schema_optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      KmsKeyId: Schema_optionalKey(String1),
      NodeType: Schema_optionalKey(String1),
      EnhancedVpcRouting: Schema_optionalKey(Schema_Boolean),
      AdditionalInfo: Schema_optionalKey(String1),
      IamRoles: Schema_optionalKey(
        awsXmlList(Schema_Array(String1), "IamRoleArn", true),
      ),
      MaintenanceTrackName: Schema_optionalKey(String1),
      SnapshotScheduleIdentifier: Schema_optionalKey(String1),
      NumberOfNodes: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      AvailabilityZoneRelocation: Schema_optionalKey(Schema_Boolean),
      AquaConfigurationStatus: Schema_optionalKey(AquaConfigurationStatus),
      DefaultIamRoleArn: Schema_optionalKey(String1),
      ReservedNodeId: Schema_optionalKey(String1),
      TargetReservedNodeOfferingId: Schema_optionalKey(String1),
      Encrypted: Schema_optionalKey(Schema_Boolean),
      ManageMasterPassword: Schema_optionalKey(Schema_Boolean),
      MasterPasswordSecretKmsKeyId: Schema_optionalKey(String1),
      IpAddressType: Schema_optionalKey(String1),
      MultiAZ: Schema_optionalKey(Schema_Boolean),
      CatalogName: Schema_optionalKey(CatalogNameString),
      RedshiftIdcApplicationArn: Schema_optionalKey(String1),
    }),
  );

export type RestoreFromClusterSnapshotMessage =
  typeof RestoreFromClusterSnapshotMessage.Type;

export const DeleteCustomDomainAssociationMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ClusterIdentifier: String1,
      CustomDomainName: CustomDomainNameString,
    }),
  );

export type DeleteCustomDomainAssociationMessage =
  typeof DeleteCustomDomainAssociationMessage.Type;

export const CreateCustomDomainAssociationMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CustomDomainName: CustomDomainNameString,
      CustomDomainCertificateArn: CustomDomainCertificateArnString,
      ClusterIdentifier: String1,
    }),
  );

export type CreateCustomDomainAssociationMessage =
  typeof CreateCustomDomainAssociationMessage.Type;

export const CreateCustomDomainAssociationResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        CustomDomainName: Schema_optionalKey(CustomDomainNameString),
        CustomDomainCertificateArn: Schema_optionalKey(
          CustomDomainCertificateArnString,
        ),
        ClusterIdentifier: Schema_optionalKey(String1),
        CustomDomainCertExpiryTime: Schema_optionalKey(String1),
      }),
    ),
  );

export type CreateCustomDomainAssociationResult =
  typeof CreateCustomDomainAssociationResult.Type;

export const DescribeCustomDomainAssociationsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        CustomDomainName: Schema_optionalKey(CustomDomainNameString),
        CustomDomainCertificateArn: Schema_optionalKey(
          CustomDomainCertificateArnString,
        ),
        MaxRecords: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: Schema_optionalKey(String1),
      }),
    ),
  );

export type DescribeCustomDomainAssociationsMessage =
  typeof DescribeCustomDomainAssociationsMessage.Type;

export const ModifyCustomDomainAssociationMessage =
  CreateCustomDomainAssociationMessage;

export type ModifyCustomDomainAssociationMessage =
  typeof ModifyCustomDomainAssociationMessage.Type;

export const ModifyCustomDomainAssociationResult =
  CreateCustomDomainAssociationResult;

export type ModifyCustomDomainAssociationResult =
  typeof ModifyCustomDomainAssociationResult.Type;

export const DeleteIntegrationMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IntegrationArn: IntegrationArn,
  }),
);

export type DeleteIntegrationMessage = typeof DeleteIntegrationMessage.Type;

export const ModifyIntegrationMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IntegrationArn: IntegrationArn,
    Description: Schema_optionalKey(IntegrationDescription),
    IntegrationName: Schema_optionalKey(IntegrationName),
  }),
);

export type ModifyIntegrationMessage = typeof ModifyIntegrationMessage.Type;

export const ModifyQev2IdcApplicationMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Qev2IdcApplicationArn: String1,
      IdcDisplayName: Schema_optionalKey(IdcDisplayNameString),
    }),
);

export type ModifyQev2IdcApplicationMessage =
  typeof ModifyQev2IdcApplicationMessage.Type;

export const DescribeUsageLimitsMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      UsageLimitId: Schema_optionalKey(String1),
      ClusterIdentifier: Schema_optionalKey(String1),
      FeatureType: Schema_optionalKey(UsageLimitFeatureType),
      MaxRecords: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      Marker: Schema_optionalKey(String1),
      TagKeys: Schema_optionalKey(
        awsXmlList(Schema_Array(String1), "TagKey", true),
      ),
      TagValues: Schema_optionalKey(
        awsXmlList(Schema_Array(String1), "TagValue", true),
      ),
    }),
  ),
);

export type DescribeUsageLimitsMessage = typeof DescribeUsageLimitsMessage.Type;

export const ModifyUsageLimitMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    UsageLimitId: String1,
    Amount: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
    BreachAction: Schema_optionalKey(UsageLimitBreachAction),
  }),
);

export type ModifyUsageLimitMessage = typeof ModifyUsageLimitMessage.Type;

export const DeregisterNamespaceOutputMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        Status: Schema_optionalKey(NamespaceRegistrationStatus),
      }),
    ),
  );

export type DeregisterNamespaceOutputMessage =
  typeof DeregisterNamespaceOutputMessage.Type;

export const RegisterNamespaceOutputMessage = DeregisterNamespaceOutputMessage;

export type RegisterNamespaceOutputMessage =
  typeof RegisterNamespaceOutputMessage.Type;

export const DescribeDataSharesForConsumerMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        ConsumerArn: Schema_optionalKey(String1),
        Status: Schema_optionalKey(DataShareStatusForConsumer),
        MaxRecords: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: Schema_optionalKey(String1),
      }),
    ),
  );

export type DescribeDataSharesForConsumerMessage =
  typeof DescribeDataSharesForConsumerMessage.Type;

export const DescribeDataSharesForProducerMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        ProducerArn: Schema_optionalKey(String1),
        Status: Schema_optionalKey(DataShareStatusForProducer),
        MaxRecords: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: Schema_optionalKey(String1),
      }),
    ),
  );

export type DescribeDataSharesForProducerMessage =
  typeof DescribeDataSharesForProducerMessage.Type;

export const DescribeEventsMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      SourceIdentifier: Schema_optionalKey(String1),
      SourceType: Schema_optionalKey(SourceType),
      StartTime: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      EndTime: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      Duration: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      MaxRecords: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      Marker: Schema_optionalKey(String1),
    }),
  ),
);

export type DescribeEventsMessage = typeof DescribeEventsMessage.Type;

export const Event = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      SourceIdentifier: Schema_optionalKey(String1),
      SourceType: Schema_optionalKey(SourceType),
      Message: Schema_optionalKey(String1),
      EventCategories: Schema_optionalKey(
        awsXmlList(Schema_Array(String1), "EventCategory", true),
      ),
      Severity: Schema_optionalKey(String1),
      Date: Schema_optionalKey(Schema_String.annotate({ format: "date-time" })),
      EventId: Schema_optionalKey(String1),
    }).annotate({ identifier: "Event" }),
  ),
);

export type Event = typeof Event.Type;

export const DescribeInboundIntegrationsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        IntegrationArn: Schema_optionalKey(InboundIntegrationArn),
        TargetArn: Schema_optionalKey(TargetArn),
        MaxRecords: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: Schema_optionalKey(String1),
      }),
    ),
  );

export type DescribeInboundIntegrationsMessage =
  typeof DescribeInboundIntegrationsMessage.Type;

export const DisableLoggingMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterIdentifier: String1,
    LogDestinationType: Schema_optionalKey(LogDestinationType),
    LogExports: Schema_optionalKey(
      awsXmlList(Schema_Array(String1), "member", true),
    ),
  }),
);

export type DisableLoggingMessage = typeof DisableLoggingMessage.Type;

export const EnableLoggingMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterIdentifier: String1,
    BucketName: Schema_optionalKey(String1),
    S3KeyPrefix: Schema_optionalKey(S3KeyPrefixValue),
    LogDestinationType: Schema_optionalKey(LogDestinationType),
    LogExports: Schema_optionalKey(
      awsXmlList(Schema_Array(String1), "member", true),
    ),
    S3TableKmsKeyId: Schema_optionalKey(String1),
    S3TableGranularity: Schema_optionalKey(String1),
  }),
);

export type EnableLoggingMessage = typeof EnableLoggingMessage.Type;

export const GetReservedNodeExchangeConfigurationOptionsInputMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ActionType: ReservedNodeExchangeActionType,
      ClusterIdentifier: Schema_optionalKey(String1),
      SnapshotIdentifier: Schema_optionalKey(String1),
      MaxRecords: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      Marker: Schema_optionalKey(String1),
    }),
  );

export type GetReservedNodeExchangeConfigurationOptionsInputMessage =
  typeof GetReservedNodeExchangeConfigurationOptionsInputMessage.Type;

export const ModifyLakehouseConfigurationMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ClusterIdentifier: String1,
      LakehouseRegistration: Schema_optionalKey(LakehouseRegistration),
      CatalogName: Schema_optionalKey(CatalogNameString),
      LakehouseIdcRegistration: Schema_optionalKey(LakehouseIdcRegistration),
      LakehouseIdcApplicationArn: Schema_optionalKey(String1),
      DryRun: Schema_optionalKey(Schema_Boolean),
    }),
  );

export type ModifyLakehouseConfigurationMessage =
  typeof ModifyLakehouseConfigurationMessage.Type;

export const UpdatePartnerStatusInputMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AccountId: PartnerIntegrationAccountId,
      ClusterIdentifier: PartnerIntegrationClusterIdentifier,
      DatabaseName: PartnerIntegrationDatabaseName,
      PartnerName: PartnerIntegrationPartnerName,
      Status: PartnerIntegrationStatus,
      StatusMessage: Schema_optionalKey(PartnerIntegrationStatusMessage),
    }),
);

export type UpdatePartnerStatusInputMessage =
  typeof UpdatePartnerStatusInputMessage.Type;

export const PartnerIntegrationInfo = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      DatabaseName: Schema_optionalKey(PartnerIntegrationDatabaseName),
      PartnerName: Schema_optionalKey(PartnerIntegrationPartnerName),
      Status: Schema_optionalKey(PartnerIntegrationStatus),
      StatusMessage: Schema_optionalKey(PartnerIntegrationStatusMessage),
      CreatedAt: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      UpdatedAt: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
    }).annotate({ identifier: "PartnerIntegrationInfo" }),
  ),
);

export type PartnerIntegrationInfo = typeof PartnerIntegrationInfo.Type;

export const DataShareAssociation = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      ConsumerIdentifier: Schema_optionalKey(String1),
      Status: Schema_optionalKey(DataShareStatus),
      ConsumerRegion: Schema_optionalKey(String1),
      CreatedDate: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      StatusChangeDate: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      ProducerAllowedWrites: Schema_optionalKey(Schema_Boolean),
      ConsumerAcceptedWrites: Schema_optionalKey(Schema_Boolean),
    }).annotate({ identifier: "DataShareAssociation" }),
  ),
);

export type DataShareAssociation = typeof DataShareAssociation.Type;

export const ClusterAssociatedToSchedule = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        ClusterIdentifier: Schema_optionalKey(String1),
        ScheduleAssociationState: Schema_optionalKey(ScheduleState),
      }).annotate({ identifier: "ClusterAssociatedToSchedule" }),
    ),
);

export type ClusterAssociatedToSchedule =
  typeof ClusterAssociatedToSchedule.Type;

export const Parameter = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      ParameterName: Schema_optionalKey(String1),
      ParameterValue: Schema_optionalKey(String1),
      Description: Schema_optionalKey(String1),
      Source: Schema_optionalKey(String1),
      DataType: Schema_optionalKey(String1),
      AllowedValues: Schema_optionalKey(String1),
      ApplyType: Schema_optionalKey(ParameterApplyType),
      IsModifiable: Schema_optionalKey(Schema_Boolean),
      MinimumEngineVersion: Schema_optionalKey(String1),
    }).annotate({ identifier: "Parameter" }),
  ),
);

export type Parameter = typeof Parameter.Type;

export const SnapshotSortingEntity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Attribute: SnapshotAttributeToSortBy,
    SortOrder: Schema_optionalKey(SortByOrder),
  }).annotate({ identifier: "SnapshotSortingEntity" }),
);

export type SnapshotSortingEntity = typeof SnapshotSortingEntity.Type;

export const DescribeIntegrationsFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: DescribeIntegrationsFilterName,
    Values: awsXmlList(Schema_Array(String1), "Value", true),
  }).annotate({ identifier: "DescribeIntegrationsFilter" }),
);

export type DescribeIntegrationsFilter = typeof DescribeIntegrationsFilter.Type;

export const NodeConfigurationOptionsFilter = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        Name: Schema_optionalKey(NodeConfigurationOptionsFilterName),
        Operator: Schema_optionalKey(OperatorType),
        Values: Schema_optionalKey(
          awsXmlList(Schema_Array(String1), "item", true),
        ),
      }).annotate({ identifier: "NodeConfigurationOptionsFilter" }),
      {
        Values: "Value",
      },
    ),
);

export type NodeConfigurationOptionsFilter =
  typeof NodeConfigurationOptionsFilter.Type;

export const NodeConfigurationOption = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      NodeType: Schema_optionalKey(String1),
      NumberOfNodes: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      EstimatedDiskUtilizationPercent: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      Mode: Schema_optionalKey(Mode),
    }).annotate({ identifier: "NodeConfigurationOption" }),
  ),
);

export type NodeConfigurationOption = typeof NodeConfigurationOption.Type;

export const ReservedNodeExchangeStatus = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      ReservedNodeExchangeRequestId: Schema_optionalKey(String1),
      Status: Schema_optionalKey(ReservedNodeExchangeStatusType),
      RequestTime: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      SourceReservedNodeId: Schema_optionalKey(String1),
      SourceReservedNodeType: Schema_optionalKey(String1),
      SourceReservedNodeCount: Schema_optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      TargetReservedNodeOfferingId: Schema_optionalKey(String1),
      TargetReservedNodeType: Schema_optionalKey(String1),
      TargetReservedNodeCount: Schema_optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "ReservedNodeExchangeStatus" }),
  ),
);

export type ReservedNodeExchangeStatus = typeof ReservedNodeExchangeStatus.Type;

export const ScheduledActionFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: ScheduledActionFilterName,
    Values: awsXmlList(Schema_Array(String1), "item", true),
  }).annotate({ identifier: "ScheduledActionFilter" }),
);

export type ScheduledActionFilter = typeof ScheduledActionFilter.Type;

export const TableRestoreStatus = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      TableRestoreRequestId: Schema_optionalKey(String1),
      Status: Schema_optionalKey(TableRestoreStatusType),
      Message: Schema_optionalKey(String1),
      RequestTime: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      ProgressInMegaBytes: Schema_optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      TotalDataInMegaBytes: Schema_optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      ClusterIdentifier: Schema_optionalKey(String1),
      SnapshotIdentifier: Schema_optionalKey(String1),
      SourceDatabaseName: Schema_optionalKey(String1),
      SourceSchemaName: Schema_optionalKey(String1),
      SourceTableName: Schema_optionalKey(String1),
      TargetDatabaseName: Schema_optionalKey(String1),
      TargetSchemaName: Schema_optionalKey(String1),
      NewTableName: Schema_optionalKey(String1),
    }).annotate({ identifier: "TableRestoreStatus" }),
  ),
);

export type TableRestoreStatus = typeof TableRestoreStatus.Type;

export const AquaConfiguration = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      AquaStatus: Schema_optionalKey(AquaStatus),
      AquaConfigurationStatus: Schema_optionalKey(AquaConfigurationStatus),
    }).annotate({ identifier: "AquaConfiguration" }),
  ),
);

export type AquaConfiguration = typeof AquaConfiguration.Type;

export const RecommendedAction = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Text: Schema_optionalKey(String1),
      Database: Schema_optionalKey(String1),
      Command: Schema_optionalKey(String1),
      Type: Schema_optionalKey(RecommendedActionType),
    }).annotate({ identifier: "RecommendedAction" }),
  ),
);

export type RecommendedAction = typeof RecommendedAction.Type;

export const LakeFormationQuery = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Authorization: ServiceAuthorization,
  }).annotate({ identifier: "LakeFormationQuery" }),
);

export type LakeFormationQuery = typeof LakeFormationQuery.Type;

export const ReadWriteAccess = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Authorization: ServiceAuthorization,
  }).annotate({ identifier: "ReadWriteAccess" }),
);

export type ReadWriteAccess = typeof ReadWriteAccess.Type;

export const Connect = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Authorization: ServiceAuthorization,
  }).annotate({ identifier: "Connect" }),
);

export type Connect = typeof Connect.Type;

export const BatchDeleteClusterSnapshotsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Identifiers: awsXmlList(
        Schema_Array(DeleteClusterSnapshotMessage),
        "DeleteClusterSnapshotMessage",
        true,
      ),
    }),
  );

export type BatchDeleteClusterSnapshotsRequest =
  typeof BatchDeleteClusterSnapshotsRequest.Type;

export const BatchDeleteClusterSnapshotsResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        Resources: Schema_optionalKey(
          awsXmlList(Schema_Array(String1), "String", true),
        ),
        Errors: Schema_optionalKey(
          awsXmlList(
            Schema_Array(SnapshotErrorMessage),
            "SnapshotErrorMessage",
            true,
          ),
        ),
      }),
    ),
  );

export type BatchDeleteClusterSnapshotsResult =
  typeof BatchDeleteClusterSnapshotsResult.Type;

export const BatchModifyClusterSnapshotsOutputMessage =
  BatchDeleteClusterSnapshotsResult;

export type BatchModifyClusterSnapshotsOutputMessage =
  typeof BatchModifyClusterSnapshotsOutputMessage.Type;

export const CreateClusterMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DBName: Schema_optionalKey(String1),
    ClusterIdentifier: String1,
    ClusterType: Schema_optionalKey(String1),
    NodeType: String1,
    MasterUsername: String1,
    MasterUserPassword: Schema_optionalKey(
      Schema_String.annotate({ format: "password" }),
    ),
    ClusterSecurityGroups: Schema_optionalKey(
      awsXmlList(Schema_Array(String1), "ClusterSecurityGroupName", true),
    ),
    VpcSecurityGroupIds: Schema_optionalKey(
      awsXmlList(Schema_Array(String1), "VpcSecurityGroupId", true),
    ),
    ClusterSubnetGroupName: Schema_optionalKey(String1),
    AvailabilityZone: Schema_optionalKey(String1),
    PreferredMaintenanceWindow: Schema_optionalKey(String1),
    ClusterParameterGroupName: Schema_optionalKey(String1),
    AutomatedSnapshotRetentionPeriod: Schema_optionalKey(
      Schema_Number.check(Schema_isFinite()),
    ),
    ManualSnapshotRetentionPeriod: Schema_optionalKey(
      Schema_Number.check(Schema_isFinite()),
    ),
    Port: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
    ClusterVersion: Schema_optionalKey(String1),
    AllowVersionUpgrade: Schema_optionalKey(Schema_Boolean),
    NumberOfNodes: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
    PubliclyAccessible: Schema_optionalKey(Schema_Boolean),
    Encrypted: Schema_optionalKey(Schema_Boolean),
    HsmClientCertificateIdentifier: Schema_optionalKey(String1),
    HsmConfigurationIdentifier: Schema_optionalKey(String1),
    ElasticIp: Schema_optionalKey(String1),
    Tags: Schema_optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    KmsKeyId: Schema_optionalKey(String1),
    EnhancedVpcRouting: Schema_optionalKey(Schema_Boolean),
    AdditionalInfo: Schema_optionalKey(String1),
    IamRoles: Schema_optionalKey(
      awsXmlList(Schema_Array(String1), "IamRoleArn", true),
    ),
    MaintenanceTrackName: Schema_optionalKey(String1),
    SnapshotScheduleIdentifier: Schema_optionalKey(String1),
    AvailabilityZoneRelocation: Schema_optionalKey(Schema_Boolean),
    AquaConfigurationStatus: Schema_optionalKey(AquaConfigurationStatus),
    DefaultIamRoleArn: Schema_optionalKey(String1),
    LoadSampleData: Schema_optionalKey(String1),
    ManageMasterPassword: Schema_optionalKey(Schema_Boolean),
    MasterPasswordSecretKmsKeyId: Schema_optionalKey(String1),
    IpAddressType: Schema_optionalKey(String1),
    MultiAZ: Schema_optionalKey(Schema_Boolean),
    RedshiftIdcApplicationArn: Schema_optionalKey(String1),
    CatalogName: Schema_optionalKey(CatalogNameString),
    ExtraComputeForAutomaticOptimization: Schema_optionalKey(Schema_Boolean),
  }),
);

export type CreateClusterMessage = typeof CreateClusterMessage.Type;

export const CreateClusterParameterGroupMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ParameterGroupName: String1,
      ParameterGroupFamily: String1,
      Description: String1,
      Tags: Schema_optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }),
  );

export type CreateClusterParameterGroupMessage =
  typeof CreateClusterParameterGroupMessage.Type;

export const CreateClusterSecurityGroupMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ClusterSecurityGroupName: String1,
      Description: String1,
      Tags: Schema_optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }),
  );

export type CreateClusterSecurityGroupMessage =
  typeof CreateClusterSecurityGroupMessage.Type;

export const CreateClusterSnapshotMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SnapshotIdentifier: String1,
      ClusterIdentifier: String1,
      ManualSnapshotRetentionPeriod: Schema_optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      Tags: Schema_optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }),
);

export type CreateClusterSnapshotMessage =
  typeof CreateClusterSnapshotMessage.Type;

export const CreateClusterSubnetGroupMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ClusterSubnetGroupName: String1,
      Description: String1,
      SubnetIds: awsXmlList(Schema_Array(String1), "SubnetIdentifier", true),
      Tags: Schema_optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }),
);

export type CreateClusterSubnetGroupMessage =
  typeof CreateClusterSubnetGroupMessage.Type;

export const CreateEventSubscriptionMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SubscriptionName: String1,
      SnsTopicArn: String1,
      SourceType: Schema_optionalKey(String1),
      SourceIds: Schema_optionalKey(
        awsXmlList(Schema_Array(String1), "SourceId", true),
      ),
      EventCategories: Schema_optionalKey(
        awsXmlList(Schema_Array(String1), "EventCategory", true),
      ),
      Severity: Schema_optionalKey(String1),
      Enabled: Schema_optionalKey(Schema_Boolean),
      Tags: Schema_optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }),
);

export type CreateEventSubscriptionMessage =
  typeof CreateEventSubscriptionMessage.Type;

export const CreateHsmClientCertificateMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      HsmClientCertificateIdentifier: String1,
      Tags: Schema_optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }),
  );

export type CreateHsmClientCertificateMessage =
  typeof CreateHsmClientCertificateMessage.Type;

export const CreateHsmConfigurationMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      HsmConfigurationIdentifier: String1,
      Description: String1,
      HsmIpAddress: String1,
      HsmPartitionName: String1,
      HsmPartitionPassword: String1,
      HsmServerPublicCertificate: String1,
      Tags: Schema_optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }),
);

export type CreateHsmConfigurationMessage =
  typeof CreateHsmConfigurationMessage.Type;

export const CreateQev2IdcApplicationMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      IdcInstanceArn: String1,
      Qev2IdcApplicationName: Qev2IdcApplicationName,
      IdcDisplayName: IdcDisplayNameString,
      Tags: Schema_optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }),
);

export type CreateQev2IdcApplicationMessage =
  typeof CreateQev2IdcApplicationMessage.Type;

export const CreateSnapshotCopyGrantMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SnapshotCopyGrantName: String1,
      KmsKeyId: Schema_optionalKey(String1),
      Tags: Schema_optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }),
);

export type CreateSnapshotCopyGrantMessage =
  typeof CreateSnapshotCopyGrantMessage.Type;

export const CreateSnapshotScheduleMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        ScheduleDefinitions: Schema_optionalKey(
          awsXmlList(Schema_Array(String1), "ScheduleDefinition", true),
        ),
        ScheduleIdentifier: Schema_optionalKey(String1),
        ScheduleDescription: Schema_optionalKey(String1),
        Tags: Schema_optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
        DryRun: Schema_optionalKey(Schema_Boolean),
        NextInvocations: Schema_optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
      }),
    ),
);

export type CreateSnapshotScheduleMessage =
  typeof CreateSnapshotScheduleMessage.Type;

export const CreateTagsMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceName: String1,
    Tags: awsXmlList(Schema_Array(Tag), "Tag", true),
  }),
);

export type CreateTagsMessage = typeof CreateTagsMessage.Type;

export const CreateUsageLimitMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterIdentifier: String1,
    FeatureType: UsageLimitFeatureType,
    LimitType: UsageLimitLimitType,
    Amount: Schema_Number.check(Schema_isFinite()),
    Period: Schema_optionalKey(UsageLimitPeriod),
    BreachAction: Schema_optionalKey(UsageLimitBreachAction),
    Tags: Schema_optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
  }),
);

export type CreateUsageLimitMessage = typeof CreateUsageLimitMessage.Type;

export const UsageLimit1 = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      UsageLimitId: Schema_optionalKey(String1),
      ClusterIdentifier: Schema_optionalKey(String1),
      FeatureType: Schema_optionalKey(UsageLimitFeatureType),
      LimitType: Schema_optionalKey(UsageLimitLimitType),
      Amount: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      Period: Schema_optionalKey(UsageLimitPeriod),
      BreachAction: Schema_optionalKey(UsageLimitBreachAction),
      Tags: Schema_optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }),
  ),
);

export type UsageLimit1 = typeof UsageLimit1.Type;

export const ClusterParameterGroup = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      ParameterGroupName: Schema_optionalKey(String1),
      ParameterGroupFamily: Schema_optionalKey(String1),
      Description: Schema_optionalKey(String1),
      Tags: Schema_optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }).annotate({ identifier: "ClusterParameterGroup" }),
  ),
);

export type ClusterParameterGroup = typeof ClusterParameterGroup.Type;

export const EventSubscription = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      CustomerAwsId: Schema_optionalKey(String1),
      CustSubscriptionId: Schema_optionalKey(String1),
      SnsTopicArn: Schema_optionalKey(String1),
      Status: Schema_optionalKey(String1),
      SubscriptionCreationTime: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      SourceType: Schema_optionalKey(String1),
      SourceIdsList: Schema_optionalKey(
        awsXmlList(Schema_Array(String1), "SourceId", true),
      ),
      EventCategoriesList: Schema_optionalKey(
        awsXmlList(Schema_Array(String1), "EventCategory", true),
      ),
      Severity: Schema_optionalKey(String1),
      Enabled: Schema_optionalKey(Schema_Boolean),
      Tags: Schema_optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }).annotate({ identifier: "EventSubscription" }),
  ),
);

export type EventSubscription = typeof EventSubscription.Type;

export const HsmClientCertificate = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      HsmClientCertificateIdentifier: Schema_optionalKey(String1),
      HsmClientCertificatePublicKey: Schema_optionalKey(String1),
      Tags: Schema_optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }).annotate({ identifier: "HsmClientCertificate" }),
  ),
);

export type HsmClientCertificate = typeof HsmClientCertificate.Type;

export const HsmConfiguration = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      HsmConfigurationIdentifier: Schema_optionalKey(String1),
      Description: Schema_optionalKey(String1),
      HsmIpAddress: Schema_optionalKey(String1),
      HsmPartitionName: Schema_optionalKey(String1),
      Tags: Schema_optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }).annotate({ identifier: "HsmConfiguration" }),
  ),
);

export type HsmConfiguration = typeof HsmConfiguration.Type;

export const Qev2IdcApplication = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      IdcInstanceArn: Schema_optionalKey(String1),
      Qev2IdcApplicationName: Schema_optionalKey(Qev2IdcApplicationName),
      Qev2IdcApplicationArn: Schema_optionalKey(String1),
      IdcManagedApplicationArn: Schema_optionalKey(String1),
      IdcOnboardStatus: Schema_optionalKey(String1),
      IdcDisplayName: Schema_optionalKey(IdcDisplayNameString),
      Tags: Schema_optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }).annotate({ identifier: "Qev2IdcApplication" }),
  ),
);

export type Qev2IdcApplication = typeof Qev2IdcApplication.Type;

export const SnapshotCopyGrant = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      SnapshotCopyGrantName: Schema_optionalKey(String1),
      KmsKeyId: Schema_optionalKey(String1),
      Tags: Schema_optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }).annotate({ identifier: "SnapshotCopyGrant" }),
  ),
);

export type SnapshotCopyGrant = typeof SnapshotCopyGrant.Type;

export const TaggedResource = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Tag: Schema_optionalKey(Tag),
      ResourceName: Schema_optionalKey(String1),
      ResourceType: Schema_optionalKey(String1),
    }).annotate({ identifier: "TaggedResource" }),
  ),
);

export type TaggedResource = typeof TaggedResource.Type;

export const UsageLimit = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      UsageLimitId: Schema_optionalKey(String1),
      ClusterIdentifier: Schema_optionalKey(String1),
      FeatureType: Schema_optionalKey(UsageLimitFeatureType),
      LimitType: Schema_optionalKey(UsageLimitLimitType),
      Amount: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      Period: Schema_optionalKey(UsageLimitPeriod),
      BreachAction: Schema_optionalKey(UsageLimitBreachAction),
      Tags: Schema_optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }).annotate({ identifier: "UsageLimit" }),
  ),
);

export type UsageLimit = typeof UsageLimit.Type;

export const EC2SecurityGroup = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Status: Schema_optionalKey(String1),
      EC2SecurityGroupName: Schema_optionalKey(String1),
      EC2SecurityGroupOwnerId: Schema_optionalKey(String1),
      Tags: Schema_optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }).annotate({ identifier: "EC2SecurityGroup" }),
  ),
);

export type EC2SecurityGroup = typeof EC2SecurityGroup.Type;

export const IPRange = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Status: Schema_optionalKey(String1),
      CIDRIP: Schema_optionalKey(String1),
      Tags: Schema_optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }).annotate({ identifier: "IPRange" }),
  ),
);

export type IPRange = typeof IPRange.Type;

export const CreateIntegrationMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SourceArn: SourceArn,
    TargetArn: TargetArn,
    IntegrationName: IntegrationName,
    KMSKeyId: Schema_optionalKey(String1),
    TagList: Schema_optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    AdditionalEncryptionContext: Schema_optionalKey(
      awsXmlMap(EncryptionContextMap, "key", "value", false, true),
    ),
    Description: Schema_optionalKey(IntegrationDescription),
  }),
);

export type CreateIntegrationMessage = typeof CreateIntegrationMessage.Type;

export const Integration1 = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      IntegrationArn: Schema_optionalKey(IntegrationArn),
      IntegrationName: Schema_optionalKey(IntegrationName),
      SourceArn: Schema_optionalKey(SourceArn),
      TargetArn: Schema_optionalKey(TargetArn),
      Status: Schema_optionalKey(ZeroETLIntegrationStatus),
      Errors: Schema_optionalKey(
        awsXmlList(Schema_Array(IntegrationError), "IntegrationError", true),
      ),
      CreateTime: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      Description: Schema_optionalKey(Description),
      KMSKeyId: Schema_optionalKey(String1),
      AdditionalEncryptionContext: Schema_optionalKey(
        awsXmlMap(EncryptionContextMap, "key", "value", false, true),
      ),
      Tags: Schema_optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }),
  ),
);

export type Integration1 = typeof Integration1.Type;

export const InboundIntegration = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      IntegrationArn: Schema_optionalKey(InboundIntegrationArn),
      SourceArn: Schema_optionalKey(String1),
      TargetArn: Schema_optionalKey(TargetArn),
      Status: Schema_optionalKey(ZeroETLIntegrationStatus),
      Errors: Schema_optionalKey(
        awsXmlList(Schema_Array(IntegrationError), "IntegrationError", true),
      ),
      CreateTime: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
    }).annotate({ identifier: "InboundIntegration" }),
  ),
);

export type InboundIntegration = typeof InboundIntegration.Type;

export const Integration = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      IntegrationArn: Schema_optionalKey(IntegrationArn),
      IntegrationName: Schema_optionalKey(IntegrationName),
      SourceArn: Schema_optionalKey(SourceArn),
      TargetArn: Schema_optionalKey(TargetArn),
      Status: Schema_optionalKey(ZeroETLIntegrationStatus),
      Errors: Schema_optionalKey(
        awsXmlList(Schema_Array(IntegrationError), "IntegrationError", true),
      ),
      CreateTime: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      Description: Schema_optionalKey(Description),
      KMSKeyId: Schema_optionalKey(String1),
      AdditionalEncryptionContext: Schema_optionalKey(
        awsXmlMap(EncryptionContextMap, "key", "value", false, true),
      ),
      Tags: Schema_optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }).annotate({ identifier: "Integration" }),
  ),
);

export type Integration = typeof Integration.Type;

export const ClusterVersionsMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Marker: Schema_optionalKey(String1),
      ClusterVersions: Schema_optionalKey(
        awsXmlList(Schema_Array(ClusterVersion), "ClusterVersion", true),
      ),
    }),
  ),
);

export type ClusterVersionsMessage = typeof ClusterVersionsMessage.Type;

export const GetResourcePolicyResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      ResourcePolicy: Schema_optionalKey(ResourcePolicy),
    }),
  ),
);

export type GetResourcePolicyResult = typeof GetResourcePolicyResult.Type;

export const PutResourcePolicyResult = GetResourcePolicyResult;

export type PutResourcePolicyResult = typeof PutResourcePolicyResult.Type;

export const ReservedNode = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      ReservedNodeId: Schema_optionalKey(String1),
      ReservedNodeOfferingId: Schema_optionalKey(String1),
      NodeType: Schema_optionalKey(String1),
      StartTime: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      Duration: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      FixedPrice: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      UsagePrice: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CurrencyCode: Schema_optionalKey(String1),
      NodeCount: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      State: Schema_optionalKey(String1),
      OfferingType: Schema_optionalKey(String1),
      RecurringCharges: Schema_optionalKey(
        awsXmlList(Schema_Array(RecurringCharge), "RecurringCharge", true),
      ),
      ReservedNodeOfferingType: Schema_optionalKey(ReservedNodeOfferingType),
    }).annotate({ identifier: "ReservedNode" }),
  ),
);

export type ReservedNode = typeof ReservedNode.Type;

export const ReservedNodeOffering = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      ReservedNodeOfferingId: Schema_optionalKey(String1),
      NodeType: Schema_optionalKey(String1),
      Duration: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      FixedPrice: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      UsagePrice: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CurrencyCode: Schema_optionalKey(String1),
      OfferingType: Schema_optionalKey(String1),
      RecurringCharges: Schema_optionalKey(
        awsXmlList(Schema_Array(RecurringCharge), "RecurringCharge", true),
      ),
      ReservedNodeOfferingType: Schema_optionalKey(ReservedNodeOfferingType),
    }).annotate({ identifier: "ReservedNodeOffering" }),
  ),
);

export type ReservedNodeOffering = typeof ReservedNodeOffering.Type;

export const Snapshot = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      SnapshotIdentifier: Schema_optionalKey(String1),
      ClusterIdentifier: Schema_optionalKey(String1),
      SnapshotCreateTime: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      Status: Schema_optionalKey(String1),
      Port: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      AvailabilityZone: Schema_optionalKey(String1),
      ClusterCreateTime: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      MasterUsername: Schema_optionalKey(String1),
      ClusterVersion: Schema_optionalKey(String1),
      EngineFullVersion: Schema_optionalKey(String1),
      SnapshotType: Schema_optionalKey(String1),
      NodeType: Schema_optionalKey(String1),
      NumberOfNodes: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      DBName: Schema_optionalKey(String1),
      VpcId: Schema_optionalKey(String1),
      Encrypted: Schema_optionalKey(Schema_Boolean),
      KmsKeyId: Schema_optionalKey(String1),
      EncryptedWithHSM: Schema_optionalKey(Schema_Boolean),
      AccountsWithRestoreAccess: Schema_optionalKey(
        awsXmlList(
          Schema_Array(AccountWithRestoreAccess),
          "AccountWithRestoreAccess",
          true,
        ),
      ),
      OwnerAccount: Schema_optionalKey(String1),
      TotalBackupSizeInMegaBytes: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      ActualIncrementalBackupSizeInMegaBytes: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      BackupProgressInMegaBytes: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CurrentBackupRateInMegaBytesPerSecond: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      EstimatedSecondsToCompletion: Schema_optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      ElapsedTimeInSeconds: Schema_optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      SourceRegion: Schema_optionalKey(String1),
      Tags: Schema_optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
      RestorableNodeTypes: Schema_optionalKey(
        awsXmlList(Schema_Array(String1), "NodeType", true),
      ),
      EnhancedVpcRouting: Schema_optionalKey(Schema_Boolean),
      MaintenanceTrackName: Schema_optionalKey(String1),
      ManualSnapshotRetentionPeriod: Schema_optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      ManualSnapshotRemainingDays: Schema_optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      SnapshotRetentionStartTime: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      MasterPasswordSecretArn: Schema_optionalKey(String1),
      MasterPasswordSecretKmsKeyId: Schema_optionalKey(String1),
      SnapshotArn: Schema_optionalKey(String1),
    }).annotate({ identifier: "Snapshot" }),
  ),
);

export type Snapshot = typeof Snapshot.Type;

export const SecondaryClusterInfo = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      AvailabilityZone: Schema_optionalKey(String1),
      ClusterNodes: Schema_optionalKey(
        awsXmlList(Schema_Array(ClusterNode), "member", true),
      ),
    }).annotate({ identifier: "SecondaryClusterInfo" }),
  ),
);

export type SecondaryClusterInfo = typeof SecondaryClusterInfo.Type;

export const VpcEndpoint = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      VpcEndpointId: Schema_optionalKey(String1),
      VpcId: Schema_optionalKey(String1),
      NetworkInterfaces: Schema_optionalKey(
        awsXmlList(Schema_Array(NetworkInterface), "NetworkInterface", true),
      ),
    }).annotate({ identifier: "VpcEndpoint" }),
  ),
);

export type VpcEndpoint = typeof VpcEndpoint.Type;

export const ScheduledActionType = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      ResizeCluster: Schema_optionalKey(ResizeClusterMessage),
      PauseCluster: Schema_optionalKey(PauseClusterMessage),
      ResumeCluster: Schema_optionalKey(ResumeClusterMessage),
    }).annotate({ identifier: "ScheduledActionType" }),
  ),
);

export type ScheduledActionType = typeof ScheduledActionType.Type;

export const NamespaceIdentifierUnion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        ServerlessIdentifier: ServerlessIdentifier,
      }).annotate({ title: "ServerlessIdentifier" }),
      Schema_Struct({
        ProvisionedIdentifier: ProvisionedIdentifier,
      }).annotate({ title: "ProvisionedIdentifier" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "NamespaceIdentifierUnion" }),
);

export type NamespaceIdentifierUnion = typeof NamespaceIdentifierUnion.Type;

export const AccountAttribute = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      AttributeName: Schema_optionalKey(String1),
      AttributeValues: Schema_optionalKey(
        awsXmlList(
          Schema_Array(AttributeValueTarget),
          "AttributeValueTarget",
          true,
        ),
      ),
    }).annotate({ identifier: "AccountAttribute" }),
  ),
);

export type AccountAttribute = typeof AccountAttribute.Type;

export const ClusterDbRevision = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      ClusterIdentifier: Schema_optionalKey(String1),
      CurrentDatabaseRevision: Schema_optionalKey(String1),
      DatabaseRevisionReleaseDate: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      RevisionTargets: Schema_optionalKey(
        awsXmlList(Schema_Array(RevisionTarget), "RevisionTarget", true),
      ),
    }).annotate({ identifier: "ClusterDbRevision" }),
  ),
);

export type ClusterDbRevision = typeof ClusterDbRevision.Type;

export const Association = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      CustomDomainCertificateArn: Schema_optionalKey(String1),
      CustomDomainCertificateExpiryDate: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      CertificateAssociations: Schema_optionalKey(
        awsXmlList(
          Schema_Array(CertificateAssociation),
          "CertificateAssociation",
          true,
        ),
      ),
    }).annotate({ identifier: "Association" }),
  ),
);

export type Association = typeof Association.Type;

export const EventCategoriesMap = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      SourceType: Schema_optionalKey(String1),
      Events: Schema_optionalKey(
        awsXmlList(Schema_Array(EventInfoMap), "EventInfoMap", true),
      ),
    }).annotate({ identifier: "EventCategoriesMap" }),
  ),
);

export type EventCategoriesMap = typeof EventCategoriesMap.Type;

export const S3TablePublishStatus = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      S3Tables: Schema_optionalKey(
        awsXmlList(Schema_Array(String1), "member", true),
      ),
      S3TableNamespace: Schema_optionalKey(String1),
      S3TableGranularity: Schema_optionalKey(String1),
      EnabledAll: Schema_optionalKey(Schema_Boolean),
      LastIngestionTimes: Schema_optionalKey(
        awsXmlMap(S3TableLastIngestionTimeMap, "key", "value", false, true),
      ),
    }).annotate({ identifier: "S3TablePublishStatus" }),
  ),
);

export type S3TablePublishStatus = typeof S3TablePublishStatus.Type;

export const ClusterParameterGroupStatus = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        ParameterGroupName: Schema_optionalKey(String1),
        ParameterApplyStatus: Schema_optionalKey(String1),
        ClusterParameterStatusList: Schema_optionalKey(
          awsXmlList(Schema_Array(ClusterParameterStatus), "member", true),
        ),
      }).annotate({ identifier: "ClusterParameterGroupStatus" }),
    ),
);

export type ClusterParameterGroupStatus =
  typeof ClusterParameterGroupStatus.Type;

export const UpdateTarget = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      MaintenanceTrackName: Schema_optionalKey(String1),
      DatabaseVersion: Schema_optionalKey(String1),
      SupportedOperations: Schema_optionalKey(
        awsXmlList(
          Schema_Array(SupportedOperation),
          "SupportedOperation",
          true,
        ),
      ),
    }).annotate({ identifier: "UpdateTarget" }),
  ),
);

export type UpdateTarget = typeof UpdateTarget.Type;

export const AvailabilityZone = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Name: Schema_optionalKey(String1),
      SupportedPlatforms: Schema_optionalKey(
        awsXmlList(Schema_Array(SupportedPlatform), "SupportedPlatform", true),
      ),
    }).annotate({ identifier: "AvailabilityZone" }),
  ),
);

export type AvailabilityZone = typeof AvailabilityZone.Type;

export const EndpointAuthorizationList = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      EndpointAuthorizationList: Schema_optionalKey(
        awsXmlList(Schema_Array(EndpointAuthorization), "member", true),
      ),
      Marker: Schema_optionalKey(String1),
    }),
  ),
);

export type EndpointAuthorizationList = typeof EndpointAuthorizationList.Type;

export const DescribeAuthenticationProfilesResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        AuthenticationProfiles: Schema_optionalKey(
          awsXmlList(Schema_Array(AuthenticationProfile), "member", true),
        ),
      }),
    ),
  );

export type DescribeAuthenticationProfilesResult =
  typeof DescribeAuthenticationProfilesResult.Type;

export const EventsMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Marker: Schema_optionalKey(String1),
      Events: Schema_optionalKey(
        awsXmlList(Schema_Array(Event), "Event", true),
      ),
    }),
  ),
);

export type EventsMessage = typeof EventsMessage.Type;

export const DescribePartnersOutputMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        PartnerIntegrationInfoList: Schema_optionalKey(
          awsXmlList(
            Schema_Array(PartnerIntegrationInfo),
            "PartnerIntegrationInfo",
            true,
          ),
        ),
      }),
    ),
);

export type DescribePartnersOutputMessage =
  typeof DescribePartnersOutputMessage.Type;

export const DataShare1 = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      DataShareArn: Schema_optionalKey(String1),
      ProducerArn: Schema_optionalKey(String1),
      AllowPubliclyAccessibleConsumers: Schema_optionalKey(Schema_Boolean),
      DataShareAssociations: Schema_optionalKey(
        awsXmlList(Schema_Array(DataShareAssociation), "member", true),
      ),
      ManagedBy: Schema_optionalKey(String1),
      DataShareType: Schema_optionalKey(DataShareType),
    }),
  ),
);

export type DataShare1 = typeof DataShare1.Type;

export const DataShare = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      DataShareArn: Schema_optionalKey(String1),
      ProducerArn: Schema_optionalKey(String1),
      AllowPubliclyAccessibleConsumers: Schema_optionalKey(Schema_Boolean),
      DataShareAssociations: Schema_optionalKey(
        awsXmlList(Schema_Array(DataShareAssociation), "member", true),
      ),
      ManagedBy: Schema_optionalKey(String1),
      DataShareType: Schema_optionalKey(DataShareType),
    }).annotate({ identifier: "DataShare" }),
  ),
);

export type DataShare = typeof DataShare.Type;

export const SnapshotSchedule1 = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      ScheduleDefinitions: Schema_optionalKey(
        awsXmlList(Schema_Array(String1), "ScheduleDefinition", true),
      ),
      ScheduleIdentifier: Schema_optionalKey(String1),
      ScheduleDescription: Schema_optionalKey(String1),
      Tags: Schema_optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
      NextInvocations: Schema_optionalKey(
        awsXmlList(
          Schema_Array(Schema_String.annotate({ format: "date-time" })),
          "SnapshotTime",
          true,
        ),
      ),
      AssociatedClusterCount: Schema_optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      AssociatedClusters: Schema_optionalKey(
        awsXmlList(
          Schema_Array(ClusterAssociatedToSchedule),
          "ClusterAssociatedToSchedule",
          true,
        ),
      ),
    }),
  ),
);

export type SnapshotSchedule1 = typeof SnapshotSchedule1.Type;

export const SnapshotSchedule = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      ScheduleDefinitions: Schema_optionalKey(
        awsXmlList(Schema_Array(String1), "ScheduleDefinition", true),
      ),
      ScheduleIdentifier: Schema_optionalKey(String1),
      ScheduleDescription: Schema_optionalKey(String1),
      Tags: Schema_optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
      NextInvocations: Schema_optionalKey(
        awsXmlList(
          Schema_Array(Schema_String.annotate({ format: "date-time" })),
          "SnapshotTime",
          true,
        ),
      ),
      AssociatedClusterCount: Schema_optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      AssociatedClusters: Schema_optionalKey(
        awsXmlList(
          Schema_Array(ClusterAssociatedToSchedule),
          "ClusterAssociatedToSchedule",
          true,
        ),
      ),
    }).annotate({ identifier: "SnapshotSchedule" }),
  ),
);

export type SnapshotSchedule = typeof SnapshotSchedule.Type;

export const ClusterParameterGroupDetails = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        Parameters: Schema_optionalKey(
          awsXmlList(Schema_Array(Parameter), "Parameter", true),
        ),
        Marker: Schema_optionalKey(String1),
      }),
    ),
);

export type ClusterParameterGroupDetails =
  typeof ClusterParameterGroupDetails.Type;

export const ModifyClusterParameterGroupMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ParameterGroupName: String1,
      Parameters: awsXmlList(Schema_Array(Parameter), "Parameter", true),
    }),
  );

export type ModifyClusterParameterGroupMessage =
  typeof ModifyClusterParameterGroupMessage.Type;

export const ResetClusterParameterGroupMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ParameterGroupName: String1,
      ResetAllParameters: Schema_optionalKey(Schema_Boolean),
      Parameters: Schema_optionalKey(
        awsXmlList(Schema_Array(Parameter), "Parameter", true),
      ),
    }),
  );

export type ResetClusterParameterGroupMessage =
  typeof ResetClusterParameterGroupMessage.Type;

export const DefaultClusterParameters = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      ParameterGroupFamily: Schema_optionalKey(String1),
      Marker: Schema_optionalKey(String1),
      Parameters: Schema_optionalKey(
        awsXmlList(Schema_Array(Parameter), "Parameter", true),
      ),
    }).annotate({ identifier: "DefaultClusterParameters" }),
  ),
);

export type DefaultClusterParameters = typeof DefaultClusterParameters.Type;

export const DescribeClusterSnapshotsMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        ClusterIdentifier: Schema_optionalKey(String1),
        SnapshotIdentifier: Schema_optionalKey(String1),
        SnapshotArn: Schema_optionalKey(String1),
        SnapshotType: Schema_optionalKey(String1),
        StartTime: Schema_optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        EndTime: Schema_optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        MaxRecords: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: Schema_optionalKey(String1),
        OwnerAccount: Schema_optionalKey(String1),
        TagKeys: Schema_optionalKey(
          awsXmlList(Schema_Array(String1), "TagKey", true),
        ),
        TagValues: Schema_optionalKey(
          awsXmlList(Schema_Array(String1), "TagValue", true),
        ),
        ClusterExists: Schema_optionalKey(Schema_Boolean),
        SortingEntities: Schema_optionalKey(
          awsXmlList(
            Schema_Array(SnapshotSortingEntity),
            "SnapshotSortingEntity",
            true,
          ),
        ),
      }),
    ),
);

export type DescribeClusterSnapshotsMessage =
  typeof DescribeClusterSnapshotsMessage.Type;

export const DescribeIntegrationsMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        IntegrationArn: Schema_optionalKey(IntegrationArn),
        MaxRecords: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: Schema_optionalKey(String1),
        Filters: Schema_optionalKey(
          awsXmlList(
            Schema_Array(DescribeIntegrationsFilter),
            "DescribeIntegrationsFilter",
            true,
          ),
        ),
      }),
    ),
);

export type DescribeIntegrationsMessage =
  typeof DescribeIntegrationsMessage.Type;

export const DescribeNodeConfigurationOptionsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        ActionType: ActionType,
        ClusterIdentifier: Schema_optionalKey(String1),
        SnapshotIdentifier: Schema_optionalKey(String1),
        SnapshotArn: Schema_optionalKey(String1),
        OwnerAccount: Schema_optionalKey(String1),
        Filters: Schema_optionalKey(
          awsXmlList(
            Schema_Array(NodeConfigurationOptionsFilter),
            "NodeConfigurationOptionsFilter",
            true,
          ),
        ),
        Marker: Schema_optionalKey(String1),
        MaxRecords: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      }),
      {
        Filters: "Filter",
      },
    ),
  );

export type DescribeNodeConfigurationOptionsMessage =
  typeof DescribeNodeConfigurationOptionsMessage.Type;

export const NodeConfigurationOptionsMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        NodeConfigurationOptionList: Schema_optionalKey(
          awsXmlList(
            Schema_Array(NodeConfigurationOption),
            "NodeConfigurationOption",
            true,
          ),
        ),
        Marker: Schema_optionalKey(String1),
      }),
    ),
);

export type NodeConfigurationOptionsMessage =
  typeof NodeConfigurationOptionsMessage.Type;

export const DescribeReservedNodeExchangeStatusOutputMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        ReservedNodeExchangeStatusDetails: Schema_optionalKey(
          awsXmlList(
            Schema_Array(ReservedNodeExchangeStatus),
            "ReservedNodeExchangeStatus",
            true,
          ),
        ),
        Marker: Schema_optionalKey(String1),
      }),
    ),
  );

export type DescribeReservedNodeExchangeStatusOutputMessage =
  typeof DescribeReservedNodeExchangeStatusOutputMessage.Type;

export const DescribeScheduledActionsMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        ScheduledActionName: Schema_optionalKey(String1),
        TargetActionType: Schema_optionalKey(ScheduledActionTypeValues),
        StartTime: Schema_optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        EndTime: Schema_optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        Active: Schema_optionalKey(Schema_Boolean),
        Filters: Schema_optionalKey(
          awsXmlList(
            Schema_Array(ScheduledActionFilter),
            "ScheduledActionFilter",
            true,
          ),
        ),
        Marker: Schema_optionalKey(String1),
        MaxRecords: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      }),
    ),
);

export type DescribeScheduledActionsMessage =
  typeof DescribeScheduledActionsMessage.Type;

export const TableRestoreStatusMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      TableRestoreStatusDetails: Schema_optionalKey(
        awsXmlList(
          Schema_Array(TableRestoreStatus),
          "TableRestoreStatus",
          true,
        ),
      ),
      Marker: Schema_optionalKey(String1),
    }),
  ),
);

export type TableRestoreStatusMessage = typeof TableRestoreStatusMessage.Type;

export const RestoreTableFromClusterSnapshotResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        TableRestoreStatus: Schema_optionalKey(TableRestoreStatus),
      }),
    ),
  );

export type RestoreTableFromClusterSnapshotResult =
  typeof RestoreTableFromClusterSnapshotResult.Type;

export const ModifyAquaOutputMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      AquaConfiguration: Schema_optionalKey(AquaConfiguration),
    }),
  ),
);

export type ModifyAquaOutputMessage = typeof ModifyAquaOutputMessage.Type;

export const Recommendation = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Id: Schema_optionalKey(String1),
      ClusterIdentifier: Schema_optionalKey(String1),
      NamespaceArn: Schema_optionalKey(String1),
      CreatedAt: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      RecommendationType: Schema_optionalKey(String1),
      Title: Schema_optionalKey(String1),
      Description: Schema_optionalKey(String1),
      Observation: Schema_optionalKey(String1),
      ImpactRanking: Schema_optionalKey(ImpactRankingType),
      RecommendationText: Schema_optionalKey(String1),
      RecommendedActions: Schema_optionalKey(
        awsXmlList(Schema_Array(RecommendedAction), "RecommendedAction", true),
      ),
      ReferenceLinks: Schema_optionalKey(
        awsXmlList(Schema_Array(ReferenceLink), "ReferenceLink", true),
      ),
    }).annotate({ identifier: "Recommendation" }),
  ),
);

export type Recommendation = typeof Recommendation.Type;

export const LakeFormationScopeUnion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        LakeFormationQuery: LakeFormationQuery,
      }).annotate({ title: "LakeFormationQuery" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "LakeFormationScopeUnion" }),
);

export type LakeFormationScopeUnion = typeof LakeFormationScopeUnion.Type;

export const S3AccessGrantsScopeUnion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        ReadWriteAccess: ReadWriteAccess,
      }).annotate({ title: "ReadWriteAccess" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "S3AccessGrantsScopeUnion" }),
);

export type S3AccessGrantsScopeUnion = typeof S3AccessGrantsScopeUnion.Type;

export const RedshiftScopeUnion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        Connect: Connect,
      }).annotate({ title: "Connect" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "RedshiftScopeUnion" }),
);

export type RedshiftScopeUnion = typeof RedshiftScopeUnion.Type;

export const CreateClusterParameterGroupResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        ClusterParameterGroup: Schema_optionalKey(ClusterParameterGroup),
      }),
    ),
  );

export type CreateClusterParameterGroupResult =
  typeof CreateClusterParameterGroupResult.Type;

export const ClusterParameterGroupsMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        Marker: Schema_optionalKey(String1),
        ParameterGroups: Schema_optionalKey(
          awsXmlList(
            Schema_Array(ClusterParameterGroup),
            "ClusterParameterGroup",
            true,
          ),
        ),
      }),
    ),
);

export type ClusterParameterGroupsMessage =
  typeof ClusterParameterGroupsMessage.Type;

export const CreateEventSubscriptionResult = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        EventSubscription: Schema_optionalKey(EventSubscription),
      }),
    ),
);

export type CreateEventSubscriptionResult =
  typeof CreateEventSubscriptionResult.Type;

export const EventSubscriptionsMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Marker: Schema_optionalKey(String1),
      EventSubscriptionsList: Schema_optionalKey(
        awsXmlList(Schema_Array(EventSubscription), "EventSubscription", true),
      ),
    }),
  ),
);

export type EventSubscriptionsMessage = typeof EventSubscriptionsMessage.Type;

export const ModifyEventSubscriptionResult = CreateEventSubscriptionResult;

export type ModifyEventSubscriptionResult =
  typeof ModifyEventSubscriptionResult.Type;

export const CreateHsmClientCertificateResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        HsmClientCertificate: Schema_optionalKey(HsmClientCertificate),
      }),
    ),
  );

export type CreateHsmClientCertificateResult =
  typeof CreateHsmClientCertificateResult.Type;

export const HsmClientCertificateMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        Marker: Schema_optionalKey(String1),
        HsmClientCertificates: Schema_optionalKey(
          awsXmlList(
            Schema_Array(HsmClientCertificate),
            "HsmClientCertificate",
            true,
          ),
        ),
      }),
    ),
);

export type HsmClientCertificateMessage =
  typeof HsmClientCertificateMessage.Type;

export const CreateHsmConfigurationResult = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        HsmConfiguration: Schema_optionalKey(HsmConfiguration),
      }),
    ),
);

export type CreateHsmConfigurationResult =
  typeof CreateHsmConfigurationResult.Type;

export const HsmConfigurationMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Marker: Schema_optionalKey(String1),
      HsmConfigurations: Schema_optionalKey(
        awsXmlList(Schema_Array(HsmConfiguration), "HsmConfiguration", true),
      ),
    }),
  ),
);

export type HsmConfigurationMessage = typeof HsmConfigurationMessage.Type;

export const CreateQev2IdcApplicationResult = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        Qev2IdcApplication: Schema_optionalKey(Qev2IdcApplication),
      }),
    ),
);

export type CreateQev2IdcApplicationResult =
  typeof CreateQev2IdcApplicationResult.Type;

export const DescribeQev2IdcApplicationsResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        Qev2IdcApplications: Schema_optionalKey(
          awsXmlList(Schema_Array(Qev2IdcApplication), "member", true),
        ),
        Marker: Schema_optionalKey(String1),
      }),
    ),
  );

export type DescribeQev2IdcApplicationsResult =
  typeof DescribeQev2IdcApplicationsResult.Type;

export const ModifyQev2IdcApplicationResult = CreateQev2IdcApplicationResult;

export type ModifyQev2IdcApplicationResult =
  typeof ModifyQev2IdcApplicationResult.Type;

export const CreateSnapshotCopyGrantResult = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        SnapshotCopyGrant: Schema_optionalKey(SnapshotCopyGrant),
      }),
    ),
);

export type CreateSnapshotCopyGrantResult =
  typeof CreateSnapshotCopyGrantResult.Type;

export const SnapshotCopyGrantMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Marker: Schema_optionalKey(String1),
      SnapshotCopyGrants: Schema_optionalKey(
        awsXmlList(Schema_Array(SnapshotCopyGrant), "SnapshotCopyGrant", true),
      ),
    }),
  ),
);

export type SnapshotCopyGrantMessage = typeof SnapshotCopyGrantMessage.Type;

export const TaggedResourceListMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      TaggedResources: Schema_optionalKey(
        awsXmlList(Schema_Array(TaggedResource), "TaggedResource", true),
      ),
      Marker: Schema_optionalKey(String1),
    }),
  ),
);

export type TaggedResourceListMessage = typeof TaggedResourceListMessage.Type;

export const UsageLimitList = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      UsageLimits: Schema_optionalKey(
        awsXmlList(Schema_Array(UsageLimit), "member", true),
      ),
      Marker: Schema_optionalKey(String1),
    }),
  ),
);

export type UsageLimitList = typeof UsageLimitList.Type;

export const ClusterSecurityGroup = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      ClusterSecurityGroupName: Schema_optionalKey(String1),
      Description: Schema_optionalKey(String1),
      EC2SecurityGroups: Schema_optionalKey(
        awsXmlList(Schema_Array(EC2SecurityGroup), "EC2SecurityGroup", true),
      ),
      IPRanges: Schema_optionalKey(
        awsXmlList(Schema_Array(IPRange), "IPRange", true),
      ),
      Tags: Schema_optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }).annotate({ identifier: "ClusterSecurityGroup" }),
  ),
);

export type ClusterSecurityGroup = typeof ClusterSecurityGroup.Type;

export const InboundIntegrationsMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Marker: Schema_optionalKey(String1),
      InboundIntegrations: Schema_optionalKey(
        awsXmlList(
          Schema_Array(InboundIntegration),
          "InboundIntegration",
          true,
        ),
      ),
    }),
  ),
);

export type InboundIntegrationsMessage = typeof InboundIntegrationsMessage.Type;

export const IntegrationsMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Marker: Schema_optionalKey(String1),
      Integrations: Schema_optionalKey(
        awsXmlList(Schema_Array(Integration), "Integration", true),
      ),
    }),
  ),
);

export type IntegrationsMessage = typeof IntegrationsMessage.Type;

export const AcceptReservedNodeExchangeOutputMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        ExchangedReservedNode: Schema_optionalKey(ReservedNode),
      }),
    ),
  );

export type AcceptReservedNodeExchangeOutputMessage =
  typeof AcceptReservedNodeExchangeOutputMessage.Type;

export const ReservedNodesMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Marker: Schema_optionalKey(String1),
      ReservedNodes: Schema_optionalKey(
        awsXmlList(Schema_Array(ReservedNode), "ReservedNode", true),
      ),
    }),
  ),
);

export type ReservedNodesMessage = typeof ReservedNodesMessage.Type;

export const PurchaseReservedNodeOfferingResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        ReservedNode: Schema_optionalKey(ReservedNode),
      }),
    ),
  );

export type PurchaseReservedNodeOfferingResult =
  typeof PurchaseReservedNodeOfferingResult.Type;

export const ReservedNodeOfferingsMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        Marker: Schema_optionalKey(String1),
        ReservedNodeOfferings: Schema_optionalKey(
          awsXmlList(
            Schema_Array(ReservedNodeOffering),
            "ReservedNodeOffering",
            true,
          ),
        ),
      }),
    ),
);

export type ReservedNodeOfferingsMessage =
  typeof ReservedNodeOfferingsMessage.Type;

export const GetReservedNodeExchangeOfferingsOutputMessage =
  ReservedNodeOfferingsMessage;

export type GetReservedNodeExchangeOfferingsOutputMessage =
  typeof GetReservedNodeExchangeOfferingsOutputMessage.Type;

export const ReservedNodeConfigurationOption = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        SourceReservedNode: Schema_optionalKey(ReservedNode),
        TargetReservedNodeCount: Schema_optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
        TargetReservedNodeOffering: Schema_optionalKey(ReservedNodeOffering),
      }).annotate({ identifier: "ReservedNodeConfigurationOption" }),
    ),
);

export type ReservedNodeConfigurationOption =
  typeof ReservedNodeConfigurationOption.Type;

export const AuthorizeSnapshotAccessResult = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        Snapshot: Schema_optionalKey(Snapshot),
      }),
    ),
);

export type AuthorizeSnapshotAccessResult =
  typeof AuthorizeSnapshotAccessResult.Type;

export const CopyClusterSnapshotResult = AuthorizeSnapshotAccessResult;

export type CopyClusterSnapshotResult = typeof CopyClusterSnapshotResult.Type;

export const CreateClusterSnapshotResult = AuthorizeSnapshotAccessResult;

export type CreateClusterSnapshotResult =
  typeof CreateClusterSnapshotResult.Type;

export const DeleteClusterSnapshotResult = AuthorizeSnapshotAccessResult;

export type DeleteClusterSnapshotResult =
  typeof DeleteClusterSnapshotResult.Type;

export const SnapshotMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Marker: Schema_optionalKey(String1),
      Snapshots: Schema_optionalKey(
        awsXmlList(Schema_Array(Snapshot), "Snapshot", true),
      ),
    }),
  ),
);

export type SnapshotMessage = typeof SnapshotMessage.Type;

export const ModifyClusterSnapshotResult = AuthorizeSnapshotAccessResult;

export type ModifyClusterSnapshotResult =
  typeof ModifyClusterSnapshotResult.Type;

export const RevokeSnapshotAccessResult = AuthorizeSnapshotAccessResult;

export type RevokeSnapshotAccessResult = typeof RevokeSnapshotAccessResult.Type;

export const EndpointAccess1 = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      ClusterIdentifier: Schema_optionalKey(String1),
      ResourceOwner: Schema_optionalKey(String1),
      SubnetGroupName: Schema_optionalKey(String1),
      EndpointStatus: Schema_optionalKey(String1),
      EndpointName: Schema_optionalKey(String1),
      EndpointCreateTime: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      Port: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      Address: Schema_optionalKey(String1),
      VpcSecurityGroups: Schema_optionalKey(
        awsXmlList(
          Schema_Array(VpcSecurityGroupMembership),
          "VpcSecurityGroup",
          true,
        ),
      ),
      VpcEndpoint: Schema_optionalKey(VpcEndpoint),
    }),
  ),
);

export type EndpointAccess1 = typeof EndpointAccess1.Type;

export const EndpointAccess = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      ClusterIdentifier: Schema_optionalKey(String1),
      ResourceOwner: Schema_optionalKey(String1),
      SubnetGroupName: Schema_optionalKey(String1),
      EndpointStatus: Schema_optionalKey(String1),
      EndpointName: Schema_optionalKey(String1),
      EndpointCreateTime: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      Port: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      Address: Schema_optionalKey(String1),
      VpcSecurityGroups: Schema_optionalKey(
        awsXmlList(
          Schema_Array(VpcSecurityGroupMembership),
          "VpcSecurityGroup",
          true,
        ),
      ),
      VpcEndpoint: Schema_optionalKey(VpcEndpoint),
    }).annotate({ identifier: "EndpointAccess" }),
  ),
);

export type EndpointAccess = typeof EndpointAccess.Type;

export const Endpoint = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Address: Schema_optionalKey(String1),
      Port: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      VpcEndpoints: Schema_optionalKey(
        awsXmlList(Schema_Array(VpcEndpoint), "VpcEndpoint", true),
      ),
    }).annotate({ identifier: "Endpoint" }),
  ),
);

export type Endpoint = typeof Endpoint.Type;

export const CreateScheduledActionMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ScheduledActionName: String1,
      TargetAction: ScheduledActionType,
      Schedule: String1,
      IamRole: String1,
      ScheduledActionDescription: Schema_optionalKey(String1),
      StartTime: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      EndTime: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      Enable: Schema_optionalKey(Schema_Boolean),
    }),
);

export type CreateScheduledActionMessage =
  typeof CreateScheduledActionMessage.Type;

export const ScheduledAction1 = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      ScheduledActionName: Schema_optionalKey(String1),
      TargetAction: Schema_optionalKey(ScheduledActionType),
      Schedule: Schema_optionalKey(String1),
      IamRole: Schema_optionalKey(String1),
      ScheduledActionDescription: Schema_optionalKey(String1),
      State: Schema_optionalKey(ScheduledActionState),
      NextInvocations: Schema_optionalKey(
        awsXmlList(
          Schema_Array(Schema_String.annotate({ format: "date-time" })),
          "ScheduledActionTime",
          true,
        ),
      ),
      StartTime: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      EndTime: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
    }),
  ),
);

export type ScheduledAction1 = typeof ScheduledAction1.Type;

export const ModifyScheduledActionMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ScheduledActionName: String1,
      TargetAction: Schema_optionalKey(ScheduledActionType),
      Schedule: Schema_optionalKey(String1),
      IamRole: Schema_optionalKey(String1),
      ScheduledActionDescription: Schema_optionalKey(String1),
      StartTime: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      EndTime: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      Enable: Schema_optionalKey(Schema_Boolean),
    }),
);

export type ModifyScheduledActionMessage =
  typeof ModifyScheduledActionMessage.Type;

export const ScheduledAction = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      ScheduledActionName: Schema_optionalKey(String1),
      TargetAction: Schema_optionalKey(ScheduledActionType),
      Schedule: Schema_optionalKey(String1),
      IamRole: Schema_optionalKey(String1),
      ScheduledActionDescription: Schema_optionalKey(String1),
      State: Schema_optionalKey(ScheduledActionState),
      NextInvocations: Schema_optionalKey(
        awsXmlList(
          Schema_Array(Schema_String.annotate({ format: "date-time" })),
          "ScheduledActionTime",
          true,
        ),
      ),
      StartTime: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      EndTime: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
    }).annotate({ identifier: "ScheduledAction" }),
  ),
);

export type ScheduledAction = typeof ScheduledAction.Type;

export const DeregisterNamespaceInputMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NamespaceIdentifier: NamespaceIdentifierUnion,
      ConsumerIdentifiers: awsXmlList(
        Schema_Array(String1).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
        "member",
        true,
      ),
    }),
);

export type DeregisterNamespaceInputMessage =
  typeof DeregisterNamespaceInputMessage.Type;

export const RegisterNamespaceInputMessage = DeregisterNamespaceInputMessage;

export type RegisterNamespaceInputMessage =
  typeof RegisterNamespaceInputMessage.Type;

export const AccountAttributeList = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      AccountAttributes: Schema_optionalKey(
        awsXmlList(Schema_Array(AccountAttribute), "AccountAttribute", true),
      ),
    }),
  ),
);

export type AccountAttributeList = typeof AccountAttributeList.Type;

export const ClusterDbRevisionsMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Marker: Schema_optionalKey(String1),
      ClusterDbRevisions: Schema_optionalKey(
        awsXmlList(Schema_Array(ClusterDbRevision), "ClusterDbRevision", true),
      ),
    }),
  ),
);

export type ClusterDbRevisionsMessage = typeof ClusterDbRevisionsMessage.Type;

export const CustomDomainAssociationsMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        Marker: Schema_optionalKey(String1),
        Associations: Schema_optionalKey(
          awsXmlList(Schema_Array(Association), "Association", true),
        ),
      }),
    ),
);

export type CustomDomainAssociationsMessage =
  typeof CustomDomainAssociationsMessage.Type;

export const EventCategoriesMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      EventCategoriesMapList: Schema_optionalKey(
        awsXmlList(
          Schema_Array(EventCategoriesMap),
          "EventCategoriesMap",
          true,
        ),
      ),
    }),
  ),
);

export type EventCategoriesMessage = typeof EventCategoriesMessage.Type;

export const LoggingStatus = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      LoggingEnabled: Schema_optionalKey(Schema_Boolean),
      BucketName: Schema_optionalKey(String1),
      S3KeyPrefix: Schema_optionalKey(S3KeyPrefixValue),
      LastSuccessfulDeliveryTime: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      LastFailureTime: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      LastFailureMessage: Schema_optionalKey(String1),
      LogDestinationType: Schema_optionalKey(LogDestinationType),
      LogExports: Schema_optionalKey(
        awsXmlList(Schema_Array(String1), "member", true),
      ),
      S3Tables: Schema_optionalKey(S3TablePublishStatus),
    }),
  ),
);

export type LoggingStatus = typeof LoggingStatus.Type;

export const LoggingPublishStatus = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      S3Tables: Schema_optionalKey(S3TablePublishStatus),
    }).annotate({ identifier: "LoggingPublishStatus" }),
  ),
);

export type LoggingPublishStatus = typeof LoggingPublishStatus.Type;

export const MaintenanceTrack = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      MaintenanceTrackName: Schema_optionalKey(String1),
      DatabaseVersion: Schema_optionalKey(String1),
      UpdateTargets: Schema_optionalKey(
        awsXmlList(Schema_Array(UpdateTarget), "UpdateTarget", true),
      ),
    }).annotate({ identifier: "MaintenanceTrack" }),
  ),
);

export type MaintenanceTrack = typeof MaintenanceTrack.Type;

export const OrderableClusterOption = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      ClusterVersion: Schema_optionalKey(String1),
      ClusterType: Schema_optionalKey(String1),
      NodeType: Schema_optionalKey(String1),
      AvailabilityZones: Schema_optionalKey(
        awsXmlList(Schema_Array(AvailabilityZone), "AvailabilityZone", true),
      ),
    }).annotate({ identifier: "OrderableClusterOption" }),
  ),
);

export type OrderableClusterOption = typeof OrderableClusterOption.Type;

export const Subnet = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      SubnetIdentifier: Schema_optionalKey(String1),
      SubnetAvailabilityZone: Schema_optionalKey(AvailabilityZone),
      SubnetStatus: Schema_optionalKey(String1),
    }).annotate({ identifier: "Subnet" }),
  ),
);

export type Subnet = typeof Subnet.Type;

export const DescribeDataSharesResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      DataShares: Schema_optionalKey(
        awsXmlList(Schema_Array(DataShare), "member", true),
      ),
      Marker: Schema_optionalKey(String1),
    }),
  ),
);

export type DescribeDataSharesResult = typeof DescribeDataSharesResult.Type;

export const DescribeDataSharesForConsumerResult = DescribeDataSharesResult;

export type DescribeDataSharesForConsumerResult =
  typeof DescribeDataSharesForConsumerResult.Type;

export const DescribeDataSharesForProducerResult = DescribeDataSharesResult;

export type DescribeDataSharesForProducerResult =
  typeof DescribeDataSharesForProducerResult.Type;

export const DescribeSnapshotSchedulesOutputMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        SnapshotSchedules: Schema_optionalKey(
          awsXmlList(Schema_Array(SnapshotSchedule), "SnapshotSchedule", true),
        ),
        Marker: Schema_optionalKey(String1),
      }),
    ),
  );

export type DescribeSnapshotSchedulesOutputMessage =
  typeof DescribeSnapshotSchedulesOutputMessage.Type;

export const DescribeDefaultClusterParametersResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        DefaultClusterParameters: Schema_optionalKey(DefaultClusterParameters),
      }),
    ),
  );

export type DescribeDefaultClusterParametersResult =
  typeof DescribeDefaultClusterParametersResult.Type;

export const ListRecommendationsResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Recommendations: Schema_optionalKey(
        awsXmlList(Schema_Array(Recommendation), "Recommendation", true),
      ),
      Marker: Schema_optionalKey(String1),
    }),
  ),
);

export type ListRecommendationsResult = typeof ListRecommendationsResult.Type;

export const ServiceIntegrationsUnion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        LakeFormation: awsXmlList(
          Schema_Array(LakeFormationScopeUnion),
          "member",
          true,
        ),
      }).annotate({ title: "LakeFormation" }),
      Schema_Struct({
        S3AccessGrants: awsXmlList(
          Schema_Array(S3AccessGrantsScopeUnion),
          "member",
          true,
        ),
      }).annotate({ title: "S3AccessGrants" }),
      Schema_Struct({
        Redshift: awsXmlList(Schema_Array(RedshiftScopeUnion), "member", true),
      }).annotate({ title: "Redshift" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ServiceIntegrationsUnion" }),
);

export type ServiceIntegrationsUnion = typeof ServiceIntegrationsUnion.Type;

export const AuthorizeClusterSecurityGroupIngressResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        ClusterSecurityGroup: Schema_optionalKey(ClusterSecurityGroup),
      }),
    ),
  );

export type AuthorizeClusterSecurityGroupIngressResult =
  typeof AuthorizeClusterSecurityGroupIngressResult.Type;

export const CreateClusterSecurityGroupResult =
  AuthorizeClusterSecurityGroupIngressResult;

export type CreateClusterSecurityGroupResult =
  typeof CreateClusterSecurityGroupResult.Type;

export const ClusterSecurityGroupMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        Marker: Schema_optionalKey(String1),
        ClusterSecurityGroups: Schema_optionalKey(
          awsXmlList(
            Schema_Array(ClusterSecurityGroup),
            "ClusterSecurityGroup",
            true,
          ),
        ),
      }),
    ),
);

export type ClusterSecurityGroupMessage =
  typeof ClusterSecurityGroupMessage.Type;

export const RevokeClusterSecurityGroupIngressResult =
  AuthorizeClusterSecurityGroupIngressResult;

export type RevokeClusterSecurityGroupIngressResult =
  typeof RevokeClusterSecurityGroupIngressResult.Type;

export const GetReservedNodeExchangeConfigurationOptionsOutputMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        Marker: Schema_optionalKey(String1),
        ReservedNodeConfigurationOptionList: Schema_optionalKey(
          awsXmlList(
            Schema_Array(ReservedNodeConfigurationOption),
            "ReservedNodeConfigurationOption",
            true,
          ),
        ),
      }),
    ),
  );

export type GetReservedNodeExchangeConfigurationOptionsOutputMessage =
  typeof GetReservedNodeExchangeConfigurationOptionsOutputMessage.Type;

export const EndpointAccessList = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      EndpointAccessList: Schema_optionalKey(
        awsXmlList(Schema_Array(EndpointAccess), "member", true),
      ),
      Marker: Schema_optionalKey(String1),
    }),
  ),
);

export type EndpointAccessList = typeof EndpointAccessList.Type;

export const ScheduledActionsMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Marker: Schema_optionalKey(String1),
      ScheduledActions: Schema_optionalKey(
        awsXmlList(Schema_Array(ScheduledAction), "ScheduledAction", true),
      ),
    }),
  ),
);

export type ScheduledActionsMessage = typeof ScheduledActionsMessage.Type;

export const Cluster = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      ClusterIdentifier: Schema_optionalKey(String1),
      NodeType: Schema_optionalKey(String1),
      ClusterStatus: Schema_optionalKey(String1),
      ClusterAvailabilityStatus: Schema_optionalKey(String1),
      ModifyStatus: Schema_optionalKey(String1),
      MasterUsername: Schema_optionalKey(String1),
      DBName: Schema_optionalKey(String1),
      Endpoint: Schema_optionalKey(Endpoint),
      ClusterCreateTime: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      AutomatedSnapshotRetentionPeriod: Schema_optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      ManualSnapshotRetentionPeriod: Schema_optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      ClusterSecurityGroups: Schema_optionalKey(
        awsXmlList(
          Schema_Array(ClusterSecurityGroupMembership),
          "ClusterSecurityGroup",
          true,
        ),
      ),
      VpcSecurityGroups: Schema_optionalKey(
        awsXmlList(
          Schema_Array(VpcSecurityGroupMembership),
          "VpcSecurityGroup",
          true,
        ),
      ),
      ClusterParameterGroups: Schema_optionalKey(
        awsXmlList(
          Schema_Array(ClusterParameterGroupStatus),
          "ClusterParameterGroup",
          true,
        ),
      ),
      ClusterSubnetGroupName: Schema_optionalKey(String1),
      VpcId: Schema_optionalKey(String1),
      AvailabilityZone: Schema_optionalKey(String1),
      PreferredMaintenanceWindow: Schema_optionalKey(String1),
      PendingModifiedValues: Schema_optionalKey(PendingModifiedValues),
      ClusterVersion: Schema_optionalKey(String1),
      AllowVersionUpgrade: Schema_optionalKey(Schema_Boolean),
      NumberOfNodes: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      PubliclyAccessible: Schema_optionalKey(Schema_Boolean),
      Encrypted: Schema_optionalKey(Schema_Boolean),
      RestoreStatus: Schema_optionalKey(RestoreStatus),
      DataTransferProgress: Schema_optionalKey(DataTransferProgress),
      HsmStatus: Schema_optionalKey(HsmStatus),
      ClusterSnapshotCopyStatus: Schema_optionalKey(ClusterSnapshotCopyStatus),
      ClusterPublicKey: Schema_optionalKey(String1),
      ClusterNodes: Schema_optionalKey(
        awsXmlList(Schema_Array(ClusterNode), "member", true),
      ),
      ElasticIpStatus: Schema_optionalKey(ElasticIpStatus),
      ClusterRevisionNumber: Schema_optionalKey(String1),
      Tags: Schema_optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
      KmsKeyId: Schema_optionalKey(String1),
      EnhancedVpcRouting: Schema_optionalKey(Schema_Boolean),
      IamRoles: Schema_optionalKey(
        awsXmlList(Schema_Array(ClusterIamRole), "ClusterIamRole", true),
      ),
      PendingActions: Schema_optionalKey(
        awsXmlList(Schema_Array(String1), "member", true),
      ),
      MaintenanceTrackName: Schema_optionalKey(String1),
      ElasticResizeNumberOfNodeOptions: Schema_optionalKey(String1),
      DeferredMaintenanceWindows: Schema_optionalKey(
        awsXmlList(
          Schema_Array(DeferredMaintenanceWindow),
          "DeferredMaintenanceWindow",
          true,
        ),
      ),
      SnapshotScheduleIdentifier: Schema_optionalKey(String1),
      SnapshotScheduleState: Schema_optionalKey(ScheduleState),
      ExpectedNextSnapshotScheduleTime: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      ExpectedNextSnapshotScheduleTimeStatus: Schema_optionalKey(String1),
      NextMaintenanceWindowStartTime: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      ResizeInfo: Schema_optionalKey(ResizeInfo),
      AvailabilityZoneRelocationStatus: Schema_optionalKey(String1),
      ClusterNamespaceArn: Schema_optionalKey(String1),
      TotalStorageCapacityInMegaBytes: Schema_optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      AquaConfiguration: Schema_optionalKey(AquaConfiguration),
      DefaultIamRoleArn: Schema_optionalKey(String1),
      ReservedNodeExchangeStatus: Schema_optionalKey(
        ReservedNodeExchangeStatus,
      ),
      CustomDomainName: Schema_optionalKey(String1),
      CustomDomainCertificateArn: Schema_optionalKey(String1),
      CustomDomainCertificateExpiryDate: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      MasterPasswordSecretArn: Schema_optionalKey(String1),
      MasterPasswordSecretKmsKeyId: Schema_optionalKey(String1),
      IpAddressType: Schema_optionalKey(String1),
      MultiAZ: Schema_optionalKey(String1),
      MultiAZSecondary: Schema_optionalKey(SecondaryClusterInfo),
      LakehouseRegistrationStatus: Schema_optionalKey(String1),
      CatalogArn: Schema_optionalKey(String1),
      ExtraComputeForAutomaticOptimization: Schema_optionalKey(String1),
      LoggingPublishStatus: Schema_optionalKey(LoggingPublishStatus),
    }).annotate({ identifier: "Cluster" }),
  ),
);

export type Cluster = typeof Cluster.Type;

export const TrackListMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      MaintenanceTracks: Schema_optionalKey(
        awsXmlList(Schema_Array(MaintenanceTrack), "MaintenanceTrack", true),
      ),
      Marker: Schema_optionalKey(String1),
    }),
  ),
);

export type TrackListMessage = typeof TrackListMessage.Type;

export const OrderableClusterOptionsMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        OrderableClusterOptions: Schema_optionalKey(
          awsXmlList(
            Schema_Array(OrderableClusterOption),
            "OrderableClusterOption",
            true,
          ),
        ),
        Marker: Schema_optionalKey(String1),
      }),
    ),
);

export type OrderableClusterOptionsMessage =
  typeof OrderableClusterOptionsMessage.Type;

export const ClusterSubnetGroup = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      ClusterSubnetGroupName: Schema_optionalKey(String1),
      Description: Schema_optionalKey(String1),
      VpcId: Schema_optionalKey(String1),
      SubnetGroupStatus: Schema_optionalKey(String1),
      Subnets: Schema_optionalKey(
        awsXmlList(Schema_Array(Subnet), "Subnet", true),
      ),
      Tags: Schema_optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
      SupportedClusterIpAddressTypes: Schema_optionalKey(
        awsXmlList(Schema_Array(String1), "item", true),
      ),
    }).annotate({ identifier: "ClusterSubnetGroup" }),
  ),
);

export type ClusterSubnetGroup = typeof ClusterSubnetGroup.Type;

export const CreateRedshiftIdcApplicationMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      IdcInstanceArn: String1,
      RedshiftIdcApplicationName: RedshiftIdcApplicationName,
      IdentityNamespace: Schema_optionalKey(IdentityNamespaceString),
      IdcDisplayName: IdcDisplayNameString,
      IamRoleArn: String1,
      AuthorizedTokenIssuerList: Schema_optionalKey(
        awsXmlList(Schema_Array(AuthorizedTokenIssuer), "member", true),
      ),
      ServiceIntegrations: Schema_optionalKey(
        awsXmlList(Schema_Array(ServiceIntegrationsUnion), "member", true),
      ),
      ApplicationType: Schema_optionalKey(ApplicationType),
      Tags: Schema_optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
      SsoTagKeys: Schema_optionalKey(
        awsXmlList(Schema_Array(String1), "TagKey", true),
      ),
    }),
  );

export type CreateRedshiftIdcApplicationMessage =
  typeof CreateRedshiftIdcApplicationMessage.Type;

export const ModifyRedshiftIdcApplicationMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RedshiftIdcApplicationArn: String1,
      IdentityNamespace: Schema_optionalKey(IdentityNamespaceString),
      IamRoleArn: Schema_optionalKey(String1),
      IdcDisplayName: Schema_optionalKey(IdcDisplayNameString),
      AuthorizedTokenIssuerList: Schema_optionalKey(
        awsXmlList(Schema_Array(AuthorizedTokenIssuer), "member", true),
      ),
      ServiceIntegrations: Schema_optionalKey(
        awsXmlList(Schema_Array(ServiceIntegrationsUnion), "member", true),
      ),
    }),
  );

export type ModifyRedshiftIdcApplicationMessage =
  typeof ModifyRedshiftIdcApplicationMessage.Type;

export const RedshiftIdcApplication = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      IdcInstanceArn: Schema_optionalKey(String1),
      RedshiftIdcApplicationName: Schema_optionalKey(
        RedshiftIdcApplicationName,
      ),
      RedshiftIdcApplicationArn: Schema_optionalKey(String1),
      IdentityNamespace: Schema_optionalKey(IdentityNamespaceString),
      IdcDisplayName: Schema_optionalKey(IdcDisplayNameString),
      IamRoleArn: Schema_optionalKey(String1),
      IdcManagedApplicationArn: Schema_optionalKey(String1),
      IdcOnboardStatus: Schema_optionalKey(String1),
      AuthorizedTokenIssuerList: Schema_optionalKey(
        awsXmlList(Schema_Array(AuthorizedTokenIssuer), "member", true),
      ),
      ServiceIntegrations: Schema_optionalKey(
        awsXmlList(Schema_Array(ServiceIntegrationsUnion), "member", true),
      ),
      ApplicationType: Schema_optionalKey(ApplicationType),
      Tags: Schema_optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
      SsoTagKeys: Schema_optionalKey(
        awsXmlList(Schema_Array(String1), "TagKey", true),
      ),
    }).annotate({ identifier: "RedshiftIdcApplication" }),
  ),
);

export type RedshiftIdcApplication = typeof RedshiftIdcApplication.Type;

export const CreateClusterResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Cluster: Schema_optionalKey(Cluster),
    }),
  ),
);

export type CreateClusterResult = typeof CreateClusterResult.Type;

export const DeleteClusterResult = CreateClusterResult;

export type DeleteClusterResult = typeof DeleteClusterResult.Type;

export const ClustersMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Marker: Schema_optionalKey(String1),
      Clusters: Schema_optionalKey(
        awsXmlList(Schema_Array(Cluster), "Cluster", true),
      ),
    }),
  ),
);

export type ClustersMessage = typeof ClustersMessage.Type;

export const DisableSnapshotCopyResult = CreateClusterResult;

export type DisableSnapshotCopyResult = typeof DisableSnapshotCopyResult.Type;

export const EnableSnapshotCopyResult = CreateClusterResult;

export type EnableSnapshotCopyResult = typeof EnableSnapshotCopyResult.Type;

export const FailoverPrimaryComputeResult = CreateClusterResult;

export type FailoverPrimaryComputeResult =
  typeof FailoverPrimaryComputeResult.Type;

export const ModifyClusterResult = CreateClusterResult;

export type ModifyClusterResult = typeof ModifyClusterResult.Type;

export const ModifyClusterDbRevisionResult = CreateClusterResult;

export type ModifyClusterDbRevisionResult =
  typeof ModifyClusterDbRevisionResult.Type;

export const ModifyClusterIamRolesResult = CreateClusterResult;

export type ModifyClusterIamRolesResult =
  typeof ModifyClusterIamRolesResult.Type;

export const ModifyClusterMaintenanceResult = CreateClusterResult;

export type ModifyClusterMaintenanceResult =
  typeof ModifyClusterMaintenanceResult.Type;

export const ModifySnapshotCopyRetentionPeriodResult = CreateClusterResult;

export type ModifySnapshotCopyRetentionPeriodResult =
  typeof ModifySnapshotCopyRetentionPeriodResult.Type;

export const PauseClusterResult = CreateClusterResult;

export type PauseClusterResult = typeof PauseClusterResult.Type;

export const RebootClusterResult = CreateClusterResult;

export type RebootClusterResult = typeof RebootClusterResult.Type;

export const ResizeClusterResult = CreateClusterResult;

export type ResizeClusterResult = typeof ResizeClusterResult.Type;

export const RestoreFromClusterSnapshotResult = CreateClusterResult;

export type RestoreFromClusterSnapshotResult =
  typeof RestoreFromClusterSnapshotResult.Type;

export const ResumeClusterResult = CreateClusterResult;

export type ResumeClusterResult = typeof ResumeClusterResult.Type;

export const RotateEncryptionKeyResult = CreateClusterResult;

export type RotateEncryptionKeyResult = typeof RotateEncryptionKeyResult.Type;

export const CreateClusterSubnetGroupResult = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        ClusterSubnetGroup: Schema_optionalKey(ClusterSubnetGroup),
      }),
    ),
);

export type CreateClusterSubnetGroupResult =
  typeof CreateClusterSubnetGroupResult.Type;

export const ClusterSubnetGroupMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Marker: Schema_optionalKey(String1),
      ClusterSubnetGroups: Schema_optionalKey(
        awsXmlList(
          Schema_Array(ClusterSubnetGroup),
          "ClusterSubnetGroup",
          true,
        ),
      ),
    }),
  ),
);

export type ClusterSubnetGroupMessage = typeof ClusterSubnetGroupMessage.Type;

export const ModifyClusterSubnetGroupResult = CreateClusterSubnetGroupResult;

export type ModifyClusterSubnetGroupResult =
  typeof ModifyClusterSubnetGroupResult.Type;

export const CreateRedshiftIdcApplicationResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        RedshiftIdcApplication: Schema_optionalKey(RedshiftIdcApplication),
      }),
    ),
  );

export type CreateRedshiftIdcApplicationResult =
  typeof CreateRedshiftIdcApplicationResult.Type;

export const DescribeRedshiftIdcApplicationsResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        RedshiftIdcApplications: Schema_optionalKey(
          awsXmlList(Schema_Array(RedshiftIdcApplication), "member", true),
        ),
        Marker: Schema_optionalKey(String1),
      }),
    ),
  );

export type DescribeRedshiftIdcApplicationsResult =
  typeof DescribeRedshiftIdcApplicationsResult.Type;

export const ModifyRedshiftIdcApplicationResult =
  CreateRedshiftIdcApplicationResult;

export type ModifyRedshiftIdcApplicationResult =
  typeof ModifyRedshiftIdcApplicationResult.Type;
