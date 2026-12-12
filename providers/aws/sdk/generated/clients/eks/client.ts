import { awsHttpApiClient as AwsClient } from "@nomoss/aws-sdk-core";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import * as FxEffect from "effect/Effect";
import * as HttpApiSchema from "effect/http-api/HttpApiSchema";
import * as FxStruct from "effect/Struct";
import * as Schemas from "./schemas.js";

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
  schema: Schemas.InvalidParameterException,
};

const eksErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas.ResourceNotFoundException,
};

const eksErrorServerException = {
  name: "ServerException",
  retryable: null,
  schema: Schemas.ServerException,
};

const eksErrorServiceUnavailableException = {
  name: "ServiceUnavailableException",
  retryable: null,
  schema: Schemas.ServiceUnavailableException,
};

const eksErrorInvalidRequestException = {
  name: "InvalidRequestException",
  retryable: null,
  schema: Schemas.InvalidRequestException,
};

const eksErrorClientException = {
  name: "ClientException",
  retryable: null,
  schema: Schemas.ClientException,
};

const eksErrorResourceInUseException = {
  name: "ResourceInUseException",
  retryable: null,
  schema: Schemas.ResourceInUseException,
};

const eksErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas.ThrottlingException,
};

const eksErrorInvalidStateException = {
  name: "InvalidStateException",
  retryable: null,
  schema: Schemas.InvalidStateException,
};

const eksErrorResourceLimitExceededException = {
  name: "ResourceLimitExceededException",
  retryable: null,
  schema: Schemas.ResourceLimitExceededException,
};

const eksErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas.AccessDeniedException,
};

const eksErrorUnsupportedAvailabilityZoneException = {
  name: "UnsupportedAvailabilityZoneException",
  retryable: null,
  schema: Schemas.UnsupportedAvailabilityZoneException,
};

const eksErrorBadRequestException = {
  name: "BadRequestException",
  retryable: null,
  schema: Schemas.BadRequestException,
};

const eksErrorNotFoundException = {
  name: "NotFoundException",
  retryable: null,
  schema: Schemas.NotFoundException,
};

