import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { Empty } from "effect/http-api/HttpApiSchema";
import { pick } from "effect/Struct";
import {
  AccessDeniedException,
  ActivateCertificateAuthorityRequest,
  ActivateCertificateAuthorityResponseContent,
  AssociateAccessPolicyRequest,
  AssociateAccessPolicyResponseContent,
  AssociateEncryptionConfigRequest,
  AssociateEncryptionConfigResponseContent,
  AssociateIdentityProviderConfigRequest,
  AssociateIdentityProviderConfigResponseContent,
  BadRequestException,
  CancelUpdateRequest,
  CancelUpdateResponseContent,
  ClientException,
  CreateAccessEntryRequest,
  CreateAccessEntryResponseContent,
  CreateAddonRequest,
  CreateAddonResponseContent,
  CreateCapabilityRequest,
  CreateCapabilityResponseContent,
  CreateCertificateAuthorityRequest,
  CreateCertificateAuthorityResponseContent,
  CreateClusterRequest,
  CreateClusterResponseContent,
  CreateEksAnywhereSubscriptionRequest,
  CreateEksAnywhereSubscriptionResponseContent,
  CreateFargateProfileRequest,
  CreateFargateProfileResponseContent,
  CreateNodegroupRequest,
  CreateNodegroupResponseContent,
  CreatePodIdentityAssociationRequest,
  CreatePodIdentityAssociationResponseContent,
  DeleteAccessEntryRequest,
  DeleteAddonRequest,
  DeleteAddonResponseContent,
  DeleteCapabilityRequest,
  DeleteCapabilityResponseContent,
  DeleteCertificateAuthorityRequest,
  DeleteCertificateAuthorityResponseContent,
  DeleteClusterRequest,
  DeleteClusterResponseContent,
  DeleteEksAnywhereSubscriptionRequest,
  DeleteEksAnywhereSubscriptionResponseContent,
  DeleteFargateProfileRequest,
  DeleteFargateProfileResponseContent,
  DeleteNodegroupRequest,
  DeleteNodegroupResponseContent,
  DeletePodIdentityAssociationRequest,
  DeletePodIdentityAssociationResponseContent,
  DeregisterClusterRequest,
  DeregisterClusterResponseContent,
  DescribeAccessEntryRequest,
  DescribeAccessEntryResponseContent,
  DescribeAddonConfigurationRequest,
  DescribeAddonConfigurationResponseContent,
  DescribeAddonRequest,
  DescribeAddonResponseContent,
  DescribeAddonVersionsRequest,
  DescribeAddonVersionsResponseContent,
  DescribeCapabilityRequest,
  DescribeCapabilityResponseContent,
  DescribeCertificateAuthorityRequest,
  DescribeCertificateAuthorityResponseContent,
  DescribeClusterRequest,
  DescribeClusterResponseContent,
  DescribeClusterVersionsRequest,
  DescribeClusterVersionsResponseContent,
  DescribeEksAnywhereSubscriptionRequest,
  DescribeEksAnywhereSubscriptionResponseContent,
  DescribeFargateProfileRequest,
  DescribeFargateProfileResponseContent,
  DescribeIdentityProviderConfigRequest,
  DescribeIdentityProviderConfigResponseContent,
  DescribeInsightRequest,
  DescribeInsightResponseContent,
  DescribeInsightsRefreshRequest,
  DescribeInsightsRefreshResponseContent,
  DescribeNodegroupRequest,
  DescribeNodegroupResponseContent,
  DescribePodIdentityAssociationRequest,
  DescribePodIdentityAssociationResponseContent,
  DescribeUpdateRequest,
  DescribeUpdateResponseContent,
  DisassociateAccessPolicyRequest,
  DisassociateIdentityProviderConfigRequest,
  DisassociateIdentityProviderConfigResponseContent,
  InvalidParameterException,
  InvalidRequestException,
  InvalidStateException,
  ListAccessEntriesRequest,
  ListAccessEntriesResponseContent,
  ListAccessPoliciesRequest,
  ListAccessPoliciesResponseContent,
  ListAddonsRequest,
  ListAddonsResponseContent,
  ListAssociatedAccessPoliciesRequest,
  ListAssociatedAccessPoliciesResponseContent,
  ListCapabilitiesRequest,
  ListCapabilitiesResponseContent,
  ListCertificateAuthoritiesRequest,
  ListCertificateAuthoritiesResponseContent,
  ListClustersRequest,
  ListClustersResponseContent,
  ListEksAnywhereSubscriptionsRequest,
  ListEksAnywhereSubscriptionsResponseContent,
  ListFargateProfilesRequest,
  ListFargateProfilesResponseContent,
  ListIdentityProviderConfigsRequest,
  ListIdentityProviderConfigsResponseContent,
  ListInsightsRequest,
  ListInsightsResponseContent,
  ListNodegroupsRequest,
  ListNodegroupsResponseContent,
  ListPodIdentityAssociationsRequest,
  ListPodIdentityAssociationsResponseContent,
  ListTagsForResourceRequest,
  ListTagsForResourceResponseContent,
  ListUpdatesRequest,
  ListUpdatesResponseContent,
  NotFoundException,
  RegisterClusterRequest,
  RegisterClusterResponseContent,
  ResourceInUseException,
  ResourceLimitExceededException,
  ResourceNotFoundException,
  ResourcePropagationDelayException,
  ServerException,
  ServiceUnavailableException,
  StartInsightsRefreshRequest,
  StartInsightsRefreshResponseContent,
  TagResourceRequest,
  ThrottlingException,
  UnsupportedAvailabilityZoneException,
  UntagResourceRequest,
  UpdateAccessEntryRequest,
  UpdateAccessEntryResponseContent,
  UpdateAddonRequest,
  UpdateAddonResponseContent,
  UpdateCapabilityRequest,
  UpdateCapabilityResponseContent,
  UpdateClusterConfigRequest,
  UpdateClusterConfigResponseContent,
  UpdateClusterVersionRequest,
  UpdateClusterVersionResponseContent,
  UpdateEksAnywhereSubscriptionRequest,
  UpdateEksAnywhereSubscriptionResponseContent,
  UpdateNodegroupConfigRequest,
  UpdateNodegroupConfigResponseContent,
  UpdateNodegroupVersionRequest,
  UpdateNodegroupVersionResponseContent,
  UpdatePodIdentityAssociationRequest,
  UpdatePodIdentityAssociationResponseContent,
} from "./schemas.js";

export const eksService: AwsServiceDefinition = {
  service: "com.amazonaws.eks#AWSWesleyFrontend",
  version: "2017-11-01",
  protocol: "restJson1",
  signingName: "eks",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://eks.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://eks.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://eks.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://eks.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://eks.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://eks.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://fips.eks.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://eks.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://eks-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://eks-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://eks-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://eks-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://eks-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://eks.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://eks.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://eks.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://eks.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://eks.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://eks.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://eks-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://eks-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://eks-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://eks-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://eks-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://eks-fips.{region}.api.amazonwebservices.eu",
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

const eksErrorInvalidParameterException = {
  name: "InvalidParameterException",
  retryable: null,
  schema: InvalidParameterException,
};

const eksErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const eksErrorServerException = {
  name: "ServerException",
  retryable: null,
  schema: ServerException,
};

const eksErrorServiceUnavailableException = {
  name: "ServiceUnavailableException",
  retryable: null,
  schema: ServiceUnavailableException,
};

const eksErrorInvalidRequestException = {
  name: "InvalidRequestException",
  retryable: null,
  schema: InvalidRequestException,
};

const eksErrorClientException = {
  name: "ClientException",
  retryable: null,
  schema: ClientException,
};

const eksErrorResourceInUseException = {
  name: "ResourceInUseException",
  retryable: null,
  schema: ResourceInUseException,
};

const eksErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: ThrottlingException,
};

const eksErrorInvalidStateException = {
  name: "InvalidStateException",
  retryable: null,
  schema: InvalidStateException,
};

const eksErrorResourceLimitExceededException = {
  name: "ResourceLimitExceededException",
  retryable: null,
  schema: ResourceLimitExceededException,
};

const eksErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const eksErrorUnsupportedAvailabilityZoneException = {
  name: "UnsupportedAvailabilityZoneException",
  retryable: null,
  schema: UnsupportedAvailabilityZoneException,
};

const eksErrorBadRequestException = {
  name: "BadRequestException",
  retryable: null,
  schema: BadRequestException,
};

const eksErrorNotFoundException = {
  name: "NotFoundException",
  retryable: null,
  schema: NotFoundException,
};

const eksErrorResourcePropagationDelayException = {
  name: "ResourcePropagationDelayException",
  retryable: null,
  schema: ResourcePropagationDelayException,
};

const activateCertificateAuthorityOperation = () =>
  ({
    name: "ActivateCertificateAuthority",
    method: "POST",
    path: "/clusters/:clusterName/certificate-authorities/:certificateAuthorityId/activate",
    idempotencyTokens: ["clientRequestToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: ActivateCertificateAuthorityRequest.mapFields(
        pick(["clusterName", "certificateAuthorityId"]),
      ),
      payload: ActivateCertificateAuthorityRequest.mapFields(
        pick(["clientRequestToken"]),
      ),
    },
    input: ActivateCertificateAuthorityRequest,
    output: ActivateCertificateAuthorityResponseContent,
    errors: [
      eksErrorInvalidParameterException,
      eksErrorResourceNotFoundException,
      eksErrorServerException,
      eksErrorServiceUnavailableException,
    ],
  }) as const;

const associateAccessPolicyOperation = () =>
  ({
    name: "AssociateAccessPolicy",
    method: "POST",
    path: "/clusters/:clusterName/access-entries/:principalArn/access-policies",
    rest: {
      status: 200,
    },
    requestFields: {
      params: AssociateAccessPolicyRequest.mapFields(
        pick(["clusterName", "principalArn"]),
      ),
      payload: AssociateAccessPolicyRequest.mapFields(
        pick(["policyArn", "accessScope"]),
      ),
    },
    input: AssociateAccessPolicyRequest,
    output: AssociateAccessPolicyResponseContent,
    errors: [
      eksErrorInvalidParameterException,
      eksErrorInvalidRequestException,
      eksErrorResourceNotFoundException,
      eksErrorServerException,
    ],
  }) as const;

const associateEncryptionConfigOperation = () =>
  ({
    name: "AssociateEncryptionConfig",
    method: "POST",
    path: "/clusters/:clusterName/encryption-config/associate",
    idempotencyTokens: ["clientRequestToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: AssociateEncryptionConfigRequest.mapFields(pick(["clusterName"])),
      payload: AssociateEncryptionConfigRequest.mapFields(
        pick(["encryptionConfig", "clientRequestToken"]),
      ),
    },
    input: AssociateEncryptionConfigRequest,
    output: AssociateEncryptionConfigResponseContent,
    errors: [
      eksErrorClientException,
      eksErrorInvalidParameterException,
      eksErrorInvalidRequestException,
      eksErrorResourceInUseException,
      eksErrorResourceNotFoundException,
      eksErrorServerException,
      eksErrorThrottlingException,
    ],
  }) as const;

