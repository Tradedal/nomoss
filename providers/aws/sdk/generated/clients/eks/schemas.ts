// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import * as Schema from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[0-9A-Za-z][A-Za-z0-9\\-_]*$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^[a-z0-9]([a-z0-9-]*[a-z0-9])?$", "u"),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-z][a-z0-9]*$", "u")),
);

export const ActivateCertificateAuthorityRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      clusterName: Schema.String,
      certificateAuthorityId: Schema.String,
      clientRequestToken: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
    }),
  );

export type ActivateCertificateAuthorityRequest =
  typeof ActivateCertificateAuthorityRequest.Type;

export const InvalidParameterException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    clusterName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    nodegroupName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    fargateProfileName: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    addonName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    subscriptionId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type InvalidParameterException = typeof InvalidParameterException.Type;

export const ResourceNotFoundException = InvalidParameterException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ServerException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    clusterName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    nodegroupName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    addonName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    subscriptionId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type ServerException = typeof ServerException.Type;

export const ServiceUnavailableException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
);

export type ServiceUnavailableException =
  typeof ServiceUnavailableException.Type;

export const InvalidRequestException = ServerException;

export type InvalidRequestException = typeof InvalidRequestException.Type;

export const ClientException = ServerException;

export type ClientException = typeof ClientException.Type;

export const ResourceInUseException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    clusterName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    nodegroupName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    addonName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type ResourceInUseException = typeof ResourceInUseException.Type;

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    clusterName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type ThrottlingException = typeof ThrottlingException.Type;

export const CancelUpdateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: Schema.String,
    updateId: Schema.String,
    clientRequestToken: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
  }),
);

export type CancelUpdateRequest = typeof CancelUpdateRequest.Type;

export const InvalidStateException = ThrottlingException;

export type InvalidStateException = typeof InvalidStateException.Type;

export const ResourceLimitExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      clusterName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      nodegroupName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      subscriptionId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
);

export type ResourceLimitExceededException =
  typeof ResourceLimitExceededException.Type;

export const AccessDeniedException = ServiceUnavailableException;

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const CreateCertificateAuthorityRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      clusterName: Schema.String,
      clientRequestToken: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
    }),
  );

export type CreateCertificateAuthorityRequest =
  typeof CreateCertificateAuthorityRequest.Type;

export const UnsupportedAvailabilityZoneException =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      clusterName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      nodegroupName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      validZones: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(Schema.String)),
      ),
    }),
  );

export type UnsupportedAvailabilityZoneException =
  typeof UnsupportedAvailabilityZoneException.Type;

export const DeleteAccessEntryRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    clusterName: Schema.String,
    principalArn: Schema.String,
  }),
);

export type DeleteAccessEntryRequest = typeof DeleteAccessEntryRequest.Type;

export const DeleteAddonRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    clusterName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
      schemaPattern,
    ),
    addonName: Schema.String,
    preserve: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
    ),
  }),
);

export type DeleteAddonRequest = typeof DeleteAddonRequest.Type;

export const DeleteCapabilityRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    clusterName: Schema.String,
    capabilityName: Schema.String,
  }),
);

export type DeleteCapabilityRequest = typeof DeleteCapabilityRequest.Type;

export const DeleteCertificateAuthorityRequest =
  ActivateCertificateAuthorityRequest;

export type DeleteCertificateAuthorityRequest =
  typeof DeleteCertificateAuthorityRequest.Type;

export const DeleteClusterRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: Schema.String,
  }),
);

export type DeleteClusterRequest = typeof DeleteClusterRequest.Type;

export const DeleteEksAnywhereSubscriptionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      id: Schema.String,
    }),
  );

export type DeleteEksAnywhereSubscriptionRequest =
  typeof DeleteEksAnywhereSubscriptionRequest.Type;

export const DeleteFargateProfileRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      clusterName: Schema.String,
      fargateProfileName: Schema.String,
    }),
);

export type DeleteFargateProfileRequest =
  typeof DeleteFargateProfileRequest.Type;

export const DeleteNodegroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    clusterName: Schema.String,
    nodegroupName: Schema.String,
  }),
);

export type DeleteNodegroupRequest = typeof DeleteNodegroupRequest.Type;

export const DeletePodIdentityAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      clusterName: Schema.String,
      associationId: Schema.String,
    }),
  );

export type DeletePodIdentityAssociationRequest =
  typeof DeletePodIdentityAssociationRequest.Type;

export const DeregisterClusterRequest = DeleteClusterRequest;

export type DeregisterClusterRequest = typeof DeregisterClusterRequest.Type;

export const DescribeAccessEntryRequest = DeleteAccessEntryRequest;

export type DescribeAccessEntryRequest = typeof DescribeAccessEntryRequest.Type;

export const DescribeAddonRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    clusterName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
      schemaPattern,
    ),
    addonName: Schema.String,
  }),
);

export type DescribeAddonRequest = typeof DescribeAddonRequest.Type;

export const DescribeAddonConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      addonName: Schema.String,
      addonVersion: Schema.String,
    }),
  );

export type DescribeAddonConfigurationRequest =
  typeof DescribeAddonConfigurationRequest.Type;

export const DescribeAddonVersionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      kubernetesVersion: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      maxResults: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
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
    }),
);

export type DescribeAddonVersionsRequest =
  typeof DescribeAddonVersionsRequest.Type;

export const DescribeCapabilityRequest = DeleteCapabilityRequest;

export type DescribeCapabilityRequest = typeof DescribeCapabilityRequest.Type;

export const DescribeCertificateAuthorityRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      clusterName: Schema.String,
      certificateAuthorityId: Schema.String,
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
  Schema.Struct({
    clusterName: Schema.String,
    id: Schema.String,
  }),
);

export type DescribeInsightRequest = typeof DescribeInsightRequest.Type;

export const DescribeInsightsRefreshRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      clusterName: Schema.String,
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
  Schema.Struct({
    name: Schema.String,
    updateId: Schema.String,
    nodegroupName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    addonName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    capabilityName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type DescribeUpdateRequest = typeof DescribeUpdateRequest.Type;

export const DisassociateAccessPolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      clusterName: Schema.String,
      principalArn: Schema.String,
      policyArn: Schema.String,
    }),
);

export type DisassociateAccessPolicyRequest =
  typeof DisassociateAccessPolicyRequest.Type;

export const ListAccessEntriesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    clusterName: Schema.String,
    associatedPolicyArn: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    maxResults: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type ListAccessEntriesRequest = typeof ListAccessEntriesRequest.Type;

export const ListAccessEntriesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      accessEntries: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(Schema.String)),
      ),
      nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
  );

export type ListAccessEntriesResponseContent =
  typeof ListAccessEntriesResponseContent.Type;

export const ListAccessPoliciesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    maxResults: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type ListAccessPoliciesRequest = typeof ListAccessPoliciesRequest.Type;

export const ListAddonsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    clusterName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
      schemaPattern,
    ),
    maxResults: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type ListAddonsRequest = typeof ListAddonsRequest.Type;

export const ListAddonsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    addons: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
    nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type ListAddonsResponseContent = typeof ListAddonsResponseContent.Type;

export const ListAssociatedAccessPoliciesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      clusterName: Schema.String,
      principalArn: Schema.String,
      maxResults: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema.isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
  );

export type ListAssociatedAccessPoliciesRequest =
  typeof ListAssociatedAccessPoliciesRequest.Type;

export const ListCapabilitiesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    clusterName: Schema.String,
    nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    maxResults: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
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
    Schema.Struct({
      clusterName: Schema.String,
      maxResults: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema.isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
  );

export type ListCertificateAuthoritiesRequest =
  typeof ListCertificateAuthoritiesRequest.Type;

export const ListClustersRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    maxResults: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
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
  }),
);

export type ListClustersRequest = typeof ListClustersRequest.Type;

export const ListClustersResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      clusters: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(Schema.String)),
      ),
      nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
);

export type ListClustersResponseContent =
  typeof ListClustersResponseContent.Type;

export const ListFargateProfilesRequest = ListCertificateAuthoritiesRequest;

export type ListFargateProfilesRequest = typeof ListFargateProfilesRequest.Type;

export const ListFargateProfilesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      fargateProfileNames: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(Schema.String)),
      ),
      nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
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
    Schema.Struct({
      nodegroups: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(Schema.String)),
      ),
      nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
);

export type ListNodegroupsResponseContent =
  typeof ListNodegroupsResponseContent.Type;

export const ListPodIdentityAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      clusterName: Schema.String,
      namespace: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      serviceAccount: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      maxResults: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema.isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
  );

export type ListPodIdentityAssociationsRequest =
  typeof ListPodIdentityAssociationsRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    resourceArn: Schema.String,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const BadRequestException = ServiceUnavailableException;

export type BadRequestException = typeof BadRequestException.Type;

export const NotFoundException = ServiceUnavailableException;

export type NotFoundException = typeof NotFoundException.Type;

export const ListUpdatesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: Schema.String,
    nodegroupName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    addonName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    capabilityName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    maxResults: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
  }),
);

export type ListUpdatesRequest = typeof ListUpdatesRequest.Type;

export const ListUpdatesResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    updateIds: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
    nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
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
  Schema.Struct({
    resourceArn: Schema.String,
    tagKeys: Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      ),
    ).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(50).annotate({
        expected: "a value with a length of at most 50",
      }),
    ),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateAccessEntryRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    clusterName: Schema.String,
    principalArn: Schema.String,
    kubernetesGroups: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
    clientRequestToken: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    username: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type UpdateAccessEntryRequest = typeof UpdateAccessEntryRequest.Type;

export const UpdateEksAnywhereSubscriptionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      id: Schema.String,
      autoRenew: Schema.Boolean.annotate({ default: false }),
      clientRequestToken: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
    }),
  );

export type UpdateEksAnywhereSubscriptionRequest =
  typeof UpdateEksAnywhereSubscriptionRequest.Type;

export const UpdatePodIdentityAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      clusterName: Schema.String,
      associationId: Schema.String,
      roleArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      clientRequestToken: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      disableSessionTags: Schema.optionalKey(
        optionalRestJsonMember(Schema.Boolean),
      ),
      targetRoleArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      policy: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
  );

