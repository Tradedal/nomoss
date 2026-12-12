import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsHttpBlobRequest } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { flow as FxFunction_flow } from "effect/Function";
import {
  Empty as HttpApiSchema_Empty,
  StreamUint8Array as HttpApiSchema_StreamUint8Array,
  WithHeaders as HttpApiSchema_WithHeaders,
} from "effect/http-api/HttpApiSchema";
import {
  encodeKeys as FxSchema_encodeKeys,
  toCodecStringTree as FxSchema_toCodecStringTree,
  Uint8Array as FxSchema_Uint8Array,
} from "effect/Schema";
import {
  assign as FxStruct_assign,
  pick as FxStruct_pick,
} from "effect/Struct";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  AssociateExternalConnectionRequest as Schemas_AssociateExternalConnectionRequest,
  AssociateExternalConnectionResponseContent as Schemas_AssociateExternalConnectionResponseContent,
  ConflictException as Schemas_ConflictException,
  CopyPackageVersionsRequest as Schemas_CopyPackageVersionsRequest,
  CopyPackageVersionsResponseContent as Schemas_CopyPackageVersionsResponseContent,
  CreateDomainRequest as Schemas_CreateDomainRequest,
  CreateDomainResponseContent as Schemas_CreateDomainResponseContent,
  CreatePackageGroupRequest as Schemas_CreatePackageGroupRequest,
  CreatePackageGroupResponseContent as Schemas_CreatePackageGroupResponseContent,
  CreateRepositoryRequest as Schemas_CreateRepositoryRequest,
  CreateRepositoryResponseContent as Schemas_CreateRepositoryResponseContent,
  DeleteDomainPermissionsPolicyRequest as Schemas_DeleteDomainPermissionsPolicyRequest,
  DeleteDomainPermissionsPolicyResponseContent as Schemas_DeleteDomainPermissionsPolicyResponseContent,
  DeleteDomainRequest as Schemas_DeleteDomainRequest,
  DeleteDomainResponseContent as Schemas_DeleteDomainResponseContent,
  DeletePackageGroupRequest as Schemas_DeletePackageGroupRequest,
  DeletePackageGroupResponseContent as Schemas_DeletePackageGroupResponseContent,
  DeletePackageRequest as Schemas_DeletePackageRequest,
  DeletePackageResponseContent as Schemas_DeletePackageResponseContent,
  DeletePackageVersionsRequest as Schemas_DeletePackageVersionsRequest,
  DeletePackageVersionsResponseContent as Schemas_DeletePackageVersionsResponseContent,
  DeleteRepositoryPermissionsPolicyRequest as Schemas_DeleteRepositoryPermissionsPolicyRequest,
  DeleteRepositoryPermissionsPolicyResponseContent as Schemas_DeleteRepositoryPermissionsPolicyResponseContent,
  DeleteRepositoryRequest as Schemas_DeleteRepositoryRequest,
  DeleteRepositoryResponseContent as Schemas_DeleteRepositoryResponseContent,
  DescribeDomainRequest as Schemas_DescribeDomainRequest,
  DescribeDomainResponseContent as Schemas_DescribeDomainResponseContent,
  DescribePackageGroupRequest as Schemas_DescribePackageGroupRequest,
  DescribePackageGroupResponseContent as Schemas_DescribePackageGroupResponseContent,
  DescribePackageRequest as Schemas_DescribePackageRequest,
  DescribePackageResponseContent as Schemas_DescribePackageResponseContent,
  DescribePackageVersionRequest as Schemas_DescribePackageVersionRequest,
  DescribePackageVersionResponseContent as Schemas_DescribePackageVersionResponseContent,
  DescribeRepositoryRequest as Schemas_DescribeRepositoryRequest,
  DescribeRepositoryResponseContent as Schemas_DescribeRepositoryResponseContent,
  DisassociateExternalConnectionRequest as Schemas_DisassociateExternalConnectionRequest,
  DisassociateExternalConnectionResponseContent as Schemas_DisassociateExternalConnectionResponseContent,
  DisposePackageVersionsRequest as Schemas_DisposePackageVersionsRequest,
  DisposePackageVersionsResponseContent as Schemas_DisposePackageVersionsResponseContent,
  GetAssociatedPackageGroupRequest as Schemas_GetAssociatedPackageGroupRequest,
  GetAssociatedPackageGroupResponseContent as Schemas_GetAssociatedPackageGroupResponseContent,
  GetAuthorizationTokenRequest as Schemas_GetAuthorizationTokenRequest,
  GetAuthorizationTokenResponseContent as Schemas_GetAuthorizationTokenResponseContent,
  GetDomainPermissionsPolicyRequest as Schemas_GetDomainPermissionsPolicyRequest,
  GetDomainPermissionsPolicyResponseContent as Schemas_GetDomainPermissionsPolicyResponseContent,
  GetPackageVersionAssetRequest as Schemas_GetPackageVersionAssetRequest,
  GetPackageVersionAssetResult as Schemas_GetPackageVersionAssetResult,
  GetPackageVersionReadmeRequest as Schemas_GetPackageVersionReadmeRequest,
  GetPackageVersionReadmeResponseContent as Schemas_GetPackageVersionReadmeResponseContent,
  GetRepositoryEndpointRequest as Schemas_GetRepositoryEndpointRequest,
  GetRepositoryEndpointResponseContent as Schemas_GetRepositoryEndpointResponseContent,
  GetRepositoryPermissionsPolicyRequest as Schemas_GetRepositoryPermissionsPolicyRequest,
  GetRepositoryPermissionsPolicyResponseContent as Schemas_GetRepositoryPermissionsPolicyResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListAllowedRepositoriesForGroupRequest as Schemas_ListAllowedRepositoriesForGroupRequest,
  ListAllowedRepositoriesForGroupResponseContent as Schemas_ListAllowedRepositoriesForGroupResponseContent,
  ListAssociatedPackagesRequest as Schemas_ListAssociatedPackagesRequest,
  ListAssociatedPackagesResponseContent as Schemas_ListAssociatedPackagesResponseContent,
  ListDomainsRequest as Schemas_ListDomainsRequest,
  ListDomainsResponseContent as Schemas_ListDomainsResponseContent,
  ListPackageGroupsRequest as Schemas_ListPackageGroupsRequest,
  ListPackageGroupsResponseContent as Schemas_ListPackageGroupsResponseContent,
  ListPackagesRequest as Schemas_ListPackagesRequest,
  ListPackagesResponseContent as Schemas_ListPackagesResponseContent,
  ListPackageVersionAssetsRequest as Schemas_ListPackageVersionAssetsRequest,
  ListPackageVersionAssetsResponseContent as Schemas_ListPackageVersionAssetsResponseContent,
  ListPackageVersionDependenciesRequest as Schemas_ListPackageVersionDependenciesRequest,
  ListPackageVersionDependenciesResponseContent as Schemas_ListPackageVersionDependenciesResponseContent,
  ListPackageVersionsRequest as Schemas_ListPackageVersionsRequest,
  ListPackageVersionsResponseContent as Schemas_ListPackageVersionsResponseContent,
  ListRepositoriesInDomainRequest as Schemas_ListRepositoriesInDomainRequest,
  ListRepositoriesInDomainResponseContent as Schemas_ListRepositoriesInDomainResponseContent,
  ListRepositoriesRequest as Schemas_ListRepositoriesRequest,
  ListRepositoriesResponseContent as Schemas_ListRepositoriesResponseContent,
  ListSubPackageGroupsRequest as Schemas_ListSubPackageGroupsRequest,
  ListSubPackageGroupsResponseContent as Schemas_ListSubPackageGroupsResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  PublishPackageVersionRequest as Schemas_PublishPackageVersionRequest,
  PublishPackageVersionResponseContent as Schemas_PublishPackageVersionResponseContent,
  PutDomainPermissionsPolicyRequest as Schemas_PutDomainPermissionsPolicyRequest,
  PutDomainPermissionsPolicyResponseContent as Schemas_PutDomainPermissionsPolicyResponseContent,
  PutPackageOriginConfigurationRequest as Schemas_PutPackageOriginConfigurationRequest,
  PutPackageOriginConfigurationResponseContent as Schemas_PutPackageOriginConfigurationResponseContent,
  PutRepositoryPermissionsPolicyRequest as Schemas_PutRepositoryPermissionsPolicyRequest,
  PutRepositoryPermissionsPolicyResponseContent as Schemas_PutRepositoryPermissionsPolicyResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdatePackageGroupOriginConfigurationRequest as Schemas_UpdatePackageGroupOriginConfigurationRequest,
  UpdatePackageGroupOriginConfigurationResponseContent as Schemas_UpdatePackageGroupOriginConfigurationResponseContent,
  UpdatePackageGroupRequest as Schemas_UpdatePackageGroupRequest,
  UpdatePackageGroupResponseContent as Schemas_UpdatePackageGroupResponseContent,
  UpdatePackageVersionsStatusRequest as Schemas_UpdatePackageVersionsStatusRequest,
  UpdatePackageVersionsStatusResponseContent as Schemas_UpdatePackageVersionsStatusResponseContent,
  UpdateRepositoryRequest as Schemas_UpdateRepositoryRequest,
  UpdateRepositoryResponseContent as Schemas_UpdateRepositoryResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const codeArtifactService: AwsServiceDefinition = {
  service: "com.amazonaws.codeartifact#CodeArtifactControlPlaneService",
  version: "2018-09-22",
  protocol: "restJson1",
  signingName: "codeartifact",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://codeartifact.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://codeartifact.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://codeartifact.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://codeartifact.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://codeartifact.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://codeartifact.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://codeartifact-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://codeartifact-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://codeartifact-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://codeartifact-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://codeartifact-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://codeartifact-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://codeartifact.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://codeartifact.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://codeartifact.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://codeartifact.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://codeartifact.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://codeartifact.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://codeartifact-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://codeartifact-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://codeartifact-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://codeartifact-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://codeartifact-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://codeartifact-fips.{region}.api.amazonwebservices.eu",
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

const codeArtifactErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const codeArtifactErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const codeArtifactErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const codeArtifactErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const codeArtifactErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const codeArtifactErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const codeArtifactErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const associateExternalConnectionOperation = () =>
  ({
    name: "AssociateExternalConnection",
    method: "POST",
    path: "/v1/repository/external-connection",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_AssociateExternalConnectionRequest.mapFields(
        FxStruct_pick([
          "externalConnection",
          "domain",
          "domainOwner",
          "repository",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          externalConnection: "external-connection",
          domainOwner: "domain-owner",
        }),
      ),
    },
    input: Schemas_AssociateExternalConnectionRequest,
    output: Schemas_AssociateExternalConnectionResponseContent,
    errors: [
      codeArtifactErrorAccessDeniedException,
      codeArtifactErrorConflictException,
      codeArtifactErrorInternalServerException,
      codeArtifactErrorResourceNotFoundException,
      codeArtifactErrorServiceQuotaExceededException,
      codeArtifactErrorThrottlingException,
      codeArtifactErrorValidationException,
    ],
  }) as const;