const eksErrorResourcePropagationDelayException = {
  name: "ResourcePropagationDelayException",
  retryable: null,
  schema: Schemas.ResourcePropagationDelayException,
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
      params: Schemas.ActivateCertificateAuthorityRequest.mapFields(
        FxStruct.pick(["clusterName", "certificateAuthorityId"]),
      ),
      payload: Schemas.ActivateCertificateAuthorityRequest.mapFields(
        FxStruct.pick(["clientRequestToken"]),
      ),
    },
    input: Schemas.ActivateCertificateAuthorityRequest,
    output: Schemas.ActivateCertificateAuthorityResponseContent,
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
      params: Schemas.AssociateAccessPolicyRequest.mapFields(
        FxStruct.pick(["clusterName", "principalArn"]),
      ),
      payload: Schemas.AssociateAccessPolicyRequest.mapFields(
        FxStruct.pick(["policyArn", "accessScope"]),
      ),
    },
    input: Schemas.AssociateAccessPolicyRequest,
    output: Schemas.AssociateAccessPolicyResponseContent,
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
      params: Schemas.AssociateEncryptionConfigRequest.mapFields(
        FxStruct.pick(["clusterName"]),
      ),
      payload: Schemas.AssociateEncryptionConfigRequest.mapFields(
        FxStruct.pick(["encryptionConfig", "clientRequestToken"]),
      ),
    },
    input: Schemas.AssociateEncryptionConfigRequest,
    output: Schemas.AssociateEncryptionConfigResponseContent,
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
      params: Schemas.AssociateIdentityProviderConfigRequest.mapFields(
        FxStruct.pick(["clusterName"]),
      ),
      payload: Schemas.AssociateIdentityProviderConfigRequest.mapFields(
        FxStruct.pick(["clientRequestToken", "oidc", "tags"]),
      ),
    },
    input: Schemas.AssociateIdentityProviderConfigRequest,
    output: Schemas.AssociateIdentityProviderConfigResponseContent,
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
      params: Schemas.CancelUpdateRequest.mapFields(
        FxStruct.pick(["updateId", "name"]),
      ),
      payload: Schemas.CancelUpdateRequest.mapFields(
        FxStruct.pick(["clientRequestToken"]),
      ),
    },
    input: Schemas.CancelUpdateRequest,
    output: Schemas.CancelUpdateResponseContent,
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
      params: Schemas.CreateAccessEntryRequest.mapFields(
        FxStruct.pick(["clusterName"]),
      ),
      payload: Schemas.CreateAccessEntryRequest.mapFields(
        FxStruct.pick([
          "kubernetesGroups",
          "clientRequestToken",
          "type",
          "principalArn",
          "tags",
          "username",
        ]),
      ),
    },
    input: Schemas.CreateAccessEntryRequest,
    output: Schemas.CreateAccessEntryResponseContent,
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
      params: Schemas.CreateAddonRequest.mapFields(
        FxStruct.pick(["clusterName"]),
      ),
      payload: Schemas.CreateAddonRequest.mapFields(
        FxStruct.pick([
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
    input: Schemas.CreateAddonRequest,
    output: Schemas.CreateAddonResponseContent,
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
      params: Schemas.CreateCapabilityRequest.mapFields(
        FxStruct.pick(["clusterName"]),
      ),
      payload: Schemas.CreateCapabilityRequest.mapFields(
        FxStruct.pick([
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
    input: Schemas.CreateCapabilityRequest,
    output: Schemas.CreateCapabilityResponseContent,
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
      params: Schemas.CreateCertificateAuthorityRequest.mapFields(
        FxStruct.pick(["clusterName"]),
      ),
      payload: Schemas.CreateCertificateAuthorityRequest.mapFields(
        FxStruct.pick(["clientRequestToken"]),
      ),
    },
    input: Schemas.CreateCertificateAuthorityRequest,
    output: Schemas.CreateCertificateAuthorityResponseContent,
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
      payload: Schemas.CreateClusterRequest.mapFields(
        FxStruct.pick([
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
    input: Schemas.CreateClusterRequest,
    output: Schemas.CreateClusterResponseContent,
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
      payload: Schemas.CreateEksAnywhereSubscriptionRequest.mapFields(
        FxStruct.pick([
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
    input: Schemas.CreateEksAnywhereSubscriptionRequest,
    output: Schemas.CreateEksAnywhereSubscriptionResponseContent,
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
      params: Schemas.CreateFargateProfileRequest.mapFields(
        FxStruct.pick(["clusterName"]),
      ),
      payload: Schemas.CreateFargateProfileRequest.mapFields(
        FxStruct.pick([
          "podExecutionRoleArn",
          "fargateProfileName",
          "clientRequestToken",
          "subnets",
          "selectors",
          "tags",
        ]),
      ),
    },
    input: Schemas.CreateFargateProfileRequest,
    output: Schemas.CreateFargateProfileResponseContent,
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
      params: Schemas.CreateNodegroupRequest.mapFields(
        FxStruct.pick(["clusterName"]),
      ),
      payload: Schemas.CreateNodegroupRequest.mapFields(
        FxStruct.pick([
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
    input: Schemas.CreateNodegroupRequest,
    output: Schemas.CreateNodegroupResponseContent,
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
      params: Schemas.CreatePodIdentityAssociationRequest.mapFields(
        FxStruct.pick(["clusterName"]),
      ),
      payload: Schemas.CreatePodIdentityAssociationRequest.mapFields(
        FxStruct.pick([
          "targetRoleArn",
          "clientRequestToken",
          "roleArn",
          "namespace",
          "serviceAccount",
          "disableSessionTags",
          "tags",
          "policy",
        ]),
      ),
    },
    input: Schemas.CreatePodIdentityAssociationRequest,
    output: Schemas.CreatePodIdentityAssociationResponseContent,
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
      params: Schemas.DeleteAccessEntryRequest.mapFields(
        FxStruct.pick(["clusterName", "principalArn"]),
      ),
    },
    input: Schemas.DeleteAccessEntryRequest,
    output: HttpApiSchema.Empty(200),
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
      params: Schemas.DeleteAddonRequest.mapFields(
        FxStruct.pick(["addonName", "clusterName"]),
      ),
      query: Schemas.DeleteAddonRequest.mapFields(FxStruct.pick(["preserve"])),
    },
    input: Schemas.DeleteAddonRequest,
    output: Schemas.DeleteAddonResponseContent,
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
      params: Schemas.DeleteCapabilityRequest.mapFields(
        FxStruct.pick(["capabilityName", "clusterName"]),
      ),
    },
    input: Schemas.DeleteCapabilityRequest,
    output: Schemas.DeleteCapabilityResponseContent,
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
      params: Schemas.DeleteCertificateAuthorityRequest.mapFields(
        FxStruct.pick(["clusterName", "certificateAuthorityId"]),
      ),
      query: Schemas.DeleteCertificateAuthorityRequest.mapFields(
        FxStruct.pick(["clientRequestToken"]),
      ),
    },
    input: Schemas.DeleteCertificateAuthorityRequest,
    output: Schemas.DeleteCertificateAuthorityResponseContent,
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
      params: Schemas.DeleteClusterRequest.mapFields(FxStruct.pick(["name"])),
    },
    input: Schemas.DeleteClusterRequest,
    output: Schemas.DeleteClusterResponseContent,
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
      params: Schemas.DeleteEksAnywhereSubscriptionRequest.mapFields(
        FxStruct.pick(["id"]),
      ),
    },
    input: Schemas.DeleteEksAnywhereSubscriptionRequest,
    output: Schemas.DeleteEksAnywhereSubscriptionResponseContent,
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
      params: Schemas.DeleteFargateProfileRequest.mapFields(
        FxStruct.pick(["fargateProfileName", "clusterName"]),
      ),
    },
    input: Schemas.DeleteFargateProfileRequest,
    output: Schemas.DeleteFargateProfileResponseContent,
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
      params: Schemas.DeleteNodegroupRequest.mapFields(
        FxStruct.pick(["nodegroupName", "clusterName"]),
      ),
    },
    input: Schemas.DeleteNodegroupRequest,
    output: Schemas.DeleteNodegroupResponseContent,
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
      params: Schemas.DeletePodIdentityAssociationRequest.mapFields(
        FxStruct.pick(["clusterName", "associationId"]),
      ),
    },
    input: Schemas.DeletePodIdentityAssociationRequest,
    output: Schemas.DeletePodIdentityAssociationResponseContent,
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
      params: Schemas.DeregisterClusterRequest.mapFields(
        FxStruct.pick(["name"]),
      ),
    },
    input: Schemas.DeregisterClusterRequest,
    output: Schemas.DeregisterClusterResponseContent,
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
      params: Schemas.DescribeAccessEntryRequest.mapFields(
        FxStruct.pick(["clusterName", "principalArn"]),
      ),
    },
    input: Schemas.DescribeAccessEntryRequest,
    output: Schemas.DescribeAccessEntryResponseContent,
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
      params: Schemas.DescribeAddonRequest.mapFields(
        FxStruct.pick(["addonName", "clusterName"]),
      ),
    },
    input: Schemas.DescribeAddonRequest,
    output: Schemas.DescribeAddonResponseContent,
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
      query: Schemas.DescribeAddonConfigurationRequest.mapFields(
        FxStruct.pick(["addonName", "addonVersion"]),
      ),
    },
    input: Schemas.DescribeAddonConfigurationRequest,
    output: Schemas.DescribeAddonConfigurationResponseContent,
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
      query: Schemas.DescribeAddonVersionsRequest.mapFields(
        FxStruct.pick([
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
    input: Schemas.DescribeAddonVersionsRequest,
    output: Schemas.DescribeAddonVersionsResponseContent,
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
      params: Schemas.DescribeCapabilityRequest.mapFields(
        FxStruct.pick(["capabilityName", "clusterName"]),
      ),
    },
    input: Schemas.DescribeCapabilityRequest,
    output: Schemas.DescribeCapabilityResponseContent,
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
      params: Schemas.DescribeCertificateAuthorityRequest.mapFields(
        FxStruct.pick(["clusterName", "certificateAuthorityId"]),
      ),
    },
    input: Schemas.DescribeCertificateAuthorityRequest,
    output: Schemas.DescribeCertificateAuthorityResponseContent,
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
      params: Schemas.DescribeClusterRequest.mapFields(FxStruct.pick(["name"])),
    },
    input: Schemas.DescribeClusterRequest,
    output: Schemas.DescribeClusterResponseContent,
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
      query: Schemas.DescribeClusterVersionsRequest.mapFields(
        FxStruct.pick([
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
    input: Schemas.DescribeClusterVersionsRequest,
    output: Schemas.DescribeClusterVersionsResponseContent,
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
      params: Schemas.DescribeEksAnywhereSubscriptionRequest.mapFields(
        FxStruct.pick(["id"]),
      ),
    },
    input: Schemas.DescribeEksAnywhereSubscriptionRequest,
    output: Schemas.DescribeEksAnywhereSubscriptionResponseContent,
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
      params: Schemas.DescribeFargateProfileRequest.mapFields(
        FxStruct.pick(["fargateProfileName", "clusterName"]),
      ),
    },
    input: Schemas.DescribeFargateProfileRequest,
    output: Schemas.DescribeFargateProfileResponseContent,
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
      params: Schemas.DescribeIdentityProviderConfigRequest.mapFields(
        FxStruct.pick(["clusterName"]),
      ),
      payload: Schemas.DescribeIdentityProviderConfigRequest.mapFields(
        FxStruct.pick(["identityProviderConfig"]),
      ),
    },
    input: Schemas.DescribeIdentityProviderConfigRequest,
    output: Schemas.DescribeIdentityProviderConfigResponseContent,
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
      params: Schemas.DescribeInsightRequest.mapFields(
        FxStruct.pick(["clusterName", "id"]),
      ),
    },
    input: Schemas.DescribeInsightRequest,
    output: Schemas.DescribeInsightResponseContent,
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
      params: Schemas.DescribeInsightsRefreshRequest.mapFields(
        FxStruct.pick(["clusterName"]),
      ),
    },
    input: Schemas.DescribeInsightsRefreshRequest,
    output: Schemas.DescribeInsightsRefreshResponseContent,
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
      params: Schemas.DescribeNodegroupRequest.mapFields(
        FxStruct.pick(["nodegroupName", "clusterName"]),
      ),
    },
    input: Schemas.DescribeNodegroupRequest,
    output: Schemas.DescribeNodegroupResponseContent,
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
      params: Schemas.DescribePodIdentityAssociationRequest.mapFields(
        FxStruct.pick(["clusterName", "associationId"]),
      ),
    },
    input: Schemas.DescribePodIdentityAssociationRequest,
    output: Schemas.DescribePodIdentityAssociationResponseContent,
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
      params: Schemas.DescribeUpdateRequest.mapFields(
        FxStruct.pick(["updateId", "name"]),
      ),
      query: Schemas.DescribeUpdateRequest.mapFields(
        FxStruct.pick(["nodegroupName", "addonName", "capabilityName"]),
      ),
    },
    input: Schemas.DescribeUpdateRequest,
    output: Schemas.DescribeUpdateResponseContent,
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
      params: Schemas.DisassociateAccessPolicyRequest.mapFields(
        FxStruct.pick(["policyArn", "clusterName", "principalArn"]),
      ),
    },
    input: Schemas.DisassociateAccessPolicyRequest,
    output: HttpApiSchema.Empty(200),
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
      params: Schemas.DisassociateIdentityProviderConfigRequest.mapFields(
        FxStruct.pick(["clusterName"]),
      ),
      payload: Schemas.DisassociateIdentityProviderConfigRequest.mapFields(
        FxStruct.pick(["identityProviderConfig", "clientRequestToken"]),
      ),
    },
    input: Schemas.DisassociateIdentityProviderConfigRequest,
    output: Schemas.DisassociateIdentityProviderConfigResponseContent,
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
      params: Schemas.ListAccessEntriesRequest.mapFields(
        FxStruct.pick(["clusterName"]),
      ),
      query: Schemas.ListAccessEntriesRequest.mapFields(
        FxStruct.pick(["associatedPolicyArn", "maxResults", "nextToken"]),
      ),
    },
    input: Schemas.ListAccessEntriesRequest,
    output: Schemas.ListAccessEntriesResponseContent,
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
      query: Schemas.ListAccessPoliciesRequest.mapFields(
        FxStruct.pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas.ListAccessPoliciesRequest,
    output: Schemas.ListAccessPoliciesResponseContent,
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
      params: Schemas.ListAddonsRequest.mapFields(
        FxStruct.pick(["clusterName"]),
      ),
      query: Schemas.ListAddonsRequest.mapFields(
        FxStruct.pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas.ListAddonsRequest,
    output: Schemas.ListAddonsResponseContent,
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
      params: Schemas.ListAssociatedAccessPoliciesRequest.mapFields(
        FxStruct.pick(["clusterName", "principalArn"]),
      ),
      query: Schemas.ListAssociatedAccessPoliciesRequest.mapFields(
        FxStruct.pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas.ListAssociatedAccessPoliciesRequest,
    output: Schemas.ListAssociatedAccessPoliciesResponseContent,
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
      params: Schemas.ListCapabilitiesRequest.mapFields(
        FxStruct.pick(["clusterName"]),
      ),
      query: Schemas.ListCapabilitiesRequest.mapFields(
        FxStruct.pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas.ListCapabilitiesRequest,
    output: Schemas.ListCapabilitiesResponseContent,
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
      params: Schemas.ListCertificateAuthoritiesRequest.mapFields(
        FxStruct.pick(["clusterName"]),
      ),
      query: Schemas.ListCertificateAuthoritiesRequest.mapFields(
        FxStruct.pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas.ListCertificateAuthoritiesRequest,
    output: Schemas.ListCertificateAuthoritiesResponseContent,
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
      query: Schemas.ListClustersRequest.mapFields(
        FxStruct.pick(["include", "maxResults", "nextToken"]),
      ),
    },
    input: Schemas.ListClustersRequest,
    output: Schemas.ListClustersResponseContent,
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
      query: Schemas.ListEksAnywhereSubscriptionsRequest.mapFields(
        FxStruct.pick(["maxResults", "nextToken", "includeStatus"]),
      ),
    },
    input: Schemas.ListEksAnywhereSubscriptionsRequest,
    output: Schemas.ListEksAnywhereSubscriptionsResponseContent,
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
      params: Schemas.ListFargateProfilesRequest.mapFields(
        FxStruct.pick(["clusterName"]),
      ),
      query: Schemas.ListFargateProfilesRequest.mapFields(
        FxStruct.pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas.ListFargateProfilesRequest,
    output: Schemas.ListFargateProfilesResponseContent,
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
      params: Schemas.ListIdentityProviderConfigsRequest.mapFields(
        FxStruct.pick(["clusterName"]),
      ),
      query: Schemas.ListIdentityProviderConfigsRequest.mapFields(
        FxStruct.pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas.ListIdentityProviderConfigsRequest,
    output: Schemas.ListIdentityProviderConfigsResponseContent,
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
      params: Schemas.ListInsightsRequest.mapFields(
        FxStruct.pick(["clusterName"]),
      ),
      payload: Schemas.ListInsightsRequest.mapFields(
        FxStruct.pick(["filter", "maxResults", "nextToken"]),
      ),
    },
    input: Schemas.ListInsightsRequest,
    output: Schemas.ListInsightsResponseContent,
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
      params: Schemas.ListNodegroupsRequest.mapFields(
        FxStruct.pick(["clusterName"]),
      ),
      query: Schemas.ListNodegroupsRequest.mapFields(
        FxStruct.pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas.ListNodegroupsRequest,
    output: Schemas.ListNodegroupsResponseContent,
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
      params: Schemas.ListPodIdentityAssociationsRequest.mapFields(
        FxStruct.pick(["clusterName"]),
      ),
      query: Schemas.ListPodIdentityAssociationsRequest.mapFields(
        FxStruct.pick([
          "maxResults",
          "nextToken",
          "namespace",
          "serviceAccount",
        ]),
      ),
    },
    input: Schemas.ListPodIdentityAssociationsRequest,
    output: Schemas.ListPodIdentityAssociationsResponseContent,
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
      params: Schemas.ListTagsForResourceRequest.mapFields(
        FxStruct.pick(["resourceArn"]),
      ),
    },
    input: Schemas.ListTagsForResourceRequest,
    output: Schemas.ListTagsForResourceResponseContent,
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
      params: Schemas.ListUpdatesRequest.mapFields(FxStruct.pick(["name"])),
      query: Schemas.ListUpdatesRequest.mapFields(
        FxStruct.pick([
          "nodegroupName",
          "addonName",
          "capabilityName",
          "nextToken",
          "maxResults",
        ]),
      ),
    },
    input: Schemas.ListUpdatesRequest,
    output: Schemas.ListUpdatesResponseContent,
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
      payload: Schemas.RegisterClusterRequest.mapFields(
        FxStruct.pick([
          "clientRequestToken",
          "name",
          "connectorConfig",
          "tags",
        ]),
      ),
    },
    input: Schemas.RegisterClusterRequest,
    output: Schemas.RegisterClusterResponseContent,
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
      params: Schemas.StartInsightsRefreshRequest.mapFields(
        FxStruct.pick(["clusterName"]),
      ),
    },
    input: Schemas.StartInsightsRefreshRequest,
    output: Schemas.StartInsightsRefreshResponseContent,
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
      params: Schemas.TagResourceRequest.mapFields(
        FxStruct.pick(["resourceArn"]),
      ),
      payload: Schemas.TagResourceRequest.mapFields(FxStruct.pick(["tags"])),
    },
    input: Schemas.TagResourceRequest,
    output: HttpApiSchema.Empty(200),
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
      params: Schemas.UntagResourceRequest.mapFields(
        FxStruct.pick(["resourceArn"]),
      ),
      query: Schemas.UntagResourceRequest.mapFields(FxStruct.pick(["tagKeys"])),
    },
    input: Schemas.UntagResourceRequest,
    output: HttpApiSchema.Empty(200),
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
      params: Schemas.UpdateAccessEntryRequest.mapFields(
        FxStruct.pick(["clusterName", "principalArn"]),
      ),
      payload: Schemas.UpdateAccessEntryRequest.mapFields(
        FxStruct.pick(["kubernetesGroups", "clientRequestToken", "username"]),
      ),
    },
    input: Schemas.UpdateAccessEntryRequest,
    output: Schemas.UpdateAccessEntryResponseContent,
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
      params: Schemas.UpdateAddonRequest.mapFields(
        FxStruct.pick(["addonName", "clusterName"]),
      ),
      payload: Schemas.UpdateAddonRequest.mapFields(
        FxStruct.pick([
          "resolveConflicts",
          "clientRequestToken",
          "podIdentityAssociations",
          "addonVersion",
          "serviceAccountRoleArn",
          "configurationValues",
        ]),
      ),
    },
    input: Schemas.UpdateAddonRequest,
    output: Schemas.UpdateAddonResponseContent,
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
      params: Schemas.UpdateCapabilityRequest.mapFields(
        FxStruct.pick(["capabilityName", "clusterName"]),
      ),
      payload: Schemas.UpdateCapabilityRequest.mapFields(
        FxStruct.pick([
          "clientRequestToken",
          "configuration",
          "roleArn",
          "deletePropagationPolicy",
        ]),
      ),
    },
    input: Schemas.UpdateCapabilityRequest,
    output: Schemas.UpdateCapabilityResponseContent,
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
      params: Schemas.UpdateClusterConfigRequest.mapFields(
        FxStruct.pick(["name"]),
      ),
      payload: Schemas.UpdateClusterConfigRequest.mapFields(
        FxStruct.pick([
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
    input: Schemas.UpdateClusterConfigRequest,
    output: Schemas.UpdateClusterConfigResponseContent,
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
      params: Schemas.UpdateClusterVersionRequest.mapFields(
        FxStruct.pick(["name"]),
      ),
      payload: Schemas.UpdateClusterVersionRequest.mapFields(
        FxStruct.pick([
          "clientRequestToken",
          "rollbackConfig",
          "force",
          "version",
        ]),
      ),
    },
    input: Schemas.UpdateClusterVersionRequest,
    output: Schemas.UpdateClusterVersionResponseContent,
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
      params: Schemas.UpdateEksAnywhereSubscriptionRequest.mapFields(
        FxStruct.pick(["id"]),
      ),
      payload: Schemas.UpdateEksAnywhereSubscriptionRequest.mapFields(
        FxStruct.pick(["clientRequestToken", "autoRenew"]),
      ),
    },
    input: Schemas.UpdateEksAnywhereSubscriptionRequest,
    output: Schemas.UpdateEksAnywhereSubscriptionResponseContent,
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
      params: Schemas.UpdateNodegroupConfigRequest.mapFields(
        FxStruct.pick(["nodegroupName", "clusterName"]),
      ),
      payload: Schemas.UpdateNodegroupConfigRequest.mapFields(
        FxStruct.pick([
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
    input: Schemas.UpdateNodegroupConfigRequest,
    output: Schemas.UpdateNodegroupConfigResponseContent,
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
      params: Schemas.UpdateNodegroupVersionRequest.mapFields(
        FxStruct.pick(["nodegroupName", "clusterName"]),
      ),
      payload: Schemas.UpdateNodegroupVersionRequest.mapFields(
        FxStruct.pick([
          "clientRequestToken",
          "releaseVersion",
          "launchTemplate",
          "force",
          "version",
        ]),
      ),
    },
    input: Schemas.UpdateNodegroupVersionRequest,
    output: Schemas.UpdateNodegroupVersionResponseContent,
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
      params: Schemas.UpdatePodIdentityAssociationRequest.mapFields(
        FxStruct.pick(["clusterName", "associationId"]),
      ),
      payload: Schemas.UpdatePodIdentityAssociationRequest.mapFields(
        FxStruct.pick([
          "targetRoleArn",
          "clientRequestToken",
          "roleArn",
          "disableSessionTags",
          "policy",
        ]),
      ),
    },
    input: Schemas.UpdatePodIdentityAssociationRequest,
    output: Schemas.UpdatePodIdentityAssociationResponseContent,
    errors: [
      eksErrorInvalidParameterException,
      eksErrorInvalidRequestException,
      eksErrorResourceNotFoundException,
      eksErrorServerException,
    ],
  }) as const;