export type UpdatePodIdentityAssociationRequest =
  typeof UpdatePodIdentityAssociationRequest.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(
    Schema.String,
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ).check(
    Schema.isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema.isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      ),
    ).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = typeof TagMap.Type;

export const ResolveConflicts = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "ResolveConflicts" }),
);

export type ResolveConflicts = typeof ResolveConflicts.Type;

export const AddonPodIdentityAssociations = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      serviceAccount: Schema.String,
      roleArn: Schema.String,
    }).annotate({ identifier: "AddonPodIdentityAssociations" }),
);

export type AddonPodIdentityAssociations =
  typeof AddonPodIdentityAssociations.Type;

export const AddonNamespaceConfigRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      namespace: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(63).annotate({
              expected: "a string with at most 63 code points",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "AddonNamespaceConfigRequest" }),
);

export type AddonNamespaceConfigRequest =
  typeof AddonNamespaceConfigRequest.Type;

export const CapabilityType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "CapabilityType" }),
);

export type CapabilityType = typeof CapabilityType.Type;

export const CapabilityDeletePropagationPolicy =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.String.annotate({ identifier: "CapabilityDeletePropagationPolicy" }),
  );

export type CapabilityDeletePropagationPolicy =
  typeof CapabilityDeletePropagationPolicy.Type;

export const ZonalShiftConfigRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    enabled: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
  }).annotate({ identifier: "ZonalShiftConfigRequest" }),
);

export type ZonalShiftConfigRequest = typeof ZonalShiftConfigRequest.Type;

export const ComputeConfigRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    enabled: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
    nodePools: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
    nodeRoleArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }).annotate({ identifier: "ComputeConfigRequest" }),
);

export type ComputeConfigRequest = typeof ComputeConfigRequest.Type;

export const EksAnywhereSubscriptionLicenseType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.String.annotate({
      identifier: "EksAnywhereSubscriptionLicenseType",
    }),
  );

export type EksAnywhereSubscriptionLicenseType =
  typeof EksAnywhereSubscriptionLicenseType.Type;

export const NodegroupScalingConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    minSize: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    maxSize: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    desiredSize: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "NodegroupScalingConfig" }),
);

export type NodegroupScalingConfig = typeof NodegroupScalingConfig.Type;

export const AMITypes = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "AMITypes" }),
);

export type AMITypes = typeof AMITypes.Type;

export const RemoteAccessConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ec2SshKey: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    sourceSecurityGroups: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
  }).annotate({ identifier: "RemoteAccessConfig" }),
);

export type RemoteAccessConfig = typeof RemoteAccessConfig.Type;

export const LabelsMap = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(
    Schema.String,
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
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
        Schema.isMaxCodePoints(63).annotate({
          expected: "a string with at most 63 code points",
        }),
      ),
    ).annotate({
      identifier: "labelsMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type LabelsMap = typeof LabelsMap.Type;

export const LaunchTemplateSpecification = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      version: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }).annotate({ identifier: "LaunchTemplateSpecification" }),
);

export type LaunchTemplateSpecification =
  typeof LaunchTemplateSpecification.Type;

export const CapacityTypes = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "CapacityTypes" }),
);

export type CapacityTypes = typeof CapacityTypes.Type;

export const AddonPodIdentityConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      serviceAccount: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      recommendedManagedPolicies: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(Schema.String)),
      ),
    }).annotate({ identifier: "AddonPodIdentityConfiguration" }),
);

export type AddonPodIdentityConfiguration =
  typeof AddonPodIdentityConfiguration.Type;

export const ClusterVersionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "ClusterVersionStatus" }),
);

export type ClusterVersionStatus = typeof ClusterVersionStatus.Type;

export const VersionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "VersionStatus" }),
);

export type VersionStatus = typeof VersionStatus.Type;

export const IdentityProviderConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    type: Schema.String,
    name: Schema.String,
  }).annotate({ identifier: "IdentityProviderConfig" }),
);

export type IdentityProviderConfig = typeof IdentityProviderConfig.Type;

export const InsightsRefreshStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "InsightsRefreshStatus" }),
);

export type InsightsRefreshStatus = typeof InsightsRefreshStatus.Type;

export const AccessPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    arn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }).annotate({ identifier: "AccessPolicy" }),
);

export type AccessPolicy = typeof AccessPolicy.Type;

export const EksAnywhereSubscriptionStatus = /* @__PURE__ */ initializeSchema(
  () => Schema.String.annotate({ identifier: "EksAnywhereSubscriptionStatus" }),
);

export type EksAnywhereSubscriptionStatus =
  typeof EksAnywhereSubscriptionStatus.Type;

export const PodIdentityAssociationSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      clusterName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      namespace: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      serviceAccount: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      associationArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      associationId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      ownerArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }).annotate({ identifier: "PodIdentityAssociationSummary" }),
);

export type PodIdentityAssociationSummary =
  typeof PodIdentityAssociationSummary.Type;

export const RollbackConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    timeoutMinutes: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
  }).annotate({ identifier: "RollbackConfig" }),
);

export type RollbackConfig = typeof RollbackConfig.Type;

export const UpdateStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "UpdateStatus" }),
);

export type UpdateStatus = typeof UpdateStatus.Type;

export const UpdateType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "UpdateType" }),
);

export type UpdateType = typeof UpdateType.Type;

export const CertificateAuthorityCreatedBy = /* @__PURE__ */ initializeSchema(
  () => Schema.String.annotate({ identifier: "CertificateAuthorityCreatedBy" }),
);

export type CertificateAuthorityCreatedBy =
  typeof CertificateAuthorityCreatedBy.Type;

export const CertificateAuthorityActivatedBy = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.annotate({ identifier: "CertificateAuthorityActivatedBy" }),
);

export type CertificateAuthorityActivatedBy =
  typeof CertificateAuthorityActivatedBy.Type;

export const CertificateAuthoritySigningStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.String.annotate({ identifier: "CertificateAuthoritySigningStatus" }),
  );

export type CertificateAuthoritySigningStatus =
  typeof CertificateAuthoritySigningStatus.Type;

export const CertificateAuthorityDistributionStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.String.annotate({
      identifier: "CertificateAuthorityDistributionStatus",
    }),
  );

export type CertificateAuthorityDistributionStatus =
  typeof CertificateAuthorityDistributionStatus.Type;

export const AccessScopeType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "AccessScopeType" }),
);

export type AccessScopeType = typeof AccessScopeType.Type;

export const Provider = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    keyArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }).annotate({ identifier: "Provider" }),
);

export type Provider = typeof Provider.Type;

export const RequiredClaimsMap = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(
    Schema.String,
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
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
        Schema.isMaxCodePoints(63).annotate({
          expected: "a string with at most 63 code points",
        }),
      ),
    ).annotate({
      identifier: "requiredClaimsMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type RequiredClaimsMap = typeof RequiredClaimsMap.Type;

export const AddonStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "AddonStatus" }),
);

export type AddonStatus = typeof AddonStatus.Type;

export const MarketplaceInformation = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    productId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    productUrl: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }).annotate({ identifier: "MarketplaceInformation" }),
);

export type MarketplaceInformation = typeof MarketplaceInformation.Type;

export const AddonNamespaceConfigResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      namespace: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(63).annotate({
              expected: "a string with at most 63 code points",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "AddonNamespaceConfigResponse" }),
);

export type AddonNamespaceConfigResponse =
  typeof AddonNamespaceConfigResponse.Type;

export const AckConfigRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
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
            Schema.isMaxCodePoints(63).annotate({
              expected: "a string with at most 63 code points",
            }),
            schemaPattern_3,
          ),
        ).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(200).annotate({
            expected: "a value with a length of at most 200",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "AckConfigRequest" }),
);

export type AckConfigRequest = typeof AckConfigRequest.Type;

export const CapabilityStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "CapabilityStatus" }),
);

export type CapabilityStatus = typeof CapabilityStatus.Type;

export const ControlPlaneEgressModeType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "ControlPlaneEgressModeType" }),
);

export type ControlPlaneEgressModeType = typeof ControlPlaneEgressModeType.Type;

export const IpFamily = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "IpFamily" }),
);

export type IpFamily = typeof IpFamily.Type;

export const AuthenticationMode = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "AuthenticationMode" }),
);

export type AuthenticationMode = typeof AuthenticationMode.Type;

export const SupportType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "SupportType" }),
);

export type SupportType = typeof SupportType.Type;

export const RemoteNodeNetwork = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    cidrs: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
  }).annotate({ identifier: "RemoteNodeNetwork" }),
);

export type RemoteNodeNetwork = typeof RemoteNodeNetwork.Type;

export const RemotePodNetwork = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    cidrs: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
  }).annotate({ identifier: "RemotePodNetwork" }),
);

export type RemotePodNetwork = typeof RemotePodNetwork.Type;

export const BlockStorage = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    enabled: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
  }).annotate({ identifier: "BlockStorage" }),
);

export type BlockStorage = typeof BlockStorage.Type;

export const ProvisionedControlPlaneTier = /* @__PURE__ */ initializeSchema(
  () => Schema.String.annotate({ identifier: "ProvisionedControlPlaneTier" }),
);

export type ProvisionedControlPlaneTier =
  typeof ProvisionedControlPlaneTier.Type;

export const ServiceNodePortRange = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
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
  }).annotate({ identifier: "ServiceNodePortRange" }),
);

export type ServiceNodePortRange = typeof ServiceNodePortRange.Type;

export const PodGcControllerConfigRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      terminatedPodGcThreshold: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema.isLessThanOrEqualTo(1000000).annotate({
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
    Schema.Struct({
      horizontalPodAutoscalerSyncPeriod: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
    }).annotate({
      identifier: "HorizontalPodAutoscalerControllerConfigRequest",
    }),
  );

export type HorizontalPodAutoscalerControllerConfigRequest =
  typeof HorizontalPodAutoscalerControllerConfigRequest.Type;

export const ClusterStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "ClusterStatus" }),
);

export type ClusterStatus = typeof ClusterStatus.Type;

export const ConnectorConfigResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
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
  }).annotate({ identifier: "ConnectorConfigResponse" }),
);

export type ConnectorConfigResponse = typeof ConnectorConfigResponse.Type;

