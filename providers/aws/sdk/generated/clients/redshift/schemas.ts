// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import {
  awsXmlList,
  awsXmlMap,
  awsXmlStruct,
} from "@nomoss/aws-sdk/rest-xml-codecs";
import { apply } from "effect/Function";
import {
  isMaxCodePoints,
  isMaxLength,
  isMinCodePoints,
  isMinLength,
  isPattern,
  isPropertyNames,
  Literal,
  Never,
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Struct,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\-]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\p{L}_][\\p{L}\\p{N}@$#_]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\-_]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9_-]*[a-z]+[a-z0-9_-]*$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[\\w+=/,.@-]+:acm:[\\w+=/,.@-]*:[0-9]+:[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:(s3|dynamodb):.*:.*:[a-zA-Z0-9._\\-\\/]+$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:redshift(-serverless)?:[a-z0-9\\-]+:[0-9]{12}:(namespace\\/|namespace:)[a-z0-9\\-]+$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*$", "u"),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^.*$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:redshift:[a-z0-9\\-]*:[0-9]*:integration:[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z][a-z0-9]*(-[a-z0-9]+)*$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_+.#@$-]+$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:.+:[a-z0-9\\-]*:[0-9]*:integration:[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\x20-\\x7E]+$", "u")),
);

export const DependentServiceUnavailableFault =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        message: optionalKey(Schema_String),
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
  Schema_Record(Schema_String, Never),
);

export type Unit = typeof Unit.Type;

export const CustomerStorageMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      TotalBackupSizeInMegaBytes: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      TotalProvisionedStorageInMegaBytes: optionalKey(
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
      Struct({
        Token: optionalKey(Schema_String.annotate({ format: "password" })),
        ExpirationTime: optionalKey(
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
    isMinCodePoints(0),
    isMaxCodePoints(2147483647).annotate({ identifier: "String" }),
  ),
);

export type String1 = typeof String1.Type;

export const PartnerIntegrationAccountId = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern.annotate({ identifier: "PartnerIntegrationAccountId" }),
    ),
);

export type PartnerIntegrationAccountId =
  typeof PartnerIntegrationAccountId.Type;

export const PartnerIntegrationClusterIdentifier =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(63),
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
      isMinCodePoints(0),
      isMaxCodePoints(127),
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
      isMinCodePoints(0),
      isMaxCodePoints(255),
      schemaPattern_4.annotate({ identifier: "PartnerIntegrationPartnerName" }),
    ),
);

export type PartnerIntegrationPartnerName =
  typeof PartnerIntegrationPartnerName.Type;

export const DataShareType = /* @__PURE__ */ initializeSchema(() =>
  Literal("INTERNAL").annotate({ identifier: "DataShareType" }),
);

export type DataShareType = typeof DataShareType.Type;

export const AuthorizationStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Authorized"), Literal("Revoking")]).annotate({
    identifier: "AuthorizationStatus",
  }),
);

export type AuthorizationStatus = typeof AuthorizationStatus.Type;

export const AuthenticationProfileNameString = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(63),
      schemaPattern_2.annotate({
        identifier: "AuthenticationProfileNameString",
      }),
    ),
);

export type AuthenticationProfileNameString =
  typeof AuthenticationProfileNameString.Type;

export const AquaConfigurationStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("enabled"), Literal("disabled"), Literal("auto")]).annotate({
    identifier: "AquaConfigurationStatus",
  }),
);

export type AquaConfigurationStatus = typeof AquaConfigurationStatus.Type;

export const CatalogNameString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_5.annotate({ identifier: "CatalogNameString" }),
  ),
);

export type CatalogNameString = typeof CatalogNameString.Type;

export const CustomDomainNameString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(253),
    schemaPattern_6.annotate({ identifier: "CustomDomainNameString" }),
  ),
);

export type CustomDomainNameString = typeof CustomDomainNameString.Type;

export const CustomDomainCertificateArnString =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
      schemaPattern_7.annotate({
        identifier: "CustomDomainCertificateArnString",
      }),
    ),
  );

export type CustomDomainCertificateArnString =
  typeof CustomDomainCertificateArnString.Type;

export const SourceArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_8.annotate({ identifier: "SourceArn" }),
  ),
);

export type SourceArn = typeof SourceArn.Type;

export const TargetArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(20),
    isMaxCodePoints(2048),
    schemaPattern_9.annotate({ identifier: "TargetArn" }),
  ),
);

export type TargetArn = typeof TargetArn.Type;

export const IntegrationName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(63),
    schemaPattern_10.annotate({ identifier: "IntegrationName" }),
  ),
);

export type IntegrationName = typeof IntegrationName.Type;

export const IntegrationDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1000),
    schemaPattern_11.annotate({ identifier: "IntegrationDescription" }),
  ),
);

export type IntegrationDescription = typeof IntegrationDescription.Type;

export const IntegrationArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_12.annotate({ identifier: "IntegrationArn" }),
  ),
);

export type IntegrationArn = typeof IntegrationArn.Type;

export const ZeroETLIntegrationStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("creating"),
    Literal("active"),
    Literal("modifying"),
    Literal("failed"),
    Literal("deleting"),
    Literal("syncing"),
    Literal("needs_attention"),
  ]).annotate({ identifier: "ZeroETLIntegrationStatus" }),
);

export type ZeroETLIntegrationStatus = typeof ZeroETLIntegrationStatus.Type;

export const Description = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1000),
    schemaPattern_11.annotate({ identifier: "Description" }),
  ),
);

export type Description = typeof Description.Type;

export const Qev2IdcApplicationName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(63),
    schemaPattern_13.annotate({ identifier: "Qev2IdcApplicationName" }),
  ),
);

export type Qev2IdcApplicationName = typeof Qev2IdcApplicationName.Type;

export const IdcDisplayNameString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(127),
    schemaPattern_14.annotate({ identifier: "IdcDisplayNameString" }),
  ),
);

export type IdcDisplayNameString = typeof IdcDisplayNameString.Type;

export const RedshiftIdcApplicationName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(63),
    schemaPattern_13.annotate({ identifier: "RedshiftIdcApplicationName" }),
  ),
);

export type RedshiftIdcApplicationName = typeof RedshiftIdcApplicationName.Type;

export const IdentityNamespaceString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(127),
    schemaPattern_15.annotate({ identifier: "IdentityNamespaceString" }),
  ),
);

export type IdentityNamespaceString = typeof IdentityNamespaceString.Type;

export const ApplicationType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("None"), Literal("Lakehouse")]).annotate({
    identifier: "ApplicationType",
  }),
);

export type ApplicationType = typeof ApplicationType.Type;

export const ScheduledActionState = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ACTIVE"), Literal("DISABLED")]).annotate({
    identifier: "ScheduledActionState",
  }),
);

export type ScheduledActionState = typeof ScheduledActionState.Type;

export const UsageLimitFeatureType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("spectrum"),
    Literal("concurrency-scaling"),
    Literal("cross-region-datasharing"),
    Literal("extra-compute-for-automatic-optimization"),
  ]).annotate({ identifier: "UsageLimitFeatureType" }),
);

export type UsageLimitFeatureType = typeof UsageLimitFeatureType.Type;

export const UsageLimitLimitType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("time"), Literal("data-scanned")]).annotate({
    identifier: "UsageLimitLimitType",
  }),
);

export type UsageLimitLimitType = typeof UsageLimitLimitType.Type;

export const UsageLimitPeriod = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("daily"), Literal("weekly"), Literal("monthly")]).annotate({
    identifier: "UsageLimitPeriod",
  }),
);

export type UsageLimitPeriod = typeof UsageLimitPeriod.Type;

export const UsageLimitBreachAction = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("log"), Literal("emit-metric"), Literal("disable")]).annotate({
    identifier: "UsageLimitBreachAction",
  }),
);

export type UsageLimitBreachAction = typeof UsageLimitBreachAction.Type;

export const NamespaceRegistrationStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("Registering"), Literal("Deregistering")]).annotate({
      identifier: "NamespaceRegistrationStatus",
    }),
);

export type NamespaceRegistrationStatus =
  typeof NamespaceRegistrationStatus.Type;

export const DataShareStatusForConsumer = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ACTIVE"), Literal("AVAILABLE")]).annotate({
    identifier: "DataShareStatusForConsumer",
  }),
);

export type DataShareStatusForConsumer = typeof DataShareStatusForConsumer.Type;

export const DataShareStatusForProducer = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ACTIVE"),
    Literal("AUTHORIZED"),
    Literal("PENDING_AUTHORIZATION"),
    Literal("DEAUTHORIZED"),
    Literal("REJECTED"),
  ]).annotate({ identifier: "DataShareStatusForProducer" }),
);

export type DataShareStatusForProducer = typeof DataShareStatusForProducer.Type;

export const SourceType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("cluster"),
    Literal("cluster-parameter-group"),
    Literal("cluster-security-group"),
    Literal("cluster-snapshot"),
    Literal("scheduled-action"),
  ]).annotate({ identifier: "SourceType" }),
);

export type SourceType = typeof SourceType.Type;

export const InboundIntegrationArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_16.annotate({ identifier: "InboundIntegrationArn" }),
  ),
);

export type InboundIntegrationArn = typeof InboundIntegrationArn.Type;

export const S3KeyPrefixValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256),
    schemaPattern_17.annotate({ identifier: "S3KeyPrefixValue" }),
  ),
);

export type S3KeyPrefixValue = typeof S3KeyPrefixValue.Type;

export const LogDestinationType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("s3"), Literal("cloudwatch"), Literal("s3table")]).annotate({
    identifier: "LogDestinationType",
  }),
);

export type LogDestinationType = typeof LogDestinationType.Type;

export const ActionType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("restore-cluster"),
    Literal("recommend-node-config"),
    Literal("resize-cluster"),
  ]).annotate({ identifier: "ActionType" }),
);

export type ActionType = typeof ActionType.Type;

export const ScheduledActionTypeValues = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ResizeCluster"),
    Literal("PauseCluster"),
    Literal("ResumeCluster"),
  ]).annotate({ identifier: "ScheduledActionTypeValues" }),
);

export type ScheduledActionTypeValues = typeof ScheduledActionTypeValues.Type;

export const ReservedNodeExchangeActionType = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("restore-cluster"), Literal("resize-cluster")]).annotate({
      identifier: "ReservedNodeExchangeActionType",
    }),
);

export type ReservedNodeExchangeActionType =
  typeof ReservedNodeExchangeActionType.Type;

export const LakehouseRegistration = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Register"), Literal("Deregister")]).annotate({
    identifier: "LakehouseRegistration",
  }),
);

export type LakehouseRegistration = typeof LakehouseRegistration.Type;

export const LakehouseIdcRegistration = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Associate"), Literal("Disassociate")]).annotate({
    identifier: "LakehouseIdcRegistration",
  }),
);

export type LakehouseIdcRegistration = typeof LakehouseIdcRegistration.Type;

export const PartnerIntegrationStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Active"),
    Literal("Inactive"),
    Literal("RuntimeFailure"),
    Literal("ConnectionFailure"),
  ]).annotate({ identifier: "PartnerIntegrationStatus" }),
);

export type PartnerIntegrationStatus = typeof PartnerIntegrationStatus.Type;

export const PartnerIntegrationStatusMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(262144),
      schemaPattern_18.annotate({
        identifier: "PartnerIntegrationStatusMessage",
      }),
    ),
);

export type PartnerIntegrationStatusMessage =
  typeof PartnerIntegrationStatusMessage.Type;

export const ReservedNodeOfferingType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Regular"), Literal("Upgradable")]).annotate({
    identifier: "ReservedNodeOfferingType",
  }),
);

export type ReservedNodeOfferingType = typeof ReservedNodeOfferingType.Type;

export const DataShareStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ACTIVE"),
    Literal("PENDING_AUTHORIZATION"),
    Literal("AUTHORIZED"),
    Literal("DEAUTHORIZED"),
    Literal("REJECTED"),
    Literal("AVAILABLE"),
  ]).annotate({ identifier: "DataShareStatus" }),
);

export type DataShareStatus = typeof DataShareStatus.Type;

export const ScheduleState = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("MODIFYING"), Literal("ACTIVE"), Literal("FAILED")]).annotate({
    identifier: "ScheduleState",
  }),
);

export type ScheduleState = typeof ScheduleState.Type;

export const ParameterApplyType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("static"), Literal("dynamic")]).annotate({
    identifier: "ParameterApplyType",
  }),
);

export type ParameterApplyType = typeof ParameterApplyType.Type;

export const SnapshotAttributeToSortBy = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("SOURCE_TYPE"),
    Literal("TOTAL_SIZE"),
    Literal("CREATE_TIME"),
  ]).annotate({ identifier: "SnapshotAttributeToSortBy" }),
);

export type SnapshotAttributeToSortBy = typeof SnapshotAttributeToSortBy.Type;

export const SortByOrder = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ASC"), Literal("DESC")]).annotate({
    identifier: "SortByOrder",
  }),
);

export type SortByOrder = typeof SortByOrder.Type;

export const DescribeIntegrationsFilterName = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("integration-arn"),
      Literal("source-arn"),
      Literal("source-types"),
      Literal("status"),
    ]).annotate({ identifier: "DescribeIntegrationsFilterName" }),
);

export type DescribeIntegrationsFilterName =
  typeof DescribeIntegrationsFilterName.Type;

export const NodeConfigurationOptionsFilterName =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("NodeType"),
      Literal("NumberOfNodes"),
      Literal("EstimatedDiskUtilizationPercent"),
      Literal("Mode"),
    ]).annotate({ identifier: "NodeConfigurationOptionsFilterName" }),
  );

export type NodeConfigurationOptionsFilterName =
  typeof NodeConfigurationOptionsFilterName.Type;

export const OperatorType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("eq"),
    Literal("lt"),
    Literal("gt"),
    Literal("le"),
    Literal("ge"),
    Literal("in"),
    Literal("between"),
  ]).annotate({ identifier: "OperatorType" }),
);

export type OperatorType = typeof OperatorType.Type;

export const Mode = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("standard"), Literal("high-performance")]).annotate({
    identifier: "Mode",
  }),
);

export type Mode = typeof Mode.Type;

export const ReservedNodeExchangeStatusType = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("REQUESTED"),
      Literal("PENDING"),
      Literal("IN_PROGRESS"),
      Literal("RETRYING"),
      Literal("SUCCEEDED"),
      Literal("FAILED"),
    ]).annotate({ identifier: "ReservedNodeExchangeStatusType" }),
);

export type ReservedNodeExchangeStatusType =
  typeof ReservedNodeExchangeStatusType.Type;

export const ScheduledActionFilterName = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("cluster-identifier"), Literal("iam-role")]).annotate({
    identifier: "ScheduledActionFilterName",
  }),
);

export type ScheduledActionFilterName = typeof ScheduledActionFilterName.Type;

export const TableRestoreStatusType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PENDING"),
    Literal("IN_PROGRESS"),
    Literal("SUCCEEDED"),
    Literal("FAILED"),
    Literal("CANCELED"),
  ]).annotate({ identifier: "TableRestoreStatusType" }),
);

export type TableRestoreStatusType = typeof TableRestoreStatusType.Type;

export const ImpactRankingType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("HIGH"), Literal("MEDIUM"), Literal("LOW")]).annotate({
    identifier: "ImpactRankingType",
  }),
);

export type ImpactRankingType = typeof ImpactRankingType.Type;

export const AquaStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("enabled"),
    Literal("disabled"),
    Literal("applying"),
  ]).annotate({ identifier: "AquaStatus" }),
);

export type AquaStatus = typeof AquaStatus.Type;

export const IdentityFederationValue = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("DEFAULT"),
    Literal("FEDERATED"),
    Literal("FEDERATED_WITH_GROUPS"),
  ]).annotate({ identifier: "IdentityFederationValue" }),
);

export type IdentityFederationValue = typeof IdentityFederationValue.Type;

export const SystemRoleName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64).annotate({ identifier: "SystemRoleName" }),
  ),
);

export type SystemRoleName = typeof SystemRoleName.Type;

export const RecommendedActionType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("SQL"), Literal("CLI")]).annotate({
    identifier: "RecommendedActionType",
  }),
);

export type RecommendedActionType = typeof RecommendedActionType.Type;

export const ServiceAuthorization = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Enabled"), Literal("Disabled")]).annotate({
    identifier: "ServiceAuthorization",
  }),
);

export type ServiceAuthorization = typeof ServiceAuthorization.Type;

export const AcceptReservedNodeExchangeInputMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ReservedNodeId: String1,
      TargetReservedNodeOfferingId: String1,
    }),
  );

export type AcceptReservedNodeExchangeInputMessage =
  typeof AcceptReservedNodeExchangeInputMessage.Type;

export const AssociateDataShareConsumerMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DataShareArn: String1,
      AssociateEntireAccount: optionalKey(Schema_Boolean),
      ConsumerArn: optionalKey(String1),
      ConsumerRegion: optionalKey(String1),
      AllowWrites: optionalKey(Schema_Boolean),
    }),
  );

export type AssociateDataShareConsumerMessage =
  typeof AssociateDataShareConsumerMessage.Type;

export const AuthorizeClusterSecurityGroupIngressMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClusterSecurityGroupName: String1,
      CIDRIP: optionalKey(String1),
      EC2SecurityGroupName: optionalKey(String1),
      EC2SecurityGroupOwnerId: optionalKey(String1),
    }),
  );

export type AuthorizeClusterSecurityGroupIngressMessage =
  typeof AuthorizeClusterSecurityGroupIngressMessage.Type;

export const AuthorizeDataShareMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DataShareArn: String1,
    ConsumerIdentifier: String1,
    AllowWrites: optionalKey(Schema_Boolean),
  }),
);

export type AuthorizeDataShareMessage = typeof AuthorizeDataShareMessage.Type;

export const AuthorizeEndpointAccessMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ClusterIdentifier: optionalKey(String1),
      Account: String1,
      VpcIds: optionalKey(
        awsXmlList(Schema_Array(String1), "VpcIdentifier", true),
      ),
    }),
);

export type AuthorizeEndpointAccessMessage =
  typeof AuthorizeEndpointAccessMessage.Type;

export const AuthorizeSnapshotAccessMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SnapshotIdentifier: optionalKey(String1),
      SnapshotArn: optionalKey(String1),
      SnapshotClusterIdentifier: optionalKey(String1),
      AccountWithRestoreAccess: String1,
    }),
);

export type AuthorizeSnapshotAccessMessage =
  typeof AuthorizeSnapshotAccessMessage.Type;

export const BatchModifyClusterSnapshotsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SnapshotIdentifierList: awsXmlList(Schema_Array(String1), "String", true),
      ManualSnapshotRetentionPeriod: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      Force: optionalKey(Schema_Boolean),
    }),
  );

export type BatchModifyClusterSnapshotsMessage =
  typeof BatchModifyClusterSnapshotsMessage.Type;

export const CancelResizeMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClusterIdentifier: String1,
  }),
);

export type CancelResizeMessage = typeof CancelResizeMessage.Type;

export const ResizeProgressMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      TargetNodeType: optionalKey(String1),
      TargetNumberOfNodes: optionalKey(Schema_Number.check(Schema_isFinite())),
      TargetClusterType: optionalKey(String1),
      Status: optionalKey(String1),
      ImportTablesCompleted: optionalKey(
        awsXmlList(Schema_Array(String1), "member", true),
      ),
      ImportTablesInProgress: optionalKey(
        awsXmlList(Schema_Array(String1), "member", true),
      ),
      ImportTablesNotStarted: optionalKey(
        awsXmlList(Schema_Array(String1), "member", true),
      ),
      AvgResizeRateInMegaBytesPerSecond: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      TotalResizeDataInMegaBytes: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      ProgressInMegaBytes: optionalKey(Schema_Number.check(Schema_isFinite())),
      ElapsedTimeInSeconds: optionalKey(Schema_Number.check(Schema_isFinite())),
      EstimatedTimeToCompletionInSeconds: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      ResizeType: optionalKey(String1),
      Message: optionalKey(String1),
      TargetEncryptionType: optionalKey(String1),
      DataTransferProgressPercent: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
  ),
);

export type ResizeProgressMessage = typeof ResizeProgressMessage.Type;

export const CopyClusterSnapshotMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SourceSnapshotIdentifier: String1,
    SourceSnapshotClusterIdentifier: optionalKey(String1),
    TargetSnapshotIdentifier: String1,
    ManualSnapshotRetentionPeriod: optionalKey(
      Schema_Number.check(Schema_isFinite()),
    ),
  }),
);

export type CopyClusterSnapshotMessage = typeof CopyClusterSnapshotMessage.Type;

export const CreateEndpointAccessMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ClusterIdentifier: optionalKey(String1),
      ResourceOwner: optionalKey(String1),
      EndpointName: String1,
      SubnetGroupName: String1,
      VpcSecurityGroupIds: optionalKey(
        awsXmlList(Schema_Array(String1), "VpcSecurityGroupId", true),
      ),
    }),
);

export type CreateEndpointAccessMessage =
  typeof CreateEndpointAccessMessage.Type;

export const DeauthorizeDataShareMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DataShareArn: String1,
      ConsumerIdentifier: String1,
    }),
);

export type DeauthorizeDataShareMessage =
  typeof DeauthorizeDataShareMessage.Type;

export const DeleteClusterMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClusterIdentifier: String1,
    SkipFinalClusterSnapshot: optionalKey(Schema_Boolean),
    FinalClusterSnapshotIdentifier: optionalKey(String1),
    FinalClusterSnapshotRetentionPeriod: optionalKey(
      Schema_Number.check(Schema_isFinite()),
    ),
  }),
);

export type DeleteClusterMessage = typeof DeleteClusterMessage.Type;

export const DeleteClusterParameterGroupMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ParameterGroupName: String1,
    }),
  );

export type DeleteClusterParameterGroupMessage =
  typeof DeleteClusterParameterGroupMessage.Type;

export const DeleteClusterSecurityGroupMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClusterSecurityGroupName: String1,
    }),
  );

export type DeleteClusterSecurityGroupMessage =
  typeof DeleteClusterSecurityGroupMessage.Type;

export const DeleteClusterSnapshotMessage1 = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SnapshotIdentifier: String1,
      SnapshotClusterIdentifier: optionalKey(String1),
    }),
);

export type DeleteClusterSnapshotMessage1 =
  typeof DeleteClusterSnapshotMessage1.Type;

export const DeleteClusterSubnetGroupMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ClusterSubnetGroupName: String1,
    }),
);

export type DeleteClusterSubnetGroupMessage =
  typeof DeleteClusterSubnetGroupMessage.Type;

export const DeleteEndpointAccessMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      EndpointName: String1,
    }),
);

export type DeleteEndpointAccessMessage =
  typeof DeleteEndpointAccessMessage.Type;

export const DeleteEventSubscriptionMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SubscriptionName: String1,
    }),
);

export type DeleteEventSubscriptionMessage =
  typeof DeleteEventSubscriptionMessage.Type;

export const DeleteHsmClientCertificateMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      HsmClientCertificateIdentifier: String1,
    }),
  );

export type DeleteHsmClientCertificateMessage =
  typeof DeleteHsmClientCertificateMessage.Type;

export const DeleteHsmConfigurationMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      HsmConfigurationIdentifier: String1,
    }),
);

export type DeleteHsmConfigurationMessage =
  typeof DeleteHsmConfigurationMessage.Type;

export const DeleteQev2IdcApplicationMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Qev2IdcApplicationArn: String1,
    }),
);

export type DeleteQev2IdcApplicationMessage =
  typeof DeleteQev2IdcApplicationMessage.Type;

export const DeleteRedshiftIdcApplicationMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RedshiftIdcApplicationArn: String1,
    }),
  );

export type DeleteRedshiftIdcApplicationMessage =
  typeof DeleteRedshiftIdcApplicationMessage.Type;

export const DeleteResourcePolicyMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ResourceArn: String1,
    }),
);

export type DeleteResourcePolicyMessage =
  typeof DeleteResourcePolicyMessage.Type;

export const DeleteScheduledActionMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ScheduledActionName: String1,
    }),
);

export type DeleteScheduledActionMessage =
  typeof DeleteScheduledActionMessage.Type;

export const DeleteSnapshotCopyGrantMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SnapshotCopyGrantName: String1,
    }),
);

export type DeleteSnapshotCopyGrantMessage =
  typeof DeleteSnapshotCopyGrantMessage.Type;

export const DeleteSnapshotScheduleMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ScheduleIdentifier: String1,
    }),
);

export type DeleteSnapshotScheduleMessage =
  typeof DeleteSnapshotScheduleMessage.Type;

export const DeleteTagsMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceName: String1,
    TagKeys: awsXmlList(Schema_Array(String1), "TagKey", true),
  }),
);

export type DeleteTagsMessage = typeof DeleteTagsMessage.Type;

export const DeleteUsageLimitMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UsageLimitId: String1,
  }),
);

export type DeleteUsageLimitMessage = typeof DeleteUsageLimitMessage.Type;

export const DescribeAccountAttributesMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        AttributeNames: optionalKey(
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
      Struct({
        ClusterIdentifier: optionalKey(String1),
        MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: optionalKey(String1),
      }),
    ),
  );

export type DescribeClusterDbRevisionsMessage =
  typeof DescribeClusterDbRevisionsMessage.Type;

export const DescribeClusterParameterGroupsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        ParameterGroupName: optionalKey(String1),
        MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: optionalKey(String1),
        TagKeys: optionalKey(awsXmlList(Schema_Array(String1), "TagKey", true)),
        TagValues: optionalKey(
          awsXmlList(Schema_Array(String1), "TagValue", true),
        ),
      }),
    ),
  );

export type DescribeClusterParameterGroupsMessage =
  typeof DescribeClusterParameterGroupsMessage.Type;

export const DescribeClusterParametersMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ParameterGroupName: String1,
      Source: optionalKey(String1),
      MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
      Marker: optionalKey(String1),
    }),
  );

export type DescribeClusterParametersMessage =
  typeof DescribeClusterParametersMessage.Type;

export const DescribeClusterSecurityGroupsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        ClusterSecurityGroupName: optionalKey(String1),
        MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: optionalKey(String1),
        TagKeys: optionalKey(awsXmlList(Schema_Array(String1), "TagKey", true)),
        TagValues: optionalKey(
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
      Struct({
        ClusterSubnetGroupName: optionalKey(String1),
        MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: optionalKey(String1),
        TagKeys: optionalKey(awsXmlList(Schema_Array(String1), "TagKey", true)),
        TagValues: optionalKey(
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
      Struct({
        MaintenanceTrackName: optionalKey(String1),
        MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: optionalKey(String1),
      }),
    ),
);

export type DescribeClusterTracksMessage =
  typeof DescribeClusterTracksMessage.Type;

export const DescribeClusterVersionsMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        ClusterVersion: optionalKey(String1),
        ClusterParameterGroupFamily: optionalKey(String1),
        MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: optionalKey(String1),
      }),
    ),
);

export type DescribeClusterVersionsMessage =
  typeof DescribeClusterVersionsMessage.Type;

export const DescribeClustersMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ClusterIdentifier: optionalKey(String1),
      MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
      Marker: optionalKey(String1),
      TagKeys: optionalKey(awsXmlList(Schema_Array(String1), "TagKey", true)),
      TagValues: optionalKey(
        awsXmlList(Schema_Array(String1), "TagValue", true),
      ),
    }),
  ),
);

export type DescribeClustersMessage = typeof DescribeClustersMessage.Type;

export const DescribeDataSharesMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      DataShareArn: optionalKey(String1),
      MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
      Marker: optionalKey(String1),
    }),
  ),
);

export type DescribeDataSharesMessage = typeof DescribeDataSharesMessage.Type;

export const DescribeDefaultClusterParametersMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ParameterGroupFamily: String1,
      MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
      Marker: optionalKey(String1),
    }),
  );

export type DescribeDefaultClusterParametersMessage =
  typeof DescribeDefaultClusterParametersMessage.Type;

export const DescribeEndpointAccessMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        ClusterIdentifier: optionalKey(String1),
        ResourceOwner: optionalKey(String1),
        EndpointName: optionalKey(String1),
        VpcId: optionalKey(String1),
        MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: optionalKey(String1),
      }),
    ),
);

export type DescribeEndpointAccessMessage =
  typeof DescribeEndpointAccessMessage.Type;

export const DescribeEndpointAuthorizationMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        ClusterIdentifier: optionalKey(String1),
        Account: optionalKey(String1),
        Grantee: optionalKey(Schema_Boolean),
        MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: optionalKey(String1),
      }),
    ),
  );

export type DescribeEndpointAuthorizationMessage =
  typeof DescribeEndpointAuthorizationMessage.Type;

export const DescribeEventCategoriesMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        SourceType: optionalKey(String1),
      }),
    ),
);

export type DescribeEventCategoriesMessage =
  typeof DescribeEventCategoriesMessage.Type;

export const DescribeEventSubscriptionsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        SubscriptionName: optionalKey(String1),
        MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: optionalKey(String1),
        TagKeys: optionalKey(awsXmlList(Schema_Array(String1), "TagKey", true)),
        TagValues: optionalKey(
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
      Struct({
        HsmClientCertificateIdentifier: optionalKey(String1),
        MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: optionalKey(String1),
        TagKeys: optionalKey(awsXmlList(Schema_Array(String1), "TagKey", true)),
        TagValues: optionalKey(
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
      Struct({
        HsmConfigurationIdentifier: optionalKey(String1),
        MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: optionalKey(String1),
        TagKeys: optionalKey(awsXmlList(Schema_Array(String1), "TagKey", true)),
        TagValues: optionalKey(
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
      Struct({
        ClusterVersion: optionalKey(String1),
        NodeType: optionalKey(String1),
        MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: optionalKey(String1),
      }),
    ),
  );

export type DescribeOrderableClusterOptionsMessage =
  typeof DescribeOrderableClusterOptionsMessage.Type;

export const DescribeQev2IdcApplicationsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        Qev2IdcApplicationArn: optionalKey(String1),
        MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: optionalKey(String1),
      }),
    ),
  );

export type DescribeQev2IdcApplicationsMessage =
  typeof DescribeQev2IdcApplicationsMessage.Type;

export const DescribeRedshiftIdcApplicationsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        RedshiftIdcApplicationArn: optionalKey(String1),
        MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: optionalKey(String1),
      }),
    ),
  );

export type DescribeRedshiftIdcApplicationsMessage =
  typeof DescribeRedshiftIdcApplicationsMessage.Type;

export const DescribeReservedNodeExchangeStatusInputMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        ReservedNodeId: optionalKey(String1),
        ReservedNodeExchangeRequestId: optionalKey(String1),
        MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: optionalKey(String1),
      }),
    ),
  );

export type DescribeReservedNodeExchangeStatusInputMessage =
  typeof DescribeReservedNodeExchangeStatusInputMessage.Type;

export const DescribeReservedNodeOfferingsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        ReservedNodeOfferingId: optionalKey(String1),
        MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: optionalKey(String1),
      }),
    ),
  );

export type DescribeReservedNodeOfferingsMessage =
  typeof DescribeReservedNodeOfferingsMessage.Type;

export const DescribeReservedNodesMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        ReservedNodeId: optionalKey(String1),
        MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: optionalKey(String1),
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
      Struct({
        SnapshotCopyGrantName: optionalKey(String1),
        MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: optionalKey(String1),
        TagKeys: optionalKey(awsXmlList(Schema_Array(String1), "TagKey", true)),
        TagValues: optionalKey(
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
      Struct({
        ClusterIdentifier: optionalKey(String1),
        ScheduleIdentifier: optionalKey(String1),
        TagKeys: optionalKey(awsXmlList(Schema_Array(String1), "TagKey", true)),
        TagValues: optionalKey(
          awsXmlList(Schema_Array(String1), "TagValue", true),
        ),
        Marker: optionalKey(String1),
        MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
      }),
    ),
  );

export type DescribeSnapshotSchedulesMessage =
  typeof DescribeSnapshotSchedulesMessage.Type;

export const DescribeTableRestoreStatusMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        ClusterIdentifier: optionalKey(String1),
        TableRestoreRequestId: optionalKey(String1),
        MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: optionalKey(String1),
      }),
    ),
  );

export type DescribeTableRestoreStatusMessage =
  typeof DescribeTableRestoreStatusMessage.Type;

export const DescribeTagsMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ResourceName: optionalKey(String1),
      ResourceType: optionalKey(String1),
      MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
      Marker: optionalKey(String1),
      TagKeys: optionalKey(awsXmlList(Schema_Array(String1), "TagKey", true)),
      TagValues: optionalKey(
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
    Struct({
      DataShareArn: String1,
      DisassociateEntireAccount: optionalKey(Schema_Boolean),
      ConsumerArn: optionalKey(String1),
      ConsumerRegion: optionalKey(String1),
    }),
  );

export type DisassociateDataShareConsumerMessage =
  typeof DisassociateDataShareConsumerMessage.Type;

export const EnableSnapshotCopyMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClusterIdentifier: String1,
    DestinationRegion: String1,
    RetentionPeriod: optionalKey(Schema_Number.check(Schema_isFinite())),
    SnapshotCopyGrantName: optionalKey(String1),
    ManualSnapshotRetentionPeriod: optionalKey(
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
    Struct({
      DbUser: String1,
      DbName: optionalKey(String1),
      ClusterIdentifier: optionalKey(String1),
      DurationSeconds: optionalKey(Schema_Number.check(Schema_isFinite())),
      AutoCreate: optionalKey(Schema_Boolean),
      DbGroups: optionalKey(awsXmlList(Schema_Array(String1), "DbGroup", true)),
      CustomDomainName: optionalKey(String1),
    }),
);

