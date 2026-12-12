import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { Empty as HttpApiSchema_Empty } from "effect/http-api/HttpApiSchema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AssociateAttributeGroupRequest as Schemas_AssociateAttributeGroupRequest,
  AssociateAttributeGroupResponseContent as Schemas_AssociateAttributeGroupResponseContent,
  AssociateResourceRequest as Schemas_AssociateResourceRequest,
  AssociateResourceResponseContent as Schemas_AssociateResourceResponseContent,
  ConflictException as Schemas_ConflictException,
  CreateApplicationRequest as Schemas_CreateApplicationRequest,
  CreateApplicationResponseContent as Schemas_CreateApplicationResponseContent,
  CreateAttributeGroupRequest as Schemas_CreateAttributeGroupRequest,
  CreateAttributeGroupResponseContent as Schemas_CreateAttributeGroupResponseContent,
  DeleteApplicationRequest as Schemas_DeleteApplicationRequest,
  DeleteApplicationResponseContent as Schemas_DeleteApplicationResponseContent,
  DeleteAttributeGroupRequest as Schemas_DeleteAttributeGroupRequest,
  DeleteAttributeGroupResponseContent as Schemas_DeleteAttributeGroupResponseContent,
  DisassociateAttributeGroupRequest as Schemas_DisassociateAttributeGroupRequest,
  DisassociateAttributeGroupResponseContent as Schemas_DisassociateAttributeGroupResponseContent,
  DisassociateResourceRequest as Schemas_DisassociateResourceRequest,
  DisassociateResourceResponseContent as Schemas_DisassociateResourceResponseContent,
  GetApplicationRequest as Schemas_GetApplicationRequest,
  GetApplicationResponseContent as Schemas_GetApplicationResponseContent,
  GetAssociatedResourceRequest as Schemas_GetAssociatedResourceRequest,
  GetAssociatedResourceResponseContent as Schemas_GetAssociatedResourceResponseContent,
  GetAttributeGroupRequest as Schemas_GetAttributeGroupRequest,
  GetAttributeGroupResponseContent as Schemas_GetAttributeGroupResponseContent,
  GetConfigurationResponseContent as Schemas_GetConfigurationResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListApplicationsRequest as Schemas_ListApplicationsRequest,
  ListApplicationsResponseContent as Schemas_ListApplicationsResponseContent,
  ListAssociatedAttributeGroupsRequest as Schemas_ListAssociatedAttributeGroupsRequest,
  ListAssociatedAttributeGroupsResponseContent as Schemas_ListAssociatedAttributeGroupsResponseContent,
  ListAssociatedResourcesRequest as Schemas_ListAssociatedResourcesRequest,
  ListAssociatedResourcesResponseContent as Schemas_ListAssociatedResourcesResponseContent,
  ListAttributeGroupsForApplicationRequest as Schemas_ListAttributeGroupsForApplicationRequest,
  ListAttributeGroupsForApplicationResponseContent as Schemas_ListAttributeGroupsForApplicationResponseContent,
  ListAttributeGroupsRequest as Schemas_ListAttributeGroupsRequest,
  ListAttributeGroupsResponseContent as Schemas_ListAttributeGroupsResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  PutConfigurationRequest as Schemas_PutConfigurationRequest,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  SyncResourceRequest as Schemas_SyncResourceRequest,
  SyncResourceResponseContent as Schemas_SyncResourceResponseContent,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  Unit as Schemas_Unit,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateApplicationRequest as Schemas_UpdateApplicationRequest,
  UpdateApplicationResponseContent as Schemas_UpdateApplicationResponseContent,
  UpdateAttributeGroupRequest as Schemas_UpdateAttributeGroupRequest,
  UpdateAttributeGroupResponseContent as Schemas_UpdateAttributeGroupResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const serviceCatalogAppRegistryService: AwsServiceDefinition = {
  service: "com.amazonaws.servicecatalogappregistry#AWS242AppRegistry",
  version: "2020-06-24",
  protocol: "restJson1",
  signingName: "servicecatalog",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://servicecatalog-appregistry.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://servicecatalog-appregistry.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://servicecatalog-appregistry.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://servicecatalog-appregistry.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://servicecatalog-appregistry.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://servicecatalog-appregistry.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://servicecatalog-appregistry-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://servicecatalog-appregistry.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://servicecatalog-appregistry-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://servicecatalog-appregistry-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://servicecatalog-appregistry-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://servicecatalog-appregistry-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://servicecatalog-appregistry-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://servicecatalog-appregistry.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://servicecatalog-appregistry.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://servicecatalog-appregistry.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://servicecatalog-appregistry.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://servicecatalog-appregistry.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://servicecatalog-appregistry.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://servicecatalog-appregistry-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://servicecatalog-appregistry-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://servicecatalog-appregistry-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://servicecatalog-appregistry-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://servicecatalog-appregistry-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://servicecatalog-appregistry-fips.{region}.api.amazonwebservices.eu",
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

const serviceCatalogAppRegistryErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const serviceCatalogAppRegistryErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const serviceCatalogAppRegistryErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const serviceCatalogAppRegistryErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const serviceCatalogAppRegistryErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const serviceCatalogAppRegistryErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const associateAttributeGroupOperation = () =>
  ({
    name: "AssociateAttributeGroup",
    method: "PUT",
    path: "/applications/:application/attribute-groups/:attributeGroup",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_AssociateAttributeGroupRequest.mapFields(
        FxStruct_pick(["application", "attributeGroup"]),
      ),
    },
    input: Schemas_AssociateAttributeGroupRequest,
    output: Schemas_AssociateAttributeGroupResponseContent,
    errors: [
      serviceCatalogAppRegistryErrorConflictException,
      serviceCatalogAppRegistryErrorInternalServerException,
      serviceCatalogAppRegistryErrorResourceNotFoundException,
      serviceCatalogAppRegistryErrorServiceQuotaExceededException,
      serviceCatalogAppRegistryErrorValidationException,
    ],
  }) as const;

