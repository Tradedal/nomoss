// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.

import { optionalRestJsonMember } from "@nomoss/aws/http-operation";
import { Schema } from "effect";

export type UpdateStatus =
  | "InProgress"
  | "Failed"
  | "Cancelled"
  | "Successful"
  | string;

export const UpdateStatus = Schema.Union([
  Schema.Literal("InProgress"),
  Schema.Literal("Failed"),
  Schema.Literal("Cancelled"),
  Schema.Literal("Successful"),
  Schema.String,
]).annotate({ identifier: "UpdateStatus" });

export type UpdateType =
  | "VersionUpdate"
  | "EndpointAccessUpdate"
  | "LoggingUpdate"
  | "ConfigUpdate"
  | "AssociateIdentityProviderConfig"
  | "DisassociateIdentityProviderConfig"
  | "AssociateEncryptionConfig"
  | "AddonUpdate"
  | "VpcConfigUpdate"
  | "AccessConfigUpdate"
  | "UpgradePolicyUpdate"
  | "ZonalShiftConfigUpdate"
  | "AutoModeUpdate"
  | "RemoteNetworkConfigUpdate"
  | "DeletionProtectionUpdate"
  | "CapabilityUpdate"
  | "ControlPlaneScalingConfigUpdate"
  | "VendedLogsUpdate"
  | "ControlPlaneEgressUpdate"
  | "VersionRollback"
  | "ControlPlaneComponentConfigUpdate"
  | "CertificateAuthorityUpdate"
  | string;

export const UpdateType = Schema.Union([
  Schema.Literal("VersionUpdate"),
  Schema.Literal("EndpointAccessUpdate"),
  Schema.Literal("LoggingUpdate"),
  Schema.Literal("ConfigUpdate"),
  Schema.Literal("AssociateIdentityProviderConfig"),
  Schema.Literal("DisassociateIdentityProviderConfig"),
  Schema.Literal("AssociateEncryptionConfig"),
  Schema.Literal("AddonUpdate"),
  Schema.Literal("VpcConfigUpdate"),
  Schema.Literal("AccessConfigUpdate"),
  Schema.Literal("UpgradePolicyUpdate"),
  Schema.Literal("ZonalShiftConfigUpdate"),
  Schema.Literal("AutoModeUpdate"),
  Schema.Literal("RemoteNetworkConfigUpdate"),
  Schema.Literal("DeletionProtectionUpdate"),
  Schema.Literal("CapabilityUpdate"),
  Schema.Literal("ControlPlaneScalingConfigUpdate"),
  Schema.Literal("VendedLogsUpdate"),
  Schema.Literal("ControlPlaneEgressUpdate"),
  Schema.Literal("VersionRollback"),
  Schema.Literal("ControlPlaneComponentConfigUpdate"),
  Schema.Literal("CertificateAuthorityUpdate"),
  Schema.String,
]).annotate({ identifier: "UpdateType" });

export type UpdateParamType =
  | "Version"
  | "PlatformVersion"
  | "EndpointPrivateAccess"
  | "EndpointPublicAccess"
  | "ClusterLogging"
  | "DesiredSize"
  | "LabelsToAdd"
  | "LabelsToRemove"
  | "TaintsToAdd"
  | "TaintsToRemove"
  | "MaxSize"
  | "MinSize"
  | "ReleaseVersion"
  | "PublicAccessCidrs"
  | "LaunchTemplateName"
  | "LaunchTemplateVersion"
  | "IdentityProviderConfig"
  | "EncryptionConfig"
  | "AddonVersion"
  | "ServiceAccountRoleArn"
  | "ResolveConflicts"
  | "MaxUnavailable"
  | "MaxUnavailablePercentage"
  | "NodeRepairEnabled"
  | "UpdateStrategy"
  | "ConfigurationValues"
  | "SecurityGroups"
  | "Subnets"
  | "AuthenticationMode"
  | "PodIdentityAssociations"
  | "UpgradePolicy"
  | "ZonalShiftConfig"
  | "ComputeConfig"
  | "StorageConfig"
  | "KubernetesNetworkConfig"
  | "RemoteNetworkConfig"
  | "DeletionProtection"
  | "NodeRepairConfig"
  | "RoleArn"
  | "RoleMappingsToAddOrUpdate"
  | "RoleMappingsToRemove"
  | "NetworkAccess"
  | "VendedLogs"
  | "UpdatedTier"
  | "PreviousTier"
  | "EnableCrossNamespace"
  | "DisabledServices"
  | "WarmPoolEnabled"
  | "WarmPoolMaxGroupPreparedCapacity"
  | "WarmPoolMinSize"
  | "WarmPoolState"
  | "WarmPoolReuseOnScaleIn"
  | "ControlPlaneEgressMode"
  | "KubeApiServerConfig"
  | "KubeSchedulerConfig"
  | "KubeControllerManagerConfig"
  | "ActiveCertificateAuthority"
  | "TrustedCertificateAuthorities"
  | "CertificateAuthorityId"
  | "SigningStatus"
  | string;

export const UpdateParamType = Schema.Union([
  Schema.Literal("Version"),
  Schema.Literal("PlatformVersion"),
  Schema.Literal("EndpointPrivateAccess"),
  Schema.Literal("EndpointPublicAccess"),
  Schema.Literal("ClusterLogging"),
  Schema.Literal("DesiredSize"),
  Schema.Literal("LabelsToAdd"),
  Schema.Literal("LabelsToRemove"),
  Schema.Literal("TaintsToAdd"),
  Schema.Literal("TaintsToRemove"),
  Schema.Literal("MaxSize"),
  Schema.Literal("MinSize"),
  Schema.Literal("ReleaseVersion"),
  Schema.Literal("PublicAccessCidrs"),
  Schema.Literal("LaunchTemplateName"),
  Schema.Literal("LaunchTemplateVersion"),
  Schema.Literal("IdentityProviderConfig"),
  Schema.Literal("EncryptionConfig"),
  Schema.Literal("AddonVersion"),
  Schema.Literal("ServiceAccountRoleArn"),
  Schema.Literal("ResolveConflicts"),
  Schema.Literal("MaxUnavailable"),
  Schema.Literal("MaxUnavailablePercentage"),
  Schema.Literal("NodeRepairEnabled"),
  Schema.Literal("UpdateStrategy"),
  Schema.Literal("ConfigurationValues"),
  Schema.Literal("SecurityGroups"),
  Schema.Literal("Subnets"),
  Schema.Literal("AuthenticationMode"),
  Schema.Literal("PodIdentityAssociations"),
  Schema.Literal("UpgradePolicy"),
  Schema.Literal("ZonalShiftConfig"),
  Schema.Literal("ComputeConfig"),
  Schema.Literal("StorageConfig"),
  Schema.Literal("KubernetesNetworkConfig"),
  Schema.Literal("RemoteNetworkConfig"),
  Schema.Literal("DeletionProtection"),
  Schema.Literal("NodeRepairConfig"),
  Schema.Literal("RoleArn"),
  Schema.Literal("RoleMappingsToAddOrUpdate"),
  Schema.Literal("RoleMappingsToRemove"),
  Schema.Literal("NetworkAccess"),
  Schema.Literal("VendedLogs"),
  Schema.Literal("UpdatedTier"),
  Schema.Literal("PreviousTier"),
  Schema.Literal("EnableCrossNamespace"),
  Schema.Literal("DisabledServices"),
  Schema.Literal("WarmPoolEnabled"),
  Schema.Literal("WarmPoolMaxGroupPreparedCapacity"),
  Schema.Literal("WarmPoolMinSize"),
  Schema.Literal("WarmPoolState"),
  Schema.Literal("WarmPoolReuseOnScaleIn"),
  Schema.Literal("ControlPlaneEgressMode"),
  Schema.Literal("KubeApiServerConfig"),
  Schema.Literal("KubeSchedulerConfig"),
  Schema.Literal("KubeControllerManagerConfig"),
  Schema.Literal("ActiveCertificateAuthority"),
  Schema.Literal("TrustedCertificateAuthorities"),
  Schema.Literal("CertificateAuthorityId"),
  Schema.Literal("SigningStatus"),
  Schema.String,
]).annotate({ identifier: "UpdateParamType" });

export type UpdateParam = {
  readonly type?: UpdateParamType;
  readonly value?: string;
};

export const UpdateParam = Schema.Struct({
  type: Schema.optionalKey(optionalRestJsonMember(UpdateParamType)),
  value: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
}).annotate({ identifier: "UpdateParam" });

export type ErrorCode =
  | "SubnetNotFound"
  | "SecurityGroupNotFound"
  | "EniLimitReached"
  | "IpNotAvailable"
  | "AccessDenied"
  | "OperationNotPermitted"
  | "VpcIdNotFound"
  | "Unknown"
  | "NodeCreationFailure"
  | "PodEvictionFailure"
  | "InsufficientFreeAddresses"
  | "ClusterUnreachable"
  | "InsufficientNumberOfReplicas"
  | "ConfigurationConflict"
  | "AdmissionRequestDenied"
  | "UnsupportedAddonModification"
  | "K8sResourceNotFound"
  | string;

export const ErrorCode = Schema.Union([
  Schema.Literal("SubnetNotFound"),
  Schema.Literal("SecurityGroupNotFound"),
  Schema.Literal("EniLimitReached"),
  Schema.Literal("IpNotAvailable"),
  Schema.Literal("AccessDenied"),
  Schema.Literal("OperationNotPermitted"),
  Schema.Literal("VpcIdNotFound"),
  Schema.Literal("Unknown"),
  Schema.Literal("NodeCreationFailure"),
  Schema.Literal("PodEvictionFailure"),
  Schema.Literal("InsufficientFreeAddresses"),
  Schema.Literal("ClusterUnreachable"),
  Schema.Literal("InsufficientNumberOfReplicas"),
  Schema.Literal("ConfigurationConflict"),
  Schema.Literal("AdmissionRequestDenied"),
  Schema.Literal("UnsupportedAddonModification"),
  Schema.Literal("K8sResourceNotFound"),
  Schema.String,
]).annotate({ identifier: "ErrorCode" });

export type ErrorDetail = {
  readonly errorCode?: ErrorCode;
  readonly errorMessage?: string;
  readonly resourceIds?: globalThis.ReadonlyArray<string>;
};

export const ErrorDetail = Schema.Struct({
  errorCode: Schema.optionalKey(optionalRestJsonMember(ErrorCode)),
  errorMessage: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  resourceIds: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
}).annotate({ identifier: "ErrorDetail" });

export type CancellationStatus =
  | "InProgress"
  | "Failed"
  | "Successful"
  | string;

export const CancellationStatus = Schema.Union([
  Schema.Literal("InProgress"),
  Schema.Literal("Failed"),
  Schema.Literal("Successful"),
  Schema.String,
]).annotate({ identifier: "CancellationStatus" });

export type Cancellation = {
  readonly status?: CancellationStatus;
  readonly reason?: string;
};

export const Cancellation = Schema.Struct({
  status: Schema.optionalKey(optionalRestJsonMember(CancellationStatus)),
  reason: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
}).annotate({ identifier: "Cancellation" });

export type Update = {
  readonly id?: string;
  readonly status?: UpdateStatus;
  readonly type?: UpdateType;
  readonly params?: globalThis.ReadonlyArray<UpdateParam>;
  readonly createdAt?: number;
  readonly errors?: globalThis.ReadonlyArray<ErrorDetail>;
  readonly cancellation?: Cancellation;
};

export const Update = Schema.Struct({
  id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  status: Schema.optionalKey(optionalRestJsonMember(UpdateStatus)),
  type: Schema.optionalKey(optionalRestJsonMember(UpdateType)),
  params: Schema.optionalKey(optionalRestJsonMember(Schema.Array(UpdateParam))),
  createdAt: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  errors: Schema.optionalKey(optionalRestJsonMember(Schema.Array(ErrorDetail))),
  cancellation: Schema.optionalKey(optionalRestJsonMember(Cancellation)),
}).annotate({ identifier: "Update" });

export type CertificateAuthorityCreatedBy = "EKS" | "CUSTOMER" | string;

export const CertificateAuthorityCreatedBy = Schema.Union([
  Schema.Literal("EKS"),
  Schema.Literal("CUSTOMER"),
  Schema.String,
]).annotate({ identifier: "CertificateAuthorityCreatedBy" });

export type CertificateAuthorityActivatedBy = "EKS" | "CUSTOMER" | string;

export const CertificateAuthorityActivatedBy = Schema.Union([
  Schema.Literal("EKS"),
  Schema.Literal("CUSTOMER"),
  Schema.String,
]).annotate({ identifier: "CertificateAuthorityActivatedBy" });

export type CertificateAuthoritySigningStatus =
  | "NOT_USED"
  | "ACTIVATING"
  | "IN_USE"
  | string;

export const CertificateAuthoritySigningStatus = Schema.Union([
  Schema.Literal("NOT_USED"),
  Schema.Literal("ACTIVATING"),
  Schema.Literal("IN_USE"),
  Schema.String,
]).annotate({ identifier: "CertificateAuthoritySigningStatus" });

export type CertificateAuthorityDistributionStatus =
  | "IN_PROGRESS"
  | "COMPLETE"
  | "FAILED"
  | "DELETING"
  | string;

export const CertificateAuthorityDistributionStatus = Schema.Union([
  Schema.Literal("IN_PROGRESS"),
  Schema.Literal("COMPLETE"),
  Schema.Literal("FAILED"),
  Schema.Literal("DELETING"),
  Schema.String,
]).annotate({ identifier: "CertificateAuthorityDistributionStatus" });

export type CertificateAuthoritySummary = {
  readonly id?: string;
  readonly createdAt?: number;
  readonly createdBy?: CertificateAuthorityCreatedBy;
  readonly activatedAt?: number;
  readonly activatedBy?: CertificateAuthorityActivatedBy;
  readonly signingStatus?: CertificateAuthoritySigningStatus;
  readonly distributionStatus?: CertificateAuthorityDistributionStatus;
};

export const CertificateAuthoritySummary = Schema.Struct({
  id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  createdAt: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  createdBy: Schema.optionalKey(
    optionalRestJsonMember(CertificateAuthorityCreatedBy),
  ),
  activatedAt: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  activatedBy: Schema.optionalKey(
    optionalRestJsonMember(CertificateAuthorityActivatedBy),
  ),
  signingStatus: Schema.optionalKey(
    optionalRestJsonMember(CertificateAuthoritySigningStatus),
  ),
  distributionStatus: Schema.optionalKey(
    optionalRestJsonMember(CertificateAuthorityDistributionStatus),
  ),
}).annotate({ identifier: "CertificateAuthoritySummary" });

export type AccessScopeType = "cluster" | "namespace" | string;

export const AccessScopeType = Schema.Union([
  Schema.Literal("cluster"),
  Schema.Literal("namespace"),
  Schema.String,
]).annotate({ identifier: "AccessScopeType" });

export type AccessScope = {
  readonly type?: AccessScopeType;
  readonly namespaces?: globalThis.ReadonlyArray<string>;
};

export const AccessScope = Schema.Struct({
  type: Schema.optionalKey(optionalRestJsonMember(AccessScopeType)),
  namespaces: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
}).annotate({ identifier: "AccessScope" });

export type AssociatedAccessPolicy = {
  readonly policyArn?: string;
  readonly accessScope?: AccessScope;
  readonly associatedAt?: number;
  readonly modifiedAt?: number;
};

export const AssociatedAccessPolicy = Schema.Struct({
  policyArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  accessScope: Schema.optionalKey(optionalRestJsonMember(AccessScope)),
  associatedAt: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  modifiedAt: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
}).annotate({ identifier: "AssociatedAccessPolicy" });

export type Provider = { readonly keyArn?: string };

export const Provider = Schema.Struct({
  keyArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
}).annotate({ identifier: "Provider" });

export type EncryptionConfig = {
  readonly resources?: globalThis.ReadonlyArray<string>;
  readonly provider?: Provider;
};

export const EncryptionConfig = Schema.Struct({
  resources: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  provider: Schema.optionalKey(optionalRestJsonMember(Provider)),
}).annotate({ identifier: "EncryptionConfig" });

export type RequiredClaimsMap = { readonly [x: string]: string };

export const RequiredClaimsMap = Schema.Record(
  Schema.String,
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(253).annotate({
      expected: "a string with at most 253 code points",
    }),
  ),
).check(
  Schema.isPropertyNames(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(63).annotate({
        expected: "a string with at most 63 code points",
      }),
    ),
  ).annotate({
    expected: "an object with property names matching the schema",
    identifier: "requiredClaimsMap",
  }),
);

export type OidcIdentityProviderConfigRequest = {
  readonly identityProviderConfigName: string;
  readonly issuerUrl: string;
  readonly clientId: string;
  readonly usernameClaim?: string;
  readonly usernamePrefix?: string;
  readonly groupsClaim?: string;
  readonly groupsPrefix?: string;
  readonly requiredClaims?: RequiredClaimsMap;
};

export const OidcIdentityProviderConfigRequest = Schema.Struct({
  identityProviderConfigName: Schema.String,
  issuerUrl: Schema.String,
  clientId: Schema.String,
  usernameClaim: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  usernamePrefix: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  groupsClaim: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  groupsPrefix: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  requiredClaims: Schema.optionalKey(optionalRestJsonMember(RequiredClaimsMap)),
}).annotate({ identifier: "OidcIdentityProviderConfigRequest" });

export type TagMap = { readonly [x: string]: string };

export const TagMap = Schema.Record(
  Schema.String,
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
)
  .check(
    Schema.isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
  )
  .check(
    Schema.isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
  )
  .check(
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      ),
    ).annotate({
      expected: "an object with property names matching the schema",
      identifier: "TagMap",
    }),
  );

export type AccessEntry = {
  readonly clusterName?: string;
  readonly principalArn?: string;
  readonly kubernetesGroups?: globalThis.ReadonlyArray<string>;
  readonly accessEntryArn?: string;
  readonly createdAt?: number;
  readonly modifiedAt?: number;
  readonly tags?: TagMap;
  readonly username?: string;
  readonly type?: string;
};

export const AccessEntry = Schema.Struct({
  clusterName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  principalArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  kubernetesGroups: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  accessEntryArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  createdAt: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  modifiedAt: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  tags: Schema.optionalKey(optionalRestJsonMember(TagMap)),
  username: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
}).annotate({ identifier: "AccessEntry" });

export type ResolveConflicts = "OVERWRITE" | "NONE" | "PRESERVE" | string;

export const ResolveConflicts = Schema.Union([
  Schema.Literal("OVERWRITE"),
  Schema.Literal("NONE"),
  Schema.Literal("PRESERVE"),
  Schema.String,
]).annotate({ identifier: "ResolveConflicts" });

export type AddonPodIdentityAssociations = {
  readonly serviceAccount: string;
  readonly roleArn: string;
};

export const AddonPodIdentityAssociations = Schema.Struct({
  serviceAccount: Schema.String,
  roleArn: Schema.String,
}).annotate({ identifier: "AddonPodIdentityAssociations" });

export type AddonNamespaceConfigRequest = { readonly namespace?: string };

export const AddonNamespaceConfigRequest = Schema.Struct({
  namespace: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(63).annotate({
          expected: "a string with at most 63 code points",
        }),
      ),
    ),
  ),
}).annotate({ identifier: "AddonNamespaceConfigRequest" });

export type AddonStatus =
  | "CREATING"
  | "ACTIVE"
  | "CREATE_FAILED"
  | "UPDATING"
  | "DELETING"
  | "DELETE_FAILED"
  | "DEGRADED"
  | "UPDATE_FAILED"
  | string;

export const AddonStatus = Schema.Union([
  Schema.Literal("CREATING"),
  Schema.Literal("ACTIVE"),
  Schema.Literal("CREATE_FAILED"),
  Schema.Literal("UPDATING"),
  Schema.Literal("DELETING"),
  Schema.Literal("DELETE_FAILED"),
  Schema.Literal("DEGRADED"),
  Schema.Literal("UPDATE_FAILED"),
  Schema.String,
]).annotate({ identifier: "AddonStatus" });

export type AddonIssueCode =
  | "AccessDenied"
  | "InternalFailure"
  | "ClusterUnreachable"
  | "InsufficientNumberOfReplicas"
  | "ConfigurationConflict"
  | "AdmissionRequestDenied"
  | "UnsupportedAddonModification"
  | "K8sResourceNotFound"
  | "AddonSubscriptionNeeded"
  | "AddonPermissionFailure"
  | string;

export const AddonIssueCode = Schema.Union([
  Schema.Literal("AccessDenied"),
  Schema.Literal("InternalFailure"),
  Schema.Literal("ClusterUnreachable"),
  Schema.Literal("InsufficientNumberOfReplicas"),
  Schema.Literal("ConfigurationConflict"),
  Schema.Literal("AdmissionRequestDenied"),
  Schema.Literal("UnsupportedAddonModification"),
  Schema.Literal("K8sResourceNotFound"),
  Schema.Literal("AddonSubscriptionNeeded"),
  Schema.Literal("AddonPermissionFailure"),
  Schema.String,
]).annotate({ identifier: "AddonIssueCode" });

export type AddonIssue = {
  readonly code?: AddonIssueCode;
  readonly message?: string;
  readonly resourceIds?: globalThis.ReadonlyArray<string>;
};

export const AddonIssue = Schema.Struct({
  code: Schema.optionalKey(optionalRestJsonMember(AddonIssueCode)),
  message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  resourceIds: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
}).annotate({ identifier: "AddonIssue" });

export type AddonHealth = {
  readonly issues?: globalThis.ReadonlyArray<AddonIssue>;
};

export const AddonHealth = Schema.Struct({
  issues: Schema.optionalKey(optionalRestJsonMember(Schema.Array(AddonIssue))),
}).annotate({ identifier: "AddonHealth" });

export type MarketplaceInformation = {
  readonly productId?: string;
  readonly productUrl?: string;
};

export const MarketplaceInformation = Schema.Struct({
  productId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  productUrl: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
}).annotate({ identifier: "MarketplaceInformation" });

export type AddonNamespaceConfigResponse = { readonly namespace?: string };

export const AddonNamespaceConfigResponse = Schema.Struct({
  namespace: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(63).annotate({
          expected: "a string with at most 63 code points",
        }),
      ),
    ),
  ),
}).annotate({ identifier: "AddonNamespaceConfigResponse" });