/** Activates a successor certificate authority (CA) as the signing certificate authority for your cluster, completing a CA rotation. */
export const makeActivateCertificateAuthority = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(eksService)(activateCertificateAuthorityOperation()),
  );

/** Associates an access policy and its scope to an access entry. For more information about associating access policies, see Associating and disassociating access policies to and from access entries in the Amazon EKS User Guide. */
export const makeAssociateAccessPolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(eksService)(associateAccessPolicyOperation()),
  );

/** Associates an encryption configuration to an existing cluster. */
export const makeAssociateEncryptionConfig = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(eksService)(associateEncryptionConfigOperation()),
  );

/** Associates an identity provider configuration to a cluster. */
export const makeAssociateIdentityProviderConfig = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(eksService)(associateIdentityProviderConfigOperation()),
  );

/** Cancels an in-progress update to an Amazon EKS cluster on a best-effort basis. Cancellation is only performed if the update can be cancelled. Currently, this is supported for VersionRollback update types on EKS Auto Mode clusters when nodes are rolling back. */
export const makeCancelUpdate = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(eksService)(cancelUpdateOperation()),
  );

/** Creates an access entry. */
export const makeCreateAccessEntry = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(eksService)(createAccessEntryOperation()),
  );

/** Creates an Amazon EKS add-on. */
export const makeCreateAddon = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(eksService)(createAddonOperation()),
  );