export type GetClusterCredentialsMessage =
  typeof GetClusterCredentialsMessage.Type;

export const ClusterCredentials = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      DbUser: optionalKey(String1),
      DbPassword: optionalKey(Schema_String.annotate({ format: "password" })),
      Expiration: optionalKey(Schema_String.annotate({ format: "date-time" })),
    }),
  ),
);

export type ClusterCredentials = typeof ClusterCredentials.Type;

export const GetClusterCredentialsWithIAMMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        DbName: optionalKey(String1),
        ClusterIdentifier: optionalKey(String1),
        DurationSeconds: optionalKey(Schema_Number.check(Schema_isFinite())),
        CustomDomainName: optionalKey(String1),
      }),
    ),
  );

export type GetClusterCredentialsWithIAMMessage =
  typeof GetClusterCredentialsWithIAMMessage.Type;

export const ClusterExtendedCredentials = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      DbUser: optionalKey(String1),
      DbPassword: optionalKey(Schema_String.annotate({ format: "password" })),
      Expiration: optionalKey(Schema_String.annotate({ format: "date-time" })),
      NextRefreshTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
    }),
  ),
);

export type ClusterExtendedCredentials = typeof ClusterExtendedCredentials.Type;

export const GetIdentityCenterAuthTokenRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClusterIds: awsXmlList(Schema_Array(String1), "ClusterIdentifier", true),
    }),
  );

export type GetIdentityCenterAuthTokenRequest =
  typeof GetIdentityCenterAuthTokenRequest.Type;

export const GetReservedNodeExchangeOfferingsInputMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ReservedNodeId: String1,
      MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
      Marker: optionalKey(String1),
    }),
  );

export type GetReservedNodeExchangeOfferingsInputMessage =
  typeof GetReservedNodeExchangeOfferingsInputMessage.Type;

export const GetResourcePolicyMessage = DeleteResourcePolicyMessage;

export type GetResourcePolicyMessage = typeof GetResourcePolicyMessage.Type;

export const ListRecommendationsMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ClusterIdentifier: optionalKey(String1),
      NamespaceArn: optionalKey(String1),
      MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
      Marker: optionalKey(String1),
    }),
  ),
);

export type ListRecommendationsMessage = typeof ListRecommendationsMessage.Type;

export const ModifyClusterDbRevisionMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ClusterIdentifier: String1,
      RevisionTarget: String1,
    }),
);

export type ModifyClusterDbRevisionMessage =
  typeof ModifyClusterDbRevisionMessage.Type;

export const ModifyClusterIamRolesMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ClusterIdentifier: String1,
      AddIamRoles: optionalKey(
        awsXmlList(Schema_Array(String1), "IamRoleArn", true),
      ),
      RemoveIamRoles: optionalKey(
        awsXmlList(Schema_Array(String1), "IamRoleArn", true),
      ),
      DefaultIamRoleArn: optionalKey(String1),
    }),
);

export type ModifyClusterIamRolesMessage =
  typeof ModifyClusterIamRolesMessage.Type;

export const ModifyClusterMaintenanceMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ClusterIdentifier: String1,
      DeferMaintenance: optionalKey(Schema_Boolean),
      DeferMaintenanceIdentifier: optionalKey(String1),
      DeferMaintenanceStartTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      DeferMaintenanceEndTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      DeferMaintenanceDuration: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
    }),
);

export type ModifyClusterMaintenanceMessage =
  typeof ModifyClusterMaintenanceMessage.Type;

export const ClusterParameterGroupNameMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        ParameterGroupName: optionalKey(String1),
        ParameterGroupStatus: optionalKey(String1),
      }),
    ),
  );

export type ClusterParameterGroupNameMessage =
  typeof ClusterParameterGroupNameMessage.Type;

export const ModifyClusterSnapshotMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SnapshotIdentifier: String1,
      ManualSnapshotRetentionPeriod: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      Force: optionalKey(Schema_Boolean),
    }),
);

export type ModifyClusterSnapshotMessage =
  typeof ModifyClusterSnapshotMessage.Type;

export const ModifyClusterSnapshotScheduleMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClusterIdentifier: String1,
      ScheduleIdentifier: optionalKey(String1),
      DisassociateSchedule: optionalKey(Schema_Boolean),
    }),
  );

export type ModifyClusterSnapshotScheduleMessage =
  typeof ModifyClusterSnapshotScheduleMessage.Type;

export const ModifyClusterSubnetGroupMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ClusterSubnetGroupName: String1,
      Description: optionalKey(String1),
      SubnetIds: awsXmlList(Schema_Array(String1), "SubnetIdentifier", true),
    }),
);

export type ModifyClusterSubnetGroupMessage =
  typeof ModifyClusterSubnetGroupMessage.Type;

export const ModifyEndpointAccessMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      EndpointName: String1,
      VpcSecurityGroupIds: optionalKey(
        awsXmlList(Schema_Array(String1), "VpcSecurityGroupId", true),
      ),
    }),
);

export type ModifyEndpointAccessMessage =
  typeof ModifyEndpointAccessMessage.Type;

export const ModifyEventSubscriptionMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SubscriptionName: String1,
      SnsTopicArn: optionalKey(String1),
      SourceType: optionalKey(String1),
      SourceIds: optionalKey(
        awsXmlList(Schema_Array(String1), "SourceId", true),
      ),
      EventCategories: optionalKey(
        awsXmlList(Schema_Array(String1), "EventCategory", true),
      ),
      Severity: optionalKey(String1),
      Enabled: optionalKey(Schema_Boolean),
    }),
);

export type ModifyEventSubscriptionMessage =
  typeof ModifyEventSubscriptionMessage.Type;

export const LakehouseConfiguration = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ClusterIdentifier: optionalKey(String1),
      LakehouseIdcApplicationArn: optionalKey(String1),
      LakehouseRegistrationStatus: optionalKey(String1),
      CatalogArn: optionalKey(String1),
    }),
  ),
);

export type LakehouseConfiguration = typeof LakehouseConfiguration.Type;

export const ModifySnapshotCopyRetentionPeriodMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClusterIdentifier: String1,
      RetentionPeriod: Schema_Number.check(Schema_isFinite()),
      Manual: optionalKey(Schema_Boolean),
    }),
  );

export type ModifySnapshotCopyRetentionPeriodMessage =
  typeof ModifySnapshotCopyRetentionPeriodMessage.Type;

export const ModifySnapshotScheduleMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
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
    Struct({
      ReservedNodeOfferingId: String1,
      NodeCount: optionalKey(Schema_Number.check(Schema_isFinite())),
    }),
  );

export type PurchaseReservedNodeOfferingMessage =
  typeof PurchaseReservedNodeOfferingMessage.Type;

export const PutResourcePolicyMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: String1,
    Policy: String1,
  }),
);

export type PutResourcePolicyMessage = typeof PutResourcePolicyMessage.Type;

export const RebootClusterMessage = CancelResizeMessage;

export type RebootClusterMessage = typeof RebootClusterMessage.Type;

export const RejectDataShareMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DataShareArn: String1,
  }),
);

export type RejectDataShareMessage = typeof RejectDataShareMessage.Type;

export const ResizeClusterMessage1 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClusterIdentifier: String1,
    ClusterType: optionalKey(String1),
    NodeType: optionalKey(String1),
    NumberOfNodes: optionalKey(Schema_Number.check(Schema_isFinite())),
    Classic: optionalKey(Schema_Boolean),
    ReservedNodeId: optionalKey(String1),
    TargetReservedNodeOfferingId: optionalKey(String1),
  }),
);

export type ResizeClusterMessage1 = typeof ResizeClusterMessage1.Type;

export const RestoreTableFromClusterSnapshotMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClusterIdentifier: String1,
      SnapshotIdentifier: String1,
      SourceDatabaseName: String1,
      SourceSchemaName: optionalKey(String1),
      SourceTableName: String1,
      TargetDatabaseName: optionalKey(String1),
      TargetSchemaName: optionalKey(String1),
      NewTableName: String1,
      EnableCaseSensitiveIdentifier: optionalKey(Schema_Boolean),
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
      Struct({
        ClusterIdentifier: optionalKey(String1),
        Account: optionalKey(String1),
        VpcIds: optionalKey(
          awsXmlList(Schema_Array(String1), "VpcIdentifier", true),
        ),
        Force: optionalKey(Schema_Boolean),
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
    Struct({
      SnapshotIdentifier: String1,
      SnapshotClusterIdentifier: optionalKey(String1),
    }).annotate({ identifier: "DeleteClusterSnapshotMessage" }),
);

export type DeleteClusterSnapshotMessage =
  typeof DeleteClusterSnapshotMessage.Type;

export const SnapshotErrorMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      SnapshotIdentifier: optionalKey(String1),
      SnapshotClusterIdentifier: optionalKey(String1),
      FailureCode: optionalKey(String1),
      FailureReason: optionalKey(String1),
    }).annotate({ identifier: "SnapshotErrorMessage" }),
  ),
);

export type SnapshotErrorMessage = typeof SnapshotErrorMessage.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Key: optionalKey(String1),
      Value: optionalKey(String1),
    }).annotate({ identifier: "Tag" }),
  ),
);

export type Tag = typeof Tag.Type;

export const VpcSecurityGroupMembership = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      VpcSecurityGroupId: optionalKey(String1),
      Status: optionalKey(String1),
    }).annotate({ identifier: "VpcSecurityGroupMembership" }),
  ),
);

export type VpcSecurityGroupMembership = typeof VpcSecurityGroupMembership.Type;

export const EncryptionContextMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, String1).check(
    isPropertyNames(
      Schema_String.check(isMinCodePoints(0), isMaxCodePoints(2147483647)),
    ).annotate({
      identifier: "EncryptionContextMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type EncryptionContextMap = typeof EncryptionContextMap.Type;

export const IntegrationError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ErrorCode: String1,
    ErrorMessage: optionalKey(String1),
  }).annotate({ identifier: "IntegrationError" }),
);

export type IntegrationError = typeof IntegrationError.Type;

export const AuthorizedTokenIssuer = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      TrustedTokenIssuerArn: optionalKey(String1),
      AuthorizedAudiencesList: optionalKey(
        awsXmlList(Schema_Array(String1), "member", true),
      ),
    }).annotate({ identifier: "AuthorizedTokenIssuer" }),
  ),
);

export type AuthorizedTokenIssuer = typeof AuthorizedTokenIssuer.Type;

export const ClusterVersion = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ClusterVersion: optionalKey(String1),
      ClusterParameterGroupFamily: optionalKey(String1),
      Description: optionalKey(String1),
    }).annotate({ identifier: "ClusterVersion" }),
  ),
);

export type ClusterVersion = typeof ClusterVersion.Type;

export const ResourcePolicy = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ResourceArn: optionalKey(String1),
      Policy: optionalKey(String1),
    }).annotate({ identifier: "ResourcePolicy" }),
  ),
);

export type ResourcePolicy = typeof ResourcePolicy.Type;

export const RecurringCharge = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      RecurringChargeAmount: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      RecurringChargeFrequency: optionalKey(String1),
    }).annotate({ identifier: "RecurringCharge" }),
  ),
);

export type RecurringCharge = typeof RecurringCharge.Type;

export const AccountWithRestoreAccess = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      AccountId: optionalKey(String1),
      AccountAlias: optionalKey(String1),
    }).annotate({ identifier: "AccountWithRestoreAccess" }),
  ),
);

export type AccountWithRestoreAccess = typeof AccountWithRestoreAccess.Type;

export const ClusterSecurityGroupMembership = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        ClusterSecurityGroupName: optionalKey(String1),
        Status: optionalKey(String1),
      }).annotate({ identifier: "ClusterSecurityGroupMembership" }),
    ),
);

export type ClusterSecurityGroupMembership =
  typeof ClusterSecurityGroupMembership.Type;

export const PendingModifiedValues = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      MasterUserPassword: optionalKey(
        Schema_String.annotate({ format: "password" }),
      ),
      NodeType: optionalKey(String1),
      NumberOfNodes: optionalKey(Schema_Number.check(Schema_isFinite())),
      ClusterType: optionalKey(String1),
      ClusterVersion: optionalKey(String1),
      AutomatedSnapshotRetentionPeriod: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      ClusterIdentifier: optionalKey(String1),
      PubliclyAccessible: optionalKey(Schema_Boolean),
      EnhancedVpcRouting: optionalKey(Schema_Boolean),
      MaintenanceTrackName: optionalKey(String1),
      EncryptionType: optionalKey(String1),
    }).annotate({ identifier: "PendingModifiedValues" }),
  ),
);

export type PendingModifiedValues = typeof PendingModifiedValues.Type;

export const RestoreStatus = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Status: optionalKey(String1),
      CurrentRestoreRateInMegaBytesPerSecond: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      SnapshotSizeInMegaBytes: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      ProgressInMegaBytes: optionalKey(Schema_Number.check(Schema_isFinite())),
      ElapsedTimeInSeconds: optionalKey(Schema_Number.check(Schema_isFinite())),
      EstimatedTimeToCompletionInSeconds: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "RestoreStatus" }),
  ),
);

export type RestoreStatus = typeof RestoreStatus.Type;

export const DataTransferProgress = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Status: optionalKey(String1),
      CurrentRateInMegaBytesPerSecond: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      TotalDataInMegaBytes: optionalKey(Schema_Number.check(Schema_isFinite())),
      DataTransferredInMegaBytes: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      EstimatedTimeToCompletionInSeconds: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      ElapsedTimeInSeconds: optionalKey(Schema_Number.check(Schema_isFinite())),
    }).annotate({ identifier: "DataTransferProgress" }),
  ),
);

export type DataTransferProgress = typeof DataTransferProgress.Type;

export const HsmStatus = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      HsmClientCertificateIdentifier: optionalKey(String1),
      HsmConfigurationIdentifier: optionalKey(String1),
      Status: optionalKey(String1),
    }).annotate({ identifier: "HsmStatus" }),
  ),
);

export type HsmStatus = typeof HsmStatus.Type;

export const ClusterSnapshotCopyStatus = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      DestinationRegion: optionalKey(String1),
      RetentionPeriod: optionalKey(Schema_Number.check(Schema_isFinite())),
      ManualSnapshotRetentionPeriod: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      SnapshotCopyGrantName: optionalKey(String1),
    }).annotate({ identifier: "ClusterSnapshotCopyStatus" }),
  ),
);

export type ClusterSnapshotCopyStatus = typeof ClusterSnapshotCopyStatus.Type;

export const ClusterNode = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      NodeRole: optionalKey(String1),
      PrivateIPAddress: optionalKey(String1),
      PublicIPAddress: optionalKey(String1),
    }).annotate({ identifier: "ClusterNode" }),
  ),
);

export type ClusterNode = typeof ClusterNode.Type;

export const ElasticIpStatus = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ElasticIp: optionalKey(String1),
      Status: optionalKey(String1),
    }).annotate({ identifier: "ElasticIpStatus" }),
  ),
);

export type ElasticIpStatus = typeof ElasticIpStatus.Type;

export const ClusterIamRole = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      IamRoleArn: optionalKey(String1),
      ApplyStatus: optionalKey(String1),
    }).annotate({ identifier: "ClusterIamRole" }),
  ),
);

export type ClusterIamRole = typeof ClusterIamRole.Type;

export const DeferredMaintenanceWindow = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      DeferMaintenanceIdentifier: optionalKey(String1),
      DeferMaintenanceStartTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      DeferMaintenanceEndTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
    }).annotate({ identifier: "DeferredMaintenanceWindow" }),
  ),
);

export type DeferredMaintenanceWindow = typeof DeferredMaintenanceWindow.Type;

export const ResizeInfo = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ResizeType: optionalKey(String1),
      AllowCancelResize: optionalKey(Schema_Boolean),
    }).annotate({ identifier: "ResizeInfo" }),
  ),
);

export type ResizeInfo = typeof ResizeInfo.Type;

export const NetworkInterface = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      NetworkInterfaceId: optionalKey(String1),
      SubnetId: optionalKey(String1),
      PrivateIpAddress: optionalKey(String1),
      AvailabilityZone: optionalKey(String1),
      Ipv6Address: optionalKey(String1),
    }).annotate({ identifier: "NetworkInterface" }),
  ),
);

export type NetworkInterface = typeof NetworkInterface.Type;

export const ResizeClusterMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClusterIdentifier: String1,
    ClusterType: optionalKey(String1),
    NodeType: optionalKey(String1),
    NumberOfNodes: optionalKey(Schema_Number.check(Schema_isFinite())),
    Classic: optionalKey(Schema_Boolean),
    ReservedNodeId: optionalKey(String1),
    TargetReservedNodeOfferingId: optionalKey(String1),
  }).annotate({ identifier: "ResizeClusterMessage" }),
);

