import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { Empty as HttpApiSchema_Empty } from "effect/http-api/HttpApiSchema";
import { encodeKeys as FxSchema_encodeKeys } from "effect/Schema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  ConflictException as Schemas_ConflictException,
  CreateConnectorRequest as Schemas_CreateConnectorRequest,
  CreateConnectorResponseContent as Schemas_CreateConnectorResponseContent,
  CreateDirectoryRegistrationRequest as Schemas_CreateDirectoryRegistrationRequest,
  CreateDirectoryRegistrationResponseContent as Schemas_CreateDirectoryRegistrationResponseContent,
  CreateServicePrincipalNameRequest as Schemas_CreateServicePrincipalNameRequest,
  CreateTemplateGroupAccessControlEntryRequest as Schemas_CreateTemplateGroupAccessControlEntryRequest,
  CreateTemplateRequest as Schemas_CreateTemplateRequest,
  CreateTemplateResponseContent as Schemas_CreateTemplateResponseContent,
  DeleteConnectorRequest as Schemas_DeleteConnectorRequest,
  DeleteDirectoryRegistrationRequest as Schemas_DeleteDirectoryRegistrationRequest,
  DeleteServicePrincipalNameRequest as Schemas_DeleteServicePrincipalNameRequest,
  DeleteTemplateGroupAccessControlEntryRequest as Schemas_DeleteTemplateGroupAccessControlEntryRequest,
  DeleteTemplateRequest as Schemas_DeleteTemplateRequest,
  GetConnectorRequest as Schemas_GetConnectorRequest,
  GetConnectorResponseContent as Schemas_GetConnectorResponseContent,
  GetDirectoryRegistrationRequest as Schemas_GetDirectoryRegistrationRequest,
  GetDirectoryRegistrationResponseContent as Schemas_GetDirectoryRegistrationResponseContent,
  GetServicePrincipalNameRequest as Schemas_GetServicePrincipalNameRequest,
  GetServicePrincipalNameResponseContent as Schemas_GetServicePrincipalNameResponseContent,
  GetTemplateGroupAccessControlEntryRequest as Schemas_GetTemplateGroupAccessControlEntryRequest,
  GetTemplateGroupAccessControlEntryResponseContent as Schemas_GetTemplateGroupAccessControlEntryResponseContent,
  GetTemplateRequest as Schemas_GetTemplateRequest,
  GetTemplateResponseContent as Schemas_GetTemplateResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListConnectorsRequest as Schemas_ListConnectorsRequest,
  ListConnectorsResponseContent as Schemas_ListConnectorsResponseContent,
  ListDirectoryRegistrationsRequest as Schemas_ListDirectoryRegistrationsRequest,
  ListDirectoryRegistrationsResponseContent as Schemas_ListDirectoryRegistrationsResponseContent,
  ListServicePrincipalNamesRequest as Schemas_ListServicePrincipalNamesRequest,
  ListServicePrincipalNamesResponseContent as Schemas_ListServicePrincipalNamesResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ListTemplateGroupAccessControlEntriesRequest as Schemas_ListTemplateGroupAccessControlEntriesRequest,
  ListTemplateGroupAccessControlEntriesResponseContent as Schemas_ListTemplateGroupAccessControlEntriesResponseContent,
  ListTemplatesRequest as Schemas_ListTemplatesRequest,
  ListTemplatesResponseContent as Schemas_ListTemplatesResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateTemplateGroupAccessControlEntryRequest as Schemas_UpdateTemplateGroupAccessControlEntryRequest,
  UpdateTemplateRequest as Schemas_UpdateTemplateRequest,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const pcaConnectorAdService: AwsServiceDefinition = {
  service: "com.amazonaws.pcaconnectorad#PcaConnectorAd",
  version: "2018-05-10",
  protocol: "restJson1",
  signingName: "pca-connector-ad",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://pca-connector-ad.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://pca-connector-ad.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://pca-connector-ad.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://pca-connector-ad.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://pca-connector-ad.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://pca-connector-ad.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://pca-connector-ad-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://pca-connector-ad-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://pca-connector-ad-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://pca-connector-ad-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://pca-connector-ad-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://pca-connector-ad-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://pca-connector-ad.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://pca-connector-ad.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://pca-connector-ad.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://pca-connector-ad.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://pca-connector-ad.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://pca-connector-ad.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://pca-connector-ad-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://pca-connector-ad-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://pca-connector-ad-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://pca-connector-ad-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://pca-connector-ad-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://pca-connector-ad-fips.{region}.api.amazonwebservices.eu",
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

const pcaConnectorAdErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const pcaConnectorAdErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const pcaConnectorAdErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: Schemas_InternalServerException,
};

const pcaConnectorAdErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const pcaConnectorAdErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const pcaConnectorAdErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: Schemas_ThrottlingException,
};

const pcaConnectorAdErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const createConnectorOperation = () =>
  ({
    name: "CreateConnector",
    method: "POST",
    path: "/connectors",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      payload: Schemas_CreateConnectorRequest.mapFields(
        FxStruct_pick([
          "CertificateAuthorityArn",
          "DirectoryId",
          "VpcInformation",
          "ClientToken",
          "Tags",
        ]),
      ),
    },
    input: Schemas_CreateConnectorRequest,
    output: Schemas_CreateConnectorResponseContent,
    errors: [
      pcaConnectorAdErrorAccessDeniedException,
      pcaConnectorAdErrorConflictException,
      pcaConnectorAdErrorInternalServerException,
      pcaConnectorAdErrorResourceNotFoundException,
      pcaConnectorAdErrorServiceQuotaExceededException,
      pcaConnectorAdErrorThrottlingException,
      pcaConnectorAdErrorValidationException,
    ],
  }) as const;

const createDirectoryRegistrationOperation = () =>
  ({
    name: "CreateDirectoryRegistration",
    method: "POST",
    path: "/directoryRegistrations",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      payload: Schemas_CreateDirectoryRegistrationRequest.mapFields(
        FxStruct_pick(["DirectoryId", "ClientToken", "Tags"]),
      ),
    },
    input: Schemas_CreateDirectoryRegistrationRequest,
    output: Schemas_CreateDirectoryRegistrationResponseContent,
    errors: [
      pcaConnectorAdErrorAccessDeniedException,
      pcaConnectorAdErrorConflictException,
      pcaConnectorAdErrorInternalServerException,
      pcaConnectorAdErrorResourceNotFoundException,
      pcaConnectorAdErrorThrottlingException,
      pcaConnectorAdErrorValidationException,
    ],
  }) as const;

const createServicePrincipalNameOperation = () =>
  ({
    name: "CreateServicePrincipalName",
    method: "POST",
    path: "/directoryRegistrations/:DirectoryRegistrationArn/servicePrincipalNames/:ConnectorArn",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_CreateServicePrincipalNameRequest.mapFields(
        FxStruct_pick(["ConnectorArn", "DirectoryRegistrationArn"]),
      ),
      payload: Schemas_CreateServicePrincipalNameRequest.mapFields(
        FxStruct_pick(["ClientToken"]),
      ),
    },
    input: Schemas_CreateServicePrincipalNameRequest,
    output: HttpApiSchema_Empty(202),
    errors: [
      pcaConnectorAdErrorAccessDeniedException,
      pcaConnectorAdErrorConflictException,
      pcaConnectorAdErrorInternalServerException,
      pcaConnectorAdErrorResourceNotFoundException,
      pcaConnectorAdErrorThrottlingException,
      pcaConnectorAdErrorValidationException,
    ],
  }) as const;

const createTemplateOperation = () =>
  ({
    name: "CreateTemplate",
    method: "POST",
    path: "/templates",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateTemplateRequest.mapFields(
        FxStruct_pick([
          "ConnectorArn",
          "Definition",
          "ClientToken",
          "Tags",
          "Name",
        ]),
      ),
    },
    input: Schemas_CreateTemplateRequest,
    output: Schemas_CreateTemplateResponseContent,
    errors: [
      pcaConnectorAdErrorAccessDeniedException,
      pcaConnectorAdErrorConflictException,
      pcaConnectorAdErrorInternalServerException,
      pcaConnectorAdErrorResourceNotFoundException,
      pcaConnectorAdErrorServiceQuotaExceededException,
      pcaConnectorAdErrorThrottlingException,
      pcaConnectorAdErrorValidationException,
    ],
  }) as const;

const createTemplateGroupAccessControlEntryOperation = () =>
  ({
    name: "CreateTemplateGroupAccessControlEntry",
    method: "POST",
    path: "/templates/:TemplateArn/accessControlEntries",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateTemplateGroupAccessControlEntryRequest.mapFields(
        FxStruct_pick(["TemplateArn"]),
      ),
      payload: Schemas_CreateTemplateGroupAccessControlEntryRequest.mapFields(
        FxStruct_pick([
          "AccessRights",
          "GroupDisplayName",
          "ClientToken",
          "GroupSecurityIdentifier",
        ]),
      ),
    },
    input: Schemas_CreateTemplateGroupAccessControlEntryRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      pcaConnectorAdErrorAccessDeniedException,
      pcaConnectorAdErrorConflictException,
      pcaConnectorAdErrorInternalServerException,
      pcaConnectorAdErrorResourceNotFoundException,
      pcaConnectorAdErrorServiceQuotaExceededException,
      pcaConnectorAdErrorThrottlingException,
      pcaConnectorAdErrorValidationException,
    ],
  }) as const;