/** Creates a managed capability resource for an Amazon EKS cluster. */
export const makeCreateCapability = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(eksService)(createCapabilityOperation()),
  );

/** Appends a successor certificate authority (CA) to your cluster, beginning the CA rotation process. */
export const makeCreateCertificateAuthority = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(eksService)(createCertificateAuthorityOperation()),
  );

/** Creates an Amazon EKS control plane. */
export const makeCreateCluster = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(eksService)(createClusterOperation()),
  );

/** Creates an EKS Anywhere subscription. When a subscription is created, it is a contract agreement for the length of the term specified in the request. Licenses that are used to validate support are provisioned in Amazon Web Services License Manager and the caller account is granted access to EKS Anywhere Curated Packages. */
export const makeCreateEksAnywhereSubscription = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(eksService)(createEksAnywhereSubscriptionOperation()),
  );

/** Creates an Fargate profile for your Amazon EKS cluster. You must have at least one Fargate profile in a cluster to be able to run pods on Fargate. */
export const makeCreateFargateProfile = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(eksService)(createFargateProfileOperation()),
  );

/** Creates a managed node group for an Amazon EKS cluster. */
export const makeCreateNodegroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(eksService)(createNodegroupOperation()),
  );

/** Creates an EKS Pod Identity association between a service account in an Amazon EKS cluster and an IAM role with EKS Pod Identity. Use EKS Pod Identity to give temporary IAM credentials to Pods and the credentials are rotated automatically. */
export const makeCreatePodIdentityAssociation = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(eksService)(createPodIdentityAssociationOperation()),
  );