const associateIdentityProviderConfigOperation = () =>
  ({
    name: "AssociateIdentityProviderConfig",
    method: "POST",
    path: "/clusters/:clusterName/identity-provider-configs/associate",
    idempotencyTokens: ["clientRequestToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: AssociateIdentityProviderConfigRequest.mapFields(
        pick(["clusterName"]),
      ),
      payload: AssociateIdentityProviderConfigRequest.mapFields(
        pick(["clientRequestToken", "oidc", "tags"]),
      ),
    },
    input: AssociateIdentityProviderConfigRequest,
    output: AssociateIdentityProviderConfigResponseContent,
    errors: [
      eksErrorClientException,
      eksErrorInvalidParameterException,
      eksErrorInvalidRequestException,
      eksErrorResourceInUseException,
      eksErrorResourceNotFoundException,
      eksErrorServerException,
      eksErrorThrottlingException,
    ],
  }) as const;

const cancelUpdateOperation = () =>
  ({
    name: "CancelUpdate",
    method: "POST",
    path: "/clusters/:name/updates/:updateId/cancel-update",
    idempotencyTokens: ["clientRequestToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: CancelUpdateRequest.mapFields(pick(["updateId", "name"])),
      payload: CancelUpdateRequest.mapFields(pick(["clientRequestToken"])),
    },
    input: CancelUpdateRequest,
    output: CancelUpdateResponseContent,
    errors: [
      eksErrorClientException,
      eksErrorInvalidParameterException,
      eksErrorInvalidRequestException,
      eksErrorInvalidStateException,
      eksErrorResourceInUseException,
      eksErrorResourceNotFoundException,
      eksErrorServerException,
      eksErrorThrottlingException,
    ],
  }) as const;

const createAccessEntryOperation = () =>
  ({
    name: "CreateAccessEntry",
    method: "POST",
    path: "/clusters/:clusterName/access-entries",
    idempotencyTokens: ["clientRequestToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateAccessEntryRequest.mapFields(pick(["clusterName"])),
      payload: CreateAccessEntryRequest.mapFields(
        pick([
          "kubernetesGroups",
          "clientRequestToken",
          "type",
          "principalArn",
          "tags",
          "username",
        ]),
      ),
    },
    input: CreateAccessEntryRequest,
    output: CreateAccessEntryResponseContent,
    errors: [
      eksErrorInvalidParameterException,
      eksErrorInvalidRequestException,
      eksErrorResourceInUseException,
      eksErrorResourceLimitExceededException,
      eksErrorResourceNotFoundException,
      eksErrorServerException,
    ],
  }) as const;

const createAddonOperation = () =>
  ({
    name: "CreateAddon",
    method: "POST",
    path: "/clusters/:clusterName/addons",
    idempotencyTokens: ["clientRequestToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateAddonRequest.mapFields(pick(["clusterName"])),
      payload: CreateAddonRequest.mapFields(
        pick([
          "resolveConflicts",
          "addonName",
          "clientRequestToken",
          "podIdentityAssociations",
          "namespaceConfig",
          "addonVersion",
          "serviceAccountRoleArn",
          "configurationValues",
          "tags",
        ]),
      ),
    },
    input: CreateAddonRequest,
    output: CreateAddonResponseContent,
    errors: [
      eksErrorClientException,
      eksErrorInvalidParameterException,
      eksErrorInvalidRequestException,
      eksErrorResourceInUseException,
      eksErrorResourceNotFoundException,
      eksErrorServerException,
    ],
  }) as const;

const createCapabilityOperation = () =>
  ({
    name: "CreateCapability",
    method: "POST",
    path: "/clusters/:clusterName/capabilities",
    idempotencyTokens: ["clientRequestToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateCapabilityRequest.mapFields(pick(["clusterName"])),
      payload: CreateCapabilityRequest.mapFields(
        pick([
          "clientRequestToken",
          "capabilityName",
          "configuration",
          "roleArn",
          "type",
          "deletePropagationPolicy",
          "tags",
        ]),
      ),
    },
    input: CreateCapabilityRequest,
    output: CreateCapabilityResponseContent,
    errors: [
      eksErrorAccessDeniedException,
      eksErrorInvalidParameterException,
      eksErrorInvalidRequestException,
      eksErrorResourceInUseException,
      eksErrorResourceLimitExceededException,
      eksErrorServerException,
      eksErrorThrottlingException,
    ],
  }) as const;

const createCertificateAuthorityOperation = () =>
  ({
    name: "CreateCertificateAuthority",
    method: "POST",
    path: "/clusters/:clusterName/certificate-authorities",
    idempotencyTokens: ["clientRequestToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateCertificateAuthorityRequest.mapFields(
        pick(["clusterName"]),
      ),
      payload: CreateCertificateAuthorityRequest.mapFields(
        pick(["clientRequestToken"]),
      ),
    },
    input: CreateCertificateAuthorityRequest,
    output: CreateCertificateAuthorityResponseContent,
    errors: [
      eksErrorInvalidParameterException,
      eksErrorResourceInUseException,
      eksErrorResourceLimitExceededException,
      eksErrorResourceNotFoundException,
      eksErrorServerException,
      eksErrorServiceUnavailableException,
    ],
  }) as const;

const createClusterOperation = () =>
  ({
    name: "CreateCluster",
    method: "POST",
    path: "/clusters",
    idempotencyTokens: ["clientRequestToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateClusterRequest.mapFields(
        pick([
          "encryptionConfig",
          "storageConfig",
          "computeConfig",
          "kubeSchedulerConfig",
          "zonalShiftConfig",
          "version",
          "tags",
          "remoteNetworkConfig",
          "deletionProtection",
          "controlPlaneScalingConfig",
          "bootstrapSelfManagedAddons",
          "upgradePolicy",
          "resourcesVpcConfig",
          "clientRequestToken",
          "kubeApiServerConfig",
          "roleArn",
          "name",
          "logging",
          "accessConfig",
          "kubernetesNetworkConfig",
          "outpostConfig",
          "kubeControllerManagerConfig",
        ]),
      ),
    },
    input: CreateClusterRequest,
    output: CreateClusterResponseContent,
    errors: [
      eksErrorClientException,
      eksErrorInvalidParameterException,
      eksErrorResourceInUseException,
      eksErrorResourceLimitExceededException,
      eksErrorServerException,
      eksErrorServiceUnavailableException,
      eksErrorUnsupportedAvailabilityZoneException,
    ],
  }) as const;

const createEksAnywhereSubscriptionOperation = () =>
  ({
    name: "CreateEksAnywhereSubscription",
    method: "POST",
    path: "/eks-anywhere-subscriptions",
    idempotencyTokens: ["clientRequestToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateEksAnywhereSubscriptionRequest.mapFields(
        pick([
          "licenseType",
          "licenseQuantity",
          "clientRequestToken",
          "name",
          "autoRenew",
          "term",
          "tags",
        ]),
      ),
    },
    input: CreateEksAnywhereSubscriptionRequest,
    output: CreateEksAnywhereSubscriptionResponseContent,
    errors: [
      eksErrorClientException,
      eksErrorInvalidParameterException,
      eksErrorResourceLimitExceededException,
      eksErrorServerException,
      eksErrorServiceUnavailableException,
    ],
  }) as const;

const createFargateProfileOperation = () =>
  ({
    name: "CreateFargateProfile",
    method: "POST",
    path: "/clusters/:clusterName/fargate-profiles",
    idempotencyTokens: ["clientRequestToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateFargateProfileRequest.mapFields(pick(["clusterName"])),
      payload: CreateFargateProfileRequest.mapFields(
        pick([
          "podExecutionRoleArn",
          "fargateProfileName",
          "clientRequestToken",
          "subnets",
          "selectors",
          "tags",
        ]),
      ),
    },
    input: CreateFargateProfileRequest,
    output: CreateFargateProfileResponseContent,
    errors: [
      eksErrorClientException,
      eksErrorInvalidParameterException,
      eksErrorInvalidRequestException,
      eksErrorResourceLimitExceededException,
      eksErrorServerException,
      eksErrorUnsupportedAvailabilityZoneException,
    ],
  }) as const;

const createNodegroupOperation = () =>
  ({
    name: "CreateNodegroup",
    method: "POST",
    path: "/clusters/:clusterName/node-groups",
    idempotencyTokens: ["clientRequestToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateNodegroupRequest.mapFields(pick(["clusterName"])),
      payload: CreateNodegroupRequest.mapFields(
        pick([
          "scalingConfig",
          "warmPoolConfig",
          "instanceTypes",
          "capacityType",
          "releaseVersion",
          "taints",
          "nodeRepairConfig",
          "version",
          "labels",
          "tags",
          "diskSize",
          "nodegroupName",
          "clientRequestToken",
          "updateConfig",
          "nodeRole",
          "launchTemplate",
          "subnets",
          "amiType",
          "remoteAccess",
        ]),
      ),
    },
    input: CreateNodegroupRequest,
    output: CreateNodegroupResponseContent,
    errors: [
      eksErrorClientException,
      eksErrorInvalidParameterException,
      eksErrorInvalidRequestException,
      eksErrorResourceInUseException,
      eksErrorResourceLimitExceededException,
      eksErrorServerException,
      eksErrorServiceUnavailableException,
    ],
  }) as const;

const createPodIdentityAssociationOperation = () =>
  ({
    name: "CreatePodIdentityAssociation",
    method: "POST",
    path: "/clusters/:clusterName/pod-identity-associations",
    idempotencyTokens: ["clientRequestToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreatePodIdentityAssociationRequest.mapFields(
        pick(["clusterName"]),
      ),
      payload: CreatePodIdentityAssociationRequest.mapFields(
        pick([
          "targetRoleArn",
          "clientRequestToken",
          "roleArn",
          "workloadIdentityConfig",
          "namespace",
          "serviceAccount",
          "disableSessionTags",
          "tags",
          "policy",
        ]),
      ),
    },
    input: CreatePodIdentityAssociationRequest,
    output: CreatePodIdentityAssociationResponseContent,
    errors: [
      eksErrorInvalidParameterException,
      eksErrorInvalidRequestException,
      eksErrorResourceInUseException,
      eksErrorResourceLimitExceededException,
      eksErrorResourceNotFoundException,
      eksErrorServerException,
    ],
  }) as const;

const deleteAccessEntryOperation = () =>
  ({
    name: "DeleteAccessEntry",
    method: "DELETE",
    path: "/clusters/:clusterName/access-entries/:principalArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteAccessEntryRequest.mapFields(
        pick(["clusterName", "principalArn"]),
      ),
    },
    input: DeleteAccessEntryRequest,
    output: Empty(200),
    errors: [
      eksErrorInvalidRequestException,
      eksErrorResourceNotFoundException,
      eksErrorServerException,
    ],
  }) as const;