const deleteConnectorOperation = () =>
  ({
    name: "DeleteConnector",
    method: "DELETE",
    path: "/connectors/:ConnectorArn",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DeleteConnectorRequest.mapFields(
        FxStruct_pick(["ConnectorArn"]),
      ),
    },
    input: Schemas_DeleteConnectorRequest,
    output: HttpApiSchema_Empty(202),
    errors: [
      pcaConnectorAdErrorAccessDeniedException,
      pcaConnectorAdErrorConflictException,
      pcaConnectorAdErrorInternalServerException,
      pcaConnectorAdErrorResourceNotFoundException,
      pcaConnectorAdErrorThrottlingException,
      pcaConnectorAdErrorValidationException,
    ],
  }) as const;

const deleteDirectoryRegistrationOperation = () =>
  ({
    name: "DeleteDirectoryRegistration",
    method: "DELETE",
    path: "/directoryRegistrations/:DirectoryRegistrationArn",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DeleteDirectoryRegistrationRequest.mapFields(
        FxStruct_pick(["DirectoryRegistrationArn"]),
      ),
    },
    input: Schemas_DeleteDirectoryRegistrationRequest,
    output: HttpApiSchema_Empty(202),
    errors: [
      pcaConnectorAdErrorAccessDeniedException,
      pcaConnectorAdErrorConflictException,
      pcaConnectorAdErrorInternalServerException,
      pcaConnectorAdErrorThrottlingException,
      pcaConnectorAdErrorValidationException,
    ],
  }) as const;

const deleteServicePrincipalNameOperation = () =>
  ({
    name: "DeleteServicePrincipalName",
    method: "DELETE",
    path: "/directoryRegistrations/:DirectoryRegistrationArn/servicePrincipalNames/:ConnectorArn",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DeleteServicePrincipalNameRequest.mapFields(
        FxStruct_pick(["ConnectorArn", "DirectoryRegistrationArn"]),
      ),
    },
    input: Schemas_DeleteServicePrincipalNameRequest,
    output: HttpApiSchema_Empty(202),
    errors: [
      pcaConnectorAdErrorAccessDeniedException,
      pcaConnectorAdErrorConflictException,
      pcaConnectorAdErrorInternalServerException,
      pcaConnectorAdErrorThrottlingException,
      pcaConnectorAdErrorValidationException,
    ],
  }) as const;

const deleteTemplateOperation = () =>
  ({
    name: "DeleteTemplate",
    method: "DELETE",
    path: "/templates/:TemplateArn",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DeleteTemplateRequest.mapFields(
        FxStruct_pick(["TemplateArn"]),
      ),
    },
    input: Schemas_DeleteTemplateRequest,
    output: HttpApiSchema_Empty(202),
    errors: [
      pcaConnectorAdErrorAccessDeniedException,
      pcaConnectorAdErrorConflictException,
      pcaConnectorAdErrorInternalServerException,
      pcaConnectorAdErrorResourceNotFoundException,
      pcaConnectorAdErrorThrottlingException,
      pcaConnectorAdErrorValidationException,
    ],
  }) as const;

const deleteTemplateGroupAccessControlEntryOperation = () =>
  ({
    name: "DeleteTemplateGroupAccessControlEntry",
    method: "DELETE",
    path: "/templates/:TemplateArn/accessControlEntries/:GroupSecurityIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteTemplateGroupAccessControlEntryRequest.mapFields(
        FxStruct_pick(["TemplateArn", "GroupSecurityIdentifier"]),
      ),
    },
    input: Schemas_DeleteTemplateGroupAccessControlEntryRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      pcaConnectorAdErrorAccessDeniedException,
      pcaConnectorAdErrorConflictException,
      pcaConnectorAdErrorInternalServerException,
      pcaConnectorAdErrorResourceNotFoundException,
      pcaConnectorAdErrorThrottlingException,
      pcaConnectorAdErrorValidationException,
    ],
  }) as const;