const associateResourceOperation = () =>
  ({
    name: "AssociateResource",
    method: "PUT",
    path: "/applications/:application/resources/:resourceType/:resource",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_AssociateResourceRequest.mapFields(
        FxStruct_pick(["application", "resource", "resourceType"]),
      ),
      payload: Schemas_AssociateResourceRequest.mapFields(
        FxStruct_pick(["options"]),
      ),
    },
    input: Schemas_AssociateResourceRequest,
    output: Schemas_AssociateResourceResponseContent,
    errors: [
      serviceCatalogAppRegistryErrorConflictException,
      serviceCatalogAppRegistryErrorInternalServerException,
      serviceCatalogAppRegistryErrorResourceNotFoundException,
      serviceCatalogAppRegistryErrorServiceQuotaExceededException,
      serviceCatalogAppRegistryErrorThrottlingException,
      serviceCatalogAppRegistryErrorValidationException,
    ],
  }) as const;

const createApplicationOperation = () =>
  ({
    name: "CreateApplication",
    method: "POST",
    path: "/applications",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateApplicationRequest.mapFields(
        FxStruct_pick(["clientToken", "name", "description", "tags"]),
      ),
    },
    input: Schemas_CreateApplicationRequest,
    output: Schemas_CreateApplicationResponseContent,
    errors: [
      serviceCatalogAppRegistryErrorConflictException,
      serviceCatalogAppRegistryErrorInternalServerException,
      serviceCatalogAppRegistryErrorServiceQuotaExceededException,
      serviceCatalogAppRegistryErrorThrottlingException,
      serviceCatalogAppRegistryErrorValidationException,
    ],
  }) as const;