export const ZonalShiftConfigResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    enabled: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
  }).annotate({ identifier: "ZonalShiftConfigResponse" }),
);

export type ZonalShiftConfigResponse = typeof ZonalShiftConfigResponse.Type;

export const ComputeConfigResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    enabled: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
    nodePools: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
    nodeRoleArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }).annotate({ identifier: "ComputeConfigResponse" }),
);

export type ComputeConfigResponse = typeof ComputeConfigResponse.Type;

export const EksAnywhereSubscriptionTermUnit = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.annotate({ identifier: "EksAnywhereSubscriptionTermUnit" }),
);

export type EksAnywhereSubscriptionTermUnit =
  typeof EksAnywhereSubscriptionTermUnit.Type;

export const License = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    token: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }).annotate({ identifier: "License" }),
);

export type License = typeof License.Type;

export const FargateProfileLabel = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, Schema.String).check(
    Schema.isPropertyNames(Schema.String).annotate({
      identifier: "FargateProfileLabel",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type FargateProfileLabel = typeof FargateProfileLabel.Type;

export const FargateProfileStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "FargateProfileStatus" }),
);

export type FargateProfileStatus = typeof FargateProfileStatus.Type;

export const TaintEffect = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "TaintEffect" }),
);

export type TaintEffect = typeof TaintEffect.Type;

export const NodegroupUpdateStrategies = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "NodegroupUpdateStrategies" }),
);

export type NodegroupUpdateStrategies = typeof NodegroupUpdateStrategies.Type;

export const WarmPoolState = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "WarmPoolState" }),
);

export type WarmPoolState = typeof WarmPoolState.Type;

export const NodegroupStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "NodegroupStatus" }),
);

export type NodegroupStatus = typeof NodegroupStatus.Type;

export const CertificateAuthorityValidity = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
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
    }).annotate({ identifier: "CertificateAuthorityValidity" }),
);

export type CertificateAuthorityValidity =
  typeof CertificateAuthorityValidity.Type;

export const CertificateAuthorityScheduledEvents =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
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
    }).annotate({ identifier: "CertificateAuthorityScheduledEvents" }),
  );

export type CertificateAuthorityScheduledEvents =
  typeof CertificateAuthorityScheduledEvents.Type;

export const Category = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "Category" }),
);

export type Category = typeof Category.Type;

export const AdditionalInfoMap = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, Schema.String).check(
    Schema.isPropertyNames(Schema.String).annotate({
      identifier: "AdditionalInfoMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type AdditionalInfoMap = typeof AdditionalInfoMap.Type;

export const InsightStatusValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "InsightStatusValue" }),
);

export type InsightStatusValue = typeof InsightStatusValue.Type;

export const ConnectorConfigProvider = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "ConnectorConfigProvider" }),
);

export type ConnectorConfigProvider = typeof ConnectorConfigProvider.Type;

export const UpdateAckConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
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
            Schema.isMaxCodePoints(63).annotate({
              expected: "a string with at most 63 code points",
            }),
            schemaPattern_3,
          ),
        ).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(200).annotate({
            expected: "a value with a length of at most 200",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "UpdateAckConfig" }),
);

export type UpdateAckConfig = typeof UpdateAckConfig.Type;

export const UpdateParamType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "UpdateParamType" }),
);

export type UpdateParamType = typeof UpdateParamType.Type;

export const ErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "ErrorCode" }),
);

export type ErrorCode = typeof ErrorCode.Type;

export const CancellationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "CancellationStatus" }),
);

export type CancellationStatus = typeof CancellationStatus.Type;

export const ArgoCdAwsIdcConfigRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    idcInstanceArn: Schema.String,
    idcRegion: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }).annotate({ identifier: "ArgoCdAwsIdcConfigRequest" }),
);

export type ArgoCdAwsIdcConfigRequest = typeof ArgoCdAwsIdcConfigRequest.Type;

export const ArgoCdNetworkAccessConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      vpceIds: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(Schema.String)),
      ),
    }).annotate({ identifier: "ArgoCdNetworkAccessConfigRequest" }),
  );

export type ArgoCdNetworkAccessConfigRequest =
  typeof ArgoCdNetworkAccessConfigRequest.Type;

export const AckConfigResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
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
            Schema.isMaxCodePoints(63).annotate({
              expected: "a string with at most 63 code points",
            }),
            schemaPattern_3,
          ),
        ).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(200).annotate({
            expected: "a value with a length of at most 200",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "AckConfigResponse" }),
);

export type AckConfigResponse = typeof AckConfigResponse.Type;

export const LogType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "LogType" }),
);

export type LogType = typeof LogType.Type;

export const SpreadLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "SpreadLevel" }),
);

export type SpreadLevel = typeof SpreadLevel.Type;

export const OIDC = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    issuer: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }).annotate({ identifier: "OIDC" }),
);

export type OIDC = typeof OIDC.Type;

export const PodGcControllerConfigResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      terminatedPodGcThreshold: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema.isLessThanOrEqualTo(1000000).annotate({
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
    Schema.Struct({
      horizontalPodAutoscalerSyncPeriod: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
    }).annotate({
      identifier: "HorizontalPodAutoscalerControllerConfigResponse",
    }),
  );

export type HorizontalPodAutoscalerControllerConfigResponse =
  typeof HorizontalPodAutoscalerControllerConfigResponse.Type;

export const RepairAction = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "RepairAction" }),
);

export type RepairAction = typeof RepairAction.Type;

export const AutoScalingGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }).annotate({ identifier: "AutoScalingGroup" }),
);

export type AutoScalingGroup = typeof AutoScalingGroup.Type;

export const Compatibility = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    clusterVersion: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    platformVersions: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
    defaultVersion: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "Compatibility" }),
);

export type Compatibility = typeof Compatibility.Type;

export const ConfigStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "configStatus" }),
);

export type ConfigStatus = typeof ConfigStatus.Type;

export const AddonCompatibilityDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    compatibleVersions: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
  }).annotate({ identifier: "AddonCompatibilityDetail" }),
);

export type AddonCompatibilityDetail = typeof AddonCompatibilityDetail.Type;

export const AddonIssueCode = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "AddonIssueCode" }),
);

export type AddonIssueCode = typeof AddonIssueCode.Type;

export const ArgoCdRole = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "ArgoCdRole" }),
);

export type ArgoCdRole = typeof ArgoCdRole.Type;

export const ArgoCdAwsIdcConfigResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    idcInstanceArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    idcRegion: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    idcManagedApplicationArn: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
  }).annotate({ identifier: "ArgoCdAwsIdcConfigResponse" }),
);

export type ArgoCdAwsIdcConfigResponse = typeof ArgoCdAwsIdcConfigResponse.Type;

export const ArgoCdNetworkAccessConfigResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      vpceIds: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(Schema.String)),
      ),
    }).annotate({ identifier: "ArgoCdNetworkAccessConfigResponse" }),
  );

export type ArgoCdNetworkAccessConfigResponse =
  typeof ArgoCdNetworkAccessConfigResponse.Type;

export const CapabilityIssueCode = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "CapabilityIssueCode" }),
);

export type CapabilityIssueCode = typeof CapabilityIssueCode.Type;

export const CrdManagementConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    managed: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
  }).annotate({ identifier: "CrdManagementConfiguration" }),
);

export type CrdManagementConfiguration = typeof CrdManagementConfiguration.Type;

export const ScoringStrategyType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "ScoringStrategyType" }),
);

export type ScoringStrategyType = typeof ScoringStrategyType.Type;

export const ResourceWeight = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(253).annotate({
            expected: "a string with at most 253 code points",
          }),
        ),
      ),
    ),
    weight: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "ResourceWeight" }),
);

export type ResourceWeight = typeof ResourceWeight.Type;

export const ClusterIssueCode = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "ClusterIssueCode" }),
);

export type ClusterIssueCode = typeof ClusterIssueCode.Type;

export const FargateProfileIssueCode = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "FargateProfileIssueCode" }),
);

export type FargateProfileIssueCode = typeof FargateProfileIssueCode.Type;

export const NodegroupIssueCode = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "NodegroupIssueCode" }),
);

export type NodegroupIssueCode = typeof NodegroupIssueCode.Type;

export const ClientStat = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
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
  }).annotate({ identifier: "ClientStat" }),
);

export type ClientStat = typeof ClientStat.Type;

export const SsoIdentityType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "SsoIdentityType" }),
);

export type SsoIdentityType = typeof SsoIdentityType.Type;

export const DurationConstraints = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    min: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    max: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }).annotate({ identifier: "DurationConstraints" }),
);

export type DurationConstraints = typeof DurationConstraints.Type;

export const IntegerRangeConstraint = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    min: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    max: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
  }).annotate({ identifier: "IntegerRangeConstraint" }),
);

export type IntegerRangeConstraint = typeof IntegerRangeConstraint.Type;

export const IntegerConstraints = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    min: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    max: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
  }).annotate({ identifier: "IntegerConstraints" }),
);

export type IntegerConstraints = typeof IntegerConstraints.Type;

export const AllowedValuesConstraint = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    allowedValues: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Array(Schema.String).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(20).annotate({
            expected: "a value with a length of at most 20",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "AllowedValuesConstraint" }),
);

export type AllowedValuesConstraint = typeof AllowedValuesConstraint.Type;

export const CreateAccessEntryRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    clusterName: Schema.String,
    principalArn: Schema.String,
    kubernetesGroups: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
    tags: Schema.optionalKey(optionalRestJsonMember(TagMap)),
    clientRequestToken: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    username: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type CreateAccessEntryRequest = typeof CreateAccessEntryRequest.Type;

export const CreatePodIdentityAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      clusterName: Schema.String,
      namespace: Schema.String,
      serviceAccount: Schema.String,
      roleArn: Schema.String,
      clientRequestToken: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      tags: Schema.optionalKey(optionalRestJsonMember(TagMap)),
      disableSessionTags: Schema.optionalKey(
        optionalRestJsonMember(Schema.Boolean),
      ),
      targetRoleArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      policy: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
  );

export type CreatePodIdentityAssociationRequest =
  typeof CreatePodIdentityAssociationRequest.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      tags: Schema.optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    resourceArn: Schema.String,
    tags: TagMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const AccessEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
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
  }).annotate({ identifier: "AccessEntry" }),
);