/** Deletes an access entry. Success means AWS accepted the request. */
export const makeDeleteAccessEntry = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(eksService)(deleteAccessEntryOperation()),
  );

/** Deletes an Amazon EKS add-on. */
export const makeDeleteAddon = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(eksService)(deleteAddonOperation()),
  );

/** Deletes a managed capability from your Amazon EKS cluster. When you delete a capability, Amazon EKS removes the capability infrastructure but retains all resources that were managed by the capability. */
export const makeDeleteCapability = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(eksService)(deleteCapabilityOperation()),
  );

/** Deletes a certificate authority (CA) from your cluster. */
export const makeDeleteCertificateAuthority = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(eksService)(deleteCertificateAuthorityOperation()),
  );

/** Deletes an Amazon EKS cluster control plane. */
export const makeDeleteCluster = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(eksService)(deleteClusterOperation()),
  );

/** Deletes an expired or inactive subscription. Deleting inactive subscriptions removes them from the Amazon Web Services Management Console view and from list/describe API responses. Subscriptions can only be cancelled within 7 days of creation and are cancelled by creating a ticket in the Amazon Web Services Support Center. */
export const makeDeleteEksAnywhereSubscription = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(eksService)(deleteEksAnywhereSubscriptionOperation()),
  );

/** Deletes an Fargate profile. */
export const makeDeleteFargateProfile = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(eksService)(deleteFargateProfileOperation()),
  );