export type ResizeClusterMessage = typeof ResizeClusterMessage.Type;

export const PauseClusterMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClusterIdentifier: String1,
  }).annotate({ identifier: "PauseClusterMessage" }),
);

export type PauseClusterMessage = typeof PauseClusterMessage.Type;

export const ResumeClusterMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClusterIdentifier: String1,
  }).annotate({ identifier: "ResumeClusterMessage" }),
);

export type ResumeClusterMessage = typeof ResumeClusterMessage.Type;

export const ServerlessIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NamespaceIdentifier: String1,
    WorkgroupIdentifier: String1,
  }).annotate({ identifier: "ServerlessIdentifier" }),
);

export type ServerlessIdentifier = typeof ServerlessIdentifier.Type;

export const ProvisionedIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClusterIdentifier: String1,
  }).annotate({ identifier: "ProvisionedIdentifier" }),
);

export type ProvisionedIdentifier = typeof ProvisionedIdentifier.Type;

export const AttributeValueTarget = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      AttributeValue: optionalKey(String1),
    }).annotate({ identifier: "AttributeValueTarget" }),
  ),
);

export type AttributeValueTarget = typeof AttributeValueTarget.Type;

export const RevisionTarget = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      DatabaseRevision: optionalKey(String1),
      Description: optionalKey(String1),
      DatabaseRevisionReleaseDate: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
    }).annotate({ identifier: "RevisionTarget" }),
  ),
);

export type RevisionTarget = typeof RevisionTarget.Type;

export const CertificateAssociation = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      CustomDomainName: optionalKey(String1),
      ClusterIdentifier: optionalKey(String1),
    }).annotate({ identifier: "CertificateAssociation" }),
  ),
);

export type CertificateAssociation = typeof CertificateAssociation.Type;

export const EventInfoMap = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      EventId: optionalKey(String1),
      EventCategories: optionalKey(
        awsXmlList(Schema_Array(String1), "EventCategory", true),
      ),
      EventDescription: optionalKey(String1),
      Severity: optionalKey(String1),
    }).annotate({ identifier: "EventInfoMap" }),
  ),
);

export type EventInfoMap = typeof EventInfoMap.Type;

export const S3TableLastIngestionTimeMap = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(Schema_String, String1).check(
      isPropertyNames(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(2147483647)),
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
    Struct({
      Text: optionalKey(String1),
      Link: optionalKey(String1),
    }).annotate({ identifier: "ReferenceLink" }),
  ),
);

export type ReferenceLink = typeof ReferenceLink.Type;

export const ClusterParameterStatus = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ParameterName: optionalKey(String1),
      ParameterApplyStatus: optionalKey(String1),
      ParameterApplyErrorDescription: optionalKey(String1),
    }).annotate({ identifier: "ClusterParameterStatus" }),
  ),
);

export type ClusterParameterStatus = typeof ClusterParameterStatus.Type;

export const SupportedOperation = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      OperationName: optionalKey(String1),
    }).annotate({ identifier: "SupportedOperation" }),
  ),
);

export type SupportedOperation = typeof SupportedOperation.Type;

export const SupportedPlatform = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Name: optionalKey(String1),
    }).annotate({ identifier: "SupportedPlatform" }),
  ),
);

export type SupportedPlatform = typeof SupportedPlatform.Type;

export const PartnerIntegrationInputMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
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
      Struct({
        DatabaseName: optionalKey(PartnerIntegrationDatabaseName),
        PartnerName: optionalKey(PartnerIntegrationPartnerName),
      }),
    ),
);

export type PartnerIntegrationOutputMessage =
  typeof PartnerIntegrationOutputMessage.Type;

export const DescribePartnersInputMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AccountId: PartnerIntegrationAccountId,
      ClusterIdentifier: PartnerIntegrationClusterIdentifier,
      DatabaseName: optionalKey(PartnerIntegrationDatabaseName),
      PartnerName: optionalKey(PartnerIntegrationPartnerName),
    }),
);

export type DescribePartnersInputMessage =
  typeof DescribePartnersInputMessage.Type;

export const EndpointAuthorization1 = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Grantor: optionalKey(String1),
      Grantee: optionalKey(String1),
      ClusterIdentifier: optionalKey(String1),
      AuthorizeTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      ClusterStatus: optionalKey(String1),
      Status: optionalKey(AuthorizationStatus),
      AllowedAllVPCs: optionalKey(Schema_Boolean),
      AllowedVPCs: optionalKey(
        awsXmlList(Schema_Array(String1), "VpcIdentifier", true),
      ),
      EndpointCount: optionalKey(Schema_Number.check(Schema_isFinite())),
    }),
  ),
);

export type EndpointAuthorization1 = typeof EndpointAuthorization1.Type;

export const EndpointAuthorization = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Grantor: optionalKey(String1),
      Grantee: optionalKey(String1),
      ClusterIdentifier: optionalKey(String1),
      AuthorizeTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      ClusterStatus: optionalKey(String1),
      Status: optionalKey(AuthorizationStatus),
      AllowedAllVPCs: optionalKey(Schema_Boolean),
      AllowedVPCs: optionalKey(
        awsXmlList(Schema_Array(String1), "VpcIdentifier", true),
      ),
      EndpointCount: optionalKey(Schema_Number.check(Schema_isFinite())),
    }).annotate({ identifier: "EndpointAuthorization" }),
  ),
);

export type EndpointAuthorization = typeof EndpointAuthorization.Type;

export const CreateAuthenticationProfileMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AuthenticationProfileName: AuthenticationProfileNameString,
      AuthenticationProfileContent: String1,
    }),
  );

export type CreateAuthenticationProfileMessage =
  typeof CreateAuthenticationProfileMessage.Type;

export const CreateAuthenticationProfileResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        AuthenticationProfileName: optionalKey(AuthenticationProfileNameString),
        AuthenticationProfileContent: optionalKey(String1),
      }),
    ),
  );

export type CreateAuthenticationProfileResult =
  typeof CreateAuthenticationProfileResult.Type;

export const DeleteAuthenticationProfileMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AuthenticationProfileName: AuthenticationProfileNameString,
    }),
  );

export type DeleteAuthenticationProfileMessage =
  typeof DeleteAuthenticationProfileMessage.Type;

export const DeleteAuthenticationProfileResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        AuthenticationProfileName: optionalKey(AuthenticationProfileNameString),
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
    Struct({
      AuthenticationProfileName: optionalKey(AuthenticationProfileNameString),
      AuthenticationProfileContent: optionalKey(String1),
    }).annotate({ identifier: "AuthenticationProfile" }),
  ),
);

export type AuthenticationProfile = typeof AuthenticationProfile.Type;

export const ModifyAquaInputMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClusterIdentifier: String1,
    AquaConfigurationStatus: optionalKey(AquaConfigurationStatus),
  }),
);

export type ModifyAquaInputMessage = typeof ModifyAquaInputMessage.Type;

export const DeleteCustomDomainAssociationMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClusterIdentifier: String1,
      CustomDomainName: CustomDomainNameString,
    }),
  );

export type DeleteCustomDomainAssociationMessage =
  typeof DeleteCustomDomainAssociationMessage.Type;

export const CreateCustomDomainAssociationMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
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
      Struct({
        CustomDomainName: optionalKey(CustomDomainNameString),
        CustomDomainCertificateArn: optionalKey(
          CustomDomainCertificateArnString,
        ),
        ClusterIdentifier: optionalKey(String1),
        CustomDomainCertExpiryTime: optionalKey(String1),
      }),
    ),
  );

export type CreateCustomDomainAssociationResult =
  typeof CreateCustomDomainAssociationResult.Type;

export const DescribeCustomDomainAssociationsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        CustomDomainName: optionalKey(CustomDomainNameString),
        CustomDomainCertificateArn: optionalKey(
          CustomDomainCertificateArnString,
        ),
        MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: optionalKey(String1),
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
  Struct({
    IntegrationArn: IntegrationArn,
  }),
);

export type DeleteIntegrationMessage = typeof DeleteIntegrationMessage.Type;

export const ModifyIntegrationMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IntegrationArn: IntegrationArn,
    Description: optionalKey(IntegrationDescription),
    IntegrationName: optionalKey(IntegrationName),
  }),
);

export type ModifyIntegrationMessage = typeof ModifyIntegrationMessage.Type;

export const ModifyQev2IdcApplicationMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Qev2IdcApplicationArn: String1,
      IdcDisplayName: optionalKey(IdcDisplayNameString),
    }),
);

export type ModifyQev2IdcApplicationMessage =
  typeof ModifyQev2IdcApplicationMessage.Type;

export const DescribeUsageLimitsMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      UsageLimitId: optionalKey(String1),
      ClusterIdentifier: optionalKey(String1),
      FeatureType: optionalKey(UsageLimitFeatureType),
      MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
      Marker: optionalKey(String1),
      TagKeys: optionalKey(awsXmlList(Schema_Array(String1), "TagKey", true)),
      TagValues: optionalKey(
        awsXmlList(Schema_Array(String1), "TagValue", true),
      ),
    }),
  ),
);

export type DescribeUsageLimitsMessage = typeof DescribeUsageLimitsMessage.Type;

export const ModifyUsageLimitMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UsageLimitId: String1,
    Amount: optionalKey(Schema_Number.check(Schema_isFinite())),
    BreachAction: optionalKey(UsageLimitBreachAction),
  }),
);

export type ModifyUsageLimitMessage = typeof ModifyUsageLimitMessage.Type;

export const DeregisterNamespaceOutputMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        Status: optionalKey(NamespaceRegistrationStatus),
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
      Struct({
        ConsumerArn: optionalKey(String1),
        Status: optionalKey(DataShareStatusForConsumer),
        MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: optionalKey(String1),
      }),
    ),
  );

export type DescribeDataSharesForConsumerMessage =
  typeof DescribeDataSharesForConsumerMessage.Type;

export const DescribeDataSharesForProducerMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        ProducerArn: optionalKey(String1),
        Status: optionalKey(DataShareStatusForProducer),
        MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: optionalKey(String1),
      }),
    ),
  );

export type DescribeDataSharesForProducerMessage =
  typeof DescribeDataSharesForProducerMessage.Type;

export const DescribeEventsMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      SourceIdentifier: optionalKey(String1),
      SourceType: optionalKey(SourceType),
      StartTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
      EndTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
      Duration: optionalKey(Schema_Number.check(Schema_isFinite())),
      MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
      Marker: optionalKey(String1),
    }),
  ),
);

export type DescribeEventsMessage = typeof DescribeEventsMessage.Type;

export const Event = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      SourceIdentifier: optionalKey(String1),
      SourceType: optionalKey(SourceType),
      Message: optionalKey(String1),
      EventCategories: optionalKey(
        awsXmlList(Schema_Array(String1), "EventCategory", true),
      ),
      Severity: optionalKey(String1),
      Date: optionalKey(Schema_String.annotate({ format: "date-time" })),
      EventId: optionalKey(String1),
    }).annotate({ identifier: "Event" }),
  ),
);

export type Event = typeof Event.Type;

export const DescribeInboundIntegrationsMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        IntegrationArn: optionalKey(InboundIntegrationArn),
        TargetArn: optionalKey(TargetArn),
        MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: optionalKey(String1),
      }),
    ),
  );

export type DescribeInboundIntegrationsMessage =
  typeof DescribeInboundIntegrationsMessage.Type;

export const DisableLoggingMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClusterIdentifier: String1,
    LogDestinationType: optionalKey(LogDestinationType),
    LogExports: optionalKey(awsXmlList(Schema_Array(String1), "member", true)),
  }),
);

export type DisableLoggingMessage = typeof DisableLoggingMessage.Type;

export const EnableLoggingMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClusterIdentifier: String1,
    BucketName: optionalKey(String1),
    S3KeyPrefix: optionalKey(S3KeyPrefixValue),
    LogDestinationType: optionalKey(LogDestinationType),
    LogExports: optionalKey(awsXmlList(Schema_Array(String1), "member", true)),
    S3TableKmsKeyId: optionalKey(String1),
    S3TableGranularity: optionalKey(String1),
  }),
);

export type EnableLoggingMessage = typeof EnableLoggingMessage.Type;

export const GetReservedNodeExchangeConfigurationOptionsInputMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ActionType: ReservedNodeExchangeActionType,
      ClusterIdentifier: optionalKey(String1),
      SnapshotIdentifier: optionalKey(String1),
      MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
      Marker: optionalKey(String1),
    }),
  );

export type GetReservedNodeExchangeConfigurationOptionsInputMessage =
  typeof GetReservedNodeExchangeConfigurationOptionsInputMessage.Type;

export const ModifyLakehouseConfigurationMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClusterIdentifier: String1,
      LakehouseRegistration: optionalKey(LakehouseRegistration),
      CatalogName: optionalKey(CatalogNameString),
      LakehouseIdcRegistration: optionalKey(LakehouseIdcRegistration),
      LakehouseIdcApplicationArn: optionalKey(String1),
      DryRun: optionalKey(Schema_Boolean),
    }),
  );

export type ModifyLakehouseConfigurationMessage =
  typeof ModifyLakehouseConfigurationMessage.Type;

export const UpdatePartnerStatusInputMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AccountId: PartnerIntegrationAccountId,
      ClusterIdentifier: PartnerIntegrationClusterIdentifier,
      DatabaseName: PartnerIntegrationDatabaseName,
      PartnerName: PartnerIntegrationPartnerName,
      Status: PartnerIntegrationStatus,
      StatusMessage: optionalKey(PartnerIntegrationStatusMessage),
    }),
);

export type UpdatePartnerStatusInputMessage =
  typeof UpdatePartnerStatusInputMessage.Type;

export const PartnerIntegrationInfo = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      DatabaseName: optionalKey(PartnerIntegrationDatabaseName),
      PartnerName: optionalKey(PartnerIntegrationPartnerName),
      Status: optionalKey(PartnerIntegrationStatus),
      StatusMessage: optionalKey(PartnerIntegrationStatusMessage),
      CreatedAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
      UpdatedAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
    }).annotate({ identifier: "PartnerIntegrationInfo" }),
  ),
);

export type PartnerIntegrationInfo = typeof PartnerIntegrationInfo.Type;

export const DataShareAssociation = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ConsumerIdentifier: optionalKey(String1),
      Status: optionalKey(DataShareStatus),
      ConsumerRegion: optionalKey(String1),
      CreatedDate: optionalKey(Schema_String.annotate({ format: "date-time" })),
      StatusChangeDate: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      ProducerAllowedWrites: optionalKey(Schema_Boolean),
      ConsumerAcceptedWrites: optionalKey(Schema_Boolean),
    }).annotate({ identifier: "DataShareAssociation" }),
  ),
);

export type DataShareAssociation = typeof DataShareAssociation.Type;

export const ClusterAssociatedToSchedule = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        ClusterIdentifier: optionalKey(String1),
        ScheduleAssociationState: optionalKey(ScheduleState),
      }).annotate({ identifier: "ClusterAssociatedToSchedule" }),
    ),
);

export type ClusterAssociatedToSchedule =
  typeof ClusterAssociatedToSchedule.Type;

export const Parameter = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ParameterName: optionalKey(String1),
      ParameterValue: optionalKey(String1),
      Description: optionalKey(String1),
      Source: optionalKey(String1),
      DataType: optionalKey(String1),
      AllowedValues: optionalKey(String1),
      ApplyType: optionalKey(ParameterApplyType),
      IsModifiable: optionalKey(Schema_Boolean),
      MinimumEngineVersion: optionalKey(String1),
    }).annotate({ identifier: "Parameter" }),
  ),
);

export type Parameter = typeof Parameter.Type;

export const SnapshotSortingEntity = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Attribute: SnapshotAttributeToSortBy,
    SortOrder: optionalKey(SortByOrder),
  }).annotate({ identifier: "SnapshotSortingEntity" }),
);

export type SnapshotSortingEntity = typeof SnapshotSortingEntity.Type;

export const DescribeIntegrationsFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: DescribeIntegrationsFilterName,
    Values: awsXmlList(Schema_Array(String1), "Value", true),
  }).annotate({ identifier: "DescribeIntegrationsFilter" }),
);

export type DescribeIntegrationsFilter = typeof DescribeIntegrationsFilter.Type;

export const NodeConfigurationOptionsFilter = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        Name: optionalKey(NodeConfigurationOptionsFilterName),
        Operator: optionalKey(OperatorType),
        Values: optionalKey(awsXmlList(Schema_Array(String1), "item", true)),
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
    Struct({
      NodeType: optionalKey(String1),
      NumberOfNodes: optionalKey(Schema_Number.check(Schema_isFinite())),
      EstimatedDiskUtilizationPercent: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      Mode: optionalKey(Mode),
    }).annotate({ identifier: "NodeConfigurationOption" }),
  ),
);

export type NodeConfigurationOption = typeof NodeConfigurationOption.Type;

