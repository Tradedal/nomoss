import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { Empty as HttpApiSchema_Empty } from "effect/http-api/HttpApiSchema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  AssociateDefaultViewInput as Schemas_AssociateDefaultViewInput,
  AssociateDefaultViewResponseContent as Schemas_AssociateDefaultViewResponseContent,
  BatchGetViewInput as Schemas_BatchGetViewInput,
  BatchGetViewResponseContent as Schemas_BatchGetViewResponseContent,
  ConflictException as Schemas_ConflictException,
  CreateIndexInput as Schemas_CreateIndexInput,
  CreateIndexResponseContent as Schemas_CreateIndexResponseContent,
  CreateResourceExplorerSetupInput as Schemas_CreateResourceExplorerSetupInput,
  CreateResourceExplorerSetupResponseContent as Schemas_CreateResourceExplorerSetupResponseContent,
  CreateViewInput as Schemas_CreateViewInput,
  CreateViewResponseContent as Schemas_CreateViewResponseContent,
  DeleteIndexInput as Schemas_DeleteIndexInput,
  DeleteIndexResponseContent as Schemas_DeleteIndexResponseContent,
  DeleteResourceExplorerSetupInput as Schemas_DeleteResourceExplorerSetupInput,
  DeleteResourceExplorerSetupResponseContent as Schemas_DeleteResourceExplorerSetupResponseContent,
  DeleteViewInput as Schemas_DeleteViewInput,
  DeleteViewResponseContent as Schemas_DeleteViewResponseContent,
  GetAccountLevelServiceConfigurationResponseContent as Schemas_GetAccountLevelServiceConfigurationResponseContent,
  GetDefaultViewResponseContent as Schemas_GetDefaultViewResponseContent,
  GetIndexResponseContent as Schemas_GetIndexResponseContent,
  GetManagedViewInput as Schemas_GetManagedViewInput,
  GetManagedViewResponseContent as Schemas_GetManagedViewResponseContent,
  GetResourceExplorerSetupInput as Schemas_GetResourceExplorerSetupInput,
  GetResourceExplorerSetupResponseContent as Schemas_GetResourceExplorerSetupResponseContent,
  GetServiceIndexResponseContent as Schemas_GetServiceIndexResponseContent,
  GetServiceViewInput as Schemas_GetServiceViewInput,
  GetServiceViewResponseContent as Schemas_GetServiceViewResponseContent,
  GetViewInput as Schemas_GetViewInput,
  GetViewResponseContent as Schemas_GetViewResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListIndexesForMembersInput as Schemas_ListIndexesForMembersInput,
  ListIndexesForMembersResponseContent as Schemas_ListIndexesForMembersResponseContent,
  ListIndexesInput as Schemas_ListIndexesInput,
  ListIndexesResponseContent as Schemas_ListIndexesResponseContent,
  ListManagedViewsInput as Schemas_ListManagedViewsInput,
  ListManagedViewsResponseContent as Schemas_ListManagedViewsResponseContent,
  ListResourcesInput as Schemas_ListResourcesInput,
  ListResourcesResponseContent as Schemas_ListResourcesResponseContent,
  ListServiceIndexesInput as Schemas_ListServiceIndexesInput,
  ListServiceIndexesResponseContent as Schemas_ListServiceIndexesResponseContent,
  ListServiceViewsInput as Schemas_ListServiceViewsInput,
  ListServiceViewsResponseContent as Schemas_ListServiceViewsResponseContent,
  ListStreamingAccessForServicesInput as Schemas_ListStreamingAccessForServicesInput,
  ListStreamingAccessForServicesResponseContent as Schemas_ListStreamingAccessForServicesResponseContent,
  ListSupportedResourceTypesInput as Schemas_ListSupportedResourceTypesInput,
  ListSupportedResourceTypesResponseContent as Schemas_ListSupportedResourceTypesResponseContent,
  ListTagsForResourceInput as Schemas_ListTagsForResourceInput,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ListViewsInput as Schemas_ListViewsInput,
  ListViewsResponseContent as Schemas_ListViewsResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  SearchInput as Schemas_SearchInput,
  SearchResponseContent as Schemas_SearchResponseContent,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  TagResourceInput as Schemas_TagResourceInput,
  ThrottlingException as Schemas_ThrottlingException,
  UnauthorizedException as Schemas_UnauthorizedException,
  Unit as Schemas_Unit,
  UntagResourceInput as Schemas_UntagResourceInput,
  UpdateIndexTypeInput as Schemas_UpdateIndexTypeInput,
  UpdateIndexTypeResponseContent as Schemas_UpdateIndexTypeResponseContent,
  UpdateViewInput as Schemas_UpdateViewInput,
  UpdateViewResponseContent as Schemas_UpdateViewResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const resourceExplorer2Service: AwsServiceDefinition = {
  service: "com.amazonaws.resourceexplorer2#ResourceExplorer",
  version: "2022-07-28",
  protocol: "restJson1",
  signingName: "resource-explorer-2",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://resource-explorer-2.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://resource-explorer-2.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://resource-explorer-2.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://resource-explorer-2.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://resource-explorer-2.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://resource-explorer-2.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://resource-explorer-2-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://resource-explorer-2-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://resource-explorer-2-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://resource-explorer-2-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://resource-explorer-2-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://resource-explorer-2-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://resource-explorer-2.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://resource-explorer-2.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://resource-explorer-2.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://resource-explorer-2.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://resource-explorer-2.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://resource-explorer-2.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://resource-explorer-2-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://resource-explorer-2-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://resource-explorer-2-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://resource-explorer-2-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://resource-explorer-2-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://resource-explorer-2-fips.{region}.api.amazonwebservices.eu",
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

const resourceExplorer2ErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const resourceExplorer2ErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const resourceExplorer2ErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const resourceExplorer2ErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const resourceExplorer2ErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const resourceExplorer2ErrorUnauthorizedException = {
  name: "UnauthorizedException",
  retryable: null,
  schema: Schemas_UnauthorizedException,
};

const resourceExplorer2ErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const resourceExplorer2ErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const associateDefaultViewOperation = () =>
  ({
    name: "AssociateDefaultView",
    method: "POST",
    path: "/AssociateDefaultView",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_AssociateDefaultViewInput.mapFields(
        FxStruct_pick(["ViewArn"]),
      ),
    },
    input: Schemas_AssociateDefaultViewInput,
    output: Schemas_AssociateDefaultViewResponseContent,
    errors: [
      resourceExplorer2ErrorAccessDeniedException,
      resourceExplorer2ErrorInternalServerException,
      resourceExplorer2ErrorResourceNotFoundException,
      resourceExplorer2ErrorThrottlingException,
      resourceExplorer2ErrorValidationException,
    ],
  }) as const;