export type AccessEntry = typeof AccessEntry.Type;

export const PodIdentityAssociation = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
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
  }).annotate({ identifier: "PodIdentityAssociation" }),
);

export type PodIdentityAssociation = typeof PodIdentityAssociation.Type;

export const UpdateAddonRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    clusterName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
      schemaPattern,
    ),
    addonName: Schema.String,
    addonVersion: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    serviceAccountRoleArn: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        ),
      ),
    ),
    resolveConflicts: Schema.optionalKey(
      optionalRestJsonMember(ResolveConflicts),
    ),
    clientRequestToken: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    configurationValues: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    podIdentityAssociations: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(AddonPodIdentityAssociations)),
    ),
  }),
);

export type UpdateAddonRequest = typeof UpdateAddonRequest.Type;

export const CreateAddonRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    clusterName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
      schemaPattern,
    ),
    addonName: Schema.String,
    addonVersion: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    serviceAccountRoleArn: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        ),
      ),
    ),
    resolveConflicts: Schema.optionalKey(
      optionalRestJsonMember(ResolveConflicts),
    ),
    clientRequestToken: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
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
  }),
);

export type CreateAddonRequest = typeof CreateAddonRequest.Type;

export const UpdateLabelsPayload = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    addOrUpdateLabels: Schema.optionalKey(optionalRestJsonMember(LabelsMap)),
    removeLabels: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
  }).annotate({ identifier: "UpdateLabelsPayload" }),
);

export type UpdateLabelsPayload = typeof UpdateLabelsPayload.Type;

export const UpdateNodegroupVersionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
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
      clientRequestToken: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
    }),
);

export type UpdateNodegroupVersionRequest =
  typeof UpdateNodegroupVersionRequest.Type;

export const DescribeAddonConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      addonName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      addonVersion: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      configurationSchema: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      podIdentityConfiguration: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(AddonPodIdentityConfiguration)),
      ),
    }),
  );

export type DescribeAddonConfigurationResponseContent =
  typeof DescribeAddonConfigurationResponseContent.Type;

export const DescribeClusterVersionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      clusterType: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      maxResults: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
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
    }),
);

export type DescribeClusterVersionsRequest =
  typeof DescribeClusterVersionsRequest.Type;

export const DescribeIdentityProviderConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      clusterName: Schema.String,
      identityProviderConfig: IdentityProviderConfig,
    }),
  );

export type DescribeIdentityProviderConfigRequest =
  typeof DescribeIdentityProviderConfigRequest.Type;

export const DisassociateIdentityProviderConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      clusterName: Schema.String,
      identityProviderConfig: IdentityProviderConfig,
      clientRequestToken: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
    }),
  );

export type DisassociateIdentityProviderConfigRequest =
  typeof DisassociateIdentityProviderConfigRequest.Type;

export const ListIdentityProviderConfigsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      identityProviderConfigs: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(IdentityProviderConfig)),
      ),
      nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
  );

export type ListIdentityProviderConfigsResponseContent =
  typeof ListIdentityProviderConfigsResponseContent.Type;

export const DescribeInsightsRefreshResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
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
    }),
  );

export type DescribeInsightsRefreshResponseContent =
  typeof DescribeInsightsRefreshResponseContent.Type;

export const StartInsightsRefreshResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      status: Schema.optionalKey(optionalRestJsonMember(InsightsRefreshStatus)),
    }),
  );

export type StartInsightsRefreshResponseContent =
  typeof StartInsightsRefreshResponseContent.Type;

export const ListAccessPoliciesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      accessPolicies: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(AccessPolicy)),
      ),
      nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
  );

export type ListAccessPoliciesResponseContent =
  typeof ListAccessPoliciesResponseContent.Type;

export const ListEksAnywhereSubscriptionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      maxResults: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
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
    }),
  );

export type ListEksAnywhereSubscriptionsRequest =
  typeof ListEksAnywhereSubscriptionsRequest.Type;

export const ListPodIdentityAssociationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      associations: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(PodIdentityAssociationSummary)),
      ),
      nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
  );

export type ListPodIdentityAssociationsResponseContent =
  typeof ListPodIdentityAssociationsResponseContent.Type;

export const UpdateClusterVersionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      name: Schema.String,
      version: Schema.String,
      clientRequestToken: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      force: Schema.optionalKey(
        optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
      ),
      rollbackConfig: Schema.optionalKey(
        optionalRestJsonMember(RollbackConfig),
      ),
    }),
);

export type UpdateClusterVersionRequest =
  typeof UpdateClusterVersionRequest.Type;

export const ActiveCertificateAuthority = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    activatedBy: Schema.optionalKey(
      optionalRestJsonMember(CertificateAuthorityActivatedBy),
    ),
  }).annotate({ identifier: "ActiveCertificateAuthority" }),
);

export type ActiveCertificateAuthority = typeof ActiveCertificateAuthority.Type;

export const CertificateAuthoritySummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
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
    }).annotate({ identifier: "CertificateAuthoritySummary" }),
);

export type CertificateAuthoritySummary =
  typeof CertificateAuthoritySummary.Type;

export const AccessScope = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    type: Schema.optionalKey(optionalRestJsonMember(AccessScopeType)),
    namespaces: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
  }).annotate({ identifier: "AccessScope" }),
);

export type AccessScope = typeof AccessScope.Type;

export const EncryptionConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    resources: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
    provider: Schema.optionalKey(optionalRestJsonMember(Provider)),
  }).annotate({ identifier: "EncryptionConfig" }),
);

export type EncryptionConfig = typeof EncryptionConfig.Type;

export const OidcIdentityProviderConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      identityProviderConfigName: Schema.String,
      issuerUrl: Schema.String,
      clientId: Schema.String,
      usernameClaim: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      usernamePrefix: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      groupsClaim: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      groupsPrefix: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      requiredClaims: Schema.optionalKey(
        optionalRestJsonMember(RequiredClaimsMap),
      ),
    }).annotate({ identifier: "OidcIdentityProviderConfigRequest" }),
  );

export type OidcIdentityProviderConfigRequest =
  typeof OidcIdentityProviderConfigRequest.Type;

export const CapabilitySummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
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
  }).annotate({ identifier: "CapabilitySummary" }),
);

export type CapabilitySummary = typeof CapabilitySummary.Type;

export const VpcConfigRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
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
  }).annotate({ identifier: "VpcConfigRequest" }),
);

export type VpcConfigRequest = typeof VpcConfigRequest.Type;

export const VpcConfigResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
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
  }).annotate({ identifier: "VpcConfigResponse" }),
);

export type VpcConfigResponse = typeof VpcConfigResponse.Type;

export const CreateAccessConfigRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    bootstrapClusterCreatorAdminPermissions: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean),
    ),
    authenticationMode: Schema.optionalKey(
      optionalRestJsonMember(AuthenticationMode),
    ),
  }).annotate({ identifier: "CreateAccessConfigRequest" }),
);

export type CreateAccessConfigRequest = typeof CreateAccessConfigRequest.Type;

export const UpdateAccessConfigRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    authenticationMode: Schema.optionalKey(
      optionalRestJsonMember(AuthenticationMode),
    ),
  }).annotate({ identifier: "UpdateAccessConfigRequest" }),
);

export type UpdateAccessConfigRequest = typeof UpdateAccessConfigRequest.Type;

export const AccessConfigResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    bootstrapClusterCreatorAdminPermissions: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean),
    ),
    authenticationMode: Schema.optionalKey(
      optionalRestJsonMember(AuthenticationMode),
    ),
  }).annotate({ identifier: "AccessConfigResponse" }),
);

export type AccessConfigResponse = typeof AccessConfigResponse.Type;

export const UpgradePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    supportType: Schema.optionalKey(optionalRestJsonMember(SupportType)),
  }).annotate({ identifier: "UpgradePolicyRequest" }),
);

export type UpgradePolicyRequest = typeof UpgradePolicyRequest.Type;

export const UpgradePolicyResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    supportType: Schema.optionalKey(optionalRestJsonMember(SupportType)),
  }).annotate({ identifier: "UpgradePolicyResponse" }),
);

export type UpgradePolicyResponse = typeof UpgradePolicyResponse.Type;

export const RemoteNetworkConfigRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    remoteNodeNetworks: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Array(RemoteNodeNetwork).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(1).annotate({
            expected: "a value with a length of at most 1",
          }),
        ),
      ),
    ),
    remotePodNetworks: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Array(RemotePodNetwork).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(1).annotate({
            expected: "a value with a length of at most 1",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "RemoteNetworkConfigRequest" }),
);

export type RemoteNetworkConfigRequest = typeof RemoteNetworkConfigRequest.Type;

export const RemoteNetworkConfigResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      remoteNodeNetworks: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Array(RemoteNodeNetwork).check(
            Schema.isMinLength(0).annotate({
              expected: "a value with a length of at least 0",
            }),
            Schema.isMaxLength(1).annotate({
              expected: "a value with a length of at most 1",
            }),
          ),
        ),
      ),
      remotePodNetworks: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Array(RemotePodNetwork).check(
            Schema.isMinLength(0).annotate({
              expected: "a value with a length of at least 0",
            }),
            Schema.isMaxLength(1).annotate({
              expected: "a value with a length of at most 1",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "RemoteNetworkConfigResponse" }),
);

export type RemoteNetworkConfigResponse =
  typeof RemoteNetworkConfigResponse.Type;

export const StorageConfigRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    blockStorage: Schema.optionalKey(optionalRestJsonMember(BlockStorage)),
  }).annotate({ identifier: "StorageConfigRequest" }),
);

export type StorageConfigRequest = typeof StorageConfigRequest.Type;

export const StorageConfigResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    blockStorage: Schema.optionalKey(optionalRestJsonMember(BlockStorage)),
  }).annotate({ identifier: "StorageConfigResponse" }),
);

export type StorageConfigResponse = typeof StorageConfigResponse.Type;

export const ControlPlaneScalingConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    tier: Schema.optionalKey(
      optionalRestJsonMember(ProvisionedControlPlaneTier),
    ),
  }).annotate({ identifier: "ControlPlaneScalingConfig" }),
);

