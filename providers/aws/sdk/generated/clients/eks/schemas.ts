// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  isGreaterThanOrEqualTo,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMaxProperties,
  isMinCodePoints,
  isMinLength,
  isMinProperties,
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
  isPattern(new globalThis.RegExp("^[0-9A-Za-z][A-Za-z0-9\\-_]*$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9]([a-z0-9-]*[a-z0-9])?$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z][a-z0-9]*$", "u")),
);

export const ActivateCertificateAuthorityRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      clusterName: Schema_String,
      certificateAuthorityId: Schema_String,
      clientRequestToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ActivateCertificateAuthorityRequest =
  typeof ActivateCertificateAuthorityRequest.Type;

export const InvalidParameterException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clusterName: optionalKey(optionalRestJsonMember(Schema_String)),
    nodegroupName: optionalKey(optionalRestJsonMember(Schema_String)),
    fargateProfileName: optionalKey(optionalRestJsonMember(Schema_String)),
    addonName: optionalKey(optionalRestJsonMember(Schema_String)),
    subscriptionId: optionalKey(optionalRestJsonMember(Schema_String)),
    message: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type InvalidParameterException = typeof InvalidParameterException.Type;

export const ResourceNotFoundException = InvalidParameterException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ServerException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clusterName: optionalKey(optionalRestJsonMember(Schema_String)),
    nodegroupName: optionalKey(optionalRestJsonMember(Schema_String)),
    addonName: optionalKey(optionalRestJsonMember(Schema_String)),
    subscriptionId: optionalKey(optionalRestJsonMember(Schema_String)),
    message: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ServerException = typeof ServerException.Type;

export const ServiceUnavailableException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      message: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ServiceUnavailableException =
  typeof ServiceUnavailableException.Type;

export const InvalidRequestException = ServerException;

export type InvalidRequestException = typeof InvalidRequestException.Type;

export const ClientException = ServerException;

export type ClientException = typeof ClientException.Type;

export const ResourceInUseException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clusterName: optionalKey(optionalRestJsonMember(Schema_String)),
    nodegroupName: optionalKey(optionalRestJsonMember(Schema_String)),
    addonName: optionalKey(optionalRestJsonMember(Schema_String)),
    message: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ResourceInUseException = typeof ResourceInUseException.Type;

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clusterName: optionalKey(optionalRestJsonMember(Schema_String)),
    message: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ThrottlingException = typeof ThrottlingException.Type;

export const CancelUpdateRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String,
    updateId: Schema_String,
    clientRequestToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type CancelUpdateRequest = typeof CancelUpdateRequest.Type;

export const InvalidStateException = ThrottlingException;

export type InvalidStateException = typeof InvalidStateException.Type;

export const ResourceLimitExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      clusterName: optionalKey(optionalRestJsonMember(Schema_String)),
      nodegroupName: optionalKey(optionalRestJsonMember(Schema_String)),
      subscriptionId: optionalKey(optionalRestJsonMember(Schema_String)),
      message: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ResourceLimitExceededException =
  typeof ResourceLimitExceededException.Type;

export const AccessDeniedException = ServiceUnavailableException;

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const CreateCertificateAuthorityRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      clusterName: Schema_String,
      clientRequestToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type CreateCertificateAuthorityRequest =
  typeof CreateCertificateAuthorityRequest.Type;

export const UnsupportedAvailabilityZoneException =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      message: optionalKey(optionalRestJsonMember(Schema_String)),
      clusterName: optionalKey(optionalRestJsonMember(Schema_String)),
      nodegroupName: optionalKey(optionalRestJsonMember(Schema_String)),
      validZones: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
    }),
  );

export type UnsupportedAvailabilityZoneException =
  typeof UnsupportedAvailabilityZoneException.Type;

export const DeleteAccessEntryRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clusterName: Schema_String,
    principalArn: Schema_String,
  }),
);

export type DeleteAccessEntryRequest = typeof DeleteAccessEntryRequest.Type;

export const DeleteAddonRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clusterName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(100),
      schemaPattern,
    ),
    addonName: Schema_String,
    preserve: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }),
);

export type DeleteAddonRequest = typeof DeleteAddonRequest.Type;

export const DeleteCapabilityRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clusterName: Schema_String,
    capabilityName: Schema_String,
  }),
);

export type DeleteCapabilityRequest = typeof DeleteCapabilityRequest.Type;

export const DeleteCertificateAuthorityRequest =
  ActivateCertificateAuthorityRequest;

export type DeleteCertificateAuthorityRequest =
  typeof DeleteCertificateAuthorityRequest.Type;

export const DeleteClusterRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String,
  }),
);

export type DeleteClusterRequest = typeof DeleteClusterRequest.Type;

export const DeleteEksAnywhereSubscriptionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: Schema_String,
    }),
  );

export type DeleteEksAnywhereSubscriptionRequest =
  typeof DeleteEksAnywhereSubscriptionRequest.Type;

export const DeleteFargateProfileRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      clusterName: Schema_String,
      fargateProfileName: Schema_String,
    }),
);

export type DeleteFargateProfileRequest =
  typeof DeleteFargateProfileRequest.Type;

export const DeleteNodegroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clusterName: Schema_String,
    nodegroupName: Schema_String,
  }),
);

export type DeleteNodegroupRequest = typeof DeleteNodegroupRequest.Type;

export const DeletePodIdentityAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      clusterName: Schema_String,
      associationId: Schema_String,
    }),
  );

export type DeletePodIdentityAssociationRequest =
  typeof DeletePodIdentityAssociationRequest.Type;

export const DeregisterClusterRequest = DeleteClusterRequest;

export type DeregisterClusterRequest = typeof DeregisterClusterRequest.Type;

export const DescribeAccessEntryRequest = DeleteAccessEntryRequest;

export type DescribeAccessEntryRequest = typeof DescribeAccessEntryRequest.Type;

export const DescribeAddonRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clusterName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(100),
      schemaPattern,
    ),
    addonName: Schema_String,
  }),
);

export type DescribeAddonRequest = typeof DescribeAddonRequest.Type;

export const DescribeAddonConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      addonName: Schema_String,
      addonVersion: Schema_String,
    }),
  );

export type DescribeAddonConfigurationRequest =
  typeof DescribeAddonConfigurationRequest.Type;

export const DescribeAddonVersionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      kubernetesVersion: optionalKey(optionalRestJsonMember(Schema_String)),
      maxResults: optionalKey(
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
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      addonName: optionalKey(optionalRestJsonMember(Schema_String)),
      types: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
      publishers: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      owners: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
    }),
);

export type DescribeAddonVersionsRequest =
  typeof DescribeAddonVersionsRequest.Type;

export const DescribeCapabilityRequest = DeleteCapabilityRequest;

export type DescribeCapabilityRequest = typeof DescribeCapabilityRequest.Type;

export const DescribeCertificateAuthorityRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      clusterName: Schema_String,
      certificateAuthorityId: Schema_String,
    }),
  );

export type DescribeCertificateAuthorityRequest =
  typeof DescribeCertificateAuthorityRequest.Type;

export const DescribeClusterRequest = DeleteClusterRequest;

export type DescribeClusterRequest = typeof DescribeClusterRequest.Type;

export const DescribeEksAnywhereSubscriptionRequest =
  DeleteEksAnywhereSubscriptionRequest;

export type DescribeEksAnywhereSubscriptionRequest =
  typeof DescribeEksAnywhereSubscriptionRequest.Type;

export const DescribeFargateProfileRequest = DeleteFargateProfileRequest;

export type DescribeFargateProfileRequest =
  typeof DescribeFargateProfileRequest.Type;

export const DescribeInsightRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clusterName: Schema_String,
    id: Schema_String,
  }),
);

export type DescribeInsightRequest = typeof DescribeInsightRequest.Type;

export const DescribeInsightsRefreshRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      clusterName: Schema_String,
    }),
);

export type DescribeInsightsRefreshRequest =
  typeof DescribeInsightsRefreshRequest.Type;

export const DescribeNodegroupRequest = DeleteNodegroupRequest;

export type DescribeNodegroupRequest = typeof DescribeNodegroupRequest.Type;

export const DescribePodIdentityAssociationRequest =
  DeletePodIdentityAssociationRequest;

export type DescribePodIdentityAssociationRequest =
  typeof DescribePodIdentityAssociationRequest.Type;

export const DescribeUpdateRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String,
    updateId: Schema_String,
    nodegroupName: optionalKey(optionalRestJsonMember(Schema_String)),
    addonName: optionalKey(optionalRestJsonMember(Schema_String)),
    capabilityName: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type DescribeUpdateRequest = typeof DescribeUpdateRequest.Type;

export const DisassociateAccessPolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      clusterName: Schema_String,
      principalArn: Schema_String,
      policyArn: Schema_String,
    }),
);

export type DisassociateAccessPolicyRequest =
  typeof DisassociateAccessPolicyRequest.Type;

export const ListAccessEntriesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clusterName: Schema_String,
    associatedPolicyArn: optionalKey(optionalRestJsonMember(Schema_String)),
    maxResults: optionalKey(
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
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListAccessEntriesRequest = typeof ListAccessEntriesRequest.Type;

export const ListAccessEntriesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      accessEntries: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListAccessEntriesResponseContent =
  typeof ListAccessEntriesResponseContent.Type;

export const ListAccessPoliciesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    maxResults: optionalKey(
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
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListAccessPoliciesRequest = typeof ListAccessPoliciesRequest.Type;

export const ListAddonsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clusterName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(100),
      schemaPattern,
    ),
    maxResults: optionalKey(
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
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListAddonsRequest = typeof ListAddonsRequest.Type;

export const ListAddonsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    addons: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListAddonsResponseContent = typeof ListAddonsResponseContent.Type;

export const ListAssociatedAccessPoliciesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      clusterName: Schema_String,
      principalArn: Schema_String,
      maxResults: optionalKey(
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
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListAssociatedAccessPoliciesRequest =
  typeof ListAssociatedAccessPoliciesRequest.Type;

export const ListCapabilitiesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clusterName: Schema_String,
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    maxResults: optionalKey(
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
  }),
);

export type ListCapabilitiesRequest = typeof ListCapabilitiesRequest.Type;

export const ListCertificateAuthoritiesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      clusterName: Schema_String,
      maxResults: optionalKey(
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
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListCertificateAuthoritiesRequest =
  typeof ListCertificateAuthoritiesRequest.Type;

export const ListClustersRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    maxResults: optionalKey(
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
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    include: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
  }),
);

export type ListClustersRequest = typeof ListClustersRequest.Type;

export const ListClustersResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      clusters: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListClustersResponseContent =
  typeof ListClustersResponseContent.Type;

export const ListFargateProfilesRequest = ListCertificateAuthoritiesRequest;

export type ListFargateProfilesRequest = typeof ListFargateProfilesRequest.Type;

export const ListFargateProfilesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      fargateProfileNames: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListFargateProfilesResponseContent =
  typeof ListFargateProfilesResponseContent.Type;

export const ListIdentityProviderConfigsRequest =
  ListCertificateAuthoritiesRequest;

export type ListIdentityProviderConfigsRequest =
  typeof ListIdentityProviderConfigsRequest.Type;

export const ListNodegroupsRequest = ListCertificateAuthoritiesRequest;

export type ListNodegroupsRequest = typeof ListNodegroupsRequest.Type;

export const ListNodegroupsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      nodegroups: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListNodegroupsResponseContent =
  typeof ListNodegroupsResponseContent.Type;

export const ListPodIdentityAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      clusterName: Schema_String,
      namespace: optionalKey(optionalRestJsonMember(Schema_String)),
      serviceAccount: optionalKey(optionalRestJsonMember(Schema_String)),
      maxResults: optionalKey(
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
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListPodIdentityAssociationsRequest =
  typeof ListPodIdentityAssociationsRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const BadRequestException = ServiceUnavailableException;

export type BadRequestException = typeof BadRequestException.Type;

export const NotFoundException = ServiceUnavailableException;

export type NotFoundException = typeof NotFoundException.Type;

export const ListUpdatesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String,
    nodegroupName: optionalKey(optionalRestJsonMember(Schema_String)),
    addonName: optionalKey(optionalRestJsonMember(Schema_String)),
    capabilityName: optionalKey(optionalRestJsonMember(Schema_String)),
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    maxResults: optionalKey(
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
  }),
);

export type ListUpdatesRequest = typeof ListUpdatesRequest.Type;

export const ListUpdatesResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    updateIds: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListUpdatesResponseContent = typeof ListUpdatesResponseContent.Type;

export const ResourcePropagationDelayException = ServiceUnavailableException;

export type ResourcePropagationDelayException =
  typeof ResourcePropagationDelayException.Type;

export const StartInsightsRefreshRequest = DescribeInsightsRefreshRequest;

export type StartInsightsRefreshRequest =
  typeof StartInsightsRefreshRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String,
    tagKeys: Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ).check(isMinLength(1), isMaxLength(50)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateAccessEntryRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clusterName: Schema_String,
    principalArn: Schema_String,
    kubernetesGroups: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    clientRequestToken: optionalKey(optionalRestJsonMember(Schema_String)),
    username: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type UpdateAccessEntryRequest = typeof UpdateAccessEntryRequest.Type;

export const UpdateEksAnywhereSubscriptionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: Schema_String,
      autoRenew: Schema_Boolean.annotate({ default: false }),
      clientRequestToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type UpdateEksAnywhereSubscriptionRequest =
  typeof UpdateEksAnywhereSubscriptionRequest.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
  ).check(
    isMinProperties(1).annotate({ expected: "a value with at least 1 entry" }),
    isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = typeof TagMap.Type;

export const ResolveConflicts = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResolveConflicts" }),
);

export type ResolveConflicts = typeof ResolveConflicts.Type;

export const AddonPodIdentityAssociations = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      serviceAccount: Schema_String,
      roleArn: Schema_String,
    }).annotate({ identifier: "AddonPodIdentityAssociations" }),
);

export type AddonPodIdentityAssociations =
  typeof AddonPodIdentityAssociations.Type;

export const AddonNamespaceConfigRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      namespace: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(63)),
        ),
      ),
    }).annotate({ identifier: "AddonNamespaceConfigRequest" }),
);

