import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { Empty } from "effect/http-api/HttpApiSchema";
import { encodeKeys } from "effect/Schema";
import { pick } from "effect/Struct";
import {
  AccessDeniedException,
  ConflictException,
  CreateConnectorRequest,
  CreateConnectorResponseContent,
  CreateDirectoryRegistrationRequest,
  CreateDirectoryRegistrationResponseContent,
  CreateServicePrincipalNameRequest,
  CreateTemplateGroupAccessControlEntryRequest,
  CreateTemplateRequest,
  CreateTemplateResponseContent,
  DeleteConnectorRequest,
  DeleteDirectoryRegistrationRequest,
  DeleteServicePrincipalNameRequest,
  DeleteTemplateGroupAccessControlEntryRequest,
  DeleteTemplateRequest,
  GetConnectorRequest,
  GetConnectorResponseContent,
  GetDirectoryRegistrationRequest,
  GetDirectoryRegistrationResponseContent,
  GetServicePrincipalNameRequest,
  GetServicePrincipalNameResponseContent,
  GetTemplateGroupAccessControlEntryRequest,
  GetTemplateGroupAccessControlEntryResponseContent,
  GetTemplateRequest,
  GetTemplateResponseContent,
  InternalServerException,
  ListConnectorsRequest,
  ListConnectorsResponseContent,
  ListDirectoryRegistrationsRequest,
  ListDirectoryRegistrationsResponseContent,
  ListServicePrincipalNamesRequest,
  ListServicePrincipalNamesResponseContent,
  ListTagsForResourceRequest,
  ListTagsForResourceResponseContent,
  ListTemplateGroupAccessControlEntriesRequest,
  ListTemplateGroupAccessControlEntriesResponseContent,
  ListTemplatesRequest,
  ListTemplatesResponseContent,
  ResourceNotFoundException,
  ServiceQuotaExceededException,
  TagResourceRequest,
  ThrottlingException,
  UntagResourceRequest,
  UpdateTemplateGroupAccessControlEntryRequest,
  UpdateTemplateRequest,
  ValidationException,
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
        locations: ["aws"],
        url: "https://pca-connector-ad-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://pca-connector-ad.{region}.amazonaws.com",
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
        locations: ["aws"],
        url: "https://pca-connector-ad-fips.{region}.api.aws",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://pca-connector-ad.{region}.api.aws",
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
  schema: AccessDeniedException,
};

const pcaConnectorAdErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const pcaConnectorAdErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: InternalServerException,
};

const pcaConnectorAdErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const pcaConnectorAdErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const pcaConnectorAdErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: ThrottlingException,
};

const pcaConnectorAdErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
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
      payload: CreateConnectorRequest.mapFields(
        pick([
          "CertificateAuthorityArn",
          "DirectoryId",
          "VpcInformation",
          "ClientToken",
          "Tags",
        ]),
      ),
    },
    input: CreateConnectorRequest,
    output: CreateConnectorResponseContent,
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
      payload: CreateDirectoryRegistrationRequest.mapFields(
        pick(["DirectoryId", "ClientToken", "Tags"]),
      ),
    },
    input: CreateDirectoryRegistrationRequest,
    output: CreateDirectoryRegistrationResponseContent,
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
      params: CreateServicePrincipalNameRequest.mapFields(
        pick(["ConnectorArn", "DirectoryRegistrationArn"]),
      ),
      payload: CreateServicePrincipalNameRequest.mapFields(
        pick(["ClientToken"]),
      ),
    },
    input: CreateServicePrincipalNameRequest,
    output: Empty(202),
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
      payload: CreateTemplateRequest.mapFields(
        pick(["ConnectorArn", "Definition", "ClientToken", "Tags", "Name"]),
      ),
    },
    input: CreateTemplateRequest,
    output: CreateTemplateResponseContent,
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
      params: CreateTemplateGroupAccessControlEntryRequest.mapFields(
        pick(["TemplateArn"]),
      ),
      payload: CreateTemplateGroupAccessControlEntryRequest.mapFields(
        pick([
          "AccessRights",
          "GroupDisplayName",
          "ClientToken",
          "GroupSecurityIdentifier",
        ]),
      ),
    },
    input: CreateTemplateGroupAccessControlEntryRequest,
    output: Empty(200),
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
      params: DeleteConnectorRequest.mapFields(pick(["ConnectorArn"])),
    },
    input: DeleteConnectorRequest,
    output: Empty(202),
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
      params: DeleteDirectoryRegistrationRequest.mapFields(
        pick(["DirectoryRegistrationArn"]),
      ),
    },
    input: DeleteDirectoryRegistrationRequest,
    output: Empty(202),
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
      params: DeleteServicePrincipalNameRequest.mapFields(
        pick(["ConnectorArn", "DirectoryRegistrationArn"]),
      ),
    },
    input: DeleteServicePrincipalNameRequest,
    output: Empty(202),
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
      params: DeleteTemplateRequest.mapFields(pick(["TemplateArn"])),
    },
    input: DeleteTemplateRequest,
    output: Empty(202),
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
      params: DeleteTemplateGroupAccessControlEntryRequest.mapFields(
        pick(["TemplateArn", "GroupSecurityIdentifier"]),
      ),
    },
    input: DeleteTemplateGroupAccessControlEntryRequest,
    output: Empty(200),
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
      params: GetConnectorRequest.mapFields(pick(["ConnectorArn"])),
    },
    input: GetConnectorRequest,
    output: GetConnectorResponseContent,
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
      params: GetDirectoryRegistrationRequest.mapFields(
        pick(["DirectoryRegistrationArn"]),
      ),
    },
    input: GetDirectoryRegistrationRequest,
    output: GetDirectoryRegistrationResponseContent,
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
      params: GetServicePrincipalNameRequest.mapFields(
        pick(["ConnectorArn", "DirectoryRegistrationArn"]),
      ),
    },
    input: GetServicePrincipalNameRequest,
    output: GetServicePrincipalNameResponseContent,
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
      params: GetTemplateRequest.mapFields(pick(["TemplateArn"])),
    },
    input: GetTemplateRequest,
    output: GetTemplateResponseContent,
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
      params: GetTemplateGroupAccessControlEntryRequest.mapFields(
        pick(["TemplateArn", "GroupSecurityIdentifier"]),
      ),
    },
    input: GetTemplateGroupAccessControlEntryRequest,
    output: GetTemplateGroupAccessControlEntryResponseContent,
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
      query: ListConnectorsRequest.mapFields(pick(["NextToken", "MaxResults"])),
    },
    input: ListConnectorsRequest,
    output: ListConnectorsResponseContent,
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
      query: ListDirectoryRegistrationsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ),
    },
    input: ListDirectoryRegistrationsRequest,
    output: ListDirectoryRegistrationsResponseContent,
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
      params: ListServicePrincipalNamesRequest.mapFields(
        pick(["DirectoryRegistrationArn"]),
      ),
      query: ListServicePrincipalNamesRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ),
    },
    input: ListServicePrincipalNamesRequest,
    output: ListServicePrincipalNamesResponseContent,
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
      params: ListTagsForResourceRequest.mapFields(pick(["ResourceArn"])),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponseContent,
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
      params: ListTemplateGroupAccessControlEntriesRequest.mapFields(
        pick(["TemplateArn"]),
      ),
      query: ListTemplateGroupAccessControlEntriesRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ),
    },
    input: ListTemplateGroupAccessControlEntriesRequest,
    output: ListTemplateGroupAccessControlEntriesResponseContent,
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
      query: ListTemplatesRequest.mapFields(
        pick(["ConnectorArn", "NextToken", "MaxResults"]),
      ),
    },
    input: ListTemplatesRequest,
    output: ListTemplatesResponseContent,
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
      params: TagResourceRequest.mapFields(pick(["ResourceArn"])),
      payload: TagResourceRequest.mapFields(pick(["Tags"])),
    },
    input: TagResourceRequest,
    output: Empty(204),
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
      params: UntagResourceRequest.mapFields(pick(["ResourceArn"])),
      query: UntagResourceRequest.mapFields(pick(["TagKeys"])).pipe(
        encodeKeys({
          TagKeys: "tagKeys",
        }),
      ),
    },
    input: UntagResourceRequest,
    output: Empty(204),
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
      params: UpdateTemplateRequest.mapFields(pick(["TemplateArn"])),
      payload: UpdateTemplateRequest.mapFields(
        pick(["Definition", "ReenrollAllCertificateHolders"]),
      ),
    },
    input: UpdateTemplateRequest,
    output: Empty(200),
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
      params: UpdateTemplateGroupAccessControlEntryRequest.mapFields(
        pick(["TemplateArn", "GroupSecurityIdentifier"]),
      ),
      payload: UpdateTemplateGroupAccessControlEntryRequest.mapFields(
        pick(["AccessRights", "GroupDisplayName"]),
      ),
    },
    input: UpdateTemplateGroupAccessControlEntryRequest,
    output: Empty(200),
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
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pcaConnectorAdService)(createConnectorOperation()),
  );

/** Creates a directory registration that authorizes communication between Amazon Web Services Private CA and an Active Directory */
export const makeCreateDirectoryRegistration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pcaConnectorAdService)(
      createDirectoryRegistrationOperation(),
    ),
  );

/** Creates a service principal name (SPN) for the service account in Active Directory. Kerberos authentication uses SPNs to associate a service instance with a service sign-in account. Success means AWS accepted the request. */
export const makeCreateServicePrincipalName = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pcaConnectorAdService)(
      createServicePrincipalNameOperation(),
    ),
  );

/** Creates an Active Directory compatible certificate template. The connectors issues certificates using these templates based on the requester’s Active Directory group membership. */
export const makeCreateTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pcaConnectorAdService)(createTemplateOperation()),
  );

/** Create a group access control entry. Allow or deny Active Directory groups from enrolling and/or autoenrolling with the template based on the group security identifiers (SIDs). Success means AWS accepted the request. */
export const makeCreateTemplateGroupAccessControlEntry = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pcaConnectorAdService)(
      createTemplateGroupAccessControlEntryOperation(),
    ),
  );