const createAttributeGroupOperation = () =>
  ({
    name: "CreateAttributeGroup",
    method: "POST",
    path: "/attribute-groups",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateAttributeGroupRequest.mapFields(
        FxStruct_pick([
          "clientToken",
          "name",
          "description",
          "attributes",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateAttributeGroupRequest,
    output: Schemas_CreateAttributeGroupResponseContent,
    errors: [
      serviceCatalogAppRegistryErrorConflictException,
      serviceCatalogAppRegistryErrorInternalServerException,
      serviceCatalogAppRegistryErrorServiceQuotaExceededException,
      serviceCatalogAppRegistryErrorValidationException,
    ],
  }) as const;

const deleteApplicationOperation = () =>
  ({
    name: "DeleteApplication",
    method: "DELETE",
    path: "/applications/:application",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteApplicationRequest.mapFields(
        FxStruct_pick(["application"]),
      ),
    },
    input: Schemas_DeleteApplicationRequest,
    output: Schemas_DeleteApplicationResponseContent,
    errors: [
      serviceCatalogAppRegistryErrorInternalServerException,
      serviceCatalogAppRegistryErrorResourceNotFoundException,
      serviceCatalogAppRegistryErrorValidationException,
    ],
  }) as const;

const deleteAttributeGroupOperation = () =>
  ({
    name: "DeleteAttributeGroup",
    method: "DELETE",
    path: "/attribute-groups/:attributeGroup",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteAttributeGroupRequest.mapFields(
        FxStruct_pick(["attributeGroup"]),
      ),
    },
    input: Schemas_DeleteAttributeGroupRequest,
    output: Schemas_DeleteAttributeGroupResponseContent,
    errors: [
      serviceCatalogAppRegistryErrorInternalServerException,
      serviceCatalogAppRegistryErrorResourceNotFoundException,
      serviceCatalogAppRegistryErrorValidationException,
    ],
  }) as const;

const disassociateAttributeGroupOperation = () =>
  ({
    name: "DisassociateAttributeGroup",
    method: "DELETE",
    path: "/applications/:application/attribute-groups/:attributeGroup",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DisassociateAttributeGroupRequest.mapFields(
        FxStruct_pick(["application", "attributeGroup"]),
      ),
    },
    input: Schemas_DisassociateAttributeGroupRequest,
    output: Schemas_DisassociateAttributeGroupResponseContent,
    errors: [
      serviceCatalogAppRegistryErrorInternalServerException,
      serviceCatalogAppRegistryErrorResourceNotFoundException,
      serviceCatalogAppRegistryErrorValidationException,
    ],
  }) as const;

const disassociateResourceOperation = () =>
  ({
    name: "DisassociateResource",
    method: "DELETE",
    path: "/applications/:application/resources/:resourceType/:resource",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DisassociateResourceRequest.mapFields(
        FxStruct_pick(["application", "resource", "resourceType"]),
      ),
    },
    input: Schemas_DisassociateResourceRequest,
    output: Schemas_DisassociateResourceResponseContent,
    errors: [
      serviceCatalogAppRegistryErrorInternalServerException,
      serviceCatalogAppRegistryErrorResourceNotFoundException,
      serviceCatalogAppRegistryErrorThrottlingException,
      serviceCatalogAppRegistryErrorValidationException,
    ],
  }) as const;

const getApplicationOperation = () =>
  ({
    name: "GetApplication",
    method: "GET",
    path: "/applications/:application",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetApplicationRequest.mapFields(
        FxStruct_pick(["application"]),
      ),
    },
    input: Schemas_GetApplicationRequest,
    output: Schemas_GetApplicationResponseContent,
    errors: [
      serviceCatalogAppRegistryErrorConflictException,
      serviceCatalogAppRegistryErrorInternalServerException,
      serviceCatalogAppRegistryErrorResourceNotFoundException,
      serviceCatalogAppRegistryErrorValidationException,
    ],
  }) as const;

const getAssociatedResourceOperation = () =>
  ({
    name: "GetAssociatedResource",
    method: "GET",
    path: "/applications/:application/resources/:resourceType/:resource",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetAssociatedResourceRequest.mapFields(
        FxStruct_pick(["application", "resource", "resourceType"]),
      ),
      query: Schemas_GetAssociatedResourceRequest.mapFields(
        FxStruct_pick(["resourceTagStatus", "nextToken", "maxResults"]),
      ),
    },
    input: Schemas_GetAssociatedResourceRequest,
    output: Schemas_GetAssociatedResourceResponseContent,
    errors: [
      serviceCatalogAppRegistryErrorInternalServerException,
      serviceCatalogAppRegistryErrorResourceNotFoundException,
      serviceCatalogAppRegistryErrorValidationException,
    ],
  }) as const;

const getAttributeGroupOperation = () =>
  ({
    name: "GetAttributeGroup",
    method: "GET",
    path: "/attribute-groups/:attributeGroup",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetAttributeGroupRequest.mapFields(
        FxStruct_pick(["attributeGroup"]),
      ),
    },
    input: Schemas_GetAttributeGroupRequest,
    output: Schemas_GetAttributeGroupResponseContent,
    errors: [
      serviceCatalogAppRegistryErrorConflictException,
      serviceCatalogAppRegistryErrorInternalServerException,
      serviceCatalogAppRegistryErrorResourceNotFoundException,
      serviceCatalogAppRegistryErrorValidationException,
    ],
  }) as const;