const getConnectorOperation = () =>
  ({
    name: "GetConnector",
    method: "GET",
    path: "/connectors/:ConnectorArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetConnectorRequest.mapFields(
        FxStruct_pick(["ConnectorArn"]),
      ),
    },
    input: Schemas_GetConnectorRequest,
    output: Schemas_GetConnectorResponseContent,
    errors: [
      pcaConnectorAdErrorAccessDeniedException,
      pcaConnectorAdErrorInternalServerException,
      pcaConnectorAdErrorResourceNotFoundException,
      pcaConnectorAdErrorThrottlingException,
      pcaConnectorAdErrorValidationException,
    ],
  }) as const;

const getDirectoryRegistrationOperation = () =>
  ({
    name: "GetDirectoryRegistration",
    method: "GET",
    path: "/directoryRegistrations/:DirectoryRegistrationArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetDirectoryRegistrationRequest.mapFields(
        FxStruct_pick(["DirectoryRegistrationArn"]),
      ),
    },
    input: Schemas_GetDirectoryRegistrationRequest,
    output: Schemas_GetDirectoryRegistrationResponseContent,
    errors: [
      pcaConnectorAdErrorAccessDeniedException,
      pcaConnectorAdErrorInternalServerException,
      pcaConnectorAdErrorResourceNotFoundException,
      pcaConnectorAdErrorThrottlingException,
      pcaConnectorAdErrorValidationException,
    ],
  }) as const;

const getServicePrincipalNameOperation = () =>
  ({
    name: "GetServicePrincipalName",
    method: "GET",
    path: "/directoryRegistrations/:DirectoryRegistrationArn/servicePrincipalNames/:ConnectorArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetServicePrincipalNameRequest.mapFields(
        FxStruct_pick(["ConnectorArn", "DirectoryRegistrationArn"]),
      ),
    },
    input: Schemas_GetServicePrincipalNameRequest,
    output: Schemas_GetServicePrincipalNameResponseContent,
    errors: [
      pcaConnectorAdErrorAccessDeniedException,
      pcaConnectorAdErrorInternalServerException,
      pcaConnectorAdErrorResourceNotFoundException,
      pcaConnectorAdErrorThrottlingException,
      pcaConnectorAdErrorValidationException,
    ],
  }) as const;

const getTemplateOperation = () =>
  ({
    name: "GetTemplate",
    method: "GET",
    path: "/templates/:TemplateArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetTemplateRequest.mapFields(
        FxStruct_pick(["TemplateArn"]),
      ),
    },
    input: Schemas_GetTemplateRequest,
    output: Schemas_GetTemplateResponseContent,
    errors: [
      pcaConnectorAdErrorAccessDeniedException,
      pcaConnectorAdErrorInternalServerException,
      pcaConnectorAdErrorResourceNotFoundException,
      pcaConnectorAdErrorThrottlingException,
      pcaConnectorAdErrorValidationException,
    ],
  }) as const;

const getTemplateGroupAccessControlEntryOperation = () =>
  ({
    name: "GetTemplateGroupAccessControlEntry",
    method: "GET",
    path: "/templates/:TemplateArn/accessControlEntries/:GroupSecurityIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetTemplateGroupAccessControlEntryRequest.mapFields(
        FxStruct_pick(["TemplateArn", "GroupSecurityIdentifier"]),
      ),
    },
    input: Schemas_GetTemplateGroupAccessControlEntryRequest,
    output: Schemas_GetTemplateGroupAccessControlEntryResponseContent,
    errors: [
      pcaConnectorAdErrorAccessDeniedException,
      pcaConnectorAdErrorInternalServerException,
      pcaConnectorAdErrorResourceNotFoundException,
      pcaConnectorAdErrorThrottlingException,
      pcaConnectorAdErrorValidationException,
    ],
  }) as const;

const listConnectorsOperation = () =>
  ({
    name: "ListConnectors",
    method: "GET",
    path: "/connectors",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListConnectorsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListConnectorsRequest,
    output: Schemas_ListConnectorsResponseContent,
    errors: [
      pcaConnectorAdErrorAccessDeniedException,
      pcaConnectorAdErrorInternalServerException,
      pcaConnectorAdErrorThrottlingException,
      pcaConnectorAdErrorValidationException,
    ],
  }) as const;

const listDirectoryRegistrationsOperation = () =>
  ({
    name: "ListDirectoryRegistrations",
    method: "GET",
    path: "/directoryRegistrations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListDirectoryRegistrationsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListDirectoryRegistrationsRequest,
    output: Schemas_ListDirectoryRegistrationsResponseContent,
    errors: [
      pcaConnectorAdErrorAccessDeniedException,
      pcaConnectorAdErrorInternalServerException,
      pcaConnectorAdErrorThrottlingException,
      pcaConnectorAdErrorValidationException,
    ],
  }) as const;