export type Addon = {
  readonly addonName?: string;
  readonly clusterName?: string;
  readonly status?: AddonStatus;
  readonly addonVersion?: string;
  readonly health?: AddonHealth;
  readonly addonArn?: string;
  readonly createdAt?: number;
  readonly modifiedAt?: number;
  readonly serviceAccountRoleArn?: string;
  readonly tags?: TagMap;
  readonly publisher?: string;
  readonly owner?: string;
  readonly marketplaceInformation?: MarketplaceInformation;
  readonly configurationValues?: string;
  readonly podIdentityAssociations?: globalThis.ReadonlyArray<string>;
  readonly namespaceConfig?: AddonNamespaceConfigResponse;
};

export const Addon = Schema.Struct({
  addonName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  clusterName: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(100).annotate({
            expected: "a string with at most 100 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[0-9A-Za-z][A-Za-z0-9\\-_]*$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^[0-9A-Za-z][A-Za-z0-9\\-_]*$",
          }),
        ),
    ),
  ),
  status: Schema.optionalKey(optionalRestJsonMember(AddonStatus)),
  addonVersion: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  health: Schema.optionalKey(optionalRestJsonMember(AddonHealth)),
  addonArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  createdAt: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  modifiedAt: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  serviceAccountRoleArn: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  tags: Schema.optionalKey(optionalRestJsonMember(TagMap)),
  publisher: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  owner: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  marketplaceInformation: Schema.optionalKey(
    optionalRestJsonMember(MarketplaceInformation),
  ),
  configurationValues: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  podIdentityAssociations: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  namespaceConfig: Schema.optionalKey(
    optionalRestJsonMember(AddonNamespaceConfigResponse),
  ),
}).annotate({ identifier: "Addon" });

export type CapabilityType = "ACK" | "KRO" | "ARGOCD" | string;

export const CapabilityType = Schema.Union([
  Schema.Literal("ACK"),
  Schema.Literal("KRO"),
  Schema.Literal("ARGOCD"),
  Schema.String,
]).annotate({ identifier: "CapabilityType" });

export type ArgoCdAwsIdcConfigRequest = {
  readonly idcInstanceArn: string;
  readonly idcRegion?: string;
};

export const ArgoCdAwsIdcConfigRequest = Schema.Struct({
  idcInstanceArn: Schema.String,
  idcRegion: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
}).annotate({ identifier: "ArgoCdAwsIdcConfigRequest" });

export type ArgoCdRole = "ADMIN" | "EDITOR" | "VIEWER" | string;

export const ArgoCdRole = Schema.Union([
  Schema.Literal("ADMIN"),
  Schema.Literal("EDITOR"),
  Schema.Literal("VIEWER"),
  Schema.String,
]).annotate({ identifier: "ArgoCdRole" });

export type SsoIdentityType = "SSO_USER" | "SSO_GROUP" | string;

export const SsoIdentityType = Schema.Union([
  Schema.Literal("SSO_USER"),
  Schema.Literal("SSO_GROUP"),
  Schema.String,
]).annotate({ identifier: "SsoIdentityType" });

export type SsoIdentity = {
  readonly id: string;
  readonly type: SsoIdentityType;
};

export const SsoIdentity = Schema.Struct({
  id: Schema.String,
  type: SsoIdentityType,
}).annotate({ identifier: "SsoIdentity" });

export type ArgoCdRoleMapping = {
  readonly role: ArgoCdRole;
  readonly identities: globalThis.ReadonlyArray<SsoIdentity>;
};

export const ArgoCdRoleMapping = Schema.Struct({
  role: ArgoCdRole,
  identities: Schema.Array(SsoIdentity),
}).annotate({ identifier: "ArgoCdRoleMapping" });

export type ArgoCdNetworkAccessConfigRequest = {
  readonly vpceIds?: globalThis.ReadonlyArray<string>;
};

export const ArgoCdNetworkAccessConfigRequest = Schema.Struct({
  vpceIds: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
}).annotate({ identifier: "ArgoCdNetworkAccessConfigRequest" });

export type ArgoCdConfigRequest = {
  readonly namespace?: string;
  readonly awsIdc: ArgoCdAwsIdcConfigRequest;
  readonly rbacRoleMappings?: globalThis.ReadonlyArray<ArgoCdRoleMapping>;
  readonly networkAccess?: ArgoCdNetworkAccessConfigRequest;
  readonly endpointPrefix?: string;
};

export const ArgoCdConfigRequest = Schema.Struct({
  namespace: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  awsIdc: ArgoCdAwsIdcConfigRequest,
  rbacRoleMappings: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(ArgoCdRoleMapping)),
  ),
  networkAccess: Schema.optionalKey(
    optionalRestJsonMember(ArgoCdNetworkAccessConfigRequest),
  ),
  endpointPrefix: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(50).annotate({
            expected: "a string with at most 50 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-z0-9]([a-z0-9-]*[a-z0-9])?$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^[a-z0-9]([a-z0-9-]*[a-z0-9])?$",
          }),
        ),
    ),
  ),
}).annotate({ identifier: "ArgoCdConfigRequest" });

export type AckConfigRequest = {
  readonly enableCrossNamespace?: boolean;
  readonly disabledServices?: globalThis.ReadonlyArray<string>;
};

export const AckConfigRequest = Schema.Struct({
  enableCrossNamespace: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean),
  ),
  disabledServices: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Array(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
          .check(
            Schema.isMaxCodePoints(63).annotate({
              expected: "a string with at most 63 code points",
            }),
          )
          .check(
            Schema.isPattern(
              new globalThis.RegExp("^[a-z][a-z0-9]*$", "u"),
            ).annotate({
              expected: "a string matching the RegExp ^[a-z][a-z0-9]*$",
            }),
          ),
      )
        .check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
        )
        .check(
          Schema.isMaxLength(200).annotate({
            expected: "a value with a length of at most 200",
          }),
        ),
    ),
  ),
}).annotate({ identifier: "AckConfigRequest" });

export type CapabilityConfigurationRequest = {
  readonly argoCd?: ArgoCdConfigRequest;
  readonly ack?: AckConfigRequest;
};

export const CapabilityConfigurationRequest = Schema.Struct({
  argoCd: Schema.optionalKey(optionalRestJsonMember(ArgoCdConfigRequest)),
  ack: Schema.optionalKey(optionalRestJsonMember(AckConfigRequest)),
}).annotate({ identifier: "CapabilityConfigurationRequest" });

export type CapabilityDeletePropagationPolicy = "RETAIN";

export const CapabilityDeletePropagationPolicy = Schema.Literal(
  "RETAIN",
).annotate({ identifier: "CapabilityDeletePropagationPolicy" });

export type CapabilityStatus =
  | "CREATING"
  | "CREATE_FAILED"
  | "UPDATING"
  | "DELETING"
  | "DELETE_FAILED"
  | "ACTIVE"
  | "DEGRADED"
  | string;

export const CapabilityStatus = Schema.Union([
  Schema.Literal("CREATING"),
  Schema.Literal("CREATE_FAILED"),
  Schema.Literal("UPDATING"),
  Schema.Literal("DELETING"),
  Schema.Literal("DELETE_FAILED"),
  Schema.Literal("ACTIVE"),
  Schema.Literal("DEGRADED"),
  Schema.String,
]).annotate({ identifier: "CapabilityStatus" });

export type ArgoCdAwsIdcConfigResponse = {
  readonly idcInstanceArn?: string;
  readonly idcRegion?: string;
  readonly idcManagedApplicationArn?: string;
};

export const ArgoCdAwsIdcConfigResponse = Schema.Struct({
  idcInstanceArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  idcRegion: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  idcManagedApplicationArn: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
}).annotate({ identifier: "ArgoCdAwsIdcConfigResponse" });

export type ArgoCdNetworkAccessConfigResponse = {
  readonly vpceIds?: globalThis.ReadonlyArray<string>;
};

export const ArgoCdNetworkAccessConfigResponse = Schema.Struct({
  vpceIds: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
}).annotate({ identifier: "ArgoCdNetworkAccessConfigResponse" });

export type ArgoCdConfigResponse = {
  readonly namespace?: string;
  readonly awsIdc?: ArgoCdAwsIdcConfigResponse;
  readonly rbacRoleMappings?: globalThis.ReadonlyArray<ArgoCdRoleMapping>;
  readonly networkAccess?: ArgoCdNetworkAccessConfigResponse;
  readonly serverUrl?: string;
  readonly endpointPrefix?: string;
};

export const ArgoCdConfigResponse = Schema.Struct({
  namespace: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  awsIdc: Schema.optionalKey(
    optionalRestJsonMember(ArgoCdAwsIdcConfigResponse),
  ),
  rbacRoleMappings: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(ArgoCdRoleMapping)),
  ),
  networkAccess: Schema.optionalKey(
    optionalRestJsonMember(ArgoCdNetworkAccessConfigResponse),
  ),
  serverUrl: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  endpointPrefix: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(50).annotate({
            expected: "a string with at most 50 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-z0-9]([a-z0-9-]*[a-z0-9])?$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^[a-z0-9]([a-z0-9-]*[a-z0-9])?$",
          }),
        ),
    ),
  ),
}).annotate({ identifier: "ArgoCdConfigResponse" });

export type AckConfigResponse = {
  readonly enableCrossNamespace?: boolean;
  readonly disabledServices?: globalThis.ReadonlyArray<string>;
};

export const AckConfigResponse = Schema.Struct({
  enableCrossNamespace: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean),
  ),
  disabledServices: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Array(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
          .check(
            Schema.isMaxCodePoints(63).annotate({
              expected: "a string with at most 63 code points",
            }),
          )
          .check(
            Schema.isPattern(
              new globalThis.RegExp("^[a-z][a-z0-9]*$", "u"),
            ).annotate({
              expected: "a string matching the RegExp ^[a-z][a-z0-9]*$",
            }),
          ),
      )
        .check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
        )
        .check(
          Schema.isMaxLength(200).annotate({
            expected: "a value with a length of at most 200",
          }),
        ),
    ),
  ),
}).annotate({ identifier: "AckConfigResponse" });

export type CapabilityConfigurationResponse = {
  readonly argoCd?: ArgoCdConfigResponse;
  readonly ack?: AckConfigResponse;
};

export const CapabilityConfigurationResponse = Schema.Struct({
  argoCd: Schema.optionalKey(optionalRestJsonMember(ArgoCdConfigResponse)),
  ack: Schema.optionalKey(optionalRestJsonMember(AckConfigResponse)),
}).annotate({ identifier: "CapabilityConfigurationResponse" });

export type CapabilityIssueCode =
  | "AccessDenied"
  | "ClusterUnreachable"
  | string;

export const CapabilityIssueCode = Schema.Union([
  Schema.Literal("AccessDenied"),
  Schema.Literal("ClusterUnreachable"),
  Schema.String,
]).annotate({ identifier: "CapabilityIssueCode" });

export type CapabilityIssue = {
  readonly code?: CapabilityIssueCode;
  readonly message?: string;
};

export const CapabilityIssue = Schema.Struct({
  code: Schema.optionalKey(optionalRestJsonMember(CapabilityIssueCode)),
  message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
}).annotate({ identifier: "CapabilityIssue" });

export type CapabilityHealth = {
  readonly issues?: globalThis.ReadonlyArray<CapabilityIssue>;
};

export const CapabilityHealth = Schema.Struct({
  issues: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(CapabilityIssue)),
  ),
}).annotate({ identifier: "CapabilityHealth" });

export type Capability = {
  readonly capabilityName?: string;
  readonly arn?: string;
  readonly clusterName?: string;
  readonly type?: CapabilityType;
  readonly roleArn?: string;
  readonly status?: CapabilityStatus;
  readonly version?: string;
  readonly configuration?: CapabilityConfigurationResponse;
  readonly tags?: TagMap;
  readonly health?: CapabilityHealth;
  readonly createdAt?: number;
  readonly modifiedAt?: number;
  readonly deletePropagationPolicy?: CapabilityDeletePropagationPolicy;
};

export const Capability = Schema.Struct({
  capabilityName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  arn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  clusterName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  type: Schema.optionalKey(optionalRestJsonMember(CapabilityType)),
  roleArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  status: Schema.optionalKey(optionalRestJsonMember(CapabilityStatus)),
  version: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  configuration: Schema.optionalKey(
    optionalRestJsonMember(CapabilityConfigurationResponse),
  ),
  tags: Schema.optionalKey(optionalRestJsonMember(TagMap)),
  health: Schema.optionalKey(optionalRestJsonMember(CapabilityHealth)),
  createdAt: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  modifiedAt: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  deletePropagationPolicy: Schema.optionalKey(
    optionalRestJsonMember(CapabilityDeletePropagationPolicy),
  ),
}).annotate({ identifier: "Capability" });

export type ControlPlaneEgressModeType =
  | "AWS_MANAGED"
  | "CUSTOMER_ROUTED"
  | "CUSTOMER_ISOLATED"
  | string;

export const ControlPlaneEgressModeType = Schema.Union([
  Schema.Literal("AWS_MANAGED"),
  Schema.Literal("CUSTOMER_ROUTED"),
  Schema.Literal("CUSTOMER_ISOLATED"),
  Schema.String,
]).annotate({ identifier: "ControlPlaneEgressModeType" });

export type VpcConfigRequest = {
  readonly subnetIds?: globalThis.ReadonlyArray<string>;
  readonly securityGroupIds?: globalThis.ReadonlyArray<string>;
  readonly endpointPublicAccess?: boolean;
  readonly endpointPrivateAccess?: boolean;
  readonly publicAccessCidrs?: globalThis.ReadonlyArray<string>;
  readonly controlPlaneEgressMode?: ControlPlaneEgressModeType;
};

export const VpcConfigRequest = Schema.Struct({
  subnetIds: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  securityGroupIds: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  endpointPublicAccess: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean),
  ),
  endpointPrivateAccess: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean),
  ),
  publicAccessCidrs: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  controlPlaneEgressMode: Schema.optionalKey(
    optionalRestJsonMember(ControlPlaneEgressModeType),
  ),
}).annotate({ identifier: "VpcConfigRequest" });

export type IpFamily = "ipv4" | "ipv6" | string;

export const IpFamily = Schema.Union([
  Schema.Literal("ipv4"),
  Schema.Literal("ipv6"),
  Schema.String,
]).annotate({ identifier: "IpFamily" });

export type CrdManagementConfiguration = { readonly managed?: boolean };

export const CrdManagementConfiguration = Schema.Struct({
  managed: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
}).annotate({ identifier: "CrdManagementConfiguration" });

export type GatewayApiConfiguration = {
  readonly crds?: CrdManagementConfiguration;
};

export const GatewayApiConfiguration = Schema.Struct({
  crds: Schema.optionalKey(optionalRestJsonMember(CrdManagementConfiguration)),
}).annotate({ identifier: "GatewayApiConfiguration" });

export type ElasticLoadBalancing = {
  readonly enabled?: boolean;
  readonly gatewayApi?: GatewayApiConfiguration;
};

export const ElasticLoadBalancing = Schema.Struct({
  enabled: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
  gatewayApi: Schema.optionalKey(
    optionalRestJsonMember(GatewayApiConfiguration),
  ),
}).annotate({ identifier: "ElasticLoadBalancing" });

export type KubernetesNetworkConfigRequest = {
  readonly serviceIpv4Cidr?: string;
  readonly ipFamily?: IpFamily;
  readonly elasticLoadBalancing?: ElasticLoadBalancing;
};

export const KubernetesNetworkConfigRequest = Schema.Struct({
  serviceIpv4Cidr: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  ipFamily: Schema.optionalKey(optionalRestJsonMember(IpFamily)),
  elasticLoadBalancing: Schema.optionalKey(
    optionalRestJsonMember(ElasticLoadBalancing),
  ),
}).annotate({ identifier: "KubernetesNetworkConfigRequest" });

export type LogType =
  | "api"
  | "audit"
  | "authenticator"
  | "controllerManager"
  | "scheduler"
  | string;

export const LogType = Schema.Union([
  Schema.Literal("api"),
  Schema.Literal("audit"),
  Schema.Literal("authenticator"),
  Schema.Literal("controllerManager"),
  Schema.Literal("scheduler"),
  Schema.String,
]).annotate({ identifier: "LogType" });

export type LogSetup = {
  readonly types?: globalThis.ReadonlyArray<LogType>;
  readonly enabled?: boolean;
};

export const LogSetup = Schema.Struct({
  types: Schema.optionalKey(optionalRestJsonMember(Schema.Array(LogType))),
  enabled: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
}).annotate({ identifier: "LogSetup" });

export type Logging = {
  readonly clusterLogging?: globalThis.ReadonlyArray<LogSetup>;
};

export const Logging = Schema.Struct({
  clusterLogging: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(LogSetup)),
  ),
}).annotate({ identifier: "Logging" });

export type SpreadLevel = "host" | "rack" | string;

export const SpreadLevel = Schema.Union([
  Schema.Literal("host"),
  Schema.Literal("rack"),
  Schema.String,
]).annotate({ identifier: "SpreadLevel" });

export type ControlPlanePlacementRequest = {
  readonly groupName?: string;
  readonly spreadLevel?: SpreadLevel;
};

export const ControlPlanePlacementRequest = Schema.Struct({
  groupName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  spreadLevel: Schema.optionalKey(optionalRestJsonMember(SpreadLevel)),
}).annotate({ identifier: "ControlPlanePlacementRequest" });

export type EtcdPlacementRequest = { readonly spreadLevel?: SpreadLevel };

export const EtcdPlacementRequest = Schema.Struct({
  spreadLevel: Schema.optionalKey(optionalRestJsonMember(SpreadLevel)),
}).annotate({ identifier: "EtcdPlacementRequest" });

export type OutpostConfigRequest = {
  readonly outpostArns: globalThis.ReadonlyArray<string>;
  readonly controlPlaneInstanceType: string;
  readonly controlPlanePlacement?: ControlPlanePlacementRequest;
  readonly etcdInstanceType?: string;
  readonly etcdPlacement?: EtcdPlacementRequest;
};

export const OutpostConfigRequest = Schema.Struct({
  outpostArns: Schema.Array(Schema.String),
  controlPlaneInstanceType: Schema.String,
  controlPlanePlacement: Schema.optionalKey(
    optionalRestJsonMember(ControlPlanePlacementRequest),
  ),
  etcdInstanceType: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  etcdPlacement: Schema.optionalKey(
    optionalRestJsonMember(EtcdPlacementRequest),
  ),
}).annotate({ identifier: "OutpostConfigRequest" });

export type AuthenticationMode =
  | "API"
  | "API_AND_CONFIG_MAP"
  | "CONFIG_MAP"
  | string;

export const AuthenticationMode = Schema.Union([
  Schema.Literal("API"),
  Schema.Literal("API_AND_CONFIG_MAP"),
  Schema.Literal("CONFIG_MAP"),
  Schema.String,
]).annotate({ identifier: "AuthenticationMode" });

export type CreateAccessConfigRequest = {
  readonly bootstrapClusterCreatorAdminPermissions?: boolean;
  readonly authenticationMode?: AuthenticationMode;
};

export const CreateAccessConfigRequest = Schema.Struct({
  bootstrapClusterCreatorAdminPermissions: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean),
  ),
  authenticationMode: Schema.optionalKey(
    optionalRestJsonMember(AuthenticationMode),
  ),
}).annotate({ identifier: "CreateAccessConfigRequest" });

export type SupportType = "STANDARD" | "EXTENDED" | string;

export const SupportType = Schema.Union([
  Schema.Literal("STANDARD"),
  Schema.Literal("EXTENDED"),
  Schema.String,
]).annotate({ identifier: "SupportType" });

export type UpgradePolicyRequest = { readonly supportType?: SupportType };

export const UpgradePolicyRequest = Schema.Struct({
  supportType: Schema.optionalKey(optionalRestJsonMember(SupportType)),
}).annotate({ identifier: "UpgradePolicyRequest" });

export type ZonalShiftConfigRequest = { readonly enabled?: boolean };

export const ZonalShiftConfigRequest = Schema.Struct({
  enabled: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
}).annotate({ identifier: "ZonalShiftConfigRequest" });

export type RemoteNodeNetwork = {
  readonly cidrs?: globalThis.ReadonlyArray<string>;
};

export const RemoteNodeNetwork = Schema.Struct({
  cidrs: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
}).annotate({ identifier: "RemoteNodeNetwork" });

export type RemotePodNetwork = {
  readonly cidrs?: globalThis.ReadonlyArray<string>;
};

export const RemotePodNetwork = Schema.Struct({
  cidrs: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
}).annotate({ identifier: "RemotePodNetwork" });

export type RemoteNetworkConfigRequest = {
  readonly remoteNodeNetworks?: globalThis.ReadonlyArray<RemoteNodeNetwork>;
  readonly remotePodNetworks?: globalThis.ReadonlyArray<RemotePodNetwork>;
};

export const RemoteNetworkConfigRequest = Schema.Struct({
  remoteNodeNetworks: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Array(RemoteNodeNetwork)
        .check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
        )
        .check(
          Schema.isMaxLength(1).annotate({
            expected: "a value with a length of at most 1",
          }),
        ),
    ),
  ),
  remotePodNetworks: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Array(RemotePodNetwork)
        .check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
        )
        .check(
          Schema.isMaxLength(1).annotate({
            expected: "a value with a length of at most 1",
          }),
        ),
    ),
  ),
}).annotate({ identifier: "RemoteNetworkConfigRequest" });

export type ComputeConfigRequest = {
  readonly enabled?: boolean;
  readonly nodePools?: globalThis.ReadonlyArray<string>;
  readonly nodeRoleArn?: string;
};

export const ComputeConfigRequest = Schema.Struct({
  enabled: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
  nodePools: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  nodeRoleArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
}).annotate({ identifier: "ComputeConfigRequest" });

export type BlockStorage = { readonly enabled?: boolean };

export const BlockStorage = Schema.Struct({
  enabled: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
}).annotate({ identifier: "BlockStorage" });

export type StorageConfigRequest = { readonly blockStorage?: BlockStorage };

export const StorageConfigRequest = Schema.Struct({
  blockStorage: Schema.optionalKey(optionalRestJsonMember(BlockStorage)),
}).annotate({ identifier: "StorageConfigRequest" });

export type ProvisionedControlPlaneTier =
  | "standard"
  | "tier-xl"
  | "tier-2xl"
  | "tier-4xl"
  | "tier-8xl"
  | string;