export type AddonNamespaceConfigRequest =
  typeof AddonNamespaceConfigRequest.Type;

export const CapabilityType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CapabilityType" }),
);

export type CapabilityType = typeof CapabilityType.Type;

export const CapabilityDeletePropagationPolicy =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "CapabilityDeletePropagationPolicy" }),
  );

export type CapabilityDeletePropagationPolicy =
  typeof CapabilityDeletePropagationPolicy.Type;

export const ZonalShiftConfigRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "ZonalShiftConfigRequest" }),
);

export type ZonalShiftConfigRequest = typeof ZonalShiftConfigRequest.Type;

export const ComputeConfigRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    nodePools: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
    nodeRoleArn: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ComputeConfigRequest" }),
);

export type ComputeConfigRequest = typeof ComputeConfigRequest.Type;

export const EksAnywhereSubscriptionLicenseType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "EksAnywhereSubscriptionLicenseType",
    }),
  );

export type EksAnywhereSubscriptionLicenseType =
  typeof EksAnywhereSubscriptionLicenseType.Type;

export const NodegroupScalingConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    minSize: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    maxSize: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    desiredSize: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "NodegroupScalingConfig" }),
);

export type NodegroupScalingConfig = typeof NodegroupScalingConfig.Type;

export const AMITypes = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AMITypes" }),
);

export type AMITypes = typeof AMITypes.Type;

export const RemoteAccessConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ec2SshKey: optionalKey(optionalRestJsonMember(Schema_String)),
    sourceSecurityGroups: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "RemoteAccessConfig" }),
);

export type RemoteAccessConfig = typeof RemoteAccessConfig.Type;

export const LabelsMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinLength(1), isMaxCodePoints(63)),
  ).check(
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(63)),
    ).annotate({
      identifier: "labelsMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type LabelsMap = typeof LabelsMap.Type;

export const LaunchTemplateSpecification = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      name: optionalKey(optionalRestJsonMember(Schema_String)),
      version: optionalKey(optionalRestJsonMember(Schema_String)),
      id: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "LaunchTemplateSpecification" }),
);

export type LaunchTemplateSpecification =
  typeof LaunchTemplateSpecification.Type;

export const CapacityTypes = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CapacityTypes" }),
);

export type CapacityTypes = typeof CapacityTypes.Type;

export const WorkloadIdentityConfigRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      templateArn: optionalKey(optionalRestJsonMember(Schema_String)),
      providerArn: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "WorkloadIdentityConfigRequest" }),
);

export type WorkloadIdentityConfigRequest =
  typeof WorkloadIdentityConfigRequest.Type;

export const AddonPodIdentityConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      serviceAccount: optionalKey(optionalRestJsonMember(Schema_String)),
      recommendedManagedPolicies: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
    }).annotate({ identifier: "AddonPodIdentityConfiguration" }),
);

export type AddonPodIdentityConfiguration =
  typeof AddonPodIdentityConfiguration.Type;

export const ClusterVersionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ClusterVersionStatus" }),
);

export type ClusterVersionStatus = typeof ClusterVersionStatus.Type;

export const VersionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VersionStatus" }),
);

export type VersionStatus = typeof VersionStatus.Type;

export const IdentityProviderConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: Schema_String,
    name: Schema_String,
  }).annotate({ identifier: "IdentityProviderConfig" }),
);

export type IdentityProviderConfig = typeof IdentityProviderConfig.Type;

export const InsightsRefreshStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InsightsRefreshStatus" }),
);

export type InsightsRefreshStatus = typeof InsightsRefreshStatus.Type;

export const AccessPolicy = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    arn: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "AccessPolicy" }),
);

export type AccessPolicy = typeof AccessPolicy.Type;

export const EksAnywhereSubscriptionStatus = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "EksAnywhereSubscriptionStatus" }),
);

export type EksAnywhereSubscriptionStatus =
  typeof EksAnywhereSubscriptionStatus.Type;

export const PodIdentityAssociationSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      clusterName: optionalKey(optionalRestJsonMember(Schema_String)),
      namespace: optionalKey(optionalRestJsonMember(Schema_String)),
      serviceAccount: optionalKey(optionalRestJsonMember(Schema_String)),
      associationArn: optionalKey(optionalRestJsonMember(Schema_String)),
      associationId: optionalKey(optionalRestJsonMember(Schema_String)),
      ownerArn: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "PodIdentityAssociationSummary" }),
);

export type PodIdentityAssociationSummary =
  typeof PodIdentityAssociationSummary.Type;

export const RollbackConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    timeoutMinutes: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "RollbackConfig" }),
);

export type RollbackConfig = typeof RollbackConfig.Type;

export const UpdateStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "UpdateStatus" }),
);

export type UpdateStatus = typeof UpdateStatus.Type;

export const UpdateType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "UpdateType" }),
);

export type UpdateType = typeof UpdateType.Type;

export const CertificateAuthorityCreatedBy = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "CertificateAuthorityCreatedBy" }),
);

export type CertificateAuthorityCreatedBy =
  typeof CertificateAuthorityCreatedBy.Type;

export const CertificateAuthorityActivatedBy = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "CertificateAuthorityActivatedBy" }),
);

export type CertificateAuthorityActivatedBy =
  typeof CertificateAuthorityActivatedBy.Type;

export const CertificateAuthoritySigningStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "CertificateAuthoritySigningStatus" }),
  );

export type CertificateAuthoritySigningStatus =
  typeof CertificateAuthoritySigningStatus.Type;

export const CertificateAuthorityDistributionStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "CertificateAuthorityDistributionStatus",
    }),
  );

export type CertificateAuthorityDistributionStatus =
  typeof CertificateAuthorityDistributionStatus.Type;

export const AccessScopeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AccessScopeType" }),
);

export type AccessScopeType = typeof AccessScopeType.Type;

export const Provider = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    keyArn: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Provider" }),
);

export type Provider = typeof Provider.Type;

export const RequiredClaimsMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinLength(1), isMaxCodePoints(253)),
  ).check(
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(63)),
    ).annotate({
      identifier: "requiredClaimsMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type RequiredClaimsMap = typeof RequiredClaimsMap.Type;

export const AddonStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AddonStatus" }),
);

export type AddonStatus = typeof AddonStatus.Type;

export const MarketplaceInformation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    productId: optionalKey(optionalRestJsonMember(Schema_String)),
    productUrl: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "MarketplaceInformation" }),
);

export type MarketplaceInformation = typeof MarketplaceInformation.Type;

export const AddonNamespaceConfigResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      namespace: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(63)),
        ),
      ),
    }).annotate({ identifier: "AddonNamespaceConfigResponse" }),
);

export type AddonNamespaceConfigResponse =
  typeof AddonNamespaceConfigResponse.Type;

export const AckConfigRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    enableCrossNamespace: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    disabledServices: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(63),
            schemaPattern_3,
          ),
        ).check(isMinLength(0), isMaxLength(200)),
      ),
    ),
  }).annotate({ identifier: "AckConfigRequest" }),
);

export type AckConfigRequest = typeof AckConfigRequest.Type;

export const CapabilityStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CapabilityStatus" }),
);

export type CapabilityStatus = typeof CapabilityStatus.Type;

export const ControlPlaneEgressModeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ControlPlaneEgressModeType" }),
);

export type ControlPlaneEgressModeType = typeof ControlPlaneEgressModeType.Type;

export const IpFamily = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IpFamily" }),
);

export type IpFamily = typeof IpFamily.Type;

export const AuthenticationMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AuthenticationMode" }),
);

export type AuthenticationMode = typeof AuthenticationMode.Type;

export const SupportType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SupportType" }),
);

export type SupportType = typeof SupportType.Type;

export const RemoteNodeNetwork = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cidrs: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
  }).annotate({ identifier: "RemoteNodeNetwork" }),
);

export type RemoteNodeNetwork = typeof RemoteNodeNetwork.Type;

export const RemotePodNetwork = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cidrs: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
  }).annotate({ identifier: "RemotePodNetwork" }),
);

export type RemotePodNetwork = typeof RemotePodNetwork.Type;

export const BlockStorage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "BlockStorage" }),
);

export type BlockStorage = typeof BlockStorage.Type;

export const ProvisionedControlPlaneTier = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "ProvisionedControlPlaneTier" }),
);

export type ProvisionedControlPlaneTier =
  typeof ProvisionedControlPlaneTier.Type;

export const ServiceNodePortRange = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    minPort: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    maxPort: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ServiceNodePortRange" }),
);

export type ServiceNodePortRange = typeof ServiceNodePortRange.Type;

export const PodGcControllerConfigRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      terminatedPodGcThreshold: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(1000000).annotate({
              expected: "a value less than or equal to 1000000",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "PodGcControllerConfigRequest" }),
);

export type PodGcControllerConfigRequest =
  typeof PodGcControllerConfigRequest.Type;

export const HorizontalPodAutoscalerControllerConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      horizontalPodAutoscalerSyncPeriod: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }).annotate({
      identifier: "HorizontalPodAutoscalerControllerConfigRequest",
    }),
  );

export type HorizontalPodAutoscalerControllerConfigRequest =
  typeof HorizontalPodAutoscalerControllerConfigRequest.Type;

export const ClusterStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ClusterStatus" }),
);

export type ClusterStatus = typeof ClusterStatus.Type;

export const ConnectorConfigResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    activationId: optionalKey(optionalRestJsonMember(Schema_String)),
    activationCode: optionalKey(optionalRestJsonMember(Schema_String)),
    activationExpiry: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    provider: optionalKey(optionalRestJsonMember(Schema_String)),
    roleArn: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ConnectorConfigResponse" }),
);

export type ConnectorConfigResponse = typeof ConnectorConfigResponse.Type;

export const ZonalShiftConfigResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "ZonalShiftConfigResponse" }),
);

export type ZonalShiftConfigResponse = typeof ZonalShiftConfigResponse.Type;

export const ComputeConfigResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    nodePools: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
    nodeRoleArn: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ComputeConfigResponse" }),
);

export type ComputeConfigResponse = typeof ComputeConfigResponse.Type;

export const EksAnywhereSubscriptionTermUnit = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "EksAnywhereSubscriptionTermUnit" }),
);

export type EksAnywhereSubscriptionTermUnit =
  typeof EksAnywhereSubscriptionTermUnit.Type;

export const License = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(optionalRestJsonMember(Schema_String)),
    token: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "License" }),
);

export type License = typeof License.Type;

export const FargateProfileLabel = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "FargateProfileLabel",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type FargateProfileLabel = typeof FargateProfileLabel.Type;

export const FargateProfileStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FargateProfileStatus" }),
);

export type FargateProfileStatus = typeof FargateProfileStatus.Type;

export const TaintEffect = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TaintEffect" }),
);

export type TaintEffect = typeof TaintEffect.Type;

export const NodegroupUpdateStrategies = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NodegroupUpdateStrategies" }),
);

export type NodegroupUpdateStrategies = typeof NodegroupUpdateStrategies.Type;

export const WarmPoolState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "WarmPoolState" }),
);

export type WarmPoolState = typeof WarmPoolState.Type;

export const NodegroupStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NodegroupStatus" }),
);

export type NodegroupStatus = typeof NodegroupStatus.Type;

export const WorkloadIdentityConfigResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      templateArn: optionalKey(optionalRestJsonMember(Schema_String)),
      providerArn: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "WorkloadIdentityConfigResponse" }),
);

export type WorkloadIdentityConfigResponse =
  typeof WorkloadIdentityConfigResponse.Type;

export const CertificateAuthorityValidity = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      notBefore: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      notAfter: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }).annotate({ identifier: "CertificateAuthorityValidity" }),
);

export type CertificateAuthorityValidity =
  typeof CertificateAuthorityValidity.Type;

export const CertificateAuthorityScheduledEvents =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      firstAutoActivation: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      finalAutoActivation: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }).annotate({ identifier: "CertificateAuthorityScheduledEvents" }),
  );

export type CertificateAuthorityScheduledEvents =
  typeof CertificateAuthorityScheduledEvents.Type;

export const Category = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Category" }),
);

export type Category = typeof Category.Type;

export const AdditionalInfoMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "AdditionalInfoMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type AdditionalInfoMap = typeof AdditionalInfoMap.Type;

export const InsightStatusValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InsightStatusValue" }),
);

export type InsightStatusValue = typeof InsightStatusValue.Type;

export const ConnectorConfigProvider = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConnectorConfigProvider" }),
);

export type ConnectorConfigProvider = typeof ConnectorConfigProvider.Type;

export const UpdateAckConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    enableCrossNamespace: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    disabledServices: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(63),
            schemaPattern_3,
          ),
        ).check(isMinLength(0), isMaxLength(200)),
      ),
    ),
  }).annotate({ identifier: "UpdateAckConfig" }),
);

export type UpdateAckConfig = typeof UpdateAckConfig.Type;

export const UpdateParamType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "UpdateParamType" }),
);

export type UpdateParamType = typeof UpdateParamType.Type;

export const ErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ErrorCode" }),
);

export type ErrorCode = typeof ErrorCode.Type;

export const CancellationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CancellationStatus" }),
);

export type CancellationStatus = typeof CancellationStatus.Type;

export const ArgoCdAwsIdcConfigRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    idcInstanceArn: Schema_String,
    idcRegion: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ArgoCdAwsIdcConfigRequest" }),
);

export type ArgoCdAwsIdcConfigRequest = typeof ArgoCdAwsIdcConfigRequest.Type;

export const ArgoCdNetworkAccessConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      vpceIds: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
    }).annotate({ identifier: "ArgoCdNetworkAccessConfigRequest" }),
  );

export type ArgoCdNetworkAccessConfigRequest =
  typeof ArgoCdNetworkAccessConfigRequest.Type;

export const AckConfigResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    enableCrossNamespace: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    disabledServices: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(63),
            schemaPattern_3,
          ),
        ).check(isMinLength(0), isMaxLength(200)),
      ),
    ),
  }).annotate({ identifier: "AckConfigResponse" }),
);

export type AckConfigResponse = typeof AckConfigResponse.Type;