const deleteAddonOperation = () =>
  ({
    name: "DeleteAddon",
    method: "DELETE",
    path: "/clusters/:clusterName/addons/:addonName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteAddonRequest.mapFields(pick(["addonName", "clusterName"])),
      query: DeleteAddonRequest.mapFields(pick(["preserve"])),
    },
    input: DeleteAddonRequest,
    output: DeleteAddonResponseContent,
    errors: [
      eksErrorClientException,
      eksErrorInvalidParameterException,
      eksErrorInvalidRequestException,
      eksErrorResourceNotFoundException,
      eksErrorServerException,
    ],
  }) as const;

const deleteCapabilityOperation = () =>
  ({
    name: "DeleteCapability",
    method: "DELETE",
    path: "/clusters/:clusterName/capabilities/:capabilityName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteCapabilityRequest.mapFields(
        pick(["capabilityName", "clusterName"]),
      ),
    },
    input: DeleteCapabilityRequest,
    output: DeleteCapabilityResponseContent,
    errors: [
      eksErrorAccessDeniedException,
      eksErrorInvalidParameterException,
      eksErrorResourceInUseException,
      eksErrorResourceNotFoundException,
      eksErrorServerException,
    ],
  }) as const;

const deleteCertificateAuthorityOperation = () =>
  ({
    name: "DeleteCertificateAuthority",
    method: "DELETE",
    path: "/clusters/:clusterName/certificate-authorities/:certificateAuthorityId",
    idempotencyTokens: ["clientRequestToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteCertificateAuthorityRequest.mapFields(
        pick(["clusterName", "certificateAuthorityId"]),
      ),
      query: DeleteCertificateAuthorityRequest.mapFields(
        pick(["clientRequestToken"]),
      ),
    },
    input: DeleteCertificateAuthorityRequest,
    output: DeleteCertificateAuthorityResponseContent,
    errors: [
      eksErrorInvalidParameterException,
      eksErrorResourceInUseException,
      eksErrorResourceNotFoundException,
      eksErrorServerException,
      eksErrorServiceUnavailableException,
    ],
  }) as const;

const deleteClusterOperation = () =>
  ({
    name: "DeleteCluster",
    method: "DELETE",
    path: "/clusters/:name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteClusterRequest.mapFields(pick(["name"])),
    },
    input: DeleteClusterRequest,
    output: DeleteClusterResponseContent,
    errors: [
      eksErrorClientException,
      eksErrorInvalidRequestException,
      eksErrorResourceInUseException,
      eksErrorResourceNotFoundException,
      eksErrorServerException,
      eksErrorServiceUnavailableException,
    ],
  }) as const;

const deleteEksAnywhereSubscriptionOperation = () =>
  ({
    name: "DeleteEksAnywhereSubscription",
    method: "DELETE",
    path: "/eks-anywhere-subscriptions/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteEksAnywhereSubscriptionRequest.mapFields(pick(["id"])),
    },
    input: DeleteEksAnywhereSubscriptionRequest,
    output: DeleteEksAnywhereSubscriptionResponseContent,
    errors: [
      eksErrorClientException,
      eksErrorInvalidRequestException,
      eksErrorResourceNotFoundException,
      eksErrorServerException,
    ],
  }) as const;

const deleteFargateProfileOperation = () =>
  ({
    name: "DeleteFargateProfile",
    method: "DELETE",
    path: "/clusters/:clusterName/fargate-profiles/:fargateProfileName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteFargateProfileRequest.mapFields(
        pick(["fargateProfileName", "clusterName"]),
      ),
    },
    input: DeleteFargateProfileRequest,
    output: DeleteFargateProfileResponseContent,
    errors: [
      eksErrorClientException,
      eksErrorInvalidParameterException,
      eksErrorResourceNotFoundException,
      eksErrorServerException,
    ],
  }) as const;

const deleteNodegroupOperation = () =>
  ({
    name: "DeleteNodegroup",
    method: "DELETE",
    path: "/clusters/:clusterName/node-groups/:nodegroupName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteNodegroupRequest.mapFields(
        pick(["nodegroupName", "clusterName"]),
      ),
    },
    input: DeleteNodegroupRequest,
    output: DeleteNodegroupResponseContent,
    errors: [
      eksErrorClientException,
      eksErrorInvalidParameterException,
      eksErrorResourceInUseException,
      eksErrorResourceNotFoundException,
      eksErrorServerException,
      eksErrorServiceUnavailableException,
    ],
  }) as const;

const deletePodIdentityAssociationOperation = () =>
  ({
    name: "DeletePodIdentityAssociation",
    method: "DELETE",
    path: "/clusters/:clusterName/pod-identity-associations/:associationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeletePodIdentityAssociationRequest.mapFields(
        pick(["clusterName", "associationId"]),
      ),
    },
    input: DeletePodIdentityAssociationRequest,
    output: DeletePodIdentityAssociationResponseContent,
    errors: [
      eksErrorInvalidParameterException,
      eksErrorInvalidRequestException,
      eksErrorResourceNotFoundException,
      eksErrorServerException,
    ],
  }) as const;

const deregisterClusterOperation = () =>
  ({
    name: "DeregisterCluster",
    method: "DELETE",
    path: "/cluster-registrations/:name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeregisterClusterRequest.mapFields(pick(["name"])),
    },
    input: DeregisterClusterRequest,
    output: DeregisterClusterResponseContent,
    errors: [
      eksErrorAccessDeniedException,
      eksErrorClientException,
      eksErrorResourceInUseException,
      eksErrorResourceNotFoundException,
      eksErrorServerException,
      eksErrorServiceUnavailableException,
    ],
  }) as const;

const describeAccessEntryOperation = () =>
  ({
    name: "DescribeAccessEntry",
    method: "GET",
    path: "/clusters/:clusterName/access-entries/:principalArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribeAccessEntryRequest.mapFields(
        pick(["clusterName", "principalArn"]),
      ),
    },
    input: DescribeAccessEntryRequest,
    output: DescribeAccessEntryResponseContent,
    errors: [
      eksErrorInvalidRequestException,
      eksErrorResourceNotFoundException,
      eksErrorServerException,
    ],
  }) as const;

const describeAddonOperation = () =>
  ({
    name: "DescribeAddon",
    method: "GET",
    path: "/clusters/:clusterName/addons/:addonName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribeAddonRequest.mapFields(
        pick(["addonName", "clusterName"]),
      ),
    },
    input: DescribeAddonRequest,
    output: DescribeAddonResponseContent,
    errors: [
      eksErrorClientException,
      eksErrorInvalidParameterException,
      eksErrorInvalidRequestException,
      eksErrorResourceNotFoundException,
      eksErrorServerException,
    ],
  }) as const;

const describeAddonConfigurationOperation = () =>
  ({
    name: "DescribeAddonConfiguration",
    method: "GET",
    path: "/addons/configuration-schemas",
    rest: {
      status: 200,
    },
    requestFields: {
      query: DescribeAddonConfigurationRequest.mapFields(
        pick(["addonName", "addonVersion"]),
      ),
    },
    input: DescribeAddonConfigurationRequest,
    output: DescribeAddonConfigurationResponseContent,
    errors: [
      eksErrorInvalidParameterException,
      eksErrorResourceNotFoundException,
      eksErrorServerException,
    ],
  }) as const;

const describeAddonVersionsOperation = () =>
  ({
    name: "DescribeAddonVersions",
    method: "GET",
    path: "/addons/supported-versions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: DescribeAddonVersionsRequest.mapFields(
        pick([
          "types",
          "addonName",
          "maxResults",
          "nextToken",
          "publishers",
          "owners",
          "kubernetesVersion",
        ]),
      ),
    },
    input: DescribeAddonVersionsRequest,
    output: DescribeAddonVersionsResponseContent,
    errors: [
      eksErrorInvalidParameterException,
      eksErrorResourceNotFoundException,
      eksErrorServerException,
    ],
  }) as const;

const describeCapabilityOperation = () =>
  ({
    name: "DescribeCapability",
    method: "GET",
    path: "/clusters/:clusterName/capabilities/:capabilityName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribeCapabilityRequest.mapFields(
        pick(["capabilityName", "clusterName"]),
      ),
    },
    input: DescribeCapabilityRequest,
    output: DescribeCapabilityResponseContent,
    errors: [
      eksErrorAccessDeniedException,
      eksErrorInvalidParameterException,
      eksErrorResourceNotFoundException,
      eksErrorServerException,
    ],
  }) as const;

const describeCertificateAuthorityOperation = () =>
  ({
    name: "DescribeCertificateAuthority",
    method: "GET",
    path: "/clusters/:clusterName/certificate-authorities/:certificateAuthorityId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribeCertificateAuthorityRequest.mapFields(
        pick(["clusterName", "certificateAuthorityId"]),
      ),
    },
    input: DescribeCertificateAuthorityRequest,
    output: DescribeCertificateAuthorityResponseContent,
    errors: [
      eksErrorResourceNotFoundException,
      eksErrorServerException,
      eksErrorServiceUnavailableException,
    ],
  }) as const;

const describeClusterOperation = () =>
  ({
    name: "DescribeCluster",
    method: "GET",
    path: "/clusters/:name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribeClusterRequest.mapFields(pick(["name"])),
    },
    input: DescribeClusterRequest,
    output: DescribeClusterResponseContent,
    errors: [
      eksErrorClientException,
      eksErrorResourceNotFoundException,
      eksErrorServerException,
      eksErrorServiceUnavailableException,
    ],
  }) as const;

const describeClusterVersionsOperation = () =>
  ({
    name: "DescribeClusterVersions",
    method: "GET",
    path: "/cluster-versions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: DescribeClusterVersionsRequest.mapFields(
        pick([
          "clusterType",
          "clusterVersions",
          "maxResults",
          "nextToken",
          "includeAll",
          "versionStatus",
          "defaultOnly",
          "status",
        ]),
      ),
    },
    input: DescribeClusterVersionsRequest,
    output: DescribeClusterVersionsResponseContent,
    errors: [
      eksErrorInvalidParameterException,
      eksErrorInvalidRequestException,
      eksErrorServerException,
    ],
  }) as const;

const describeEksAnywhereSubscriptionOperation = () =>
  ({
    name: "DescribeEksAnywhereSubscription",
    method: "GET",
    path: "/eks-anywhere-subscriptions/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribeEksAnywhereSubscriptionRequest.mapFields(pick(["id"])),
    },
    input: DescribeEksAnywhereSubscriptionRequest,
    output: DescribeEksAnywhereSubscriptionResponseContent,
    errors: [
      eksErrorClientException,
      eksErrorResourceNotFoundException,
      eksErrorServerException,
      eksErrorServiceUnavailableException,
    ],
  }) as const;