export const ProvisionedControlPlaneTier = Schema.Union([
  Schema.Literal("standard"),
  Schema.Literal("tier-xl"),
  Schema.Literal("tier-2xl"),
  Schema.Literal("tier-4xl"),
  Schema.Literal("tier-8xl"),
  Schema.String,
]).annotate({ identifier: "ProvisionedControlPlaneTier" });

export type ControlPlaneScalingConfig = {
  readonly tier?: ProvisionedControlPlaneTier;
};

export const ControlPlaneScalingConfig = Schema.Struct({
  tier: Schema.optionalKey(optionalRestJsonMember(ProvisionedControlPlaneTier)),
}).annotate({ identifier: "ControlPlaneScalingConfig" });

export type ServiceNodePortRange = {
  readonly minPort?: number;
  readonly maxPort?: number;
};

export const ServiceNodePortRange = Schema.Struct({
  minPort: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ default: 0 }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  maxPort: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ default: 0 }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
}).annotate({ identifier: "ServiceNodePortRange" });

export type KubeApiServerConfigRequest = {
  readonly eventTtl?: string;
  readonly serviceNodePortRange?: ServiceNodePortRange;
};

export const KubeApiServerConfigRequest = Schema.Struct({
  eventTtl: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  serviceNodePortRange: Schema.optionalKey(
    optionalRestJsonMember(ServiceNodePortRange),
  ),
}).annotate({ identifier: "KubeApiServerConfigRequest" });

export type ScoringStrategyType = "LeastAllocated" | "MostAllocated" | string;

export const ScoringStrategyType = Schema.Union([
  Schema.Literal("LeastAllocated"),
  Schema.Literal("MostAllocated"),
  Schema.String,
]).annotate({ identifier: "ScoringStrategyType" });

export type ResourceWeight = {
  readonly name?: string;
  readonly weight?: number;
};

export const ResourceWeight = Schema.Struct({
  name: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(253).annotate({
          expected: "a string with at most 253 code points",
        }),
      ),
    ),
  ),
  weight: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  ),
}).annotate({ identifier: "ResourceWeight" });

export type ScoringStrategy = {
  readonly type?: ScoringStrategyType;
  readonly resources?: globalThis.ReadonlyArray<ResourceWeight>;
};

export const ScoringStrategy = Schema.Struct({
  type: Schema.optionalKey(optionalRestJsonMember(ScoringStrategyType)),
  resources: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Array(ResourceWeight)
        .check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
        )
        .check(
          Schema.isMaxLength(100).annotate({
            expected: "a value with a length of at most 100",
          }),
        ),
    ),
  ),
}).annotate({ identifier: "ScoringStrategy" });

export type NodeResourcesFitConfig = {
  readonly scoringStrategy?: ScoringStrategy;
};

export const NodeResourcesFitConfig = Schema.Struct({
  scoringStrategy: Schema.optionalKey(optionalRestJsonMember(ScoringStrategy)),
}).annotate({ identifier: "NodeResourcesFitConfig" });

export type KubeSchedulerConfigRequest = {
  readonly nodeResourcesFit?: NodeResourcesFitConfig;
};

export const KubeSchedulerConfigRequest = Schema.Struct({
  nodeResourcesFit: Schema.optionalKey(
    optionalRestJsonMember(NodeResourcesFitConfig),
  ),
}).annotate({ identifier: "KubeSchedulerConfigRequest" });

export type PodGcControllerConfigRequest = {
  readonly terminatedPodGcThreshold?: number;
};

export const PodGcControllerConfigRequest = Schema.Struct({
  terminatedPodGcThreshold: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(1000000).annotate({
          expected: "a value less than or equal to 1000000",
        }),
      ),
    ),
  ),
}).annotate({ identifier: "PodGcControllerConfigRequest" });

export type HorizontalPodAutoscalerControllerConfigRequest = {
  readonly horizontalPodAutoscalerSyncPeriod?: string;
};

export const HorizontalPodAutoscalerControllerConfigRequest = Schema.Struct({
  horizontalPodAutoscalerSyncPeriod: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
}).annotate({ identifier: "HorizontalPodAutoscalerControllerConfigRequest" });

export type KubeControllerManagerConfigRequest = {
  readonly podGcControllerConfig?: PodGcControllerConfigRequest;
  readonly horizontalPodAutoscalerControllerConfig?: HorizontalPodAutoscalerControllerConfigRequest;
};

export const KubeControllerManagerConfigRequest = Schema.Struct({
  podGcControllerConfig: Schema.optionalKey(
    optionalRestJsonMember(PodGcControllerConfigRequest),
  ),
  horizontalPodAutoscalerControllerConfig: Schema.optionalKey(
    optionalRestJsonMember(HorizontalPodAutoscalerControllerConfigRequest),
  ),
}).annotate({ identifier: "KubeControllerManagerConfigRequest" });

export type VpcConfigResponse = {
  readonly subnetIds?: globalThis.ReadonlyArray<string>;
  readonly securityGroupIds?: globalThis.ReadonlyArray<string>;
  readonly clusterSecurityGroupId?: string;
  readonly vpcId?: string;
  readonly endpointPublicAccess?: boolean;
  readonly endpointPrivateAccess?: boolean;
  readonly publicAccessCidrs?: globalThis.ReadonlyArray<string>;
  readonly controlPlaneEgressMode?: ControlPlaneEgressModeType;
};

export const VpcConfigResponse = Schema.Struct({
  subnetIds: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  securityGroupIds: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  clusterSecurityGroupId: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  vpcId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  endpointPublicAccess: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
  endpointPrivateAccess: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
  publicAccessCidrs: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  controlPlaneEgressMode: Schema.optionalKey(
    optionalRestJsonMember(ControlPlaneEgressModeType),
  ),
}).annotate({ identifier: "VpcConfigResponse" });

export type KubernetesNetworkConfigResponse = {
  readonly serviceIpv4Cidr?: string;
  readonly serviceIpv6Cidr?: string;
  readonly ipFamily?: IpFamily;
  readonly elasticLoadBalancing?: ElasticLoadBalancing;
};

export const KubernetesNetworkConfigResponse = Schema.Struct({
  serviceIpv4Cidr: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  serviceIpv6Cidr: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  ipFamily: Schema.optionalKey(optionalRestJsonMember(IpFamily)),
  elasticLoadBalancing: Schema.optionalKey(
    optionalRestJsonMember(ElasticLoadBalancing),
  ),
}).annotate({ identifier: "KubernetesNetworkConfigResponse" });

export type OIDC = { readonly issuer?: string };

export const OIDC = Schema.Struct({
  issuer: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
}).annotate({ identifier: "OIDC" });

export type Identity = { readonly oidc?: OIDC };

export const Identity = Schema.Struct({
  oidc: Schema.optionalKey(optionalRestJsonMember(OIDC)),
}).annotate({ identifier: "Identity" });

export type ClusterStatus =
  | "CREATING"
  | "ACTIVE"
  | "DELETING"
  | "FAILED"
  | "UPDATING"
  | "PENDING"
  | string;

export const ClusterStatus = Schema.Union([
  Schema.Literal("CREATING"),
  Schema.Literal("ACTIVE"),
  Schema.Literal("DELETING"),
  Schema.Literal("FAILED"),
  Schema.Literal("UPDATING"),
  Schema.Literal("PENDING"),
  Schema.String,
]).annotate({ identifier: "ClusterStatus" });

export type ActiveCertificateAuthority = {
  readonly id?: string;
  readonly activatedBy?: CertificateAuthorityActivatedBy;
};

export const ActiveCertificateAuthority = Schema.Struct({
  id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  activatedBy: Schema.optionalKey(
    optionalRestJsonMember(CertificateAuthorityActivatedBy),
  ),
}).annotate({ identifier: "ActiveCertificateAuthority" });

export type Certificate = {
  readonly data?: string;
  readonly active?: ActiveCertificateAuthority;
};

export const Certificate = Schema.Struct({
  data: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  active: Schema.optionalKey(
    optionalRestJsonMember(ActiveCertificateAuthority),
  ),
}).annotate({ identifier: "Certificate" });

export type ConnectorConfigResponse = {
  readonly activationId?: string;
  readonly activationCode?: string;
  readonly activationExpiry?: number;
  readonly provider?: string;
  readonly roleArn?: string;
};

export const ConnectorConfigResponse = Schema.Struct({
  activationId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  activationCode: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  activationExpiry: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  provider: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  roleArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
}).annotate({ identifier: "ConnectorConfigResponse" });

export type ClusterIssueCode =
  | "AccessDenied"
  | "ClusterUnreachable"
  | "ConfigurationConflict"
  | "InternalFailure"
  | "ResourceLimitExceeded"
  | "ResourceNotFound"
  | "IamRoleNotFound"
  | "VpcNotFound"
  | "InsufficientFreeAddresses"
  | "Ec2ServiceNotSubscribed"
  | "Ec2SubnetNotFound"
  | "Ec2SecurityGroupNotFound"
  | "KmsGrantRevoked"
  | "KmsKeyNotFound"
  | "KmsKeyMarkedForDeletion"
  | "KmsKeyDisabled"
  | "StsRegionalEndpointDisabled"
  | "UnsupportedVersion"
  | "Other"
  | string;

export const ClusterIssueCode = Schema.Union([
  Schema.Literal("AccessDenied"),
  Schema.Literal("ClusterUnreachable"),
  Schema.Literal("ConfigurationConflict"),
  Schema.Literal("InternalFailure"),
  Schema.Literal("ResourceLimitExceeded"),
  Schema.Literal("ResourceNotFound"),
  Schema.Literal("IamRoleNotFound"),
  Schema.Literal("VpcNotFound"),
  Schema.Literal("InsufficientFreeAddresses"),
  Schema.Literal("Ec2ServiceNotSubscribed"),
  Schema.Literal("Ec2SubnetNotFound"),
  Schema.Literal("Ec2SecurityGroupNotFound"),
  Schema.Literal("KmsGrantRevoked"),
  Schema.Literal("KmsKeyNotFound"),
  Schema.Literal("KmsKeyMarkedForDeletion"),
  Schema.Literal("KmsKeyDisabled"),
  Schema.Literal("StsRegionalEndpointDisabled"),
  Schema.Literal("UnsupportedVersion"),
  Schema.Literal("Other"),
  Schema.String,
]).annotate({ identifier: "ClusterIssueCode" });

export type ClusterIssue = {
  readonly code?: ClusterIssueCode;
  readonly message?: string;
  readonly resourceIds?: globalThis.ReadonlyArray<string>;
};

export const ClusterIssue = Schema.Struct({
  code: Schema.optionalKey(optionalRestJsonMember(ClusterIssueCode)),
  message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  resourceIds: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
}).annotate({ identifier: "ClusterIssue" });

export type ClusterHealth = {
  readonly issues?: globalThis.ReadonlyArray<ClusterIssue>;
};

export const ClusterHealth = Schema.Struct({
  issues: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(ClusterIssue)),
  ),
}).annotate({ identifier: "ClusterHealth" });

export type ControlPlanePlacementResponse = {
  readonly groupName?: string;
  readonly spreadLevel?: SpreadLevel;
};

export const ControlPlanePlacementResponse = Schema.Struct({
  groupName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  spreadLevel: Schema.optionalKey(optionalRestJsonMember(SpreadLevel)),
}).annotate({ identifier: "ControlPlanePlacementResponse" });

export type EtcdPlacementResponse = { readonly spreadLevel?: SpreadLevel };

export const EtcdPlacementResponse = Schema.Struct({
  spreadLevel: Schema.optionalKey(optionalRestJsonMember(SpreadLevel)),
}).annotate({ identifier: "EtcdPlacementResponse" });

export type OutpostConfigResponse = {
  readonly outpostArns: globalThis.ReadonlyArray<string>;
  readonly controlPlaneInstanceType: string;
  readonly controlPlanePlacement?: ControlPlanePlacementResponse;
  readonly etcdInstanceType?: string;
  readonly etcdPlacement?: EtcdPlacementResponse;
};

export const OutpostConfigResponse = Schema.Struct({
  outpostArns: Schema.Array(Schema.String),
  controlPlaneInstanceType: Schema.String,
  controlPlanePlacement: Schema.optionalKey(
    optionalRestJsonMember(ControlPlanePlacementResponse),
  ),
  etcdInstanceType: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  etcdPlacement: Schema.optionalKey(
    optionalRestJsonMember(EtcdPlacementResponse),
  ),
}).annotate({ identifier: "OutpostConfigResponse" });

export type AccessConfigResponse = {
  readonly bootstrapClusterCreatorAdminPermissions?: boolean;
  readonly authenticationMode?: AuthenticationMode;
};

export const AccessConfigResponse = Schema.Struct({
  bootstrapClusterCreatorAdminPermissions: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean),
  ),
  authenticationMode: Schema.optionalKey(
    optionalRestJsonMember(AuthenticationMode),
  ),
}).annotate({ identifier: "AccessConfigResponse" });

export type UpgradePolicyResponse = { readonly supportType?: SupportType };

export const UpgradePolicyResponse = Schema.Struct({
  supportType: Schema.optionalKey(optionalRestJsonMember(SupportType)),
}).annotate({ identifier: "UpgradePolicyResponse" });

export type ZonalShiftConfigResponse = { readonly enabled?: boolean };

export const ZonalShiftConfigResponse = Schema.Struct({
  enabled: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
}).annotate({ identifier: "ZonalShiftConfigResponse" });

export type RemoteNetworkConfigResponse = {
  readonly remoteNodeNetworks?: globalThis.ReadonlyArray<RemoteNodeNetwork>;
  readonly remotePodNetworks?: globalThis.ReadonlyArray<RemotePodNetwork>;
};

export const RemoteNetworkConfigResponse = Schema.Struct({
  remoteNodeNetworks: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Array(RemoteNodeNetwork)
        .check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
        )
        .check(
          Schema.isMaxLength(1).annotate({
            expected: "a value with a length of at most 1",
          }),
        ),
    ),
  ),
  remotePodNetworks: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Array(RemotePodNetwork)
        .check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
        )
        .check(
          Schema.isMaxLength(1).annotate({
            expected: "a value with a length of at most 1",
          }),
        ),
    ),
  ),
}).annotate({ identifier: "RemoteNetworkConfigResponse" });

export type ComputeConfigResponse = {
  readonly enabled?: boolean;
  readonly nodePools?: globalThis.ReadonlyArray<string>;
  readonly nodeRoleArn?: string;
};

export const ComputeConfigResponse = Schema.Struct({
  enabled: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
  nodePools: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  nodeRoleArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
}).annotate({ identifier: "ComputeConfigResponse" });

export type StorageConfigResponse = { readonly blockStorage?: BlockStorage };

export const StorageConfigResponse = Schema.Struct({
  blockStorage: Schema.optionalKey(optionalRestJsonMember(BlockStorage)),
}).annotate({ identifier: "StorageConfigResponse" });

export type KubeApiServerConfigResponse = {
  readonly eventTtl?: string;
  readonly serviceNodePortRange?: ServiceNodePortRange;
};

export const KubeApiServerConfigResponse = Schema.Struct({
  eventTtl: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  serviceNodePortRange: Schema.optionalKey(
    optionalRestJsonMember(ServiceNodePortRange),
  ),
}).annotate({ identifier: "KubeApiServerConfigResponse" });

export type KubeSchedulerConfigResponse = {
  readonly nodeResourcesFit?: NodeResourcesFitConfig;
};

export const KubeSchedulerConfigResponse = Schema.Struct({
  nodeResourcesFit: Schema.optionalKey(
    optionalRestJsonMember(NodeResourcesFitConfig),
  ),
}).annotate({ identifier: "KubeSchedulerConfigResponse" });

export type PodGcControllerConfigResponse = {
  readonly terminatedPodGcThreshold?: number;
};

export const PodGcControllerConfigResponse = Schema.Struct({
  terminatedPodGcThreshold: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(1000000).annotate({
          expected: "a value less than or equal to 1000000",
        }),
      ),
    ),
  ),
}).annotate({ identifier: "PodGcControllerConfigResponse" });

export type HorizontalPodAutoscalerControllerConfigResponse = {
  readonly horizontalPodAutoscalerSyncPeriod?: string;
};

export const HorizontalPodAutoscalerControllerConfigResponse = Schema.Struct({
  horizontalPodAutoscalerSyncPeriod: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
}).annotate({ identifier: "HorizontalPodAutoscalerControllerConfigResponse" });

export type KubeControllerManagerConfigResponse = {
  readonly podGcControllerConfig?: PodGcControllerConfigResponse;
  readonly horizontalPodAutoscalerControllerConfig?: HorizontalPodAutoscalerControllerConfigResponse;
};

export const KubeControllerManagerConfigResponse = Schema.Struct({
  podGcControllerConfig: Schema.optionalKey(
    optionalRestJsonMember(PodGcControllerConfigResponse),
  ),
  horizontalPodAutoscalerControllerConfig: Schema.optionalKey(
    optionalRestJsonMember(HorizontalPodAutoscalerControllerConfigResponse),
  ),
}).annotate({ identifier: "KubeControllerManagerConfigResponse" });

export type Cluster = {
  readonly name?: string;
  readonly arn?: string;
  readonly createdAt?: number;
  readonly version?: string;
  readonly endpoint?: string;
  readonly roleArn?: string;
  readonly resourcesVpcConfig?: VpcConfigResponse;
  readonly kubernetesNetworkConfig?: KubernetesNetworkConfigResponse;
  readonly logging?: Logging;
  readonly identity?: Identity;
  readonly status?: ClusterStatus;
  readonly certificateAuthority?: Certificate;
  readonly clientRequestToken?: string;
  readonly platformVersion?: string;
  readonly tags?: TagMap;
  readonly encryptionConfig?: globalThis.ReadonlyArray<EncryptionConfig>;
  readonly connectorConfig?: ConnectorConfigResponse;
  readonly id?: string;
  readonly health?: ClusterHealth;
  readonly outpostConfig?: OutpostConfigResponse;
  readonly accessConfig?: AccessConfigResponse;
  readonly upgradePolicy?: UpgradePolicyResponse;
  readonly zonalShiftConfig?: ZonalShiftConfigResponse;
  readonly remoteNetworkConfig?: RemoteNetworkConfigResponse;
  readonly computeConfig?: ComputeConfigResponse;
  readonly storageConfig?: StorageConfigResponse;
  readonly deletionProtection?: boolean;
  readonly controlPlaneScalingConfig?: ControlPlaneScalingConfig;
  readonly kubeApiServerConfig?: KubeApiServerConfigResponse;
  readonly kubeSchedulerConfig?: KubeSchedulerConfigResponse;
  readonly kubeControllerManagerConfig?: KubeControllerManagerConfigResponse;
};

export const Cluster = Schema.Struct({
  name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  arn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  createdAt: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  version: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  endpoint: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  roleArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  resourcesVpcConfig: Schema.optionalKey(
    optionalRestJsonMember(VpcConfigResponse),
  ),
  kubernetesNetworkConfig: Schema.optionalKey(
    optionalRestJsonMember(KubernetesNetworkConfigResponse),
  ),
  logging: Schema.optionalKey(optionalRestJsonMember(Logging)),
  identity: Schema.optionalKey(optionalRestJsonMember(Identity)),
  status: Schema.optionalKey(optionalRestJsonMember(ClusterStatus)),
  certificateAuthority: Schema.optionalKey(optionalRestJsonMember(Certificate)),
  clientRequestToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  platformVersion: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  tags: Schema.optionalKey(optionalRestJsonMember(TagMap)),
  encryptionConfig: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Array(EncryptionConfig)
        .check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
        )
        .check(
          Schema.isMaxLength(1).annotate({
            expected: "a value with a length of at most 1",
          }),
        ),
    ),
  ),
  connectorConfig: Schema.optionalKey(
    optionalRestJsonMember(ConnectorConfigResponse),
  ),
  id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  health: Schema.optionalKey(optionalRestJsonMember(ClusterHealth)),
  outpostConfig: Schema.optionalKey(
    optionalRestJsonMember(OutpostConfigResponse),
  ),
  accessConfig: Schema.optionalKey(
    optionalRestJsonMember(AccessConfigResponse),
  ),
  upgradePolicy: Schema.optionalKey(
    optionalRestJsonMember(UpgradePolicyResponse),
  ),
  zonalShiftConfig: Schema.optionalKey(
    optionalRestJsonMember(ZonalShiftConfigResponse),
  ),
  remoteNetworkConfig: Schema.optionalKey(
    optionalRestJsonMember(RemoteNetworkConfigResponse),
  ),
  computeConfig: Schema.optionalKey(
    optionalRestJsonMember(ComputeConfigResponse),
  ),
  storageConfig: Schema.optionalKey(
    optionalRestJsonMember(StorageConfigResponse),
  ),
  deletionProtection: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean),
  ),
  controlPlaneScalingConfig: Schema.optionalKey(
    optionalRestJsonMember(ControlPlaneScalingConfig),
  ),
  kubeApiServerConfig: Schema.optionalKey(
    optionalRestJsonMember(KubeApiServerConfigResponse),
  ),
  kubeSchedulerConfig: Schema.optionalKey(
    optionalRestJsonMember(KubeSchedulerConfigResponse),
  ),
  kubeControllerManagerConfig: Schema.optionalKey(
    optionalRestJsonMember(KubeControllerManagerConfigResponse),
  ),
}).annotate({ identifier: "Cluster" });

export type EksAnywhereSubscriptionTermUnit = "MONTHS";

export const EksAnywhereSubscriptionTermUnit = Schema.Literal(
  "MONTHS",
).annotate({ identifier: "EksAnywhereSubscriptionTermUnit" });

export type EksAnywhereSubscriptionTerm = {
  readonly duration?: number;
  readonly unit?: EksAnywhereSubscriptionTermUnit;
};

export const EksAnywhereSubscriptionTerm = Schema.Struct({
  duration: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ default: 0 }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  unit: Schema.optionalKey(
    optionalRestJsonMember(EksAnywhereSubscriptionTermUnit),
  ),
}).annotate({ identifier: "EksAnywhereSubscriptionTerm" });

export type EksAnywhereSubscriptionLicenseType = "Cluster";

export const EksAnywhereSubscriptionLicenseType = Schema.Literal(
  "Cluster",
).annotate({ identifier: "EksAnywhereSubscriptionLicenseType" });

export type License = { readonly id?: string; readonly token?: string };

export const License = Schema.Struct({
  id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  token: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
}).annotate({ identifier: "License" });