const batchGetViewOperation = () =>
  ({
    name: "BatchGetView",
    method: "POST",
    path: "/BatchGetView",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_BatchGetViewInput.mapFields(FxStruct_pick(["ViewArns"])),
    },
    input: Schemas_BatchGetViewInput,
    output: Schemas_BatchGetViewResponseContent,
    errors: [
      resourceExplorer2ErrorAccessDeniedException,
      resourceExplorer2ErrorInternalServerException,
      resourceExplorer2ErrorThrottlingException,
      resourceExplorer2ErrorUnauthorizedException,
      resourceExplorer2ErrorValidationException,
    ],
  }) as const;

const createIndexOperation = () =>
  ({
    name: "CreateIndex",
    method: "POST",
    path: "/CreateIndex",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateIndexInput.mapFields(
        FxStruct_pick(["ClientToken", "Tags"]),
      ),
    },
    input: Schemas_CreateIndexInput,
    output: Schemas_CreateIndexResponseContent,
    errors: [
      resourceExplorer2ErrorAccessDeniedException,
      resourceExplorer2ErrorConflictException,
      resourceExplorer2ErrorInternalServerException,
      resourceExplorer2ErrorThrottlingException,
      resourceExplorer2ErrorValidationException,
    ],
  }) as const;

const createResourceExplorerSetupOperation = () =>
  ({
    name: "CreateResourceExplorerSetup",
    method: "POST",
    path: "/CreateResourceExplorerSetup",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateResourceExplorerSetupInput.mapFields(
        FxStruct_pick(["AggregatorRegions", "RegionList", "ViewName"]),
      ),
    },
    input: Schemas_CreateResourceExplorerSetupInput,
    output: Schemas_CreateResourceExplorerSetupResponseContent,
    errors: [
      resourceExplorer2ErrorAccessDeniedException,
      resourceExplorer2ErrorConflictException,
      resourceExplorer2ErrorInternalServerException,
      resourceExplorer2ErrorThrottlingException,
      resourceExplorer2ErrorValidationException,
    ],
  }) as const;

const createViewOperation = () =>
  ({
    name: "CreateView",
    method: "POST",
    path: "/CreateView",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateViewInput.mapFields(
        FxStruct_pick([
          "Filters",
          "Scope",
          "IncludedProperties",
          "ClientToken",
          "ViewName",
          "Tags",
        ]),
      ),
    },
    input: Schemas_CreateViewInput,
    output: Schemas_CreateViewResponseContent,
    errors: [
      resourceExplorer2ErrorAccessDeniedException,
      resourceExplorer2ErrorConflictException,
      resourceExplorer2ErrorInternalServerException,
      resourceExplorer2ErrorServiceQuotaExceededException,
      resourceExplorer2ErrorThrottlingException,
      resourceExplorer2ErrorUnauthorizedException,
      resourceExplorer2ErrorValidationException,
    ],
  }) as const;

const deleteIndexOperation = () =>
  ({
    name: "DeleteIndex",
    method: "POST",
    path: "/DeleteIndex",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DeleteIndexInput.mapFields(FxStruct_pick(["Arn"])),
    },
    input: Schemas_DeleteIndexInput,
    output: Schemas_DeleteIndexResponseContent,
    errors: [
      resourceExplorer2ErrorAccessDeniedException,
      resourceExplorer2ErrorInternalServerException,
      resourceExplorer2ErrorResourceNotFoundException,
      resourceExplorer2ErrorThrottlingException,
      resourceExplorer2ErrorValidationException,
    ],
  }) as const;

const deleteResourceExplorerSetupOperation = () =>
  ({
    name: "DeleteResourceExplorerSetup",
    method: "POST",
    path: "/DeleteResourceExplorerSetup",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DeleteResourceExplorerSetupInput.mapFields(
        FxStruct_pick(["RegionList", "DeleteInAllRegions"]),
      ),
    },
    input: Schemas_DeleteResourceExplorerSetupInput,
    output: Schemas_DeleteResourceExplorerSetupResponseContent,
    errors: [
      resourceExplorer2ErrorAccessDeniedException,
      resourceExplorer2ErrorConflictException,
      resourceExplorer2ErrorInternalServerException,
      resourceExplorer2ErrorThrottlingException,
      resourceExplorer2ErrorValidationException,
    ],
  }) as const;