const describeFargateProfileOperation = () =>
  ({
    name: "DescribeFargateProfile",
    method: "GET",
    path: "/clusters/:clusterName/fargate-profiles/:fargateProfileName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribeFargateProfileRequest.mapFields(
        pick(["fargateProfileName", "clusterName"]),
      ),
    },
    input: DescribeFargateProfileRequest,
    output: DescribeFargateProfileResponseContent,
    errors: [
      eksErrorClientException,
      eksErrorInvalidParameterException,
      eksErrorResourceNotFoundException,
      eksErrorServerException,
    ],
  }) as const;

const describeIdentityProviderConfigOperation = () =>
  ({
    name: "DescribeIdentityProviderConfig",
    method: "POST",
    path: "/clusters/:clusterName/identity-provider-configs/describe",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribeIdentityProviderConfigRequest.mapFields(
        pick(["clusterName"]),
      ),
      payload: DescribeIdentityProviderConfigRequest.mapFields(
        pick(["identityProviderConfig"]),
      ),
    },
    input: DescribeIdentityProviderConfigRequest,
    output: DescribeIdentityProviderConfigResponseContent,
    errors: [
      eksErrorClientException,
      eksErrorInvalidParameterException,
      eksErrorResourceNotFoundException,
      eksErrorServerException,
      eksErrorServiceUnavailableException,
    ],
  }) as const;

const describeInsightOperation = () =>
  ({
    name: "DescribeInsight",
    method: "GET",
    path: "/clusters/:clusterName/insights/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribeInsightRequest.mapFields(pick(["clusterName", "id"])),
    },
    input: DescribeInsightRequest,
    output: DescribeInsightResponseContent,
    errors: [
      eksErrorInvalidParameterException,
      eksErrorInvalidRequestException,
      eksErrorResourceNotFoundException,
      eksErrorServerException,
    ],
  }) as const;

const describeInsightsRefreshOperation = () =>
  ({
    name: "DescribeInsightsRefresh",
    method: "GET",
    path: "/clusters/:clusterName/insights-refresh",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribeInsightsRefreshRequest.mapFields(pick(["clusterName"])),
    },
    input: DescribeInsightsRefreshRequest,
    output: DescribeInsightsRefreshResponseContent,
    errors: [
      eksErrorInvalidParameterException,
      eksErrorInvalidRequestException,
      eksErrorResourceNotFoundException,
      eksErrorServerException,
    ],
  }) as const;

const describeNodegroupOperation = () =>
  ({
    name: "DescribeNodegroup",
    method: "GET",
    path: "/clusters/:clusterName/node-groups/:nodegroupName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribeNodegroupRequest.mapFields(
        pick(["nodegroupName", "clusterName"]),
      ),
    },
    input: DescribeNodegroupRequest,
    output: DescribeNodegroupResponseContent,
    errors: [
      eksErrorClientException,
      eksErrorInvalidParameterException,
      eksErrorResourceNotFoundException,
      eksErrorServerException,
      eksErrorServiceUnavailableException,
    ],
  }) as const;

const describePodIdentityAssociationOperation = () =>
  ({
    name: "DescribePodIdentityAssociation",
    method: "GET",
    path: "/clusters/:clusterName/pod-identity-associations/:associationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribePodIdentityAssociationRequest.mapFields(
        pick(["clusterName", "associationId"]),
      ),
    },
    input: DescribePodIdentityAssociationRequest,
    output: DescribePodIdentityAssociationResponseContent,
    errors: [
      eksErrorInvalidParameterException,
      eksErrorInvalidRequestException,
      eksErrorResourceNotFoundException,
      eksErrorServerException,
    ],
  }) as const;

const describeUpdateOperation = () =>
  ({
    name: "DescribeUpdate",
    method: "GET",
    path: "/clusters/:name/updates/:updateId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribeUpdateRequest.mapFields(pick(["updateId", "name"])),
      query: DescribeUpdateRequest.mapFields(
        pick(["nodegroupName", "addonName", "capabilityName"]),
      ),
    },
    input: DescribeUpdateRequest,
    output: DescribeUpdateResponseContent,
    errors: [
      eksErrorClientException,
      eksErrorInvalidParameterException,
      eksErrorResourceNotFoundException,
      eksErrorServerException,
    ],
  }) as const;

const disassociateAccessPolicyOperation = () =>
  ({
    name: "DisassociateAccessPolicy",
    method: "DELETE",
    path: "/clusters/:clusterName/access-entries/:principalArn/access-policies/:policyArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DisassociateAccessPolicyRequest.mapFields(
        pick(["policyArn", "clusterName", "principalArn"]),
      ),
    },
    input: DisassociateAccessPolicyRequest,
    output: Empty(200),
    errors: [
      eksErrorInvalidRequestException,
      eksErrorResourceNotFoundException,
      eksErrorServerException,
    ],
  }) as const;

const disassociateIdentityProviderConfigOperation = () =>
  ({
    name: "DisassociateIdentityProviderConfig",
    method: "POST",
    path: "/clusters/:clusterName/identity-provider-configs/disassociate",
    idempotencyTokens: ["clientRequestToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: DisassociateIdentityProviderConfigRequest.mapFields(
        pick(["clusterName"]),
      ),
      payload: DisassociateIdentityProviderConfigRequest.mapFields(
        pick(["identityProviderConfig", "clientRequestToken"]),
      ),
    },
    input: DisassociateIdentityProviderConfigRequest,
    output: DisassociateIdentityProviderConfigResponseContent,
    errors: [
      eksErrorClientException,
      eksErrorInvalidParameterException,
      eksErrorInvalidRequestException,
      eksErrorResourceInUseException,
      eksErrorResourceNotFoundException,
      eksErrorServerException,
      eksErrorThrottlingException,
    ],
  }) as const;

const listAccessEntriesOperation = () =>
  ({
    name: "ListAccessEntries",
    method: "GET",
    path: "/clusters/:clusterName/access-entries",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListAccessEntriesRequest.mapFields(pick(["clusterName"])),
      query: ListAccessEntriesRequest.mapFields(
        pick(["associatedPolicyArn", "maxResults", "nextToken"]),
      ),
    },
    input: ListAccessEntriesRequest,
    output: ListAccessEntriesResponseContent,
    errors: [
      eksErrorInvalidParameterException,
      eksErrorInvalidRequestException,
      eksErrorResourceNotFoundException,
      eksErrorServerException,
    ],
  }) as const;

const listAccessPoliciesOperation = () =>
  ({
    name: "ListAccessPolicies",
    method: "GET",
    path: "/access-policies",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListAccessPoliciesRequest.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: ListAccessPoliciesRequest,
    output: ListAccessPoliciesResponseContent,
    errors: [eksErrorServerException],
  }) as const;

const listAddonsOperation = () =>
  ({
    name: "ListAddons",
    method: "GET",
    path: "/clusters/:clusterName/addons",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListAddonsRequest.mapFields(pick(["clusterName"])),
      query: ListAddonsRequest.mapFields(pick(["maxResults", "nextToken"])),
    },
    input: ListAddonsRequest,
    output: ListAddonsResponseContent,
    errors: [
      eksErrorClientException,
      eksErrorInvalidParameterException,
      eksErrorInvalidRequestException,
      eksErrorResourceNotFoundException,
      eksErrorServerException,
    ],
  }) as const;

const listAssociatedAccessPoliciesOperation = () =>
  ({
    name: "ListAssociatedAccessPolicies",
    method: "GET",
    path: "/clusters/:clusterName/access-entries/:principalArn/access-policies",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListAssociatedAccessPoliciesRequest.mapFields(
        pick(["clusterName", "principalArn"]),
      ),
      query: ListAssociatedAccessPoliciesRequest.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: ListAssociatedAccessPoliciesRequest,
    output: ListAssociatedAccessPoliciesResponseContent,
    errors: [
      eksErrorInvalidRequestException,
      eksErrorResourceNotFoundException,
      eksErrorServerException,
    ],
  }) as const;

const listCapabilitiesOperation = () =>
  ({
    name: "ListCapabilities",
    method: "GET",
    path: "/clusters/:clusterName/capabilities",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListCapabilitiesRequest.mapFields(pick(["clusterName"])),
      query: ListCapabilitiesRequest.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: ListCapabilitiesRequest,
    output: ListCapabilitiesResponseContent,
    errors: [eksErrorInvalidParameterException, eksErrorServerException],
  }) as const;

const listCertificateAuthoritiesOperation = () =>
  ({
    name: "ListCertificateAuthorities",
    method: "GET",
    path: "/clusters/:clusterName/certificate-authorities",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListCertificateAuthoritiesRequest.mapFields(
        pick(["clusterName"]),
      ),
      query: ListCertificateAuthoritiesRequest.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: ListCertificateAuthoritiesRequest,
    output: ListCertificateAuthoritiesResponseContent,
    errors: [
      eksErrorInvalidParameterException,
      eksErrorResourceNotFoundException,
      eksErrorServerException,
      eksErrorServiceUnavailableException,
    ],
  }) as const;

const listClustersOperation = () =>
  ({
    name: "ListClusters",
    method: "GET",
    path: "/clusters",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListClustersRequest.mapFields(
        pick(["include", "maxResults", "nextToken"]),
      ),
    },
    input: ListClustersRequest,
    output: ListClustersResponseContent,
    errors: [
      eksErrorClientException,
      eksErrorInvalidParameterException,
      eksErrorServerException,
      eksErrorServiceUnavailableException,
    ],
  }) as const;

const listEksAnywhereSubscriptionsOperation = () =>
  ({
    name: "ListEksAnywhereSubscriptions",
    method: "GET",
    path: "/eks-anywhere-subscriptions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListEksAnywhereSubscriptionsRequest.mapFields(
        pick(["maxResults", "nextToken", "includeStatus"]),
      ),
    },
    input: ListEksAnywhereSubscriptionsRequest,
    output: ListEksAnywhereSubscriptionsResponseContent,
    errors: [
      eksErrorClientException,
      eksErrorInvalidParameterException,
      eksErrorServerException,
      eksErrorServiceUnavailableException,
    ],
  }) as const;

const listFargateProfilesOperation = () =>
  ({
    name: "ListFargateProfiles",
    method: "GET",
    path: "/clusters/:clusterName/fargate-profiles",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListFargateProfilesRequest.mapFields(pick(["clusterName"])),
      query: ListFargateProfilesRequest.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: ListFargateProfilesRequest,
    output: ListFargateProfilesResponseContent,
    errors: [
      eksErrorClientException,
      eksErrorInvalidParameterException,
      eksErrorResourceNotFoundException,
      eksErrorServerException,
    ],
  }) as const;

const listIdentityProviderConfigsOperation = () =>
  ({
    name: "ListIdentityProviderConfigs",
    method: "GET",
    path: "/clusters/:clusterName/identity-provider-configs",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListIdentityProviderConfigsRequest.mapFields(
        pick(["clusterName"]),
      ),
      query: ListIdentityProviderConfigsRequest.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: ListIdentityProviderConfigsRequest,
    output: ListIdentityProviderConfigsResponseContent,
    errors: [
      eksErrorClientException,
      eksErrorInvalidParameterException,
      eksErrorResourceNotFoundException,
      eksErrorServerException,
      eksErrorServiceUnavailableException,
    ],
  }) as const;