const getConfigurationOperation = () =>
  ({
    name: "GetConfiguration",
    method: "GET",
    path: "/configuration",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_Unit,
    output: Schemas_GetConfigurationResponseContent,
    errors: [serviceCatalogAppRegistryErrorInternalServerException],
  }) as const;

const listApplicationsOperation = () =>
  ({
    name: "ListApplications",
    method: "GET",
    path: "/applications",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListApplicationsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListApplicationsRequest,
    output: Schemas_ListApplicationsResponseContent,
    errors: [
      serviceCatalogAppRegistryErrorInternalServerException,
      serviceCatalogAppRegistryErrorValidationException,
    ],
  }) as const;

const listAssociatedAttributeGroupsOperation = () =>
  ({
    name: "ListAssociatedAttributeGroups",
    method: "GET",
    path: "/applications/:application/attribute-groups",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListAssociatedAttributeGroupsRequest.mapFields(
        FxStruct_pick(["application"]),
      ),
      query: Schemas_ListAssociatedAttributeGroupsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListAssociatedAttributeGroupsRequest,
    output: Schemas_ListAssociatedAttributeGroupsResponseContent,
    errors: [
      serviceCatalogAppRegistryErrorInternalServerException,
      serviceCatalogAppRegistryErrorResourceNotFoundException,
      serviceCatalogAppRegistryErrorValidationException,
    ],
  }) as const;

const listAssociatedResourcesOperation = () =>
  ({
    name: "ListAssociatedResources",
    method: "GET",
    path: "/applications/:application/resources",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListAssociatedResourcesRequest.mapFields(
        FxStruct_pick(["application"]),
      ),
      query: Schemas_ListAssociatedResourcesRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListAssociatedResourcesRequest,
    output: Schemas_ListAssociatedResourcesResponseContent,
    errors: [
      serviceCatalogAppRegistryErrorInternalServerException,
      serviceCatalogAppRegistryErrorResourceNotFoundException,
      serviceCatalogAppRegistryErrorValidationException,
    ],
  }) as const;

const listAttributeGroupsOperation = () =>
  ({
    name: "ListAttributeGroups",
    method: "GET",
    path: "/attribute-groups",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListAttributeGroupsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListAttributeGroupsRequest,
    output: Schemas_ListAttributeGroupsResponseContent,
    errors: [
      serviceCatalogAppRegistryErrorInternalServerException,
      serviceCatalogAppRegistryErrorValidationException,
    ],
  }) as const;

const listAttributeGroupsForApplicationOperation = () =>
  ({
    name: "ListAttributeGroupsForApplication",
    method: "GET",
    path: "/applications/:application/attribute-group-details",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListAttributeGroupsForApplicationRequest.mapFields(
        FxStruct_pick(["application"]),
      ),
      query: Schemas_ListAttributeGroupsForApplicationRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListAttributeGroupsForApplicationRequest,
    output: Schemas_ListAttributeGroupsForApplicationResponseContent,
    errors: [
      serviceCatalogAppRegistryErrorInternalServerException,
      serviceCatalogAppRegistryErrorResourceNotFoundException,
      serviceCatalogAppRegistryErrorValidationException,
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
      params: Schemas_ListTagsForResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponseContent,
    errors: [
      serviceCatalogAppRegistryErrorInternalServerException,
      serviceCatalogAppRegistryErrorResourceNotFoundException,
      serviceCatalogAppRegistryErrorValidationException,
    ],
  }) as const;

const putConfigurationOperation = () =>
  ({
    name: "PutConfiguration",
    method: "PUT",
    path: "/configuration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_PutConfigurationRequest.mapFields(
        FxStruct_pick(["configuration"]),
      ),
    },
    input: Schemas_PutConfigurationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      serviceCatalogAppRegistryErrorConflictException,
      serviceCatalogAppRegistryErrorInternalServerException,
      serviceCatalogAppRegistryErrorValidationException,
    ],
  }) as const;