export const ReservedNodeExchangeStatus = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ReservedNodeExchangeRequestId: optionalKey(String1),
      Status: optionalKey(ReservedNodeExchangeStatusType),
      RequestTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
      SourceReservedNodeId: optionalKey(String1),
      SourceReservedNodeType: optionalKey(String1),
      SourceReservedNodeCount: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      TargetReservedNodeOfferingId: optionalKey(String1),
      TargetReservedNodeType: optionalKey(String1),
      TargetReservedNodeCount: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "ReservedNodeExchangeStatus" }),
  ),
);

export type ReservedNodeExchangeStatus = typeof ReservedNodeExchangeStatus.Type;

export const ScheduledActionFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: ScheduledActionFilterName,
    Values: awsXmlList(Schema_Array(String1), "item", true),
  }).annotate({ identifier: "ScheduledActionFilter" }),
);

export type ScheduledActionFilter = typeof ScheduledActionFilter.Type;

export const TableRestoreStatus = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      TableRestoreRequestId: optionalKey(String1),
      Status: optionalKey(TableRestoreStatusType),
      Message: optionalKey(String1),
      RequestTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
      ProgressInMegaBytes: optionalKey(Schema_Number.check(Schema_isFinite())),
      TotalDataInMegaBytes: optionalKey(Schema_Number.check(Schema_isFinite())),
      ClusterIdentifier: optionalKey(String1),
      SnapshotIdentifier: optionalKey(String1),
      SourceDatabaseName: optionalKey(String1),
      SourceSchemaName: optionalKey(String1),
      SourceTableName: optionalKey(String1),
      TargetDatabaseName: optionalKey(String1),
      TargetSchemaName: optionalKey(String1),
      NewTableName: optionalKey(String1),
    }).annotate({ identifier: "TableRestoreStatus" }),
  ),
);

export type TableRestoreStatus = typeof TableRestoreStatus.Type;

export const AquaConfiguration = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      AquaStatus: optionalKey(AquaStatus),
      AquaConfigurationStatus: optionalKey(AquaConfigurationStatus),
    }).annotate({ identifier: "AquaConfiguration" }),
  ),
);

export type AquaConfiguration = typeof AquaConfiguration.Type;

export const IdentityFederationSetting = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Mode: optionalKey(IdentityFederationValue),
      Inherited: optionalKey(Schema_Boolean),
    }).annotate({ identifier: "IdentityFederationSetting" }),
  ),
);

export type IdentityFederationSetting = typeof IdentityFederationSetting.Type;

export const AccountIdentityFederation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Mode: IdentityFederationValue,
  }).annotate({ identifier: "AccountIdentityFederation" }),
);

export type AccountIdentityFederation = typeof AccountIdentityFederation.Type;

export const SystemRolesFederationSetting = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        Roles: optionalKey(
          awsXmlList(
            Schema_Array(SystemRoleName).check(isMinLength(0), isMaxLength(20)),
            "SystemRoleName",
            true,
          ),
        ),
        Inherited: optionalKey(Schema_Boolean),
      }).annotate({ identifier: "SystemRolesFederationSetting" }),
    ),
);

export type SystemRolesFederationSetting =
  typeof SystemRolesFederationSetting.Type;

export const AccountSystemRolesFederation = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        Roles: optionalKey(
          awsXmlList(
            Schema_Array(SystemRoleName).check(isMinLength(0), isMaxLength(20)),
            "SystemRoleName",
            true,
          ),
        ),
      }).annotate({ identifier: "AccountSystemRolesFederation" }),
    ),
);

export type AccountSystemRolesFederation =
  typeof AccountSystemRolesFederation.Type;

export const RecommendedAction = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Text: optionalKey(String1),
      Database: optionalKey(String1),
      Command: optionalKey(String1),
      Type: optionalKey(RecommendedActionType),
    }).annotate({ identifier: "RecommendedAction" }),
  ),
);

export type RecommendedAction = typeof RecommendedAction.Type;

export const LakeFormationQuery = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Authorization: ServiceAuthorization,
  }).annotate({ identifier: "LakeFormationQuery" }),
);

export type LakeFormationQuery = typeof LakeFormationQuery.Type;

export const ReadWriteAccess = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Authorization: ServiceAuthorization,
  }).annotate({ identifier: "ReadWriteAccess" }),
);

export type ReadWriteAccess = typeof ReadWriteAccess.Type;

export const Connect = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Authorization: ServiceAuthorization,
  }).annotate({ identifier: "Connect" }),
);

export type Connect = typeof Connect.Type;

export const BatchDeleteClusterSnapshotsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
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
      Struct({
        Resources: optionalKey(
          awsXmlList(Schema_Array(String1), "String", true),
        ),
        Errors: optionalKey(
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

export const CreateClusterParameterGroupMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ParameterGroupName: String1,
      ParameterGroupFamily: String1,
      Description: String1,
      Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }),
  );

export type CreateClusterParameterGroupMessage =
  typeof CreateClusterParameterGroupMessage.Type;

export const CreateClusterSecurityGroupMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClusterSecurityGroupName: String1,
      Description: String1,
      Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }),
  );

export type CreateClusterSecurityGroupMessage =
  typeof CreateClusterSecurityGroupMessage.Type;

export const CreateClusterSnapshotMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SnapshotIdentifier: String1,
      ClusterIdentifier: String1,
      ManualSnapshotRetentionPeriod: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }),
);

export type CreateClusterSnapshotMessage =
  typeof CreateClusterSnapshotMessage.Type;

export const CreateClusterSubnetGroupMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ClusterSubnetGroupName: String1,
      Description: String1,
      SubnetIds: awsXmlList(Schema_Array(String1), "SubnetIdentifier", true),
      Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }),
);

export type CreateClusterSubnetGroupMessage =
  typeof CreateClusterSubnetGroupMessage.Type;

export const CreateEventSubscriptionMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SubscriptionName: String1,
      SnsTopicArn: String1,
      SourceType: optionalKey(String1),
      SourceIds: optionalKey(
        awsXmlList(Schema_Array(String1), "SourceId", true),
      ),
      EventCategories: optionalKey(
        awsXmlList(Schema_Array(String1), "EventCategory", true),
      ),
      Severity: optionalKey(String1),
      Enabled: optionalKey(Schema_Boolean),
      Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }),
);

export type CreateEventSubscriptionMessage =
  typeof CreateEventSubscriptionMessage.Type;

export const CreateHsmClientCertificateMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      HsmClientCertificateIdentifier: String1,
      Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }),
  );

export type CreateHsmClientCertificateMessage =
  typeof CreateHsmClientCertificateMessage.Type;

export const CreateHsmConfigurationMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      HsmConfigurationIdentifier: String1,
      Description: String1,
      HsmIpAddress: String1,
      HsmPartitionName: String1,
      HsmPartitionPassword: String1,
      HsmServerPublicCertificate: String1,
      Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }),
);

export type CreateHsmConfigurationMessage =
  typeof CreateHsmConfigurationMessage.Type;

export const CreateQev2IdcApplicationMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      IdcInstanceArn: String1,
      Qev2IdcApplicationName: Qev2IdcApplicationName,
      IdcDisplayName: IdcDisplayNameString,
      Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }),
);

export type CreateQev2IdcApplicationMessage =
  typeof CreateQev2IdcApplicationMessage.Type;

export const CreateSnapshotCopyGrantMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SnapshotCopyGrantName: String1,
      KmsKeyId: optionalKey(String1),
      Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }),
);

export type CreateSnapshotCopyGrantMessage =
  typeof CreateSnapshotCopyGrantMessage.Type;

export const CreateSnapshotScheduleMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        ScheduleDefinitions: optionalKey(
          awsXmlList(Schema_Array(String1), "ScheduleDefinition", true),
        ),
        ScheduleIdentifier: optionalKey(String1),
        ScheduleDescription: optionalKey(String1),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
        DryRun: optionalKey(Schema_Boolean),
        NextInvocations: optionalKey(Schema_Number.check(Schema_isFinite())),
      }),
    ),
);

export type CreateSnapshotScheduleMessage =
  typeof CreateSnapshotScheduleMessage.Type;

export const CreateTagsMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceName: String1,
    Tags: awsXmlList(Schema_Array(Tag), "Tag", true),
  }),
);

export type CreateTagsMessage = typeof CreateTagsMessage.Type;

export const CreateUsageLimitMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClusterIdentifier: String1,
    FeatureType: UsageLimitFeatureType,
    LimitType: UsageLimitLimitType,
    Amount: Schema_Number.check(Schema_isFinite()),
    Period: optionalKey(UsageLimitPeriod),
    BreachAction: optionalKey(UsageLimitBreachAction),
    Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
  }),
);

export type CreateUsageLimitMessage = typeof CreateUsageLimitMessage.Type;

export const UsageLimit1 = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      UsageLimitId: optionalKey(String1),
      ClusterIdentifier: optionalKey(String1),
      FeatureType: optionalKey(UsageLimitFeatureType),
      LimitType: optionalKey(UsageLimitLimitType),
      Amount: optionalKey(Schema_Number.check(Schema_isFinite())),
      Period: optionalKey(UsageLimitPeriod),
      BreachAction: optionalKey(UsageLimitBreachAction),
      Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }),
  ),
);

export type UsageLimit1 = typeof UsageLimit1.Type;

export const ClusterParameterGroup = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ParameterGroupName: optionalKey(String1),
      ParameterGroupFamily: optionalKey(String1),
      Description: optionalKey(String1),
      Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }).annotate({ identifier: "ClusterParameterGroup" }),
  ),
);

export type ClusterParameterGroup = typeof ClusterParameterGroup.Type;

export const EventSubscription = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      CustomerAwsId: optionalKey(String1),
      CustSubscriptionId: optionalKey(String1),
      SnsTopicArn: optionalKey(String1),
      Status: optionalKey(String1),
      SubscriptionCreationTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      SourceType: optionalKey(String1),
      SourceIdsList: optionalKey(
        awsXmlList(Schema_Array(String1), "SourceId", true),
      ),
      EventCategoriesList: optionalKey(
        awsXmlList(Schema_Array(String1), "EventCategory", true),
      ),
      Severity: optionalKey(String1),
      Enabled: optionalKey(Schema_Boolean),
      Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }).annotate({ identifier: "EventSubscription" }),
  ),
);

export type EventSubscription = typeof EventSubscription.Type;

export const HsmClientCertificate = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      HsmClientCertificateIdentifier: optionalKey(String1),
      HsmClientCertificatePublicKey: optionalKey(String1),
      Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }).annotate({ identifier: "HsmClientCertificate" }),
  ),
);

export type HsmClientCertificate = typeof HsmClientCertificate.Type;

export const HsmConfiguration = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      HsmConfigurationIdentifier: optionalKey(String1),
      Description: optionalKey(String1),
      HsmIpAddress: optionalKey(String1),
      HsmPartitionName: optionalKey(String1),
      Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }).annotate({ identifier: "HsmConfiguration" }),
  ),
);

export type HsmConfiguration = typeof HsmConfiguration.Type;

export const Qev2IdcApplication = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      IdcInstanceArn: optionalKey(String1),
      Qev2IdcApplicationName: optionalKey(Qev2IdcApplicationName),
      Qev2IdcApplicationArn: optionalKey(String1),
      IdcManagedApplicationArn: optionalKey(String1),
      IdcOnboardStatus: optionalKey(String1),
      IdcDisplayName: optionalKey(IdcDisplayNameString),
      Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }).annotate({ identifier: "Qev2IdcApplication" }),
  ),
);

export type Qev2IdcApplication = typeof Qev2IdcApplication.Type;

export const SnapshotCopyGrant = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      SnapshotCopyGrantName: optionalKey(String1),
      KmsKeyId: optionalKey(String1),
      Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }).annotate({ identifier: "SnapshotCopyGrant" }),
  ),
);

export type SnapshotCopyGrant = typeof SnapshotCopyGrant.Type;

export const TaggedResource = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Tag: optionalKey(Tag),
      ResourceName: optionalKey(String1),
      ResourceType: optionalKey(String1),
    }).annotate({ identifier: "TaggedResource" }),
  ),
);

export type TaggedResource = typeof TaggedResource.Type;

export const UsageLimit = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      UsageLimitId: optionalKey(String1),
      ClusterIdentifier: optionalKey(String1),
      FeatureType: optionalKey(UsageLimitFeatureType),
      LimitType: optionalKey(UsageLimitLimitType),
      Amount: optionalKey(Schema_Number.check(Schema_isFinite())),
      Period: optionalKey(UsageLimitPeriod),
      BreachAction: optionalKey(UsageLimitBreachAction),
      Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }).annotate({ identifier: "UsageLimit" }),
  ),
);

export type UsageLimit = typeof UsageLimit.Type;

export const EC2SecurityGroup = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Status: optionalKey(String1),
      EC2SecurityGroupName: optionalKey(String1),
      EC2SecurityGroupOwnerId: optionalKey(String1),
      Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }).annotate({ identifier: "EC2SecurityGroup" }),
  ),
);

export type EC2SecurityGroup = typeof EC2SecurityGroup.Type;

export const IPRange = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Status: optionalKey(String1),
      CIDRIP: optionalKey(String1),
      Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }).annotate({ identifier: "IPRange" }),
  ),
);

export type IPRange = typeof IPRange.Type;

export const CreateIntegrationMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SourceArn: SourceArn,
    TargetArn: TargetArn,
    IntegrationName: IntegrationName,
    KMSKeyId: optionalKey(String1),
    TagList: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    AdditionalEncryptionContext: optionalKey(
      awsXmlMap(EncryptionContextMap, "key", "value", false, true),
    ),
    Description: optionalKey(IntegrationDescription),
  }),
);

export type CreateIntegrationMessage = typeof CreateIntegrationMessage.Type;

export const Integration1 = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      IntegrationArn: optionalKey(IntegrationArn),
      IntegrationName: optionalKey(IntegrationName),
      SourceArn: optionalKey(SourceArn),
      TargetArn: optionalKey(TargetArn),
      Status: optionalKey(ZeroETLIntegrationStatus),
      Errors: optionalKey(
        awsXmlList(Schema_Array(IntegrationError), "IntegrationError", true),
      ),
      CreateTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
      Description: optionalKey(Description),
      KMSKeyId: optionalKey(String1),
      AdditionalEncryptionContext: optionalKey(
        awsXmlMap(EncryptionContextMap, "key", "value", false, true),
      ),
      Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }),
  ),
);

export type Integration1 = typeof Integration1.Type;

export const InboundIntegration = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      IntegrationArn: optionalKey(InboundIntegrationArn),
      SourceArn: optionalKey(String1),
      TargetArn: optionalKey(TargetArn),
      Status: optionalKey(ZeroETLIntegrationStatus),
      Errors: optionalKey(
        awsXmlList(Schema_Array(IntegrationError), "IntegrationError", true),
      ),
      CreateTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
    }).annotate({ identifier: "InboundIntegration" }),
  ),
);

export type InboundIntegration = typeof InboundIntegration.Type;

export const Integration = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      IntegrationArn: optionalKey(IntegrationArn),
      IntegrationName: optionalKey(IntegrationName),
      SourceArn: optionalKey(SourceArn),
      TargetArn: optionalKey(TargetArn),
      Status: optionalKey(ZeroETLIntegrationStatus),
      Errors: optionalKey(
        awsXmlList(Schema_Array(IntegrationError), "IntegrationError", true),
      ),
      CreateTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
      Description: optionalKey(Description),
      KMSKeyId: optionalKey(String1),
      AdditionalEncryptionContext: optionalKey(
        awsXmlMap(EncryptionContextMap, "key", "value", false, true),
      ),
      Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }).annotate({ identifier: "Integration" }),
  ),
);

export type Integration = typeof Integration.Type;

export const ClusterVersionsMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Marker: optionalKey(String1),
      ClusterVersions: optionalKey(
        awsXmlList(Schema_Array(ClusterVersion), "ClusterVersion", true),
      ),
    }),
  ),
);

export type ClusterVersionsMessage = typeof ClusterVersionsMessage.Type;

export const GetResourcePolicyResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ResourcePolicy: optionalKey(ResourcePolicy),
    }),
  ),
);

export type GetResourcePolicyResult = typeof GetResourcePolicyResult.Type;

export const PutResourcePolicyResult = GetResourcePolicyResult;

export type PutResourcePolicyResult = typeof PutResourcePolicyResult.Type;

export const ReservedNode = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ReservedNodeId: optionalKey(String1),
      ReservedNodeOfferingId: optionalKey(String1),
      NodeType: optionalKey(String1),
      StartTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
      Duration: optionalKey(Schema_Number.check(Schema_isFinite())),
      FixedPrice: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      UsagePrice: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CurrencyCode: optionalKey(String1),
      NodeCount: optionalKey(Schema_Number.check(Schema_isFinite())),
      State: optionalKey(String1),
      OfferingType: optionalKey(String1),
      RecurringCharges: optionalKey(
        awsXmlList(Schema_Array(RecurringCharge), "RecurringCharge", true),
      ),
      ReservedNodeOfferingType: optionalKey(ReservedNodeOfferingType),
    }).annotate({ identifier: "ReservedNode" }),
  ),
);