const listInsightsOperation = () =>
  ({
    name: "ListInsights",
    method: "POST",
    path: "/clusters/:clusterName/insights",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListInsightsRequest.mapFields(pick(["clusterName"])),
      payload: ListInsightsRequest.mapFields(
        pick(["filter", "maxResults", "nextToken"]),
      ),
    },
    input: ListInsightsRequest,
    output: ListInsightsResponseContent,
    errors: [
      eksErrorInvalidParameterException,
      eksErrorInvalidRequestException,
      eksErrorResourceNotFoundException,
      eksErrorServerException,
    ],
  }) as const;

const listNodegroupsOperation = () =>
  ({
    name: "ListNodegroups",
    method: "GET",
    path: "/clusters/:clusterName/node-groups",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListNodegroupsRequest.mapFields(pick(["clusterName"])),
      query: ListNodegroupsRequest.mapFields(pick(["maxResults", "nextToken"])),
    },
    input: ListNodegroupsRequest,
    output: ListNodegroupsResponseContent,
    errors: [
      eksErrorClientException,
      eksErrorInvalidParameterException,
      eksErrorResourceNotFoundException,
      eksErrorServerException,
      eksErrorServiceUnavailableException,
    ],
  }) as const;

const listPodIdentityAssociationsOperation = () =>
  ({
    name: "ListPodIdentityAssociations",
    method: "GET",
    path: "/clusters/:clusterName/pod-identity-associations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListPodIdentityAssociationsRequest.mapFields(
        pick(["clusterName"]),
      ),
      query: ListPodIdentityAssociationsRequest.mapFields(
        pick(["maxResults", "nextToken", "namespace", "serviceAccount"]),
      ),
    },
    input: ListPodIdentityAssociationsRequest,
    output: ListPodIdentityAssociationsResponseContent,
    errors: [
      eksErrorInvalidParameterException,
      eksErrorInvalidRequestException,
      eksErrorResourceNotFoundException,
      eksErrorServerException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListTagsForResourceRequest.mapFields(pick(["resourceArn"])),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponseContent,
    errors: [eksErrorBadRequestException, eksErrorNotFoundException],
  }) as const;

const listUpdatesOperation = () =>
  ({
    name: "ListUpdates",
    method: "GET",
    path: "/clusters/:name/updates",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListUpdatesRequest.mapFields(pick(["name"])),
      query: ListUpdatesRequest.mapFields(
        pick([
          "nodegroupName",
          "addonName",
          "capabilityName",
          "nextToken",
          "maxResults",
        ]),
      ),
    },
    input: ListUpdatesRequest,
    output: ListUpdatesResponseContent,
    errors: [
      eksErrorClientException,
      eksErrorInvalidParameterException,
      eksErrorResourceNotFoundException,
      eksErrorServerException,
    ],
  }) as const;

const registerClusterOperation = () =>
  ({
    name: "RegisterCluster",
    method: "POST",
    path: "/cluster-registrations",
    idempotencyTokens: ["clientRequestToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: RegisterClusterRequest.mapFields(
        pick(["clientRequestToken", "name", "connectorConfig", "tags"]),
      ),
    },
    input: RegisterClusterRequest,
    output: RegisterClusterResponseContent,
    errors: [
      eksErrorAccessDeniedException,
      eksErrorClientException,
      eksErrorInvalidParameterException,
      eksErrorResourceInUseException,
      eksErrorResourceLimitExceededException,
      eksErrorResourcePropagationDelayException,
      eksErrorServerException,
      eksErrorServiceUnavailableException,
    ],
  }) as const;

const startInsightsRefreshOperation = () =>
  ({
    name: "StartInsightsRefresh",
    method: "POST",
    path: "/clusters/:clusterName/insights-refresh",
    rest: {
      status: 200,
    },
    requestFields: {
      params: StartInsightsRefreshRequest.mapFields(pick(["clusterName"])),
    },
    input: StartInsightsRefreshRequest,
    output: StartInsightsRefreshResponseContent,
    errors: [
      eksErrorInvalidParameterException,
      eksErrorInvalidRequestException,
      eksErrorResourceNotFoundException,
      eksErrorServerException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: TagResourceRequest.mapFields(pick(["resourceArn"])),
      payload: TagResourceRequest.mapFields(pick(["tags"])),
    },
    input: TagResourceRequest,
    output: Empty(200),
    errors: [eksErrorBadRequestException, eksErrorNotFoundException],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UntagResourceRequest.mapFields(pick(["resourceArn"])),
      query: UntagResourceRequest.mapFields(pick(["tagKeys"])),
    },
    input: UntagResourceRequest,
    output: Empty(200),
    errors: [eksErrorBadRequestException, eksErrorNotFoundException],
  }) as const;

const updateAccessEntryOperation = () =>
  ({
    name: "UpdateAccessEntry",
    method: "POST",
    path: "/clusters/:clusterName/access-entries/:principalArn",
    idempotencyTokens: ["clientRequestToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateAccessEntryRequest.mapFields(
        pick(["clusterName", "principalArn"]),
      ),
      payload: UpdateAccessEntryRequest.mapFields(
        pick(["kubernetesGroups", "clientRequestToken", "username"]),
      ),
    },
    input: UpdateAccessEntryRequest,
    output: UpdateAccessEntryResponseContent,
    errors: [
      eksErrorInvalidParameterException,
      eksErrorInvalidRequestException,
      eksErrorResourceNotFoundException,
      eksErrorServerException,
    ],
  }) as const;

const updateAddonOperation = () =>
  ({
    name: "UpdateAddon",
    method: "POST",
    path: "/clusters/:clusterName/addons/:addonName/update",
    idempotencyTokens: ["clientRequestToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateAddonRequest.mapFields(pick(["addonName", "clusterName"])),
      payload: UpdateAddonRequest.mapFields(
        pick([
          "resolveConflicts",
          "clientRequestToken",
          "podIdentityAssociations",
          "addonVersion",
          "serviceAccountRoleArn",
          "configurationValues",
        ]),
      ),
    },
    input: UpdateAddonRequest,
    output: UpdateAddonResponseContent,
    errors: [
      eksErrorClientException,
      eksErrorInvalidParameterException,
      eksErrorInvalidRequestException,
      eksErrorResourceInUseException,
      eksErrorResourceNotFoundException,
      eksErrorServerException,
    ],
  }) as const;

const updateCapabilityOperation = () =>
  ({
    name: "UpdateCapability",
    method: "POST",
    path: "/clusters/:clusterName/capabilities/:capabilityName",
    idempotencyTokens: ["clientRequestToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateCapabilityRequest.mapFields(
        pick(["capabilityName", "clusterName"]),
      ),
      payload: UpdateCapabilityRequest.mapFields(
        pick([
          "clientRequestToken",
          "configuration",
          "roleArn",
          "deletePropagationPolicy",
        ]),
      ),
    },
    input: UpdateCapabilityRequest,
    output: UpdateCapabilityResponseContent,
    errors: [
      eksErrorAccessDeniedException,
      eksErrorInvalidParameterException,
      eksErrorResourceInUseException,
      eksErrorResourceNotFoundException,
      eksErrorServerException,
    ],
  }) as const;

const updateClusterConfigOperation = () =>
  ({
    name: "UpdateClusterConfig",
    method: "POST",
    path: "/clusters/:name/update-config",
    idempotencyTokens: ["clientRequestToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateClusterConfigRequest.mapFields(pick(["name"])),
      payload: UpdateClusterConfigRequest.mapFields(
        pick([
          "storageConfig",
          "computeConfig",
          "kubeSchedulerConfig",
          "zonalShiftConfig",
          "remoteNetworkConfig",
          "deletionProtection",
          "controlPlaneScalingConfig",
          "upgradePolicy",
          "resourcesVpcConfig",
          "clientRequestToken",
          "kubeApiServerConfig",
          "logging",
          "accessConfig",
          "kubernetesNetworkConfig",
          "kubeControllerManagerConfig",
        ]),
      ),
    },
    input: UpdateClusterConfigRequest,
    output: UpdateClusterConfigResponseContent,
    errors: [
      eksErrorClientException,
      eksErrorInvalidParameterException,
      eksErrorInvalidRequestException,
      eksErrorResourceInUseException,
      eksErrorResourceNotFoundException,
      eksErrorServerException,
      eksErrorThrottlingException,
    ],
  }) as const;

const updateClusterVersionOperation = () =>
  ({
    name: "UpdateClusterVersion",
    method: "POST",
    path: "/clusters/:name/updates",
    idempotencyTokens: ["clientRequestToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateClusterVersionRequest.mapFields(pick(["name"])),
      payload: UpdateClusterVersionRequest.mapFields(
        pick(["clientRequestToken", "rollbackConfig", "force", "version"]),
      ),
    },
    input: UpdateClusterVersionRequest,
    output: UpdateClusterVersionResponseContent,
    errors: [
      eksErrorClientException,
      eksErrorInvalidParameterException,
      eksErrorInvalidRequestException,
      eksErrorInvalidStateException,
      eksErrorResourceInUseException,
      eksErrorResourceNotFoundException,
      eksErrorServerException,
      eksErrorThrottlingException,
    ],
  }) as const;

const updateEksAnywhereSubscriptionOperation = () =>
  ({
    name: "UpdateEksAnywhereSubscription",
    method: "POST",
    path: "/eks-anywhere-subscriptions/:id",
    idempotencyTokens: ["clientRequestToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateEksAnywhereSubscriptionRequest.mapFields(pick(["id"])),
      payload: UpdateEksAnywhereSubscriptionRequest.mapFields(
        pick(["clientRequestToken", "autoRenew"]),
      ),
    },
    input: UpdateEksAnywhereSubscriptionRequest,
    output: UpdateEksAnywhereSubscriptionResponseContent,
    errors: [
      eksErrorClientException,
      eksErrorInvalidParameterException,
      eksErrorInvalidRequestException,
      eksErrorResourceNotFoundException,
      eksErrorServerException,
    ],
  }) as const;

const updateNodegroupConfigOperation = () =>
  ({
    name: "UpdateNodegroupConfig",
    method: "POST",
    path: "/clusters/:clusterName/node-groups/:nodegroupName/update-config",
    idempotencyTokens: ["clientRequestToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateNodegroupConfigRequest.mapFields(
        pick(["nodegroupName", "clusterName"]),
      ),
      payload: UpdateNodegroupConfigRequest.mapFields(
        pick([
          "scalingConfig",
          "warmPoolConfig",
          "updateConfig",
          "clientRequestToken",
          "taints",
          "nodeRepairConfig",
          "labels",
        ]),
      ),
    },
    input: UpdateNodegroupConfigRequest,
    output: UpdateNodegroupConfigResponseContent,
    errors: [
      eksErrorClientException,
      eksErrorInvalidParameterException,
      eksErrorInvalidRequestException,
      eksErrorResourceInUseException,
      eksErrorResourceNotFoundException,
      eksErrorServerException,
    ],
  }) as const;