const syncResourceOperation = () =>
  ({
    name: "SyncResource",
    method: "POST",
    path: "/sync/:resourceType/:resource",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_SyncResourceRequest.mapFields(
        FxStruct_pick(["resource", "resourceType"]),
      ),
    },
    input: Schemas_SyncResourceRequest,
    output: Schemas_SyncResourceResponseContent,
    errors: [
      serviceCatalogAppRegistryErrorConflictException,
      serviceCatalogAppRegistryErrorInternalServerException,
      serviceCatalogAppRegistryErrorResourceNotFoundException,
      serviceCatalogAppRegistryErrorThrottlingException,
      serviceCatalogAppRegistryErrorValidationException,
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
      params: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      payload: Schemas_TagResourceRequest.mapFields(FxStruct_pick(["tags"])),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      serviceCatalogAppRegistryErrorInternalServerException,
      serviceCatalogAppRegistryErrorResourceNotFoundException,
      serviceCatalogAppRegistryErrorValidationException,
    ],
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
      params: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      query: Schemas_UntagResourceRequest.mapFields(FxStruct_pick(["tagKeys"])),
    },
    input: Schemas_UntagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      serviceCatalogAppRegistryErrorInternalServerException,
      serviceCatalogAppRegistryErrorResourceNotFoundException,
      serviceCatalogAppRegistryErrorValidationException,
    ],
  }) as const;

const updateApplicationOperation = () =>
  ({
    name: "UpdateApplication",
    method: "PATCH",
    path: "/applications/:application",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateApplicationRequest.mapFields(
        FxStruct_pick(["application"]),
      ),
      payload: Schemas_UpdateApplicationRequest.mapFields(
        FxStruct_pick(["name", "description"]),
      ),
    },
    input: Schemas_UpdateApplicationRequest,
    output: Schemas_UpdateApplicationResponseContent,
    errors: [
      serviceCatalogAppRegistryErrorConflictException,
      serviceCatalogAppRegistryErrorInternalServerException,
      serviceCatalogAppRegistryErrorResourceNotFoundException,
      serviceCatalogAppRegistryErrorThrottlingException,
      serviceCatalogAppRegistryErrorValidationException,
    ],
  }) as const;

const updateAttributeGroupOperation = () =>
  ({
    name: "UpdateAttributeGroup",
    method: "PATCH",
    path: "/attribute-groups/:attributeGroup",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateAttributeGroupRequest.mapFields(
        FxStruct_pick(["attributeGroup"]),
      ),
      payload: Schemas_UpdateAttributeGroupRequest.mapFields(
        FxStruct_pick(["name", "description", "attributes"]),
      ),
    },
    input: Schemas_UpdateAttributeGroupRequest,
    output: Schemas_UpdateAttributeGroupResponseContent,
    errors: [
      serviceCatalogAppRegistryErrorConflictException,
      serviceCatalogAppRegistryErrorInternalServerException,
      serviceCatalogAppRegistryErrorResourceNotFoundException,
      serviceCatalogAppRegistryErrorValidationException,
    ],
  }) as const;

/** Associates an attribute group with an application to augment the application's metadata with the group's attributes. This feature enables applications to be described with user-defined details that are machine-readable, such as third-party integrations. */
export const makeAssociateAttributeGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogAppRegistryService)(
      associateAttributeGroupOperation(),
    ),
  );

/** Associates a resource with an application. The resource can be specified by its ARN or name. The application can be specified by ARN, ID, or name. */
export const makeAssociateResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogAppRegistryService)(
      associateResourceOperation(),
    ),
  );

/** Creates a new application that is the top-level node in a hierarchy of related cloud resource abstractions. */
export const makeCreateApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogAppRegistryService)(
      createApplicationOperation(),
    ),
  );

/** Creates a new attribute group as a container for user-defined attributes. This feature enables users to have full control over their cloud application's metadata in a rich machine-readable format to facilitate integration with automated workflows and third-party tools. */
export const makeCreateAttributeGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogAppRegistryService)(
      createAttributeGroupOperation(),
    ),
  );

/** Deletes an application that is specified either by its application ID, name, or ARN. All associated attribute groups and resources must be disassociated from it before deleting an application. */
export const makeDeleteApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogAppRegistryService)(
      deleteApplicationOperation(),
    ),
  );

/** Deletes an attribute group, specified either by its attribute group ID, name, or ARN. */
export const makeDeleteAttributeGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogAppRegistryService)(
      deleteAttributeGroupOperation(),
    ),
  );

/** Disassociates an attribute group from an application to remove the extra attributes contained in the attribute group from the application's metadata. This operation reverts AssociateAttributeGroup. */
export const makeDisassociateAttributeGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogAppRegistryService)(
      disassociateAttributeGroupOperation(),
    ),
  );

/** Disassociates a resource from application. Both the resource and the application can be specified either by ID or name. */
export const makeDisassociateResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogAppRegistryService)(
      disassociateResourceOperation(),
    ),
  );