export type EksAnywhereSubscription = {
  readonly id?: string;
  readonly arn?: string;
  readonly createdAt?: number;
  readonly effectiveDate?: number;
  readonly expirationDate?: number;
  readonly licenseQuantity?: number;
  readonly licenseType?: EksAnywhereSubscriptionLicenseType;
  readonly term?: EksAnywhereSubscriptionTerm;
  readonly status?: string;
  readonly autoRenew?: boolean;
  readonly licenseArns?: globalThis.ReadonlyArray<string>;
  readonly licenses?: globalThis.ReadonlyArray<License>;
  readonly tags?: TagMap;
};

export const EksAnywhereSubscription = Schema.Struct({
  id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  arn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  createdAt: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  effectiveDate: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  expirationDate: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  licenseQuantity: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ default: 0 }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  licenseType: Schema.optionalKey(
    optionalRestJsonMember(EksAnywhereSubscriptionLicenseType),
  ),
  term: Schema.optionalKey(optionalRestJsonMember(EksAnywhereSubscriptionTerm)),
  status: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  autoRenew: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
  licenseArns: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  licenses: Schema.optionalKey(optionalRestJsonMember(Schema.Array(License))),
  tags: Schema.optionalKey(optionalRestJsonMember(TagMap)),
}).annotate({ identifier: "EksAnywhereSubscription" });

export type FargateProfileLabel = { readonly [x: string]: string };

export const FargateProfileLabel = Schema.Record(
  Schema.String,
  Schema.String,
).check(
  Schema.isPropertyNames(Schema.String).annotate({
    expected: "an object with property names matching the schema",
    identifier: "FargateProfileLabel",
  }),
);

export type FargateProfileSelector = {
  readonly namespace?: string;
  readonly labels?: FargateProfileLabel;
};

export const FargateProfileSelector = Schema.Struct({
  namespace: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  labels: Schema.optionalKey(optionalRestJsonMember(FargateProfileLabel)),
}).annotate({ identifier: "FargateProfileSelector" });

export type FargateProfileStatus =
  | "CREATING"
  | "ACTIVE"
  | "DELETING"
  | "CREATE_FAILED"
  | "DELETE_FAILED"
  | string;

export const FargateProfileStatus = Schema.Union([
  Schema.Literal("CREATING"),
  Schema.Literal("ACTIVE"),
  Schema.Literal("DELETING"),
  Schema.Literal("CREATE_FAILED"),
  Schema.Literal("DELETE_FAILED"),
  Schema.String,
]).annotate({ identifier: "FargateProfileStatus" });

export type FargateProfileIssueCode =
  | "PodExecutionRoleAlreadyInUse"
  | "AccessDenied"
  | "ClusterUnreachable"
  | "InternalFailure"
  | string;

export const FargateProfileIssueCode = Schema.Union([
  Schema.Literal("PodExecutionRoleAlreadyInUse"),
  Schema.Literal("AccessDenied"),
  Schema.Literal("ClusterUnreachable"),
  Schema.Literal("InternalFailure"),
  Schema.String,
]).annotate({ identifier: "FargateProfileIssueCode" });

export type FargateProfileIssue = {
  readonly code?: FargateProfileIssueCode;
  readonly message?: string;
  readonly resourceIds?: globalThis.ReadonlyArray<string>;
};

export const FargateProfileIssue = Schema.Struct({
  code: Schema.optionalKey(optionalRestJsonMember(FargateProfileIssueCode)),
  message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  resourceIds: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
}).annotate({ identifier: "FargateProfileIssue" });

export type FargateProfileHealth = {
  readonly issues?: globalThis.ReadonlyArray<FargateProfileIssue>;
};

export const FargateProfileHealth = Schema.Struct({
  issues: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(FargateProfileIssue)),
  ),
}).annotate({ identifier: "FargateProfileHealth" });

export type FargateProfile = {
  readonly fargateProfileName?: string;
  readonly fargateProfileArn?: string;
  readonly clusterName?: string;
  readonly createdAt?: number;
  readonly podExecutionRoleArn?: string;
  readonly subnets?: globalThis.ReadonlyArray<string>;
  readonly selectors?: globalThis.ReadonlyArray<FargateProfileSelector>;
  readonly status?: FargateProfileStatus;
  readonly tags?: TagMap;
  readonly health?: FargateProfileHealth;
};

export const FargateProfile = Schema.Struct({
  fargateProfileName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  fargateProfileArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  clusterName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  createdAt: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  podExecutionRoleArn: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  subnets: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  selectors: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(FargateProfileSelector)),
  ),
  status: Schema.optionalKey(optionalRestJsonMember(FargateProfileStatus)),
  tags: Schema.optionalKey(optionalRestJsonMember(TagMap)),
  health: Schema.optionalKey(optionalRestJsonMember(FargateProfileHealth)),
}).annotate({ identifier: "FargateProfile" });

export type NodegroupScalingConfig = {
  readonly minSize?: number;
  readonly maxSize?: number;
  readonly desiredSize?: number;
};

export const NodegroupScalingConfig = Schema.Struct({
  minSize: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  ),
  maxSize: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
  ),
  desiredSize: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  ),
}).annotate({ identifier: "NodegroupScalingConfig" });

export type AMITypes =
  | "AL2_x86_64"
  | "AL2_x86_64_GPU"
  | "AL2_ARM_64"
  | "CUSTOM"
  | "BOTTLEROCKET_ARM_64"
  | "BOTTLEROCKET_x86_64"
  | "BOTTLEROCKET_ARM_64_FIPS"
  | "BOTTLEROCKET_x86_64_FIPS"
  | "BOTTLEROCKET_ARM_64_NVIDIA"
  | "BOTTLEROCKET_x86_64_NVIDIA"
  | "BOTTLEROCKET_ARM_64_NVIDIA_FIPS"
  | "BOTTLEROCKET_x86_64_NVIDIA_FIPS"
  | "WINDOWS_CORE_2019_x86_64"
  | "WINDOWS_FULL_2019_x86_64"
  | "WINDOWS_CORE_2022_x86_64"
  | "WINDOWS_FULL_2022_x86_64"
  | "WINDOWS_CORE_2025_x86_64"
  | "WINDOWS_FULL_2025_x86_64"
  | "AL2023_x86_64_STANDARD"
  | "AL2023_ARM_64_STANDARD"
  | "AL2023_x86_64_NEURON"
  | "AL2023_x86_64_NVIDIA"
  | "AL2023_ARM_64_NVIDIA"
  | string;

export const AMITypes = Schema.Union([
  Schema.Literal("AL2_x86_64"),
  Schema.Literal("AL2_x86_64_GPU"),
  Schema.Literal("AL2_ARM_64"),
  Schema.Literal("CUSTOM"),
  Schema.Literal("BOTTLEROCKET_ARM_64"),
  Schema.Literal("BOTTLEROCKET_x86_64"),
  Schema.Literal("BOTTLEROCKET_ARM_64_FIPS"),
  Schema.Literal("BOTTLEROCKET_x86_64_FIPS"),
  Schema.Literal("BOTTLEROCKET_ARM_64_NVIDIA"),
  Schema.Literal("BOTTLEROCKET_x86_64_NVIDIA"),
  Schema.Literal("BOTTLEROCKET_ARM_64_NVIDIA_FIPS"),
  Schema.Literal("BOTTLEROCKET_x86_64_NVIDIA_FIPS"),
  Schema.Literal("WINDOWS_CORE_2019_x86_64"),
  Schema.Literal("WINDOWS_FULL_2019_x86_64"),
  Schema.Literal("WINDOWS_CORE_2022_x86_64"),
  Schema.Literal("WINDOWS_FULL_2022_x86_64"),
  Schema.Literal("WINDOWS_CORE_2025_x86_64"),
  Schema.Literal("WINDOWS_FULL_2025_x86_64"),
  Schema.Literal("AL2023_x86_64_STANDARD"),
  Schema.Literal("AL2023_ARM_64_STANDARD"),
  Schema.Literal("AL2023_x86_64_NEURON"),
  Schema.Literal("AL2023_x86_64_NVIDIA"),
  Schema.Literal("AL2023_ARM_64_NVIDIA"),
  Schema.String,
]).annotate({ identifier: "AMITypes" });

export type RemoteAccessConfig = {
  readonly ec2SshKey?: string;
  readonly sourceSecurityGroups?: globalThis.ReadonlyArray<string>;
};

export const RemoteAccessConfig = Schema.Struct({
  ec2SshKey: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  sourceSecurityGroups: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
}).annotate({ identifier: "RemoteAccessConfig" });

export type LabelsMap = { readonly [x: string]: string };

export const LabelsMap = Schema.Record(
  Schema.String,
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(63).annotate({
      expected: "a string with at most 63 code points",
    }),
  ),
).check(
  Schema.isPropertyNames(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(63).annotate({
        expected: "a string with at most 63 code points",
      }),
    ),
  ).annotate({
    expected: "an object with property names matching the schema",
    identifier: "labelsMap",
  }),
);

export type TaintEffect =
  | "NO_SCHEDULE"
  | "NO_EXECUTE"
  | "PREFER_NO_SCHEDULE"
  | string;

export const TaintEffect = Schema.Union([
  Schema.Literal("NO_SCHEDULE"),
  Schema.Literal("NO_EXECUTE"),
  Schema.Literal("PREFER_NO_SCHEDULE"),
  Schema.String,
]).annotate({ identifier: "TaintEffect" });

export type Taint = {
  readonly key?: string;
  readonly value?: string;
  readonly effect?: TaintEffect;
};

export const Taint = Schema.Struct({
  key: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(63).annotate({
          expected: "a string with at most 63 code points",
        }),
      ),
    ),
  ),
  value: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(63).annotate({
          expected: "a string with at most 63 code points",
        }),
      ),
    ),
  ),
  effect: Schema.optionalKey(optionalRestJsonMember(TaintEffect)),
}).annotate({ identifier: "Taint" });

export type LaunchTemplateSpecification = {
  readonly name?: string;
  readonly version?: string;
  readonly id?: string;
};

export const LaunchTemplateSpecification = Schema.Struct({
  name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  version: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
}).annotate({ identifier: "LaunchTemplateSpecification" });

export type NodegroupUpdateStrategies = "DEFAULT" | "MINIMAL" | string;

export const NodegroupUpdateStrategies = Schema.Union([
  Schema.Literal("DEFAULT"),
  Schema.Literal("MINIMAL"),
  Schema.String,
]).annotate({ identifier: "NodegroupUpdateStrategies" });

export type NodegroupUpdateConfig = {
  readonly maxUnavailable?: number;
  readonly maxUnavailablePercentage?: number;
  readonly updateStrategy?: NodegroupUpdateStrategies;
};

export const NodegroupUpdateConfig = Schema.Struct({
  maxUnavailable: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
  ),
  maxUnavailablePercentage: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  ),
  updateStrategy: Schema.optionalKey(
    optionalRestJsonMember(NodegroupUpdateStrategies),
  ),
}).annotate({ identifier: "NodegroupUpdateConfig" });

export type RepairAction = "Replace" | "Reboot" | "NoAction" | string;

export const RepairAction = Schema.Union([
  Schema.Literal("Replace"),
  Schema.Literal("Reboot"),
  Schema.Literal("NoAction"),
  Schema.String,
]).annotate({ identifier: "RepairAction" });

export type NodeRepairConfigOverrides = {
  readonly nodeMonitoringCondition?: string;
  readonly nodeUnhealthyReason?: string;
  readonly minRepairWaitTimeMins?: number;
  readonly repairAction?: RepairAction;
};

export const NodeRepairConfigOverrides = Schema.Struct({
  nodeMonitoringCondition: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  nodeUnhealthyReason: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  minRepairWaitTimeMins: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
  ),
  repairAction: Schema.optionalKey(optionalRestJsonMember(RepairAction)),
}).annotate({ identifier: "NodeRepairConfigOverrides" });

export type NodeRepairConfig = {
  readonly enabled?: boolean;
  readonly maxUnhealthyNodeThresholdCount?: number;
  readonly maxUnhealthyNodeThresholdPercentage?: number;
  readonly maxParallelNodesRepairedCount?: number;
  readonly maxParallelNodesRepairedPercentage?: number;
  readonly nodeRepairConfigOverrides?: globalThis.ReadonlyArray<NodeRepairConfigOverrides>;
};

export const NodeRepairConfig = Schema.Struct({
  enabled: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
  maxUnhealthyNodeThresholdCount: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
  ),
  maxUnhealthyNodeThresholdPercentage: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  ),
  maxParallelNodesRepairedCount: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
  ),
  maxParallelNodesRepairedPercentage: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  ),
  nodeRepairConfigOverrides: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(NodeRepairConfigOverrides)),
  ),
}).annotate({ identifier: "NodeRepairConfig" });

export type CapacityTypes = "ON_DEMAND" | "SPOT" | "CAPACITY_BLOCK" | string;

export const CapacityTypes = Schema.Union([
  Schema.Literal("ON_DEMAND"),
  Schema.Literal("SPOT"),
  Schema.Literal("CAPACITY_BLOCK"),
  Schema.String,
]).annotate({ identifier: "CapacityTypes" });

export type WarmPoolState = "STOPPED" | "RUNNING" | "HIBERNATED" | string;

export const WarmPoolState = Schema.Union([
  Schema.Literal("STOPPED"),
  Schema.Literal("RUNNING"),
  Schema.Literal("HIBERNATED"),
  Schema.String,
]).annotate({ identifier: "WarmPoolState" });

export type WarmPoolConfig = {
  readonly enabled?: boolean;
  readonly minSize?: number;
  readonly maxGroupPreparedCapacity?: number;
  readonly poolState?: WarmPoolState;
  readonly reuseOnScaleIn?: boolean;
};

export const WarmPoolConfig = Schema.Struct({
  enabled: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
  minSize: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  ),
  maxGroupPreparedCapacity: Schema.optionalKey(
    optionalRestJsonMember(Schema.Finite),
  ),
  poolState: Schema.optionalKey(optionalRestJsonMember(WarmPoolState)),
  reuseOnScaleIn: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
}).annotate({ identifier: "WarmPoolConfig" });

export type NodegroupStatus =
  | "CREATING"
  | "ACTIVE"
  | "UPDATING"
  | "DELETING"
  | "CREATE_FAILED"
  | "DELETE_FAILED"
  | "DEGRADED"
  | string;

export const NodegroupStatus = Schema.Union([
  Schema.Literal("CREATING"),
  Schema.Literal("ACTIVE"),
  Schema.Literal("UPDATING"),
  Schema.Literal("DELETING"),
  Schema.Literal("CREATE_FAILED"),
  Schema.Literal("DELETE_FAILED"),
  Schema.Literal("DEGRADED"),
  Schema.String,
]).annotate({ identifier: "NodegroupStatus" });

export type AutoScalingGroup = { readonly name?: string };

export const AutoScalingGroup = Schema.Struct({
  name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
}).annotate({ identifier: "AutoScalingGroup" });

export type NodegroupResources = {
  readonly autoScalingGroups?: globalThis.ReadonlyArray<AutoScalingGroup>;
  readonly remoteAccessSecurityGroup?: string;
};

export const NodegroupResources = Schema.Struct({
  autoScalingGroups: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(AutoScalingGroup)),
  ),
  remoteAccessSecurityGroup: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
}).annotate({ identifier: "NodegroupResources" });

export type NodegroupIssueCode =
  | "AutoScalingGroupNotFound"
  | "AutoScalingGroupInvalidConfiguration"
  | "Ec2SecurityGroupNotFound"
  | "Ec2SecurityGroupDeletionFailure"
  | "Ec2LaunchTemplateNotFound"
  | "Ec2LaunchTemplateVersionMismatch"
  | "Ec2SubnetNotFound"
  | "Ec2SubnetInvalidConfiguration"
  | "IamInstanceProfileNotFound"
  | "Ec2SubnetMissingIpv6Assignment"
  | "IamLimitExceeded"
  | "IamNodeRoleNotFound"
  | "NodeCreationFailure"
  | "AsgInstanceLaunchFailures"
  | "InstanceLimitExceeded"
  | "InsufficientFreeAddresses"
  | "AccessDenied"
  | "InternalFailure"
  | "ClusterUnreachable"
  | "AmiIdNotFound"
  | "AutoScalingGroupOptInRequired"
  | "AutoScalingGroupRateLimitExceeded"
  | "Ec2LaunchTemplateDeletionFailure"
  | "Ec2LaunchTemplateInvalidConfiguration"
  | "Ec2LaunchTemplateMaxLimitExceeded"
  | "Ec2SubnetListTooLong"
  | "IamThrottling"
  | "NodeTerminationFailure"
  | "PodEvictionFailure"
  | "SourceEc2LaunchTemplateNotFound"
  | "LimitExceeded"
  | "Unknown"
  | "AutoScalingGroupInstanceRefreshActive"
  | "KubernetesLabelInvalid"
  | "Ec2LaunchTemplateVersionMaxLimitExceeded"
  | "Ec2InstanceTypeDoesNotExist"
  | string;

export const NodegroupIssueCode = Schema.Union([
  Schema.Literal("AutoScalingGroupNotFound"),
  Schema.Literal("AutoScalingGroupInvalidConfiguration"),
  Schema.Literal("Ec2SecurityGroupNotFound"),
  Schema.Literal("Ec2SecurityGroupDeletionFailure"),
  Schema.Literal("Ec2LaunchTemplateNotFound"),
  Schema.Literal("Ec2LaunchTemplateVersionMismatch"),
  Schema.Literal("Ec2SubnetNotFound"),
  Schema.Literal("Ec2SubnetInvalidConfiguration"),
  Schema.Literal("IamInstanceProfileNotFound"),
  Schema.Literal("Ec2SubnetMissingIpv6Assignment"),
  Schema.Literal("IamLimitExceeded"),
  Schema.Literal("IamNodeRoleNotFound"),
  Schema.Literal("NodeCreationFailure"),
  Schema.Literal("AsgInstanceLaunchFailures"),
  Schema.Literal("InstanceLimitExceeded"),
  Schema.Literal("InsufficientFreeAddresses"),
  Schema.Literal("AccessDenied"),
  Schema.Literal("InternalFailure"),
  Schema.Literal("ClusterUnreachable"),
  Schema.Literal("AmiIdNotFound"),
  Schema.Literal("AutoScalingGroupOptInRequired"),
  Schema.Literal("AutoScalingGroupRateLimitExceeded"),
  Schema.Literal("Ec2LaunchTemplateDeletionFailure"),
  Schema.Literal("Ec2LaunchTemplateInvalidConfiguration"),
  Schema.Literal("Ec2LaunchTemplateMaxLimitExceeded"),
  Schema.Literal("Ec2SubnetListTooLong"),
  Schema.Literal("IamThrottling"),
  Schema.Literal("NodeTerminationFailure"),
  Schema.Literal("PodEvictionFailure"),
  Schema.Literal("SourceEc2LaunchTemplateNotFound"),
  Schema.Literal("LimitExceeded"),
  Schema.Literal("Unknown"),
  Schema.Literal("AutoScalingGroupInstanceRefreshActive"),
  Schema.Literal("KubernetesLabelInvalid"),
  Schema.Literal("Ec2LaunchTemplateVersionMaxLimitExceeded"),
  Schema.Literal("Ec2InstanceTypeDoesNotExist"),
  Schema.String,
]).annotate({ identifier: "NodegroupIssueCode" });

export type Issue = {
  readonly code?: NodegroupIssueCode;
  readonly message?: string;
  readonly resourceIds?: globalThis.ReadonlyArray<string>;
};

export const Issue = Schema.Struct({
  code: Schema.optionalKey(optionalRestJsonMember(NodegroupIssueCode)),
  message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  resourceIds: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
}).annotate({ identifier: "Issue" });

export type NodegroupHealth = {
  readonly issues?: globalThis.ReadonlyArray<Issue>;
};

export const NodegroupHealth = Schema.Struct({
  issues: Schema.optionalKey(optionalRestJsonMember(Schema.Array(Issue))),
}).annotate({ identifier: "NodegroupHealth" });

export type Nodegroup = {
  readonly nodegroupName?: string;
  readonly nodegroupArn?: string;
  readonly clusterName?: string;
  readonly version?: string;
  readonly releaseVersion?: string;
  readonly createdAt?: number;
  readonly modifiedAt?: number;
  readonly status?: NodegroupStatus;
  readonly capacityType?: CapacityTypes;
  readonly scalingConfig?: NodegroupScalingConfig;
  readonly instanceTypes?: globalThis.ReadonlyArray<string>;
  readonly subnets?: globalThis.ReadonlyArray<string>;
  readonly remoteAccess?: RemoteAccessConfig;
  readonly amiType?: AMITypes;
  readonly nodeRole?: string;
  readonly labels?: LabelsMap;
  readonly taints?: globalThis.ReadonlyArray<Taint>;
  readonly resources?: NodegroupResources;
  readonly diskSize?: number;
  readonly health?: NodegroupHealth;
  readonly updateConfig?: NodegroupUpdateConfig;
  readonly nodeRepairConfig?: NodeRepairConfig;
  readonly launchTemplate?: LaunchTemplateSpecification;
  readonly tags?: TagMap;
  readonly warmPoolConfig?: WarmPoolConfig;
};

export const Nodegroup = Schema.Struct({
  nodegroupName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  nodegroupArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  clusterName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  version: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  releaseVersion: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  createdAt: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  modifiedAt: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  status: Schema.optionalKey(optionalRestJsonMember(NodegroupStatus)),
  capacityType: Schema.optionalKey(optionalRestJsonMember(CapacityTypes)),
  scalingConfig: Schema.optionalKey(
    optionalRestJsonMember(NodegroupScalingConfig),
  ),
  instanceTypes: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  subnets: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  remoteAccess: Schema.optionalKey(optionalRestJsonMember(RemoteAccessConfig)),
  amiType: Schema.optionalKey(optionalRestJsonMember(AMITypes)),
  nodeRole: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  labels: Schema.optionalKey(optionalRestJsonMember(LabelsMap)),
  taints: Schema.optionalKey(optionalRestJsonMember(Schema.Array(Taint))),
  resources: Schema.optionalKey(optionalRestJsonMember(NodegroupResources)),
  diskSize: Schema.optionalKey(optionalRestJsonMember(Schema.Finite)),
  health: Schema.optionalKey(optionalRestJsonMember(NodegroupHealth)),
  updateConfig: Schema.optionalKey(
    optionalRestJsonMember(NodegroupUpdateConfig),
  ),
  nodeRepairConfig: Schema.optionalKey(
    optionalRestJsonMember(NodeRepairConfig),
  ),
  launchTemplate: Schema.optionalKey(
    optionalRestJsonMember(LaunchTemplateSpecification),
  ),
  tags: Schema.optionalKey(optionalRestJsonMember(TagMap)),
  warmPoolConfig: Schema.optionalKey(optionalRestJsonMember(WarmPoolConfig)),
}).annotate({ identifier: "Nodegroup" });