const updateNodegroupVersionOperation = () =>
  ({
    name: "UpdateNodegroupVersion",
    method: "POST",
    path: "/clusters/:clusterName/node-groups/:nodegroupName/update-version",
    idempotencyTokens: ["clientRequestToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateNodegroupVersionRequest.mapFields(
        pick(["nodegroupName", "clusterName"]),
      ),
      payload: UpdateNodegroupVersionRequest.mapFields(
        pick([
          "clientRequestToken",
          "releaseVersion",
          "launchTemplate",
          "force",
          "version",
        ]),
      ),
    },
    input: UpdateNodegroupVersionRequest,
    output: UpdateNodegroupVersionResponseContent,
    errors: [
      eksErrorClientException,
      eksErrorInvalidParameterException,
      eksErrorInvalidRequestException,
      eksErrorResourceInUseException,
      eksErrorResourceNotFoundException,
      eksErrorServerException,
    ],
  }) as const;

const updatePodIdentityAssociationOperation = () =>
  ({
    name: "UpdatePodIdentityAssociation",
    method: "POST",
    path: "/clusters/:clusterName/pod-identity-associations/:associationId",
    idempotencyTokens: ["clientRequestToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdatePodIdentityAssociationRequest.mapFields(
        pick(["clusterName", "associationId"]),
      ),
      payload: UpdatePodIdentityAssociationRequest.mapFields(
        pick([
          "targetRoleArn",
          "clientRequestToken",
          "roleArn",
          "workloadIdentityConfig",
          "disableSessionTags",
          "policy",
        ]),
      ),
    },
    input: UpdatePodIdentityAssociationRequest,
    output: UpdatePodIdentityAssociationResponseContent,
    errors: [
      eksErrorInvalidParameterException,
      eksErrorInvalidRequestException,
      eksErrorResourceNotFoundException,
      eksErrorServerException,
    ],
  }) as const;

/** Activates a successor certificate authority (CA) as the signing certificate authority for your cluster, completing a CA rotation. */
export const makeActivateCertificateAuthority = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eksService)(activateCertificateAuthorityOperation()),
  );

/** Associates an access policy and its scope to an access entry. For more information about associating access policies, see Associating and disassociating access policies to and from access entries in the Amazon EKS User Guide. */
export const makeAssociateAccessPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eksService)(associateAccessPolicyOperation()),
  );

/** Associates an encryption configuration to an existing cluster. */
export const makeAssociateEncryptionConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eksService)(associateEncryptionConfigOperation()),
  );

/** Associates an identity provider configuration to a cluster. */
export const makeAssociateIdentityProviderConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eksService)(associateIdentityProviderConfigOperation()),
  );

/** Cancels an in-progress update to an Amazon EKS cluster on a best-effort basis. Cancellation is only performed if the update can be cancelled. Currently, this is supported for VersionRollback update types on EKS Auto Mode clusters when nodes are rolling back. */
export const makeCancelUpdate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eksService)(cancelUpdateOperation()),
  );

/** Creates an access entry. */
export const makeCreateAccessEntry = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eksService)(createAccessEntryOperation()),
  );

/** Creates an Amazon EKS add-on. */
export const makeCreateAddon = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eksService)(createAddonOperation()),
  );

/** Creates a managed capability resource for an Amazon EKS cluster. */
export const makeCreateCapability = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eksService)(createCapabilityOperation()),
  );

/** Appends a successor certificate authority (CA) to your cluster, beginning the CA rotation process. */
export const makeCreateCertificateAuthority = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eksService)(createCertificateAuthorityOperation()),
  );

/** Creates an Amazon EKS control plane. */
export const makeCreateCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eksService)(createClusterOperation()),
  );

/** Creates an EKS Anywhere subscription. When a subscription is created, it is a contract agreement for the length of the term specified in the request. Licenses that are used to validate support are provisioned in Amazon Web Services License Manager and the caller account is granted access to EKS Anywhere Curated Packages. */
export const makeCreateEksAnywhereSubscription = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eksService)(createEksAnywhereSubscriptionOperation()),
  );

/** Creates an Fargate profile for your Amazon EKS cluster. You must have at least one Fargate profile in a cluster to be able to run pods on Fargate. */
export const makeCreateFargateProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eksService)(createFargateProfileOperation()),
  );

/** Creates a managed node group for an Amazon EKS cluster. */
export const makeCreateNodegroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eksService)(createNodegroupOperation()),
  );

/** Creates an EKS Pod Identity association between a service account in an Amazon EKS cluster and an IAM role with EKS Pod Identity. Use EKS Pod Identity to give temporary IAM credentials to Pods and the credentials are rotated automatically. */
export const makeCreatePodIdentityAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eksService)(createPodIdentityAssociationOperation()),
  );

/** Deletes an access entry. Success means AWS accepted the request. */
export const makeDeleteAccessEntry = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eksService)(deleteAccessEntryOperation()),
  );

/** Deletes an Amazon EKS add-on. */
export const makeDeleteAddon = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eksService)(deleteAddonOperation()),
  );

/** Deletes a managed capability from your Amazon EKS cluster. When you delete a capability, Amazon EKS removes the capability infrastructure but retains all resources that were managed by the capability. */
export const makeDeleteCapability = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eksService)(deleteCapabilityOperation()),
  );

/** Deletes a certificate authority (CA) from your cluster. */
export const makeDeleteCertificateAuthority = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eksService)(deleteCertificateAuthorityOperation()),
  );

/** Deletes an Amazon EKS cluster control plane. */
export const makeDeleteCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eksService)(deleteClusterOperation()),
  );

/** Deletes an expired or inactive subscription. Deleting inactive subscriptions removes them from the Amazon Web Services Management Console view and from list/describe API responses. Subscriptions can only be cancelled within 7 days of creation and are cancelled by creating a ticket in the Amazon Web Services Support Center. */
export const makeDeleteEksAnywhereSubscription = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eksService)(deleteEksAnywhereSubscriptionOperation()),
  );

/** Deletes an Fargate profile. */
export const makeDeleteFargateProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eksService)(deleteFargateProfileOperation()),
  );

/** Deletes a managed node group. */
export const makeDeleteNodegroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eksService)(deleteNodegroupOperation()),
  );

/** Deletes a EKS Pod Identity association. */
export const makeDeletePodIdentityAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eksService)(deletePodIdentityAssociationOperation()),
  );

/** Deregisters a connected cluster to remove it from the Amazon EKS control plane. */
export const makeDeregisterCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eksService)(deregisterClusterOperation()),
  );

/** Describes an access entry. */
export const makeDescribeAccessEntry = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eksService)(describeAccessEntryOperation()),
  );

/** Describes an Amazon EKS add-on. */
export const makeDescribeAddon = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eksService)(describeAddonOperation()),
  );

/** Returns configuration options. */
export const makeDescribeAddonConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eksService)(describeAddonConfigurationOperation()),
  );

/** Describes the versions for an add-on. This call returns one page. Use describeAddonVersionsPages to read subsequent pages. */
export const makeDescribeAddonVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eksService)(describeAddonVersionsOperation()),
  );

/** Returns detailed information about a specific managed capability in your Amazon EKS cluster, including its current status, configuration, health information, and any issues that may be affecting its operation. */
export const makeDescribeCapability = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eksService)(describeCapabilityOperation()),
  );

/** Returns detailed information about a certificate authority (CA) in your cluster, including its validity period, signing and distribution status, provenance, scheduled auto-activation events, and public certificate data. */
export const makeDescribeCertificateAuthority = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eksService)(describeCertificateAuthorityOperation()),
  );

/** Describes an Amazon EKS cluster. */
export const makeDescribeCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eksService)(describeClusterOperation()),
  );

/** Lists available Kubernetes versions for Amazon EKS clusters. This call returns one page. Use describeClusterVersionsPages to read subsequent pages. */
export const makeDescribeClusterVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eksService)(describeClusterVersionsOperation()),
  );

/** Returns descriptive information about a subscription. */
export const makeDescribeEksAnywhereSubscription = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eksService)(describeEksAnywhereSubscriptionOperation()),
  );

/** Describes an Fargate profile. */
export const makeDescribeFargateProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eksService)(describeFargateProfileOperation()),
  );

/** Describes an identity provider configuration. */
export const makeDescribeIdentityProviderConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eksService)(describeIdentityProviderConfigOperation()),
  );

/** Returns details about an insight that you specify using its ID. */
export const makeDescribeInsight = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eksService)(describeInsightOperation()),
  );

/** Returns the status of the latest on-demand cluster insights refresh operation. */
export const makeDescribeInsightsRefresh = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eksService)(describeInsightsRefreshOperation()),
  );

/** Describes a managed node group. */
export const makeDescribeNodegroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eksService)(describeNodegroupOperation()),
  );

/** Returns descriptive information about an EKS Pod Identity association. */
export const makeDescribePodIdentityAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eksService)(describePodIdentityAssociationOperation()),
  );

/** Describes an update to an Amazon EKS resource. */
export const makeDescribeUpdate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eksService)(describeUpdateOperation()),
  );

/** Disassociates an access policy from an access entry. Success means AWS accepted the request. */
export const makeDisassociateAccessPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eksService)(disassociateAccessPolicyOperation()),
  );

/** Disassociates an identity provider configuration from a cluster. */
export const makeDisassociateIdentityProviderConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eksService)(
      disassociateIdentityProviderConfigOperation(),
    ),
  );

/** Lists the access entries for your cluster. This call returns one page. Use listAccessEntriesPages to read subsequent pages. */
export const makeListAccessEntries = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eksService)(listAccessEntriesOperation()),
  );

/** Lists the available access policies. This call returns one page. Use listAccessPoliciesPages to read subsequent pages. */
export const makeListAccessPolicies = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eksService)(listAccessPoliciesOperation()),
  );

/** Lists the installed add-ons. This call returns one page. Use listAddonsPages to read subsequent pages. */
export const makeListAddons = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eksService)(listAddonsOperation()),
  );

/** Lists the access policies associated with an access entry. This call returns one page. Use listAssociatedAccessPoliciesPages to read subsequent pages. */
export const makeListAssociatedAccessPolicies = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eksService)(listAssociatedAccessPoliciesOperation()),
  );

/** Lists all managed capabilities in your Amazon EKS cluster. You can use this operation to get an overview of all capabilities and their current status. This call returns one page. Use listCapabilitiesPages to read subsequent pages. */
export const makeListCapabilities = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eksService)(listCapabilitiesOperation()),
  );

/** Lists the certificate authorities (CAs) for your cluster. A cluster has at most two certificate authorities: the outgoing CA that's currently signing and, during a rotation, one successor CA. This call returns one page. Use listCertificateAuthoritiesPages to read subsequent pages. */
export const makeListCertificateAuthorities = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eksService)(listCertificateAuthoritiesOperation()),
  );