export type ControlPlaneScalingConfig = typeof ControlPlaneScalingConfig.Type;

export const KubeApiServerConfigRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    eventTtl: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    serviceNodePortRange: Schema.optionalKey(
      optionalRestJsonMember(ServiceNodePortRange),
    ),
  }).annotate({ identifier: "KubeApiServerConfigRequest" }),
);

export type KubeApiServerConfigRequest = typeof KubeApiServerConfigRequest.Type;

export const KubeApiServerConfigResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      eventTtl: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      serviceNodePortRange: Schema.optionalKey(
        optionalRestJsonMember(ServiceNodePortRange),
      ),
    }).annotate({ identifier: "KubeApiServerConfigResponse" }),
);

export type KubeApiServerConfigResponse =
  typeof KubeApiServerConfigResponse.Type;

export const KubeControllerManagerConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      podGcControllerConfig: Schema.optionalKey(
        optionalRestJsonMember(PodGcControllerConfigRequest),
      ),
      horizontalPodAutoscalerControllerConfig: Schema.optionalKey(
        optionalRestJsonMember(HorizontalPodAutoscalerControllerConfigRequest),
      ),
    }).annotate({ identifier: "KubeControllerManagerConfigRequest" }),
  );

export type KubeControllerManagerConfigRequest =
  typeof KubeControllerManagerConfigRequest.Type;

export const EksAnywhereSubscriptionTerm = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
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
    }).annotate({ identifier: "EksAnywhereSubscriptionTerm" }),
);

export type EksAnywhereSubscriptionTerm =
  typeof EksAnywhereSubscriptionTerm.Type;

export const FargateProfileSelector = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    namespace: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    labels: Schema.optionalKey(optionalRestJsonMember(FargateProfileLabel)),
  }).annotate({ identifier: "FargateProfileSelector" }),
);

export type FargateProfileSelector = typeof FargateProfileSelector.Type;

export const Taint = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    key: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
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
          Schema.isMaxCodePoints(63).annotate({
            expected: "a string with at most 63 code points",
          }),
        ),
      ),
    ),
    effect: Schema.optionalKey(optionalRestJsonMember(TaintEffect)),
  }).annotate({ identifier: "Taint" }),
);

export type Taint = typeof Taint.Type;

export const NodegroupUpdateConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    maxUnavailable: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    maxUnavailablePercentage: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    updateStrategy: Schema.optionalKey(
      optionalRestJsonMember(NodegroupUpdateStrategies),
    ),
  }).annotate({ identifier: "NodegroupUpdateConfig" }),
);

export type NodegroupUpdateConfig = typeof NodegroupUpdateConfig.Type;

export const WarmPoolConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    enabled: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
    minSize: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    maxGroupPreparedCapacity: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    poolState: Schema.optionalKey(optionalRestJsonMember(WarmPoolState)),
    reuseOnScaleIn: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
  }).annotate({ identifier: "WarmPoolConfig" }),
);

export type WarmPoolConfig = typeof WarmPoolConfig.Type;

export const CertificateAuthority = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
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
    rollbackAvailable: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean),
    ),
    data: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }).annotate({ identifier: "CertificateAuthority" }),
);

export type CertificateAuthority = typeof CertificateAuthority.Type;

export const InsightsFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    categories: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Category)),
    ),
    kubernetesVersions: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
    statuses: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(InsightStatusValue)),
    ),
  }).annotate({ identifier: "InsightsFilter" }),
);

export type InsightsFilter = typeof InsightsFilter.Type;

export const InsightStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    status: Schema.optionalKey(optionalRestJsonMember(InsightStatusValue)),
    reason: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }).annotate({ identifier: "InsightStatus" }),
);

export type InsightStatus = typeof InsightStatus.Type;

export const ConnectorConfigRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    roleArn: Schema.String,
    provider: ConnectorConfigProvider,
  }).annotate({ identifier: "ConnectorConfigRequest" }),
);

export type ConnectorConfigRequest = typeof ConnectorConfigRequest.Type;

export const UpdateParam = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    type: Schema.optionalKey(optionalRestJsonMember(UpdateParamType)),
    value: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }).annotate({ identifier: "UpdateParam" }),
);

export type UpdateParam = typeof UpdateParam.Type;

export const ErrorDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    errorCode: Schema.optionalKey(optionalRestJsonMember(ErrorCode)),
    errorMessage: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    resourceIds: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
  }).annotate({ identifier: "ErrorDetail" }),
);

export type ErrorDetail = typeof ErrorDetail.Type;

export const Cancellation = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    status: Schema.optionalKey(optionalRestJsonMember(CancellationStatus)),
    reason: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }).annotate({ identifier: "Cancellation" }),
);

export type Cancellation = typeof Cancellation.Type;

export const LogSetup = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    types: Schema.optionalKey(optionalRestJsonMember(Schema.Array(LogType))),
    enabled: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
  }).annotate({ identifier: "LogSetup" }),
);

export type LogSetup = typeof LogSetup.Type;

export const ControlPlanePlacementRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      groupName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      spreadLevel: Schema.optionalKey(optionalRestJsonMember(SpreadLevel)),
    }).annotate({ identifier: "ControlPlanePlacementRequest" }),
);

export type ControlPlanePlacementRequest =
  typeof ControlPlanePlacementRequest.Type;

export const EtcdPlacementRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    spreadLevel: Schema.optionalKey(optionalRestJsonMember(SpreadLevel)),
  }).annotate({ identifier: "EtcdPlacementRequest" }),
);

export type EtcdPlacementRequest = typeof EtcdPlacementRequest.Type;

export const ControlPlanePlacementResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      groupName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      spreadLevel: Schema.optionalKey(optionalRestJsonMember(SpreadLevel)),
    }).annotate({ identifier: "ControlPlanePlacementResponse" }),
);

export type ControlPlanePlacementResponse =
  typeof ControlPlanePlacementResponse.Type;

export const EtcdPlacementResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    spreadLevel: Schema.optionalKey(optionalRestJsonMember(SpreadLevel)),
  }).annotate({ identifier: "EtcdPlacementResponse" }),
);

export type EtcdPlacementResponse = typeof EtcdPlacementResponse.Type;

export const Identity = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    oidc: Schema.optionalKey(optionalRestJsonMember(OIDC)),
  }).annotate({ identifier: "Identity" }),
);

export type Identity = typeof Identity.Type;

export const KubeControllerManagerConfigResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      podGcControllerConfig: Schema.optionalKey(
        optionalRestJsonMember(PodGcControllerConfigResponse),
      ),
      horizontalPodAutoscalerControllerConfig: Schema.optionalKey(
        optionalRestJsonMember(HorizontalPodAutoscalerControllerConfigResponse),
      ),
    }).annotate({ identifier: "KubeControllerManagerConfigResponse" }),
  );

export type KubeControllerManagerConfigResponse =
  typeof KubeControllerManagerConfigResponse.Type;

export const NodeRepairConfigOverrides = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    nodeMonitoringCondition: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    nodeUnhealthyReason: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    minRepairWaitTimeMins: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    repairAction: Schema.optionalKey(optionalRestJsonMember(RepairAction)),
  }).annotate({ identifier: "NodeRepairConfigOverrides" }),
);

export type NodeRepairConfigOverrides = typeof NodeRepairConfigOverrides.Type;

export const NodegroupResources = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    autoScalingGroups: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(AutoScalingGroup)),
    ),
    remoteAccessSecurityGroup: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
  }).annotate({ identifier: "NodegroupResources" }),
);

export type NodegroupResources = typeof NodegroupResources.Type;

export const AddonVersionInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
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
  }).annotate({ identifier: "AddonVersionInfo" }),
);

export type AddonVersionInfo = typeof AddonVersionInfo.Type;

export const OidcIdentityProviderConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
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
    requiredClaims: Schema.optionalKey(
      optionalRestJsonMember(RequiredClaimsMap),
    ),
    tags: Schema.optionalKey(optionalRestJsonMember(TagMap)),
    status: Schema.optionalKey(optionalRestJsonMember(ConfigStatus)),
  }).annotate({ identifier: "OidcIdentityProviderConfig" }),
);

export type OidcIdentityProviderConfig = typeof OidcIdentityProviderConfig.Type;

export const AddonIssue = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    code: Schema.optionalKey(optionalRestJsonMember(AddonIssueCode)),
    message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    resourceIds: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
  }).annotate({ identifier: "AddonIssue" }),
);

export type AddonIssue = typeof AddonIssue.Type;

export const CapabilityIssue = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    code: Schema.optionalKey(optionalRestJsonMember(CapabilityIssueCode)),
    message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }).annotate({ identifier: "CapabilityIssue" }),
);

export type CapabilityIssue = typeof CapabilityIssue.Type;

export const GatewayApiConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    crds: Schema.optionalKey(
      optionalRestJsonMember(CrdManagementConfiguration),
    ),
  }).annotate({ identifier: "GatewayApiConfiguration" }),
);

export type GatewayApiConfiguration = typeof GatewayApiConfiguration.Type;

export const ScoringStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    type: Schema.optionalKey(optionalRestJsonMember(ScoringStrategyType)),
    resources: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Array(ResourceWeight).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(100).annotate({
            expected: "a value with a length of at most 100",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "ScoringStrategy" }),
);

export type ScoringStrategy = typeof ScoringStrategy.Type;

export const ClusterIssue = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    code: Schema.optionalKey(optionalRestJsonMember(ClusterIssueCode)),
    message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    resourceIds: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
  }).annotate({ identifier: "ClusterIssue" }),
);

export type ClusterIssue = typeof ClusterIssue.Type;

export const FargateProfileIssue = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    code: Schema.optionalKey(optionalRestJsonMember(FargateProfileIssueCode)),
    message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    resourceIds: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
  }).annotate({ identifier: "FargateProfileIssue" }),
);

export type FargateProfileIssue = typeof FargateProfileIssue.Type;

export const Issue = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    code: Schema.optionalKey(optionalRestJsonMember(NodegroupIssueCode)),
    message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    resourceIds: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
  }).annotate({ identifier: "Issue" }),
);

export type Issue = typeof Issue.Type;