export const LogType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LogType" }),
);

export type LogType = typeof LogType.Type;

export const SpreadLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SpreadLevel" }),
);

export type SpreadLevel = typeof SpreadLevel.Type;

export const OIDC = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    issuer: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "OIDC" }),
);

export type OIDC = typeof OIDC.Type;

export const PodGcControllerConfigResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      terminatedPodGcThreshold: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(1000000).annotate({
              expected: "a value less than or equal to 1000000",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "PodGcControllerConfigResponse" }),
);

export type PodGcControllerConfigResponse =
  typeof PodGcControllerConfigResponse.Type;

export const HorizontalPodAutoscalerControllerConfigResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      horizontalPodAutoscalerSyncPeriod: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }).annotate({
      identifier: "HorizontalPodAutoscalerControllerConfigResponse",
    }),
  );

export type HorizontalPodAutoscalerControllerConfigResponse =
  typeof HorizontalPodAutoscalerControllerConfigResponse.Type;

export const RepairAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RepairAction" }),
);

export type RepairAction = typeof RepairAction.Type;

export const AutoScalingGroup = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "AutoScalingGroup" }),
);

export type AutoScalingGroup = typeof AutoScalingGroup.Type;

export const Compatibility = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clusterVersion: optionalKey(optionalRestJsonMember(Schema_String)),
    platformVersions: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    defaultVersion: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "Compatibility" }),
);

export type Compatibility = typeof Compatibility.Type;

export const ConfigStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "configStatus" }),
);

export type ConfigStatus = typeof ConfigStatus.Type;

export const AddonCompatibilityDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    compatibleVersions: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "AddonCompatibilityDetail" }),
);

export type AddonCompatibilityDetail = typeof AddonCompatibilityDetail.Type;

export const AddonIssueCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AddonIssueCode" }),
);

export type AddonIssueCode = typeof AddonIssueCode.Type;

export const ArgoCdRole = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ArgoCdRole" }),
);

export type ArgoCdRole = typeof ArgoCdRole.Type;

export const ArgoCdAwsIdcConfigResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    idcInstanceArn: optionalKey(optionalRestJsonMember(Schema_String)),
    idcRegion: optionalKey(optionalRestJsonMember(Schema_String)),
    idcManagedApplicationArn: optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }).annotate({ identifier: "ArgoCdAwsIdcConfigResponse" }),
);

export type ArgoCdAwsIdcConfigResponse = typeof ArgoCdAwsIdcConfigResponse.Type;

export const ArgoCdNetworkAccessConfigResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      vpceIds: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
    }).annotate({ identifier: "ArgoCdNetworkAccessConfigResponse" }),
  );

export type ArgoCdNetworkAccessConfigResponse =
  typeof ArgoCdNetworkAccessConfigResponse.Type;

export const CapabilityIssueCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CapabilityIssueCode" }),
);

export type CapabilityIssueCode = typeof CapabilityIssueCode.Type;

export const CrdManagementConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    managed: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "CrdManagementConfiguration" }),
);

export type CrdManagementConfiguration = typeof CrdManagementConfiguration.Type;

export const ScoringStrategyType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ScoringStrategyType" }),
);

export type ScoringStrategyType = typeof ScoringStrategyType.Type;

export const ResourceWeight = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(253)),
      ),
    ),
    weight: optionalKey(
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
  }).annotate({ identifier: "ResourceWeight" }),
);

export type ResourceWeight = typeof ResourceWeight.Type;

export const ClusterIssueCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ClusterIssueCode" }),
);

export type ClusterIssueCode = typeof ClusterIssueCode.Type;

export const FargateProfileIssueCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FargateProfileIssueCode" }),
);

export type FargateProfileIssueCode = typeof FargateProfileIssueCode.Type;

export const NodegroupIssueCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NodegroupIssueCode" }),
);

export type NodegroupIssueCode = typeof NodegroupIssueCode.Type;

export const ClientStat = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    userAgent: optionalKey(optionalRestJsonMember(Schema_String)),
    numberOfRequestsLast30Days: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    lastRequestTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ClientStat" }),
);

export type ClientStat = typeof ClientStat.Type;

export const SsoIdentityType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SsoIdentityType" }),
);

export type SsoIdentityType = typeof SsoIdentityType.Type;

export const DurationConstraints = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    min: optionalKey(optionalRestJsonMember(Schema_String)),
    max: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "DurationConstraints" }),
);

export type DurationConstraints = typeof DurationConstraints.Type;

export const IntegerRangeConstraint = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    min: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    max: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "IntegerRangeConstraint" }),
);

export type IntegerRangeConstraint = typeof IntegerRangeConstraint.Type;

export const IntegerConstraints = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    min: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    max: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "IntegerConstraints" }),
);

export type IntegerConstraints = typeof IntegerConstraints.Type;

export const AllowedValuesConstraint = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    allowedValues: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(20)),
      ),
    ),
  }).annotate({ identifier: "AllowedValuesConstraint" }),
);

export type AllowedValuesConstraint = typeof AllowedValuesConstraint.Type;

export const CreateAccessEntryRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clusterName: Schema_String,
    principalArn: Schema_String,
    kubernetesGroups: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
    clientRequestToken: optionalKey(optionalRestJsonMember(Schema_String)),
    username: optionalKey(optionalRestJsonMember(Schema_String)),
    type: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type CreateAccessEntryRequest = typeof CreateAccessEntryRequest.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String,
    tags: TagMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const AccessEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clusterName: optionalKey(optionalRestJsonMember(Schema_String)),
    principalArn: optionalKey(optionalRestJsonMember(Schema_String)),
    kubernetesGroups: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    accessEntryArn: optionalKey(optionalRestJsonMember(Schema_String)),
    createdAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    modifiedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
    username: optionalKey(optionalRestJsonMember(Schema_String)),
    type: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "AccessEntry" }),
);

export type AccessEntry = typeof AccessEntry.Type;

export const UpdateAddonRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clusterName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(100),
      schemaPattern,
    ),
    addonName: Schema_String,
    addonVersion: optionalKey(optionalRestJsonMember(Schema_String)),
    serviceAccountRoleArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
    resolveConflicts: optionalKey(optionalRestJsonMember(ResolveConflicts)),
    clientRequestToken: optionalKey(optionalRestJsonMember(Schema_String)),
    configurationValues: optionalKey(optionalRestJsonMember(Schema_String)),
    podIdentityAssociations: optionalKey(
      optionalRestJsonMember(Schema_Array(AddonPodIdentityAssociations)),
    ),
  }),
);

export type UpdateAddonRequest = typeof UpdateAddonRequest.Type;

export const CreateAddonRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clusterName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(100),
      schemaPattern,
    ),
    addonName: Schema_String,
    addonVersion: optionalKey(optionalRestJsonMember(Schema_String)),
    serviceAccountRoleArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
    resolveConflicts: optionalKey(optionalRestJsonMember(ResolveConflicts)),
    clientRequestToken: optionalKey(optionalRestJsonMember(Schema_String)),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
    configurationValues: optionalKey(optionalRestJsonMember(Schema_String)),
    podIdentityAssociations: optionalKey(
      optionalRestJsonMember(Schema_Array(AddonPodIdentityAssociations)),
    ),
    namespaceConfig: optionalKey(
      optionalRestJsonMember(AddonNamespaceConfigRequest),
    ),
  }),
);

export type CreateAddonRequest = typeof CreateAddonRequest.Type;

export const UpdateLabelsPayload = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    addOrUpdateLabels: optionalKey(optionalRestJsonMember(LabelsMap)),
    removeLabels: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "UpdateLabelsPayload" }),
);

export type UpdateLabelsPayload = typeof UpdateLabelsPayload.Type;

export const UpdateNodegroupVersionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      clusterName: Schema_String,
      nodegroupName: Schema_String,
      version: optionalKey(optionalRestJsonMember(Schema_String)),
      releaseVersion: optionalKey(optionalRestJsonMember(Schema_String)),
      launchTemplate: optionalKey(
        optionalRestJsonMember(LaunchTemplateSpecification),
      ),
      force: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      clientRequestToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type UpdateNodegroupVersionRequest =
  typeof UpdateNodegroupVersionRequest.Type;

export const CreatePodIdentityAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      clusterName: Schema_String,
      namespace: Schema_String,
      serviceAccount: Schema_String,
      roleArn: Schema_String,
      clientRequestToken: optionalKey(optionalRestJsonMember(Schema_String)),
      tags: optionalKey(optionalRestJsonMember(TagMap)),
      disableSessionTags: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      targetRoleArn: optionalKey(optionalRestJsonMember(Schema_String)),
      policy: optionalKey(optionalRestJsonMember(Schema_String)),
      workloadIdentityConfig: optionalKey(
        optionalRestJsonMember(WorkloadIdentityConfigRequest),
      ),
    }),
  );

export type CreatePodIdentityAssociationRequest =
  typeof CreatePodIdentityAssociationRequest.Type;

export const UpdatePodIdentityAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      clusterName: Schema_String,
      associationId: Schema_String,
      roleArn: optionalKey(optionalRestJsonMember(Schema_String)),
      clientRequestToken: optionalKey(optionalRestJsonMember(Schema_String)),
      disableSessionTags: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      targetRoleArn: optionalKey(optionalRestJsonMember(Schema_String)),
      policy: optionalKey(optionalRestJsonMember(Schema_String)),
      workloadIdentityConfig: optionalKey(
        optionalRestJsonMember(WorkloadIdentityConfigRequest),
      ),
    }),
  );

export type UpdatePodIdentityAssociationRequest =
  typeof UpdatePodIdentityAssociationRequest.Type;

export const DescribeAddonConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      addonName: optionalKey(optionalRestJsonMember(Schema_String)),
      addonVersion: optionalKey(optionalRestJsonMember(Schema_String)),
      configurationSchema: optionalKey(optionalRestJsonMember(Schema_String)),
      podIdentityConfiguration: optionalKey(
        optionalRestJsonMember(Schema_Array(AddonPodIdentityConfiguration)),
      ),
    }),
  );

export type DescribeAddonConfigurationResponseContent =
  typeof DescribeAddonConfigurationResponseContent.Type;

export const DescribeClusterVersionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      clusterType: optionalKey(optionalRestJsonMember(Schema_String)),
      maxResults: optionalKey(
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
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      defaultOnly: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      includeAll: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      clusterVersions: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      status: optionalKey(optionalRestJsonMember(ClusterVersionStatus)),
      versionStatus: optionalKey(optionalRestJsonMember(VersionStatus)),
    }),
);

export type DescribeClusterVersionsRequest =
  typeof DescribeClusterVersionsRequest.Type;

export const DescribeIdentityProviderConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      clusterName: Schema_String,
      identityProviderConfig: IdentityProviderConfig,
    }),
  );

export type DescribeIdentityProviderConfigRequest =
  typeof DescribeIdentityProviderConfigRequest.Type;

export const DisassociateIdentityProviderConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      clusterName: Schema_String,
      identityProviderConfig: IdentityProviderConfig,
      clientRequestToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DisassociateIdentityProviderConfigRequest =
  typeof DisassociateIdentityProviderConfigRequest.Type;

export const ListIdentityProviderConfigsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      identityProviderConfigs: optionalKey(
        optionalRestJsonMember(Schema_Array(IdentityProviderConfig)),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListIdentityProviderConfigsResponseContent =
  typeof ListIdentityProviderConfigsResponseContent.Type;

export const DescribeInsightsRefreshResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      message: optionalKey(optionalRestJsonMember(Schema_String)),
      status: optionalKey(optionalRestJsonMember(InsightsRefreshStatus)),
      startedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      endedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type DescribeInsightsRefreshResponseContent =
  typeof DescribeInsightsRefreshResponseContent.Type;

export const StartInsightsRefreshResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      message: optionalKey(optionalRestJsonMember(Schema_String)),
      status: optionalKey(optionalRestJsonMember(InsightsRefreshStatus)),
    }),
  );

export type StartInsightsRefreshResponseContent =
  typeof StartInsightsRefreshResponseContent.Type;

export const ListAccessPoliciesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      accessPolicies: optionalKey(
        optionalRestJsonMember(Schema_Array(AccessPolicy)),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListAccessPoliciesResponseContent =
  typeof ListAccessPoliciesResponseContent.Type;

export const ListEksAnywhereSubscriptionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      maxResults: optionalKey(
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
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      includeStatus: optionalKey(
        optionalRestJsonMember(Schema_Array(EksAnywhereSubscriptionStatus)),
      ),
    }),
  );

export type ListEksAnywhereSubscriptionsRequest =
  typeof ListEksAnywhereSubscriptionsRequest.Type;

export const ListPodIdentityAssociationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      associations: optionalKey(
        optionalRestJsonMember(Schema_Array(PodIdentityAssociationSummary)),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListPodIdentityAssociationsResponseContent =
  typeof ListPodIdentityAssociationsResponseContent.Type;

export const UpdateClusterVersionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      name: Schema_String,
      version: Schema_String,
      clientRequestToken: optionalKey(optionalRestJsonMember(Schema_String)),
      force: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      rollbackConfig: optionalKey(optionalRestJsonMember(RollbackConfig)),
    }),
);

export type UpdateClusterVersionRequest =
  typeof UpdateClusterVersionRequest.Type;

export const ActiveCertificateAuthority = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(optionalRestJsonMember(Schema_String)),
    activatedBy: optionalKey(
      optionalRestJsonMember(CertificateAuthorityActivatedBy),
    ),
  }).annotate({ identifier: "ActiveCertificateAuthority" }),
);

export type ActiveCertificateAuthority = typeof ActiveCertificateAuthority.Type;

export const CertificateAuthoritySummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      id: optionalKey(optionalRestJsonMember(Schema_String)),
      createdAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      createdBy: optionalKey(
        optionalRestJsonMember(CertificateAuthorityCreatedBy),
      ),
      activatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      activatedBy: optionalKey(
        optionalRestJsonMember(CertificateAuthorityActivatedBy),
      ),
      signingStatus: optionalKey(
        optionalRestJsonMember(CertificateAuthoritySigningStatus),
      ),
      distributionStatus: optionalKey(
        optionalRestJsonMember(CertificateAuthorityDistributionStatus),
      ),
    }).annotate({ identifier: "CertificateAuthoritySummary" }),
);