/** Retrieves metadata information about one of your applications. The application can be specified by its ARN, ID, or name (which is unique within one account in one region at a given point in time). Specify by ARN or ID in automated workflows if you want to make sure that the exact same application is returned or a ResourceNotFoundException is thrown, avoiding the ABA addressing problem. */
export const makeGetApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogAppRegistryService)(
      getApplicationOperation(),
    ),
  );

/** Gets the resource associated with the application. */
export const makeGetAssociatedResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogAppRegistryService)(
      getAssociatedResourceOperation(),
    ),
  );

/** Retrieves an attribute group by its ARN, ID, or name. The attribute group can be specified by its ARN, ID, or name. */
export const makeGetAttributeGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogAppRegistryService)(
      getAttributeGroupOperation(),
    ),
  );

/** Retrieves a TagKey configuration from an account. */
export const makeGetConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogAppRegistryService)(
      getConfigurationOperation(),
    ),
  );

/** Retrieves a list of all of your applications. Results are paginated. This call returns one page. Use listApplicationsPages to read subsequent pages. */
export const makeListApplications = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogAppRegistryService)(
      listApplicationsOperation(),
    ),
  );

/** Lists all attribute groups that are associated with specified application. Results are paginated. This call returns one page. Use listAssociatedAttributeGroupsPages to read subsequent pages. */
export const makeListAssociatedAttributeGroups = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogAppRegistryService)(
      listAssociatedAttributeGroupsOperation(),
    ),
  );

/** Lists all of the resources that are associated with the specified application. Results are paginated. This call returns one page. Use listAssociatedResourcesPages to read subsequent pages. */
export const makeListAssociatedResources = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogAppRegistryService)(
      listAssociatedResourcesOperation(),
    ),
  );

/** Lists all attribute groups which you have access to. Results are paginated. This call returns one page. Use listAttributeGroupsPages to read subsequent pages. */
export const makeListAttributeGroups = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogAppRegistryService)(
      listAttributeGroupsOperation(),
    ),
  );

/** Lists the details of all attribute groups associated with a specific application. The results display in pages. This call returns one page. Use listAttributeGroupsForApplicationPages to read subsequent pages. */
export const makeListAttributeGroupsForApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogAppRegistryService)(
      listAttributeGroupsForApplicationOperation(),
    ),
  );

/** Lists all of the tags on the resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogAppRegistryService)(
      listTagsForResourceOperation(),
    ),
  );

/** Associates a TagKey configuration to an account. Success means AWS accepted the request. */
export const makePutConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogAppRegistryService)(
      putConfigurationOperation(),
    ),
  );

/** Syncs the resource with current AppRegistry records. */
export const makeSyncResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogAppRegistryService)(
      syncResourceOperation(),
    ),
  );

/** Assigns one or more tags (key-value pairs) to the specified resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogAppRegistryService)(tagResourceOperation()),
  );

/** Removes tags from a resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogAppRegistryService)(
      untagResourceOperation(),
    ),
  );

/** Updates an existing application with new attributes. */
export const makeUpdateApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogAppRegistryService)(
      updateApplicationOperation(),
    ),
  );

/** Updates an existing attribute group with new details. */
export const makeUpdateAttributeGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceCatalogAppRegistryService)(
      updateAttributeGroupOperation(),
    ),
  );

/** The makeServiceCatalogAppRegistryClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeServiceCatalogAppRegistryClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(serviceCatalogAppRegistryService);
    const bindOperationPages = aws.bindOperationPages(
      serviceCatalogAppRegistryService,
    );
    const listApplicationsOperationDefinition = listApplicationsOperation();
    const listAssociatedAttributeGroupsOperationDefinition =
      listAssociatedAttributeGroupsOperation();
    const listAssociatedResourcesOperationDefinition =
      listAssociatedResourcesOperation();
    const listAttributeGroupsOperationDefinition =
      listAttributeGroupsOperation();
    const listAttributeGroupsForApplicationOperationDefinition =
      listAttributeGroupsForApplicationOperation();
    return {
      /** Associates an attribute group with an application to augment the application's metadata with the group's attributes. This feature enables applications to be described with user-defined details that are machine-readable, such as third-party integrations. */
      associateAttributeGroup: bindOperation(
        associateAttributeGroupOperation(),
      ),
      /** Associates a resource with an application. The resource can be specified by its ARN or name. The application can be specified by ARN, ID, or name. */
      associateResource: bindOperation(associateResourceOperation()),
      /** Creates a new application that is the top-level node in a hierarchy of related cloud resource abstractions. */
      createApplication: bindOperation(createApplicationOperation()),
      /** Creates a new attribute group as a container for user-defined attributes. This feature enables users to have full control over their cloud application's metadata in a rich machine-readable format to facilitate integration with automated workflows and third-party tools. */
      createAttributeGroup: bindOperation(createAttributeGroupOperation()),
      /** Deletes an application that is specified either by its application ID, name, or ARN. All associated attribute groups and resources must be disassociated from it before deleting an application. */
      deleteApplication: bindOperation(deleteApplicationOperation()),
      /** Deletes an attribute group, specified either by its attribute group ID, name, or ARN. */
      deleteAttributeGroup: bindOperation(deleteAttributeGroupOperation()),
      /** Disassociates an attribute group from an application to remove the extra attributes contained in the attribute group from the application's metadata. This operation reverts AssociateAttributeGroup. */
      disassociateAttributeGroup: bindOperation(
        disassociateAttributeGroupOperation(),
      ),
      /** Disassociates a resource from application. Both the resource and the application can be specified either by ID or name. */
      disassociateResource: bindOperation(disassociateResourceOperation()),
      /** Retrieves metadata information about one of your applications. The application can be specified by its ARN, ID, or name (which is unique within one account in one region at a given point in time). Specify by ARN or ID in automated workflows if you want to make sure that the exact same application is returned or a ResourceNotFoundException is thrown, avoiding the ABA addressing problem. */
      getApplication: bindOperation(getApplicationOperation()),
      /** Gets the resource associated with the application. */
      getAssociatedResource: bindOperation(getAssociatedResourceOperation()),
      /** Retrieves an attribute group by its ARN, ID, or name. The attribute group can be specified by its ARN, ID, or name. */
      getAttributeGroup: bindOperation(getAttributeGroupOperation()),
      /** Retrieves a TagKey configuration from an account. */
      getConfiguration: bindOperation(getConfigurationOperation()),
      /** Retrieves a list of all of your applications. Results are paginated. This call returns one page. Use listApplicationsPages to read subsequent pages. */
      listApplications: bindOperation(listApplicationsOperationDefinition),
      /** Lists all attribute groups that are associated with specified application. Results are paginated. This call returns one page. Use listAssociatedAttributeGroupsPages to read subsequent pages. */
      listAssociatedAttributeGroups: bindOperation(
        listAssociatedAttributeGroupsOperationDefinition,
      ),
      /** Lists all of the resources that are associated with the specified application. Results are paginated. This call returns one page. Use listAssociatedResourcesPages to read subsequent pages. */
      listAssociatedResources: bindOperation(
        listAssociatedResourcesOperationDefinition,
      ),
      /** Lists all attribute groups which you have access to. Results are paginated. This call returns one page. Use listAttributeGroupsPages to read subsequent pages. */
      listAttributeGroups: bindOperation(
        listAttributeGroupsOperationDefinition,
      ),
      /** Lists the details of all attribute groups associated with a specific application. The results display in pages. This call returns one page. Use listAttributeGroupsForApplicationPages to read subsequent pages. */
      listAttributeGroupsForApplication: bindOperation(
        listAttributeGroupsForApplicationOperationDefinition,
      ),
      /** Lists all of the tags on the resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Associates a TagKey configuration to an account. Success means AWS accepted the request. */
      putConfiguration: bindOperation(putConfigurationOperation()),
      /** Syncs the resource with current AppRegistry records. */
      syncResource: bindOperation(syncResourceOperation()),
      /** Assigns one or more tags (key-value pairs) to the specified resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes tags from a resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates an existing application with new attributes. */
      updateApplication: bindOperation(updateApplicationOperation()),
      /** Updates an existing attribute group with new details. */
      updateAttributeGroup: bindOperation(updateAttributeGroupOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listApplicationsPages: bindOperationPages(
        listApplicationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAssociatedAttributeGroupsPages: bindOperationPages(
        listAssociatedAttributeGroupsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAssociatedResourcesPages: bindOperationPages(
        listAssociatedResourcesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAttributeGroupsPages: bindOperationPages(
        listAttributeGroupsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAttributeGroupsForApplicationPages: bindOperationPages(
        listAttributeGroupsForApplicationOperationDefinition,
      ),
    };
  },
);