const copyPackageVersionsOperation = () =>
  ({
    name: "CopyPackageVersions",
    method: "POST",
    path: "/v1/package/versions/copy",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_CopyPackageVersionsRequest.mapFields(
        FxStruct_pick([
          "sourceRepository",
          "destinationRepository",
          "package",
          "domain",
          "domainOwner",
          "format",
          "namespace",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          sourceRepository: "source-repository",
          destinationRepository: "destination-repository",
          domainOwner: "domain-owner",
        }),
      ),
      payload: Schemas_CopyPackageVersionsRequest.mapFields(
        FxStruct_pick([
          "versions",
          "versionRevisions",
          "allowOverwrite",
          "includeFromUpstream",
        ]),
      ),
    },
    input: Schemas_CopyPackageVersionsRequest,
    output: Schemas_CopyPackageVersionsResponseContent,
    errors: [
      codeArtifactErrorAccessDeniedException,
      codeArtifactErrorConflictException,
      codeArtifactErrorInternalServerException,
      codeArtifactErrorResourceNotFoundException,
      codeArtifactErrorServiceQuotaExceededException,
      codeArtifactErrorThrottlingException,
      codeArtifactErrorValidationException,
    ],
  }) as const;

const createDomainOperation = () =>
  ({
    name: "CreateDomain",
    method: "POST",
    path: "/v1/domain",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_CreateDomainRequest.mapFields(FxStruct_pick(["domain"])),
      payload: Schemas_CreateDomainRequest.mapFields(
        FxStruct_pick(["encryptionKey", "tags"]),
      ),
    },
    input: Schemas_CreateDomainRequest,
    output: Schemas_CreateDomainResponseContent,
    errors: [
      codeArtifactErrorAccessDeniedException,
      codeArtifactErrorConflictException,
      codeArtifactErrorInternalServerException,
      codeArtifactErrorResourceNotFoundException,
      codeArtifactErrorServiceQuotaExceededException,
      codeArtifactErrorThrottlingException,
      codeArtifactErrorValidationException,
    ],
  }) as const;

const createPackageGroupOperation = () =>
  ({
    name: "CreatePackageGroup",
    method: "POST",
    path: "/v1/package-group",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_CreatePackageGroupRequest.mapFields(
        FxStruct_pick(["domain", "domainOwner"]),
      ).pipe(
        FxSchema_encodeKeys({
          domainOwner: "domain-owner",
        }),
      ),
      payload: Schemas_CreatePackageGroupRequest.mapFields(
        FxStruct_pick(["contactInfo", "packageGroup", "description", "tags"]),
      ),
    },
    input: Schemas_CreatePackageGroupRequest,
    output: Schemas_CreatePackageGroupResponseContent,
    errors: [
      codeArtifactErrorAccessDeniedException,
      codeArtifactErrorConflictException,
      codeArtifactErrorInternalServerException,
      codeArtifactErrorResourceNotFoundException,
      codeArtifactErrorServiceQuotaExceededException,
      codeArtifactErrorThrottlingException,
      codeArtifactErrorValidationException,
    ],
  }) as const;

const createRepositoryOperation = () =>
  ({
    name: "CreateRepository",
    method: "POST",
    path: "/v1/repository",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_CreateRepositoryRequest.mapFields(
        FxStruct_pick(["domain", "domainOwner", "repository"]),
      ).pipe(
        FxSchema_encodeKeys({
          domainOwner: "domain-owner",
        }),
      ),
      payload: Schemas_CreateRepositoryRequest.mapFields(
        FxStruct_pick(["upstreams", "description", "tags"]),
      ),
    },
    input: Schemas_CreateRepositoryRequest,
    output: Schemas_CreateRepositoryResponseContent,
    errors: [
      codeArtifactErrorAccessDeniedException,
      codeArtifactErrorConflictException,
      codeArtifactErrorInternalServerException,
      codeArtifactErrorResourceNotFoundException,
      codeArtifactErrorServiceQuotaExceededException,
      codeArtifactErrorThrottlingException,
      codeArtifactErrorValidationException,
    ],
  }) as const;

const deleteDomainOperation = () =>
  ({
    name: "DeleteDomain",
    method: "DELETE",
    path: "/v1/domain",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_DeleteDomainRequest.mapFields(
        FxStruct_pick(["domain", "domainOwner"]),
      ).pipe(
        FxSchema_encodeKeys({
          domainOwner: "domain-owner",
        }),
      ),
    },
    input: Schemas_DeleteDomainRequest,
    output: Schemas_DeleteDomainResponseContent,
    errors: [
      codeArtifactErrorAccessDeniedException,
      codeArtifactErrorConflictException,
      codeArtifactErrorInternalServerException,
      codeArtifactErrorThrottlingException,
      codeArtifactErrorValidationException,
    ],
  }) as const;

const deleteDomainPermissionsPolicyOperation = () =>
  ({
    name: "DeleteDomainPermissionsPolicy",
    method: "DELETE",
    path: "/v1/domain/permissions/policy",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_DeleteDomainPermissionsPolicyRequest.mapFields(
        FxStruct_pick(["domain", "domainOwner", "policyRevision"]),
      ).pipe(
        FxSchema_encodeKeys({
          domainOwner: "domain-owner",
          policyRevision: "policy-revision",
        }),
      ),
    },
    input: Schemas_DeleteDomainPermissionsPolicyRequest,
    output: Schemas_DeleteDomainPermissionsPolicyResponseContent,
    errors: [
      codeArtifactErrorAccessDeniedException,
      codeArtifactErrorConflictException,
      codeArtifactErrorInternalServerException,
      codeArtifactErrorResourceNotFoundException,
      codeArtifactErrorThrottlingException,
      codeArtifactErrorValidationException,
    ],
  }) as const;

const deletePackageOperation = () =>
  ({
    name: "DeletePackage",
    method: "DELETE",
    path: "/v1/package",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_DeletePackageRequest.mapFields(
        FxStruct_pick([
          "package",
          "domain",
          "domainOwner",
          "format",
          "namespace",
          "repository",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          domainOwner: "domain-owner",
        }),
      ),
    },
    input: Schemas_DeletePackageRequest,
    output: Schemas_DeletePackageResponseContent,
    errors: [
      codeArtifactErrorAccessDeniedException,
      codeArtifactErrorConflictException,
      codeArtifactErrorInternalServerException,
      codeArtifactErrorResourceNotFoundException,
      codeArtifactErrorThrottlingException,
      codeArtifactErrorValidationException,
    ],
  }) as const;

const deletePackageGroupOperation = () =>
  ({
    name: "DeletePackageGroup",
    method: "DELETE",
    path: "/v1/package-group",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_DeletePackageGroupRequest.mapFields(
        FxStruct_pick(["packageGroup", "domain", "domainOwner"]),
      ).pipe(
        FxSchema_encodeKeys({
          packageGroup: "package-group",
          domainOwner: "domain-owner",
        }),
      ),
    },
    input: Schemas_DeletePackageGroupRequest,
    output: Schemas_DeletePackageGroupResponseContent,
    errors: [
      codeArtifactErrorAccessDeniedException,
      codeArtifactErrorConflictException,
      codeArtifactErrorInternalServerException,
      codeArtifactErrorResourceNotFoundException,
      codeArtifactErrorServiceQuotaExceededException,
      codeArtifactErrorThrottlingException,
      codeArtifactErrorValidationException,
    ],
  }) as const;

const deletePackageVersionsOperation = () =>
  ({
    name: "DeletePackageVersions",
    method: "POST",
    path: "/v1/package/versions/delete",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_DeletePackageVersionsRequest.mapFields(
        FxStruct_pick([
          "package",
          "domain",
          "domainOwner",
          "format",
          "namespace",
          "repository",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          domainOwner: "domain-owner",
        }),
      ),
      payload: Schemas_DeletePackageVersionsRequest.mapFields(
        FxStruct_pick(["versions", "expectedStatus"]),
      ),
    },
    input: Schemas_DeletePackageVersionsRequest,
    output: Schemas_DeletePackageVersionsResponseContent,
    errors: [
      codeArtifactErrorAccessDeniedException,
      codeArtifactErrorConflictException,
      codeArtifactErrorInternalServerException,
      codeArtifactErrorResourceNotFoundException,
      codeArtifactErrorThrottlingException,
      codeArtifactErrorValidationException,
    ],
  }) as const;