export type CertificateAuthoritySummary =
  typeof CertificateAuthoritySummary.Type;

export const AccessScope = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: optionalKey(optionalRestJsonMember(AccessScopeType)),
    namespaces: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "AccessScope" }),
);

export type AccessScope = typeof AccessScope.Type;

export const EncryptionConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resources: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
    provider: optionalKey(optionalRestJsonMember(Provider)),
  }).annotate({ identifier: "EncryptionConfig" }),
);

export type EncryptionConfig = typeof EncryptionConfig.Type;

export const OidcIdentityProviderConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      identityProviderConfigName: Schema_String,
      issuerUrl: Schema_String,
      clientId: Schema_String,
      usernameClaim: optionalKey(optionalRestJsonMember(Schema_String)),
      usernamePrefix: optionalKey(optionalRestJsonMember(Schema_String)),
      groupsClaim: optionalKey(optionalRestJsonMember(Schema_String)),
      groupsPrefix: optionalKey(optionalRestJsonMember(Schema_String)),
      requiredClaims: optionalKey(optionalRestJsonMember(RequiredClaimsMap)),
    }).annotate({ identifier: "OidcIdentityProviderConfigRequest" }),
  );

export type OidcIdentityProviderConfigRequest =
  typeof OidcIdentityProviderConfigRequest.Type;

export const CapabilitySummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    capabilityName: optionalKey(optionalRestJsonMember(Schema_String)),
    arn: optionalKey(optionalRestJsonMember(Schema_String)),
    type: optionalKey(optionalRestJsonMember(CapabilityType)),
    status: optionalKey(optionalRestJsonMember(CapabilityStatus)),
    version: optionalKey(optionalRestJsonMember(Schema_String)),
    createdAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    modifiedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "CapabilitySummary" }),
);

export type CapabilitySummary = typeof CapabilitySummary.Type;

export const VpcConfigRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    subnetIds: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
    securityGroupIds: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    endpointPublicAccess: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    endpointPrivateAccess: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    publicAccessCidrs: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    controlPlaneEgressMode: optionalKey(
      optionalRestJsonMember(ControlPlaneEgressModeType),
    ),
  }).annotate({ identifier: "VpcConfigRequest" }),
);

export type VpcConfigRequest = typeof VpcConfigRequest.Type;

export const VpcConfigResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    subnetIds: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
    securityGroupIds: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    clusterSecurityGroupId: optionalKey(optionalRestJsonMember(Schema_String)),
    vpcId: optionalKey(optionalRestJsonMember(Schema_String)),
    endpointPublicAccess: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    endpointPrivateAccess: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    publicAccessCidrs: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    controlPlaneEgressMode: optionalKey(
      optionalRestJsonMember(ControlPlaneEgressModeType),
    ),
  }).annotate({ identifier: "VpcConfigResponse" }),
);

export type VpcConfigResponse = typeof VpcConfigResponse.Type;

export const CreateAccessConfigRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bootstrapClusterCreatorAdminPermissions: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    authenticationMode: optionalKey(optionalRestJsonMember(AuthenticationMode)),
  }).annotate({ identifier: "CreateAccessConfigRequest" }),
);

export type CreateAccessConfigRequest = typeof CreateAccessConfigRequest.Type;

export const UpdateAccessConfigRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    authenticationMode: optionalKey(optionalRestJsonMember(AuthenticationMode)),
  }).annotate({ identifier: "UpdateAccessConfigRequest" }),
);

export type UpdateAccessConfigRequest = typeof UpdateAccessConfigRequest.Type;

export const AccessConfigResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bootstrapClusterCreatorAdminPermissions: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    authenticationMode: optionalKey(optionalRestJsonMember(AuthenticationMode)),
  }).annotate({ identifier: "AccessConfigResponse" }),
);

export type AccessConfigResponse = typeof AccessConfigResponse.Type;

export const UpgradePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    supportType: optionalKey(optionalRestJsonMember(SupportType)),
  }).annotate({ identifier: "UpgradePolicyRequest" }),
);

export type UpgradePolicyRequest = typeof UpgradePolicyRequest.Type;

export const UpgradePolicyResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    supportType: optionalKey(optionalRestJsonMember(SupportType)),
  }).annotate({ identifier: "UpgradePolicyResponse" }),
);

export type UpgradePolicyResponse = typeof UpgradePolicyResponse.Type;

export const RemoteNetworkConfigRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    remoteNodeNetworks: optionalKey(
      optionalRestJsonMember(
        Schema_Array(RemoteNodeNetwork).check(isMinLength(0), isMaxLength(1)),
      ),
    ),
    remotePodNetworks: optionalKey(
      optionalRestJsonMember(
        Schema_Array(RemotePodNetwork).check(isMinLength(0), isMaxLength(1)),
      ),
    ),
  }).annotate({ identifier: "RemoteNetworkConfigRequest" }),
);

export type RemoteNetworkConfigRequest = typeof RemoteNetworkConfigRequest.Type;

export const RemoteNetworkConfigResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      remoteNodeNetworks: optionalKey(
        optionalRestJsonMember(
          Schema_Array(RemoteNodeNetwork).check(isMinLength(0), isMaxLength(1)),
        ),
      ),
      remotePodNetworks: optionalKey(
        optionalRestJsonMember(
          Schema_Array(RemotePodNetwork).check(isMinLength(0), isMaxLength(1)),
        ),
      ),
    }).annotate({ identifier: "RemoteNetworkConfigResponse" }),
);

export type RemoteNetworkConfigResponse =
  typeof RemoteNetworkConfigResponse.Type;

export const StorageConfigRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    blockStorage: optionalKey(optionalRestJsonMember(BlockStorage)),
  }).annotate({ identifier: "StorageConfigRequest" }),
);

export type StorageConfigRequest = typeof StorageConfigRequest.Type;

export const StorageConfigResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    blockStorage: optionalKey(optionalRestJsonMember(BlockStorage)),
  }).annotate({ identifier: "StorageConfigResponse" }),
);

export type StorageConfigResponse = typeof StorageConfigResponse.Type;

export const ControlPlaneScalingConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    tier: optionalKey(optionalRestJsonMember(ProvisionedControlPlaneTier)),
  }).annotate({ identifier: "ControlPlaneScalingConfig" }),
);

export type ControlPlaneScalingConfig = typeof ControlPlaneScalingConfig.Type;

export const KubeApiServerConfigRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    eventTtl: optionalKey(optionalRestJsonMember(Schema_String)),
    serviceNodePortRange: optionalKey(
      optionalRestJsonMember(ServiceNodePortRange),
    ),
  }).annotate({ identifier: "KubeApiServerConfigRequest" }),
);

export type KubeApiServerConfigRequest = typeof KubeApiServerConfigRequest.Type;

export const KubeApiServerConfigResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      eventTtl: optionalKey(optionalRestJsonMember(Schema_String)),
      serviceNodePortRange: optionalKey(
        optionalRestJsonMember(ServiceNodePortRange),
      ),
    }).annotate({ identifier: "KubeApiServerConfigResponse" }),
);

export type KubeApiServerConfigResponse =
  typeof KubeApiServerConfigResponse.Type;

export const KubeControllerManagerConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      podGcControllerConfig: optionalKey(
        optionalRestJsonMember(PodGcControllerConfigRequest),
      ),
      horizontalPodAutoscalerControllerConfig: optionalKey(
        optionalRestJsonMember(HorizontalPodAutoscalerControllerConfigRequest),
      ),
    }).annotate({ identifier: "KubeControllerManagerConfigRequest" }),
  );

export type KubeControllerManagerConfigRequest =
  typeof KubeControllerManagerConfigRequest.Type;

export const EksAnywhereSubscriptionTerm = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      duration: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      unit: optionalKey(
        optionalRestJsonMember(EksAnywhereSubscriptionTermUnit),
      ),
    }).annotate({ identifier: "EksAnywhereSubscriptionTerm" }),
);

export type EksAnywhereSubscriptionTerm =
  typeof EksAnywhereSubscriptionTerm.Type;

export const FargateProfileSelector = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    namespace: optionalKey(optionalRestJsonMember(Schema_String)),
    labels: optionalKey(optionalRestJsonMember(FargateProfileLabel)),
  }).annotate({ identifier: "FargateProfileSelector" }),
);

export type FargateProfileSelector = typeof FargateProfileSelector.Type;

export const Taint = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    key: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(63)),
      ),
    ),
    value: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(63)),
      ),
    ),
    effect: optionalKey(optionalRestJsonMember(TaintEffect)),
  }).annotate({ identifier: "Taint" }),
);

export type Taint = typeof Taint.Type;

export const NodegroupUpdateConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    maxUnavailable: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    maxUnavailablePercentage: optionalKey(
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
    updateStrategy: optionalKey(
      optionalRestJsonMember(NodegroupUpdateStrategies),
    ),
  }).annotate({ identifier: "NodegroupUpdateConfig" }),
);

export type NodegroupUpdateConfig = typeof NodegroupUpdateConfig.Type;

export const WarmPoolConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    minSize: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    maxGroupPreparedCapacity: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    poolState: optionalKey(optionalRestJsonMember(WarmPoolState)),
    reuseOnScaleIn: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "WarmPoolConfig" }),
);

export type WarmPoolConfig = typeof WarmPoolConfig.Type;

export const PodIdentityAssociation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clusterName: optionalKey(optionalRestJsonMember(Schema_String)),
    namespace: optionalKey(optionalRestJsonMember(Schema_String)),
    serviceAccount: optionalKey(optionalRestJsonMember(Schema_String)),
    roleArn: optionalKey(optionalRestJsonMember(Schema_String)),
    associationArn: optionalKey(optionalRestJsonMember(Schema_String)),
    associationId: optionalKey(optionalRestJsonMember(Schema_String)),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
    createdAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    modifiedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ownerArn: optionalKey(optionalRestJsonMember(Schema_String)),
    disableSessionTags: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    targetRoleArn: optionalKey(optionalRestJsonMember(Schema_String)),
    externalId: optionalKey(optionalRestJsonMember(Schema_String)),
    policy: optionalKey(optionalRestJsonMember(Schema_String)),
    workloadIdentityConfig: optionalKey(
      optionalRestJsonMember(WorkloadIdentityConfigResponse),
    ),
  }).annotate({ identifier: "PodIdentityAssociation" }),
);

export type PodIdentityAssociation = typeof PodIdentityAssociation.Type;

export const CertificateAuthority = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(optionalRestJsonMember(Schema_String)),
    createdAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    createdBy: optionalKey(
      optionalRestJsonMember(CertificateAuthorityCreatedBy),
    ),
    activatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    activatedBy: optionalKey(
      optionalRestJsonMember(CertificateAuthorityActivatedBy),
    ),
    signingStatus: optionalKey(
      optionalRestJsonMember(CertificateAuthoritySigningStatus),
    ),
    distributionStatus: optionalKey(
      optionalRestJsonMember(CertificateAuthorityDistributionStatus),
    ),
    validity: optionalKey(optionalRestJsonMember(CertificateAuthorityValidity)),
    scheduledEvents: optionalKey(
      optionalRestJsonMember(CertificateAuthorityScheduledEvents),
    ),
    rollbackAvailable: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    data: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "CertificateAuthority" }),
);

export type CertificateAuthority = typeof CertificateAuthority.Type;

export const InsightsFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    categories: optionalKey(optionalRestJsonMember(Schema_Array(Category))),
    kubernetesVersions: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    statuses: optionalKey(
      optionalRestJsonMember(Schema_Array(InsightStatusValue)),
    ),
  }).annotate({ identifier: "InsightsFilter" }),
);

export type InsightsFilter = typeof InsightsFilter.Type;

export const InsightStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: optionalKey(optionalRestJsonMember(InsightStatusValue)),
    reason: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "InsightStatus" }),
);

export type InsightStatus = typeof InsightStatus.Type;

export const ConnectorConfigRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    roleArn: Schema_String,
    provider: ConnectorConfigProvider,
  }).annotate({ identifier: "ConnectorConfigRequest" }),
);

export type ConnectorConfigRequest = typeof ConnectorConfigRequest.Type;

export const UpdateParam = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: optionalKey(optionalRestJsonMember(UpdateParamType)),
    value: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "UpdateParam" }),
);

export type UpdateParam = typeof UpdateParam.Type;

export const ErrorDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    errorCode: optionalKey(optionalRestJsonMember(ErrorCode)),
    errorMessage: optionalKey(optionalRestJsonMember(Schema_String)),
    resourceIds: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "ErrorDetail" }),
);

export type ErrorDetail = typeof ErrorDetail.Type;

export const Cancellation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: optionalKey(optionalRestJsonMember(CancellationStatus)),
    reason: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Cancellation" }),
);

export type Cancellation = typeof Cancellation.Type;

export const LogSetup = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    types: optionalKey(optionalRestJsonMember(Schema_Array(LogType))),
    enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "LogSetup" }),
);

export type LogSetup = typeof LogSetup.Type;

export const ControlPlanePlacementRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      groupName: optionalKey(optionalRestJsonMember(Schema_String)),
      spreadLevel: optionalKey(optionalRestJsonMember(SpreadLevel)),
    }).annotate({ identifier: "ControlPlanePlacementRequest" }),
);

export type ControlPlanePlacementRequest =
  typeof ControlPlanePlacementRequest.Type;

export const EtcdPlacementRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    spreadLevel: optionalKey(optionalRestJsonMember(SpreadLevel)),
  }).annotate({ identifier: "EtcdPlacementRequest" }),
);

export type EtcdPlacementRequest = typeof EtcdPlacementRequest.Type;

export const ControlPlanePlacementResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      groupName: optionalKey(optionalRestJsonMember(Schema_String)),
      spreadLevel: optionalKey(optionalRestJsonMember(SpreadLevel)),
    }).annotate({ identifier: "ControlPlanePlacementResponse" }),
);

export type ControlPlanePlacementResponse =
  typeof ControlPlanePlacementResponse.Type;