export const DeprecationDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    usage: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    replacedWith: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    stopServingVersion: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    startServingReplacementVersion: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    clientStats: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(ClientStat)),
    ),
  }).annotate({ identifier: "DeprecationDetail" }),
);

export type DeprecationDetail = typeof DeprecationDetail.Type;

export const SsoIdentity = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    id: Schema.String,
    type: SsoIdentityType,
  }).annotate({ identifier: "SsoIdentity" }),
);

export type SsoIdentity = typeof SsoIdentity.Type;

export const DurationParameterConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    defaultValue: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    constraints: Schema.optionalKey(
      optionalRestJsonMember(DurationConstraints),
    ),
  }).annotate({ identifier: "DurationParameterConfig" }),
);

export type DurationParameterConfig = typeof DurationParameterConfig.Type;

export const PortRangeConstraints = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    minPort: Schema.optionalKey(optionalRestJsonMember(IntegerRangeConstraint)),
    maxPort: Schema.optionalKey(optionalRestJsonMember(IntegerRangeConstraint)),
  }).annotate({ identifier: "PortRangeConstraints" }),
);

export type PortRangeConstraints = typeof PortRangeConstraints.Type;

export const IntegerParameterConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    defaultValue: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    constraints: Schema.optionalKey(optionalRestJsonMember(IntegerConstraints)),
  }).annotate({ identifier: "IntegerParameterConfig" }),
);

export type IntegerParameterConfig = typeof IntegerParameterConfig.Type;

export const ResourceConstraints = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: Schema.optionalKey(optionalRestJsonMember(AllowedValuesConstraint)),
    weight: Schema.optionalKey(optionalRestJsonMember(IntegerRangeConstraint)),
  }).annotate({ identifier: "ResourceConstraints" }),
);

export type ResourceConstraints = typeof ResourceConstraints.Type;

export const CreateAccessEntryResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      accessEntry: Schema.optionalKey(optionalRestJsonMember(AccessEntry)),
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

export const CreatePodIdentityAssociationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      association: Schema.optionalKey(
        optionalRestJsonMember(PodIdentityAssociation),
      ),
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

export const Certificate = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    data: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    active: Schema.optionalKey(
      optionalRestJsonMember(ActiveCertificateAuthority),
    ),
  }).annotate({ identifier: "Certificate" }),
);

export type Certificate = typeof Certificate.Type;

export const ListCertificateAuthoritiesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      certificateAuthorities: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(CertificateAuthoritySummary)),
      ),
      nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
  );

export type ListCertificateAuthoritiesResponseContent =
  typeof ListCertificateAuthoritiesResponseContent.Type;

export const AssociateAccessPolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      clusterName: Schema.String,
      principalArn: Schema.String,
      policyArn: Schema.String,
      accessScope: AccessScope,
    }),
);

export type AssociateAccessPolicyRequest =
  typeof AssociateAccessPolicyRequest.Type;

export const AssociatedAccessPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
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
  }).annotate({ identifier: "AssociatedAccessPolicy" }),
);

export type AssociatedAccessPolicy = typeof AssociatedAccessPolicy.Type;

export const AssociateEncryptionConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      clusterName: Schema.String,
      encryptionConfig: Schema.Array(EncryptionConfig).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
      clientRequestToken: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
    }),
  );

export type AssociateEncryptionConfigRequest =
  typeof AssociateEncryptionConfigRequest.Type;

export const AssociateIdentityProviderConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      clusterName: Schema.String,
      oidc: OidcIdentityProviderConfigRequest,
      tags: Schema.optionalKey(optionalRestJsonMember(TagMap)),
      clientRequestToken: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
    }),
  );

export type AssociateIdentityProviderConfigRequest =
  typeof AssociateIdentityProviderConfigRequest.Type;

export const ListCapabilitiesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      capabilities: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(CapabilitySummary)),
      ),
      nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
);

export type ListCapabilitiesResponseContent =
  typeof ListCapabilitiesResponseContent.Type;

export const CreateEksAnywhereSubscriptionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      name: Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(100).annotate({
          expected: "a string with at most 100 code points",
        }),
        schemaPattern,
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
      clientRequestToken: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      tags: Schema.optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type CreateEksAnywhereSubscriptionRequest =
  typeof CreateEksAnywhereSubscriptionRequest.Type;

export const EksAnywhereSubscription = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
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
    term: Schema.optionalKey(
      optionalRestJsonMember(EksAnywhereSubscriptionTerm),
    ),
    status: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    autoRenew: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
    ),
    licenseArns: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
    licenses: Schema.optionalKey(optionalRestJsonMember(Schema.Array(License))),
    tags: Schema.optionalKey(optionalRestJsonMember(TagMap)),
  }).annotate({ identifier: "EksAnywhereSubscription" }),
);

export type EksAnywhereSubscription = typeof EksAnywhereSubscription.Type;

export const CreateFargateProfileRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      fargateProfileName: Schema.String,
      clusterName: Schema.String,
      podExecutionRoleArn: Schema.String,
      subnets: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(Schema.String)),
      ),
      selectors: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(FargateProfileSelector)),
      ),
      clientRequestToken: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      tags: Schema.optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type CreateFargateProfileRequest =
  typeof CreateFargateProfileRequest.Type;

export const UpdateTaintsPayload = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    addOrUpdateTaints: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Taint)),
    ),
    removeTaints: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Taint)),
    ),
  }).annotate({ identifier: "UpdateTaintsPayload" }),
);

export type UpdateTaintsPayload = typeof UpdateTaintsPayload.Type;

export const DescribeCertificateAuthorityResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      certificateAuthority: Schema.optionalKey(
        optionalRestJsonMember(CertificateAuthority),
      ),
    }),
  );

export type DescribeCertificateAuthorityResponseContent =
  typeof DescribeCertificateAuthorityResponseContent.Type;

export const ListInsightsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    clusterName: Schema.String,
    filter: Schema.optionalKey(optionalRestJsonMember(InsightsFilter)),
    maxResults: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type ListInsightsRequest = typeof ListInsightsRequest.Type;

export const InsightSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    category: Schema.optionalKey(optionalRestJsonMember(Category)),
    kubernetesVersion: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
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
  }).annotate({ identifier: "InsightSummary" }),
);

export type InsightSummary = typeof InsightSummary.Type;

export const InsightResourceDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    insightStatus: Schema.optionalKey(optionalRestJsonMember(InsightStatus)),
    kubernetesResourceUri: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    arn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }).annotate({ identifier: "InsightResourceDetail" }),
);

export type InsightResourceDetail = typeof InsightResourceDetail.Type;

export const RegisterClusterRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
      schemaPattern,
    ),
    connectorConfig: ConnectorConfigRequest,
    clientRequestToken: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    tags: Schema.optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type RegisterClusterRequest = typeof RegisterClusterRequest.Type;

export const Update = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    status: Schema.optionalKey(optionalRestJsonMember(UpdateStatus)),
    type: Schema.optionalKey(optionalRestJsonMember(UpdateType)),
    params: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(UpdateParam)),
    ),
    createdAt: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    errors: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(ErrorDetail)),
    ),
    cancellation: Schema.optionalKey(optionalRestJsonMember(Cancellation)),
  }).annotate({ identifier: "Update" }),
);

export type Update = typeof Update.Type;

export const Logging = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    clusterLogging: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(LogSetup)),
    ),
  }).annotate({ identifier: "Logging" }),
);

export type Logging = typeof Logging.Type;

export const OutpostConfigRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    outpostArns: Schema.Array(Schema.String),
    controlPlaneInstanceType: Schema.String,
    controlPlanePlacement: Schema.optionalKey(
      optionalRestJsonMember(ControlPlanePlacementRequest),
    ),
    etcdInstanceType: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    etcdPlacement: Schema.optionalKey(
      optionalRestJsonMember(EtcdPlacementRequest),
    ),
  }).annotate({ identifier: "OutpostConfigRequest" }),
);

export type OutpostConfigRequest = typeof OutpostConfigRequest.Type;

export const OutpostConfigResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    outpostArns: Schema.Array(Schema.String),
    controlPlaneInstanceType: Schema.String,
    controlPlanePlacement: Schema.optionalKey(
      optionalRestJsonMember(ControlPlanePlacementResponse),
    ),
    etcdInstanceType: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    etcdPlacement: Schema.optionalKey(
      optionalRestJsonMember(EtcdPlacementResponse),
    ),
  }).annotate({ identifier: "OutpostConfigResponse" }),
);

export type OutpostConfigResponse = typeof OutpostConfigResponse.Type;

export const NodeRepairConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    enabled: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
    maxUnhealthyNodeThresholdCount: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    maxUnhealthyNodeThresholdPercentage: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    maxParallelNodesRepairedCount: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    maxParallelNodesRepairedPercentage: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    nodeRepairConfigOverrides: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(NodeRepairConfigOverrides)),
    ),
  }).annotate({ identifier: "NodeRepairConfig" }),
);

export type NodeRepairConfig = typeof NodeRepairConfig.Type;

export const AddonInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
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
  }).annotate({ identifier: "AddonInfo" }),
);

export type AddonInfo = typeof AddonInfo.Type;

export const IdentityProviderConfigResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      oidc: Schema.optionalKey(
        optionalRestJsonMember(OidcIdentityProviderConfig),
      ),
    }).annotate({ identifier: "IdentityProviderConfigResponse" }),
);

export type IdentityProviderConfigResponse =
  typeof IdentityProviderConfigResponse.Type;

export const AddonHealth = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    issues: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(AddonIssue)),
    ),
  }).annotate({ identifier: "AddonHealth" }),
);

export type AddonHealth = typeof AddonHealth.Type;

export const CapabilityHealth = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    issues: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(CapabilityIssue)),
    ),
  }).annotate({ identifier: "CapabilityHealth" }),
);

export type CapabilityHealth = typeof CapabilityHealth.Type;

export const ElasticLoadBalancing = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    enabled: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
    gatewayApi: Schema.optionalKey(
      optionalRestJsonMember(GatewayApiConfiguration),
    ),
  }).annotate({ identifier: "ElasticLoadBalancing" }),
);

export type ElasticLoadBalancing = typeof ElasticLoadBalancing.Type;