const deleteRepositoryOperation = () =>
  ({
    name: "DeleteRepository",
    method: "DELETE",
    path: "/v1/repository",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_DeleteRepositoryRequest.mapFields(
        FxStruct_pick(["domain", "domainOwner", "repository"]),
      ).pipe(
        FxSchema_encodeKeys({
          domainOwner: "domain-owner",
        }),
      ),
    },
    input: Schemas_DeleteRepositoryRequest,
    output: Schemas_DeleteRepositoryResponseContent,
    errors: [
      codeArtifactErrorAccessDeniedException,
      codeArtifactErrorConflictException,
      codeArtifactErrorInternalServerException,
      codeArtifactErrorResourceNotFoundException,
      codeArtifactErrorThrottlingException,
      codeArtifactErrorValidationException,
    ],
  }) as const;

const deleteRepositoryPermissionsPolicyOperation = () =>
  ({
    name: "DeleteRepositoryPermissionsPolicy",
    method: "DELETE",
    path: "/v1/repository/permissions/policies",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_DeleteRepositoryPermissionsPolicyRequest.mapFields(
        FxStruct_pick([
          "domain",
          "domainOwner",
          "policyRevision",
          "repository",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          domainOwner: "domain-owner",
          policyRevision: "policy-revision",
        }),
      ),
    },
    input: Schemas_DeleteRepositoryPermissionsPolicyRequest,
    output: Schemas_DeleteRepositoryPermissionsPolicyResponseContent,
    errors: [
      codeArtifactErrorAccessDeniedException,
      codeArtifactErrorConflictException,
      codeArtifactErrorInternalServerException,
      codeArtifactErrorResourceNotFoundException,
      codeArtifactErrorThrottlingException,
      codeArtifactErrorValidationException,
    ],
  }) as const;

const describeDomainOperation = () =>
  ({
    name: "DescribeDomain",
    method: "GET",
    path: "/v1/domain",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_DescribeDomainRequest.mapFields(
        FxStruct_pick(["domain", "domainOwner"]),
      ).pipe(
        FxSchema_encodeKeys({
          domainOwner: "domain-owner",
        }),
      ),
    },
    input: Schemas_DescribeDomainRequest,
    output: Schemas_DescribeDomainResponseContent,
    errors: [
      codeArtifactErrorAccessDeniedException,
      codeArtifactErrorInternalServerException,
      codeArtifactErrorResourceNotFoundException,
      codeArtifactErrorThrottlingException,
      codeArtifactErrorValidationException,
    ],
  }) as const;

const describePackageOperation = () =>
  ({
    name: "DescribePackage",
    method: "GET",
    path: "/v1/package",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_DescribePackageRequest.mapFields(
        FxStruct_pick([
          "package",
          "domain",
          "domainOwner",
          "format",
          "namespace",
          "repository",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          domainOwner: "domain-owner",
        }),
      ),
    },
    input: Schemas_DescribePackageRequest,
    output: Schemas_DescribePackageResponseContent,
    errors: [
      codeArtifactErrorAccessDeniedException,
      codeArtifactErrorInternalServerException,
      codeArtifactErrorResourceNotFoundException,
      codeArtifactErrorThrottlingException,
      codeArtifactErrorValidationException,
    ],
  }) as const;

const describePackageGroupOperation = () =>
  ({
    name: "DescribePackageGroup",
    method: "GET",
    path: "/v1/package-group",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_DescribePackageGroupRequest.mapFields(
        FxStruct_pick(["packageGroup", "domain", "domainOwner"]),
      ).pipe(
        FxSchema_encodeKeys({
          packageGroup: "package-group",
          domainOwner: "domain-owner",
        }),
      ),
    },
    input: Schemas_DescribePackageGroupRequest,
    output: Schemas_DescribePackageGroupResponseContent,
    errors: [
      codeArtifactErrorAccessDeniedException,
      codeArtifactErrorInternalServerException,
      codeArtifactErrorResourceNotFoundException,
      codeArtifactErrorThrottlingException,
      codeArtifactErrorValidationException,
    ],
  }) as const;

const describePackageVersionOperation = () =>
  ({
    name: "DescribePackageVersion",
    method: "GET",
    path: "/v1/package/version",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_DescribePackageVersionRequest.mapFields(
        FxStruct_pick([
          "package",
          "domain",
          "domainOwner",
          "format",
          "namespace",
          "packageVersion",
          "repository",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          domainOwner: "domain-owner",
          packageVersion: "version",
        }),
      ),
    },
    input: Schemas_DescribePackageVersionRequest,
    output: Schemas_DescribePackageVersionResponseContent,
    errors: [
      codeArtifactErrorAccessDeniedException,
      codeArtifactErrorConflictException,
      codeArtifactErrorInternalServerException,
      codeArtifactErrorResourceNotFoundException,
      codeArtifactErrorThrottlingException,
      codeArtifactErrorValidationException,
    ],
  }) as const;

const describeRepositoryOperation = () =>
  ({
    name: "DescribeRepository",
    method: "GET",
    path: "/v1/repository",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_DescribeRepositoryRequest.mapFields(
        FxStruct_pick(["domain", "domainOwner", "repository"]),
      ).pipe(
        FxSchema_encodeKeys({
          domainOwner: "domain-owner",
        }),
      ),
    },
    input: Schemas_DescribeRepositoryRequest,
    output: Schemas_DescribeRepositoryResponseContent,
    errors: [
      codeArtifactErrorAccessDeniedException,
      codeArtifactErrorInternalServerException,
      codeArtifactErrorResourceNotFoundException,
      codeArtifactErrorThrottlingException,
      codeArtifactErrorValidationException,
    ],
  }) as const;

const disassociateExternalConnectionOperation = () =>
  ({
    name: "DisassociateExternalConnection",
    method: "DELETE",
    path: "/v1/repository/external-connection",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_DisassociateExternalConnectionRequest.mapFields(
        FxStruct_pick([
          "externalConnection",
          "domain",
          "domainOwner",
          "repository",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          externalConnection: "external-connection",
          domainOwner: "domain-owner",
        }),
      ),
    },
    input: Schemas_DisassociateExternalConnectionRequest,
    output: Schemas_DisassociateExternalConnectionResponseContent,
    errors: [
      codeArtifactErrorAccessDeniedException,
      codeArtifactErrorConflictException,
      codeArtifactErrorInternalServerException,
      codeArtifactErrorResourceNotFoundException,
      codeArtifactErrorServiceQuotaExceededException,
      codeArtifactErrorThrottlingException,
      codeArtifactErrorValidationException,
    ],
  }) as const;

const disposePackageVersionsOperation = () =>
  ({
    name: "DisposePackageVersions",
    method: "POST",
    path: "/v1/package/versions/dispose",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_DisposePackageVersionsRequest.mapFields(
        FxStruct_pick([
          "package",
          "domain",
          "domainOwner",
          "format",
          "namespace",
          "repository",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          domainOwner: "domain-owner",
        }),
      ),
      payload: Schemas_DisposePackageVersionsRequest.mapFields(
        FxStruct_pick(["versions", "versionRevisions", "expectedStatus"]),
      ),
    },
    input: Schemas_DisposePackageVersionsRequest,
    output: Schemas_DisposePackageVersionsResponseContent,
    errors: [
      codeArtifactErrorAccessDeniedException,
      codeArtifactErrorConflictException,
      codeArtifactErrorInternalServerException,
      codeArtifactErrorResourceNotFoundException,
      codeArtifactErrorThrottlingException,
      codeArtifactErrorValidationException,
    ],
  }) as const;

const getAssociatedPackageGroupOperation = () =>
  ({
    name: "GetAssociatedPackageGroup",
    method: "GET",
    path: "/v1/get-associated-package-group",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_GetAssociatedPackageGroupRequest.mapFields(
        FxStruct_pick([
          "package",
          "domain",
          "domainOwner",
          "format",
          "namespace",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          domainOwner: "domain-owner",
        }),
      ),
    },
    input: Schemas_GetAssociatedPackageGroupRequest,
    output: Schemas_GetAssociatedPackageGroupResponseContent,
    errors: [
      codeArtifactErrorAccessDeniedException,
      codeArtifactErrorInternalServerException,
      codeArtifactErrorResourceNotFoundException,
      codeArtifactErrorValidationException,
    ],
  }) as const;

const getAuthorizationTokenOperation = () =>
  ({
    name: "GetAuthorizationToken",
    method: "POST",
    path: "/v1/authorization-token",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_GetAuthorizationTokenRequest.mapFields(
        FxStruct_pick(["durationSeconds", "domain", "domainOwner"]),
      ).pipe(
        FxSchema_encodeKeys({
          durationSeconds: "duration",
          domainOwner: "domain-owner",
        }),
      ),
    },
    input: Schemas_GetAuthorizationTokenRequest,
    output: Schemas_GetAuthorizationTokenResponseContent,
    errors: [
      codeArtifactErrorAccessDeniedException,
      codeArtifactErrorInternalServerException,
      codeArtifactErrorResourceNotFoundException,
      codeArtifactErrorThrottlingException,
      codeArtifactErrorValidationException,
    ],
  }) as const;