export type ReservedNode = typeof ReservedNode.Type;

export const ReservedNodeOffering = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ReservedNodeOfferingId: optionalKey(String1),
      NodeType: optionalKey(String1),
      Duration: optionalKey(Schema_Number.check(Schema_isFinite())),
      FixedPrice: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      UsagePrice: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CurrencyCode: optionalKey(String1),
      OfferingType: optionalKey(String1),
      RecurringCharges: optionalKey(
        awsXmlList(Schema_Array(RecurringCharge), "RecurringCharge", true),
      ),
      ReservedNodeOfferingType: optionalKey(ReservedNodeOfferingType),
    }).annotate({ identifier: "ReservedNodeOffering" }),
  ),
);

export type ReservedNodeOffering = typeof ReservedNodeOffering.Type;

export const Snapshot = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      SnapshotIdentifier: optionalKey(String1),
      ClusterIdentifier: optionalKey(String1),
      SnapshotCreateTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      Status: optionalKey(String1),
      Port: optionalKey(Schema_Number.check(Schema_isFinite())),
      AvailabilityZone: optionalKey(String1),
      ClusterCreateTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      MasterUsername: optionalKey(String1),
      ClusterVersion: optionalKey(String1),
      EngineFullVersion: optionalKey(String1),
      SnapshotType: optionalKey(String1),
      NodeType: optionalKey(String1),
      NumberOfNodes: optionalKey(Schema_Number.check(Schema_isFinite())),
      DBName: optionalKey(String1),
      VpcId: optionalKey(String1),
      Encrypted: optionalKey(Schema_Boolean),
      KmsKeyId: optionalKey(String1),
      EncryptedWithHSM: optionalKey(Schema_Boolean),
      AccountsWithRestoreAccess: optionalKey(
        awsXmlList(
          Schema_Array(AccountWithRestoreAccess),
          "AccountWithRestoreAccess",
          true,
        ),
      ),
      OwnerAccount: optionalKey(String1),
      TotalBackupSizeInMegaBytes: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      ActualIncrementalBackupSizeInMegaBytes: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      BackupProgressInMegaBytes: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CurrentBackupRateInMegaBytesPerSecond: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      EstimatedSecondsToCompletion: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      ElapsedTimeInSeconds: optionalKey(Schema_Number.check(Schema_isFinite())),
      SourceRegion: optionalKey(String1),
      Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
      RestorableNodeTypes: optionalKey(
        awsXmlList(Schema_Array(String1), "NodeType", true),
      ),
      EnhancedVpcRouting: optionalKey(Schema_Boolean),
      MaintenanceTrackName: optionalKey(String1),
      ManualSnapshotRetentionPeriod: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      ManualSnapshotRemainingDays: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      SnapshotRetentionStartTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      MasterPasswordSecretArn: optionalKey(String1),
      MasterPasswordSecretKmsKeyId: optionalKey(String1),
      SnapshotArn: optionalKey(String1),
    }).annotate({ identifier: "Snapshot" }),
  ),
);

export type Snapshot = typeof Snapshot.Type;

export const SecondaryClusterInfo = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      AvailabilityZone: optionalKey(String1),
      ClusterNodes: optionalKey(
        awsXmlList(Schema_Array(ClusterNode), "member", true),
      ),
    }).annotate({ identifier: "SecondaryClusterInfo" }),
  ),
);

export type SecondaryClusterInfo = typeof SecondaryClusterInfo.Type;

export const VpcEndpoint = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      VpcEndpointId: optionalKey(String1),
      VpcId: optionalKey(String1),
      NetworkInterfaces: optionalKey(
        awsXmlList(Schema_Array(NetworkInterface), "NetworkInterface", true),
      ),
    }).annotate({ identifier: "VpcEndpoint" }),
  ),
);

export type VpcEndpoint = typeof VpcEndpoint.Type;

export const ScheduledActionType = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ResizeCluster: optionalKey(ResizeClusterMessage),
      PauseCluster: optionalKey(PauseClusterMessage),
      ResumeCluster: optionalKey(ResumeClusterMessage),
    }).annotate({ identifier: "ScheduledActionType" }),
  ),
);

export type ScheduledActionType = typeof ScheduledActionType.Type;

export const NamespaceIdentifierUnion = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        ServerlessIdentifier: ServerlessIdentifier,
      }).annotate({ title: "ServerlessIdentifier" }),
      Struct({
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
    Struct({
      AttributeName: optionalKey(String1),
      AttributeValues: optionalKey(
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
    Struct({
      ClusterIdentifier: optionalKey(String1),
      CurrentDatabaseRevision: optionalKey(String1),
      DatabaseRevisionReleaseDate: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      RevisionTargets: optionalKey(
        awsXmlList(Schema_Array(RevisionTarget), "RevisionTarget", true),
      ),
    }).annotate({ identifier: "ClusterDbRevision" }),
  ),
);

export type ClusterDbRevision = typeof ClusterDbRevision.Type;

export const Association = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      CustomDomainCertificateArn: optionalKey(String1),
      CustomDomainCertificateExpiryDate: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      CertificateAssociations: optionalKey(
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
    Struct({
      SourceType: optionalKey(String1),
      Events: optionalKey(
        awsXmlList(Schema_Array(EventInfoMap), "EventInfoMap", true),
      ),
    }).annotate({ identifier: "EventCategoriesMap" }),
  ),
);

export type EventCategoriesMap = typeof EventCategoriesMap.Type;

export const S3TablePublishStatus = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      S3Tables: optionalKey(awsXmlList(Schema_Array(String1), "member", true)),
      S3TableNamespace: optionalKey(String1),
      S3TableGranularity: optionalKey(String1),
      EnabledAll: optionalKey(Schema_Boolean),
      LastIngestionTimes: optionalKey(
        awsXmlMap(S3TableLastIngestionTimeMap, "key", "value", false, true),
      ),
    }).annotate({ identifier: "S3TablePublishStatus" }),
  ),
);

export type S3TablePublishStatus = typeof S3TablePublishStatus.Type;

export const ClusterParameterGroupStatus = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        ParameterGroupName: optionalKey(String1),
        ParameterApplyStatus: optionalKey(String1),
        ClusterParameterStatusList: optionalKey(
          awsXmlList(Schema_Array(ClusterParameterStatus), "member", true),
        ),
      }).annotate({ identifier: "ClusterParameterGroupStatus" }),
    ),
);

export type ClusterParameterGroupStatus =
  typeof ClusterParameterGroupStatus.Type;

export const UpdateTarget = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      MaintenanceTrackName: optionalKey(String1),
      DatabaseVersion: optionalKey(String1),
      SupportedOperations: optionalKey(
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
    Struct({
      Name: optionalKey(String1),
      SupportedPlatforms: optionalKey(
        awsXmlList(Schema_Array(SupportedPlatform), "SupportedPlatform", true),
      ),
    }).annotate({ identifier: "AvailabilityZone" }),
  ),
);

export type AvailabilityZone = typeof AvailabilityZone.Type;

export const EndpointAuthorizationList = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      EndpointAuthorizationList: optionalKey(
        awsXmlList(Schema_Array(EndpointAuthorization), "member", true),
      ),
      Marker: optionalKey(String1),
    }),
  ),
);

export type EndpointAuthorizationList = typeof EndpointAuthorizationList.Type;

export const DescribeAuthenticationProfilesResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        AuthenticationProfiles: optionalKey(
          awsXmlList(Schema_Array(AuthenticationProfile), "member", true),
        ),
      }),
    ),
  );

export type DescribeAuthenticationProfilesResult =
  typeof DescribeAuthenticationProfilesResult.Type;

export const EventsMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Marker: optionalKey(String1),
      Events: optionalKey(awsXmlList(Schema_Array(Event), "Event", true)),
    }),
  ),
);

export type EventsMessage = typeof EventsMessage.Type;

export const DescribePartnersOutputMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        PartnerIntegrationInfoList: optionalKey(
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
    Struct({
      DataShareArn: optionalKey(String1),
      ProducerArn: optionalKey(String1),
      AllowPubliclyAccessibleConsumers: optionalKey(Schema_Boolean),
      DataShareAssociations: optionalKey(
        awsXmlList(Schema_Array(DataShareAssociation), "member", true),
      ),
      ManagedBy: optionalKey(String1),
      DataShareType: optionalKey(DataShareType),
    }),
  ),
);

export type DataShare1 = typeof DataShare1.Type;

export const DataShare = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      DataShareArn: optionalKey(String1),
      ProducerArn: optionalKey(String1),
      AllowPubliclyAccessibleConsumers: optionalKey(Schema_Boolean),
      DataShareAssociations: optionalKey(
        awsXmlList(Schema_Array(DataShareAssociation), "member", true),
      ),
      ManagedBy: optionalKey(String1),
      DataShareType: optionalKey(DataShareType),
    }).annotate({ identifier: "DataShare" }),
  ),
);

export type DataShare = typeof DataShare.Type;

export const SnapshotSchedule1 = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ScheduleDefinitions: optionalKey(
        awsXmlList(Schema_Array(String1), "ScheduleDefinition", true),
      ),
      ScheduleIdentifier: optionalKey(String1),
      ScheduleDescription: optionalKey(String1),
      Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
      NextInvocations: optionalKey(
        awsXmlList(
          Schema_Array(Schema_String.annotate({ format: "date-time" })),
          "SnapshotTime",
          true,
        ),
      ),
      AssociatedClusterCount: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      AssociatedClusters: optionalKey(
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
    Struct({
      ScheduleDefinitions: optionalKey(
        awsXmlList(Schema_Array(String1), "ScheduleDefinition", true),
      ),
      ScheduleIdentifier: optionalKey(String1),
      ScheduleDescription: optionalKey(String1),
      Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
      NextInvocations: optionalKey(
        awsXmlList(
          Schema_Array(Schema_String.annotate({ format: "date-time" })),
          "SnapshotTime",
          true,
        ),
      ),
      AssociatedClusterCount: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      AssociatedClusters: optionalKey(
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
      Struct({
        Parameters: optionalKey(
          awsXmlList(Schema_Array(Parameter), "Parameter", true),
        ),
        Marker: optionalKey(String1),
      }),
    ),
);

export type ClusterParameterGroupDetails =
  typeof ClusterParameterGroupDetails.Type;

export const ModifyClusterParameterGroupMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ParameterGroupName: String1,
      Parameters: awsXmlList(Schema_Array(Parameter), "Parameter", true),
    }),
  );

export type ModifyClusterParameterGroupMessage =
  typeof ModifyClusterParameterGroupMessage.Type;

export const ResetClusterParameterGroupMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ParameterGroupName: String1,
      ResetAllParameters: optionalKey(Schema_Boolean),
      Parameters: optionalKey(
        awsXmlList(Schema_Array(Parameter), "Parameter", true),
      ),
    }),
  );

export type ResetClusterParameterGroupMessage =
  typeof ResetClusterParameterGroupMessage.Type;

export const DefaultClusterParameters = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ParameterGroupFamily: optionalKey(String1),
      Marker: optionalKey(String1),
      Parameters: optionalKey(
        awsXmlList(Schema_Array(Parameter), "Parameter", true),
      ),
    }).annotate({ identifier: "DefaultClusterParameters" }),
  ),
);

export type DefaultClusterParameters = typeof DefaultClusterParameters.Type;

export const DescribeClusterSnapshotsMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        ClusterIdentifier: optionalKey(String1),
        SnapshotIdentifier: optionalKey(String1),
        SnapshotArn: optionalKey(String1),
        SnapshotType: optionalKey(String1),
        StartTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
        EndTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
        MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: optionalKey(String1),
        OwnerAccount: optionalKey(String1),
        TagKeys: optionalKey(awsXmlList(Schema_Array(String1), "TagKey", true)),
        TagValues: optionalKey(
          awsXmlList(Schema_Array(String1), "TagValue", true),
        ),
        ClusterExists: optionalKey(Schema_Boolean),
        SortingEntities: optionalKey(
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
      Struct({
        IntegrationArn: optionalKey(IntegrationArn),
        MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
        Marker: optionalKey(String1),
        Filters: optionalKey(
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
      Struct({
        ActionType: ActionType,
        ClusterIdentifier: optionalKey(String1),
        SnapshotIdentifier: optionalKey(String1),
        SnapshotArn: optionalKey(String1),
        OwnerAccount: optionalKey(String1),
        Filters: optionalKey(
          awsXmlList(
            Schema_Array(NodeConfigurationOptionsFilter),
            "NodeConfigurationOptionsFilter",
            true,
          ),
        ),
        Marker: optionalKey(String1),
        MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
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
      Struct({
        NodeConfigurationOptionList: optionalKey(
          awsXmlList(
            Schema_Array(NodeConfigurationOption),
            "NodeConfigurationOption",
            true,
          ),
        ),
        Marker: optionalKey(String1),
      }),
    ),
);

export type NodeConfigurationOptionsMessage =
  typeof NodeConfigurationOptionsMessage.Type;

export const DescribeReservedNodeExchangeStatusOutputMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        ReservedNodeExchangeStatusDetails: optionalKey(
          awsXmlList(
            Schema_Array(ReservedNodeExchangeStatus),
            "ReservedNodeExchangeStatus",
            true,
          ),
        ),
        Marker: optionalKey(String1),
      }),
    ),
  );

export type DescribeReservedNodeExchangeStatusOutputMessage =
  typeof DescribeReservedNodeExchangeStatusOutputMessage.Type;

export const DescribeScheduledActionsMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        ScheduledActionName: optionalKey(String1),
        TargetActionType: optionalKey(ScheduledActionTypeValues),
        StartTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
        EndTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
        Active: optionalKey(Schema_Boolean),
        Filters: optionalKey(
          awsXmlList(
            Schema_Array(ScheduledActionFilter),
            "ScheduledActionFilter",
            true,
          ),
        ),
        Marker: optionalKey(String1),
        MaxRecords: optionalKey(Schema_Number.check(Schema_isFinite())),
      }),
    ),
);

export type DescribeScheduledActionsMessage =
  typeof DescribeScheduledActionsMessage.Type;

export const TableRestoreStatusMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      TableRestoreStatusDetails: optionalKey(
        awsXmlList(
          Schema_Array(TableRestoreStatus),
          "TableRestoreStatus",
          true,
        ),
      ),
      Marker: optionalKey(String1),
    }),
  ),
);

export type TableRestoreStatusMessage = typeof TableRestoreStatusMessage.Type;

export const RestoreTableFromClusterSnapshotResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        TableRestoreStatus: optionalKey(TableRestoreStatus),
      }),
    ),
  );

export type RestoreTableFromClusterSnapshotResult =
  typeof RestoreTableFromClusterSnapshotResult.Type;

export const ModifyAquaOutputMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      AquaConfiguration: optionalKey(AquaConfiguration),
    }),
  ),
);

export type ModifyAquaOutputMessage = typeof ModifyAquaOutputMessage.Type;

export const IdentityConfiguration = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      IdentityFederation: optionalKey(IdentityFederationSetting),
      SystemRolesFederation: optionalKey(SystemRolesFederationSetting),
    }).annotate({ identifier: "IdentityConfiguration" }),
  ),
);

export type IdentityConfiguration = typeof IdentityConfiguration.Type;

export const AccountIdentityConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        IdentityFederation: optionalKey(AccountIdentityFederation),
        SystemRolesFederation: optionalKey(AccountSystemRolesFederation),
      }).annotate({ identifier: "AccountIdentityConfiguration" }),
    ),
);

export type AccountIdentityConfiguration =
  typeof AccountIdentityConfiguration.Type;

export const Recommendation = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Id: optionalKey(String1),
      ClusterIdentifier: optionalKey(String1),
      NamespaceArn: optionalKey(String1),
      CreatedAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
      RecommendationType: optionalKey(String1),
      Title: optionalKey(String1),
      Description: optionalKey(String1),
      Observation: optionalKey(String1),
      ImpactRanking: optionalKey(ImpactRankingType),
      RecommendationText: optionalKey(String1),
      RecommendedActions: optionalKey(
        awsXmlList(Schema_Array(RecommendedAction), "RecommendedAction", true),
      ),
      ReferenceLinks: optionalKey(
        awsXmlList(Schema_Array(ReferenceLink), "ReferenceLink", true),
      ),
    }).annotate({ identifier: "Recommendation" }),
  ),
);

export type Recommendation = typeof Recommendation.Type;