export const EtcdPlacementResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    spreadLevel: optionalKey(optionalRestJsonMember(SpreadLevel)),
  }).annotate({ identifier: "EtcdPlacementResponse" }),
);

export type EtcdPlacementResponse = typeof EtcdPlacementResponse.Type;

export const Identity = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    oidc: optionalKey(optionalRestJsonMember(OIDC)),
  }).annotate({ identifier: "Identity" }),
);

export type Identity = typeof Identity.Type;

export const KubeControllerManagerConfigResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      podGcControllerConfig: optionalKey(
        optionalRestJsonMember(PodGcControllerConfigResponse),
      ),
      horizontalPodAutoscalerControllerConfig: optionalKey(
        optionalRestJsonMember(HorizontalPodAutoscalerControllerConfigResponse),
      ),
    }).annotate({ identifier: "KubeControllerManagerConfigResponse" }),
  );

export type KubeControllerManagerConfigResponse =
  typeof KubeControllerManagerConfigResponse.Type;

export const NodeRepairConfigOverrides = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nodeMonitoringCondition: optionalKey(optionalRestJsonMember(Schema_String)),
    nodeUnhealthyReason: optionalKey(optionalRestJsonMember(Schema_String)),
    minRepairWaitTimeMins: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    repairAction: optionalKey(optionalRestJsonMember(RepairAction)),
  }).annotate({ identifier: "NodeRepairConfigOverrides" }),
);

export type NodeRepairConfigOverrides = typeof NodeRepairConfigOverrides.Type;

export const NodegroupResources = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    autoScalingGroups: optionalKey(
      optionalRestJsonMember(Schema_Array(AutoScalingGroup)),
    ),
    remoteAccessSecurityGroup: optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }).annotate({ identifier: "NodegroupResources" }),
);

export type NodegroupResources = typeof NodegroupResources.Type;

export const AddonVersionInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    addonVersion: optionalKey(optionalRestJsonMember(Schema_String)),
    architecture: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    computeTypes: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    compatibilities: optionalKey(
      optionalRestJsonMember(Schema_Array(Compatibility)),
    ),
    requiresConfiguration: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    requiresIamPermissions: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "AddonVersionInfo" }),
);

export type AddonVersionInfo = typeof AddonVersionInfo.Type;

export const OidcIdentityProviderConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    identityProviderConfigName: optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    identityProviderConfigArn: optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    clusterName: optionalKey(optionalRestJsonMember(Schema_String)),
    issuerUrl: optionalKey(optionalRestJsonMember(Schema_String)),
    clientId: optionalKey(optionalRestJsonMember(Schema_String)),
    usernameClaim: optionalKey(optionalRestJsonMember(Schema_String)),
    usernamePrefix: optionalKey(optionalRestJsonMember(Schema_String)),
    groupsClaim: optionalKey(optionalRestJsonMember(Schema_String)),
    groupsPrefix: optionalKey(optionalRestJsonMember(Schema_String)),
    requiredClaims: optionalKey(optionalRestJsonMember(RequiredClaimsMap)),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
    status: optionalKey(optionalRestJsonMember(ConfigStatus)),
  }).annotate({ identifier: "OidcIdentityProviderConfig" }),
);

export type OidcIdentityProviderConfig = typeof OidcIdentityProviderConfig.Type;

export const AddonIssue = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    code: optionalKey(optionalRestJsonMember(AddonIssueCode)),
    message: optionalKey(optionalRestJsonMember(Schema_String)),
    resourceIds: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "AddonIssue" }),
);

export type AddonIssue = typeof AddonIssue.Type;

export const CapabilityIssue = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    code: optionalKey(optionalRestJsonMember(CapabilityIssueCode)),
    message: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "CapabilityIssue" }),
);

export type CapabilityIssue = typeof CapabilityIssue.Type;

export const GatewayApiConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    crds: optionalKey(optionalRestJsonMember(CrdManagementConfiguration)),
  }).annotate({ identifier: "GatewayApiConfiguration" }),
);

export type GatewayApiConfiguration = typeof GatewayApiConfiguration.Type;

export const ScoringStrategy = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: optionalKey(optionalRestJsonMember(ScoringStrategyType)),
    resources: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ResourceWeight).check(isMinLength(0), isMaxLength(100)),
      ),
    ),
  }).annotate({ identifier: "ScoringStrategy" }),
);

export type ScoringStrategy = typeof ScoringStrategy.Type;

export const ClusterIssue = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    code: optionalKey(optionalRestJsonMember(ClusterIssueCode)),
    message: optionalKey(optionalRestJsonMember(Schema_String)),
    resourceIds: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "ClusterIssue" }),
);

export type ClusterIssue = typeof ClusterIssue.Type;

export const FargateProfileIssue = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    code: optionalKey(optionalRestJsonMember(FargateProfileIssueCode)),
    message: optionalKey(optionalRestJsonMember(Schema_String)),
    resourceIds: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "FargateProfileIssue" }),
);

export type FargateProfileIssue = typeof FargateProfileIssue.Type;

export const Issue = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    code: optionalKey(optionalRestJsonMember(NodegroupIssueCode)),
    message: optionalKey(optionalRestJsonMember(Schema_String)),
    resourceIds: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "Issue" }),
);

export type Issue = typeof Issue.Type;

export const DeprecationDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    usage: optionalKey(optionalRestJsonMember(Schema_String)),
    replacedWith: optionalKey(optionalRestJsonMember(Schema_String)),
    stopServingVersion: optionalKey(optionalRestJsonMember(Schema_String)),
    startServingReplacementVersion: optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    clientStats: optionalKey(optionalRestJsonMember(Schema_Array(ClientStat))),
  }).annotate({ identifier: "DeprecationDetail" }),
);

export type DeprecationDetail = typeof DeprecationDetail.Type;

export const SsoIdentity = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String,
    type: SsoIdentityType,
  }).annotate({ identifier: "SsoIdentity" }),
);

export type SsoIdentity = typeof SsoIdentity.Type;

export const DurationParameterConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    defaultValue: optionalKey(optionalRestJsonMember(Schema_String)),
    constraints: optionalKey(optionalRestJsonMember(DurationConstraints)),
  }).annotate({ identifier: "DurationParameterConfig" }),
);

export type DurationParameterConfig = typeof DurationParameterConfig.Type;

export const PortRangeConstraints = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    minPort: optionalKey(optionalRestJsonMember(IntegerRangeConstraint)),
    maxPort: optionalKey(optionalRestJsonMember(IntegerRangeConstraint)),
  }).annotate({ identifier: "PortRangeConstraints" }),
);

export type PortRangeConstraints = typeof PortRangeConstraints.Type;

export const IntegerParameterConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    defaultValue: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    constraints: optionalKey(optionalRestJsonMember(IntegerConstraints)),
  }).annotate({ identifier: "IntegerParameterConfig" }),
);

export type IntegerParameterConfig = typeof IntegerParameterConfig.Type;

export const ResourceConstraints = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(optionalRestJsonMember(AllowedValuesConstraint)),
    weight: optionalKey(optionalRestJsonMember(IntegerRangeConstraint)),
  }).annotate({ identifier: "ResourceConstraints" }),
);

export type ResourceConstraints = typeof ResourceConstraints.Type;

export const CreateAccessEntryResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      accessEntry: optionalKey(optionalRestJsonMember(AccessEntry)),
    }),
  );

export type CreateAccessEntryResponseContent =
  typeof CreateAccessEntryResponseContent.Type;

export const DescribeAccessEntryResponseContent =
  CreateAccessEntryResponseContent;

export type DescribeAccessEntryResponseContent =
  typeof DescribeAccessEntryResponseContent.Type;

export const UpdateAccessEntryResponseContent =
  CreateAccessEntryResponseContent;

export type UpdateAccessEntryResponseContent =
  typeof UpdateAccessEntryResponseContent.Type;

export const Certificate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    data: optionalKey(optionalRestJsonMember(Schema_String)),
    active: optionalKey(optionalRestJsonMember(ActiveCertificateAuthority)),
  }).annotate({ identifier: "Certificate" }),
);

export type Certificate = typeof Certificate.Type;

export const ListCertificateAuthoritiesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      certificateAuthorities: optionalKey(
        optionalRestJsonMember(Schema_Array(CertificateAuthoritySummary)),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListCertificateAuthoritiesResponseContent =
  typeof ListCertificateAuthoritiesResponseContent.Type;

export const AssociateAccessPolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      clusterName: Schema_String,
      principalArn: Schema_String,
      policyArn: Schema_String,
      accessScope: AccessScope,
    }),
);

export type AssociateAccessPolicyRequest =
  typeof AssociateAccessPolicyRequest.Type;

export const AssociatedAccessPolicy = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    policyArn: optionalKey(optionalRestJsonMember(Schema_String)),
    accessScope: optionalKey(optionalRestJsonMember(AccessScope)),
    associatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    modifiedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "AssociatedAccessPolicy" }),
);

export type AssociatedAccessPolicy = typeof AssociatedAccessPolicy.Type;

export const AssociateEncryptionConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      clusterName: Schema_String,
      encryptionConfig: Schema_Array(EncryptionConfig).check(
        isMinLength(0),
        isMaxLength(1),
      ),
      clientRequestToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type AssociateEncryptionConfigRequest =
  typeof AssociateEncryptionConfigRequest.Type;

export const AssociateIdentityProviderConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      clusterName: Schema_String,
      oidc: OidcIdentityProviderConfigRequest,
      tags: optionalKey(optionalRestJsonMember(TagMap)),
      clientRequestToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type AssociateIdentityProviderConfigRequest =
  typeof AssociateIdentityProviderConfigRequest.Type;

export const ListCapabilitiesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      capabilities: optionalKey(
        optionalRestJsonMember(Schema_Array(CapabilitySummary)),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListCapabilitiesResponseContent =
  typeof ListCapabilitiesResponseContent.Type;

export const CreateEksAnywhereSubscriptionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(100),
        schemaPattern,
      ),
      term: EksAnywhereSubscriptionTerm,
      licenseQuantity: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      licenseType: optionalKey(
        optionalRestJsonMember(EksAnywhereSubscriptionLicenseType),
      ),
      autoRenew: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      clientRequestToken: optionalKey(optionalRestJsonMember(Schema_String)),
      tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type CreateEksAnywhereSubscriptionRequest =
  typeof CreateEksAnywhereSubscriptionRequest.Type;

export const EksAnywhereSubscription = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(optionalRestJsonMember(Schema_String)),
    arn: optionalKey(optionalRestJsonMember(Schema_String)),
    createdAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    effectiveDate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    expirationDate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    licenseQuantity: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    licenseType: optionalKey(
      optionalRestJsonMember(EksAnywhereSubscriptionLicenseType),
    ),
    term: optionalKey(optionalRestJsonMember(EksAnywhereSubscriptionTerm)),
    status: optionalKey(optionalRestJsonMember(Schema_String)),
    autoRenew: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    licenseArns: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    licenses: optionalKey(optionalRestJsonMember(Schema_Array(License))),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
  }).annotate({ identifier: "EksAnywhereSubscription" }),
);

export type EksAnywhereSubscription = typeof EksAnywhereSubscription.Type;

export const CreateFargateProfileRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      fargateProfileName: Schema_String,
      clusterName: Schema_String,
      podExecutionRoleArn: Schema_String,
      subnets: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
      selectors: optionalKey(
        optionalRestJsonMember(Schema_Array(FargateProfileSelector)),
      ),
      clientRequestToken: optionalKey(optionalRestJsonMember(Schema_String)),
      tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type CreateFargateProfileRequest =
  typeof CreateFargateProfileRequest.Type;

export const UpdateTaintsPayload = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    addOrUpdateTaints: optionalKey(optionalRestJsonMember(Schema_Array(Taint))),
    removeTaints: optionalKey(optionalRestJsonMember(Schema_Array(Taint))),
  }).annotate({ identifier: "UpdateTaintsPayload" }),
);

export type UpdateTaintsPayload = typeof UpdateTaintsPayload.Type;

export const CreatePodIdentityAssociationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      association: optionalKey(optionalRestJsonMember(PodIdentityAssociation)),
    }),
  );

export type CreatePodIdentityAssociationResponseContent =
  typeof CreatePodIdentityAssociationResponseContent.Type;

export const DeletePodIdentityAssociationResponseContent =
  CreatePodIdentityAssociationResponseContent;

export type DeletePodIdentityAssociationResponseContent =
  typeof DeletePodIdentityAssociationResponseContent.Type;

export const DescribePodIdentityAssociationResponseContent =
  CreatePodIdentityAssociationResponseContent;

export type DescribePodIdentityAssociationResponseContent =
  typeof DescribePodIdentityAssociationResponseContent.Type;

export const UpdatePodIdentityAssociationResponseContent =
  CreatePodIdentityAssociationResponseContent;

export type UpdatePodIdentityAssociationResponseContent =
  typeof UpdatePodIdentityAssociationResponseContent.Type;

export const DescribeCertificateAuthorityResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      certificateAuthority: optionalKey(
        optionalRestJsonMember(CertificateAuthority),
      ),
    }),
  );

export type DescribeCertificateAuthorityResponseContent =
  typeof DescribeCertificateAuthorityResponseContent.Type;

export const ListInsightsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clusterName: Schema_String,
    filter: optionalKey(optionalRestJsonMember(InsightsFilter)),
    maxResults: optionalKey(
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
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListInsightsRequest = typeof ListInsightsRequest.Type;

export const InsightSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(optionalRestJsonMember(Schema_String)),
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    category: optionalKey(optionalRestJsonMember(Category)),
    kubernetesVersion: optionalKey(optionalRestJsonMember(Schema_String)),
    lastRefreshTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastTransitionTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    insightStatus: optionalKey(optionalRestJsonMember(InsightStatus)),
  }).annotate({ identifier: "InsightSummary" }),
);

export type InsightSummary = typeof InsightSummary.Type;

export const InsightResourceDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    insightStatus: optionalKey(optionalRestJsonMember(InsightStatus)),
    kubernetesResourceUri: optionalKey(optionalRestJsonMember(Schema_String)),
    arn: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "InsightResourceDetail" }),
);