const getDomainPermissionsPolicyOperation = () =>
  ({
    name: "GetDomainPermissionsPolicy",
    method: "GET",
    path: "/v1/domain/permissions/policy",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_GetDomainPermissionsPolicyRequest.mapFields(
        FxStruct_pick(["domain", "domainOwner"]),
      ).pipe(
        FxSchema_encodeKeys({
          domainOwner: "domain-owner",
        }),
      ),
    },
    input: Schemas_GetDomainPermissionsPolicyRequest,
    output: Schemas_GetDomainPermissionsPolicyResponseContent,
    errors: [
      codeArtifactErrorAccessDeniedException,
      codeArtifactErrorInternalServerException,
      codeArtifactErrorResourceNotFoundException,
      codeArtifactErrorThrottlingException,
      codeArtifactErrorValidationException,
    ],
  }) as const;

const getPackageVersionAssetOperation = () =>
  ({
    name: "GetPackageVersionAsset",
    method: "GET",
    path: "/v1/package/version/asset",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_GetPackageVersionAssetRequest.mapFields(
        FxStruct_pick([
          "package",
          "domain",
          "domainOwner",
          "format",
          "namespace",
          "packageVersion",
          "packageVersionRevision",
          "repository",
          "asset",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          domainOwner: "domain-owner",
          packageVersion: "version",
          packageVersionRevision: "revision",
        }),
      ),
    },
    input: Schemas_GetPackageVersionAssetRequest,
    output: HttpApiSchema_WithHeaders(
      HttpApiSchema_StreamUint8Array({
        contentType: "application/octet-stream",
      }),
      FxSchema_toCodecStringTree(
        Schemas_GetPackageVersionAssetResult.mapFields(
          FxStruct_pick([
            "assetName",
            "packageVersion",
            "packageVersionRevision",
          ]),
        ).pipe(
          FxSchema_encodeKeys({
            assetName: "x-assetname",
            packageVersion: "x-packageversion",
            packageVersionRevision: "x-packageversionrevision",
          }),
        ),
      ),
    ),
    errors: [
      codeArtifactErrorAccessDeniedException,
      codeArtifactErrorConflictException,
      codeArtifactErrorInternalServerException,
      codeArtifactErrorResourceNotFoundException,
      codeArtifactErrorThrottlingException,
      codeArtifactErrorValidationException,
    ],
  }) as const;

const getPackageVersionReadmeOperation = () =>
  ({
    name: "GetPackageVersionReadme",
    method: "GET",
    path: "/v1/package/version/readme",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_GetPackageVersionReadmeRequest.mapFields(
        FxStruct_pick([
          "package",
          "domain",
          "domainOwner",
          "format",
          "namespace",
          "packageVersion",
          "repository",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          domainOwner: "domain-owner",
          packageVersion: "version",
        }),
      ),
    },
    input: Schemas_GetPackageVersionReadmeRequest,
    output: Schemas_GetPackageVersionReadmeResponseContent,
    errors: [
      codeArtifactErrorAccessDeniedException,
      codeArtifactErrorInternalServerException,
      codeArtifactErrorResourceNotFoundException,
      codeArtifactErrorThrottlingException,
      codeArtifactErrorValidationException,
    ],
  }) as const;

const getRepositoryEndpointOperation = () =>
  ({
    name: "GetRepositoryEndpoint",
    method: "GET",
    path: "/v1/repository/endpoint",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_GetRepositoryEndpointRequest.mapFields(
        FxStruct_pick([
          "endpointType",
          "domain",
          "domainOwner",
          "format",
          "repository",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          domainOwner: "domain-owner",
        }),
      ),
    },
    input: Schemas_GetRepositoryEndpointRequest,
    output: Schemas_GetRepositoryEndpointResponseContent,
    errors: [
      codeArtifactErrorAccessDeniedException,
      codeArtifactErrorInternalServerException,
      codeArtifactErrorResourceNotFoundException,
      codeArtifactErrorThrottlingException,
      codeArtifactErrorValidationException,
    ],
  }) as const;

const getRepositoryPermissionsPolicyOperation = () =>
  ({
    name: "GetRepositoryPermissionsPolicy",
    method: "GET",
    path: "/v1/repository/permissions/policy",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_GetRepositoryPermissionsPolicyRequest.mapFields(
        FxStruct_pick(["domain", "domainOwner", "repository"]),
      ).pipe(
        FxSchema_encodeKeys({
          domainOwner: "domain-owner",
        }),
      ),
    },
    input: Schemas_GetRepositoryPermissionsPolicyRequest,
    output: Schemas_GetRepositoryPermissionsPolicyResponseContent,
    errors: [
      codeArtifactErrorAccessDeniedException,
      codeArtifactErrorInternalServerException,
      codeArtifactErrorResourceNotFoundException,
      codeArtifactErrorThrottlingException,
      codeArtifactErrorValidationException,
    ],
  }) as const;

const listAllowedRepositoriesForGroupOperation = () =>
  ({
    name: "ListAllowedRepositoriesForGroup",
    method: "GET",
    path: "/v1/package-group-allowed-repositories",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListAllowedRepositoriesForGroupRequest.mapFields(
        FxStruct_pick([
          "packageGroup",
          "maxResults",
          "nextToken",
          "domain",
          "domainOwner",
          "originRestrictionType",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          packageGroup: "package-group",
          maxResults: "max-results",
          nextToken: "next-token",
          domainOwner: "domain-owner",
        }),
      ),
    },
    input: Schemas_ListAllowedRepositoriesForGroupRequest,
    output: Schemas_ListAllowedRepositoriesForGroupResponseContent,
    errors: [
      codeArtifactErrorAccessDeniedException,
      codeArtifactErrorInternalServerException,
      codeArtifactErrorResourceNotFoundException,
      codeArtifactErrorServiceQuotaExceededException,
      codeArtifactErrorThrottlingException,
      codeArtifactErrorValidationException,
    ],
  }) as const;

const listAssociatedPackagesOperation = () =>
  ({
    name: "ListAssociatedPackages",
    method: "GET",
    path: "/v1/list-associated-packages",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListAssociatedPackagesRequest.mapFields(
        FxStruct_pick([
          "preview",
          "packageGroup",
          "maxResults",
          "nextToken",
          "domain",
          "domainOwner",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          packageGroup: "package-group",
          maxResults: "max-results",
          nextToken: "next-token",
          domainOwner: "domain-owner",
        }),
      ),
    },
    input: Schemas_ListAssociatedPackagesRequest,
    output: Schemas_ListAssociatedPackagesResponseContent,
    errors: [
      codeArtifactErrorAccessDeniedException,
      codeArtifactErrorInternalServerException,
      codeArtifactErrorResourceNotFoundException,
      codeArtifactErrorValidationException,
    ],
  }) as const;

const listDomainsOperation = () =>
  ({
    name: "ListDomains",
    method: "POST",
    path: "/v1/domains",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListDomainsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListDomainsRequest,
    output: Schemas_ListDomainsResponseContent,
    errors: [
      codeArtifactErrorAccessDeniedException,
      codeArtifactErrorInternalServerException,
      codeArtifactErrorThrottlingException,
      codeArtifactErrorValidationException,
    ],
  }) as const;

const listPackageGroupsOperation = () =>
  ({
    name: "ListPackageGroups",
    method: "POST",
    path: "/v1/package-groups",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListPackageGroupsRequest.mapFields(
        FxStruct_pick([
          "maxResults",
          "nextToken",
          "prefix",
          "domain",
          "domainOwner",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          maxResults: "max-results",
          nextToken: "next-token",
          domainOwner: "domain-owner",
        }),
      ),
    },
    input: Schemas_ListPackageGroupsRequest,
    output: Schemas_ListPackageGroupsResponseContent,
    errors: [
      codeArtifactErrorAccessDeniedException,
      codeArtifactErrorInternalServerException,
      codeArtifactErrorResourceNotFoundException,
      codeArtifactErrorThrottlingException,
      codeArtifactErrorValidationException,
    ],
  }) as const;

const listPackageVersionAssetsOperation = () =>
  ({
    name: "ListPackageVersionAssets",
    method: "POST",
    path: "/v1/package/version/assets",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListPackageVersionAssetsRequest.mapFields(
        FxStruct_pick([
          "package",
          "maxResults",
          "nextToken",
          "domain",
          "domainOwner",
          "format",
          "namespace",
          "packageVersion",
          "repository",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          maxResults: "max-results",
          nextToken: "next-token",
          domainOwner: "domain-owner",
          packageVersion: "version",
        }),
      ),
    },
    input: Schemas_ListPackageVersionAssetsRequest,
    output: Schemas_ListPackageVersionAssetsResponseContent,
    errors: [
      codeArtifactErrorAccessDeniedException,
      codeArtifactErrorInternalServerException,
      codeArtifactErrorResourceNotFoundException,
      codeArtifactErrorThrottlingException,
      codeArtifactErrorValidationException,
    ],
  }) as const;

const listPackageVersionDependenciesOperation = () =>
  ({
    name: "ListPackageVersionDependencies",
    method: "POST",
    path: "/v1/package/version/dependencies",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListPackageVersionDependenciesRequest.mapFields(
        FxStruct_pick([
          "package",
          "nextToken",
          "domain",
          "domainOwner",
          "format",
          "namespace",
          "packageVersion",
          "repository",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          nextToken: "next-token",
          domainOwner: "domain-owner",
          packageVersion: "version",
        }),
      ),
    },
    input: Schemas_ListPackageVersionDependenciesRequest,
    output: Schemas_ListPackageVersionDependenciesResponseContent,
    errors: [
      codeArtifactErrorAccessDeniedException,
      codeArtifactErrorInternalServerException,
      codeArtifactErrorResourceNotFoundException,
      codeArtifactErrorThrottlingException,
      codeArtifactErrorValidationException,
    ],
  }) as const;