/** Lists the Amazon EKS clusters in your Amazon Web Services account in the specified Amazon Web Services Region. This call returns one page. Use listClustersPages to read subsequent pages. */
export const makeListClusters = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eksService)(listClustersOperation()),
  );

/** Displays the full description of the subscription. This call returns one page. Use listEksAnywhereSubscriptionsPages to read subsequent pages. */
export const makeListEksAnywhereSubscriptions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eksService)(listEksAnywhereSubscriptionsOperation()),
  );

/** Lists the Fargate profiles associated with the specified cluster in your Amazon Web Services account in the specified Amazon Web Services Region. This call returns one page. Use listFargateProfilesPages to read subsequent pages. */
export const makeListFargateProfiles = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eksService)(listFargateProfilesOperation()),
  );

/** Lists the identity provider configurations for your cluster. This call returns one page. Use listIdentityProviderConfigsPages to read subsequent pages. */
export const makeListIdentityProviderConfigs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eksService)(listIdentityProviderConfigsOperation()),
  );

/** Returns a list of all insights checked for against the specified cluster. You can filter which insights are returned by category, associated Kubernetes version, and status. The default filter lists all categories and every status. This call returns one page. Use listInsightsPages to read subsequent pages. */
export const makeListInsights = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eksService)(listInsightsOperation()),
  );

/** Lists the managed node groups associated with the specified cluster in your Amazon Web Services account in the specified Amazon Web Services Region. Self-managed node groups aren't listed. This call returns one page. Use listNodegroupsPages to read subsequent pages. */
export const makeListNodegroups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eksService)(listNodegroupsOperation()),
  );

/** List the EKS Pod Identity associations in a cluster. You can filter the list by the namespace that the association is in or the service account that the association uses. This call returns one page. Use listPodIdentityAssociationsPages to read subsequent pages. */
export const makeListPodIdentityAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eksService)(listPodIdentityAssociationsOperation()),
  );

/** List the tags for an Amazon EKS resource. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eksService)(listTagsForResourceOperation()),
  );

/** Lists the updates associated with an Amazon EKS resource in your Amazon Web Services account, in the specified Amazon Web Services Region. This call returns one page. Use listUpdatesPages to read subsequent pages. */
export const makeListUpdates = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eksService)(listUpdatesOperation()),
  );

/** Connects a Kubernetes cluster to the Amazon EKS control plane. */
export const makeRegisterCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eksService)(registerClusterOperation()),
  );

/** Initiates an on-demand refresh operation for cluster insights, getting the latest analysis outside of the standard refresh schedule. */
export const makeStartInsightsRefresh = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eksService)(startInsightsRefreshOperation()),
  );

/** Associates the specified tags to an Amazon EKS resource with the specified resourceArn. If existing tags on a resource are not specified in the request parameters, they aren't changed. When a resource is deleted, the tags associated with that resource are also deleted. Tags that you create for Amazon EKS resources don't propagate to any other resources associated with the cluster. For example, if you tag a cluster with this operation, that tag doesn't automatically propagate to the subnets and nodes associated with the cluster. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eksService)(tagResourceOperation()),
  );

/** Deletes specified tags from an Amazon EKS resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eksService)(untagResourceOperation()),
  );

/** Updates an access entry. */
export const makeUpdateAccessEntry = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eksService)(updateAccessEntryOperation()),
  );

/** Updates an Amazon EKS add-on. */
export const makeUpdateAddon = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eksService)(updateAddonOperation()),
  );

/** Updates the configuration of a managed capability in your Amazon EKS cluster. You can update the IAM role, configuration settings, and delete propagation policy for a capability. */
export const makeUpdateCapability = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eksService)(updateCapabilityOperation()),
  );

/** Updates an Amazon EKS cluster configuration. Your cluster continues to function during the update. The response output includes an update ID that you can use to track the status of your cluster update with DescribeUpdate. */
export const makeUpdateClusterConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eksService)(updateClusterConfigOperation()),
  );

/** Updates an Amazon EKS cluster to the specified Kubernetes version. Your cluster continues to function during the update. The response output includes an update ID that you can use to track the status of your cluster update with the DescribeUpdate API operation. */
export const makeUpdateClusterVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eksService)(updateClusterVersionOperation()),
  );

/** Update an EKS Anywhere Subscription. Only auto renewal and tags can be updated after subscription creation. */
export const makeUpdateEksAnywhereSubscription = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eksService)(updateEksAnywhereSubscriptionOperation()),
  );

/** Updates an Amazon EKS managed node group configuration. Your node group continues to function during the update. The response output includes an update ID that you can use to track the status of your node group update with the DescribeUpdate API operation. You can update the Kubernetes labels and taints for a node group and the scaling and version update configuration. */
export const makeUpdateNodegroupConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eksService)(updateNodegroupConfigOperation()),
  );

/** Updates the Kubernetes version or AMI version of an Amazon EKS managed node group. */
export const makeUpdateNodegroupVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eksService)(updateNodegroupVersionOperation()),
  );

/** Updates a EKS Pod Identity association. In an update, you can change the IAM role, the target IAM role, disableSessionTags, or workloadIdentityConfig. You must change at least one of these in an update. An association can't be moved between clusters, namespaces, or service accounts. If you need to edit the namespace or service account, you need to delete the association and then create a new association with your desired settings. */
export const makeUpdatePodIdentityAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(eksService)(updatePodIdentityAssociationOperation()),
  );