const listServicePrincipalNamesOperation = () =>
  ({
    name: "ListServicePrincipalNames",
    method: "GET",
    path: "/directoryRegistrations/:DirectoryRegistrationArn/servicePrincipalNames",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListServicePrincipalNamesRequest.mapFields(
        FxStruct_pick(["DirectoryRegistrationArn"]),
      ),
      query: Schemas_ListServicePrincipalNamesRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListServicePrincipalNamesRequest,
    output: Schemas_ListServicePrincipalNamesResponseContent,
    errors: [
      pcaConnectorAdErrorAccessDeniedException,
      pcaConnectorAdErrorInternalServerException,
      pcaConnectorAdErrorResourceNotFoundException,
      pcaConnectorAdErrorThrottlingException,
      pcaConnectorAdErrorValidationException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/tags/:ResourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListTagsForResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponseContent,
    errors: [
      pcaConnectorAdErrorAccessDeniedException,
      pcaConnectorAdErrorInternalServerException,
      pcaConnectorAdErrorResourceNotFoundException,
      pcaConnectorAdErrorThrottlingException,
      pcaConnectorAdErrorValidationException,
    ],
  }) as const;

const listTemplateGroupAccessControlEntriesOperation = () =>
  ({
    name: "ListTemplateGroupAccessControlEntries",
    method: "GET",
    path: "/templates/:TemplateArn/accessControlEntries",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListTemplateGroupAccessControlEntriesRequest.mapFields(
        FxStruct_pick(["TemplateArn"]),
      ),
      query: Schemas_ListTemplateGroupAccessControlEntriesRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListTemplateGroupAccessControlEntriesRequest,
    output: Schemas_ListTemplateGroupAccessControlEntriesResponseContent,
    errors: [
      pcaConnectorAdErrorAccessDeniedException,
      pcaConnectorAdErrorInternalServerException,
      pcaConnectorAdErrorResourceNotFoundException,
      pcaConnectorAdErrorThrottlingException,
      pcaConnectorAdErrorValidationException,
    ],
  }) as const;

const listTemplatesOperation = () =>
  ({
    name: "ListTemplates",
    method: "GET",
    path: "/templates",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListTemplatesRequest.mapFields(
        FxStruct_pick(["ConnectorArn", "NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListTemplatesRequest,
    output: Schemas_ListTemplatesResponseContent,
    errors: [
      pcaConnectorAdErrorAccessDeniedException,
      pcaConnectorAdErrorInternalServerException,
      pcaConnectorAdErrorResourceNotFoundException,
      pcaConnectorAdErrorThrottlingException,
      pcaConnectorAdErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tags/:ResourceArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
      payload: Schemas_TagResourceRequest.mapFields(FxStruct_pick(["Tags"])),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      pcaConnectorAdErrorAccessDeniedException,
      pcaConnectorAdErrorInternalServerException,
      pcaConnectorAdErrorResourceNotFoundException,
      pcaConnectorAdErrorThrottlingException,
      pcaConnectorAdErrorValidationException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/tags/:ResourceArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
      query: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["TagKeys"]),
      ).pipe(
        FxSchema_encodeKeys({
          TagKeys: "tagKeys",
        }),
      ),
    },
    input: Schemas_UntagResourceRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      pcaConnectorAdErrorAccessDeniedException,
      pcaConnectorAdErrorInternalServerException,
      pcaConnectorAdErrorResourceNotFoundException,
      pcaConnectorAdErrorThrottlingException,
      pcaConnectorAdErrorValidationException,
    ],
  }) as const;

const updateTemplateOperation = () =>
  ({
    name: "UpdateTemplate",
    method: "PATCH",
    path: "/templates/:TemplateArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateTemplateRequest.mapFields(
        FxStruct_pick(["TemplateArn"]),
      ),
      payload: Schemas_UpdateTemplateRequest.mapFields(
        FxStruct_pick(["Definition", "ReenrollAllCertificateHolders"]),
      ),
    },
    input: Schemas_UpdateTemplateRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      pcaConnectorAdErrorAccessDeniedException,
      pcaConnectorAdErrorConflictException,
      pcaConnectorAdErrorInternalServerException,
      pcaConnectorAdErrorResourceNotFoundException,
      pcaConnectorAdErrorThrottlingException,
      pcaConnectorAdErrorValidationException,
    ],
  }) as const;