const deleteViewOperation = () =>
  ({
    name: "DeleteView",
    method: "POST",
    path: "/DeleteView",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DeleteViewInput.mapFields(FxStruct_pick(["ViewArn"])),
    },
    input: Schemas_DeleteViewInput,
    output: Schemas_DeleteViewResponseContent,
    errors: [
      resourceExplorer2ErrorAccessDeniedException,
      resourceExplorer2ErrorInternalServerException,
      resourceExplorer2ErrorResourceNotFoundException,
      resourceExplorer2ErrorThrottlingException,
      resourceExplorer2ErrorUnauthorizedException,
      resourceExplorer2ErrorValidationException,
    ],
  }) as const;

const disassociateDefaultViewOperation = () =>
  ({
    name: "DisassociateDefaultView",
    method: "POST",
    path: "/DisassociateDefaultView",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_Unit,
    output: HttpApiSchema_Empty(200),
    errors: [
      resourceExplorer2ErrorAccessDeniedException,
      resourceExplorer2ErrorInternalServerException,
      resourceExplorer2ErrorResourceNotFoundException,
      resourceExplorer2ErrorThrottlingException,
      resourceExplorer2ErrorValidationException,
    ],
  }) as const;

const getAccountLevelServiceConfigurationOperation = () =>
  ({
    name: "GetAccountLevelServiceConfiguration",
    method: "POST",
    path: "/GetAccountLevelServiceConfiguration",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_Unit,
    output: Schemas_GetAccountLevelServiceConfigurationResponseContent,
    errors: [
      resourceExplorer2ErrorAccessDeniedException,
      resourceExplorer2ErrorInternalServerException,
      resourceExplorer2ErrorResourceNotFoundException,
      resourceExplorer2ErrorThrottlingException,
    ],
  }) as const;

const getDefaultViewOperation = () =>
  ({
    name: "GetDefaultView",
    method: "POST",
    path: "/GetDefaultView",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_Unit,
    output: Schemas_GetDefaultViewResponseContent,
    errors: [
      resourceExplorer2ErrorAccessDeniedException,
      resourceExplorer2ErrorInternalServerException,
      resourceExplorer2ErrorResourceNotFoundException,
      resourceExplorer2ErrorThrottlingException,
      resourceExplorer2ErrorValidationException,
    ],
  }) as const;

const getIndexOperation = () =>
  ({
    name: "GetIndex",
    method: "POST",
    path: "/GetIndex",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_Unit,
    output: Schemas_GetIndexResponseContent,
    errors: [
      resourceExplorer2ErrorAccessDeniedException,
      resourceExplorer2ErrorInternalServerException,
      resourceExplorer2ErrorResourceNotFoundException,
      resourceExplorer2ErrorThrottlingException,
      resourceExplorer2ErrorValidationException,
    ],
  }) as const;

const getManagedViewOperation = () =>
  ({
    name: "GetManagedView",
    method: "POST",
    path: "/GetManagedView",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetManagedViewInput.mapFields(
        FxStruct_pick(["ManagedViewArn"]),
      ),
    },
    input: Schemas_GetManagedViewInput,
    output: Schemas_GetManagedViewResponseContent,
    errors: [
      resourceExplorer2ErrorAccessDeniedException,
      resourceExplorer2ErrorInternalServerException,
      resourceExplorer2ErrorResourceNotFoundException,
      resourceExplorer2ErrorThrottlingException,
      resourceExplorer2ErrorUnauthorizedException,
      resourceExplorer2ErrorValidationException,
    ],
  }) as const;

const getResourceExplorerSetupOperation = () =>
  ({
    name: "GetResourceExplorerSetup",
    method: "POST",
    path: "/GetResourceExplorerSetup",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetResourceExplorerSetupInput.mapFields(
        FxStruct_pick(["TaskId", "NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_GetResourceExplorerSetupInput,
    output: Schemas_GetResourceExplorerSetupResponseContent,
    errors: [
      resourceExplorer2ErrorAccessDeniedException,
      resourceExplorer2ErrorInternalServerException,
      resourceExplorer2ErrorResourceNotFoundException,
      resourceExplorer2ErrorThrottlingException,
      resourceExplorer2ErrorValidationException,
    ],
  }) as const;

const getServiceIndexOperation = () =>
  ({
    name: "GetServiceIndex",
    method: "POST",
    path: "/GetServiceIndex",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_Unit,
    output: Schemas_GetServiceIndexResponseContent,
    errors: [
      resourceExplorer2ErrorAccessDeniedException,
      resourceExplorer2ErrorInternalServerException,
      resourceExplorer2ErrorResourceNotFoundException,
      resourceExplorer2ErrorThrottlingException,
      resourceExplorer2ErrorValidationException,
    ],
  }) as const;

const getServiceViewOperation = () =>
  ({
    name: "GetServiceView",
    method: "POST",
    path: "/GetServiceView",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetServiceViewInput.mapFields(
        FxStruct_pick(["ServiceViewArn"]),
      ),
    },
    input: Schemas_GetServiceViewInput,
    output: Schemas_GetServiceViewResponseContent,
    errors: [
      resourceExplorer2ErrorAccessDeniedException,
      resourceExplorer2ErrorInternalServerException,
      resourceExplorer2ErrorResourceNotFoundException,
      resourceExplorer2ErrorThrottlingException,
      resourceExplorer2ErrorValidationException,
    ],
  }) as const;

const getViewOperation = () =>
  ({
    name: "GetView",
    method: "POST",
    path: "/GetView",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetViewInput.mapFields(FxStruct_pick(["ViewArn"])),
    },
    input: Schemas_GetViewInput,
    output: Schemas_GetViewResponseContent,
    errors: [
      resourceExplorer2ErrorAccessDeniedException,
      resourceExplorer2ErrorInternalServerException,
      resourceExplorer2ErrorResourceNotFoundException,
      resourceExplorer2ErrorThrottlingException,
      resourceExplorer2ErrorUnauthorizedException,
      resourceExplorer2ErrorValidationException,
    ],
  }) as const;

const listIndexesOperation = () =>
  ({
    name: "ListIndexes",
    method: "POST",
    path: "/ListIndexes",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListIndexesInput.mapFields(
        FxStruct_pick(["Type", "NextToken", "MaxResults", "Regions"]),
      ),
    },
    input: Schemas_ListIndexesInput,
    output: Schemas_ListIndexesResponseContent,
    errors: [
      resourceExplorer2ErrorAccessDeniedException,
      resourceExplorer2ErrorInternalServerException,
      resourceExplorer2ErrorThrottlingException,
      resourceExplorer2ErrorValidationException,
    ],
  }) as const;