export const NodeResourcesFitConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    scoringStrategy: Schema.optionalKey(
      optionalRestJsonMember(ScoringStrategy),
    ),
  }).annotate({ identifier: "NodeResourcesFitConfig" }),
);

export type NodeResourcesFitConfig = typeof NodeResourcesFitConfig.Type;

export const ClusterHealth = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    issues: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(ClusterIssue)),
    ),
  }).annotate({ identifier: "ClusterHealth" }),
);

export type ClusterHealth = typeof ClusterHealth.Type;

export const FargateProfileHealth = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    issues: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(FargateProfileIssue)),
    ),
  }).annotate({ identifier: "FargateProfileHealth" }),
);

export type FargateProfileHealth = typeof FargateProfileHealth.Type;

export const NodegroupHealth = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    issues: Schema.optionalKey(optionalRestJsonMember(Schema.Array(Issue))),
  }).annotate({ identifier: "NodegroupHealth" }),
);

export type NodegroupHealth = typeof NodegroupHealth.Type;

export const InsightCategorySpecificSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      deprecationDetails: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(DeprecationDetail)),
      ),
      addonCompatibilityDetails: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(AddonCompatibilityDetail)),
      ),
    }).annotate({ identifier: "InsightCategorySpecificSummary" }),
);

export type InsightCategorySpecificSummary =
  typeof InsightCategorySpecificSummary.Type;

export const ArgoCdRoleMapping = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    role: ArgoCdRole,
    identities: Schema.Array(SsoIdentity),
  }).annotate({ identifier: "ArgoCdRoleMapping" }),
);

export type ArgoCdRoleMapping = typeof ArgoCdRoleMapping.Type;

export const HorizontalPodAutoscalerControllerVersionConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      horizontalPodAutoscalerSyncPeriod: Schema.optionalKey(
        optionalRestJsonMember(DurationParameterConfig),
      ),
    }).annotate({
      identifier: "HorizontalPodAutoscalerControllerVersionConfig",
    }),
  );

export type HorizontalPodAutoscalerControllerVersionConfig =
  typeof HorizontalPodAutoscalerControllerVersionConfig.Type;

export const PortRangeParameterConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    defaultValue: Schema.optionalKey(
      optionalRestJsonMember(ServiceNodePortRange),
    ),
    constraints: Schema.optionalKey(
      optionalRestJsonMember(PortRangeConstraints),
    ),
  }).annotate({ identifier: "PortRangeParameterConfig" }),
);

export type PortRangeParameterConfig = typeof PortRangeParameterConfig.Type;

export const PodGcControllerVersionConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      terminatedPodGcThreshold: Schema.optionalKey(
        optionalRestJsonMember(IntegerParameterConfig),
      ),
    }).annotate({ identifier: "PodGcControllerVersionConfig" }),
);

export type PodGcControllerVersionConfig =
  typeof PodGcControllerVersionConfig.Type;

export const ScoringStrategyConstraints = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    scoringStrategy: Schema.optionalKey(
      optionalRestJsonMember(AllowedValuesConstraint),
    ),
    resources: Schema.optionalKey(optionalRestJsonMember(ResourceConstraints)),
  }).annotate({ identifier: "ScoringStrategyConstraints" }),
);

export type ScoringStrategyConstraints = typeof ScoringStrategyConstraints.Type;

export const AssociateAccessPolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      clusterName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      principalArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      associatedAccessPolicy: Schema.optionalKey(
        optionalRestJsonMember(AssociatedAccessPolicy),
      ),
    }),
  );

export type AssociateAccessPolicyResponseContent =
  typeof AssociateAccessPolicyResponseContent.Type;

export const ListAssociatedAccessPoliciesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      clusterName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      principalArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      associatedAccessPolicies: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(AssociatedAccessPolicy)),
      ),
    }),
  );

export type ListAssociatedAccessPoliciesResponseContent =
  typeof ListAssociatedAccessPoliciesResponseContent.Type;

export const CreateEksAnywhereSubscriptionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      subscription: Schema.optionalKey(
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
    Schema.Struct({
      subscriptions: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(EksAnywhereSubscription)),
      ),
      nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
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
    Schema.Struct({
      insights: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(InsightSummary)),
      ),
      nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
);

export type ListInsightsResponseContent =
  typeof ListInsightsResponseContent.Type;

export const ActivateCertificateAuthorityResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      update: Schema.optionalKey(optionalRestJsonMember(Update)),
      certificateAuthority: Schema.optionalKey(
        optionalRestJsonMember(CertificateAuthoritySummary),
      ),
    }),
  );

export type ActivateCertificateAuthorityResponseContent =
  typeof ActivateCertificateAuthorityResponseContent.Type;

export const AssociateEncryptionConfigResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      update: Schema.optionalKey(optionalRestJsonMember(Update)),
    }),
  );

export type AssociateEncryptionConfigResponseContent =
  typeof AssociateEncryptionConfigResponseContent.Type;

export const AssociateIdentityProviderConfigResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      update: Schema.optionalKey(optionalRestJsonMember(Update)),
      tags: Schema.optionalKey(optionalRestJsonMember(TagMap)),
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
  Schema.Struct({
    clusterName: Schema.String,
    nodegroupName: Schema.String,
    scalingConfig: Schema.optionalKey(
      optionalRestJsonMember(NodegroupScalingConfig),
    ),
    diskSize: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    subnets: Schema.Array(Schema.String),
    instanceTypes: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
    amiType: Schema.optionalKey(optionalRestJsonMember(AMITypes)),
    remoteAccess: Schema.optionalKey(
      optionalRestJsonMember(RemoteAccessConfig),
    ),
    nodeRole: Schema.String,
    labels: Schema.optionalKey(optionalRestJsonMember(LabelsMap)),
    taints: Schema.optionalKey(optionalRestJsonMember(Schema.Array(Taint))),
    tags: Schema.optionalKey(optionalRestJsonMember(TagMap)),
    clientRequestToken: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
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
  }),
);

export type CreateNodegroupRequest = typeof CreateNodegroupRequest.Type;

export const UpdateNodegroupConfigRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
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
      warmPoolConfig: Schema.optionalKey(
        optionalRestJsonMember(WarmPoolConfig),
      ),
      clientRequestToken: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
    }),
);

export type UpdateNodegroupConfigRequest =
  typeof UpdateNodegroupConfigRequest.Type;

export const DescribeAddonVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      addons: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(AddonInfo)),
      ),
      nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
  );

export type DescribeAddonVersionsResponseContent =
  typeof DescribeAddonVersionsResponseContent.Type;

export const DescribeIdentityProviderConfigResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      identityProviderConfig: Schema.optionalKey(
        optionalRestJsonMember(IdentityProviderConfigResponse),
      ),
    }),
  );

export type DescribeIdentityProviderConfigResponseContent =
  typeof DescribeIdentityProviderConfigResponseContent.Type;

export const Addon = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    addonName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    clusterName: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(100).annotate({
            expected: "a string with at most 100 code points",
          }),
          schemaPattern,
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
  }).annotate({ identifier: "Addon" }),
);

export type Addon = typeof Addon.Type;

export const KubernetesNetworkConfigRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      serviceIpv4Cidr: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      ipFamily: Schema.optionalKey(optionalRestJsonMember(IpFamily)),
      elasticLoadBalancing: Schema.optionalKey(
        optionalRestJsonMember(ElasticLoadBalancing),
      ),
    }).annotate({ identifier: "KubernetesNetworkConfigRequest" }),
);

export type KubernetesNetworkConfigRequest =
  typeof KubernetesNetworkConfigRequest.Type;

export const KubernetesNetworkConfigResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      serviceIpv4Cidr: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      serviceIpv6Cidr: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      ipFamily: Schema.optionalKey(optionalRestJsonMember(IpFamily)),
      elasticLoadBalancing: Schema.optionalKey(
        optionalRestJsonMember(ElasticLoadBalancing),
      ),
    }).annotate({ identifier: "KubernetesNetworkConfigResponse" }),
);

export type KubernetesNetworkConfigResponse =
  typeof KubernetesNetworkConfigResponse.Type;

export const KubeSchedulerConfigRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    nodeResourcesFit: Schema.optionalKey(
      optionalRestJsonMember(NodeResourcesFitConfig),
    ),
  }).annotate({ identifier: "KubeSchedulerConfigRequest" }),
);

export type KubeSchedulerConfigRequest = typeof KubeSchedulerConfigRequest.Type;

export const KubeSchedulerConfigResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      nodeResourcesFit: Schema.optionalKey(
        optionalRestJsonMember(NodeResourcesFitConfig),
      ),
    }).annotate({ identifier: "KubeSchedulerConfigResponse" }),
);

export type KubeSchedulerConfigResponse =
  typeof KubeSchedulerConfigResponse.Type;

export const FargateProfile = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    fargateProfileName: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    fargateProfileArn: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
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
  }).annotate({ identifier: "FargateProfile" }),
);

export type FargateProfile = typeof FargateProfile.Type;

export const Nodegroup = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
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
    remoteAccess: Schema.optionalKey(
      optionalRestJsonMember(RemoteAccessConfig),
    ),
    amiType: Schema.optionalKey(optionalRestJsonMember(AMITypes)),
    nodeRole: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    labels: Schema.optionalKey(optionalRestJsonMember(LabelsMap)),
    taints: Schema.optionalKey(optionalRestJsonMember(Schema.Array(Taint))),
    resources: Schema.optionalKey(optionalRestJsonMember(NodegroupResources)),
    diskSize: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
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
  }).annotate({ identifier: "Nodegroup" }),
);

export type Nodegroup = typeof Nodegroup.Type;

export const Insight = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    category: Schema.optionalKey(optionalRestJsonMember(Category)),
    kubernetesVersion: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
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
    additionalInfo: Schema.optionalKey(
      optionalRestJsonMember(AdditionalInfoMap),
    ),
    resources: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(InsightResourceDetail)),
    ),
    categorySpecificSummary: Schema.optionalKey(
      optionalRestJsonMember(InsightCategorySpecificSummary),
    ),
  }).annotate({ identifier: "Insight" }),
);

export type Insight = typeof Insight.Type;

export const ArgoCdConfigRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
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
          Schema.isMaxCodePoints(50).annotate({
            expected: "a string with at most 50 code points",
          }),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "ArgoCdConfigRequest" }),
);