export type PodIdentityAssociation = {
  readonly clusterName?: string;
  readonly namespace?: string;
  readonly serviceAccount?: string;
  readonly roleArn?: string;
  readonly associationArn?: string;
  readonly associationId?: string;
  readonly tags?: TagMap;
  readonly createdAt?: number;
  readonly modifiedAt?: number;
  readonly ownerArn?: string;
  readonly disableSessionTags?: boolean;
  readonly targetRoleArn?: string;
  readonly externalId?: string;
  readonly policy?: string;
};

export const PodIdentityAssociation = Schema.Struct({
  clusterName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  namespace: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  serviceAccount: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  roleArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  associationArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  associationId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  tags: Schema.optionalKey(optionalRestJsonMember(TagMap)),
  createdAt: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  modifiedAt: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  ownerArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  disableSessionTags: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean),
  ),
  targetRoleArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  externalId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  policy: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
}).annotate({ identifier: "PodIdentityAssociation" });

export type AddonPodIdentityConfiguration = {
  readonly serviceAccount?: string;
  readonly recommendedManagedPolicies?: globalThis.ReadonlyArray<string>;
};

export const AddonPodIdentityConfiguration = Schema.Struct({
  serviceAccount: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  recommendedManagedPolicies: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
}).annotate({ identifier: "AddonPodIdentityConfiguration" });

export type Compatibility = {
  readonly clusterVersion?: string;
  readonly platformVersions?: globalThis.ReadonlyArray<string>;
  readonly defaultVersion?: boolean;
};

export const Compatibility = Schema.Struct({
  clusterVersion: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  platformVersions: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  defaultVersion: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
}).annotate({ identifier: "Compatibility" });

export type AddonVersionInfo = {
  readonly addonVersion?: string;
  readonly architecture?: globalThis.ReadonlyArray<string>;
  readonly computeTypes?: globalThis.ReadonlyArray<string>;
  readonly compatibilities?: globalThis.ReadonlyArray<Compatibility>;
  readonly requiresConfiguration?: boolean;
  readonly requiresIamPermissions?: boolean;
};

export const AddonVersionInfo = Schema.Struct({
  addonVersion: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  architecture: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  computeTypes: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  compatibilities: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Compatibility)),
  ),
  requiresConfiguration: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
  requiresIamPermissions: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
}).annotate({ identifier: "AddonVersionInfo" });

export type AddonInfo = {
  readonly addonName?: string;
  readonly type?: string;
  readonly addonVersions?: globalThis.ReadonlyArray<AddonVersionInfo>;
  readonly publisher?: string;
  readonly owner?: string;
  readonly marketplaceInformation?: MarketplaceInformation;
  readonly defaultNamespace?: string;
};

export const AddonInfo = Schema.Struct({
  addonName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  addonVersions: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(AddonVersionInfo)),
  ),
  publisher: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  owner: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  marketplaceInformation: Schema.optionalKey(
    optionalRestJsonMember(MarketplaceInformation),
  ),
  defaultNamespace: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
}).annotate({ identifier: "AddonInfo" });

export type CertificateAuthorityValidity = {
  readonly notBefore?: number;
  readonly notAfter?: number;
};

export const CertificateAuthorityValidity = Schema.Struct({
  notBefore: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  notAfter: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
}).annotate({ identifier: "CertificateAuthorityValidity" });

export type CertificateAuthorityScheduledEvents = {
  readonly firstAutoActivation?: number;
  readonly finalAutoActivation?: number;
};

export const CertificateAuthorityScheduledEvents = Schema.Struct({
  firstAutoActivation: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  finalAutoActivation: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
}).annotate({ identifier: "CertificateAuthorityScheduledEvents" });

export type CertificateAuthority = {
  readonly id?: string;
  readonly createdAt?: number;
  readonly createdBy?: CertificateAuthorityCreatedBy;
  readonly activatedAt?: number;
  readonly activatedBy?: CertificateAuthorityActivatedBy;
  readonly signingStatus?: CertificateAuthoritySigningStatus;
  readonly distributionStatus?: CertificateAuthorityDistributionStatus;
  readonly validity?: CertificateAuthorityValidity;
  readonly scheduledEvents?: CertificateAuthorityScheduledEvents;
  readonly rollbackAvailable?: boolean;
  readonly data?: string;
};

export const CertificateAuthority = Schema.Struct({
  id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  createdAt: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  createdBy: Schema.optionalKey(
    optionalRestJsonMember(CertificateAuthorityCreatedBy),
  ),
  activatedAt: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  activatedBy: Schema.optionalKey(
    optionalRestJsonMember(CertificateAuthorityActivatedBy),
  ),
  signingStatus: Schema.optionalKey(
    optionalRestJsonMember(CertificateAuthoritySigningStatus),
  ),
  distributionStatus: Schema.optionalKey(
    optionalRestJsonMember(CertificateAuthorityDistributionStatus),
  ),
  validity: Schema.optionalKey(
    optionalRestJsonMember(CertificateAuthorityValidity),
  ),
  scheduledEvents: Schema.optionalKey(
    optionalRestJsonMember(CertificateAuthorityScheduledEvents),
  ),
  rollbackAvailable: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
  data: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
}).annotate({ identifier: "CertificateAuthority" });

export type ClusterVersionStatus =
  | "unsupported"
  | "standard-support"
  | "extended-support"
  | string;

export const ClusterVersionStatus = Schema.Union([
  Schema.Literal("unsupported"),
  Schema.Literal("standard-support"),
  Schema.Literal("extended-support"),
  Schema.String,
]).annotate({ identifier: "ClusterVersionStatus" });

export type VersionStatus =
  | "UNSUPPORTED"
  | "STANDARD_SUPPORT"
  | "EXTENDED_SUPPORT"
  | string;

export const VersionStatus = Schema.Union([
  Schema.Literal("UNSUPPORTED"),
  Schema.Literal("STANDARD_SUPPORT"),
  Schema.Literal("EXTENDED_SUPPORT"),
  Schema.String,
]).annotate({ identifier: "VersionStatus" });

export type DurationConstraints = {
  readonly min?: string;
  readonly max?: string;
};

export const DurationConstraints = Schema.Struct({
  min: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  max: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
}).annotate({ identifier: "DurationConstraints" });

export type DurationParameterConfig = {
  readonly defaultValue?: string;
  readonly constraints?: DurationConstraints;
};

export const DurationParameterConfig = Schema.Struct({
  defaultValue: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  constraints: Schema.optionalKey(optionalRestJsonMember(DurationConstraints)),
}).annotate({ identifier: "DurationParameterConfig" });

export type IntegerRangeConstraint = {
  readonly min?: number;
  readonly max?: number;
};

export const IntegerRangeConstraint = Schema.Struct({
  min: Schema.optionalKey(optionalRestJsonMember(Schema.Finite)),
  max: Schema.optionalKey(optionalRestJsonMember(Schema.Finite)),
}).annotate({ identifier: "IntegerRangeConstraint" });

export type PortRangeConstraints = {
  readonly minPort?: IntegerRangeConstraint;
  readonly maxPort?: IntegerRangeConstraint;
};

export const PortRangeConstraints = Schema.Struct({
  minPort: Schema.optionalKey(optionalRestJsonMember(IntegerRangeConstraint)),
  maxPort: Schema.optionalKey(optionalRestJsonMember(IntegerRangeConstraint)),
}).annotate({ identifier: "PortRangeConstraints" });

export type PortRangeParameterConfig = {
  readonly defaultValue?: ServiceNodePortRange;
  readonly constraints?: PortRangeConstraints;
};

export const PortRangeParameterConfig = Schema.Struct({
  defaultValue: Schema.optionalKey(
    optionalRestJsonMember(ServiceNodePortRange),
  ),
  constraints: Schema.optionalKey(optionalRestJsonMember(PortRangeConstraints)),
}).annotate({ identifier: "PortRangeParameterConfig" });

export type KubeApiServerVersionConfig = {
  readonly eventTtl?: DurationParameterConfig;
  readonly serviceNodePortRange?: PortRangeParameterConfig;
};

export const KubeApiServerVersionConfig = Schema.Struct({
  eventTtl: Schema.optionalKey(optionalRestJsonMember(DurationParameterConfig)),
  serviceNodePortRange: Schema.optionalKey(
    optionalRestJsonMember(PortRangeParameterConfig),
  ),
}).annotate({ identifier: "KubeApiServerVersionConfig" });

export type AllowedValuesConstraint = {
  readonly allowedValues?: globalThis.ReadonlyArray<string>;
};

export const AllowedValuesConstraint = Schema.Struct({
  allowedValues: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Array(Schema.String)
        .check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
        )
        .check(
          Schema.isMaxLength(20).annotate({
            expected: "a value with a length of at most 20",
          }),
        ),
    ),
  ),
}).annotate({ identifier: "AllowedValuesConstraint" });

export type ResourceConstraints = {
  readonly name?: AllowedValuesConstraint;
  readonly weight?: IntegerRangeConstraint;
};

export const ResourceConstraints = Schema.Struct({
  name: Schema.optionalKey(optionalRestJsonMember(AllowedValuesConstraint)),
  weight: Schema.optionalKey(optionalRestJsonMember(IntegerRangeConstraint)),
}).annotate({ identifier: "ResourceConstraints" });

export type ScoringStrategyConstraints = {
  readonly scoringStrategy?: AllowedValuesConstraint;
  readonly resources?: ResourceConstraints;
};

export const ScoringStrategyConstraints = Schema.Struct({
  scoringStrategy: Schema.optionalKey(
    optionalRestJsonMember(AllowedValuesConstraint),
  ),
  resources: Schema.optionalKey(optionalRestJsonMember(ResourceConstraints)),
}).annotate({ identifier: "ScoringStrategyConstraints" });

export type ScoringStrategyConfig = {
  readonly defaultValue?: ScoringStrategy;
  readonly constraints?: ScoringStrategyConstraints;
};

export const ScoringStrategyConfig = Schema.Struct({
  defaultValue: Schema.optionalKey(optionalRestJsonMember(ScoringStrategy)),
  constraints: Schema.optionalKey(
    optionalRestJsonMember(ScoringStrategyConstraints),
  ),
}).annotate({ identifier: "ScoringStrategyConfig" });

export type NodeResourcesFitVersionConfig = {
  readonly scoringStrategy?: ScoringStrategyConfig;
};

export const NodeResourcesFitVersionConfig = Schema.Struct({
  scoringStrategy: Schema.optionalKey(
    optionalRestJsonMember(ScoringStrategyConfig),
  ),
}).annotate({ identifier: "NodeResourcesFitVersionConfig" });

export type KubeSchedulerVersionConfig = {
  readonly nodeResourcesFit?: NodeResourcesFitVersionConfig;
};

export const KubeSchedulerVersionConfig = Schema.Struct({
  nodeResourcesFit: Schema.optionalKey(
    optionalRestJsonMember(NodeResourcesFitVersionConfig),
  ),
}).annotate({ identifier: "KubeSchedulerVersionConfig" });

export type IntegerConstraints = {
  readonly min?: number;
  readonly max?: number;
};

export const IntegerConstraints = Schema.Struct({
  min: Schema.optionalKey(optionalRestJsonMember(Schema.Finite)),
  max: Schema.optionalKey(optionalRestJsonMember(Schema.Finite)),
}).annotate({ identifier: "IntegerConstraints" });

export type IntegerParameterConfig = {
  readonly defaultValue?: number;
  readonly constraints?: IntegerConstraints;
};

export const IntegerParameterConfig = Schema.Struct({
  defaultValue: Schema.optionalKey(optionalRestJsonMember(Schema.Finite)),
  constraints: Schema.optionalKey(optionalRestJsonMember(IntegerConstraints)),
}).annotate({ identifier: "IntegerParameterConfig" });

export type PodGcControllerVersionConfig = {
  readonly terminatedPodGcThreshold?: IntegerParameterConfig;
};

export const PodGcControllerVersionConfig = Schema.Struct({
  terminatedPodGcThreshold: Schema.optionalKey(
    optionalRestJsonMember(IntegerParameterConfig),
  ),
}).annotate({ identifier: "PodGcControllerVersionConfig" });

export type HorizontalPodAutoscalerControllerVersionConfig = {
  readonly horizontalPodAutoscalerSyncPeriod?: DurationParameterConfig;
};

export const HorizontalPodAutoscalerControllerVersionConfig = Schema.Struct({
  horizontalPodAutoscalerSyncPeriod: Schema.optionalKey(
    optionalRestJsonMember(DurationParameterConfig),
  ),
}).annotate({ identifier: "HorizontalPodAutoscalerControllerVersionConfig" });

export type KubeControllerManagerVersionConfig = {
  readonly podGcControllerConfig?: PodGcControllerVersionConfig;
  readonly horizontalPodAutoscalerControllerConfig?: HorizontalPodAutoscalerControllerVersionConfig;
};

export const KubeControllerManagerVersionConfig = Schema.Struct({
  podGcControllerConfig: Schema.optionalKey(
    optionalRestJsonMember(PodGcControllerVersionConfig),
  ),
  horizontalPodAutoscalerControllerConfig: Schema.optionalKey(
    optionalRestJsonMember(HorizontalPodAutoscalerControllerVersionConfig),
  ),
}).annotate({ identifier: "KubeControllerManagerVersionConfig" });

export type ControlPlaneConfigInfo = {
  readonly kubeApiServerConfig?: KubeApiServerVersionConfig;
  readonly kubeSchedulerConfig?: KubeSchedulerVersionConfig;
  readonly kubeControllerManagerConfig?: KubeControllerManagerVersionConfig;
};

export const ControlPlaneConfigInfo = Schema.Struct({
  kubeApiServerConfig: Schema.optionalKey(
    optionalRestJsonMember(KubeApiServerVersionConfig),
  ),
  kubeSchedulerConfig: Schema.optionalKey(
    optionalRestJsonMember(KubeSchedulerVersionConfig),
  ),
  kubeControllerManagerConfig: Schema.optionalKey(
    optionalRestJsonMember(KubeControllerManagerVersionConfig),
  ),
}).annotate({ identifier: "ControlPlaneConfigInfo" });

export type ControlPlaneScalingTierInfo = {
  readonly tierName?: string;
  readonly apiRequestConcurrency?: number;
  readonly podSchedulingRatePerSecond?: number;
  readonly clusterDatabaseSizeGb?: number;
  readonly controlPlaneComponentConfigOverrides?: ControlPlaneConfigInfo;
};

export const ControlPlaneScalingTierInfo = Schema.Struct({
  tierName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  apiRequestConcurrency: Schema.optionalKey(
    optionalRestJsonMember(Schema.Finite),
  ),
  podSchedulingRatePerSecond: Schema.optionalKey(
    optionalRestJsonMember(Schema.Finite),
  ),
  clusterDatabaseSizeGb: Schema.optionalKey(
    optionalRestJsonMember(Schema.Finite),
  ),
  controlPlaneComponentConfigOverrides: Schema.optionalKey(
    optionalRestJsonMember(ControlPlaneConfigInfo),
  ),
}).annotate({ identifier: "ControlPlaneScalingTierInfo" });

export type ClusterVersionInformation = {
  readonly clusterVersion?: string;
  readonly clusterType?: string;
  readonly defaultPlatformVersion?: string;
  readonly defaultVersion?: boolean;
  readonly releaseDate?: number;
  readonly endOfStandardSupportDate?: number;
  readonly endOfExtendedSupportDate?: number;
  readonly status?: ClusterVersionStatus;
  readonly versionStatus?: VersionStatus;
  readonly kubernetesPatchVersion?: string;
  readonly controlPlaneScalingTiers?: globalThis.ReadonlyArray<ControlPlaneScalingTierInfo>;
  readonly controlPlaneComponentConfig?: ControlPlaneConfigInfo;
};

export const ClusterVersionInformation = Schema.Struct({
  clusterVersion: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  clusterType: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  defaultPlatformVersion: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  defaultVersion: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
  releaseDate: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  endOfStandardSupportDate: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  endOfExtendedSupportDate: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  status: Schema.optionalKey(optionalRestJsonMember(ClusterVersionStatus)),
  versionStatus: Schema.optionalKey(optionalRestJsonMember(VersionStatus)),
  kubernetesPatchVersion: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  controlPlaneScalingTiers: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Array(ControlPlaneScalingTierInfo)
        .check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
        )
        .check(
          Schema.isMaxLength(10).annotate({
            expected: "a value with a length of at most 10",
          }),
        ),
    ),
  ),
  controlPlaneComponentConfig: Schema.optionalKey(
    optionalRestJsonMember(ControlPlaneConfigInfo),
  ),
}).annotate({ identifier: "ClusterVersionInformation" });

export type IdentityProviderConfig = {
  readonly type: string;
  readonly name: string;
};

export const IdentityProviderConfig = Schema.Struct({
  type: Schema.String,
  name: Schema.String,
}).annotate({ identifier: "IdentityProviderConfig" });

export type ConfigStatus = "CREATING" | "DELETING" | "ACTIVE" | string;

export const ConfigStatus = Schema.Union([
  Schema.Literal("CREATING"),
  Schema.Literal("DELETING"),
  Schema.Literal("ACTIVE"),
  Schema.String,
]).annotate({ identifier: "configStatus" });

export type OidcIdentityProviderConfig = {
  readonly identityProviderConfigName?: string;
  readonly identityProviderConfigArn?: string;
  readonly clusterName?: string;
  readonly issuerUrl?: string;
  readonly clientId?: string;
  readonly usernameClaim?: string;
  readonly usernamePrefix?: string;
  readonly groupsClaim?: string;
  readonly groupsPrefix?: string;
  readonly requiredClaims?: RequiredClaimsMap;
  readonly tags?: TagMap;
  readonly status?: ConfigStatus;
};

export const OidcIdentityProviderConfig = Schema.Struct({
  identityProviderConfigName: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  identityProviderConfigArn: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  clusterName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  issuerUrl: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  clientId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  usernameClaim: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  usernamePrefix: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  groupsClaim: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  groupsPrefix: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  requiredClaims: Schema.optionalKey(optionalRestJsonMember(RequiredClaimsMap)),
  tags: Schema.optionalKey(optionalRestJsonMember(TagMap)),
  status: Schema.optionalKey(optionalRestJsonMember(ConfigStatus)),
}).annotate({ identifier: "OidcIdentityProviderConfig" });

export type IdentityProviderConfigResponse = {
  readonly oidc?: OidcIdentityProviderConfig;
};

export const IdentityProviderConfigResponse = Schema.Struct({
  oidc: Schema.optionalKey(optionalRestJsonMember(OidcIdentityProviderConfig)),
}).annotate({ identifier: "IdentityProviderConfigResponse" });

export type Category =
  | "UPGRADE_READINESS"
  | "MISCONFIGURATION"
  | "ROLLBACK_READINESS"
  | string;

export const Category = Schema.Union([
  Schema.Literal("UPGRADE_READINESS"),
  Schema.Literal("MISCONFIGURATION"),
  Schema.Literal("ROLLBACK_READINESS"),
  Schema.String,
]).annotate({ identifier: "Category" });

export type InsightStatusValue =
  | "PASSING"
  | "WARNING"
  | "ERROR"
  | "UNKNOWN"
  | string;

export const InsightStatusValue = Schema.Union([
  Schema.Literal("PASSING"),
  Schema.Literal("WARNING"),
  Schema.Literal("ERROR"),
  Schema.Literal("UNKNOWN"),
  Schema.String,
]).annotate({ identifier: "InsightStatusValue" });

export type InsightStatus = {
  readonly status?: InsightStatusValue;
  readonly reason?: string;
};

export const InsightStatus = Schema.Struct({
  status: Schema.optionalKey(optionalRestJsonMember(InsightStatusValue)),
  reason: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
}).annotate({ identifier: "InsightStatus" });

export type AdditionalInfoMap = { readonly [x: string]: string };

export const AdditionalInfoMap = Schema.Record(
  Schema.String,
  Schema.String,
).check(
  Schema.isPropertyNames(Schema.String).annotate({
    expected: "an object with property names matching the schema",
    identifier: "AdditionalInfoMap",
  }),
);

export type InsightResourceDetail = {
  readonly insightStatus?: InsightStatus;
  readonly kubernetesResourceUri?: string;
  readonly arn?: string;
};

export const InsightResourceDetail = Schema.Struct({
  insightStatus: Schema.optionalKey(optionalRestJsonMember(InsightStatus)),
  kubernetesResourceUri: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  arn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
}).annotate({ identifier: "InsightResourceDetail" });

export type ClientStat = {
  readonly userAgent?: string;
  readonly numberOfRequestsLast30Days?: number;
  readonly lastRequestTime?: number;
};

export const ClientStat = Schema.Struct({
  userAgent: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  numberOfRequestsLast30Days: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ default: 0 }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  lastRequestTime: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
}).annotate({ identifier: "ClientStat" });

export type DeprecationDetail = {
  readonly usage?: string;
  readonly replacedWith?: string;
  readonly stopServingVersion?: string;
  readonly startServingReplacementVersion?: string;
  readonly clientStats?: globalThis.ReadonlyArray<ClientStat>;
};

export const DeprecationDetail = Schema.Struct({
  usage: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  replacedWith: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  stopServingVersion: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  startServingReplacementVersion: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  clientStats: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(ClientStat)),
  ),
}).annotate({ identifier: "DeprecationDetail" });

export type AddonCompatibilityDetail = {
  readonly name?: string;
  readonly compatibleVersions?: globalThis.ReadonlyArray<string>;
};

export const AddonCompatibilityDetail = Schema.Struct({
  name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  compatibleVersions: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
}).annotate({ identifier: "AddonCompatibilityDetail" });

export type InsightCategorySpecificSummary = {
  readonly deprecationDetails?: globalThis.ReadonlyArray<DeprecationDetail>;
  readonly addonCompatibilityDetails?: globalThis.ReadonlyArray<AddonCompatibilityDetail>;
};