const listIndexesForMembersOperation = () =>
  ({
    name: "ListIndexesForMembers",
    method: "POST",
    path: "/ListIndexesForMembers",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListIndexesForMembersInput.mapFields(
        FxStruct_pick(["AccountIdList", "NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListIndexesForMembersInput,
    output: Schemas_ListIndexesForMembersResponseContent,
    errors: [
      resourceExplorer2ErrorAccessDeniedException,
      resourceExplorer2ErrorInternalServerException,
      resourceExplorer2ErrorThrottlingException,
      resourceExplorer2ErrorValidationException,
    ],
  }) as const;

const listManagedViewsOperation = () =>
  ({
    name: "ListManagedViews",
    method: "POST",
    path: "/ListManagedViews",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListManagedViewsInput.mapFields(
        FxStruct_pick(["NextToken", "ServicePrincipal", "MaxResults"]),
      ),
    },
    input: Schemas_ListManagedViewsInput,
    output: Schemas_ListManagedViewsResponseContent,
    errors: [
      resourceExplorer2ErrorAccessDeniedException,
      resourceExplorer2ErrorInternalServerException,
      resourceExplorer2ErrorThrottlingException,
      resourceExplorer2ErrorUnauthorizedException,
      resourceExplorer2ErrorValidationException,
    ],
  }) as const;

const listResourcesOperation = () =>
  ({
    name: "ListResources",
    method: "POST",
    path: "/ListResources",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListResourcesInput.mapFields(
        FxStruct_pick(["Filters", "ViewArn", "NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListResourcesInput,
    output: Schemas_ListResourcesResponseContent,
    errors: [
      resourceExplorer2ErrorAccessDeniedException,
      resourceExplorer2ErrorInternalServerException,
      resourceExplorer2ErrorResourceNotFoundException,
      resourceExplorer2ErrorThrottlingException,
      resourceExplorer2ErrorUnauthorizedException,
      resourceExplorer2ErrorValidationException,
    ],
  }) as const;

const listServiceIndexesOperation = () =>
  ({
    name: "ListServiceIndexes",
    method: "POST",
    path: "/ListServiceIndexes",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListServiceIndexesInput.mapFields(
        FxStruct_pick(["NextToken", "MaxResults", "Regions"]),
      ),
    },
    input: Schemas_ListServiceIndexesInput,
    output: Schemas_ListServiceIndexesResponseContent,
    errors: [
      resourceExplorer2ErrorAccessDeniedException,
      resourceExplorer2ErrorInternalServerException,
      resourceExplorer2ErrorThrottlingException,
      resourceExplorer2ErrorValidationException,
    ],
  }) as const;

const listServiceViewsOperation = () =>
  ({
    name: "ListServiceViews",
    method: "POST",
    path: "/ListServiceViews",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListServiceViewsInput.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListServiceViewsInput,
    output: Schemas_ListServiceViewsResponseContent,
    errors: [
      resourceExplorer2ErrorAccessDeniedException,
      resourceExplorer2ErrorInternalServerException,
      resourceExplorer2ErrorThrottlingException,
      resourceExplorer2ErrorValidationException,
    ],
  }) as const;

const listStreamingAccessForServicesOperation = () =>
  ({
    name: "ListStreamingAccessForServices",
    method: "POST",
    path: "/ListStreamingAccessForServices",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListStreamingAccessForServicesInput.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListStreamingAccessForServicesInput,
    output: Schemas_ListStreamingAccessForServicesResponseContent,
    errors: [
      resourceExplorer2ErrorAccessDeniedException,
      resourceExplorer2ErrorInternalServerException,
      resourceExplorer2ErrorValidationException,
    ],
  }) as const;

const listSupportedResourceTypesOperation = () =>
  ({
    name: "ListSupportedResourceTypes",
    method: "POST",
    path: "/ListSupportedResourceTypes",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListSupportedResourceTypesInput.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListSupportedResourceTypesInput,
    output: Schemas_ListSupportedResourceTypesResponseContent,
    errors: [
      resourceExplorer2ErrorAccessDeniedException,
      resourceExplorer2ErrorInternalServerException,
      resourceExplorer2ErrorThrottlingException,
      resourceExplorer2ErrorValidationException,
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
      params: Schemas_ListTagsForResourceInput.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
    },
    input: Schemas_ListTagsForResourceInput,
    output: Schemas_ListTagsForResourceResponseContent,
    errors: [
      resourceExplorer2ErrorAccessDeniedException,
      resourceExplorer2ErrorInternalServerException,
      resourceExplorer2ErrorResourceNotFoundException,
      resourceExplorer2ErrorThrottlingException,
      resourceExplorer2ErrorUnauthorizedException,
      resourceExplorer2ErrorValidationException,
    ],
  }) as const;

const listViewsOperation = () =>
  ({
    name: "ListViews",
    method: "POST",
    path: "/ListViews",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListViewsInput.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListViewsInput,
    output: Schemas_ListViewsResponseContent,
    errors: [
      resourceExplorer2ErrorAccessDeniedException,
      resourceExplorer2ErrorInternalServerException,
      resourceExplorer2ErrorThrottlingException,
      resourceExplorer2ErrorValidationException,
    ],
  }) as const;

const searchOperation = () =>
  ({
    name: "Search",
    method: "POST",
    path: "/Search",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_SearchInput.mapFields(
        FxStruct_pick(["ViewArn", "NextToken", "QueryString", "MaxResults"]),
      ),
    },
    input: Schemas_SearchInput,
    output: Schemas_SearchResponseContent,
    errors: [
      resourceExplorer2ErrorAccessDeniedException,
      resourceExplorer2ErrorInternalServerException,
      resourceExplorer2ErrorResourceNotFoundException,
      resourceExplorer2ErrorThrottlingException,
      resourceExplorer2ErrorUnauthorizedException,
      resourceExplorer2ErrorValidationException,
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
      params: Schemas_TagResourceInput.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      payload: Schemas_TagResourceInput.mapFields(FxStruct_pick(["Tags"])),
    },
    input: Schemas_TagResourceInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      resourceExplorer2ErrorAccessDeniedException,
      resourceExplorer2ErrorConflictException,
      resourceExplorer2ErrorInternalServerException,
      resourceExplorer2ErrorThrottlingException,
      resourceExplorer2ErrorUnauthorizedException,
      resourceExplorer2ErrorValidationException,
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
      params: Schemas_UntagResourceInput.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      query: Schemas_UntagResourceInput.mapFields(FxStruct_pick(["tagKeys"])),
    },
    input: Schemas_UntagResourceInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      resourceExplorer2ErrorAccessDeniedException,
      resourceExplorer2ErrorInternalServerException,
      resourceExplorer2ErrorResourceNotFoundException,
      resourceExplorer2ErrorThrottlingException,
      resourceExplorer2ErrorUnauthorizedException,
      resourceExplorer2ErrorValidationException,
    ],
  }) as const;

const updateIndexTypeOperation = () =>
  ({
    name: "UpdateIndexType",
    method: "POST",
    path: "/UpdateIndexType",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateIndexTypeInput.mapFields(
        FxStruct_pick(["Type", "Arn"]),
      ),
    },
    input: Schemas_UpdateIndexTypeInput,
    output: Schemas_UpdateIndexTypeResponseContent,
    errors: [
      resourceExplorer2ErrorAccessDeniedException,
      resourceExplorer2ErrorConflictException,
      resourceExplorer2ErrorInternalServerException,
      resourceExplorer2ErrorResourceNotFoundException,
      resourceExplorer2ErrorServiceQuotaExceededException,
      resourceExplorer2ErrorThrottlingException,
      resourceExplorer2ErrorValidationException,
    ],
  }) as const;