const updateTemplateGroupAccessControlEntryOperation = () =>
  ({
    name: "UpdateTemplateGroupAccessControlEntry",
    method: "PATCH",
    path: "/templates/:TemplateArn/accessControlEntries/:GroupSecurityIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateTemplateGroupAccessControlEntryRequest.mapFields(
        FxStruct_pick(["TemplateArn", "GroupSecurityIdentifier"]),
      ),
      payload: Schemas_UpdateTemplateGroupAccessControlEntryRequest.mapFields(
        FxStruct_pick(["AccessRights", "GroupDisplayName"]),
      ),
    },
    input: Schemas_UpdateTemplateGroupAccessControlEntryRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      pcaConnectorAdErrorAccessDeniedException,
      pcaConnectorAdErrorConflictException,
      pcaConnectorAdErrorInternalServerException,
      pcaConnectorAdErrorResourceNotFoundException,
      pcaConnectorAdErrorThrottlingException,
      pcaConnectorAdErrorValidationException,
    ],
  }) as const;

/** Creates a connector between Amazon Web Services Private CA and an Active Directory. You must specify the private CA, directory ID, and security groups. */
export const makeCreateConnector = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pcaConnectorAdService)(createConnectorOperation()),
  );

/** Creates a directory registration that authorizes communication between Amazon Web Services Private CA and an Active Directory */
export const makeCreateDirectoryRegistration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pcaConnectorAdService)(
      createDirectoryRegistrationOperation(),
    ),
  );

/** Creates a service principal name (SPN) for the service account in Active Directory. Kerberos authentication uses SPNs to associate a service instance with a service sign-in account. Success means AWS accepted the request. */
export const makeCreateServicePrincipalName = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pcaConnectorAdService)(
      createServicePrincipalNameOperation(),
    ),
  );

/** Creates an Active Directory compatible certificate template. The connectors issues certificates using these templates based on the requester’s Active Directory group membership. */
export const makeCreateTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pcaConnectorAdService)(createTemplateOperation()),
  );

/** Create a group access control entry. Allow or deny Active Directory groups from enrolling and/or autoenrolling with the template based on the group security identifiers (SIDs). Success means AWS accepted the request. */
export const makeCreateTemplateGroupAccessControlEntry = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pcaConnectorAdService)(
      createTemplateGroupAccessControlEntryOperation(),
    ),
  );

/** Deletes a connector for Active Directory. You must provide the Amazon Resource Name (ARN) of the connector that you want to delete. You can find the ARN by calling the https://docs.aws.amazon.com/pca-connector-ad/latest/APIReference/API_ListConnectors action. Deleting a connector does not deregister your directory with Amazon Web Services Private CA. You can deregister your directory by calling the https://docs.aws.amazon.com/pca-connector-ad/latest/APIReference/API_DeleteDirectoryRegistration action. Success means AWS accepted the request. */
export const makeDeleteConnector = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pcaConnectorAdService)(deleteConnectorOperation()),
  );

/** Deletes a directory registration. Deleting a directory registration deauthorizes Amazon Web Services Private CA with the directory. Success means AWS accepted the request. */
export const makeDeleteDirectoryRegistration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pcaConnectorAdService)(
      deleteDirectoryRegistrationOperation(),
    ),
  );

/** Deletes the service principal name (SPN) used by a connector to authenticate with your Active Directory. Success means AWS accepted the request. */
export const makeDeleteServicePrincipalName = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pcaConnectorAdService)(
      deleteServicePrincipalNameOperation(),
    ),
  );

/** Deletes a template. Certificates issued using the template are still valid until they are revoked or expired. Success means AWS accepted the request. */
export const makeDeleteTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pcaConnectorAdService)(deleteTemplateOperation()),
  );

/** Deletes a group access control entry. Success means AWS accepted the request. */
export const makeDeleteTemplateGroupAccessControlEntry = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pcaConnectorAdService)(
      deleteTemplateGroupAccessControlEntryOperation(),
    ),
  );

/** Lists information about your connector. You specify the connector on input by its ARN (Amazon Resource Name). */
export const makeGetConnector = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pcaConnectorAdService)(getConnectorOperation()),
  );

/** A structure that contains information about your directory registration. */
export const makeGetDirectoryRegistration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pcaConnectorAdService)(
      getDirectoryRegistrationOperation(),
    ),
  );

/** Lists the service principal name that the connector uses to authenticate with Active Directory. */
export const makeGetServicePrincipalName = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pcaConnectorAdService)(
      getServicePrincipalNameOperation(),
    ),
  );