const listPackageVersionsOperation = () =>
  ({
    name: "ListPackageVersions",
    method: "POST",
    path: "/v1/package/versions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListPackageVersionsRequest.mapFields(
        FxStruct_pick([
          "originType",
          "package",
          "maxResults",
          "nextToken",
          "domain",
          "domainOwner",
          "format",
          "namespace",
          "sortBy",
          "repository",
          "status",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          maxResults: "max-results",
          nextToken: "next-token",
          domainOwner: "domain-owner",
        }),
      ),
    },
    input: Schemas_ListPackageVersionsRequest,
    output: Schemas_ListPackageVersionsResponseContent,
    errors: [
      codeArtifactErrorAccessDeniedException,
      codeArtifactErrorInternalServerException,
      codeArtifactErrorResourceNotFoundException,
      codeArtifactErrorThrottlingException,
      codeArtifactErrorValidationException,
    ],
  }) as const;

const listPackagesOperation = () =>
  ({
    name: "ListPackages",
    method: "POST",
    path: "/v1/packages",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListPackagesRequest.mapFields(
        FxStruct_pick([
          "upstream",
          "packagePrefix",
          "maxResults",
          "nextToken",
          "domain",
          "publish",
          "domainOwner",
          "format",
          "namespace",
          "repository",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          packagePrefix: "package-prefix",
          maxResults: "max-results",
          nextToken: "next-token",
          domainOwner: "domain-owner",
        }),
      ),
    },
    input: Schemas_ListPackagesRequest,
    output: Schemas_ListPackagesResponseContent,
    errors: [
      codeArtifactErrorAccessDeniedException,
      codeArtifactErrorInternalServerException,
      codeArtifactErrorResourceNotFoundException,
      codeArtifactErrorThrottlingException,
      codeArtifactErrorValidationException,
    ],
  }) as const;

const listRepositoriesOperation = () =>
  ({
    name: "ListRepositories",
    method: "POST",
    path: "/v1/repositories",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListRepositoriesRequest.mapFields(
        FxStruct_pick(["repositoryPrefix", "maxResults", "nextToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          repositoryPrefix: "repository-prefix",
          maxResults: "max-results",
          nextToken: "next-token",
        }),
      ),
    },
    input: Schemas_ListRepositoriesRequest,
    output: Schemas_ListRepositoriesResponseContent,
    errors: [
      codeArtifactErrorAccessDeniedException,
      codeArtifactErrorInternalServerException,
      codeArtifactErrorThrottlingException,
      codeArtifactErrorValidationException,
    ],
  }) as const;

const listRepositoriesInDomainOperation = () =>
  ({
    name: "ListRepositoriesInDomain",
    method: "POST",
    path: "/v1/domain/repositories",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListRepositoriesInDomainRequest.mapFields(
        FxStruct_pick([
          "repositoryPrefix",
          "maxResults",
          "nextToken",
          "domain",
          "domainOwner",
          "administratorAccount",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          repositoryPrefix: "repository-prefix",
          maxResults: "max-results",
          nextToken: "next-token",
          domainOwner: "domain-owner",
          administratorAccount: "administrator-account",
        }),
      ),
    },
    input: Schemas_ListRepositoriesInDomainRequest,
    output: Schemas_ListRepositoriesInDomainResponseContent,
    errors: [
      codeArtifactErrorAccessDeniedException,
      codeArtifactErrorInternalServerException,
      codeArtifactErrorResourceNotFoundException,
      codeArtifactErrorThrottlingException,
      codeArtifactErrorValidationException,
    ],
  }) as const;

const listSubPackageGroupsOperation = () =>
  ({
    name: "ListSubPackageGroups",
    method: "POST",
    path: "/v1/package-groups/sub-groups",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListSubPackageGroupsRequest.mapFields(
        FxStruct_pick([
          "packageGroup",
          "maxResults",
          "nextToken",
          "domain",
          "domainOwner",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          packageGroup: "package-group",
          maxResults: "max-results",
          nextToken: "next-token",
          domainOwner: "domain-owner",
        }),
      ),
    },
    input: Schemas_ListSubPackageGroupsRequest,
    output: Schemas_ListSubPackageGroupsResponseContent,
    errors: [
      codeArtifactErrorAccessDeniedException,
      codeArtifactErrorInternalServerException,
      codeArtifactErrorResourceNotFoundException,
      codeArtifactErrorThrottlingException,
      codeArtifactErrorValidationException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/v1/tags",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListTagsForResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponseContent,
    errors: [
      codeArtifactErrorAccessDeniedException,
      codeArtifactErrorResourceNotFoundException,
      codeArtifactErrorThrottlingException,
      codeArtifactErrorValidationException,
    ],
  }) as const;

const publishPackageVersionOperation = () =>
  ({
    name: "PublishPackageVersion",
    method: "POST",
    path: "/v1/package/version/publish",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_PublishPackageVersionRequest.mapFields(
        FxStruct_pick([
          "package",
          "domain",
          "domainOwner",
          "format",
          "namespace",
          "assetName",
          "packageVersion",
          "unfinished",
          "repository",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          domainOwner: "domain-owner",
          assetName: "asset",
          packageVersion: "version",
        }),
      ),
      headers: Schemas_PublishPackageVersionRequest.mapFields(
        FxStruct_pick(["assetSHA256"]),
      ).pipe(
        FxSchema_encodeKeys({
          assetSHA256: "x-amz-content-sha256",
        }),
      ),
      payload: awsHttpBlobRequest(
        Schemas_PublishPackageVersionRequest.mapFields(
          FxStruct_assign({ assetContent: FxSchema_Uint8Array }),
        ),
        (value) => value.assetContent,
        "application/octet-stream",
      ),
      streamPayload: {
        member: "assetContent",
        input: Schemas_PublishPackageVersionRequest,
        schema: HttpApiSchema_StreamUint8Array({
          contentType: "application/octet-stream",
        }),
      },
    },
    input: Schemas_PublishPackageVersionRequest,
    output: Schemas_PublishPackageVersionResponseContent,
    errors: [
      codeArtifactErrorAccessDeniedException,
      codeArtifactErrorConflictException,
      codeArtifactErrorInternalServerException,
      codeArtifactErrorResourceNotFoundException,
      codeArtifactErrorServiceQuotaExceededException,
      codeArtifactErrorThrottlingException,
      codeArtifactErrorValidationException,
    ],
  }) as const;

const putDomainPermissionsPolicyOperation = () =>
  ({
    name: "PutDomainPermissionsPolicy",
    method: "PUT",
    path: "/v1/domain/permissions/policy",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_PutDomainPermissionsPolicyRequest.mapFields(
        FxStruct_pick([
          "policyDocument",
          "domain",
          "domainOwner",
          "policyRevision",
        ]),
      ),
    },
    input: Schemas_PutDomainPermissionsPolicyRequest,
    output: Schemas_PutDomainPermissionsPolicyResponseContent,
    errors: [
      codeArtifactErrorAccessDeniedException,
      codeArtifactErrorConflictException,
      codeArtifactErrorInternalServerException,
      codeArtifactErrorResourceNotFoundException,
      codeArtifactErrorServiceQuotaExceededException,
      codeArtifactErrorThrottlingException,
      codeArtifactErrorValidationException,
    ],
  }) as const;

const putPackageOriginConfigurationOperation = () =>
  ({
    name: "PutPackageOriginConfiguration",
    method: "POST",
    path: "/v1/package",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_PutPackageOriginConfigurationRequest.mapFields(
        FxStruct_pick([
          "package",
          "domain",
          "domainOwner",
          "format",
          "namespace",
          "repository",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          domainOwner: "domain-owner",
        }),
      ),
      payload: Schemas_PutPackageOriginConfigurationRequest.mapFields(
        FxStruct_pick(["restrictions"]),
      ),
    },
    input: Schemas_PutPackageOriginConfigurationRequest,
    output: Schemas_PutPackageOriginConfigurationResponseContent,
    errors: [
      codeArtifactErrorAccessDeniedException,
      codeArtifactErrorInternalServerException,
      codeArtifactErrorResourceNotFoundException,
      codeArtifactErrorThrottlingException,
      codeArtifactErrorValidationException,
    ],
  }) as const;

const putRepositoryPermissionsPolicyOperation = () =>
  ({
    name: "PutRepositoryPermissionsPolicy",
    method: "PUT",
    path: "/v1/repository/permissions/policy",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_PutRepositoryPermissionsPolicyRequest.mapFields(
        FxStruct_pick(["domain", "domainOwner", "repository"]),
      ).pipe(
        FxSchema_encodeKeys({
          domainOwner: "domain-owner",
        }),
      ),
      payload: Schemas_PutRepositoryPermissionsPolicyRequest.mapFields(
        FxStruct_pick(["policyDocument", "policyRevision"]),
      ),
    },
    input: Schemas_PutRepositoryPermissionsPolicyRequest,
    output: Schemas_PutRepositoryPermissionsPolicyResponseContent,
    errors: [
      codeArtifactErrorAccessDeniedException,
      codeArtifactErrorConflictException,
      codeArtifactErrorInternalServerException,
      codeArtifactErrorResourceNotFoundException,
      codeArtifactErrorServiceQuotaExceededException,
      codeArtifactErrorThrottlingException,
      codeArtifactErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/v1/tag",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      payload: Schemas_TagResourceRequest.mapFields(FxStruct_pick(["tags"])),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      codeArtifactErrorAccessDeniedException,
      codeArtifactErrorResourceNotFoundException,
      codeArtifactErrorServiceQuotaExceededException,
      codeArtifactErrorThrottlingException,
      codeArtifactErrorValidationException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/v1/untag",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      payload: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["tagKeys"]),
      ),
    },
    input: Schemas_UntagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      codeArtifactErrorAccessDeniedException,
      codeArtifactErrorResourceNotFoundException,
      codeArtifactErrorThrottlingException,
      codeArtifactErrorValidationException,
    ],
  }) as const;