const updateViewOperation = () =>
  ({
    name: "UpdateView",
    method: "POST",
    path: "/UpdateView",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateViewInput.mapFields(
        FxStruct_pick(["Filters", "ViewArn", "IncludedProperties"]),
      ),
    },
    input: Schemas_UpdateViewInput,
    output: Schemas_UpdateViewResponseContent,
    errors: [
      resourceExplorer2ErrorAccessDeniedException,
      resourceExplorer2ErrorInternalServerException,
      resourceExplorer2ErrorServiceQuotaExceededException,
      resourceExplorer2ErrorThrottlingException,
      resourceExplorer2ErrorUnauthorizedException,
      resourceExplorer2ErrorValidationException,
    ],
  }) as const;

/** Sets the specified view as the default for the Amazon Web Services Region in which you call this operation. When a user performs a Search that doesn't explicitly specify which view to use, then Amazon Web Services Resource Explorer automatically chooses this default view for searches performed in this Amazon Web Services Region. */
export const makeAssociateDefaultView = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resourceExplorer2Service)(
      associateDefaultViewOperation(),
    ),
  );

/** Retrieves details about a list of views. */
export const makeBatchGetView = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resourceExplorer2Service)(batchGetViewOperation()),
  );

/** Turns on Amazon Web Services Resource Explorer in the Amazon Web Services Region in which you called this operation by creating an index. Resource Explorer begins discovering the resources in this Region and stores the details about the resources in the index so that they can be queried by using the Search operation. You can create only one index in a Region. */
export const makeCreateIndex = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resourceExplorer2Service)(createIndexOperation()),
  );

/** Creates a Resource Explorer setup configuration across multiple Amazon Web Services Regions. This operation sets up indexes and views in the specified Regions. This operation can also be used to set an aggregator Region for cross-Region resource search. */
export const makeCreateResourceExplorerSetup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resourceExplorer2Service)(
      createResourceExplorerSetupOperation(),
    ),
  );

/** Creates a view that users can query by using the Search operation. Results from queries that you make using this view include only resources that match the view's Filters. For more information about Amazon Web Services Resource Explorer views, see Managing views in the Amazon Web Services Resource Explorer User Guide. */
export const makeCreateView = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resourceExplorer2Service)(createViewOperation()),
  );