/** The makeEKSClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeEKSClient = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(eksService);
  const bindOperationPages = aws.bindOperationPages(eksService);
  const describeAddonVersionsOperationDefinition =
    describeAddonVersionsOperation();
  const describeClusterVersionsOperationDefinition =
    describeClusterVersionsOperation();
  const listAccessEntriesOperationDefinition = listAccessEntriesOperation();
  const listAccessPoliciesOperationDefinition = listAccessPoliciesOperation();
  const listAddonsOperationDefinition = listAddonsOperation();
  const listAssociatedAccessPoliciesOperationDefinition =
    listAssociatedAccessPoliciesOperation();
  const listCapabilitiesOperationDefinition = listCapabilitiesOperation();
  const listCertificateAuthoritiesOperationDefinition =
    listCertificateAuthoritiesOperation();
  const listClustersOperationDefinition = listClustersOperation();
  const listEksAnywhereSubscriptionsOperationDefinition =
    listEksAnywhereSubscriptionsOperation();
  const listFargateProfilesOperationDefinition = listFargateProfilesOperation();
  const listIdentityProviderConfigsOperationDefinition =
    listIdentityProviderConfigsOperation();
  const listInsightsOperationDefinition = listInsightsOperation();
  const listNodegroupsOperationDefinition = listNodegroupsOperation();
  const listPodIdentityAssociationsOperationDefinition =
    listPodIdentityAssociationsOperation();
  const listUpdatesOperationDefinition = listUpdatesOperation();
  return {
    /** Activates a successor certificate authority (CA) as the signing certificate authority for your cluster, completing a CA rotation. */
    activateCertificateAuthority: bindOperation(
      activateCertificateAuthorityOperation(),
    ),
    /** Associates an access policy and its scope to an access entry. For more information about associating access policies, see Associating and disassociating access policies to and from access entries in the Amazon EKS User Guide. */
    associateAccessPolicy: bindOperation(associateAccessPolicyOperation()),
    /** Associates an encryption configuration to an existing cluster. */
    associateEncryptionConfig: bindOperation(
      associateEncryptionConfigOperation(),
    ),
    /** Associates an identity provider configuration to a cluster. */
    associateIdentityProviderConfig: bindOperation(
      associateIdentityProviderConfigOperation(),
    ),
    /** Cancels an in-progress update to an Amazon EKS cluster on a best-effort basis. Cancellation is only performed if the update can be cancelled. Currently, this is supported for VersionRollback update types on EKS Auto Mode clusters when nodes are rolling back. */
    cancelUpdate: bindOperation(cancelUpdateOperation()),
    /** Creates an access entry. */
    createAccessEntry: bindOperation(createAccessEntryOperation()),
    /** Creates an Amazon EKS add-on. */
    createAddon: bindOperation(createAddonOperation()),
    /** Creates a managed capability resource for an Amazon EKS cluster. */
    createCapability: bindOperation(createCapabilityOperation()),
    /** Appends a successor certificate authority (CA) to your cluster, beginning the CA rotation process. */
    createCertificateAuthority: bindOperation(
      createCertificateAuthorityOperation(),
    ),
    /** Creates an Amazon EKS control plane. */
    createCluster: bindOperation(createClusterOperation()),
    /** Creates an EKS Anywhere subscription. When a subscription is created, it is a contract agreement for the length of the term specified in the request. Licenses that are used to validate support are provisioned in Amazon Web Services License Manager and the caller account is granted access to EKS Anywhere Curated Packages. */
    createEksAnywhereSubscription: bindOperation(
      createEksAnywhereSubscriptionOperation(),
    ),
    /** Creates an Fargate profile for your Amazon EKS cluster. You must have at least one Fargate profile in a cluster to be able to run pods on Fargate. */
    createFargateProfile: bindOperation(createFargateProfileOperation()),
    /** Creates a managed node group for an Amazon EKS cluster. */
    createNodegroup: bindOperation(createNodegroupOperation()),
    /** Creates an EKS Pod Identity association between a service account in an Amazon EKS cluster and an IAM role with EKS Pod Identity. Use EKS Pod Identity to give temporary IAM credentials to Pods and the credentials are rotated automatically. */
    createPodIdentityAssociation: bindOperation(
      createPodIdentityAssociationOperation(),
    ),
    /** Deletes an access entry. Success means AWS accepted the request. */
    deleteAccessEntry: bindOperation(deleteAccessEntryOperation()),
    /** Deletes an Amazon EKS add-on. */
    deleteAddon: bindOperation(deleteAddonOperation()),
    /** Deletes a managed capability from your Amazon EKS cluster. When you delete a capability, Amazon EKS removes the capability infrastructure but retains all resources that were managed by the capability. */
    deleteCapability: bindOperation(deleteCapabilityOperation()),
    /** Deletes a certificate authority (CA) from your cluster. */
    deleteCertificateAuthority: bindOperation(
      deleteCertificateAuthorityOperation(),
    ),
    /** Deletes an Amazon EKS cluster control plane. */
    deleteCluster: bindOperation(deleteClusterOperation()),
    /** Deletes an expired or inactive subscription. Deleting inactive subscriptions removes them from the Amazon Web Services Management Console view and from list/describe API responses. Subscriptions can only be cancelled within 7 days of creation and are cancelled by creating a ticket in the Amazon Web Services Support Center. */
    deleteEksAnywhereSubscription: bindOperation(
      deleteEksAnywhereSubscriptionOperation(),
    ),
    /** Deletes an Fargate profile. */
    deleteFargateProfile: bindOperation(deleteFargateProfileOperation()),
    /** Deletes a managed node group. */
    deleteNodegroup: bindOperation(deleteNodegroupOperation()),
    /** Deletes a EKS Pod Identity association. */
    deletePodIdentityAssociation: bindOperation(
      deletePodIdentityAssociationOperation(),
    ),
    /** Deregisters a connected cluster to remove it from the Amazon EKS control plane. */
    deregisterCluster: bindOperation(deregisterClusterOperation()),
    /** Describes an access entry. */
    describeAccessEntry: bindOperation(describeAccessEntryOperation()),
    /** Describes an Amazon EKS add-on. */
    describeAddon: bindOperation(describeAddonOperation()),
    /** Returns configuration options. */
    describeAddonConfiguration: bindOperation(
      describeAddonConfigurationOperation(),
    ),
    /** Describes the versions for an add-on. This call returns one page. Use describeAddonVersionsPages to read subsequent pages. */
    describeAddonVersions: bindOperation(
      describeAddonVersionsOperationDefinition,
    ),
    /** Returns detailed information about a specific managed capability in your Amazon EKS cluster, including its current status, configuration, health information, and any issues that may be affecting its operation. */
    describeCapability: bindOperation(describeCapabilityOperation()),
    /** Returns detailed information about a certificate authority (CA) in your cluster, including its validity period, signing and distribution status, provenance, scheduled auto-activation events, and public certificate data. */
    describeCertificateAuthority: bindOperation(
      describeCertificateAuthorityOperation(),
    ),
    /** Describes an Amazon EKS cluster. */
    describeCluster: bindOperation(describeClusterOperation()),
    /** Lists available Kubernetes versions for Amazon EKS clusters. This call returns one page. Use describeClusterVersionsPages to read subsequent pages. */
    describeClusterVersions: bindOperation(
      describeClusterVersionsOperationDefinition,
    ),
    /** Returns descriptive information about a subscription. */
    describeEksAnywhereSubscription: bindOperation(
      describeEksAnywhereSubscriptionOperation(),
    ),
    /** Describes an Fargate profile. */
    describeFargateProfile: bindOperation(describeFargateProfileOperation()),
    /** Describes an identity provider configuration. */
    describeIdentityProviderConfig: bindOperation(
      describeIdentityProviderConfigOperation(),
    ),
    /** Returns details about an insight that you specify using its ID. */
    describeInsight: bindOperation(describeInsightOperation()),
    /** Returns the status of the latest on-demand cluster insights refresh operation. */
    describeInsightsRefresh: bindOperation(describeInsightsRefreshOperation()),
    /** Describes a managed node group. */
    describeNodegroup: bindOperation(describeNodegroupOperation()),
    /** Returns descriptive information about an EKS Pod Identity association. */
    describePodIdentityAssociation: bindOperation(
      describePodIdentityAssociationOperation(),
    ),
    /** Describes an update to an Amazon EKS resource. */
    describeUpdate: bindOperation(describeUpdateOperation()),
    /** Disassociates an access policy from an access entry. Success means AWS accepted the request. */
    disassociateAccessPolicy: bindOperation(
      disassociateAccessPolicyOperation(),
    ),
    /** Disassociates an identity provider configuration from a cluster. */
    disassociateIdentityProviderConfig: bindOperation(
      disassociateIdentityProviderConfigOperation(),
    ),
    /** Lists the access entries for your cluster. This call returns one page. Use listAccessEntriesPages to read subsequent pages. */
    listAccessEntries: bindOperation(listAccessEntriesOperationDefinition),
    /** Lists the available access policies. This call returns one page. Use listAccessPoliciesPages to read subsequent pages. */
    listAccessPolicies: bindOperation(listAccessPoliciesOperationDefinition),
    /** Lists the installed add-ons. This call returns one page. Use listAddonsPages to read subsequent pages. */
    listAddons: bindOperation(listAddonsOperationDefinition),
    /** Lists the access policies associated with an access entry. This call returns one page. Use listAssociatedAccessPoliciesPages to read subsequent pages. */
    listAssociatedAccessPolicies: bindOperation(
      listAssociatedAccessPoliciesOperationDefinition,
    ),
    /** Lists all managed capabilities in your Amazon EKS cluster. You can use this operation to get an overview of all capabilities and their current status. This call returns one page. Use listCapabilitiesPages to read subsequent pages. */
    listCapabilities: bindOperation(listCapabilitiesOperationDefinition),
    /** Lists the certificate authorities (CAs) for your cluster. A cluster has at most two certificate authorities: the outgoing CA that's currently signing and, during a rotation, one successor CA. This call returns one page. Use listCertificateAuthoritiesPages to read subsequent pages. */
    listCertificateAuthorities: bindOperation(
      listCertificateAuthoritiesOperationDefinition,
    ),
    /** Lists the Amazon EKS clusters in your Amazon Web Services account in the specified Amazon Web Services Region. This call returns one page. Use listClustersPages to read subsequent pages. */
    listClusters: bindOperation(listClustersOperationDefinition),
    /** Displays the full description of the subscription. This call returns one page. Use listEksAnywhereSubscriptionsPages to read subsequent pages. */
    listEksAnywhereSubscriptions: bindOperation(
      listEksAnywhereSubscriptionsOperationDefinition,
    ),
    /** Lists the Fargate profiles associated with the specified cluster in your Amazon Web Services account in the specified Amazon Web Services Region. This call returns one page. Use listFargateProfilesPages to read subsequent pages. */
    listFargateProfiles: bindOperation(listFargateProfilesOperationDefinition),
    /** Lists the identity provider configurations for your cluster. This call returns one page. Use listIdentityProviderConfigsPages to read subsequent pages. */
    listIdentityProviderConfigs: bindOperation(
      listIdentityProviderConfigsOperationDefinition,
    ),
    /** Returns a list of all insights checked for against the specified cluster. You can filter which insights are returned by category, associated Kubernetes version, and status. The default filter lists all categories and every status. This call returns one page. Use listInsightsPages to read subsequent pages. */
    listInsights: bindOperation(listInsightsOperationDefinition),
    /** Lists the managed node groups associated with the specified cluster in your Amazon Web Services account in the specified Amazon Web Services Region. Self-managed node groups aren't listed. This call returns one page. Use listNodegroupsPages to read subsequent pages. */
    listNodegroups: bindOperation(listNodegroupsOperationDefinition),
    /** List the EKS Pod Identity associations in a cluster. You can filter the list by the namespace that the association is in or the service account that the association uses. This call returns one page. Use listPodIdentityAssociationsPages to read subsequent pages. */
    listPodIdentityAssociations: bindOperation(
      listPodIdentityAssociationsOperationDefinition,
    ),
    /** List the tags for an Amazon EKS resource. */
    listTagsForResource: bindOperation(listTagsForResourceOperation()),
    /** Lists the updates associated with an Amazon EKS resource in your Amazon Web Services account, in the specified Amazon Web Services Region. This call returns one page. Use listUpdatesPages to read subsequent pages. */
    listUpdates: bindOperation(listUpdatesOperationDefinition),
    /** Connects a Kubernetes cluster to the Amazon EKS control plane. */
    registerCluster: bindOperation(registerClusterOperation()),
    /** Initiates an on-demand refresh operation for cluster insights, getting the latest analysis outside of the standard refresh schedule. */
    startInsightsRefresh: bindOperation(startInsightsRefreshOperation()),
    /** Associates the specified tags to an Amazon EKS resource with the specified resourceArn. If existing tags on a resource are not specified in the request parameters, they aren't changed. When a resource is deleted, the tags associated with that resource are also deleted. Tags that you create for Amazon EKS resources don't propagate to any other resources associated with the cluster. For example, if you tag a cluster with this operation, that tag doesn't automatically propagate to the subnets and nodes associated with the cluster. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation()),
    /** Deletes specified tags from an Amazon EKS resource. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation()),
    /** Updates an access entry. */
    updateAccessEntry: bindOperation(updateAccessEntryOperation()),
    /** Updates an Amazon EKS add-on. */
    updateAddon: bindOperation(updateAddonOperation()),
    /** Updates the configuration of a managed capability in your Amazon EKS cluster. You can update the IAM role, configuration settings, and delete propagation policy for a capability. */
    updateCapability: bindOperation(updateCapabilityOperation()),
    /** Updates an Amazon EKS cluster configuration. Your cluster continues to function during the update. The response output includes an update ID that you can use to track the status of your cluster update with DescribeUpdate. */
    updateClusterConfig: bindOperation(updateClusterConfigOperation()),
    /** Updates an Amazon EKS cluster to the specified Kubernetes version. Your cluster continues to function during the update. The response output includes an update ID that you can use to track the status of your cluster update with the DescribeUpdate API operation. */
    updateClusterVersion: bindOperation(updateClusterVersionOperation()),
    /** Update an EKS Anywhere Subscription. Only auto renewal and tags can be updated after subscription creation. */
    updateEksAnywhereSubscription: bindOperation(
      updateEksAnywhereSubscriptionOperation(),
    ),
    /** Updates an Amazon EKS managed node group configuration. Your node group continues to function during the update. The response output includes an update ID that you can use to track the status of your node group update with the DescribeUpdate API operation. You can update the Kubernetes labels and taints for a node group and the scaling and version update configuration. */
    updateNodegroupConfig: bindOperation(updateNodegroupConfigOperation()),
    /** Updates the Kubernetes version or AMI version of an Amazon EKS managed node group. */
    updateNodegroupVersion: bindOperation(updateNodegroupVersionOperation()),
    /** Updates a EKS Pod Identity association. In an update, you can change the IAM role, the target IAM role, disableSessionTags, or workloadIdentityConfig. You must change at least one of these in an update. An association can't be moved between clusters, namespaces, or service accounts. If you need to edit the namespace or service account, you need to delete the association and then create a new association with your desired settings. */
    updatePodIdentityAssociation: bindOperation(
      updatePodIdentityAssociationOperation(),
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeAddonVersionsPages: bindOperationPages(
      describeAddonVersionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeClusterVersionsPages: bindOperationPages(
      describeClusterVersionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAccessEntriesPages: bindOperationPages(
      listAccessEntriesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAccessPoliciesPages: bindOperationPages(
      listAccessPoliciesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAddonsPages: bindOperationPages(listAddonsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAssociatedAccessPoliciesPages: bindOperationPages(
      listAssociatedAccessPoliciesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listCapabilitiesPages: bindOperationPages(
      listCapabilitiesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listCertificateAuthoritiesPages: bindOperationPages(
      listCertificateAuthoritiesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listClustersPages: bindOperationPages(listClustersOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listEksAnywhereSubscriptionsPages: bindOperationPages(
      listEksAnywhereSubscriptionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listFargateProfilesPages: bindOperationPages(
      listFargateProfilesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listIdentityProviderConfigsPages: bindOperationPages(
      listIdentityProviderConfigsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listInsightsPages: bindOperationPages(listInsightsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listNodegroupsPages: bindOperationPages(listNodegroupsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPodIdentityAssociationsPages: bindOperationPages(
      listPodIdentityAssociationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listUpdatesPages: bindOperationPages(listUpdatesOperationDefinition),
  };
});