/** Deletes a managed node group. */
export const makeDeleteNodegroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(eksService)(deleteNodegroupOperation()),
  );

/** Deletes a EKS Pod Identity association. */
export const makeDeletePodIdentityAssociation = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(eksService)(deletePodIdentityAssociationOperation()),
  );

/** Deregisters a connected cluster to remove it from the Amazon EKS control plane. */
export const makeDeregisterCluster = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(eksService)(deregisterClusterOperation()),
  );

/** Describes an access entry. */
export const makeDescribeAccessEntry = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(eksService)(describeAccessEntryOperation()),
  );

/** Describes an Amazon EKS add-on. */
export const makeDescribeAddon = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(eksService)(describeAddonOperation()),
  );

/** Returns configuration options. */
export const makeDescribeAddonConfiguration = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(eksService)(describeAddonConfigurationOperation()),
  );

/** Describes the versions for an add-on. This call returns one page. Use describeAddonVersionsPages to read subsequent pages. */
export const makeDescribeAddonVersions = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(eksService)(describeAddonVersionsOperation()),
  );

/** Returns detailed information about a specific managed capability in your Amazon EKS cluster, including its current status, configuration, health information, and any issues that may be affecting its operation. */
export const makeDescribeCapability = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(eksService)(describeCapabilityOperation()),
  );