/** Retrieves a certificate template that the connector uses to issue certificates from a private CA. */
export const makeGetTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pcaConnectorAdService)(getTemplateOperation()),
  );

/** Retrieves the group access control entries for a template. */
export const makeGetTemplateGroupAccessControlEntry = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pcaConnectorAdService)(
      getTemplateGroupAccessControlEntryOperation(),
    ),
  );

/** Lists the connectors that you created by using the https://docs.aws.amazon.com/pca-connector-ad/latest/APIReference/API_CreateConnector action. This call returns one page. Use listConnectorsPages to read subsequent pages. */
export const makeListConnectors = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pcaConnectorAdService)(listConnectorsOperation()),
  );

/** Lists the directory registrations that you created by using the https://docs.aws.amazon.com/pca-connector-ad/latest/APIReference/API_CreateDirectoryRegistration action. This call returns one page. Use listDirectoryRegistrationsPages to read subsequent pages. */
export const makeListDirectoryRegistrations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pcaConnectorAdService)(
      listDirectoryRegistrationsOperation(),
    ),
  );

/** Lists the service principal names that the connector uses to authenticate with Active Directory. This call returns one page. Use listServicePrincipalNamesPages to read subsequent pages. */
export const makeListServicePrincipalNames = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pcaConnectorAdService)(
      listServicePrincipalNamesOperation(),
    ),
  );

/** Lists the tags, if any, that are associated with your resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pcaConnectorAdService)(listTagsForResourceOperation()),
  );

/** Lists group access control entries you created. This call returns one page. Use listTemplateGroupAccessControlEntriesPages to read subsequent pages. */
export const makeListTemplateGroupAccessControlEntries = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pcaConnectorAdService)(
      listTemplateGroupAccessControlEntriesOperation(),
    ),
  );

/** Lists the templates, if any, that are associated with a connector. This call returns one page. Use listTemplatesPages to read subsequent pages. */
export const makeListTemplates = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pcaConnectorAdService)(listTemplatesOperation()),
  );

/** Adds one or more tags to your resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pcaConnectorAdService)(tagResourceOperation()),
  );

/** Removes one or more tags from your resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pcaConnectorAdService)(untagResourceOperation()),
  );

/** Update template configuration to define the information included in certificates. Success means AWS accepted the request. */
export const makeUpdateTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pcaConnectorAdService)(updateTemplateOperation()),
  );

/** Update a group access control entry you created using CreateTemplateGroupAccessControlEntry. Success means AWS accepted the request. */
export const makeUpdateTemplateGroupAccessControlEntry = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pcaConnectorAdService)(
      updateTemplateGroupAccessControlEntryOperation(),
    ),
  );