export const InsightCategorySpecificSummary = Schema.Struct({
  deprecationDetails: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(DeprecationDetail)),
  ),
  addonCompatibilityDetails: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(AddonCompatibilityDetail)),
  ),
}).annotate({ identifier: "InsightCategorySpecificSummary" });

export type Insight = {
  readonly id?: string;
  readonly name?: string;
  readonly category?: Category;
  readonly kubernetesVersion?: string;
  readonly lastRefreshTime?: number;
  readonly lastTransitionTime?: number;
  readonly description?: string;
  readonly insightStatus?: InsightStatus;
  readonly recommendation?: string;
  readonly additionalInfo?: AdditionalInfoMap;
  readonly resources?: globalThis.ReadonlyArray<InsightResourceDetail>;
  readonly categorySpecificSummary?: InsightCategorySpecificSummary;
};

export const Insight = Schema.Struct({
  id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  category: Schema.optionalKey(optionalRestJsonMember(Category)),
  kubernetesVersion: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  lastRefreshTime: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  lastTransitionTime: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  insightStatus: Schema.optionalKey(optionalRestJsonMember(InsightStatus)),
  recommendation: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  additionalInfo: Schema.optionalKey(optionalRestJsonMember(AdditionalInfoMap)),
  resources: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(InsightResourceDetail)),
  ),
  categorySpecificSummary: Schema.optionalKey(
    optionalRestJsonMember(InsightCategorySpecificSummary),
  ),
}).annotate({ identifier: "Insight" });

export type InsightsRefreshStatus =
  | "IN_PROGRESS"
  | "FAILED"
  | "COMPLETED"
  | string;

export const InsightsRefreshStatus = Schema.Union([
  Schema.Literal("IN_PROGRESS"),
  Schema.Literal("FAILED"),
  Schema.Literal("COMPLETED"),
  Schema.String,
]).annotate({ identifier: "InsightsRefreshStatus" });

export type AccessPolicy = { readonly name?: string; readonly arn?: string };

export const AccessPolicy = Schema.Struct({
  name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  arn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
}).annotate({ identifier: "AccessPolicy" });

export type CapabilitySummary = {
  readonly capabilityName?: string;
  readonly arn?: string;
  readonly type?: CapabilityType;
  readonly status?: CapabilityStatus;
  readonly version?: string;
  readonly createdAt?: number;
  readonly modifiedAt?: number;
};

export const CapabilitySummary = Schema.Struct({
  capabilityName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  arn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  type: Schema.optionalKey(optionalRestJsonMember(CapabilityType)),
  status: Schema.optionalKey(optionalRestJsonMember(CapabilityStatus)),
  version: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  createdAt: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  modifiedAt: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
}).annotate({ identifier: "CapabilitySummary" });

export type EksAnywhereSubscriptionStatus =
  | "CREATING"
  | "ACTIVE"
  | "UPDATING"
  | "EXPIRING"
  | "EXPIRED"
  | "DELETING"
  | string;

export const EksAnywhereSubscriptionStatus = Schema.Union([
  Schema.Literal("CREATING"),
  Schema.Literal("ACTIVE"),
  Schema.Literal("UPDATING"),
  Schema.Literal("EXPIRING"),
  Schema.Literal("EXPIRED"),
  Schema.Literal("DELETING"),
  Schema.String,
]).annotate({ identifier: "EksAnywhereSubscriptionStatus" });

export type InsightsFilter = {
  readonly categories?: globalThis.ReadonlyArray<Category>;
  readonly kubernetesVersions?: globalThis.ReadonlyArray<string>;
  readonly statuses?: globalThis.ReadonlyArray<InsightStatusValue>;
};

export const InsightsFilter = Schema.Struct({
  categories: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Category)),
  ),
  kubernetesVersions: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  statuses: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(InsightStatusValue)),
  ),
}).annotate({ identifier: "InsightsFilter" });

export type InsightSummary = {
  readonly id?: string;
  readonly name?: string;
  readonly category?: Category;
  readonly kubernetesVersion?: string;
  readonly lastRefreshTime?: number;
  readonly lastTransitionTime?: number;
  readonly description?: string;
  readonly insightStatus?: InsightStatus;
};

export const InsightSummary = Schema.Struct({
  id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  category: Schema.optionalKey(optionalRestJsonMember(Category)),
  kubernetesVersion: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  lastRefreshTime: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  lastTransitionTime: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  insightStatus: Schema.optionalKey(optionalRestJsonMember(InsightStatus)),
}).annotate({ identifier: "InsightSummary" });

export type PodIdentityAssociationSummary = {
  readonly clusterName?: string;
  readonly namespace?: string;
  readonly serviceAccount?: string;
  readonly associationArn?: string;
  readonly associationId?: string;
  readonly ownerArn?: string;
};

export const PodIdentityAssociationSummary = Schema.Struct({
  clusterName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  namespace: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  serviceAccount: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  associationArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  associationId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  ownerArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
}).annotate({ identifier: "PodIdentityAssociationSummary" });

export type ConnectorConfigProvider =
  | "EKS_ANYWHERE"
  | "ANTHOS"
  | "GKE"
  | "AKS"
  | "OPENSHIFT"
  | "TANZU"
  | "RANCHER"
  | "EC2"
  | "OTHER"
  | string;

export const ConnectorConfigProvider = Schema.Union([
  Schema.Literal("EKS_ANYWHERE"),
  Schema.Literal("ANTHOS"),
  Schema.Literal("GKE"),
  Schema.Literal("AKS"),
  Schema.Literal("OPENSHIFT"),
  Schema.Literal("TANZU"),
  Schema.Literal("RANCHER"),
  Schema.Literal("EC2"),
  Schema.Literal("OTHER"),
  Schema.String,
]).annotate({ identifier: "ConnectorConfigProvider" });

export type ConnectorConfigRequest = {
  readonly roleArn: string;
  readonly provider: ConnectorConfigProvider;
};

export const ConnectorConfigRequest = Schema.Struct({
  roleArn: Schema.String,
  provider: ConnectorConfigProvider,
}).annotate({ identifier: "ConnectorConfigRequest" });

export type UpdateRoleMappings = {
  readonly addOrUpdateRoleMappings?: globalThis.ReadonlyArray<ArgoCdRoleMapping>;
  readonly removeRoleMappings?: globalThis.ReadonlyArray<ArgoCdRoleMapping>;
};

export const UpdateRoleMappings = Schema.Struct({
  addOrUpdateRoleMappings: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(ArgoCdRoleMapping)),
  ),
  removeRoleMappings: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(ArgoCdRoleMapping)),
  ),
}).annotate({ identifier: "UpdateRoleMappings" });

export type UpdateArgoCdConfig = {
  readonly rbacRoleMappings?: UpdateRoleMappings;
  readonly networkAccess?: ArgoCdNetworkAccessConfigRequest;
};

export const UpdateArgoCdConfig = Schema.Struct({
  rbacRoleMappings: Schema.optionalKey(
    optionalRestJsonMember(UpdateRoleMappings),
  ),
  networkAccess: Schema.optionalKey(
    optionalRestJsonMember(ArgoCdNetworkAccessConfigRequest),
  ),
}).annotate({ identifier: "UpdateArgoCdConfig" });

export type UpdateAckConfig = {
  readonly enableCrossNamespace?: boolean;
  readonly disabledServices?: globalThis.ReadonlyArray<string>;
};

export const UpdateAckConfig = Schema.Struct({
  enableCrossNamespace: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean),
  ),
  disabledServices: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Array(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
          .check(
            Schema.isMaxCodePoints(63).annotate({
              expected: "a string with at most 63 code points",
            }),
          )
          .check(
            Schema.isPattern(
              new globalThis.RegExp("^[a-z][a-z0-9]*$", "u"),
            ).annotate({
              expected: "a string matching the RegExp ^[a-z][a-z0-9]*$",
            }),
          ),
      )
        .check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
        )
        .check(
          Schema.isMaxLength(200).annotate({
            expected: "a value with a length of at most 200",
          }),
        ),
    ),
  ),
}).annotate({ identifier: "UpdateAckConfig" });

export type UpdateCapabilityConfiguration = {
  readonly argoCd?: UpdateArgoCdConfig;
  readonly ack?: UpdateAckConfig;
};

export const UpdateCapabilityConfiguration = Schema.Struct({
  argoCd: Schema.optionalKey(optionalRestJsonMember(UpdateArgoCdConfig)),
  ack: Schema.optionalKey(optionalRestJsonMember(UpdateAckConfig)),
}).annotate({ identifier: "UpdateCapabilityConfiguration" });

export type UpdateAccessConfigRequest = {
  readonly authenticationMode?: AuthenticationMode;
};

export const UpdateAccessConfigRequest = Schema.Struct({
  authenticationMode: Schema.optionalKey(
    optionalRestJsonMember(AuthenticationMode),
  ),
}).annotate({ identifier: "UpdateAccessConfigRequest" });

export type RollbackConfig = { readonly timeoutMinutes?: number };

export const RollbackConfig = Schema.Struct({
  timeoutMinutes: Schema.optionalKey(optionalRestJsonMember(Schema.Finite)),
}).annotate({ identifier: "RollbackConfig" });

export type UpdateLabelsPayload = {
  readonly addOrUpdateLabels?: LabelsMap;
  readonly removeLabels?: globalThis.ReadonlyArray<string>;
};

export const UpdateLabelsPayload = Schema.Struct({
  addOrUpdateLabels: Schema.optionalKey(optionalRestJsonMember(LabelsMap)),
  removeLabels: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
}).annotate({ identifier: "UpdateLabelsPayload" });

export type UpdateTaintsPayload = {
  readonly addOrUpdateTaints?: globalThis.ReadonlyArray<Taint>;
  readonly removeTaints?: globalThis.ReadonlyArray<Taint>;
};

export const UpdateTaintsPayload = Schema.Struct({
  addOrUpdateTaints: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Taint)),
  ),
  removeTaints: Schema.optionalKey(optionalRestJsonMember(Schema.Array(Taint))),
}).annotate({ identifier: "UpdateTaintsPayload" });

export type ActivateCertificateAuthorityRequest = {
  readonly clusterName: string;
  readonly certificateAuthorityId: string;
  readonly clientRequestToken?: string;
};