/** Returns detailed information about a certificate authority (CA) in your cluster, including its validity period, signing and distribution status, provenance, scheduled auto-activation events, and public certificate data. */
export const makeDescribeCertificateAuthority = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(eksService)(describeCertificateAuthorityOperation()),
  );

/** Describes an Amazon EKS cluster. */
export const makeDescribeCluster = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(eksService)(describeClusterOperation()),
  );

/** Lists available Kubernetes versions for Amazon EKS clusters. This call returns one page. Use describeClusterVersionsPages to read subsequent pages. */
export const makeDescribeClusterVersions = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(eksService)(describeClusterVersionsOperation()),
  );

/** Returns descriptive information about a subscription. */
export const makeDescribeEksAnywhereSubscription = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(eksService)(describeEksAnywhereSubscriptionOperation()),
  );

/** Describes an Fargate profile. */
export const makeDescribeFargateProfile = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(eksService)(describeFargateProfileOperation()),
  );

/** Describes an identity provider configuration. */
export const makeDescribeIdentityProviderConfig = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(eksService)(describeIdentityProviderConfigOperation()),
  );

/** Returns details about an insight that you specify using its ID. */
export const makeDescribeInsight = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(eksService)(describeInsightOperation()),
  );

/** Returns the status of the latest on-demand cluster insights refresh operation. */
export const makeDescribeInsightsRefresh = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(eksService)(describeInsightsRefreshOperation()),
  );

/** Describes a managed node group. */
export const makeDescribeNodegroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(eksService)(describeNodegroupOperation()),
  );

/** Returns descriptive information about an EKS Pod Identity association. */
export const makeDescribePodIdentityAssociation = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(eksService)(describePodIdentityAssociationOperation()),
  );

/** Describes an update to an Amazon EKS resource. */
export const makeDescribeUpdate = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(eksService)(describeUpdateOperation()),
  );

/** Disassociates an access policy from an access entry. Success means AWS accepted the request. */
export const makeDisassociateAccessPolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(eksService)(disassociateAccessPolicyOperation()),
  );

/** Disassociates an identity provider configuration from a cluster. */
export const makeDisassociateIdentityProviderConfig = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(eksService)(
      disassociateIdentityProviderConfigOperation(),
    ),
  );

/** Lists the access entries for your cluster. This call returns one page. Use listAccessEntriesPages to read subsequent pages. */
export const makeListAccessEntries = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(eksService)(listAccessEntriesOperation()),
  );

/** Lists the available access policies. This call returns one page. Use listAccessPoliciesPages to read subsequent pages. */
export const makeListAccessPolicies = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(eksService)(listAccessPoliciesOperation()),
  );

/** Lists the installed add-ons. This call returns one page. Use listAddonsPages to read subsequent pages. */
export const makeListAddons = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(eksService)(listAddonsOperation()),
  );

/** Lists the access policies associated with an access entry. This call returns one page. Use listAssociatedAccessPoliciesPages to read subsequent pages. */
export const makeListAssociatedAccessPolicies = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(eksService)(listAssociatedAccessPoliciesOperation()),
  );

/** Lists all managed capabilities in your Amazon EKS cluster. You can use this operation to get an overview of all capabilities and their current status. This call returns one page. Use listCapabilitiesPages to read subsequent pages. */
export const makeListCapabilities = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(eksService)(listCapabilitiesOperation()),
  );

/** Lists the certificate authorities (CAs) for your cluster. A cluster has at most two certificate authorities: the outgoing CA that's currently signing and, during a rotation, one successor CA. This call returns one page. Use listCertificateAuthoritiesPages to read subsequent pages. */
export const makeListCertificateAuthorities = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(eksService)(listCertificateAuthoritiesOperation()),
  );

/** Lists the Amazon EKS clusters in your Amazon Web Services account in the specified Amazon Web Services Region. This call returns one page. Use listClustersPages to read subsequent pages. */
export const makeListClusters = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(eksService)(listClustersOperation()),
  );

/** Displays the full description of the subscription. This call returns one page. Use listEksAnywhereSubscriptionsPages to read subsequent pages. */
export const makeListEksAnywhereSubscriptions = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(eksService)(listEksAnywhereSubscriptionsOperation()),
  );

/** Lists the Fargate profiles associated with the specified cluster in your Amazon Web Services account in the specified Amazon Web Services Region. This call returns one page. Use listFargateProfilesPages to read subsequent pages. */
export const makeListFargateProfiles = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(eksService)(listFargateProfilesOperation()),
  );