/** The makePcaConnectorAdClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makePcaConnectorAdClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(pcaConnectorAdService);
    const bindOperationPages = aws.bindOperationPages(pcaConnectorAdService);
    const listConnectorsOperationDefinition = listConnectorsOperation();
    const listDirectoryRegistrationsOperationDefinition =
      listDirectoryRegistrationsOperation();
    const listServicePrincipalNamesOperationDefinition =
      listServicePrincipalNamesOperation();
    const listTemplateGroupAccessControlEntriesOperationDefinition =
      listTemplateGroupAccessControlEntriesOperation();
    const listTemplatesOperationDefinition = listTemplatesOperation();
    return {
      /** Creates a connector between Amazon Web Services Private CA and an Active Directory. You must specify the private CA, directory ID, and security groups. */
      createConnector: bindOperation(createConnectorOperation()),
      /** Creates a directory registration that authorizes communication between Amazon Web Services Private CA and an Active Directory */
      createDirectoryRegistration: bindOperation(
        createDirectoryRegistrationOperation(),
      ),
      /** Creates a service principal name (SPN) for the service account in Active Directory. Kerberos authentication uses SPNs to associate a service instance with a service sign-in account. Success means AWS accepted the request. */
      createServicePrincipalName: bindOperation(
        createServicePrincipalNameOperation(),
      ),
      /** Creates an Active Directory compatible certificate template. The connectors issues certificates using these templates based on the requester’s Active Directory group membership. */
      createTemplate: bindOperation(createTemplateOperation()),
      /** Create a group access control entry. Allow or deny Active Directory groups from enrolling and/or autoenrolling with the template based on the group security identifiers (SIDs). Success means AWS accepted the request. */
      createTemplateGroupAccessControlEntry: bindOperation(
        createTemplateGroupAccessControlEntryOperation(),
      ),
      /** Deletes a connector for Active Directory. You must provide the Amazon Resource Name (ARN) of the connector that you want to delete. You can find the ARN by calling the https://docs.aws.amazon.com/pca-connector-ad/latest/APIReference/API_ListConnectors action. Deleting a connector does not deregister your directory with Amazon Web Services Private CA. You can deregister your directory by calling the https://docs.aws.amazon.com/pca-connector-ad/latest/APIReference/API_DeleteDirectoryRegistration action. Success means AWS accepted the request. */
      deleteConnector: bindOperation(deleteConnectorOperation()),
      /** Deletes a directory registration. Deleting a directory registration deauthorizes Amazon Web Services Private CA with the directory. Success means AWS accepted the request. */
      deleteDirectoryRegistration: bindOperation(
        deleteDirectoryRegistrationOperation(),
      ),
      /** Deletes the service principal name (SPN) used by a connector to authenticate with your Active Directory. Success means AWS accepted the request. */
      deleteServicePrincipalName: bindOperation(
        deleteServicePrincipalNameOperation(),
      ),
      /** Deletes a template. Certificates issued using the template are still valid until they are revoked or expired. Success means AWS accepted the request. */
      deleteTemplate: bindOperation(deleteTemplateOperation()),
      /** Deletes a group access control entry. Success means AWS accepted the request. */
      deleteTemplateGroupAccessControlEntry: bindOperation(
        deleteTemplateGroupAccessControlEntryOperation(),
      ),
      /** Lists information about your connector. You specify the connector on input by its ARN (Amazon Resource Name). */
      getConnector: bindOperation(getConnectorOperation()),
      /** A structure that contains information about your directory registration. */
      getDirectoryRegistration: bindOperation(
        getDirectoryRegistrationOperation(),
      ),
      /** Lists the service principal name that the connector uses to authenticate with Active Directory. */
      getServicePrincipalName: bindOperation(
        getServicePrincipalNameOperation(),
      ),
      /** Retrieves a certificate template that the connector uses to issue certificates from a private CA. */
      getTemplate: bindOperation(getTemplateOperation()),
      /** Retrieves the group access control entries for a template. */
      getTemplateGroupAccessControlEntry: bindOperation(
        getTemplateGroupAccessControlEntryOperation(),
      ),
      /** Lists the connectors that you created by using the https://docs.aws.amazon.com/pca-connector-ad/latest/APIReference/API_CreateConnector action. This call returns one page. Use listConnectorsPages to read subsequent pages. */
      listConnectors: bindOperation(listConnectorsOperationDefinition),
      /** Lists the directory registrations that you created by using the https://docs.aws.amazon.com/pca-connector-ad/latest/APIReference/API_CreateDirectoryRegistration action. This call returns one page. Use listDirectoryRegistrationsPages to read subsequent pages. */
      listDirectoryRegistrations: bindOperation(
        listDirectoryRegistrationsOperationDefinition,
      ),
      /** Lists the service principal names that the connector uses to authenticate with Active Directory. This call returns one page. Use listServicePrincipalNamesPages to read subsequent pages. */
      listServicePrincipalNames: bindOperation(
        listServicePrincipalNamesOperationDefinition,
      ),
      /** Lists the tags, if any, that are associated with your resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Lists group access control entries you created. This call returns one page. Use listTemplateGroupAccessControlEntriesPages to read subsequent pages. */
      listTemplateGroupAccessControlEntries: bindOperation(
        listTemplateGroupAccessControlEntriesOperationDefinition,
      ),
      /** Lists the templates, if any, that are associated with a connector. This call returns one page. Use listTemplatesPages to read subsequent pages. */
      listTemplates: bindOperation(listTemplatesOperationDefinition),
      /** Adds one or more tags to your resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes one or more tags from your resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Update template configuration to define the information included in certificates. Success means AWS accepted the request. */
      updateTemplate: bindOperation(updateTemplateOperation()),
      /** Update a group access control entry you created using CreateTemplateGroupAccessControlEntry. Success means AWS accepted the request. */
      updateTemplateGroupAccessControlEntry: bindOperation(
        updateTemplateGroupAccessControlEntryOperation(),
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listConnectorsPages: bindOperationPages(
        listConnectorsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDirectoryRegistrationsPages: bindOperationPages(
        listDirectoryRegistrationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listServicePrincipalNamesPages: bindOperationPages(
        listServicePrincipalNamesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTemplateGroupAccessControlEntriesPages: bindOperationPages(
        listTemplateGroupAccessControlEntriesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTemplatesPages: bindOperationPages(listTemplatesOperationDefinition),
    };
  },
);