export type InsightResourceDetail = typeof InsightResourceDetail.Type;

export const RegisterClusterRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(100),
      schemaPattern,
    ),
    connectorConfig: ConnectorConfigRequest,
    clientRequestToken: optionalKey(optionalRestJsonMember(Schema_String)),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type RegisterClusterRequest = typeof RegisterClusterRequest.Type;

export const Update = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(optionalRestJsonMember(Schema_String)),
    status: optionalKey(optionalRestJsonMember(UpdateStatus)),
    type: optionalKey(optionalRestJsonMember(UpdateType)),
    params: optionalKey(optionalRestJsonMember(Schema_Array(UpdateParam))),
    createdAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    errors: optionalKey(optionalRestJsonMember(Schema_Array(ErrorDetail))),
    cancellation: optionalKey(optionalRestJsonMember(Cancellation)),
  }).annotate({ identifier: "Update" }),
);

export type Update = typeof Update.Type;

export const Logging = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clusterLogging: optionalKey(optionalRestJsonMember(Schema_Array(LogSetup))),
  }).annotate({ identifier: "Logging" }),
);

export type Logging = typeof Logging.Type;

export const OutpostConfigRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    outpostArns: Schema_Array(Schema_String),
    controlPlaneInstanceType: Schema_String,
    controlPlanePlacement: optionalKey(
      optionalRestJsonMember(ControlPlanePlacementRequest),
    ),
    etcdInstanceType: optionalKey(optionalRestJsonMember(Schema_String)),
    etcdPlacement: optionalKey(optionalRestJsonMember(EtcdPlacementRequest)),
  }).annotate({ identifier: "OutpostConfigRequest" }),
);

export type OutpostConfigRequest = typeof OutpostConfigRequest.Type;

export const OutpostConfigResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    outpostArns: Schema_Array(Schema_String),
    controlPlaneInstanceType: Schema_String,
    controlPlanePlacement: optionalKey(
      optionalRestJsonMember(ControlPlanePlacementResponse),
    ),
    etcdInstanceType: optionalKey(optionalRestJsonMember(Schema_String)),
    etcdPlacement: optionalKey(optionalRestJsonMember(EtcdPlacementResponse)),
  }).annotate({ identifier: "OutpostConfigResponse" }),
);

export type OutpostConfigResponse = typeof OutpostConfigResponse.Type;

export const NodeRepairConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    maxUnhealthyNodeThresholdCount: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    maxUnhealthyNodeThresholdPercentage: optionalKey(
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
    maxParallelNodesRepairedCount: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    maxParallelNodesRepairedPercentage: optionalKey(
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
    nodeRepairConfigOverrides: optionalKey(
      optionalRestJsonMember(Schema_Array(NodeRepairConfigOverrides)),
    ),
  }).annotate({ identifier: "NodeRepairConfig" }),
);

export type NodeRepairConfig = typeof NodeRepairConfig.Type;

export const AddonInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    addonName: optionalKey(optionalRestJsonMember(Schema_String)),
    type: optionalKey(optionalRestJsonMember(Schema_String)),
    addonVersions: optionalKey(
      optionalRestJsonMember(Schema_Array(AddonVersionInfo)),
    ),
    publisher: optionalKey(optionalRestJsonMember(Schema_String)),
    owner: optionalKey(optionalRestJsonMember(Schema_String)),
    marketplaceInformation: optionalKey(
      optionalRestJsonMember(MarketplaceInformation),
    ),
    defaultNamespace: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "AddonInfo" }),
);

export type AddonInfo = typeof AddonInfo.Type;

export const IdentityProviderConfigResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      oidc: optionalKey(optionalRestJsonMember(OidcIdentityProviderConfig)),
    }).annotate({ identifier: "IdentityProviderConfigResponse" }),
);

export type IdentityProviderConfigResponse =
  typeof IdentityProviderConfigResponse.Type;

export const AddonHealth = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    issues: optionalKey(optionalRestJsonMember(Schema_Array(AddonIssue))),
  }).annotate({ identifier: "AddonHealth" }),
);

export type AddonHealth = typeof AddonHealth.Type;

export const CapabilityHealth = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    issues: optionalKey(optionalRestJsonMember(Schema_Array(CapabilityIssue))),
  }).annotate({ identifier: "CapabilityHealth" }),
);

export type CapabilityHealth = typeof CapabilityHealth.Type;

export const ElasticLoadBalancing = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    gatewayApi: optionalKey(optionalRestJsonMember(GatewayApiConfiguration)),
  }).annotate({ identifier: "ElasticLoadBalancing" }),
);

export type ElasticLoadBalancing = typeof ElasticLoadBalancing.Type;

export const NodeResourcesFitConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    scoringStrategy: optionalKey(optionalRestJsonMember(ScoringStrategy)),
  }).annotate({ identifier: "NodeResourcesFitConfig" }),
);

export type NodeResourcesFitConfig = typeof NodeResourcesFitConfig.Type;

export const ClusterHealth = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    issues: optionalKey(optionalRestJsonMember(Schema_Array(ClusterIssue))),
  }).annotate({ identifier: "ClusterHealth" }),
);

export type ClusterHealth = typeof ClusterHealth.Type;

export const FargateProfileHealth = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    issues: optionalKey(
      optionalRestJsonMember(Schema_Array(FargateProfileIssue)),
    ),
  }).annotate({ identifier: "FargateProfileHealth" }),
);

export type FargateProfileHealth = typeof FargateProfileHealth.Type;

export const NodegroupHealth = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    issues: optionalKey(optionalRestJsonMember(Schema_Array(Issue))),
  }).annotate({ identifier: "NodegroupHealth" }),
);

export type NodegroupHealth = typeof NodegroupHealth.Type;

export const InsightCategorySpecificSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      deprecationDetails: optionalKey(
        optionalRestJsonMember(Schema_Array(DeprecationDetail)),
      ),
      addonCompatibilityDetails: optionalKey(
        optionalRestJsonMember(Schema_Array(AddonCompatibilityDetail)),
      ),
    }).annotate({ identifier: "InsightCategorySpecificSummary" }),
);

export type InsightCategorySpecificSummary =
  typeof InsightCategorySpecificSummary.Type;

export const ArgoCdRoleMapping = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    role: ArgoCdRole,
    identities: Schema_Array(SsoIdentity),
  }).annotate({ identifier: "ArgoCdRoleMapping" }),
);

export type ArgoCdRoleMapping = typeof ArgoCdRoleMapping.Type;

export const HorizontalPodAutoscalerControllerVersionConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      horizontalPodAutoscalerSyncPeriod: optionalKey(
        optionalRestJsonMember(DurationParameterConfig),
      ),
    }).annotate({
      identifier: "HorizontalPodAutoscalerControllerVersionConfig",
    }),
  );

export type HorizontalPodAutoscalerControllerVersionConfig =
  typeof HorizontalPodAutoscalerControllerVersionConfig.Type;

export const PortRangeParameterConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    defaultValue: optionalKey(optionalRestJsonMember(ServiceNodePortRange)),
    constraints: optionalKey(optionalRestJsonMember(PortRangeConstraints)),
  }).annotate({ identifier: "PortRangeParameterConfig" }),
);

export type PortRangeParameterConfig = typeof PortRangeParameterConfig.Type;

export const PodGcControllerVersionConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      terminatedPodGcThreshold: optionalKey(
        optionalRestJsonMember(IntegerParameterConfig),
      ),
    }).annotate({ identifier: "PodGcControllerVersionConfig" }),
);

export type PodGcControllerVersionConfig =
  typeof PodGcControllerVersionConfig.Type;

export const ScoringStrategyConstraints = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    scoringStrategy: optionalKey(
      optionalRestJsonMember(AllowedValuesConstraint),
    ),
    resources: optionalKey(optionalRestJsonMember(ResourceConstraints)),
  }).annotate({ identifier: "ScoringStrategyConstraints" }),
);

export type ScoringStrategyConstraints = typeof ScoringStrategyConstraints.Type;

export const AssociateAccessPolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      clusterName: optionalKey(optionalRestJsonMember(Schema_String)),
      principalArn: optionalKey(optionalRestJsonMember(Schema_String)),
      associatedAccessPolicy: optionalKey(
        optionalRestJsonMember(AssociatedAccessPolicy),
      ),
    }),
  );

export type AssociateAccessPolicyResponseContent =
  typeof AssociateAccessPolicyResponseContent.Type;

export const ListAssociatedAccessPoliciesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      clusterName: optionalKey(optionalRestJsonMember(Schema_String)),
      principalArn: optionalKey(optionalRestJsonMember(Schema_String)),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      associatedAccessPolicies: optionalKey(
        optionalRestJsonMember(Schema_Array(AssociatedAccessPolicy)),
      ),
    }),
  );

export type ListAssociatedAccessPoliciesResponseContent =
  typeof ListAssociatedAccessPoliciesResponseContent.Type;

export const CreateEksAnywhereSubscriptionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      subscription: optionalKey(
        optionalRestJsonMember(EksAnywhereSubscription),
      ),
    }),
  );

export type CreateEksAnywhereSubscriptionResponseContent =
  typeof CreateEksAnywhereSubscriptionResponseContent.Type;

export const DeleteEksAnywhereSubscriptionResponseContent =
  CreateEksAnywhereSubscriptionResponseContent;

export type DeleteEksAnywhereSubscriptionResponseContent =
  typeof DeleteEksAnywhereSubscriptionResponseContent.Type;

export const DescribeEksAnywhereSubscriptionResponseContent =
  CreateEksAnywhereSubscriptionResponseContent;

export type DescribeEksAnywhereSubscriptionResponseContent =
  typeof DescribeEksAnywhereSubscriptionResponseContent.Type;

export const ListEksAnywhereSubscriptionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      subscriptions: optionalKey(
        optionalRestJsonMember(Schema_Array(EksAnywhereSubscription)),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListEksAnywhereSubscriptionsResponseContent =
  typeof ListEksAnywhereSubscriptionsResponseContent.Type;

export const UpdateEksAnywhereSubscriptionResponseContent =
  CreateEksAnywhereSubscriptionResponseContent;

export type UpdateEksAnywhereSubscriptionResponseContent =
  typeof UpdateEksAnywhereSubscriptionResponseContent.Type;

export const ListInsightsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      insights: optionalKey(
        optionalRestJsonMember(Schema_Array(InsightSummary)),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListInsightsResponseContent =
  typeof ListInsightsResponseContent.Type;

export const ActivateCertificateAuthorityResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      update: optionalKey(optionalRestJsonMember(Update)),
      certificateAuthority: optionalKey(
        optionalRestJsonMember(CertificateAuthoritySummary),
      ),
    }),
  );

export type ActivateCertificateAuthorityResponseContent =
  typeof ActivateCertificateAuthorityResponseContent.Type;

export const AssociateEncryptionConfigResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      update: optionalKey(optionalRestJsonMember(Update)),
    }),
  );

export type AssociateEncryptionConfigResponseContent =
  typeof AssociateEncryptionConfigResponseContent.Type;

export const AssociateIdentityProviderConfigResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      update: optionalKey(optionalRestJsonMember(Update)),
      tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type AssociateIdentityProviderConfigResponseContent =
  typeof AssociateIdentityProviderConfigResponseContent.Type;

export const CancelUpdateResponseContent =
  AssociateEncryptionConfigResponseContent;

export type CancelUpdateResponseContent =
  typeof CancelUpdateResponseContent.Type;

export const CreateCertificateAuthorityResponseContent =
  ActivateCertificateAuthorityResponseContent;

export type CreateCertificateAuthorityResponseContent =
  typeof CreateCertificateAuthorityResponseContent.Type;

export const DeleteCertificateAuthorityResponseContent =
  ActivateCertificateAuthorityResponseContent;

export type DeleteCertificateAuthorityResponseContent =
  typeof DeleteCertificateAuthorityResponseContent.Type;

export const DescribeUpdateResponseContent =
  AssociateEncryptionConfigResponseContent;

export type DescribeUpdateResponseContent =
  typeof DescribeUpdateResponseContent.Type;

export const DisassociateIdentityProviderConfigResponseContent =
  AssociateEncryptionConfigResponseContent;

export type DisassociateIdentityProviderConfigResponseContent =
  typeof DisassociateIdentityProviderConfigResponseContent.Type;

export const UpdateAddonResponseContent =
  AssociateEncryptionConfigResponseContent;

export type UpdateAddonResponseContent = typeof UpdateAddonResponseContent.Type;

export const UpdateCapabilityResponseContent =
  AssociateEncryptionConfigResponseContent;

export type UpdateCapabilityResponseContent =
  typeof UpdateCapabilityResponseContent.Type;

export const UpdateClusterConfigResponseContent =
  AssociateEncryptionConfigResponseContent;

export type UpdateClusterConfigResponseContent =
  typeof UpdateClusterConfigResponseContent.Type;

export const UpdateClusterVersionResponseContent =
  AssociateEncryptionConfigResponseContent;

export type UpdateClusterVersionResponseContent =
  typeof UpdateClusterVersionResponseContent.Type;

export const UpdateNodegroupConfigResponseContent =
  AssociateEncryptionConfigResponseContent;

export type UpdateNodegroupConfigResponseContent =
  typeof UpdateNodegroupConfigResponseContent.Type;

export const UpdateNodegroupVersionResponseContent =
  AssociateEncryptionConfigResponseContent;

export type UpdateNodegroupVersionResponseContent =
  typeof UpdateNodegroupVersionResponseContent.Type;

export const CreateNodegroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clusterName: Schema_String,
    nodegroupName: Schema_String,
    scalingConfig: optionalKey(optionalRestJsonMember(NodegroupScalingConfig)),
    diskSize: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    subnets: Schema_Array(Schema_String),
    instanceTypes: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    amiType: optionalKey(optionalRestJsonMember(AMITypes)),
    remoteAccess: optionalKey(optionalRestJsonMember(RemoteAccessConfig)),
    nodeRole: Schema_String,
    labels: optionalKey(optionalRestJsonMember(LabelsMap)),
    taints: optionalKey(optionalRestJsonMember(Schema_Array(Taint))),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
    clientRequestToken: optionalKey(optionalRestJsonMember(Schema_String)),
    launchTemplate: optionalKey(
      optionalRestJsonMember(LaunchTemplateSpecification),
    ),
    updateConfig: optionalKey(optionalRestJsonMember(NodegroupUpdateConfig)),
    nodeRepairConfig: optionalKey(optionalRestJsonMember(NodeRepairConfig)),
    capacityType: optionalKey(optionalRestJsonMember(CapacityTypes)),
    version: optionalKey(optionalRestJsonMember(Schema_String)),
    releaseVersion: optionalKey(optionalRestJsonMember(Schema_String)),
    warmPoolConfig: optionalKey(optionalRestJsonMember(WarmPoolConfig)),
  }),
);