const updatePackageGroupOperation = () =>
  ({
    name: "UpdatePackageGroup",
    method: "PUT",
    path: "/v1/package-group",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_UpdatePackageGroupRequest.mapFields(
        FxStruct_pick(["domain", "domainOwner"]),
      ).pipe(
        FxSchema_encodeKeys({
          domainOwner: "domain-owner",
        }),
      ),
      payload: Schemas_UpdatePackageGroupRequest.mapFields(
        FxStruct_pick(["contactInfo", "packageGroup", "description"]),
      ),
    },
    input: Schemas_UpdatePackageGroupRequest,
    output: Schemas_UpdatePackageGroupResponseContent,
    errors: [
      codeArtifactErrorAccessDeniedException,
      codeArtifactErrorInternalServerException,
      codeArtifactErrorResourceNotFoundException,
      codeArtifactErrorServiceQuotaExceededException,
      codeArtifactErrorThrottlingException,
      codeArtifactErrorValidationException,
    ],
  }) as const;

const updatePackageGroupOriginConfigurationOperation = () =>
  ({
    name: "UpdatePackageGroupOriginConfiguration",
    method: "PUT",
    path: "/v1/package-group-origin-configuration",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_UpdatePackageGroupOriginConfigurationRequest.mapFields(
        FxStruct_pick(["packageGroup", "domain", "domainOwner"]),
      ).pipe(
        FxSchema_encodeKeys({
          packageGroup: "package-group",
          domainOwner: "domain-owner",
        }),
      ),
      payload: Schemas_UpdatePackageGroupOriginConfigurationRequest.mapFields(
        FxStruct_pick([
          "restrictions",
          "removeAllowedRepositories",
          "addAllowedRepositories",
        ]),
      ),
    },
    input: Schemas_UpdatePackageGroupOriginConfigurationRequest,
    output: Schemas_UpdatePackageGroupOriginConfigurationResponseContent,
    errors: [
      codeArtifactErrorAccessDeniedException,
      codeArtifactErrorInternalServerException,
      codeArtifactErrorResourceNotFoundException,
      codeArtifactErrorServiceQuotaExceededException,
      codeArtifactErrorThrottlingException,
      codeArtifactErrorValidationException,
    ],
  }) as const;

const updatePackageVersionsStatusOperation = () =>
  ({
    name: "UpdatePackageVersionsStatus",
    method: "POST",
    path: "/v1/package/versions/update_status",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_UpdatePackageVersionsStatusRequest.mapFields(
        FxStruct_pick([
          "package",
          "domain",
          "domainOwner",
          "format",
          "namespace",
          "repository",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          domainOwner: "domain-owner",
        }),
      ),
      payload: Schemas_UpdatePackageVersionsStatusRequest.mapFields(
        FxStruct_pick([
          "versions",
          "versionRevisions",
          "expectedStatus",
          "targetStatus",
        ]),
      ),
    },
    input: Schemas_UpdatePackageVersionsStatusRequest,
    output: Schemas_UpdatePackageVersionsStatusResponseContent,
    errors: [
      codeArtifactErrorAccessDeniedException,
      codeArtifactErrorConflictException,
      codeArtifactErrorInternalServerException,
      codeArtifactErrorResourceNotFoundException,
      codeArtifactErrorThrottlingException,
      codeArtifactErrorValidationException,
    ],
  }) as const;

const updateRepositoryOperation = () =>
  ({
    name: "UpdateRepository",
    method: "PUT",
    path: "/v1/repository",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_UpdateRepositoryRequest.mapFields(
        FxStruct_pick(["domain", "domainOwner", "repository"]),
      ).pipe(
        FxSchema_encodeKeys({
          domainOwner: "domain-owner",
        }),
      ),
      payload: Schemas_UpdateRepositoryRequest.mapFields(
        FxStruct_pick(["upstreams", "description"]),
      ),
    },
    input: Schemas_UpdateRepositoryRequest,
    output: Schemas_UpdateRepositoryResponseContent,
    errors: [
      codeArtifactErrorAccessDeniedException,
      codeArtifactErrorConflictException,
      codeArtifactErrorInternalServerException,
      codeArtifactErrorResourceNotFoundException,
      codeArtifactErrorServiceQuotaExceededException,
      codeArtifactErrorThrottlingException,
      codeArtifactErrorValidationException,
    ],
  }) as const;

/** Adds an existing external connection to a repository. One external connection is allowed per repository. */
export const makeAssociateExternalConnection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeArtifactService)(
      associateExternalConnectionOperation(),
    ),
  );

/** Copies package versions from one repository to another repository in the same domain. */
export const makeCopyPackageVersions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeArtifactService)(copyPackageVersionsOperation()),
  );

/** Creates a domain. CodeArtifact domains make it easier to manage multiple repositories across an organization. You can use a domain to apply permissions across many repositories owned by different Amazon Web Services accounts. An asset is stored only once in a domain, even if it's in multiple repositories. */
export const makeCreateDomain = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeArtifactService)(createDomainOperation()),
  );

/** Creates a package group. For more information about creating package groups, including example CLI commands, see Create a package group in the CodeArtifact User Guide. */
export const makeCreatePackageGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeArtifactService)(createPackageGroupOperation()),
  );

/** Creates a repository. */
export const makeCreateRepository = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeArtifactService)(createRepositoryOperation()),
  );

/** Deletes a domain. You cannot delete a domain that contains repositories. If you want to delete a domain with repositories, first delete its repositories. */
export const makeDeleteDomain = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeArtifactService)(deleteDomainOperation()),
  );

/** Deletes the resource policy set on a domain. */
export const makeDeleteDomainPermissionsPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeArtifactService)(
      deleteDomainPermissionsPolicyOperation(),
    ),
  );

/** Deletes a package and all associated package versions. A deleted package cannot be restored. To delete one or more package versions, use the DeletePackageVersions API. */
export const makeDeletePackage = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeArtifactService)(deletePackageOperation()),
  );

/** Deletes a package group. Deleting a package group does not delete packages or package versions associated with the package group. When a package group is deleted, the direct child package groups will become children of the package group's direct parent package group. Therefore, if any of the child groups are inheriting any settings from the parent, those settings could change. */
export const makeDeletePackageGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeArtifactService)(deletePackageGroupOperation()),
  );

/** Deletes one or more versions of a package. A deleted package version cannot be restored in your repository. If you want to remove a package version from your repository and be able to restore it later, set its status to Archived. Archived packages cannot be downloaded from a repository and don't show up with list package APIs (for example, ListPackageVersions), but you can restore them using UpdatePackageVersionsStatus. */
export const makeDeletePackageVersions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeArtifactService)(deletePackageVersionsOperation()),
  );

/** Deletes a repository. */
export const makeDeleteRepository = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeArtifactService)(deleteRepositoryOperation()),
  );

/** Deletes the resource policy that is set on a repository. After a resource policy is deleted, the permissions allowed and denied by the deleted policy are removed. The effect of deleting a resource policy might not be immediate. */
export const makeDeleteRepositoryPermissionsPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeArtifactService)(
      deleteRepositoryPermissionsPolicyOperation(),
    ),
  );

/** Returns a DomainDescription object that contains information about the requested domain. */
export const makeDescribeDomain = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeArtifactService)(describeDomainOperation()),
  );

/** Returns a PackageDescription object that contains information about the requested package. */
export const makeDescribePackage = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeArtifactService)(describePackageOperation()),
  );

/** Returns a PackageGroupDescription object that contains information about the requested package group. */
export const makeDescribePackageGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeArtifactService)(describePackageGroupOperation()),
  );

/** Returns a PackageVersionDescription object that contains information about the requested package version. */
export const makeDescribePackageVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeArtifactService)(describePackageVersionOperation()),
  );

/** Returns a RepositoryDescription object that contains detailed information about the requested repository. */
export const makeDescribeRepository = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeArtifactService)(describeRepositoryOperation()),
  );

/** Removes an existing external connection from a repository. */
export const makeDisassociateExternalConnection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeArtifactService)(
      disassociateExternalConnectionOperation(),
    ),
  );

/** Deletes the assets in package versions and sets the package versions' status to Disposed. A disposed package version cannot be restored in your repository because its assets are deleted. */
export const makeDisposePackageVersions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeArtifactService)(disposePackageVersionsOperation()),
  );

/** Returns the most closely associated package group to the specified package. This API does not require that the package exist in any repository in the domain. As such, GetAssociatedPackageGroup can be used to see which package group's origin configuration applies to a package before that package is in a repository. This can be helpful to check if public packages are blocked without ingesting them. */
export const makeGetAssociatedPackageGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeArtifactService)(
      getAssociatedPackageGroupOperation(),
    ),
  );

/** Generates a temporary authorization token for accessing repositories in the domain. This API requires the codeartifact:GetAuthorizationToken and sts:GetServiceBearerToken permissions. For more information about authorization tokens, see CodeArtifact authentication and tokens. */
export const makeGetAuthorizationToken = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeArtifactService)(getAuthorizationTokenOperation()),
  );