export const LakeFormationScopeUnion = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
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
  Union(
    [
      Struct({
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
  Union(
    [
      Struct({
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
      Struct({
        ClusterParameterGroup: optionalKey(ClusterParameterGroup),
      }),
    ),
  );

export type CreateClusterParameterGroupResult =
  typeof CreateClusterParameterGroupResult.Type;

export const ClusterParameterGroupsMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        Marker: optionalKey(String1),
        ParameterGroups: optionalKey(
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
      Struct({
        EventSubscription: optionalKey(EventSubscription),
      }),
    ),
);

export type CreateEventSubscriptionResult =
  typeof CreateEventSubscriptionResult.Type;

export const EventSubscriptionsMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Marker: optionalKey(String1),
      EventSubscriptionsList: optionalKey(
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
      Struct({
        HsmClientCertificate: optionalKey(HsmClientCertificate),
      }),
    ),
  );

export type CreateHsmClientCertificateResult =
  typeof CreateHsmClientCertificateResult.Type;

export const HsmClientCertificateMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        Marker: optionalKey(String1),
        HsmClientCertificates: optionalKey(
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
      Struct({
        HsmConfiguration: optionalKey(HsmConfiguration),
      }),
    ),
);

export type CreateHsmConfigurationResult =
  typeof CreateHsmConfigurationResult.Type;

export const HsmConfigurationMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Marker: optionalKey(String1),
      HsmConfigurations: optionalKey(
        awsXmlList(Schema_Array(HsmConfiguration), "HsmConfiguration", true),
      ),
    }),
  ),
);

export type HsmConfigurationMessage = typeof HsmConfigurationMessage.Type;

export const CreateQev2IdcApplicationResult = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        Qev2IdcApplication: optionalKey(Qev2IdcApplication),
      }),
    ),
);

export type CreateQev2IdcApplicationResult =
  typeof CreateQev2IdcApplicationResult.Type;

export const DescribeQev2IdcApplicationsResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        Qev2IdcApplications: optionalKey(
          awsXmlList(Schema_Array(Qev2IdcApplication), "member", true),
        ),
        Marker: optionalKey(String1),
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
      Struct({
        SnapshotCopyGrant: optionalKey(SnapshotCopyGrant),
      }),
    ),
);

export type CreateSnapshotCopyGrantResult =
  typeof CreateSnapshotCopyGrantResult.Type;

export const SnapshotCopyGrantMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Marker: optionalKey(String1),
      SnapshotCopyGrants: optionalKey(
        awsXmlList(Schema_Array(SnapshotCopyGrant), "SnapshotCopyGrant", true),
      ),
    }),
  ),
);

export type SnapshotCopyGrantMessage = typeof SnapshotCopyGrantMessage.Type;

export const TaggedResourceListMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      TaggedResources: optionalKey(
        awsXmlList(Schema_Array(TaggedResource), "TaggedResource", true),
      ),
      Marker: optionalKey(String1),
    }),
  ),
);

export type TaggedResourceListMessage = typeof TaggedResourceListMessage.Type;

export const UsageLimitList = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      UsageLimits: optionalKey(
        awsXmlList(Schema_Array(UsageLimit), "member", true),
      ),
      Marker: optionalKey(String1),
    }),
  ),
);

export type UsageLimitList = typeof UsageLimitList.Type;

export const ClusterSecurityGroup = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ClusterSecurityGroupName: optionalKey(String1),
      Description: optionalKey(String1),
      EC2SecurityGroups: optionalKey(
        awsXmlList(Schema_Array(EC2SecurityGroup), "EC2SecurityGroup", true),
      ),
      IPRanges: optionalKey(awsXmlList(Schema_Array(IPRange), "IPRange", true)),
      Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    }).annotate({ identifier: "ClusterSecurityGroup" }),
  ),
);

export type ClusterSecurityGroup = typeof ClusterSecurityGroup.Type;

export const InboundIntegrationsMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Marker: optionalKey(String1),
      InboundIntegrations: optionalKey(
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
    Struct({
      Marker: optionalKey(String1),
      Integrations: optionalKey(
        awsXmlList(Schema_Array(Integration), "Integration", true),
      ),
    }),
  ),
);

export type IntegrationsMessage = typeof IntegrationsMessage.Type;

export const AcceptReservedNodeExchangeOutputMessage =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        ExchangedReservedNode: optionalKey(ReservedNode),
      }),
    ),
  );

export type AcceptReservedNodeExchangeOutputMessage =
  typeof AcceptReservedNodeExchangeOutputMessage.Type;

export const ReservedNodesMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Marker: optionalKey(String1),
      ReservedNodes: optionalKey(
        awsXmlList(Schema_Array(ReservedNode), "ReservedNode", true),
      ),
    }),
  ),
);

export type ReservedNodesMessage = typeof ReservedNodesMessage.Type;

export const PurchaseReservedNodeOfferingResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        ReservedNode: optionalKey(ReservedNode),
      }),
    ),
  );

export type PurchaseReservedNodeOfferingResult =
  typeof PurchaseReservedNodeOfferingResult.Type;

export const ReservedNodeOfferingsMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        Marker: optionalKey(String1),
        ReservedNodeOfferings: optionalKey(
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
      Struct({
        SourceReservedNode: optionalKey(ReservedNode),
        TargetReservedNodeCount: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
        TargetReservedNodeOffering: optionalKey(ReservedNodeOffering),
      }).annotate({ identifier: "ReservedNodeConfigurationOption" }),
    ),
);

export type ReservedNodeConfigurationOption =
  typeof ReservedNodeConfigurationOption.Type;

export const AuthorizeSnapshotAccessResult = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        Snapshot: optionalKey(Snapshot),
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
    Struct({
      Marker: optionalKey(String1),
      Snapshots: optionalKey(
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
    Struct({
      ClusterIdentifier: optionalKey(String1),
      ResourceOwner: optionalKey(String1),
      SubnetGroupName: optionalKey(String1),
      EndpointStatus: optionalKey(String1),
      EndpointName: optionalKey(String1),
      EndpointCreateTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      Port: optionalKey(Schema_Number.check(Schema_isFinite())),
      Address: optionalKey(String1),
      VpcSecurityGroups: optionalKey(
        awsXmlList(
          Schema_Array(VpcSecurityGroupMembership),
          "VpcSecurityGroup",
          true,
        ),
      ),
      VpcEndpoint: optionalKey(VpcEndpoint),
    }),
  ),
);

export type EndpointAccess1 = typeof EndpointAccess1.Type;

export const EndpointAccess = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ClusterIdentifier: optionalKey(String1),
      ResourceOwner: optionalKey(String1),
      SubnetGroupName: optionalKey(String1),
      EndpointStatus: optionalKey(String1),
      EndpointName: optionalKey(String1),
      EndpointCreateTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      Port: optionalKey(Schema_Number.check(Schema_isFinite())),
      Address: optionalKey(String1),
      VpcSecurityGroups: optionalKey(
        awsXmlList(
          Schema_Array(VpcSecurityGroupMembership),
          "VpcSecurityGroup",
          true,
        ),
      ),
      VpcEndpoint: optionalKey(VpcEndpoint),
    }).annotate({ identifier: "EndpointAccess" }),
  ),
);

export type EndpointAccess = typeof EndpointAccess.Type;

export const Endpoint = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Address: optionalKey(String1),
      Port: optionalKey(Schema_Number.check(Schema_isFinite())),
      VpcEndpoints: optionalKey(
        awsXmlList(Schema_Array(VpcEndpoint), "VpcEndpoint", true),
      ),
    }).annotate({ identifier: "Endpoint" }),
  ),
);

export type Endpoint = typeof Endpoint.Type;

export const CreateScheduledActionMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ScheduledActionName: String1,
      TargetAction: ScheduledActionType,
      Schedule: String1,
      IamRole: String1,
      ScheduledActionDescription: optionalKey(String1),
      StartTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
      EndTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
      Enable: optionalKey(Schema_Boolean),
    }),
);

export type CreateScheduledActionMessage =
  typeof CreateScheduledActionMessage.Type;

export const ScheduledAction1 = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ScheduledActionName: optionalKey(String1),
      TargetAction: optionalKey(ScheduledActionType),
      Schedule: optionalKey(String1),
      IamRole: optionalKey(String1),
      ScheduledActionDescription: optionalKey(String1),
      State: optionalKey(ScheduledActionState),
      NextInvocations: optionalKey(
        awsXmlList(
          Schema_Array(Schema_String.annotate({ format: "date-time" })),
          "ScheduledActionTime",
          true,
        ),
      ),
      StartTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
      EndTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
    }),
  ),
);

export type ScheduledAction1 = typeof ScheduledAction1.Type;

export const ModifyScheduledActionMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ScheduledActionName: String1,
      TargetAction: optionalKey(ScheduledActionType),
      Schedule: optionalKey(String1),
      IamRole: optionalKey(String1),
      ScheduledActionDescription: optionalKey(String1),
      StartTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
      EndTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
      Enable: optionalKey(Schema_Boolean),
    }),
);

export type ModifyScheduledActionMessage =
  typeof ModifyScheduledActionMessage.Type;

export const ScheduledAction = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ScheduledActionName: optionalKey(String1),
      TargetAction: optionalKey(ScheduledActionType),
      Schedule: optionalKey(String1),
      IamRole: optionalKey(String1),
      ScheduledActionDescription: optionalKey(String1),
      State: optionalKey(ScheduledActionState),
      NextInvocations: optionalKey(
        awsXmlList(
          Schema_Array(Schema_String.annotate({ format: "date-time" })),
          "ScheduledActionTime",
          true,
        ),
      ),
      StartTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
      EndTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
    }).annotate({ identifier: "ScheduledAction" }),
  ),
);

export type ScheduledAction = typeof ScheduledAction.Type;

export const DeregisterNamespaceInputMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NamespaceIdentifier: NamespaceIdentifierUnion,
      ConsumerIdentifiers: awsXmlList(
        Schema_Array(String1).check(isMinLength(1), isMaxLength(1)),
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

export const ClusterDbRevisionsMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Marker: optionalKey(String1),
      ClusterDbRevisions: optionalKey(
        awsXmlList(Schema_Array(ClusterDbRevision), "ClusterDbRevision", true),
      ),
    }),
  ),
);

export type ClusterDbRevisionsMessage = typeof ClusterDbRevisionsMessage.Type;

export const CustomDomainAssociationsMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        Marker: optionalKey(String1),
        Associations: optionalKey(
          awsXmlList(Schema_Array(Association), "Association", true),
        ),
      }),
    ),
);

export type CustomDomainAssociationsMessage =
  typeof CustomDomainAssociationsMessage.Type;

export const EventCategoriesMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      EventCategoriesMapList: optionalKey(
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
    Struct({
      LoggingEnabled: optionalKey(Schema_Boolean),
      BucketName: optionalKey(String1),
      S3KeyPrefix: optionalKey(S3KeyPrefixValue),
      LastSuccessfulDeliveryTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      LastFailureTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      LastFailureMessage: optionalKey(String1),
      LogDestinationType: optionalKey(LogDestinationType),
      LogExports: optionalKey(
        awsXmlList(Schema_Array(String1), "member", true),
      ),
      S3Tables: optionalKey(S3TablePublishStatus),
    }),
  ),
);

export type LoggingStatus = typeof LoggingStatus.Type;

export const LoggingPublishStatus = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      S3Tables: optionalKey(S3TablePublishStatus),
    }).annotate({ identifier: "LoggingPublishStatus" }),
  ),
);

export type LoggingPublishStatus = typeof LoggingPublishStatus.Type;

export const MaintenanceTrack = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      MaintenanceTrackName: optionalKey(String1),
      DatabaseVersion: optionalKey(String1),
      UpdateTargets: optionalKey(
        awsXmlList(Schema_Array(UpdateTarget), "UpdateTarget", true),
      ),
    }).annotate({ identifier: "MaintenanceTrack" }),
  ),
);

export type MaintenanceTrack = typeof MaintenanceTrack.Type;

export const OrderableClusterOption = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ClusterVersion: optionalKey(String1),
      ClusterType: optionalKey(String1),
      NodeType: optionalKey(String1),
      AvailabilityZones: optionalKey(
        awsXmlList(Schema_Array(AvailabilityZone), "AvailabilityZone", true),
      ),
    }).annotate({ identifier: "OrderableClusterOption" }),
  ),
);

export type OrderableClusterOption = typeof OrderableClusterOption.Type;

export const Subnet = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      SubnetIdentifier: optionalKey(String1),
      SubnetAvailabilityZone: optionalKey(AvailabilityZone),
      SubnetStatus: optionalKey(String1),
    }).annotate({ identifier: "Subnet" }),
  ),
);

export type Subnet = typeof Subnet.Type;

export const DescribeDataSharesResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      DataShares: optionalKey(
        awsXmlList(Schema_Array(DataShare), "member", true),
      ),
      Marker: optionalKey(String1),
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
      Struct({
        SnapshotSchedules: optionalKey(
          awsXmlList(Schema_Array(SnapshotSchedule), "SnapshotSchedule", true),
        ),
        Marker: optionalKey(String1),
      }),
    ),
  );

export type DescribeSnapshotSchedulesOutputMessage =
  typeof DescribeSnapshotSchedulesOutputMessage.Type;

export const DescribeDefaultClusterParametersResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        DefaultClusterParameters: optionalKey(DefaultClusterParameters),
      }),
    ),
  );

export type DescribeDefaultClusterParametersResult =
  typeof DescribeDefaultClusterParametersResult.Type;

export const CreateClusterMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DBName: optionalKey(String1),
    ClusterIdentifier: String1,
    ClusterType: optionalKey(String1),
    NodeType: String1,
    MasterUsername: String1,
    MasterUserPassword: optionalKey(
      Schema_String.annotate({ format: "password" }),
    ),
    ClusterSecurityGroups: optionalKey(
      awsXmlList(Schema_Array(String1), "ClusterSecurityGroupName", true),
    ),
    VpcSecurityGroupIds: optionalKey(
      awsXmlList(Schema_Array(String1), "VpcSecurityGroupId", true),
    ),
    ClusterSubnetGroupName: optionalKey(String1),
    AvailabilityZone: optionalKey(String1),
    PreferredMaintenanceWindow: optionalKey(String1),
    ClusterParameterGroupName: optionalKey(String1),
    AutomatedSnapshotRetentionPeriod: optionalKey(
      Schema_Number.check(Schema_isFinite()),
    ),
    ManualSnapshotRetentionPeriod: optionalKey(
      Schema_Number.check(Schema_isFinite()),
    ),
    Port: optionalKey(Schema_Number.check(Schema_isFinite())),
    ClusterVersion: optionalKey(String1),
    AllowVersionUpgrade: optionalKey(Schema_Boolean),
    NumberOfNodes: optionalKey(Schema_Number.check(Schema_isFinite())),
    PubliclyAccessible: optionalKey(Schema_Boolean),
    Encrypted: optionalKey(Schema_Boolean),
    HsmClientCertificateIdentifier: optionalKey(String1),
    HsmConfigurationIdentifier: optionalKey(String1),
    ElasticIp: optionalKey(String1),
    Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
    KmsKeyId: optionalKey(String1),
    EnhancedVpcRouting: optionalKey(Schema_Boolean),
    AdditionalInfo: optionalKey(String1),
    IamRoles: optionalKey(
      awsXmlList(Schema_Array(String1), "IamRoleArn", true),
    ),
    MaintenanceTrackName: optionalKey(String1),
    SnapshotScheduleIdentifier: optionalKey(String1),
    AvailabilityZoneRelocation: optionalKey(Schema_Boolean),
    AquaConfigurationStatus: optionalKey(AquaConfigurationStatus),
    DefaultIamRoleArn: optionalKey(String1),
    LoadSampleData: optionalKey(String1),
    ManageMasterPassword: optionalKey(Schema_Boolean),
    MasterPasswordSecretKmsKeyId: optionalKey(String1),
    IpAddressType: optionalKey(String1),
    MultiAZ: optionalKey(Schema_Boolean),
    RedshiftIdcApplicationArn: optionalKey(String1),
    CatalogName: optionalKey(CatalogNameString),
    ExtraComputeForAutomaticOptimization: optionalKey(Schema_Boolean),
    IdentityConfiguration: optionalKey(IdentityConfiguration),
  }),
);

export type CreateClusterMessage = typeof CreateClusterMessage.Type;