export type CreateNodegroupRequest = typeof CreateNodegroupRequest.Type;

export const UpdateNodegroupConfigRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      clusterName: Schema_String,
      nodegroupName: Schema_String,
      labels: optionalKey(optionalRestJsonMember(UpdateLabelsPayload)),
      taints: optionalKey(optionalRestJsonMember(UpdateTaintsPayload)),
      scalingConfig: optionalKey(
        optionalRestJsonMember(NodegroupScalingConfig),
      ),
      updateConfig: optionalKey(optionalRestJsonMember(NodegroupUpdateConfig)),
      nodeRepairConfig: optionalKey(optionalRestJsonMember(NodeRepairConfig)),
      warmPoolConfig: optionalKey(optionalRestJsonMember(WarmPoolConfig)),
      clientRequestToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type UpdateNodegroupConfigRequest =
  typeof UpdateNodegroupConfigRequest.Type;

export const DescribeAddonVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      addons: optionalKey(optionalRestJsonMember(Schema_Array(AddonInfo))),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeAddonVersionsResponseContent =
  typeof DescribeAddonVersionsResponseContent.Type;

export const DescribeIdentityProviderConfigResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      identityProviderConfig: optionalKey(
        optionalRestJsonMember(IdentityProviderConfigResponse),
      ),
    }),
  );

export type DescribeIdentityProviderConfigResponseContent =
  typeof DescribeIdentityProviderConfigResponseContent.Type;

export const Addon = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    addonName: optionalKey(optionalRestJsonMember(Schema_String)),
    clusterName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(100),
          schemaPattern,
        ),
      ),
    ),
    status: optionalKey(optionalRestJsonMember(AddonStatus)),
    addonVersion: optionalKey(optionalRestJsonMember(Schema_String)),
    health: optionalKey(optionalRestJsonMember(AddonHealth)),
    addonArn: optionalKey(optionalRestJsonMember(Schema_String)),
    createdAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    modifiedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    serviceAccountRoleArn: optionalKey(optionalRestJsonMember(Schema_String)),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
    publisher: optionalKey(optionalRestJsonMember(Schema_String)),
    owner: optionalKey(optionalRestJsonMember(Schema_String)),
    marketplaceInformation: optionalKey(
      optionalRestJsonMember(MarketplaceInformation),
    ),
    configurationValues: optionalKey(optionalRestJsonMember(Schema_String)),
    podIdentityAssociations: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    namespaceConfig: optionalKey(
      optionalRestJsonMember(AddonNamespaceConfigResponse),
    ),
  }).annotate({ identifier: "Addon" }),
);

export type Addon = typeof Addon.Type;

export const KubernetesNetworkConfigRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      serviceIpv4Cidr: optionalKey(optionalRestJsonMember(Schema_String)),
      ipFamily: optionalKey(optionalRestJsonMember(IpFamily)),
      elasticLoadBalancing: optionalKey(
        optionalRestJsonMember(ElasticLoadBalancing),
      ),
    }).annotate({ identifier: "KubernetesNetworkConfigRequest" }),
);

export type KubernetesNetworkConfigRequest =
  typeof KubernetesNetworkConfigRequest.Type;

export const KubernetesNetworkConfigResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      serviceIpv4Cidr: optionalKey(optionalRestJsonMember(Schema_String)),
      serviceIpv6Cidr: optionalKey(optionalRestJsonMember(Schema_String)),
      ipFamily: optionalKey(optionalRestJsonMember(IpFamily)),
      elasticLoadBalancing: optionalKey(
        optionalRestJsonMember(ElasticLoadBalancing),
      ),
    }).annotate({ identifier: "KubernetesNetworkConfigResponse" }),
);

export type KubernetesNetworkConfigResponse =
  typeof KubernetesNetworkConfigResponse.Type;

export const KubeSchedulerConfigRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nodeResourcesFit: optionalKey(
      optionalRestJsonMember(NodeResourcesFitConfig),
    ),
  }).annotate({ identifier: "KubeSchedulerConfigRequest" }),
);

export type KubeSchedulerConfigRequest = typeof KubeSchedulerConfigRequest.Type;

export const KubeSchedulerConfigResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      nodeResourcesFit: optionalKey(
        optionalRestJsonMember(NodeResourcesFitConfig),
      ),
    }).annotate({ identifier: "KubeSchedulerConfigResponse" }),
);

export type KubeSchedulerConfigResponse =
  typeof KubeSchedulerConfigResponse.Type;

export const FargateProfile = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    fargateProfileName: optionalKey(optionalRestJsonMember(Schema_String)),
    fargateProfileArn: optionalKey(optionalRestJsonMember(Schema_String)),
    clusterName: optionalKey(optionalRestJsonMember(Schema_String)),
    createdAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    podExecutionRoleArn: optionalKey(optionalRestJsonMember(Schema_String)),
    subnets: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
    selectors: optionalKey(
      optionalRestJsonMember(Schema_Array(FargateProfileSelector)),
    ),
    status: optionalKey(optionalRestJsonMember(FargateProfileStatus)),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
    health: optionalKey(optionalRestJsonMember(FargateProfileHealth)),
  }).annotate({ identifier: "FargateProfile" }),
);

export type FargateProfile = typeof FargateProfile.Type;

export const Nodegroup = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nodegroupName: optionalKey(optionalRestJsonMember(Schema_String)),
    nodegroupArn: optionalKey(optionalRestJsonMember(Schema_String)),
    clusterName: optionalKey(optionalRestJsonMember(Schema_String)),
    version: optionalKey(optionalRestJsonMember(Schema_String)),
    releaseVersion: optionalKey(optionalRestJsonMember(Schema_String)),
    createdAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    modifiedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    status: optionalKey(optionalRestJsonMember(NodegroupStatus)),
    capacityType: optionalKey(optionalRestJsonMember(CapacityTypes)),
    scalingConfig: optionalKey(optionalRestJsonMember(NodegroupScalingConfig)),
    instanceTypes: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    subnets: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
    remoteAccess: optionalKey(optionalRestJsonMember(RemoteAccessConfig)),
    amiType: optionalKey(optionalRestJsonMember(AMITypes)),
    nodeRole: optionalKey(optionalRestJsonMember(Schema_String)),
    labels: optionalKey(optionalRestJsonMember(LabelsMap)),
    taints: optionalKey(optionalRestJsonMember(Schema_Array(Taint))),
    resources: optionalKey(optionalRestJsonMember(NodegroupResources)),
    diskSize: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    health: optionalKey(optionalRestJsonMember(NodegroupHealth)),
    updateConfig: optionalKey(optionalRestJsonMember(NodegroupUpdateConfig)),
    nodeRepairConfig: optionalKey(optionalRestJsonMember(NodeRepairConfig)),
    launchTemplate: optionalKey(
      optionalRestJsonMember(LaunchTemplateSpecification),
    ),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
    warmPoolConfig: optionalKey(optionalRestJsonMember(WarmPoolConfig)),
  }).annotate({ identifier: "Nodegroup" }),
);

export type Nodegroup = typeof Nodegroup.Type;

export const Insight = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(optionalRestJsonMember(Schema_String)),
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    category: optionalKey(optionalRestJsonMember(Category)),
    kubernetesVersion: optionalKey(optionalRestJsonMember(Schema_String)),
    lastRefreshTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastTransitionTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    insightStatus: optionalKey(optionalRestJsonMember(InsightStatus)),
    recommendation: optionalKey(optionalRestJsonMember(Schema_String)),
    additionalInfo: optionalKey(optionalRestJsonMember(AdditionalInfoMap)),
    resources: optionalKey(
      optionalRestJsonMember(Schema_Array(InsightResourceDetail)),
    ),
    categorySpecificSummary: optionalKey(
      optionalRestJsonMember(InsightCategorySpecificSummary),
    ),
  }).annotate({ identifier: "Insight" }),
);

export type Insight = typeof Insight.Type;

export const ArgoCdConfigRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    namespace: optionalKey(optionalRestJsonMember(Schema_String)),
    awsIdc: ArgoCdAwsIdcConfigRequest,
    rbacRoleMappings: optionalKey(
      optionalRestJsonMember(Schema_Array(ArgoCdRoleMapping)),
    ),
    networkAccess: optionalKey(
      optionalRestJsonMember(ArgoCdNetworkAccessConfigRequest),
    ),
    endpointPrefix: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "ArgoCdConfigRequest" }),
);

export type ArgoCdConfigRequest = typeof ArgoCdConfigRequest.Type;

export const ArgoCdConfigResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    namespace: optionalKey(optionalRestJsonMember(Schema_String)),
    awsIdc: optionalKey(optionalRestJsonMember(ArgoCdAwsIdcConfigResponse)),
    rbacRoleMappings: optionalKey(
      optionalRestJsonMember(Schema_Array(ArgoCdRoleMapping)),
    ),
    networkAccess: optionalKey(
      optionalRestJsonMember(ArgoCdNetworkAccessConfigResponse),
    ),
    serverUrl: optionalKey(optionalRestJsonMember(Schema_String)),
    endpointPrefix: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "ArgoCdConfigResponse" }),
);

export type ArgoCdConfigResponse = typeof ArgoCdConfigResponse.Type;

export const UpdateRoleMappings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    addOrUpdateRoleMappings: optionalKey(
      optionalRestJsonMember(Schema_Array(ArgoCdRoleMapping)),
    ),
    removeRoleMappings: optionalKey(
      optionalRestJsonMember(Schema_Array(ArgoCdRoleMapping)),
    ),
  }).annotate({ identifier: "UpdateRoleMappings" }),
);

export type UpdateRoleMappings = typeof UpdateRoleMappings.Type;

export const KubeApiServerVersionConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    eventTtl: optionalKey(optionalRestJsonMember(DurationParameterConfig)),
    serviceNodePortRange: optionalKey(
      optionalRestJsonMember(PortRangeParameterConfig),
    ),
  }).annotate({ identifier: "KubeApiServerVersionConfig" }),
);

export type KubeApiServerVersionConfig = typeof KubeApiServerVersionConfig.Type;

export const KubeControllerManagerVersionConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      podGcControllerConfig: optionalKey(
        optionalRestJsonMember(PodGcControllerVersionConfig),
      ),
      horizontalPodAutoscalerControllerConfig: optionalKey(
        optionalRestJsonMember(HorizontalPodAutoscalerControllerVersionConfig),
      ),
    }).annotate({ identifier: "KubeControllerManagerVersionConfig" }),
  );

export type KubeControllerManagerVersionConfig =
  typeof KubeControllerManagerVersionConfig.Type;

export const ScoringStrategyConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    defaultValue: optionalKey(optionalRestJsonMember(ScoringStrategy)),
    constraints: optionalKey(
      optionalRestJsonMember(ScoringStrategyConstraints),
    ),
  }).annotate({ identifier: "ScoringStrategyConfig" }),
);

export type ScoringStrategyConfig = typeof ScoringStrategyConfig.Type;

export const CreateAddonResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    addon: optionalKey(optionalRestJsonMember(Addon)),
  }),
);

export type CreateAddonResponseContent = typeof CreateAddonResponseContent.Type;

export const DeleteAddonResponseContent = CreateAddonResponseContent;

export type DeleteAddonResponseContent = typeof DeleteAddonResponseContent.Type;

export const DescribeAddonResponseContent = CreateAddonResponseContent;

export type DescribeAddonResponseContent =
  typeof DescribeAddonResponseContent.Type;

export const CreateClusterRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(100),
      schemaPattern,
    ),
    version: optionalKey(optionalRestJsonMember(Schema_String)),
    roleArn: Schema_String,
    resourcesVpcConfig: VpcConfigRequest,
    kubernetesNetworkConfig: optionalKey(
      optionalRestJsonMember(KubernetesNetworkConfigRequest),
    ),
    logging: optionalKey(optionalRestJsonMember(Logging)),
    clientRequestToken: optionalKey(optionalRestJsonMember(Schema_String)),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
    encryptionConfig: optionalKey(
      optionalRestJsonMember(
        Schema_Array(EncryptionConfig).check(isMinLength(0), isMaxLength(1)),
      ),
    ),
    outpostConfig: optionalKey(optionalRestJsonMember(OutpostConfigRequest)),
    accessConfig: optionalKey(
      optionalRestJsonMember(CreateAccessConfigRequest),
    ),
    bootstrapSelfManagedAddons: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    upgradePolicy: optionalKey(optionalRestJsonMember(UpgradePolicyRequest)),
    zonalShiftConfig: optionalKey(
      optionalRestJsonMember(ZonalShiftConfigRequest),
    ),
    remoteNetworkConfig: optionalKey(
      optionalRestJsonMember(RemoteNetworkConfigRequest),
    ),
    computeConfig: optionalKey(optionalRestJsonMember(ComputeConfigRequest)),
    storageConfig: optionalKey(optionalRestJsonMember(StorageConfigRequest)),
    deletionProtection: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    controlPlaneScalingConfig: optionalKey(
      optionalRestJsonMember(ControlPlaneScalingConfig),
    ),
    kubeApiServerConfig: optionalKey(
      optionalRestJsonMember(KubeApiServerConfigRequest),
    ),
    kubeSchedulerConfig: optionalKey(
      optionalRestJsonMember(KubeSchedulerConfigRequest),
    ),
    kubeControllerManagerConfig: optionalKey(
      optionalRestJsonMember(KubeControllerManagerConfigRequest),
    ),
  }),
);

export type CreateClusterRequest = typeof CreateClusterRequest.Type;