/** Returns the resource policy attached to the specified domain. */
export const makeGetDomainPermissionsPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeArtifactService)(
      getDomainPermissionsPolicyOperation(),
    ),
  );

/** Returns an asset (or file) that is in a package. For example, for a Maven package version, use GetPackageVersionAsset to download a JAR file, a POM file, or any other assets in the package version. Keep the Effect scope open while you read the body. You can inspect the headers first. Closing the scope releases the response even if you leave the body unread. */
export const makeGetPackageVersionAsset = () =>
  FxEffect_map(AwsClient, (aws) =>
    FxFunction_flow(
      aws.bindStreamingOperation(codeArtifactService)(
        getPackageVersionAssetOperation(),
      ),
      FxEffect_map((response) =>
        FxStruct_assign(response.headers, { asset: response.body }),
      ),
    ),
  );

/** Gets the readme file or descriptive text for a package version. */
export const makeGetPackageVersionReadme = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeArtifactService)(getPackageVersionReadmeOperation()),
  );

/** Returns the endpoint of a repository for a specific package format. A repository has one endpoint for each package format: */
export const makeGetRepositoryEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeArtifactService)(getRepositoryEndpointOperation()),
  );

/** Returns the resource policy that is set on a repository. */
export const makeGetRepositoryPermissionsPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeArtifactService)(
      getRepositoryPermissionsPolicyOperation(),
    ),
  );

/** Lists the repositories in the added repositories list of the specified restriction type for a package group. For more information about restriction types and added repository lists, see Package group origin controls in the CodeArtifact User Guide. This call returns one page. Use listAllowedRepositoriesForGroupPages to read subsequent pages. */
export const makeListAllowedRepositoriesForGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeArtifactService)(
      listAllowedRepositoriesForGroupOperation(),
    ),
  );

/** Returns a list of packages associated with the requested package group. For information package group association and matching, see Package group definition syntax and matching behavior in the CodeArtifact User Guide. This call returns one page. Use listAssociatedPackagesPages to read subsequent pages. */
export const makeListAssociatedPackages = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeArtifactService)(listAssociatedPackagesOperation()),
  );

/** Returns a list of DomainSummary objects for all domains owned by the Amazon Web Services account that makes this call. Each returned DomainSummary object contains information about a domain. This call returns one page. Use listDomainsPages to read subsequent pages. */
export const makeListDomains = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeArtifactService)(listDomainsOperation()),
  );

/** Returns a list of package groups in the requested domain. This call returns one page. Use listPackageGroupsPages to read subsequent pages. */
export const makeListPackageGroups = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeArtifactService)(listPackageGroupsOperation()),
  );

/** Returns a list of AssetSummary objects for assets in a package version. This call returns one page. Use listPackageVersionAssetsPages to read subsequent pages. */
export const makeListPackageVersionAssets = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeArtifactService)(listPackageVersionAssetsOperation()),
  );

/** Returns the direct dependencies for a package version. The dependencies are returned as PackageDependency objects. CodeArtifact extracts the dependencies for a package version from the metadata file for the package format (for example, the package.json file for npm packages and the pom.xml file for Maven). Any package version dependencies that are not listed in the configuration file are not returned. */
export const makeListPackageVersionDependencies = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeArtifactService)(
      listPackageVersionDependenciesOperation(),
    ),
  );

/** Returns a list of PackageVersionSummary objects for package versions in a repository that match the request parameters. Package versions of all statuses will be returned by default when calling list-package-versions with no --status parameter. This call returns one page. Use listPackageVersionsPages to read subsequent pages. */
export const makeListPackageVersions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeArtifactService)(listPackageVersionsOperation()),
  );

/** Returns a list of PackageSummary objects for packages in a repository that match the request parameters. This call returns one page. Use listPackagesPages to read subsequent pages. */
export const makeListPackages = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeArtifactService)(listPackagesOperation()),
  );

/** Returns a list of RepositorySummary objects. Each RepositorySummary contains information about a repository in the specified Amazon Web Services account and that matches the input parameters. This call returns one page. Use listRepositoriesPages to read subsequent pages. */
export const makeListRepositories = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeArtifactService)(listRepositoriesOperation()),
  );

/** Returns a list of RepositorySummary objects. Each RepositorySummary contains information about a repository in the specified domain and that matches the input parameters. This call returns one page. Use listRepositoriesInDomainPages to read subsequent pages. */
export const makeListRepositoriesInDomain = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeArtifactService)(listRepositoriesInDomainOperation()),
  );

/** Returns a list of direct children of the specified package group. This call returns one page. Use listSubPackageGroupsPages to read subsequent pages. */
export const makeListSubPackageGroups = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeArtifactService)(listSubPackageGroupsOperation()),
  );

/** Gets information about Amazon Web Services tags for a specified Amazon Resource Name (ARN) in CodeArtifact. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeArtifactService)(listTagsForResourceOperation()),
  );

/** Creates a new package version containing one or more assets (or files). */
export const makePublishPackageVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeArtifactService)(publishPackageVersionOperation()),
  );

/** Sets a resource policy on a domain that specifies permissions to access it. */
export const makePutDomainPermissionsPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeArtifactService)(
      putDomainPermissionsPolicyOperation(),
    ),
  );

/** Sets the package origin configuration for a package. */
export const makePutPackageOriginConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeArtifactService)(
      putPackageOriginConfigurationOperation(),
    ),
  );

/** Sets the resource policy on a repository that specifies permissions to access it. */
export const makePutRepositoryPermissionsPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeArtifactService)(
      putRepositoryPermissionsPolicyOperation(),
    ),
  );

/** Adds or updates tags for a resource in CodeArtifact. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeArtifactService)(tagResourceOperation()),
  );

/** Removes tags from a resource in CodeArtifact. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeArtifactService)(untagResourceOperation()),
  );

/** Updates a package group. This API cannot be used to update a package group's origin configuration or pattern. To update a package group's origin configuration, use UpdatePackageGroupOriginConfiguration. */
export const makeUpdatePackageGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeArtifactService)(updatePackageGroupOperation()),
  );

/** Updates the package origin configuration for a package group. */
export const makeUpdatePackageGroupOriginConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeArtifactService)(
      updatePackageGroupOriginConfigurationOperation(),
    ),
  );

/** Updates the status of one or more versions of a package. Using UpdatePackageVersionsStatus, you can update the status of package versions to Archived, Published, or Unlisted. To set the status of a package version to Disposed, use DisposePackageVersions. */
export const makeUpdatePackageVersionsStatus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeArtifactService)(
      updatePackageVersionsStatusOperation(),
    ),
  );

/** Update the properties of a repository. */
export const makeUpdateRepository = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeArtifactService)(updateRepositoryOperation()),
  );