export const ActivateCertificateAuthorityRequest = Schema.Struct({
  clusterName: Schema.String,
  certificateAuthorityId: Schema.String,
  clientRequestToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ActivateCertificateAuthorityResponseContent = {
  readonly update?: Update;
  readonly certificateAuthority?: CertificateAuthoritySummary;
};

export const ActivateCertificateAuthorityResponseContent = Schema.Struct({
  update: Schema.optionalKey(optionalRestJsonMember(Update)),
  certificateAuthority: Schema.optionalKey(
    optionalRestJsonMember(CertificateAuthoritySummary),
  ),
});

export type InvalidParameterException = {
  readonly clusterName?: string;
  readonly nodegroupName?: string;
  readonly fargateProfileName?: string;
  readonly addonName?: string;
  readonly subscriptionId?: string;
  readonly message?: string;
};

export const InvalidParameterException = Schema.Struct({
  clusterName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  nodegroupName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  fargateProfileName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  addonName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  subscriptionId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ResourceNotFoundException = {
  readonly clusterName?: string;
  readonly nodegroupName?: string;
  readonly fargateProfileName?: string;
  readonly addonName?: string;
  readonly subscriptionId?: string;
  readonly message?: string;
};

export const ResourceNotFoundException = Schema.Struct({
  clusterName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  nodegroupName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  fargateProfileName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  addonName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  subscriptionId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ServerException = {
  readonly clusterName?: string;
  readonly nodegroupName?: string;
  readonly addonName?: string;
  readonly subscriptionId?: string;
  readonly message?: string;
};

export const ServerException = Schema.Struct({
  clusterName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  nodegroupName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  addonName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  subscriptionId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ServiceUnavailableException = { readonly message?: string };

export const ServiceUnavailableException = Schema.Struct({
  message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type AssociateAccessPolicyRequest = {
  readonly clusterName: string;
  readonly principalArn: string;
  readonly policyArn: string;
  readonly accessScope: AccessScope;
};

export const AssociateAccessPolicyRequest = Schema.Struct({
  clusterName: Schema.String,
  principalArn: Schema.String,
  policyArn: Schema.String,
  accessScope: AccessScope,
});

export type AssociateAccessPolicyResponseContent = {
  readonly clusterName?: string;
  readonly principalArn?: string;
  readonly associatedAccessPolicy?: AssociatedAccessPolicy;
};

export const AssociateAccessPolicyResponseContent = Schema.Struct({
  clusterName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  principalArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  associatedAccessPolicy: Schema.optionalKey(
    optionalRestJsonMember(AssociatedAccessPolicy),
  ),
});

export type InvalidRequestException = {
  readonly clusterName?: string;
  readonly nodegroupName?: string;
  readonly addonName?: string;
  readonly subscriptionId?: string;
  readonly message?: string;
};

export const InvalidRequestException = Schema.Struct({
  clusterName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  nodegroupName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  addonName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  subscriptionId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type AssociateEncryptionConfigRequest = {
  readonly clusterName: string;
  readonly encryptionConfig: globalThis.ReadonlyArray<EncryptionConfig>;
  readonly clientRequestToken?: string;
};

export const AssociateEncryptionConfigRequest = Schema.Struct({
  clusterName: Schema.String,
  encryptionConfig: Schema.Array(EncryptionConfig)
    .check(
      Schema.isMinLength(0).annotate({
        expected: "a value with a length of at least 0",
      }),
    )
    .check(
      Schema.isMaxLength(1).annotate({
        expected: "a value with a length of at most 1",
      }),
    ),
  clientRequestToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type AssociateEncryptionConfigResponseContent = {
  readonly update?: Update;
};

export const AssociateEncryptionConfigResponseContent = Schema.Struct({
  update: Schema.optionalKey(optionalRestJsonMember(Update)),
});

export type ClientException = {
  readonly clusterName?: string;
  readonly nodegroupName?: string;
  readonly addonName?: string;
  readonly subscriptionId?: string;
  readonly message?: string;
};

export const ClientException = Schema.Struct({
  clusterName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  nodegroupName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  addonName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  subscriptionId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ResourceInUseException = {
  readonly clusterName?: string;
  readonly nodegroupName?: string;
  readonly addonName?: string;
  readonly message?: string;
};

export const ResourceInUseException = Schema.Struct({
  clusterName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  nodegroupName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  addonName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ThrottlingException = {
  readonly clusterName?: string;
  readonly message?: string;
};

export const ThrottlingException = Schema.Struct({
  clusterName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type AssociateIdentityProviderConfigRequest = {
  readonly clusterName: string;
  readonly oidc: OidcIdentityProviderConfigRequest;
  readonly tags?: TagMap;
  readonly clientRequestToken?: string;
};

export const AssociateIdentityProviderConfigRequest = Schema.Struct({
  clusterName: Schema.String,
  oidc: OidcIdentityProviderConfigRequest,
  tags: Schema.optionalKey(optionalRestJsonMember(TagMap)),
  clientRequestToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type AssociateIdentityProviderConfigResponseContent = {
  readonly update?: Update;
  readonly tags?: TagMap;
};

export const AssociateIdentityProviderConfigResponseContent = Schema.Struct({
  update: Schema.optionalKey(optionalRestJsonMember(Update)),
  tags: Schema.optionalKey(optionalRestJsonMember(TagMap)),
});

export type CancelUpdateRequest = {
  readonly name: string;
  readonly updateId: string;
  readonly clientRequestToken?: string;
};

export const CancelUpdateRequest = Schema.Struct({
  name: Schema.String,
  updateId: Schema.String,
  clientRequestToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type CancelUpdateResponseContent = { readonly update?: Update };

export const CancelUpdateResponseContent = Schema.Struct({
  update: Schema.optionalKey(optionalRestJsonMember(Update)),
});

export type InvalidStateException = {
  readonly clusterName?: string;
  readonly message?: string;
};

export const InvalidStateException = Schema.Struct({
  clusterName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type CreateAccessEntryRequest = {
  readonly clusterName: string;
  readonly principalArn: string;
  readonly kubernetesGroups?: globalThis.ReadonlyArray<string>;
  readonly tags?: TagMap;
  readonly clientRequestToken?: string;
  readonly username?: string;
  readonly type?: string;
};

export const CreateAccessEntryRequest = Schema.Struct({
  clusterName: Schema.String,
  principalArn: Schema.String,
  kubernetesGroups: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  tags: Schema.optionalKey(optionalRestJsonMember(TagMap)),
  clientRequestToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  username: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type CreateAccessEntryResponseContent = {
  readonly accessEntry?: AccessEntry;
};

export const CreateAccessEntryResponseContent = Schema.Struct({
  accessEntry: Schema.optionalKey(optionalRestJsonMember(AccessEntry)),
});

export type ResourceLimitExceededException = {
  readonly clusterName?: string;
  readonly nodegroupName?: string;
  readonly subscriptionId?: string;
  readonly message?: string;
};

export const ResourceLimitExceededException = Schema.Struct({
  clusterName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  nodegroupName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  subscriptionId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type CreateAddonRequest = {
  readonly clusterName: string;
  readonly addonName: string;
  readonly addonVersion?: string;
  readonly serviceAccountRoleArn?: string;
  readonly resolveConflicts?: ResolveConflicts;
  readonly clientRequestToken?: string;
  readonly tags?: TagMap;
  readonly configurationValues?: string;
  readonly podIdentityAssociations?: globalThis.ReadonlyArray<AddonPodIdentityAssociations>;
  readonly namespaceConfig?: AddonNamespaceConfigRequest;
};

export const CreateAddonRequest = Schema.Struct({
  clusterName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[0-9A-Za-z][A-Za-z0-9\\-_]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[0-9A-Za-z][A-Za-z0-9\\-_]*$",
      }),
    ),
  addonName: Schema.String,
  addonVersion: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  serviceAccountRoleArn: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
    ),
  ),
  resolveConflicts: Schema.optionalKey(
    optionalRestJsonMember(ResolveConflicts),
  ),
  clientRequestToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  tags: Schema.optionalKey(optionalRestJsonMember(TagMap)),
  configurationValues: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  podIdentityAssociations: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(AddonPodIdentityAssociations)),
  ),
  namespaceConfig: Schema.optionalKey(
    optionalRestJsonMember(AddonNamespaceConfigRequest),
  ),
});

export type CreateAddonResponseContent = { readonly addon?: Addon };

export const CreateAddonResponseContent = Schema.Struct({
  addon: Schema.optionalKey(optionalRestJsonMember(Addon)),
});

export type CreateCapabilityRequest = {
  readonly capabilityName: string;
  readonly clusterName: string;
  readonly clientRequestToken?: string;
  readonly type: CapabilityType;
  readonly roleArn: string;
  readonly configuration?: CapabilityConfigurationRequest;
  readonly tags?: TagMap;
  readonly deletePropagationPolicy: CapabilityDeletePropagationPolicy;
};

export const CreateCapabilityRequest = Schema.Struct({
  capabilityName: Schema.String,
  clusterName: Schema.String,
  clientRequestToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  type: CapabilityType,
  roleArn: Schema.String,
  configuration: Schema.optionalKey(
    optionalRestJsonMember(CapabilityConfigurationRequest),
  ),
  tags: Schema.optionalKey(optionalRestJsonMember(TagMap)),
  deletePropagationPolicy: CapabilityDeletePropagationPolicy,
});

export type CreateCapabilityResponseContent = {
  readonly capability?: Capability;
};

export const CreateCapabilityResponseContent = Schema.Struct({
  capability: Schema.optionalKey(optionalRestJsonMember(Capability)),
});

export type AccessDeniedException = { readonly message?: string };

export const AccessDeniedException = Schema.Struct({
  message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type CreateCertificateAuthorityRequest = {
  readonly clusterName: string;
  readonly clientRequestToken?: string;
};

export const CreateCertificateAuthorityRequest = Schema.Struct({
  clusterName: Schema.String,
  clientRequestToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type CreateCertificateAuthorityResponseContent = {
  readonly update?: Update;
  readonly certificateAuthority?: CertificateAuthoritySummary;
};

export const CreateCertificateAuthorityResponseContent = Schema.Struct({
  update: Schema.optionalKey(optionalRestJsonMember(Update)),
  certificateAuthority: Schema.optionalKey(
    optionalRestJsonMember(CertificateAuthoritySummary),
  ),
});

export type CreateClusterRequest = {
  readonly name: string;
  readonly version?: string;
  readonly roleArn: string;
  readonly resourcesVpcConfig: VpcConfigRequest;
  readonly kubernetesNetworkConfig?: KubernetesNetworkConfigRequest;
  readonly logging?: Logging;
  readonly clientRequestToken?: string;
  readonly tags?: TagMap;
  readonly encryptionConfig?: globalThis.ReadonlyArray<EncryptionConfig>;
  readonly outpostConfig?: OutpostConfigRequest;
  readonly accessConfig?: CreateAccessConfigRequest;
  readonly bootstrapSelfManagedAddons?: boolean;
  readonly upgradePolicy?: UpgradePolicyRequest;
  readonly zonalShiftConfig?: ZonalShiftConfigRequest;
  readonly remoteNetworkConfig?: RemoteNetworkConfigRequest;
  readonly computeConfig?: ComputeConfigRequest;
  readonly storageConfig?: StorageConfigRequest;
  readonly deletionProtection?: boolean;
  readonly controlPlaneScalingConfig?: ControlPlaneScalingConfig;
  readonly kubeApiServerConfig?: KubeApiServerConfigRequest;
  readonly kubeSchedulerConfig?: KubeSchedulerConfigRequest;
  readonly kubeControllerManagerConfig?: KubeControllerManagerConfigRequest;
};

export const CreateClusterRequest = Schema.Struct({
  name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[0-9A-Za-z][A-Za-z0-9\\-_]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[0-9A-Za-z][A-Za-z0-9\\-_]*$",
      }),
    ),
  version: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  roleArn: Schema.String,
  resourcesVpcConfig: VpcConfigRequest,
  kubernetesNetworkConfig: Schema.optionalKey(
    optionalRestJsonMember(KubernetesNetworkConfigRequest),
  ),
  logging: Schema.optionalKey(optionalRestJsonMember(Logging)),
  clientRequestToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  tags: Schema.optionalKey(optionalRestJsonMember(TagMap)),
  encryptionConfig: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Array(EncryptionConfig)
        .check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
        )
        .check(
          Schema.isMaxLength(1).annotate({
            expected: "a value with a length of at most 1",
          }),
        ),
    ),
  ),
  outpostConfig: Schema.optionalKey(
    optionalRestJsonMember(OutpostConfigRequest),
  ),
  accessConfig: Schema.optionalKey(
    optionalRestJsonMember(CreateAccessConfigRequest),
  ),
  bootstrapSelfManagedAddons: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean),
  ),
  upgradePolicy: Schema.optionalKey(
    optionalRestJsonMember(UpgradePolicyRequest),
  ),
  zonalShiftConfig: Schema.optionalKey(
    optionalRestJsonMember(ZonalShiftConfigRequest),
  ),
  remoteNetworkConfig: Schema.optionalKey(
    optionalRestJsonMember(RemoteNetworkConfigRequest),
  ),
  computeConfig: Schema.optionalKey(
    optionalRestJsonMember(ComputeConfigRequest),
  ),
  storageConfig: Schema.optionalKey(
    optionalRestJsonMember(StorageConfigRequest),
  ),
  deletionProtection: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean),
  ),
  controlPlaneScalingConfig: Schema.optionalKey(
    optionalRestJsonMember(ControlPlaneScalingConfig),
  ),
  kubeApiServerConfig: Schema.optionalKey(
    optionalRestJsonMember(KubeApiServerConfigRequest),
  ),
  kubeSchedulerConfig: Schema.optionalKey(
    optionalRestJsonMember(KubeSchedulerConfigRequest),
  ),
  kubeControllerManagerConfig: Schema.optionalKey(
    optionalRestJsonMember(KubeControllerManagerConfigRequest),
  ),
});

export type CreateClusterResponseContent = { readonly cluster?: Cluster };

export const CreateClusterResponseContent = Schema.Struct({
  cluster: Schema.optionalKey(optionalRestJsonMember(Cluster)),
});

export type UnsupportedAvailabilityZoneException = {
  readonly message?: string;
  readonly clusterName?: string;
  readonly nodegroupName?: string;
  readonly validZones?: globalThis.ReadonlyArray<string>;
};

export const UnsupportedAvailabilityZoneException = Schema.Struct({
  message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  clusterName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  nodegroupName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  validZones: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
});

export type CreateEksAnywhereSubscriptionRequest = {
  readonly name: string;
  readonly term: EksAnywhereSubscriptionTerm;
  readonly licenseQuantity?: number;
  readonly licenseType?: EksAnywhereSubscriptionLicenseType;
  readonly autoRenew?: boolean;
  readonly clientRequestToken?: string;
  readonly tags?: TagMap;
};

export const CreateEksAnywhereSubscriptionRequest = Schema.Struct({
  name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[0-9A-Za-z][A-Za-z0-9\\-_]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[0-9A-Za-z][A-Za-z0-9\\-_]*$",
      }),
    ),
  term: EksAnywhereSubscriptionTerm,
  licenseQuantity: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ default: 0 }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  licenseType: Schema.optionalKey(
    optionalRestJsonMember(EksAnywhereSubscriptionLicenseType),
  ),
  autoRenew: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
  clientRequestToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  tags: Schema.optionalKey(optionalRestJsonMember(TagMap)),
});

export type CreateEksAnywhereSubscriptionResponseContent = {
  readonly subscription?: EksAnywhereSubscription;
};

export const CreateEksAnywhereSubscriptionResponseContent = Schema.Struct({
  subscription: Schema.optionalKey(
    optionalRestJsonMember(EksAnywhereSubscription),
  ),
});

export type CreateFargateProfileRequest = {
  readonly fargateProfileName: string;
  readonly clusterName: string;
  readonly podExecutionRoleArn: string;
  readonly subnets?: globalThis.ReadonlyArray<string>;
  readonly selectors?: globalThis.ReadonlyArray<FargateProfileSelector>;
  readonly clientRequestToken?: string;
  readonly tags?: TagMap;
};

export const CreateFargateProfileRequest = Schema.Struct({
  fargateProfileName: Schema.String,
  clusterName: Schema.String,
  podExecutionRoleArn: Schema.String,
  subnets: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  selectors: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(FargateProfileSelector)),
  ),
  clientRequestToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  tags: Schema.optionalKey(optionalRestJsonMember(TagMap)),
});

export type CreateFargateProfileResponseContent = {
  readonly fargateProfile?: FargateProfile;
};

export const CreateFargateProfileResponseContent = Schema.Struct({
  fargateProfile: Schema.optionalKey(optionalRestJsonMember(FargateProfile)),
});

export type CreateNodegroupRequest = {
  readonly clusterName: string;
  readonly nodegroupName: string;
  readonly scalingConfig?: NodegroupScalingConfig;
  readonly diskSize?: number;
  readonly subnets: globalThis.ReadonlyArray<string>;
  readonly instanceTypes?: globalThis.ReadonlyArray<string>;
  readonly amiType?: AMITypes;
  readonly remoteAccess?: RemoteAccessConfig;
  readonly nodeRole: string;
  readonly labels?: LabelsMap;
  readonly taints?: globalThis.ReadonlyArray<Taint>;
  readonly tags?: TagMap;
  readonly clientRequestToken?: string;
  readonly launchTemplate?: LaunchTemplateSpecification;
  readonly updateConfig?: NodegroupUpdateConfig;
  readonly nodeRepairConfig?: NodeRepairConfig;
  readonly capacityType?: CapacityTypes;
  readonly version?: string;
  readonly releaseVersion?: string;
  readonly warmPoolConfig?: WarmPoolConfig;
};

export const CreateNodegroupRequest = Schema.Struct({
  clusterName: Schema.String,
  nodegroupName: Schema.String,
  scalingConfig: Schema.optionalKey(
    optionalRestJsonMember(NodegroupScalingConfig),
  ),
  diskSize: Schema.optionalKey(optionalRestJsonMember(Schema.Finite)),
  subnets: Schema.Array(Schema.String),
  instanceTypes: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  amiType: Schema.optionalKey(optionalRestJsonMember(AMITypes)),
  remoteAccess: Schema.optionalKey(optionalRestJsonMember(RemoteAccessConfig)),
  nodeRole: Schema.String,
  labels: Schema.optionalKey(optionalRestJsonMember(LabelsMap)),
  taints: Schema.optionalKey(optionalRestJsonMember(Schema.Array(Taint))),
  tags: Schema.optionalKey(optionalRestJsonMember(TagMap)),
  clientRequestToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  launchTemplate: Schema.optionalKey(
    optionalRestJsonMember(LaunchTemplateSpecification),
  ),
  updateConfig: Schema.optionalKey(
    optionalRestJsonMember(NodegroupUpdateConfig),
  ),
  nodeRepairConfig: Schema.optionalKey(
    optionalRestJsonMember(NodeRepairConfig),
  ),
  capacityType: Schema.optionalKey(optionalRestJsonMember(CapacityTypes)),
  version: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  releaseVersion: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  warmPoolConfig: Schema.optionalKey(optionalRestJsonMember(WarmPoolConfig)),
});

export type CreateNodegroupResponseContent = { readonly nodegroup?: Nodegroup };

export const CreateNodegroupResponseContent = Schema.Struct({
  nodegroup: Schema.optionalKey(optionalRestJsonMember(Nodegroup)),
});

export type CreatePodIdentityAssociationRequest = {
  readonly clusterName: string;
  readonly namespace: string;
  readonly serviceAccount: string;
  readonly roleArn: string;
  readonly clientRequestToken?: string;
  readonly tags?: TagMap;
  readonly disableSessionTags?: boolean;
  readonly targetRoleArn?: string;
  readonly policy?: string;
};

export const CreatePodIdentityAssociationRequest = Schema.Struct({
  clusterName: Schema.String,
  namespace: Schema.String,
  serviceAccount: Schema.String,
  roleArn: Schema.String,
  clientRequestToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  tags: Schema.optionalKey(optionalRestJsonMember(TagMap)),
  disableSessionTags: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean),
  ),
  targetRoleArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  policy: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type CreatePodIdentityAssociationResponseContent = {
  readonly association?: PodIdentityAssociation;
};

export const CreatePodIdentityAssociationResponseContent = Schema.Struct({
  association: Schema.optionalKey(
    optionalRestJsonMember(PodIdentityAssociation),
  ),
});

export type DeleteAccessEntryRequest = {
  readonly clusterName: string;
  readonly principalArn: string;
};

export const DeleteAccessEntryRequest = Schema.Struct({
  clusterName: Schema.String,
  principalArn: Schema.String,
});

export type DeleteAddonRequest = {
  readonly clusterName: string;
  readonly addonName: string;
  readonly preserve?: boolean;
};

export const DeleteAddonRequest = Schema.Struct({
  clusterName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[0-9A-Za-z][A-Za-z0-9\\-_]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[0-9A-Za-z][A-Za-z0-9\\-_]*$",
      }),
    ),
  addonName: Schema.String,
  preserve: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
});

export type DeleteAddonResponseContent = { readonly addon?: Addon };

export const DeleteAddonResponseContent = Schema.Struct({
  addon: Schema.optionalKey(optionalRestJsonMember(Addon)),
});

export type DeleteCapabilityRequest = {
  readonly clusterName: string;
  readonly capabilityName: string;
};

export const DeleteCapabilityRequest = Schema.Struct({
  clusterName: Schema.String,
  capabilityName: Schema.String,
});

export type DeleteCapabilityResponseContent = {
  readonly capability?: Capability;
};

export const DeleteCapabilityResponseContent = Schema.Struct({
  capability: Schema.optionalKey(optionalRestJsonMember(Capability)),
});

export type DeleteCertificateAuthorityRequest = {
  readonly clusterName: string;
  readonly certificateAuthorityId: string;
  readonly clientRequestToken?: string;
};

export const DeleteCertificateAuthorityRequest = Schema.Struct({
  clusterName: Schema.String,
  certificateAuthorityId: Schema.String,
  clientRequestToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type DeleteCertificateAuthorityResponseContent = {
  readonly update?: Update;
  readonly certificateAuthority?: CertificateAuthoritySummary;
};

export const DeleteCertificateAuthorityResponseContent = Schema.Struct({
  update: Schema.optionalKey(optionalRestJsonMember(Update)),
  certificateAuthority: Schema.optionalKey(
    optionalRestJsonMember(CertificateAuthoritySummary),
  ),
});

export type DeleteClusterRequest = { readonly name: string };

export const DeleteClusterRequest = Schema.Struct({ name: Schema.String });

export type DeleteClusterResponseContent = { readonly cluster?: Cluster };

export const DeleteClusterResponseContent = Schema.Struct({
  cluster: Schema.optionalKey(optionalRestJsonMember(Cluster)),
});

export type DeleteEksAnywhereSubscriptionRequest = { readonly id: string };

export const DeleteEksAnywhereSubscriptionRequest = Schema.Struct({
  id: Schema.String,
});

export type DeleteEksAnywhereSubscriptionResponseContent = {
  readonly subscription?: EksAnywhereSubscription;
};

export const DeleteEksAnywhereSubscriptionResponseContent = Schema.Struct({
  subscription: Schema.optionalKey(
    optionalRestJsonMember(EksAnywhereSubscription),
  ),
});

export type DeleteFargateProfileRequest = {
  readonly clusterName: string;
  readonly fargateProfileName: string;
};

export const DeleteFargateProfileRequest = Schema.Struct({
  clusterName: Schema.String,
  fargateProfileName: Schema.String,
});

export type DeleteFargateProfileResponseContent = {
  readonly fargateProfile?: FargateProfile;
};

export const DeleteFargateProfileResponseContent = Schema.Struct({
  fargateProfile: Schema.optionalKey(optionalRestJsonMember(FargateProfile)),
});

export type DeleteNodegroupRequest = {
  readonly clusterName: string;
  readonly nodegroupName: string;
};

export const DeleteNodegroupRequest = Schema.Struct({
  clusterName: Schema.String,
  nodegroupName: Schema.String,
});

export type DeleteNodegroupResponseContent = { readonly nodegroup?: Nodegroup };

export const DeleteNodegroupResponseContent = Schema.Struct({
  nodegroup: Schema.optionalKey(optionalRestJsonMember(Nodegroup)),
});

export type DeletePodIdentityAssociationRequest = {
  readonly clusterName: string;
  readonly associationId: string;
};

export const DeletePodIdentityAssociationRequest = Schema.Struct({
  clusterName: Schema.String,
  associationId: Schema.String,
});

export type DeletePodIdentityAssociationResponseContent = {
  readonly association?: PodIdentityAssociation;
};

export const DeletePodIdentityAssociationResponseContent = Schema.Struct({
  association: Schema.optionalKey(
    optionalRestJsonMember(PodIdentityAssociation),
  ),
});

export type DeregisterClusterRequest = { readonly name: string };

export const DeregisterClusterRequest = Schema.Struct({ name: Schema.String });

export type DeregisterClusterResponseContent = { readonly cluster?: Cluster };

export const DeregisterClusterResponseContent = Schema.Struct({
  cluster: Schema.optionalKey(optionalRestJsonMember(Cluster)),
});

export type DescribeAccessEntryRequest = {
  readonly clusterName: string;
  readonly principalArn: string;
};

export const DescribeAccessEntryRequest = Schema.Struct({
  clusterName: Schema.String,
  principalArn: Schema.String,
});

export type DescribeAccessEntryResponseContent = {
  readonly accessEntry?: AccessEntry;
};

export const DescribeAccessEntryResponseContent = Schema.Struct({
  accessEntry: Schema.optionalKey(optionalRestJsonMember(AccessEntry)),
});

export type DescribeAddonRequest = {
  readonly clusterName: string;
  readonly addonName: string;
};

export const DescribeAddonRequest = Schema.Struct({
  clusterName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[0-9A-Za-z][A-Za-z0-9\\-_]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[0-9A-Za-z][A-Za-z0-9\\-_]*$",
      }),
    ),
  addonName: Schema.String,
});

export type DescribeAddonResponseContent = { readonly addon?: Addon };

export const DescribeAddonResponseContent = Schema.Struct({
  addon: Schema.optionalKey(optionalRestJsonMember(Addon)),
});

export type DescribeAddonConfigurationRequest = {
  readonly addonName: string;
  readonly addonVersion: string;
};

export const DescribeAddonConfigurationRequest = Schema.Struct({
  addonName: Schema.String,
  addonVersion: Schema.String,
});

export type DescribeAddonConfigurationResponseContent = {
  readonly addonName?: string;
  readonly addonVersion?: string;
  readonly configurationSchema?: string;
  readonly podIdentityConfiguration?: globalThis.ReadonlyArray<AddonPodIdentityConfiguration>;
};

export const DescribeAddonConfigurationResponseContent = Schema.Struct({
  addonName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  addonVersion: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  configurationSchema: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  podIdentityConfiguration: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(AddonPodIdentityConfiguration)),
  ),
});

export type DescribeAddonVersionsRequest = {
  readonly kubernetesVersion?: string;
  readonly maxResults?: number;
  readonly nextToken?: string;
  readonly addonName?: string;
  readonly types?: globalThis.ReadonlyArray<string>;
  readonly publishers?: globalThis.ReadonlyArray<string>;
  readonly owners?: globalThis.ReadonlyArray<string>;
};

export const DescribeAddonVersionsRequest = Schema.Struct({
  kubernetesVersion: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  maxResults: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  ),
  nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  addonName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  types: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  publishers: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  owners: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
});

export type DescribeAddonVersionsResponseContent = {
  readonly addons?: globalThis.ReadonlyArray<AddonInfo>;
  readonly nextToken?: string;
};

export const DescribeAddonVersionsResponseContent = Schema.Struct({
  addons: Schema.optionalKey(optionalRestJsonMember(Schema.Array(AddonInfo))),
  nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type DescribeCapabilityRequest = {
  readonly clusterName: string;
  readonly capabilityName: string;
};

export const DescribeCapabilityRequest = Schema.Struct({
  clusterName: Schema.String,
  capabilityName: Schema.String,
});

export type DescribeCapabilityResponseContent = {
  readonly capability?: Capability;
};

export const DescribeCapabilityResponseContent = Schema.Struct({
  capability: Schema.optionalKey(optionalRestJsonMember(Capability)),
});

export type DescribeCertificateAuthorityRequest = {
  readonly clusterName: string;
  readonly certificateAuthorityId: string;
};

export const DescribeCertificateAuthorityRequest = Schema.Struct({
  clusterName: Schema.String,
  certificateAuthorityId: Schema.String,
});

export type DescribeCertificateAuthorityResponseContent = {
  readonly certificateAuthority?: CertificateAuthority;
};

export const DescribeCertificateAuthorityResponseContent = Schema.Struct({
  certificateAuthority: Schema.optionalKey(
    optionalRestJsonMember(CertificateAuthority),
  ),
});

export type DescribeClusterRequest = { readonly name: string };

export const DescribeClusterRequest = Schema.Struct({ name: Schema.String });

export type DescribeClusterResponseContent = { readonly cluster?: Cluster };

export const DescribeClusterResponseContent = Schema.Struct({
  cluster: Schema.optionalKey(optionalRestJsonMember(Cluster)),
});

export type DescribeClusterVersionsRequest = {
  readonly clusterType?: string;
  readonly maxResults?: number;
  readonly nextToken?: string;
  readonly defaultOnly?: boolean;
  readonly includeAll?: boolean;
  readonly clusterVersions?: globalThis.ReadonlyArray<string>;
  readonly status?: ClusterVersionStatus;
  readonly versionStatus?: VersionStatus;
};

export const DescribeClusterVersionsRequest = Schema.Struct({
  clusterType: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  maxResults: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  ),
  nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  defaultOnly: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
  includeAll: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
  clusterVersions: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  status: Schema.optionalKey(optionalRestJsonMember(ClusterVersionStatus)),
  versionStatus: Schema.optionalKey(optionalRestJsonMember(VersionStatus)),
});

export type DescribeClusterVersionsResponseContent = {
  readonly nextToken?: string;
  readonly clusterVersions?: globalThis.ReadonlyArray<ClusterVersionInformation>;
};

export const DescribeClusterVersionsResponseContent = Schema.Struct({
  nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  clusterVersions: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(ClusterVersionInformation)),
  ),
});

export type DescribeEksAnywhereSubscriptionRequest = { readonly id: string };

export const DescribeEksAnywhereSubscriptionRequest = Schema.Struct({
  id: Schema.String,
});

export type DescribeEksAnywhereSubscriptionResponseContent = {
  readonly subscription?: EksAnywhereSubscription;
};

export const DescribeEksAnywhereSubscriptionResponseContent = Schema.Struct({
  subscription: Schema.optionalKey(
    optionalRestJsonMember(EksAnywhereSubscription),
  ),
});

export type DescribeFargateProfileRequest = {
  readonly clusterName: string;
  readonly fargateProfileName: string;
};

export const DescribeFargateProfileRequest = Schema.Struct({
  clusterName: Schema.String,
  fargateProfileName: Schema.String,
});

export type DescribeFargateProfileResponseContent = {
  readonly fargateProfile?: FargateProfile;
};

export const DescribeFargateProfileResponseContent = Schema.Struct({
  fargateProfile: Schema.optionalKey(optionalRestJsonMember(FargateProfile)),
});

export type DescribeIdentityProviderConfigRequest = {
  readonly clusterName: string;
  readonly identityProviderConfig: IdentityProviderConfig;
};

export const DescribeIdentityProviderConfigRequest = Schema.Struct({
  clusterName: Schema.String,
  identityProviderConfig: IdentityProviderConfig,
});

export type DescribeIdentityProviderConfigResponseContent = {
  readonly identityProviderConfig?: IdentityProviderConfigResponse;
};

export const DescribeIdentityProviderConfigResponseContent = Schema.Struct({
  identityProviderConfig: Schema.optionalKey(
    optionalRestJsonMember(IdentityProviderConfigResponse),
  ),
});

export type DescribeInsightRequest = {
  readonly clusterName: string;
  readonly id: string;
};

export const DescribeInsightRequest = Schema.Struct({
  clusterName: Schema.String,
  id: Schema.String,
});

export type DescribeInsightResponseContent = { readonly insight?: Insight };

export const DescribeInsightResponseContent = Schema.Struct({
  insight: Schema.optionalKey(optionalRestJsonMember(Insight)),
});

export type DescribeInsightsRefreshRequest = { readonly clusterName: string };

export const DescribeInsightsRefreshRequest = Schema.Struct({
  clusterName: Schema.String,
});

export type DescribeInsightsRefreshResponseContent = {
  readonly message?: string;
  readonly status?: InsightsRefreshStatus;
  readonly startedAt?: number;
  readonly endedAt?: number;
};

export const DescribeInsightsRefreshResponseContent = Schema.Struct({
  message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  status: Schema.optionalKey(optionalRestJsonMember(InsightsRefreshStatus)),
  startedAt: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
  endedAt: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  ),
});

export type DescribeNodegroupRequest = {
  readonly clusterName: string;
  readonly nodegroupName: string;
};

export const DescribeNodegroupRequest = Schema.Struct({
  clusterName: Schema.String,
  nodegroupName: Schema.String,
});

export type DescribeNodegroupResponseContent = {
  readonly nodegroup?: Nodegroup;
};

export const DescribeNodegroupResponseContent = Schema.Struct({
  nodegroup: Schema.optionalKey(optionalRestJsonMember(Nodegroup)),
});

export type DescribePodIdentityAssociationRequest = {
  readonly clusterName: string;
  readonly associationId: string;
};

export const DescribePodIdentityAssociationRequest = Schema.Struct({
  clusterName: Schema.String,
  associationId: Schema.String,
});

export type DescribePodIdentityAssociationResponseContent = {
  readonly association?: PodIdentityAssociation;
};

export const DescribePodIdentityAssociationResponseContent = Schema.Struct({
  association: Schema.optionalKey(
    optionalRestJsonMember(PodIdentityAssociation),
  ),
});

export type DescribeUpdateRequest = {
  readonly name: string;
  readonly updateId: string;
  readonly nodegroupName?: string;
  readonly addonName?: string;
  readonly capabilityName?: string;
};

export const DescribeUpdateRequest = Schema.Struct({
  name: Schema.String,
  updateId: Schema.String,
  nodegroupName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  addonName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  capabilityName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type DescribeUpdateResponseContent = { readonly update?: Update };

export const DescribeUpdateResponseContent = Schema.Struct({
  update: Schema.optionalKey(optionalRestJsonMember(Update)),
});

export type DisassociateAccessPolicyRequest = {
  readonly clusterName: string;
  readonly principalArn: string;
  readonly policyArn: string;
};

export const DisassociateAccessPolicyRequest = Schema.Struct({
  clusterName: Schema.String,
  principalArn: Schema.String,
  policyArn: Schema.String,
});

export type DisassociateIdentityProviderConfigRequest = {
  readonly clusterName: string;
  readonly identityProviderConfig: IdentityProviderConfig;
  readonly clientRequestToken?: string;
};

export const DisassociateIdentityProviderConfigRequest = Schema.Struct({
  clusterName: Schema.String,
  identityProviderConfig: IdentityProviderConfig,
  clientRequestToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type DisassociateIdentityProviderConfigResponseContent = {
  readonly update?: Update;
};

export const DisassociateIdentityProviderConfigResponseContent = Schema.Struct({
  update: Schema.optionalKey(optionalRestJsonMember(Update)),
});

export type ListAccessEntriesRequest = {
  readonly clusterName: string;
  readonly associatedPolicyArn?: string;
  readonly maxResults?: number;
  readonly nextToken?: string;
};

export const ListAccessEntriesRequest = Schema.Struct({
  clusterName: Schema.String,
  associatedPolicyArn: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  maxResults: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  ),
  nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ListAccessEntriesResponseContent = {
  readonly accessEntries?: globalThis.ReadonlyArray<string>;
  readonly nextToken?: string;
};

export const ListAccessEntriesResponseContent = Schema.Struct({
  accessEntries: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ListAccessPoliciesRequest = {
  readonly maxResults?: number;
  readonly nextToken?: string;
};

export const ListAccessPoliciesRequest = Schema.Struct({
  maxResults: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  ),
  nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ListAccessPoliciesResponseContent = {
  readonly accessPolicies?: globalThis.ReadonlyArray<AccessPolicy>;
  readonly nextToken?: string;
};

export const ListAccessPoliciesResponseContent = Schema.Struct({
  accessPolicies: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(AccessPolicy)),
  ),
  nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ListAddonsRequest = {
  readonly clusterName: string;
  readonly maxResults?: number;
  readonly nextToken?: string;
};

export const ListAddonsRequest = Schema.Struct({
  clusterName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[0-9A-Za-z][A-Za-z0-9\\-_]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[0-9A-Za-z][A-Za-z0-9\\-_]*$",
      }),
    ),
  maxResults: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  ),
  nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ListAddonsResponseContent = {
  readonly addons?: globalThis.ReadonlyArray<string>;
  readonly nextToken?: string;
};

export const ListAddonsResponseContent = Schema.Struct({
  addons: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ListAssociatedAccessPoliciesRequest = {
  readonly clusterName: string;
  readonly principalArn: string;
  readonly maxResults?: number;
  readonly nextToken?: string;
};

export const ListAssociatedAccessPoliciesRequest = Schema.Struct({
  clusterName: Schema.String,
  principalArn: Schema.String,
  maxResults: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  ),
  nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ListAssociatedAccessPoliciesResponseContent = {
  readonly clusterName?: string;
  readonly principalArn?: string;
  readonly nextToken?: string;
  readonly associatedAccessPolicies?: globalThis.ReadonlyArray<AssociatedAccessPolicy>;
};

export const ListAssociatedAccessPoliciesResponseContent = Schema.Struct({
  clusterName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  principalArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  associatedAccessPolicies: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(AssociatedAccessPolicy)),
  ),
});

export type ListCapabilitiesRequest = {
  readonly clusterName: string;
  readonly nextToken?: string;
  readonly maxResults?: number;
};

export const ListCapabilitiesRequest = Schema.Struct({
  clusterName: Schema.String,
  nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  maxResults: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  ),
});

export type ListCapabilitiesResponseContent = {
  readonly capabilities?: globalThis.ReadonlyArray<CapabilitySummary>;
  readonly nextToken?: string;
};

export const ListCapabilitiesResponseContent = Schema.Struct({
  capabilities: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(CapabilitySummary)),
  ),
  nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ListCertificateAuthoritiesRequest = {
  readonly clusterName: string;
  readonly maxResults?: number;
  readonly nextToken?: string;
};

export const ListCertificateAuthoritiesRequest = Schema.Struct({
  clusterName: Schema.String,
  maxResults: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  ),
  nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ListCertificateAuthoritiesResponseContent = {
  readonly certificateAuthorities?: globalThis.ReadonlyArray<CertificateAuthoritySummary>;
  readonly nextToken?: string;
};

export const ListCertificateAuthoritiesResponseContent = Schema.Struct({
  certificateAuthorities: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(CertificateAuthoritySummary)),
  ),
  nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ListClustersRequest = {
  readonly maxResults?: number;
  readonly nextToken?: string;
  readonly include?: globalThis.ReadonlyArray<string>;
};

export const ListClustersRequest = Schema.Struct({
  maxResults: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  ),
  nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  include: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
});

export type ListClustersResponseContent = {
  readonly clusters?: globalThis.ReadonlyArray<string>;
  readonly nextToken?: string;
};

export const ListClustersResponseContent = Schema.Struct({
  clusters: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ListEksAnywhereSubscriptionsRequest = {
  readonly maxResults?: number;
  readonly nextToken?: string;
  readonly includeStatus?: globalThis.ReadonlyArray<EksAnywhereSubscriptionStatus>;
};

export const ListEksAnywhereSubscriptionsRequest = Schema.Struct({
  maxResults: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  ),
  nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  includeStatus: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(EksAnywhereSubscriptionStatus)),
  ),
});

export type ListEksAnywhereSubscriptionsResponseContent = {
  readonly subscriptions?: globalThis.ReadonlyArray<EksAnywhereSubscription>;
  readonly nextToken?: string;
};

export const ListEksAnywhereSubscriptionsResponseContent = Schema.Struct({
  subscriptions: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(EksAnywhereSubscription)),
  ),
  nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ListFargateProfilesRequest = {
  readonly clusterName: string;
  readonly maxResults?: number;
  readonly nextToken?: string;
};

export const ListFargateProfilesRequest = Schema.Struct({
  clusterName: Schema.String,
  maxResults: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  ),
  nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ListFargateProfilesResponseContent = {
  readonly fargateProfileNames?: globalThis.ReadonlyArray<string>;
  readonly nextToken?: string;
};

export const ListFargateProfilesResponseContent = Schema.Struct({
  fargateProfileNames: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ListIdentityProviderConfigsRequest = {
  readonly clusterName: string;
  readonly maxResults?: number;
  readonly nextToken?: string;
};

export const ListIdentityProviderConfigsRequest = Schema.Struct({
  clusterName: Schema.String,
  maxResults: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  ),
  nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ListIdentityProviderConfigsResponseContent = {
  readonly identityProviderConfigs?: globalThis.ReadonlyArray<IdentityProviderConfig>;
  readonly nextToken?: string;
};

export const ListIdentityProviderConfigsResponseContent = Schema.Struct({
  identityProviderConfigs: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(IdentityProviderConfig)),
  ),
  nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ListInsightsRequest = {
  readonly clusterName: string;
  readonly filter?: InsightsFilter;
  readonly maxResults?: number;
  readonly nextToken?: string;
};

export const ListInsightsRequest = Schema.Struct({
  clusterName: Schema.String,
  filter: Schema.optionalKey(optionalRestJsonMember(InsightsFilter)),
  maxResults: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  ),
  nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ListInsightsResponseContent = {
  readonly insights?: globalThis.ReadonlyArray<InsightSummary>;
  readonly nextToken?: string;
};

export const ListInsightsResponseContent = Schema.Struct({
  insights: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(InsightSummary)),
  ),
  nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ListNodegroupsRequest = {
  readonly clusterName: string;
  readonly maxResults?: number;
  readonly nextToken?: string;
};

export const ListNodegroupsRequest = Schema.Struct({
  clusterName: Schema.String,
  maxResults: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  ),
  nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ListNodegroupsResponseContent = {
  readonly nodegroups?: globalThis.ReadonlyArray<string>;
  readonly nextToken?: string;
};

export const ListNodegroupsResponseContent = Schema.Struct({
  nodegroups: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ListPodIdentityAssociationsRequest = {
  readonly clusterName: string;
  readonly namespace?: string;
  readonly serviceAccount?: string;
  readonly maxResults?: number;
  readonly nextToken?: string;
};

export const ListPodIdentityAssociationsRequest = Schema.Struct({
  clusterName: Schema.String,
  namespace: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  serviceAccount: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  maxResults: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  ),
  nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ListPodIdentityAssociationsResponseContent = {
  readonly associations?: globalThis.ReadonlyArray<PodIdentityAssociationSummary>;
  readonly nextToken?: string;
};

export const ListPodIdentityAssociationsResponseContent = Schema.Struct({
  associations: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(PodIdentityAssociationSummary)),
  ),
  nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ListTagsForResourceRequest = { readonly resourceArn: string };

export const ListTagsForResourceRequest = Schema.Struct({
  resourceArn: Schema.String,
});

export type ListTagsForResourceResponseContent = { readonly tags?: TagMap };

export const ListTagsForResourceResponseContent = Schema.Struct({
  tags: Schema.optionalKey(optionalRestJsonMember(TagMap)),
});

export type BadRequestException = { readonly message?: string };

export const BadRequestException = Schema.Struct({
  message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type NotFoundException = { readonly message?: string };

export const NotFoundException = Schema.Struct({
  message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ListUpdatesRequest = {
  readonly name: string;
  readonly nodegroupName?: string;
  readonly addonName?: string;
  readonly capabilityName?: string;
  readonly nextToken?: string;
  readonly maxResults?: number;
};

export const ListUpdatesRequest = Schema.Struct({
  name: Schema.String,
  nodegroupName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  addonName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  capabilityName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  maxResults: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  ),
});

export type ListUpdatesResponseContent = {
  readonly updateIds?: globalThis.ReadonlyArray<string>;
  readonly nextToken?: string;
};

export const ListUpdatesResponseContent = Schema.Struct({
  updateIds: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type RegisterClusterRequest = {
  readonly name: string;
  readonly connectorConfig: ConnectorConfigRequest;
  readonly clientRequestToken?: string;
  readonly tags?: TagMap;
};

export const RegisterClusterRequest = Schema.Struct({
  name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[0-9A-Za-z][A-Za-z0-9\\-_]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[0-9A-Za-z][A-Za-z0-9\\-_]*$",
      }),
    ),
  connectorConfig: ConnectorConfigRequest,
  clientRequestToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  tags: Schema.optionalKey(optionalRestJsonMember(TagMap)),
});

export type RegisterClusterResponseContent = { readonly cluster?: Cluster };

export const RegisterClusterResponseContent = Schema.Struct({
  cluster: Schema.optionalKey(optionalRestJsonMember(Cluster)),
});

export type ResourcePropagationDelayException = { readonly message?: string };

export const ResourcePropagationDelayException = Schema.Struct({
  message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type StartInsightsRefreshRequest = { readonly clusterName: string };

export const StartInsightsRefreshRequest = Schema.Struct({
  clusterName: Schema.String,
});

export type StartInsightsRefreshResponseContent = {
  readonly message?: string;
  readonly status?: InsightsRefreshStatus;
};

export const StartInsightsRefreshResponseContent = Schema.Struct({
  message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  status: Schema.optionalKey(optionalRestJsonMember(InsightsRefreshStatus)),
});

export type TagResourceRequest = {
  readonly resourceArn: string;
  readonly tags: TagMap;
};

export const TagResourceRequest = Schema.Struct({
  resourceArn: Schema.String,
  tags: TagMap,
});

export type UntagResourceRequest = {
  readonly resourceArn: string;
  readonly tagKeys: globalThis.ReadonlyArray<string>;
};

export const UntagResourceRequest = Schema.Struct({
  resourceArn: Schema.String,
  tagKeys: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  )
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(50).annotate({
        expected: "a value with a length of at most 50",
      }),
    ),
});

export type UpdateAccessEntryRequest = {
  readonly clusterName: string;
  readonly principalArn: string;
  readonly kubernetesGroups?: globalThis.ReadonlyArray<string>;
  readonly clientRequestToken?: string;
  readonly username?: string;
};

export const UpdateAccessEntryRequest = Schema.Struct({
  clusterName: Schema.String,
  principalArn: Schema.String,
  kubernetesGroups: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  clientRequestToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  username: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type UpdateAccessEntryResponseContent = {
  readonly accessEntry?: AccessEntry;
};

export const UpdateAccessEntryResponseContent = Schema.Struct({
  accessEntry: Schema.optionalKey(optionalRestJsonMember(AccessEntry)),
});

export type UpdateAddonRequest = {
  readonly clusterName: string;
  readonly addonName: string;
  readonly addonVersion?: string;
  readonly serviceAccountRoleArn?: string;
  readonly resolveConflicts?: ResolveConflicts;
  readonly clientRequestToken?: string;
  readonly configurationValues?: string;
  readonly podIdentityAssociations?: globalThis.ReadonlyArray<AddonPodIdentityAssociations>;
};

export const UpdateAddonRequest = Schema.Struct({
  clusterName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[0-9A-Za-z][A-Za-z0-9\\-_]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[0-9A-Za-z][A-Za-z0-9\\-_]*$",
      }),
    ),
  addonName: Schema.String,
  addonVersion: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  serviceAccountRoleArn: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
    ),
  ),
  resolveConflicts: Schema.optionalKey(
    optionalRestJsonMember(ResolveConflicts),
  ),
  clientRequestToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  configurationValues: Schema.optionalKey(
    optionalRestJsonMember(Schema.String),
  ),
  podIdentityAssociations: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(AddonPodIdentityAssociations)),
  ),
});

export type UpdateAddonResponseContent = { readonly update?: Update };

export const UpdateAddonResponseContent = Schema.Struct({
  update: Schema.optionalKey(optionalRestJsonMember(Update)),
});

export type UpdateCapabilityRequest = {
  readonly clusterName: string;
  readonly capabilityName: string;
  readonly roleArn?: string;
  readonly configuration?: UpdateCapabilityConfiguration;
  readonly clientRequestToken?: string;
  readonly deletePropagationPolicy?: CapabilityDeletePropagationPolicy;
};

export const UpdateCapabilityRequest = Schema.Struct({
  clusterName: Schema.String,
  capabilityName: Schema.String,
  roleArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  configuration: Schema.optionalKey(
    optionalRestJsonMember(UpdateCapabilityConfiguration),
  ),
  clientRequestToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  deletePropagationPolicy: Schema.optionalKey(
    optionalRestJsonMember(CapabilityDeletePropagationPolicy),
  ),
});

export type UpdateCapabilityResponseContent = { readonly update?: Update };

export const UpdateCapabilityResponseContent = Schema.Struct({
  update: Schema.optionalKey(optionalRestJsonMember(Update)),
});

export type UpdateClusterConfigRequest = {
  readonly name: string;
  readonly resourcesVpcConfig?: VpcConfigRequest;
  readonly logging?: Logging;
  readonly clientRequestToken?: string;
  readonly accessConfig?: UpdateAccessConfigRequest;
  readonly upgradePolicy?: UpgradePolicyRequest;
  readonly zonalShiftConfig?: ZonalShiftConfigRequest;
  readonly computeConfig?: ComputeConfigRequest;
  readonly kubernetesNetworkConfig?: KubernetesNetworkConfigRequest;
  readonly storageConfig?: StorageConfigRequest;
  readonly remoteNetworkConfig?: RemoteNetworkConfigRequest;
  readonly deletionProtection?: boolean;
  readonly controlPlaneScalingConfig?: ControlPlaneScalingConfig;
  readonly kubeApiServerConfig?: KubeApiServerConfigRequest;
  readonly kubeSchedulerConfig?: KubeSchedulerConfigRequest;
  readonly kubeControllerManagerConfig?: KubeControllerManagerConfigRequest;
};

export const UpdateClusterConfigRequest = Schema.Struct({
  name: Schema.String,
  resourcesVpcConfig: Schema.optionalKey(
    optionalRestJsonMember(VpcConfigRequest),
  ),
  logging: Schema.optionalKey(optionalRestJsonMember(Logging)),
  clientRequestToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  accessConfig: Schema.optionalKey(
    optionalRestJsonMember(UpdateAccessConfigRequest),
  ),
  upgradePolicy: Schema.optionalKey(
    optionalRestJsonMember(UpgradePolicyRequest),
  ),
  zonalShiftConfig: Schema.optionalKey(
    optionalRestJsonMember(ZonalShiftConfigRequest),
  ),
  computeConfig: Schema.optionalKey(
    optionalRestJsonMember(ComputeConfigRequest),
  ),
  kubernetesNetworkConfig: Schema.optionalKey(
    optionalRestJsonMember(KubernetesNetworkConfigRequest),
  ),
  storageConfig: Schema.optionalKey(
    optionalRestJsonMember(StorageConfigRequest),
  ),
  remoteNetworkConfig: Schema.optionalKey(
    optionalRestJsonMember(RemoteNetworkConfigRequest),
  ),
  deletionProtection: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean),
  ),
  controlPlaneScalingConfig: Schema.optionalKey(
    optionalRestJsonMember(ControlPlaneScalingConfig),
  ),
  kubeApiServerConfig: Schema.optionalKey(
    optionalRestJsonMember(KubeApiServerConfigRequest),
  ),
  kubeSchedulerConfig: Schema.optionalKey(
    optionalRestJsonMember(KubeSchedulerConfigRequest),
  ),
  kubeControllerManagerConfig: Schema.optionalKey(
    optionalRestJsonMember(KubeControllerManagerConfigRequest),
  ),
});

export type UpdateClusterConfigResponseContent = { readonly update?: Update };

export const UpdateClusterConfigResponseContent = Schema.Struct({
  update: Schema.optionalKey(optionalRestJsonMember(Update)),
});

export type UpdateClusterVersionRequest = {
  readonly name: string;
  readonly version: string;
  readonly clientRequestToken?: string;
  readonly force?: boolean;
  readonly rollbackConfig?: RollbackConfig;
};

export const UpdateClusterVersionRequest = Schema.Struct({
  name: Schema.String,
  version: Schema.String,
  clientRequestToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  force: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
  rollbackConfig: Schema.optionalKey(optionalRestJsonMember(RollbackConfig)),
});

export type UpdateClusterVersionResponseContent = { readonly update?: Update };

export const UpdateClusterVersionResponseContent = Schema.Struct({
  update: Schema.optionalKey(optionalRestJsonMember(Update)),
});

export type UpdateEksAnywhereSubscriptionRequest = {
  readonly id: string;
  readonly autoRenew: boolean;
  readonly clientRequestToken?: string;
};

export const UpdateEksAnywhereSubscriptionRequest = Schema.Struct({
  id: Schema.String,
  autoRenew: Schema.Boolean.annotate({ default: false }),
  clientRequestToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type UpdateEksAnywhereSubscriptionResponseContent = {
  readonly subscription?: EksAnywhereSubscription;
};

export const UpdateEksAnywhereSubscriptionResponseContent = Schema.Struct({
  subscription: Schema.optionalKey(
    optionalRestJsonMember(EksAnywhereSubscription),
  ),
});

export type UpdateNodegroupConfigRequest = {
  readonly clusterName: string;
  readonly nodegroupName: string;
  readonly labels?: UpdateLabelsPayload;
  readonly taints?: UpdateTaintsPayload;
  readonly scalingConfig?: NodegroupScalingConfig;
  readonly updateConfig?: NodegroupUpdateConfig;
  readonly nodeRepairConfig?: NodeRepairConfig;
  readonly warmPoolConfig?: WarmPoolConfig;
  readonly clientRequestToken?: string;
};

export const UpdateNodegroupConfigRequest = Schema.Struct({
  clusterName: Schema.String,
  nodegroupName: Schema.String,
  labels: Schema.optionalKey(optionalRestJsonMember(UpdateLabelsPayload)),
  taints: Schema.optionalKey(optionalRestJsonMember(UpdateTaintsPayload)),
  scalingConfig: Schema.optionalKey(
    optionalRestJsonMember(NodegroupScalingConfig),
  ),
  updateConfig: Schema.optionalKey(
    optionalRestJsonMember(NodegroupUpdateConfig),
  ),
  nodeRepairConfig: Schema.optionalKey(
    optionalRestJsonMember(NodeRepairConfig),
  ),
  warmPoolConfig: Schema.optionalKey(optionalRestJsonMember(WarmPoolConfig)),
  clientRequestToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type UpdateNodegroupConfigResponseContent = { readonly update?: Update };

export const UpdateNodegroupConfigResponseContent = Schema.Struct({
  update: Schema.optionalKey(optionalRestJsonMember(Update)),
});

export type UpdateNodegroupVersionRequest = {
  readonly clusterName: string;
  readonly nodegroupName: string;
  readonly version?: string;
  readonly releaseVersion?: string;
  readonly launchTemplate?: LaunchTemplateSpecification;
  readonly force?: boolean;
  readonly clientRequestToken?: string;
};

export const UpdateNodegroupVersionRequest = Schema.Struct({
  clusterName: Schema.String,
  nodegroupName: Schema.String,
  version: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  releaseVersion: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  launchTemplate: Schema.optionalKey(
    optionalRestJsonMember(LaunchTemplateSpecification),
  ),
  force: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
  clientRequestToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type UpdateNodegroupVersionResponseContent = {
  readonly update?: Update;
};

export const UpdateNodegroupVersionResponseContent = Schema.Struct({
  update: Schema.optionalKey(optionalRestJsonMember(Update)),
});

export type UpdatePodIdentityAssociationRequest = {
  readonly clusterName: string;
  readonly associationId: string;
  readonly roleArn?: string;
  readonly clientRequestToken?: string;
  readonly disableSessionTags?: boolean;
  readonly targetRoleArn?: string;
  readonly policy?: string;
};

export const UpdatePodIdentityAssociationRequest = Schema.Struct({
  clusterName: Schema.String,
  associationId: Schema.String,
  roleArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  clientRequestToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  disableSessionTags: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean),
  ),
  targetRoleArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  policy: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type UpdatePodIdentityAssociationResponseContent = {
  readonly association?: PodIdentityAssociation;
};

export const UpdatePodIdentityAssociationResponseContent = Schema.Struct({
  association: Schema.optionalKey(
    optionalRestJsonMember(PodIdentityAssociation),
  ),
});