export type ArgoCdConfigRequest = typeof ArgoCdConfigRequest.Type;

export const ArgoCdConfigResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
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
          Schema.isMaxCodePoints(50).annotate({
            expected: "a string with at most 50 code points",
          }),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "ArgoCdConfigResponse" }),
);

export type ArgoCdConfigResponse = typeof ArgoCdConfigResponse.Type;

export const UpdateRoleMappings = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    addOrUpdateRoleMappings: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(ArgoCdRoleMapping)),
    ),
    removeRoleMappings: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(ArgoCdRoleMapping)),
    ),
  }).annotate({ identifier: "UpdateRoleMappings" }),
);

export type UpdateRoleMappings = typeof UpdateRoleMappings.Type;

export const KubeApiServerVersionConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    eventTtl: Schema.optionalKey(
      optionalRestJsonMember(DurationParameterConfig),
    ),
    serviceNodePortRange: Schema.optionalKey(
      optionalRestJsonMember(PortRangeParameterConfig),
    ),
  }).annotate({ identifier: "KubeApiServerVersionConfig" }),
);

export type KubeApiServerVersionConfig = typeof KubeApiServerVersionConfig.Type;

export const KubeControllerManagerVersionConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      podGcControllerConfig: Schema.optionalKey(
        optionalRestJsonMember(PodGcControllerVersionConfig),
      ),
      horizontalPodAutoscalerControllerConfig: Schema.optionalKey(
        optionalRestJsonMember(HorizontalPodAutoscalerControllerVersionConfig),
      ),
    }).annotate({ identifier: "KubeControllerManagerVersionConfig" }),
  );

export type KubeControllerManagerVersionConfig =
  typeof KubeControllerManagerVersionConfig.Type;

export const ScoringStrategyConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    defaultValue: Schema.optionalKey(optionalRestJsonMember(ScoringStrategy)),
    constraints: Schema.optionalKey(
      optionalRestJsonMember(ScoringStrategyConstraints),
    ),
  }).annotate({ identifier: "ScoringStrategyConfig" }),
);

export type ScoringStrategyConfig = typeof ScoringStrategyConfig.Type;

export const CreateAddonResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    addon: Schema.optionalKey(optionalRestJsonMember(Addon)),
  }),
);

export type CreateAddonResponseContent = typeof CreateAddonResponseContent.Type;

export const DeleteAddonResponseContent = CreateAddonResponseContent;

export type DeleteAddonResponseContent = typeof DeleteAddonResponseContent.Type;

export const DescribeAddonResponseContent = CreateAddonResponseContent;

export type DescribeAddonResponseContent =
  typeof DescribeAddonResponseContent.Type;

export const CreateClusterRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
      schemaPattern,
    ),
    version: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    roleArn: Schema.String,
    resourcesVpcConfig: VpcConfigRequest,
    kubernetesNetworkConfig: Schema.optionalKey(
      optionalRestJsonMember(KubernetesNetworkConfigRequest),
    ),
    logging: Schema.optionalKey(optionalRestJsonMember(Logging)),
    clientRequestToken: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    tags: Schema.optionalKey(optionalRestJsonMember(TagMap)),
    encryptionConfig: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Array(EncryptionConfig).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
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
  }),
);

export type CreateClusterRequest = typeof CreateClusterRequest.Type;

export const UpdateClusterConfigRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: Schema.String,
    resourcesVpcConfig: Schema.optionalKey(
      optionalRestJsonMember(VpcConfigRequest),
    ),
    logging: Schema.optionalKey(optionalRestJsonMember(Logging)),
    clientRequestToken: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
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
  }),
);

export type UpdateClusterConfigRequest = typeof UpdateClusterConfigRequest.Type;

export const Cluster = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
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
    certificateAuthority: Schema.optionalKey(
      optionalRestJsonMember(Certificate),
    ),
    clientRequestToken: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    platformVersion: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    tags: Schema.optionalKey(optionalRestJsonMember(TagMap)),
    encryptionConfig: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Array(EncryptionConfig).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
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
  }).annotate({ identifier: "Cluster" }),
);

export type Cluster = typeof Cluster.Type;

export const CreateFargateProfileResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      fargateProfile: Schema.optionalKey(
        optionalRestJsonMember(FargateProfile),
      ),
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
    Schema.Struct({
      nodegroup: Schema.optionalKey(optionalRestJsonMember(Nodegroup)),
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
    Schema.Struct({
      insight: Schema.optionalKey(optionalRestJsonMember(Insight)),
    }),
);

export type DescribeInsightResponseContent =
  typeof DescribeInsightResponseContent.Type;

export const CapabilityConfigurationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      argoCd: Schema.optionalKey(optionalRestJsonMember(ArgoCdConfigRequest)),
      ack: Schema.optionalKey(optionalRestJsonMember(AckConfigRequest)),
    }).annotate({ identifier: "CapabilityConfigurationRequest" }),
);

export type CapabilityConfigurationRequest =
  typeof CapabilityConfigurationRequest.Type;

export const CapabilityConfigurationResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      argoCd: Schema.optionalKey(optionalRestJsonMember(ArgoCdConfigResponse)),
      ack: Schema.optionalKey(optionalRestJsonMember(AckConfigResponse)),
    }).annotate({ identifier: "CapabilityConfigurationResponse" }),
);

export type CapabilityConfigurationResponse =
  typeof CapabilityConfigurationResponse.Type;

export const UpdateArgoCdConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    rbacRoleMappings: Schema.optionalKey(
      optionalRestJsonMember(UpdateRoleMappings),
    ),
    networkAccess: Schema.optionalKey(
      optionalRestJsonMember(ArgoCdNetworkAccessConfigRequest),
    ),
  }).annotate({ identifier: "UpdateArgoCdConfig" }),
);

export type UpdateArgoCdConfig = typeof UpdateArgoCdConfig.Type;

export const NodeResourcesFitVersionConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      scoringStrategy: Schema.optionalKey(
        optionalRestJsonMember(ScoringStrategyConfig),
      ),
    }).annotate({ identifier: "NodeResourcesFitVersionConfig" }),
);

export type NodeResourcesFitVersionConfig =
  typeof NodeResourcesFitVersionConfig.Type;

export const CreateClusterResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      cluster: Schema.optionalKey(optionalRestJsonMember(Cluster)),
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
  Schema.Struct({
    capabilityName: Schema.String,
    clusterName: Schema.String,
    clientRequestToken: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    type: CapabilityType,
    roleArn: Schema.String,
    configuration: Schema.optionalKey(
      optionalRestJsonMember(CapabilityConfigurationRequest),
    ),
    tags: Schema.optionalKey(optionalRestJsonMember(TagMap)),
    deletePropagationPolicy: CapabilityDeletePropagationPolicy,
  }),
);

export type CreateCapabilityRequest = typeof CreateCapabilityRequest.Type;

export const Capability = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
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
  }).annotate({ identifier: "Capability" }),
);

export type Capability = typeof Capability.Type;

export const UpdateCapabilityConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      argoCd: Schema.optionalKey(optionalRestJsonMember(UpdateArgoCdConfig)),
      ack: Schema.optionalKey(optionalRestJsonMember(UpdateAckConfig)),
    }).annotate({ identifier: "UpdateCapabilityConfiguration" }),
);

export type UpdateCapabilityConfiguration =
  typeof UpdateCapabilityConfiguration.Type;

export const KubeSchedulerVersionConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    nodeResourcesFit: Schema.optionalKey(
      optionalRestJsonMember(NodeResourcesFitVersionConfig),
    ),
  }).annotate({ identifier: "KubeSchedulerVersionConfig" }),
);

export type KubeSchedulerVersionConfig = typeof KubeSchedulerVersionConfig.Type;

export const CreateCapabilityResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      capability: Schema.optionalKey(optionalRestJsonMember(Capability)),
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
  Schema.Struct({
    clusterName: Schema.String,
    capabilityName: Schema.String,
    roleArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    configuration: Schema.optionalKey(
      optionalRestJsonMember(UpdateCapabilityConfiguration),
    ),
    clientRequestToken: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    deletePropagationPolicy: Schema.optionalKey(
      optionalRestJsonMember(CapabilityDeletePropagationPolicy),
    ),
  }),
);

export type UpdateCapabilityRequest = typeof UpdateCapabilityRequest.Type;

export const ControlPlaneConfigInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    kubeApiServerConfig: Schema.optionalKey(
      optionalRestJsonMember(KubeApiServerVersionConfig),
    ),
    kubeSchedulerConfig: Schema.optionalKey(
      optionalRestJsonMember(KubeSchedulerVersionConfig),
    ),
    kubeControllerManagerConfig: Schema.optionalKey(
      optionalRestJsonMember(KubeControllerManagerVersionConfig),
    ),
  }).annotate({ identifier: "ControlPlaneConfigInfo" }),
);

export type ControlPlaneConfigInfo = typeof ControlPlaneConfigInfo.Type;

export const ControlPlaneScalingTierInfo = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      tierName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      apiRequestConcurrency: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      podSchedulingRatePerSecond: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      clusterDatabaseSizeGb: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      controlPlaneComponentConfigOverrides: Schema.optionalKey(
        optionalRestJsonMember(ControlPlaneConfigInfo),
      ),
    }).annotate({ identifier: "ControlPlaneScalingTierInfo" }),
);

export type ControlPlaneScalingTierInfo =
  typeof ControlPlaneScalingTierInfo.Type;

export const ClusterVersionInformation = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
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
        Schema.Array(ControlPlaneScalingTierInfo).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(10).annotate({
            expected: "a value with a length of at most 10",
          }),
        ),
      ),
    ),
    controlPlaneComponentConfig: Schema.optionalKey(
      optionalRestJsonMember(ControlPlaneConfigInfo),
    ),
  }).annotate({ identifier: "ClusterVersionInformation" }),
);

export type ClusterVersionInformation = typeof ClusterVersionInformation.Type;

export const DescribeClusterVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      clusterVersions: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(ClusterVersionInformation)),
      ),
    }),
  );

export type DescribeClusterVersionsResponseContent =
  typeof DescribeClusterVersionsResponseContent.Type;