/** Deletes a connector for Active Directory. You must provide the Amazon Resource Name (ARN) of the connector that you want to delete. You can find the ARN by calling the https://docs.aws.amazon.com/pca-connector-ad/latest/APIReference/API_ListConnectors action. Deleting a connector does not deregister your directory with Amazon Web Services Private CA. You can deregister your directory by calling the https://docs.aws.amazon.com/pca-connector-ad/latest/APIReference/API_DeleteDirectoryRegistration action. Success means AWS accepted the request. */
export const makeDeleteConnector = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pcaConnectorAdService)(deleteConnectorOperation()),
  );

/** Deletes a directory registration. Deleting a directory registration deauthorizes Amazon Web Services Private CA with the directory. Success means AWS accepted the request. */
export const makeDeleteDirectoryRegistration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pcaConnectorAdService)(
      deleteDirectoryRegistrationOperation(),
    ),
  );

/** Deletes the service principal name (SPN) used by a connector to authenticate with your Active Directory. Success means AWS accepted the request. */
export const makeDeleteServicePrincipalName = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pcaConnectorAdService)(
      deleteServicePrincipalNameOperation(),
    ),
  );

/** Deletes a template. Certificates issued using the template are still valid until they are revoked or expired. Success means AWS accepted the request. */
export const makeDeleteTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pcaConnectorAdService)(deleteTemplateOperation()),
  );

/** Deletes a group access control entry. Success means AWS accepted the request. */
export const makeDeleteTemplateGroupAccessControlEntry = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pcaConnectorAdService)(
      deleteTemplateGroupAccessControlEntryOperation(),
    ),
  );

/** Lists information about your connector. You specify the connector on input by its ARN (Amazon Resource Name). */
export const makeGetConnector = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pcaConnectorAdService)(getConnectorOperation()),
  );

/** A structure that contains information about your directory registration. */
export const makeGetDirectoryRegistration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pcaConnectorAdService)(
      getDirectoryRegistrationOperation(),
    ),
  );

/** Lists the service principal name that the connector uses to authenticate with Active Directory. */
export const makeGetServicePrincipalName = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pcaConnectorAdService)(
      getServicePrincipalNameOperation(),
    ),
  );

/** Retrieves a certificate template that the connector uses to issue certificates from a private CA. */
export const makeGetTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pcaConnectorAdService)(getTemplateOperation()),
  );

/** Retrieves the group access control entries for a template. */
export const makeGetTemplateGroupAccessControlEntry = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pcaConnectorAdService)(
      getTemplateGroupAccessControlEntryOperation(),
    ),
  );

/** Lists the connectors that you created by using the https://docs.aws.amazon.com/pca-connector-ad/latest/APIReference/API_CreateConnector action. This call returns one page. Use listConnectorsPages to read subsequent pages. */
export const makeListConnectors = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pcaConnectorAdService)(listConnectorsOperation()),
  );

/** Lists the directory registrations that you created by using the https://docs.aws.amazon.com/pca-connector-ad/latest/APIReference/API_CreateDirectoryRegistration action. This call returns one page. Use listDirectoryRegistrationsPages to read subsequent pages. */
export const makeListDirectoryRegistrations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pcaConnectorAdService)(
      listDirectoryRegistrationsOperation(),
    ),
  );

/** Lists the service principal names that the connector uses to authenticate with Active Directory. This call returns one page. Use listServicePrincipalNamesPages to read subsequent pages. */
export const makeListServicePrincipalNames = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pcaConnectorAdService)(
      listServicePrincipalNamesOperation(),
    ),
  );

/** Lists the tags, if any, that are associated with your resource. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pcaConnectorAdService)(listTagsForResourceOperation()),
  );

/** Lists group access control entries you created. This call returns one page. Use listTemplateGroupAccessControlEntriesPages to read subsequent pages. */
export const makeListTemplateGroupAccessControlEntries = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pcaConnectorAdService)(
      listTemplateGroupAccessControlEntriesOperation(),
    ),
  );

/** Lists the templates, if any, that are associated with a connector. This call returns one page. Use listTemplatesPages to read subsequent pages. */
export const makeListTemplates = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pcaConnectorAdService)(listTemplatesOperation()),
  );

/** Adds one or more tags to your resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pcaConnectorAdService)(tagResourceOperation()),
  );

/** Removes one or more tags from your resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pcaConnectorAdService)(untagResourceOperation()),
  );

/** Update template configuration to define the information included in certificates. Success means AWS accepted the request. */
export const makeUpdateTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pcaConnectorAdService)(updateTemplateOperation()),
  );

/** Update a group access control entry you created using CreateTemplateGroupAccessControlEntry. Success means AWS accepted the request. */
export const makeUpdateTemplateGroupAccessControlEntry = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pcaConnectorAdService)(
      updateTemplateGroupAccessControlEntryOperation(),
    ),
  );

/** The makePcaConnectorAdClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makePcaConnectorAdClient = /* @__PURE__ */ map(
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