/** Deletes the specified index and turns off Amazon Web Services Resource Explorer in the specified Amazon Web Services Region. When you delete an index, Resource Explorer stops discovering and indexing resources in that Region. Resource Explorer also deletes all views in that Region. These actions occur as asynchronous background tasks. You can check to see when the actions are complete by using the GetIndex operation and checking the Status response value. */
export const makeDeleteIndex = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resourceExplorer2Service)(deleteIndexOperation()),
  );

/** Deletes a Resource Explorer setup configuration. This operation removes indexes and views from the specified Regions or all Regions where Resource Explorer is configured. */
export const makeDeleteResourceExplorerSetup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resourceExplorer2Service)(
      deleteResourceExplorerSetupOperation(),
    ),
  );

/** Deletes the specified view. */
export const makeDeleteView = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resourceExplorer2Service)(deleteViewOperation()),
  );

/** After you call this operation, the affected Amazon Web Services Region no longer has a default view. All Search operations in that Region must explicitly specify a view or the operation fails. You can configure a new default by calling the AssociateDefaultView operation. Success means AWS accepted the request. */
export const makeDisassociateDefaultView = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resourceExplorer2Service)(
      disassociateDefaultViewOperation(),
    ),
  );

/** Retrieves the status of your account's Amazon Web Services service access, and validates the service linked role required to access the multi-account search feature. Only the management account can invoke this API call. */
export const makeGetAccountLevelServiceConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resourceExplorer2Service)(
      getAccountLevelServiceConfigurationOperation(),
    ),
  );

/** Retrieves the Amazon Resource Name (ARN) of the view that is the default for the Amazon Web Services Region in which you call this operation. You can then call GetView to retrieve the details of that view. */
export const makeGetDefaultView = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resourceExplorer2Service)(getDefaultViewOperation()),
  );

/** Retrieves details about the Amazon Web Services Resource Explorer index in the Amazon Web Services Region in which you invoked the operation. */
export const makeGetIndex = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resourceExplorer2Service)(getIndexOperation()),
  );

/** Retrieves details of the specified Amazon Web Services-managed view. */
export const makeGetManagedView = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resourceExplorer2Service)(getManagedViewOperation()),
  );

/** Retrieves the status and details of a Resource Explorer setup operation. This operation returns information about the progress of creating or deleting Resource Explorer configurations across Regions. This call returns one page. Use getResourceExplorerSetupPages to read subsequent pages. */
export const makeGetResourceExplorerSetup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resourceExplorer2Service)(
      getResourceExplorerSetupOperation(),
    ),
  );

/** Retrieves information about the Resource Explorer index in the current Amazon Web Services Region. This operation returns the ARN and type of the index if one exists. */
export const makeGetServiceIndex = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resourceExplorer2Service)(getServiceIndexOperation()),
  );

/** Retrieves details about a specific Resource Explorer service view. This operation returns the configuration and properties of the specified view. */
export const makeGetServiceView = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resourceExplorer2Service)(getServiceViewOperation()),
  );

/** Retrieves details of the specified view. */
export const makeGetView = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resourceExplorer2Service)(getViewOperation()),
  );

/** Retrieves a list of all of the indexes in Amazon Web Services Regions that are currently collecting resource information for Amazon Web Services Resource Explorer. This call returns one page. Use listIndexesPages to read subsequent pages. */
export const makeListIndexes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resourceExplorer2Service)(listIndexesOperation()),
  );

/** Retrieves a list of a member's indexes in all Amazon Web Services Regions that are currently collecting resource information for Amazon Web Services Resource Explorer. Only the management account or a delegated administrator with service access enabled can invoke this API call. This call returns one page. Use listIndexesForMembersPages to read subsequent pages. */
export const makeListIndexesForMembers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resourceExplorer2Service)(
      listIndexesForMembersOperation(),
    ),
  );

/** Lists the Amazon resource names (ARNs) of the Amazon Web Services-managed views available in the Amazon Web Services Region in which you call this operation. This call returns one page. Use listManagedViewsPages to read subsequent pages. */
export const makeListManagedViews = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resourceExplorer2Service)(listManagedViewsOperation()),
  );

/** Returns a list of resources and their details that match the specified criteria. This query must use a view. If you don’t explicitly specify a view, then Resource Explorer uses the default view for the Amazon Web Services Region in which you call this operation. This call returns one page. Use listResourcesPages to read subsequent pages. */
export const makeListResources = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resourceExplorer2Service)(listResourcesOperation()),
  );

/** Lists all Resource Explorer indexes across the specified Amazon Web Services Regions. This operation returns information about indexes including their ARNs, types, and Regions. This call returns one page. Use listServiceIndexesPages to read subsequent pages. */
export const makeListServiceIndexes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resourceExplorer2Service)(listServiceIndexesOperation()),
  );

/** Lists all Resource Explorer service views available in the current Amazon Web Services account. This operation returns the ARNs of available service views. This call returns one page. Use listServiceViewsPages to read subsequent pages. */
export const makeListServiceViews = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resourceExplorer2Service)(listServiceViewsOperation()),
  );

/** Returns a list of Amazon Web Services services that have been granted streaming access to your Resource Explorer data. Streaming access allows Amazon Web Services services to receive real-time updates about your resources as they are indexed by Resource Explorer. This call returns one page. Use listStreamingAccessForServicesPages to read subsequent pages. */
export const makeListStreamingAccessForServices = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resourceExplorer2Service)(
      listStreamingAccessForServicesOperation(),
    ),
  );

/** Retrieves a list of all resource types currently supported by Amazon Web Services Resource Explorer. This call returns one page. Use listSupportedResourceTypesPages to read subsequent pages. */
export const makeListSupportedResourceTypes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resourceExplorer2Service)(
      listSupportedResourceTypesOperation(),
    ),
  );