/** Lists the identity provider configurations for your cluster. This call returns one page. Use listIdentityProviderConfigsPages to read subsequent pages. */
export const makeListIdentityProviderConfigs = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(eksService)(listIdentityProviderConfigsOperation()),
  );

/** Returns a list of all insights checked for against the specified cluster. You can filter which insights are returned by category, associated Kubernetes version, and status. The default filter lists all categories and every status. This call returns one page. Use listInsightsPages to read subsequent pages. */
export const makeListInsights = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(eksService)(listInsightsOperation()),
  );

/** Lists the managed node groups associated with the specified cluster in your Amazon Web Services account in the specified Amazon Web Services Region. Self-managed node groups aren't listed. This call returns one page. Use listNodegroupsPages to read subsequent pages. */
export const makeListNodegroups = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(eksService)(listNodegroupsOperation()),
  );

/** List the EKS Pod Identity associations in a cluster. You can filter the list by the namespace that the association is in or the service account that the association uses. This call returns one page. Use listPodIdentityAssociationsPages to read subsequent pages. */
export const makeListPodIdentityAssociations = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(eksService)(listPodIdentityAssociationsOperation()),
  );

/** List the tags for an Amazon EKS resource. */
export const makeListTagsForResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(eksService)(listTagsForResourceOperation()),
  );

/** Lists the updates associated with an Amazon EKS resource in your Amazon Web Services account, in the specified Amazon Web Services Region. This call returns one page. Use listUpdatesPages to read subsequent pages. */
export const makeListUpdates = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(eksService)(listUpdatesOperation()),
  );

/** Connects a Kubernetes cluster to the Amazon EKS control plane. */
export const makeRegisterCluster = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(eksService)(registerClusterOperation()),
  );

/** Initiates an on-demand refresh operation for cluster insights, getting the latest analysis outside of the standard refresh schedule. */
export const makeStartInsightsRefresh = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(eksService)(startInsightsRefreshOperation()),
  );

/** Associates the specified tags to an Amazon EKS resource with the specified resourceArn. If existing tags on a resource are not specified in the request parameters, they aren't changed. When a resource is deleted, the tags associated with that resource are also deleted. Tags that you create for Amazon EKS resources don't propagate to any other resources associated with the cluster. For example, if you tag a cluster with this operation, that tag doesn't automatically propagate to the subnets and nodes associated with the cluster. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(eksService)(tagResourceOperation()),
  );

/** Deletes specified tags from an Amazon EKS resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(eksService)(untagResourceOperation()),
  );

/** Updates an access entry. */
export const makeUpdateAccessEntry = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(eksService)(updateAccessEntryOperation()),
  );

/** Updates an Amazon EKS add-on. */
export const makeUpdateAddon = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(eksService)(updateAddonOperation()),
  );

/** Updates the configuration of a managed capability in your Amazon EKS cluster. You can update the IAM role, configuration settings, and delete propagation policy for a capability. */
export const makeUpdateCapability = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(eksService)(updateCapabilityOperation()),
  );

/** Updates an Amazon EKS cluster configuration. Your cluster continues to function during the update. The response output includes an update ID that you can use to track the status of your cluster update with DescribeUpdate. */
export const makeUpdateClusterConfig = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(eksService)(updateClusterConfigOperation()),
  );

/** Updates an Amazon EKS cluster to the specified Kubernetes version. Your cluster continues to function during the update. The response output includes an update ID that you can use to track the status of your cluster update with the DescribeUpdate API operation. */
export const makeUpdateClusterVersion = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(eksService)(updateClusterVersionOperation()),
  );

/** Update an EKS Anywhere Subscription. Only auto renewal and tags can be updated after subscription creation. */
export const makeUpdateEksAnywhereSubscription = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(eksService)(updateEksAnywhereSubscriptionOperation()),
  );

/** Updates an Amazon EKS managed node group configuration. Your node group continues to function during the update. The response output includes an update ID that you can use to track the status of your node group update with the DescribeUpdate API operation. You can update the Kubernetes labels and taints for a node group and the scaling and version update configuration. */
export const makeUpdateNodegroupConfig = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(eksService)(updateNodegroupConfigOperation()),
  );

/** Updates the Kubernetes version or AMI version of an Amazon EKS managed node group. */
export const makeUpdateNodegroupVersion = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(eksService)(updateNodegroupVersionOperation()),
  );

/** Updates a EKS Pod Identity association. In an update, you can change the IAM role, the target IAM role, or disableSessionTags. You must change at least one of these in an update. An association can't be moved between clusters, namespaces, or service accounts. If you need to edit the namespace or service account, you need to delete the association and then create a new association with your desired settings. */
export const makeUpdatePodIdentityAssociation = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(eksService)(updatePodIdentityAssociationOperation()),
  );

/** The makeEKSClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeEKSClient = /* @__PURE__ */ FxEffect.map(AwsClient, (aws) => {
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
    /** Updates a EKS Pod Identity association. In an update, you can change the IAM role, the target IAM role, or disableSessionTags. You must change at least one of these in an update. An association can't be moved between clusters, namespaces, or service accounts. If you need to edit the namespace or service account, you need to delete the association and then create a new association with your desired settings. */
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