/** The makeCodeArtifactClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeCodeArtifactClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(codeArtifactService);
    const bindStreamingOperation =
      aws.bindStreamingOperation(codeArtifactService);
    const bindOperationPages = aws.bindOperationPages(codeArtifactService);
    const listAllowedRepositoriesForGroupOperationDefinition =
      listAllowedRepositoriesForGroupOperation();
    const listAssociatedPackagesOperationDefinition =
      listAssociatedPackagesOperation();
    const listDomainsOperationDefinition = listDomainsOperation();
    const listPackageGroupsOperationDefinition = listPackageGroupsOperation();
    const listPackageVersionAssetsOperationDefinition =
      listPackageVersionAssetsOperation();
    const listPackageVersionsOperationDefinition =
      listPackageVersionsOperation();
    const listPackagesOperationDefinition = listPackagesOperation();
    const listRepositoriesOperationDefinition = listRepositoriesOperation();
    const listRepositoriesInDomainOperationDefinition =
      listRepositoriesInDomainOperation();
    const listSubPackageGroupsOperationDefinition =
      listSubPackageGroupsOperation();
    return {
      /** Adds an existing external connection to a repository. One external connection is allowed per repository. */
      associateExternalConnection: bindOperation(
        associateExternalConnectionOperation(),
      ),
      /** Copies package versions from one repository to another repository in the same domain. */
      copyPackageVersions: bindOperation(copyPackageVersionsOperation()),
      /** Creates a domain. CodeArtifact domains make it easier to manage multiple repositories across an organization. You can use a domain to apply permissions across many repositories owned by different Amazon Web Services accounts. An asset is stored only once in a domain, even if it's in multiple repositories. */
      createDomain: bindOperation(createDomainOperation()),
      /** Creates a package group. For more information about creating package groups, including example CLI commands, see Create a package group in the CodeArtifact User Guide. */
      createPackageGroup: bindOperation(createPackageGroupOperation()),
      /** Creates a repository. */
      createRepository: bindOperation(createRepositoryOperation()),
      /** Deletes a domain. You cannot delete a domain that contains repositories. If you want to delete a domain with repositories, first delete its repositories. */
      deleteDomain: bindOperation(deleteDomainOperation()),
      /** Deletes the resource policy set on a domain. */
      deleteDomainPermissionsPolicy: bindOperation(
        deleteDomainPermissionsPolicyOperation(),
      ),
      /** Deletes a package and all associated package versions. A deleted package cannot be restored. To delete one or more package versions, use the DeletePackageVersions API. */
      deletePackage: bindOperation(deletePackageOperation()),
      /** Deletes a package group. Deleting a package group does not delete packages or package versions associated with the package group. When a package group is deleted, the direct child package groups will become children of the package group's direct parent package group. Therefore, if any of the child groups are inheriting any settings from the parent, those settings could change. */
      deletePackageGroup: bindOperation(deletePackageGroupOperation()),
      /** Deletes one or more versions of a package. A deleted package version cannot be restored in your repository. If you want to remove a package version from your repository and be able to restore it later, set its status to Archived. Archived packages cannot be downloaded from a repository and don't show up with list package APIs (for example, ListPackageVersions), but you can restore them using UpdatePackageVersionsStatus. */
      deletePackageVersions: bindOperation(deletePackageVersionsOperation()),
      /** Deletes a repository. */
      deleteRepository: bindOperation(deleteRepositoryOperation()),
      /** Deletes the resource policy that is set on a repository. After a resource policy is deleted, the permissions allowed and denied by the deleted policy are removed. The effect of deleting a resource policy might not be immediate. */
      deleteRepositoryPermissionsPolicy: bindOperation(
        deleteRepositoryPermissionsPolicyOperation(),
      ),
      /** Returns a DomainDescription object that contains information about the requested domain. */
      describeDomain: bindOperation(describeDomainOperation()),
      /** Returns a PackageDescription object that contains information about the requested package. */
      describePackage: bindOperation(describePackageOperation()),
      /** Returns a PackageGroupDescription object that contains information about the requested package group. */
      describePackageGroup: bindOperation(describePackageGroupOperation()),
      /** Returns a PackageVersionDescription object that contains information about the requested package version. */
      describePackageVersion: bindOperation(describePackageVersionOperation()),
      /** Returns a RepositoryDescription object that contains detailed information about the requested repository. */
      describeRepository: bindOperation(describeRepositoryOperation()),
      /** Removes an existing external connection from a repository. */
      disassociateExternalConnection: bindOperation(
        disassociateExternalConnectionOperation(),
      ),
      /** Deletes the assets in package versions and sets the package versions' status to Disposed. A disposed package version cannot be restored in your repository because its assets are deleted. */
      disposePackageVersions: bindOperation(disposePackageVersionsOperation()),
      /** Returns the most closely associated package group to the specified package. This API does not require that the package exist in any repository in the domain. As such, GetAssociatedPackageGroup can be used to see which package group's origin configuration applies to a package before that package is in a repository. This can be helpful to check if public packages are blocked without ingesting them. */
      getAssociatedPackageGroup: bindOperation(
        getAssociatedPackageGroupOperation(),
      ),
      /** Generates a temporary authorization token for accessing repositories in the domain. This API requires the codeartifact:GetAuthorizationToken and sts:GetServiceBearerToken permissions. For more information about authorization tokens, see CodeArtifact authentication and tokens. */
      getAuthorizationToken: bindOperation(getAuthorizationTokenOperation()),
      /** Returns the resource policy attached to the specified domain. */
      getDomainPermissionsPolicy: bindOperation(
        getDomainPermissionsPolicyOperation(),
      ),
      /** Returns an asset (or file) that is in a package. For example, for a Maven package version, use GetPackageVersionAsset to download a JAR file, a POM file, or any other assets in the package version. Keep the Effect scope open while you read the body. You can inspect the headers first. Closing the scope releases the response even if you leave the body unread. */
      getPackageVersionAsset: FxFunction_flow(
        bindStreamingOperation(getPackageVersionAssetOperation()),
        FxEffect_map((response) =>
          FxStruct_assign(response.headers, { asset: response.body }),
        ),
      ),
      /** Gets the readme file or descriptive text for a package version. */
      getPackageVersionReadme: bindOperation(
        getPackageVersionReadmeOperation(),
      ),
      /** Returns the endpoint of a repository for a specific package format. A repository has one endpoint for each package format: */
      getRepositoryEndpoint: bindOperation(getRepositoryEndpointOperation()),
      /** Returns the resource policy that is set on a repository. */
      getRepositoryPermissionsPolicy: bindOperation(
        getRepositoryPermissionsPolicyOperation(),
      ),
      /** Lists the repositories in the added repositories list of the specified restriction type for a package group. For more information about restriction types and added repository lists, see Package group origin controls in the CodeArtifact User Guide. This call returns one page. Use listAllowedRepositoriesForGroupPages to read subsequent pages. */
      listAllowedRepositoriesForGroup: bindOperation(
        listAllowedRepositoriesForGroupOperationDefinition,
      ),
      /** Returns a list of packages associated with the requested package group. For information package group association and matching, see Package group definition syntax and matching behavior in the CodeArtifact User Guide. This call returns one page. Use listAssociatedPackagesPages to read subsequent pages. */
      listAssociatedPackages: bindOperation(
        listAssociatedPackagesOperationDefinition,
      ),
      /** Returns a list of DomainSummary objects for all domains owned by the Amazon Web Services account that makes this call. Each returned DomainSummary object contains information about a domain. This call returns one page. Use listDomainsPages to read subsequent pages. */
      listDomains: bindOperation(listDomainsOperationDefinition),
      /** Returns a list of package groups in the requested domain. This call returns one page. Use listPackageGroupsPages to read subsequent pages. */
      listPackageGroups: bindOperation(listPackageGroupsOperationDefinition),
      /** Returns a list of AssetSummary objects for assets in a package version. This call returns one page. Use listPackageVersionAssetsPages to read subsequent pages. */
      listPackageVersionAssets: bindOperation(
        listPackageVersionAssetsOperationDefinition,
      ),
      /** Returns the direct dependencies for a package version. The dependencies are returned as PackageDependency objects. CodeArtifact extracts the dependencies for a package version from the metadata file for the package format (for example, the package.json file for npm packages and the pom.xml file for Maven). Any package version dependencies that are not listed in the configuration file are not returned. */
      listPackageVersionDependencies: bindOperation(
        listPackageVersionDependenciesOperation(),
      ),
      /** Returns a list of PackageVersionSummary objects for package versions in a repository that match the request parameters. Package versions of all statuses will be returned by default when calling list-package-versions with no --status parameter. This call returns one page. Use listPackageVersionsPages to read subsequent pages. */
      listPackageVersions: bindOperation(
        listPackageVersionsOperationDefinition,
      ),
      /** Returns a list of PackageSummary objects for packages in a repository that match the request parameters. This call returns one page. Use listPackagesPages to read subsequent pages. */
      listPackages: bindOperation(listPackagesOperationDefinition),
      /** Returns a list of RepositorySummary objects. Each RepositorySummary contains information about a repository in the specified Amazon Web Services account and that matches the input parameters. This call returns one page. Use listRepositoriesPages to read subsequent pages. */
      listRepositories: bindOperation(listRepositoriesOperationDefinition),
      /** Returns a list of RepositorySummary objects. Each RepositorySummary contains information about a repository in the specified domain and that matches the input parameters. This call returns one page. Use listRepositoriesInDomainPages to read subsequent pages. */
      listRepositoriesInDomain: bindOperation(
        listRepositoriesInDomainOperationDefinition,
      ),
      /** Returns a list of direct children of the specified package group. This call returns one page. Use listSubPackageGroupsPages to read subsequent pages. */
      listSubPackageGroups: bindOperation(
        listSubPackageGroupsOperationDefinition,
      ),
      /** Gets information about Amazon Web Services tags for a specified Amazon Resource Name (ARN) in CodeArtifact. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Creates a new package version containing one or more assets (or files). */
      publishPackageVersion: bindOperation(publishPackageVersionOperation()),
      /** Sets a resource policy on a domain that specifies permissions to access it. */
      putDomainPermissionsPolicy: bindOperation(
        putDomainPermissionsPolicyOperation(),
      ),
      /** Sets the package origin configuration for a package. */
      putPackageOriginConfiguration: bindOperation(
        putPackageOriginConfigurationOperation(),
      ),
      /** Sets the resource policy on a repository that specifies permissions to access it. */
      putRepositoryPermissionsPolicy: bindOperation(
        putRepositoryPermissionsPolicyOperation(),
      ),
      /** Adds or updates tags for a resource in CodeArtifact. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes tags from a resource in CodeArtifact. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates a package group. This API cannot be used to update a package group's origin configuration or pattern. To update a package group's origin configuration, use UpdatePackageGroupOriginConfiguration. */
      updatePackageGroup: bindOperation(updatePackageGroupOperation()),
      /** Updates the package origin configuration for a package group. */
      updatePackageGroupOriginConfiguration: bindOperation(
        updatePackageGroupOriginConfigurationOperation(),
      ),
      /** Updates the status of one or more versions of a package. Using UpdatePackageVersionsStatus, you can update the status of package versions to Archived, Published, or Unlisted. To set the status of a package version to Disposed, use DisposePackageVersions. */
      updatePackageVersionsStatus: bindOperation(
        updatePackageVersionsStatusOperation(),
      ),
      /** Update the properties of a repository. */
      updateRepository: bindOperation(updateRepositoryOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAllowedRepositoriesForGroupPages: bindOperationPages(
        listAllowedRepositoriesForGroupOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAssociatedPackagesPages: bindOperationPages(
        listAssociatedPackagesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDomainsPages: bindOperationPages(listDomainsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPackageGroupsPages: bindOperationPages(
        listPackageGroupsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPackageVersionAssetsPages: bindOperationPages(
        listPackageVersionAssetsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPackageVersionsPages: bindOperationPages(
        listPackageVersionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPackagesPages: bindOperationPages(listPackagesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRepositoriesPages: bindOperationPages(
        listRepositoriesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRepositoriesInDomainPages: bindOperationPages(
        listRepositoriesInDomainOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSubPackageGroupsPages: bindOperationPages(
        listSubPackageGroupsOperationDefinition,
      ),
    };
  },
);