export const ModifyClusterMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClusterIdentifier: String1,
    ClusterType: optionalKey(String1),
    NodeType: optionalKey(String1),
    NumberOfNodes: optionalKey(Schema_Number.check(Schema_isFinite())),
    ClusterSecurityGroups: optionalKey(
      awsXmlList(Schema_Array(String1), "ClusterSecurityGroupName", true),
    ),
    VpcSecurityGroupIds: optionalKey(
      awsXmlList(Schema_Array(String1), "VpcSecurityGroupId", true),
    ),
    MasterUserPassword: optionalKey(
      Schema_String.annotate({ format: "password" }),
    ),
    ClusterParameterGroupName: optionalKey(String1),
    AutomatedSnapshotRetentionPeriod: optionalKey(
      Schema_Number.check(Schema_isFinite()),
    ),
    ManualSnapshotRetentionPeriod: optionalKey(
      Schema_Number.check(Schema_isFinite()),
    ),
    PreferredMaintenanceWindow: optionalKey(String1),
    ClusterVersion: optionalKey(String1),
    AllowVersionUpgrade: optionalKey(Schema_Boolean),
    HsmClientCertificateIdentifier: optionalKey(String1),
    HsmConfigurationIdentifier: optionalKey(String1),
    NewClusterIdentifier: optionalKey(String1),
    PubliclyAccessible: optionalKey(Schema_Boolean),
    ElasticIp: optionalKey(String1),
    EnhancedVpcRouting: optionalKey(Schema_Boolean),
    MaintenanceTrackName: optionalKey(String1),
    Encrypted: optionalKey(Schema_Boolean),
    KmsKeyId: optionalKey(String1),
    AvailabilityZoneRelocation: optionalKey(Schema_Boolean),
    AvailabilityZone: optionalKey(String1),
    Port: optionalKey(Schema_Number.check(Schema_isFinite())),
    ManageMasterPassword: optionalKey(Schema_Boolean),
    MasterPasswordSecretKmsKeyId: optionalKey(String1),
    IpAddressType: optionalKey(String1),
    MultiAZ: optionalKey(Schema_Boolean),
    ExtraComputeForAutomaticOptimization: optionalKey(Schema_Boolean),
    IdentityConfiguration: optionalKey(IdentityConfiguration),
  }),
);

export type ModifyClusterMessage = typeof ModifyClusterMessage.Type;

export const RestoreFromClusterSnapshotMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClusterIdentifier: String1,
      SnapshotIdentifier: optionalKey(String1),
      SnapshotArn: optionalKey(String1),
      SnapshotClusterIdentifier: optionalKey(String1),
      Port: optionalKey(Schema_Number.check(Schema_isFinite())),
      AvailabilityZone: optionalKey(String1),
      AllowVersionUpgrade: optionalKey(Schema_Boolean),
      ClusterSubnetGroupName: optionalKey(String1),
      PubliclyAccessible: optionalKey(Schema_Boolean),
      OwnerAccount: optionalKey(String1),
      HsmClientCertificateIdentifier: optionalKey(String1),
      HsmConfigurationIdentifier: optionalKey(String1),
      ElasticIp: optionalKey(String1),
      ClusterParameterGroupName: optionalKey(String1),
      ClusterSecurityGroups: optionalKey(
        awsXmlList(Schema_Array(String1), "ClusterSecurityGroupName", true),
      ),
      VpcSecurityGroupIds: optionalKey(
        awsXmlList(Schema_Array(String1), "VpcSecurityGroupId", true),
      ),
      PreferredMaintenanceWindow: optionalKey(String1),
      AutomatedSnapshotRetentionPeriod: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      ManualSnapshotRetentionPeriod: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      KmsKeyId: optionalKey(String1),
      NodeType: optionalKey(String1),
      EnhancedVpcRouting: optionalKey(Schema_Boolean),
      AdditionalInfo: optionalKey(String1),
      IamRoles: optionalKey(
        awsXmlList(Schema_Array(String1), "IamRoleArn", true),
      ),
      MaintenanceTrackName: optionalKey(String1),
      SnapshotScheduleIdentifier: optionalKey(String1),
      NumberOfNodes: optionalKey(Schema_Number.check(Schema_isFinite())),
      AvailabilityZoneRelocation: optionalKey(Schema_Boolean),
      AquaConfigurationStatus: optionalKey(AquaConfigurationStatus),
      DefaultIamRoleArn: optionalKey(String1),
      ReservedNodeId: optionalKey(String1),
      TargetReservedNodeOfferingId: optionalKey(String1),
      Encrypted: optionalKey(Schema_Boolean),
      ManageMasterPassword: optionalKey(Schema_Boolean),
      MasterPasswordSecretKmsKeyId: optionalKey(String1),
      IpAddressType: optionalKey(String1),
      MultiAZ: optionalKey(Schema_Boolean),
      CatalogName: optionalKey(CatalogNameString),
      RedshiftIdcApplicationArn: optionalKey(String1),
      IdentityConfiguration: optionalKey(IdentityConfiguration),
    }),
  );

export type RestoreFromClusterSnapshotMessage =
  typeof RestoreFromClusterSnapshotMessage.Type;

export const AccountAttributeList = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      AccountAttributes: optionalKey(
        awsXmlList(Schema_Array(AccountAttribute), "AccountAttribute", true),
      ),
      IdentityConfiguration: optionalKey(AccountIdentityConfiguration),
    }),
  ),
);

export type AccountAttributeList = typeof AccountAttributeList.Type;

export const ModifyAccountAttributesMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        IdentityConfiguration: optionalKey(AccountIdentityConfiguration),
      }),
    ),
);

export type ModifyAccountAttributesMessage =
  typeof ModifyAccountAttributesMessage.Type;

export const ModifyAccountAttributesResult = ModifyAccountAttributesMessage;

export type ModifyAccountAttributesResult =
  typeof ModifyAccountAttributesResult.Type;

export const ListRecommendationsResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Recommendations: optionalKey(
        awsXmlList(Schema_Array(Recommendation), "Recommendation", true),
      ),
      Marker: optionalKey(String1),
    }),
  ),
);

export type ListRecommendationsResult = typeof ListRecommendationsResult.Type;

export const ServiceIntegrationsUnion = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        LakeFormation: awsXmlList(
          Schema_Array(LakeFormationScopeUnion),
          "member",
          true,
        ),
      }).annotate({ title: "LakeFormation" }),
      Struct({
        S3AccessGrants: awsXmlList(
          Schema_Array(S3AccessGrantsScopeUnion),
          "member",
          true,
        ),
      }).annotate({ title: "S3AccessGrants" }),
      Struct({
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
      Struct({
        ClusterSecurityGroup: optionalKey(ClusterSecurityGroup),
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
      Struct({
        Marker: optionalKey(String1),
        ClusterSecurityGroups: optionalKey(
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
      Struct({
        Marker: optionalKey(String1),
        ReservedNodeConfigurationOptionList: optionalKey(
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
    Struct({
      EndpointAccessList: optionalKey(
        awsXmlList(Schema_Array(EndpointAccess), "member", true),
      ),
      Marker: optionalKey(String1),
    }),
  ),
);

export type EndpointAccessList = typeof EndpointAccessList.Type;

export const ScheduledActionsMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Marker: optionalKey(String1),
      ScheduledActions: optionalKey(
        awsXmlList(Schema_Array(ScheduledAction), "ScheduledAction", true),
      ),
    }),
  ),
);

export type ScheduledActionsMessage = typeof ScheduledActionsMessage.Type;

export const Cluster = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ClusterIdentifier: optionalKey(String1),
      IdentityConfiguration: optionalKey(IdentityConfiguration),
      NodeType: optionalKey(String1),
      ClusterStatus: optionalKey(String1),
      ClusterAvailabilityStatus: optionalKey(String1),
      ModifyStatus: optionalKey(String1),
      MasterUsername: optionalKey(String1),
      DBName: optionalKey(String1),
      Endpoint: optionalKey(Endpoint),
      ClusterCreateTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      AutomatedSnapshotRetentionPeriod: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      ManualSnapshotRetentionPeriod: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      ClusterSecurityGroups: optionalKey(
        awsXmlList(
          Schema_Array(ClusterSecurityGroupMembership),
          "ClusterSecurityGroup",
          true,
        ),
      ),
      VpcSecurityGroups: optionalKey(
        awsXmlList(
          Schema_Array(VpcSecurityGroupMembership),
          "VpcSecurityGroup",
          true,
        ),
      ),
      ClusterParameterGroups: optionalKey(
        awsXmlList(
          Schema_Array(ClusterParameterGroupStatus),
          "ClusterParameterGroup",
          true,
        ),
      ),
      ClusterSubnetGroupName: optionalKey(String1),
      VpcId: optionalKey(String1),
      AvailabilityZone: optionalKey(String1),
      PreferredMaintenanceWindow: optionalKey(String1),
      PendingModifiedValues: optionalKey(PendingModifiedValues),
      ClusterVersion: optionalKey(String1),
      AllowVersionUpgrade: optionalKey(Schema_Boolean),
      NumberOfNodes: optionalKey(Schema_Number.check(Schema_isFinite())),
      PubliclyAccessible: optionalKey(Schema_Boolean),
      Encrypted: optionalKey(Schema_Boolean),
      RestoreStatus: optionalKey(RestoreStatus),
      DataTransferProgress: optionalKey(DataTransferProgress),
      HsmStatus: optionalKey(HsmStatus),
      ClusterSnapshotCopyStatus: optionalKey(ClusterSnapshotCopyStatus),
      ClusterPublicKey: optionalKey(String1),
      ClusterNodes: optionalKey(
        awsXmlList(Schema_Array(ClusterNode), "member", true),
      ),
      ElasticIpStatus: optionalKey(ElasticIpStatus),
      ClusterRevisionNumber: optionalKey(String1),
      Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
      KmsKeyId: optionalKey(String1),
      EnhancedVpcRouting: optionalKey(Schema_Boolean),
      IamRoles: optionalKey(
        awsXmlList(Schema_Array(ClusterIamRole), "ClusterIamRole", true),
      ),
      PendingActions: optionalKey(
        awsXmlList(Schema_Array(String1), "member", true),
      ),
      MaintenanceTrackName: optionalKey(String1),
      ElasticResizeNumberOfNodeOptions: optionalKey(String1),
      DeferredMaintenanceWindows: optionalKey(
        awsXmlList(
          Schema_Array(DeferredMaintenanceWindow),
          "DeferredMaintenanceWindow",
          true,
        ),
      ),
      SnapshotScheduleIdentifier: optionalKey(String1),
      SnapshotScheduleState: optionalKey(ScheduleState),
      ExpectedNextSnapshotScheduleTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      ExpectedNextSnapshotScheduleTimeStatus: optionalKey(String1),
      NextMaintenanceWindowStartTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      ResizeInfo: optionalKey(ResizeInfo),
      AvailabilityZoneRelocationStatus: optionalKey(String1),
      ClusterNamespaceArn: optionalKey(String1),
      TotalStorageCapacityInMegaBytes: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      AquaConfiguration: optionalKey(AquaConfiguration),
      DefaultIamRoleArn: optionalKey(String1),
      ReservedNodeExchangeStatus: optionalKey(ReservedNodeExchangeStatus),
      CustomDomainName: optionalKey(String1),
      CustomDomainCertificateArn: optionalKey(String1),
      CustomDomainCertificateExpiryDate: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      MasterPasswordSecretArn: optionalKey(String1),
      MasterPasswordSecretKmsKeyId: optionalKey(String1),
      IpAddressType: optionalKey(String1),
      MultiAZ: optionalKey(String1),
      MultiAZSecondary: optionalKey(SecondaryClusterInfo),
      LakehouseRegistrationStatus: optionalKey(String1),
      CatalogArn: optionalKey(String1),
      ExtraComputeForAutomaticOptimization: optionalKey(String1),
      LoggingPublishStatus: optionalKey(LoggingPublishStatus),
    }).annotate({ identifier: "Cluster" }),
  ),
);

export type Cluster = typeof Cluster.Type;

export const TrackListMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      MaintenanceTracks: optionalKey(
        awsXmlList(Schema_Array(MaintenanceTrack), "MaintenanceTrack", true),
      ),
      Marker: optionalKey(String1),
    }),
  ),
);

export type TrackListMessage = typeof TrackListMessage.Type;

export const OrderableClusterOptionsMessage = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        OrderableClusterOptions: optionalKey(
          awsXmlList(
            Schema_Array(OrderableClusterOption),
            "OrderableClusterOption",
            true,
          ),
        ),
        Marker: optionalKey(String1),
      }),
    ),
);

export type OrderableClusterOptionsMessage =
  typeof OrderableClusterOptionsMessage.Type;

export const ClusterSubnetGroup = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ClusterSubnetGroupName: optionalKey(String1),
      Description: optionalKey(String1),
      VpcId: optionalKey(String1),
      SubnetGroupStatus: optionalKey(String1),
      Subnets: optionalKey(awsXmlList(Schema_Array(Subnet), "Subnet", true)),
      Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
      SupportedClusterIpAddressTypes: optionalKey(
        awsXmlList(Schema_Array(String1), "item", true),
      ),
    }).annotate({ identifier: "ClusterSubnetGroup" }),
  ),
);

export type ClusterSubnetGroup = typeof ClusterSubnetGroup.Type;

export const CreateRedshiftIdcApplicationMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      IdcInstanceArn: String1,
      RedshiftIdcApplicationName: RedshiftIdcApplicationName,
      IdentityNamespace: optionalKey(IdentityNamespaceString),
      IdcDisplayName: IdcDisplayNameString,
      IamRoleArn: String1,
      AuthorizedTokenIssuerList: optionalKey(
        awsXmlList(Schema_Array(AuthorizedTokenIssuer), "member", true),
      ),
      ServiceIntegrations: optionalKey(
        awsXmlList(Schema_Array(ServiceIntegrationsUnion), "member", true),
      ),
      ApplicationType: optionalKey(ApplicationType),
      Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
      SsoTagKeys: optionalKey(
        awsXmlList(Schema_Array(String1), "TagKey", true),
      ),
    }),
  );

export type CreateRedshiftIdcApplicationMessage =
  typeof CreateRedshiftIdcApplicationMessage.Type;

export const ModifyRedshiftIdcApplicationMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RedshiftIdcApplicationArn: String1,
      IdentityNamespace: optionalKey(IdentityNamespaceString),
      IamRoleArn: optionalKey(String1),
      IdcDisplayName: optionalKey(IdcDisplayNameString),
      AuthorizedTokenIssuerList: optionalKey(
        awsXmlList(Schema_Array(AuthorizedTokenIssuer), "member", true),
      ),
      ServiceIntegrations: optionalKey(
        awsXmlList(Schema_Array(ServiceIntegrationsUnion), "member", true),
      ),
    }),
  );

export type ModifyRedshiftIdcApplicationMessage =
  typeof ModifyRedshiftIdcApplicationMessage.Type;

export const RedshiftIdcApplication = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      IdcInstanceArn: optionalKey(String1),
      RedshiftIdcApplicationName: optionalKey(RedshiftIdcApplicationName),
      RedshiftIdcApplicationArn: optionalKey(String1),
      IdentityNamespace: optionalKey(IdentityNamespaceString),
      IdcDisplayName: optionalKey(IdcDisplayNameString),
      IamRoleArn: optionalKey(String1),
      IdcManagedApplicationArn: optionalKey(String1),
      IdcOnboardStatus: optionalKey(String1),
      AuthorizedTokenIssuerList: optionalKey(
        awsXmlList(Schema_Array(AuthorizedTokenIssuer), "member", true),
      ),
      ServiceIntegrations: optionalKey(
        awsXmlList(Schema_Array(ServiceIntegrationsUnion), "member", true),
      ),
      ApplicationType: optionalKey(ApplicationType),
      Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag", true)),
      SsoTagKeys: optionalKey(
        awsXmlList(Schema_Array(String1), "TagKey", true),
      ),
    }).annotate({ identifier: "RedshiftIdcApplication" }),
  ),
);

export type RedshiftIdcApplication = typeof RedshiftIdcApplication.Type;

export const CreateClusterResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Cluster: optionalKey(Cluster),
    }),
  ),
);

export type CreateClusterResult = typeof CreateClusterResult.Type;

export const DeleteClusterResult = CreateClusterResult;

export type DeleteClusterResult = typeof DeleteClusterResult.Type;

export const ClustersMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Marker: optionalKey(String1),
      Clusters: optionalKey(awsXmlList(Schema_Array(Cluster), "Cluster", true)),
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
      Struct({
        ClusterSubnetGroup: optionalKey(ClusterSubnetGroup),
      }),
    ),
);

export type CreateClusterSubnetGroupResult =
  typeof CreateClusterSubnetGroupResult.Type;

export const ClusterSubnetGroupMessage = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Marker: optionalKey(String1),
      ClusterSubnetGroups: optionalKey(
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
      Struct({
        RedshiftIdcApplication: optionalKey(RedshiftIdcApplication),
      }),
    ),
  );

export type CreateRedshiftIdcApplicationResult =
  typeof CreateRedshiftIdcApplicationResult.Type;

export const DescribeRedshiftIdcApplicationsResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        RedshiftIdcApplications: optionalKey(
          awsXmlList(Schema_Array(RedshiftIdcApplication), "member", true),
        ),
        Marker: optionalKey(String1),
      }),
    ),
  );

export type DescribeRedshiftIdcApplicationsResult =
  typeof DescribeRedshiftIdcApplicationsResult.Type;

export const ModifyRedshiftIdcApplicationResult =
  CreateRedshiftIdcApplicationResult;

export type ModifyRedshiftIdcApplicationResult =
  typeof ModifyRedshiftIdcApplicationResult.Type;