/** Lists the tags that are attached to the specified resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resourceExplorer2Service)(listTagsForResourceOperation()),
  );

/** Lists the Amazon resource names (ARNs) of the views available in the Amazon Web Services Region in which you call this operation. This call returns one page. Use listViewsPages to read subsequent pages. */
export const makeListViews = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resourceExplorer2Service)(listViewsOperation()),
  );

/** Searches for resources and displays details about all resources that match the specified criteria. You must specify a query string. This call returns one page. Use searchPages to read subsequent pages. */
export const makeSearch = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resourceExplorer2Service)(searchOperation()),
  );

/** Adds one or more tag key and value pairs to an Amazon Web Services Resource Explorer view or index. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resourceExplorer2Service)(tagResourceOperation()),
  );

/** Removes one or more tag key and value pairs from an Amazon Web Services Resource Explorer view or index. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resourceExplorer2Service)(untagResourceOperation()),
  );

/** Changes the type of the index from one of the following types to the other. For more information about indexes and the role they perform in Amazon Web Services Resource Explorer, see Turning on cross-Region search by creating an aggregator index in the Amazon Web Services Resource Explorer User Guide. */
export const makeUpdateIndexType = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resourceExplorer2Service)(updateIndexTypeOperation()),
  );

/** Modifies some of the details of a view. You can change the filter string and the list of included properties. You can't change the name of the view. */
export const makeUpdateView = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resourceExplorer2Service)(updateViewOperation()),
  );