export const UpdateClusterConfigRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String,
    resourcesVpcConfig: optionalKey(optionalRestJsonMember(VpcConfigRequest)),
    logging: optionalKey(optionalRestJsonMember(Logging)),
    clientRequestToken: optionalKey(optionalRestJsonMember(Schema_String)),
    accessConfig: optionalKey(
      optionalRestJsonMember(UpdateAccessConfigRequest),
    ),
    upgradePolicy: optionalKey(optionalRestJsonMember(UpgradePolicyRequest)),
    zonalShiftConfig: optionalKey(
      optionalRestJsonMember(ZonalShiftConfigRequest),
    ),
    computeConfig: optionalKey(optionalRestJsonMember(ComputeConfigRequest)),
    kubernetesNetworkConfig: optionalKey(
      optionalRestJsonMember(KubernetesNetworkConfigRequest),
    ),
    storageConfig: optionalKey(optionalRestJsonMember(StorageConfigRequest)),
    remoteNetworkConfig: optionalKey(
      optionalRestJsonMember(RemoteNetworkConfigRequest),
    ),
    deletionProtection: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    controlPlaneScalingConfig: optionalKey(
      optionalRestJsonMember(ControlPlaneScalingConfig),
    ),
    kubeApiServerConfig: optionalKey(
      optionalRestJsonMember(KubeApiServerConfigRequest),
    ),
    kubeSchedulerConfig: optionalKey(
      optionalRestJsonMember(KubeSchedulerConfigRequest),
    ),
    kubeControllerManagerConfig: optionalKey(
      optionalRestJsonMember(KubeControllerManagerConfigRequest),
    ),
  }),
);

export type UpdateClusterConfigRequest = typeof UpdateClusterConfigRequest.Type;

export const Cluster = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    arn: optionalKey(optionalRestJsonMember(Schema_String)),
    createdAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    version: optionalKey(optionalRestJsonMember(Schema_String)),
    endpoint: optionalKey(optionalRestJsonMember(Schema_String)),
    roleArn: optionalKey(optionalRestJsonMember(Schema_String)),
    resourcesVpcConfig: optionalKey(optionalRestJsonMember(VpcConfigResponse)),
    kubernetesNetworkConfig: optionalKey(
      optionalRestJsonMember(KubernetesNetworkConfigResponse),
    ),
    logging: optionalKey(optionalRestJsonMember(Logging)),
    identity: optionalKey(optionalRestJsonMember(Identity)),
    status: optionalKey(optionalRestJsonMember(ClusterStatus)),
    certificateAuthority: optionalKey(optionalRestJsonMember(Certificate)),
    clientRequestToken: optionalKey(optionalRestJsonMember(Schema_String)),
    platformVersion: optionalKey(optionalRestJsonMember(Schema_String)),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
    encryptionConfig: optionalKey(
      optionalRestJsonMember(
        Schema_Array(EncryptionConfig).check(isMinLength(0), isMaxLength(1)),
      ),
    ),
    connectorConfig: optionalKey(
      optionalRestJsonMember(ConnectorConfigResponse),
    ),
    id: optionalKey(optionalRestJsonMember(Schema_String)),
    health: optionalKey(optionalRestJsonMember(ClusterHealth)),
    outpostConfig: optionalKey(optionalRestJsonMember(OutpostConfigResponse)),
    accessConfig: optionalKey(optionalRestJsonMember(AccessConfigResponse)),
    upgradePolicy: optionalKey(optionalRestJsonMember(UpgradePolicyResponse)),
    zonalShiftConfig: optionalKey(
      optionalRestJsonMember(ZonalShiftConfigResponse),
    ),
    remoteNetworkConfig: optionalKey(
      optionalRestJsonMember(RemoteNetworkConfigResponse),
    ),
    computeConfig: optionalKey(optionalRestJsonMember(ComputeConfigResponse)),
    storageConfig: optionalKey(optionalRestJsonMember(StorageConfigResponse)),
    deletionProtection: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    controlPlaneScalingConfig: optionalKey(
      optionalRestJsonMember(ControlPlaneScalingConfig),
    ),
    kubeApiServerConfig: optionalKey(
      optionalRestJsonMember(KubeApiServerConfigResponse),
    ),
    kubeSchedulerConfig: optionalKey(
      optionalRestJsonMember(KubeSchedulerConfigResponse),
    ),
    kubeControllerManagerConfig: optionalKey(
      optionalRestJsonMember(KubeControllerManagerConfigResponse),
    ),
  }).annotate({ identifier: "Cluster" }),
);

export type Cluster = typeof Cluster.Type;

export const CreateFargateProfileResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      fargateProfile: optionalKey(optionalRestJsonMember(FargateProfile)),
    }),
  );

export type CreateFargateProfileResponseContent =
  typeof CreateFargateProfileResponseContent.Type;

export const DeleteFargateProfileResponseContent =
  CreateFargateProfileResponseContent;

export type DeleteFargateProfileResponseContent =
  typeof DeleteFargateProfileResponseContent.Type;

export const DescribeFargateProfileResponseContent =
  CreateFargateProfileResponseContent;

export type DescribeFargateProfileResponseContent =
  typeof DescribeFargateProfileResponseContent.Type;

export const CreateNodegroupResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      nodegroup: optionalKey(optionalRestJsonMember(Nodegroup)),
    }),
);

export type CreateNodegroupResponseContent =
  typeof CreateNodegroupResponseContent.Type;

export const DeleteNodegroupResponseContent = CreateNodegroupResponseContent;

export type DeleteNodegroupResponseContent =
  typeof DeleteNodegroupResponseContent.Type;

export const DescribeNodegroupResponseContent = CreateNodegroupResponseContent;

export type DescribeNodegroupResponseContent =
  typeof DescribeNodegroupResponseContent.Type;

export const DescribeInsightResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      insight: optionalKey(optionalRestJsonMember(Insight)),
    }),
);

export type DescribeInsightResponseContent =
  typeof DescribeInsightResponseContent.Type;

export const CapabilityConfigurationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      argoCd: optionalKey(optionalRestJsonMember(ArgoCdConfigRequest)),
      ack: optionalKey(optionalRestJsonMember(AckConfigRequest)),
    }).annotate({ identifier: "CapabilityConfigurationRequest" }),
);

export type CapabilityConfigurationRequest =
  typeof CapabilityConfigurationRequest.Type;

export const CapabilityConfigurationResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      argoCd: optionalKey(optionalRestJsonMember(ArgoCdConfigResponse)),
      ack: optionalKey(optionalRestJsonMember(AckConfigResponse)),
    }).annotate({ identifier: "CapabilityConfigurationResponse" }),
);

export type CapabilityConfigurationResponse =
  typeof CapabilityConfigurationResponse.Type;

export const UpdateArgoCdConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    rbacRoleMappings: optionalKey(optionalRestJsonMember(UpdateRoleMappings)),
    networkAccess: optionalKey(
      optionalRestJsonMember(ArgoCdNetworkAccessConfigRequest),
    ),
  }).annotate({ identifier: "UpdateArgoCdConfig" }),
);

export type UpdateArgoCdConfig = typeof UpdateArgoCdConfig.Type;

export const NodeResourcesFitVersionConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      scoringStrategy: optionalKey(
        optionalRestJsonMember(ScoringStrategyConfig),
      ),
    }).annotate({ identifier: "NodeResourcesFitVersionConfig" }),
);

export type NodeResourcesFitVersionConfig =
  typeof NodeResourcesFitVersionConfig.Type;

export const CreateClusterResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      cluster: optionalKey(optionalRestJsonMember(Cluster)),
    }),
);

export type CreateClusterResponseContent =
  typeof CreateClusterResponseContent.Type;

export const DeleteClusterResponseContent = CreateClusterResponseContent;

export type DeleteClusterResponseContent =
  typeof DeleteClusterResponseContent.Type;

export const DeregisterClusterResponseContent = CreateClusterResponseContent;

export type DeregisterClusterResponseContent =
  typeof DeregisterClusterResponseContent.Type;

export const DescribeClusterResponseContent = CreateClusterResponseContent;

export type DescribeClusterResponseContent =
  typeof DescribeClusterResponseContent.Type;

export const RegisterClusterResponseContent = CreateClusterResponseContent;

export type RegisterClusterResponseContent =
  typeof RegisterClusterResponseContent.Type;

export const CreateCapabilityRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    capabilityName: Schema_String,
    clusterName: Schema_String,
    clientRequestToken: optionalKey(optionalRestJsonMember(Schema_String)),
    type: CapabilityType,
    roleArn: Schema_String,
    configuration: optionalKey(
      optionalRestJsonMember(CapabilityConfigurationRequest),
    ),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
    deletePropagationPolicy: CapabilityDeletePropagationPolicy,
  }),
);

export type CreateCapabilityRequest = typeof CreateCapabilityRequest.Type;

export const Capability = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    capabilityName: optionalKey(optionalRestJsonMember(Schema_String)),
    arn: optionalKey(optionalRestJsonMember(Schema_String)),
    clusterName: optionalKey(optionalRestJsonMember(Schema_String)),
    type: optionalKey(optionalRestJsonMember(CapabilityType)),
    roleArn: optionalKey(optionalRestJsonMember(Schema_String)),
    status: optionalKey(optionalRestJsonMember(CapabilityStatus)),
    version: optionalKey(optionalRestJsonMember(Schema_String)),
    configuration: optionalKey(
      optionalRestJsonMember(CapabilityConfigurationResponse),
    ),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
    health: optionalKey(optionalRestJsonMember(CapabilityHealth)),
    createdAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    modifiedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    deletePropagationPolicy: optionalKey(
      optionalRestJsonMember(CapabilityDeletePropagationPolicy),
    ),
  }).annotate({ identifier: "Capability" }),
);

export type Capability = typeof Capability.Type;

export const UpdateCapabilityConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      argoCd: optionalKey(optionalRestJsonMember(UpdateArgoCdConfig)),
      ack: optionalKey(optionalRestJsonMember(UpdateAckConfig)),
    }).annotate({ identifier: "UpdateCapabilityConfiguration" }),
);

export type UpdateCapabilityConfiguration =
  typeof UpdateCapabilityConfiguration.Type;

export const KubeSchedulerVersionConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nodeResourcesFit: optionalKey(
      optionalRestJsonMember(NodeResourcesFitVersionConfig),
    ),
  }).annotate({ identifier: "KubeSchedulerVersionConfig" }),
);

export type KubeSchedulerVersionConfig = typeof KubeSchedulerVersionConfig.Type;

export const CreateCapabilityResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      capability: optionalKey(optionalRestJsonMember(Capability)),
    }),
);

export type CreateCapabilityResponseContent =
  typeof CreateCapabilityResponseContent.Type;

export const DeleteCapabilityResponseContent = CreateCapabilityResponseContent;

export type DeleteCapabilityResponseContent =
  typeof DeleteCapabilityResponseContent.Type;

export const DescribeCapabilityResponseContent =
  CreateCapabilityResponseContent;

export type DescribeCapabilityResponseContent =
  typeof DescribeCapabilityResponseContent.Type;

export const UpdateCapabilityRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clusterName: Schema_String,
    capabilityName: Schema_String,
    roleArn: optionalKey(optionalRestJsonMember(Schema_String)),
    configuration: optionalKey(
      optionalRestJsonMember(UpdateCapabilityConfiguration),
    ),
    clientRequestToken: optionalKey(optionalRestJsonMember(Schema_String)),
    deletePropagationPolicy: optionalKey(
      optionalRestJsonMember(CapabilityDeletePropagationPolicy),
    ),
  }),
);

export type UpdateCapabilityRequest = typeof UpdateCapabilityRequest.Type;

export const ControlPlaneConfigInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    kubeApiServerConfig: optionalKey(
      optionalRestJsonMember(KubeApiServerVersionConfig),
    ),
    kubeSchedulerConfig: optionalKey(
      optionalRestJsonMember(KubeSchedulerVersionConfig),
    ),
    kubeControllerManagerConfig: optionalKey(
      optionalRestJsonMember(KubeControllerManagerVersionConfig),
    ),
  }).annotate({ identifier: "ControlPlaneConfigInfo" }),
);

export type ControlPlaneConfigInfo = typeof ControlPlaneConfigInfo.Type;

export const ControlPlaneScalingTierInfo = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      tierName: optionalKey(optionalRestJsonMember(Schema_String)),
      apiRequestConcurrency: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      podSchedulingRatePerSecond: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      clusterDatabaseSizeGb: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      controlPlaneComponentConfigOverrides: optionalKey(
        optionalRestJsonMember(ControlPlaneConfigInfo),
      ),
    }).annotate({ identifier: "ControlPlaneScalingTierInfo" }),
);

export type ControlPlaneScalingTierInfo =
  typeof ControlPlaneScalingTierInfo.Type;

export const ClusterVersionInformation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clusterVersion: optionalKey(optionalRestJsonMember(Schema_String)),
    clusterType: optionalKey(optionalRestJsonMember(Schema_String)),
    defaultPlatformVersion: optionalKey(optionalRestJsonMember(Schema_String)),
    defaultVersion: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    releaseDate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    endOfStandardSupportDate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    endOfExtendedSupportDate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    status: optionalKey(optionalRestJsonMember(ClusterVersionStatus)),
    versionStatus: optionalKey(optionalRestJsonMember(VersionStatus)),
    kubernetesPatchVersion: optionalKey(optionalRestJsonMember(Schema_String)),
    controlPlaneScalingTiers: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ControlPlaneScalingTierInfo).check(
          isMinLength(0),
          isMaxLength(10),
        ),
      ),
    ),
    controlPlaneComponentConfig: optionalKey(
      optionalRestJsonMember(ControlPlaneConfigInfo),
    ),
  }).annotate({ identifier: "ClusterVersionInformation" }),
);

export type ClusterVersionInformation = typeof ClusterVersionInformation.Type;

export const DescribeClusterVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      clusterVersions: optionalKey(
        optionalRestJsonMember(Schema_Array(ClusterVersionInformation)),
      ),
    }),
  );

export type DescribeClusterVersionsResponseContent =
  typeof DescribeClusterVersionsResponseContent.Type;