/** The makeResourceExplorer2Client Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeResourceExplorer2Client = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(resourceExplorer2Service);
    const bindOperationPages = aws.bindOperationPages(resourceExplorer2Service);
    const getResourceExplorerSetupOperationDefinition =
      getResourceExplorerSetupOperation();
    const listIndexesOperationDefinition = listIndexesOperation();
    const listIndexesForMembersOperationDefinition =
      listIndexesForMembersOperation();
    const listManagedViewsOperationDefinition = listManagedViewsOperation();
    const listResourcesOperationDefinition = listResourcesOperation();
    const listServiceIndexesOperationDefinition = listServiceIndexesOperation();
    const listServiceViewsOperationDefinition = listServiceViewsOperation();
    const listStreamingAccessForServicesOperationDefinition =
      listStreamingAccessForServicesOperation();
    const listSupportedResourceTypesOperationDefinition =
      listSupportedResourceTypesOperation();
    const listViewsOperationDefinition = listViewsOperation();
    const searchOperationDefinition = searchOperation();
    return {
      /** Sets the specified view as the default for the Amazon Web Services Region in which you call this operation. When a user performs a Search that doesn't explicitly specify which view to use, then Amazon Web Services Resource Explorer automatically chooses this default view for searches performed in this Amazon Web Services Region. */
      associateDefaultView: bindOperation(associateDefaultViewOperation()),
      /** Retrieves details about a list of views. */
      batchGetView: bindOperation(batchGetViewOperation()),
      /** Turns on Amazon Web Services Resource Explorer in the Amazon Web Services Region in which you called this operation by creating an index. Resource Explorer begins discovering the resources in this Region and stores the details about the resources in the index so that they can be queried by using the Search operation. You can create only one index in a Region. */
      createIndex: bindOperation(createIndexOperation()),
      /** Creates a Resource Explorer setup configuration across multiple Amazon Web Services Regions. This operation sets up indexes and views in the specified Regions. This operation can also be used to set an aggregator Region for cross-Region resource search. */
      createResourceExplorerSetup: bindOperation(
        createResourceExplorerSetupOperation(),
      ),
      /** Creates a view that users can query by using the Search operation. Results from queries that you make using this view include only resources that match the view's Filters. For more information about Amazon Web Services Resource Explorer views, see Managing views in the Amazon Web Services Resource Explorer User Guide. */
      createView: bindOperation(createViewOperation()),
      /** Deletes the specified index and turns off Amazon Web Services Resource Explorer in the specified Amazon Web Services Region. When you delete an index, Resource Explorer stops discovering and indexing resources in that Region. Resource Explorer also deletes all views in that Region. These actions occur as asynchronous background tasks. You can check to see when the actions are complete by using the GetIndex operation and checking the Status response value. */
      deleteIndex: bindOperation(deleteIndexOperation()),
      /** Deletes a Resource Explorer setup configuration. This operation removes indexes and views from the specified Regions or all Regions where Resource Explorer is configured. */
      deleteResourceExplorerSetup: bindOperation(
        deleteResourceExplorerSetupOperation(),
      ),
      /** Deletes the specified view. */
      deleteView: bindOperation(deleteViewOperation()),
      /** After you call this operation, the affected Amazon Web Services Region no longer has a default view. All Search operations in that Region must explicitly specify a view or the operation fails. You can configure a new default by calling the AssociateDefaultView operation. Success means AWS accepted the request. */
      disassociateDefaultView: bindOperation(
        disassociateDefaultViewOperation(),
      ),
      /** Retrieves the status of your account's Amazon Web Services service access, and validates the service linked role required to access the multi-account search feature. Only the management account can invoke this API call. */
      getAccountLevelServiceConfiguration: bindOperation(
        getAccountLevelServiceConfigurationOperation(),
      ),
      /** Retrieves the Amazon Resource Name (ARN) of the view that is the default for the Amazon Web Services Region in which you call this operation. You can then call GetView to retrieve the details of that view. */
      getDefaultView: bindOperation(getDefaultViewOperation()),
      /** Retrieves details about the Amazon Web Services Resource Explorer index in the Amazon Web Services Region in which you invoked the operation. */
      getIndex: bindOperation(getIndexOperation()),
      /** Retrieves details of the specified Amazon Web Services-managed view. */
      getManagedView: bindOperation(getManagedViewOperation()),
      /** Retrieves the status and details of a Resource Explorer setup operation. This operation returns information about the progress of creating or deleting Resource Explorer configurations across Regions. This call returns one page. Use getResourceExplorerSetupPages to read subsequent pages. */
      getResourceExplorerSetup: bindOperation(
        getResourceExplorerSetupOperationDefinition,
      ),
      /** Retrieves information about the Resource Explorer index in the current Amazon Web Services Region. This operation returns the ARN and type of the index if one exists. */
      getServiceIndex: bindOperation(getServiceIndexOperation()),
      /** Retrieves details about a specific Resource Explorer service view. This operation returns the configuration and properties of the specified view. */
      getServiceView: bindOperation(getServiceViewOperation()),
      /** Retrieves details of the specified view. */
      getView: bindOperation(getViewOperation()),
      /** Retrieves a list of all of the indexes in Amazon Web Services Regions that are currently collecting resource information for Amazon Web Services Resource Explorer. This call returns one page. Use listIndexesPages to read subsequent pages. */
      listIndexes: bindOperation(listIndexesOperationDefinition),
      /** Retrieves a list of a member's indexes in all Amazon Web Services Regions that are currently collecting resource information for Amazon Web Services Resource Explorer. Only the management account or a delegated administrator with service access enabled can invoke this API call. This call returns one page. Use listIndexesForMembersPages to read subsequent pages. */
      listIndexesForMembers: bindOperation(
        listIndexesForMembersOperationDefinition,
      ),
      /** Lists the Amazon resource names (ARNs) of the Amazon Web Services-managed views available in the Amazon Web Services Region in which you call this operation. This call returns one page. Use listManagedViewsPages to read subsequent pages. */
      listManagedViews: bindOperation(listManagedViewsOperationDefinition),
      /** Returns a list of resources and their details that match the specified criteria. This query must use a view. If you don’t explicitly specify a view, then Resource Explorer uses the default view for the Amazon Web Services Region in which you call this operation. This call returns one page. Use listResourcesPages to read subsequent pages. */
      listResources: bindOperation(listResourcesOperationDefinition),
      /** Lists all Resource Explorer indexes across the specified Amazon Web Services Regions. This operation returns information about indexes including their ARNs, types, and Regions. This call returns one page. Use listServiceIndexesPages to read subsequent pages. */
      listServiceIndexes: bindOperation(listServiceIndexesOperationDefinition),
      /** Lists all Resource Explorer service views available in the current Amazon Web Services account. This operation returns the ARNs of available service views. This call returns one page. Use listServiceViewsPages to read subsequent pages. */
      listServiceViews: bindOperation(listServiceViewsOperationDefinition),
      /** Returns a list of Amazon Web Services services that have been granted streaming access to your Resource Explorer data. Streaming access allows Amazon Web Services services to receive real-time updates about your resources as they are indexed by Resource Explorer. This call returns one page. Use listStreamingAccessForServicesPages to read subsequent pages. */
      listStreamingAccessForServices: bindOperation(
        listStreamingAccessForServicesOperationDefinition,
      ),
      /** Retrieves a list of all resource types currently supported by Amazon Web Services Resource Explorer. This call returns one page. Use listSupportedResourceTypesPages to read subsequent pages. */
      listSupportedResourceTypes: bindOperation(
        listSupportedResourceTypesOperationDefinition,
      ),
      /** Lists the tags that are attached to the specified resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Lists the Amazon resource names (ARNs) of the views available in the Amazon Web Services Region in which you call this operation. This call returns one page. Use listViewsPages to read subsequent pages. */
      listViews: bindOperation(listViewsOperationDefinition),
      /** Searches for resources and displays details about all resources that match the specified criteria. You must specify a query string. This call returns one page. Use searchPages to read subsequent pages. */
      search: bindOperation(searchOperationDefinition),
      /** Adds one or more tag key and value pairs to an Amazon Web Services Resource Explorer view or index. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes one or more tag key and value pairs from an Amazon Web Services Resource Explorer view or index. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Changes the type of the index from one of the following types to the other. For more information about indexes and the role they perform in Amazon Web Services Resource Explorer, see Turning on cross-Region search by creating an aggregator index in the Amazon Web Services Resource Explorer User Guide. */
      updateIndexType: bindOperation(updateIndexTypeOperation()),
      /** Modifies some of the details of a view. You can change the filter string and the list of included properties. You can't change the name of the view. */
      updateView: bindOperation(updateViewOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getResourceExplorerSetupPages: bindOperationPages(
        getResourceExplorerSetupOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listIndexesPages: bindOperationPages(listIndexesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listIndexesForMembersPages: bindOperationPages(
        listIndexesForMembersOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listManagedViewsPages: bindOperationPages(
        listManagedViewsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listResourcesPages: bindOperationPages(listResourcesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listServiceIndexesPages: bindOperationPages(
        listServiceIndexesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listServiceViewsPages: bindOperationPages(
        listServiceViewsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listStreamingAccessForServicesPages: bindOperationPages(
        listStreamingAccessForServicesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSupportedResourceTypesPages: bindOperationPages(
        listSupportedResourceTypesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listViewsPages: bindOperationPages(listViewsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      searchPages: bindOperationPages(searchOperationDefinition),
    };
  },
);
