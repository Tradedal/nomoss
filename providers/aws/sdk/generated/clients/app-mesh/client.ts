import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { Empty as HttpApiSchema_Empty } from "effect/http-api/HttpApiSchema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  BadRequestException as Schemas_BadRequestException,
  ConflictException as Schemas_ConflictException,
  CreateGatewayRouteInput as Schemas_CreateGatewayRouteInput,
  CreateMeshInput as Schemas_CreateMeshInput,
  CreateRouteInput as Schemas_CreateRouteInput,
  CreateVirtualGatewayInput as Schemas_CreateVirtualGatewayInput,
  CreateVirtualNodeInput as Schemas_CreateVirtualNodeInput,
  CreateVirtualRouterInput as Schemas_CreateVirtualRouterInput,
  CreateVirtualServiceInput as Schemas_CreateVirtualServiceInput,
  DeleteGatewayRouteInput as Schemas_DeleteGatewayRouteInput,
  DeleteMeshInput as Schemas_DeleteMeshInput,
  DeleteRouteInput as Schemas_DeleteRouteInput,
  DeleteVirtualGatewayInput as Schemas_DeleteVirtualGatewayInput,
  DeleteVirtualNodeInput as Schemas_DeleteVirtualNodeInput,
  DeleteVirtualRouterInput as Schemas_DeleteVirtualRouterInput,
  DeleteVirtualServiceInput as Schemas_DeleteVirtualServiceInput,
  DescribeGatewayRouteInput as Schemas_DescribeGatewayRouteInput,
  DescribeMeshInput as Schemas_DescribeMeshInput,
  DescribeRouteInput as Schemas_DescribeRouteInput,
  DescribeVirtualGatewayInput as Schemas_DescribeVirtualGatewayInput,
  DescribeVirtualNodeInput as Schemas_DescribeVirtualNodeInput,
  DescribeVirtualRouterInput as Schemas_DescribeVirtualRouterInput,
  DescribeVirtualServiceInput as Schemas_DescribeVirtualServiceInput,
  ForbiddenException as Schemas_ForbiddenException,
  GatewayRouteData as Schemas_GatewayRouteData,
  InternalServerErrorException as Schemas_InternalServerErrorException,
  LimitExceededException as Schemas_LimitExceededException,
  ListGatewayRoutesInput as Schemas_ListGatewayRoutesInput,
  ListGatewayRoutesResponseContent as Schemas_ListGatewayRoutesResponseContent,
  ListMeshesInput as Schemas_ListMeshesInput,
  ListMeshesResponseContent as Schemas_ListMeshesResponseContent,
  ListRoutesInput as Schemas_ListRoutesInput,
  ListRoutesResponseContent as Schemas_ListRoutesResponseContent,
  ListTagsForResourceInput as Schemas_ListTagsForResourceInput,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ListVirtualGatewaysInput as Schemas_ListVirtualGatewaysInput,
  ListVirtualGatewaysResponseContent as Schemas_ListVirtualGatewaysResponseContent,
  ListVirtualNodesInput as Schemas_ListVirtualNodesInput,
  ListVirtualNodesResponseContent as Schemas_ListVirtualNodesResponseContent,
  ListVirtualRoutersInput as Schemas_ListVirtualRoutersInput,
  ListVirtualRoutersResponseContent as Schemas_ListVirtualRoutersResponseContent,
  ListVirtualServicesInput as Schemas_ListVirtualServicesInput,
  ListVirtualServicesResponseContent as Schemas_ListVirtualServicesResponseContent,
  MeshData as Schemas_MeshData,
  NotFoundException as Schemas_NotFoundException,
  ResourceInUseException as Schemas_ResourceInUseException,
  RouteData as Schemas_RouteData,
  ServiceUnavailableException as Schemas_ServiceUnavailableException,
  TagResourceInput as Schemas_TagResourceInput,
  TooManyRequestsException as Schemas_TooManyRequestsException,
  TooManyTagsException as Schemas_TooManyTagsException,
  UntagResourceInput as Schemas_UntagResourceInput,
  UpdateGatewayRouteInput as Schemas_UpdateGatewayRouteInput,
  UpdateMeshInput as Schemas_UpdateMeshInput,
  UpdateRouteInput as Schemas_UpdateRouteInput,
  UpdateVirtualGatewayInput as Schemas_UpdateVirtualGatewayInput,
  UpdateVirtualNodeInput as Schemas_UpdateVirtualNodeInput,
  UpdateVirtualRouterInput as Schemas_UpdateVirtualRouterInput,
  UpdateVirtualServiceInput as Schemas_UpdateVirtualServiceInput,
  VirtualGatewayData as Schemas_VirtualGatewayData,
  VirtualNodeData as Schemas_VirtualNodeData,
  VirtualRouterData as Schemas_VirtualRouterData,
  VirtualServiceData as Schemas_VirtualServiceData,
} from "./schemas.js";

export const appMeshService: AwsServiceDefinition = {
  service: "com.amazonaws.appmesh#AppMesh",
  version: "2019-01-25",
  protocol: "restJson1",
  signingName: "appmesh",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://appmesh.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://appmesh.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://appmesh.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://appmesh.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://appmesh.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://appmesh.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://appmesh-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://appmesh-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://appmesh-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://appmesh-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://appmesh-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://appmesh-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://appmesh.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://appmesh.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://appmesh.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://appmesh.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://appmesh.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://appmesh.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://appmesh-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://appmesh-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://appmesh-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://appmesh-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://appmesh-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://appmesh-fips.{region}.api.amazonwebservices.eu",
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

const appMeshErrorBadRequestException = {
  name: "BadRequestException",
  retryable: null,
  schema: Schemas_BadRequestException,
};

const appMeshErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const appMeshErrorForbiddenException = {
  name: "ForbiddenException",
  retryable: null,
  schema: Schemas_ForbiddenException,
};

const appMeshErrorInternalServerErrorException = {
  name: "InternalServerErrorException",
  retryable: {},
  schema: Schemas_InternalServerErrorException,
};

const appMeshErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: Schemas_LimitExceededException,
};

const appMeshErrorNotFoundException = {
  name: "NotFoundException",
  retryable: null,
  schema: Schemas_NotFoundException,
};

const appMeshErrorServiceUnavailableException = {
  name: "ServiceUnavailableException",
  retryable: {},
  schema: Schemas_ServiceUnavailableException,
};

const appMeshErrorTooManyRequestsException = {
  name: "TooManyRequestsException",
  retryable: {
    throttling: true,
  },
  schema: Schemas_TooManyRequestsException,
};

const appMeshErrorResourceInUseException = {
  name: "ResourceInUseException",
  retryable: null,
  schema: Schemas_ResourceInUseException,
};

const appMeshErrorTooManyTagsException = {
  name: "TooManyTagsException",
  retryable: null,
  schema: Schemas_TooManyTagsException,
};

const createGatewayRouteOperation = () =>
  ({
    name: "CreateGatewayRoute",
    method: "PUT",
    path: "/v20190125/meshes/:meshName/virtualGateway/:virtualGatewayName/gatewayRoutes",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateGatewayRouteInput.mapFields(
        FxStruct_pick(["virtualGatewayName", "meshName"]),
      ),
      query: Schemas_CreateGatewayRouteInput.mapFields(
        FxStruct_pick(["meshOwner"]),
      ),
      payload: Schemas_CreateGatewayRouteInput.mapFields(
        FxStruct_pick(["gatewayRouteName", "clientToken", "spec", "tags"]),
      ),
    },
    input: Schemas_CreateGatewayRouteInput,
    output: Schemas_GatewayRouteData,
    errors: [
      appMeshErrorBadRequestException,
      appMeshErrorConflictException,
      appMeshErrorForbiddenException,
      appMeshErrorInternalServerErrorException,
      appMeshErrorLimitExceededException,
      appMeshErrorNotFoundException,
      appMeshErrorServiceUnavailableException,
      appMeshErrorTooManyRequestsException,
    ],
  }) as const;

const createMeshOperation = () =>
  ({
    name: "CreateMesh",
    method: "PUT",
    path: "/v20190125/meshes",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateMeshInput.mapFields(
        FxStruct_pick(["clientToken", "meshName", "spec", "tags"]),
      ),
    },
    input: Schemas_CreateMeshInput,
    output: Schemas_MeshData,
    errors: [
      appMeshErrorBadRequestException,
      appMeshErrorConflictException,
      appMeshErrorForbiddenException,
      appMeshErrorInternalServerErrorException,
      appMeshErrorLimitExceededException,
      appMeshErrorNotFoundException,
      appMeshErrorServiceUnavailableException,
      appMeshErrorTooManyRequestsException,
    ],
  }) as const;

const createRouteOperation = () =>
  ({
    name: "CreateRoute",
    method: "PUT",
    path: "/v20190125/meshes/:meshName/virtualRouter/:virtualRouterName/routes",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateRouteInput.mapFields(
        FxStruct_pick(["meshName", "virtualRouterName"]),
      ),
      query: Schemas_CreateRouteInput.mapFields(FxStruct_pick(["meshOwner"])),
      payload: Schemas_CreateRouteInput.mapFields(
        FxStruct_pick(["clientToken", "spec", "routeName", "tags"]),
      ),
    },
    input: Schemas_CreateRouteInput,
    output: Schemas_RouteData,
    errors: [
      appMeshErrorBadRequestException,
      appMeshErrorConflictException,
      appMeshErrorForbiddenException,
      appMeshErrorInternalServerErrorException,
      appMeshErrorLimitExceededException,
      appMeshErrorNotFoundException,
      appMeshErrorServiceUnavailableException,
      appMeshErrorTooManyRequestsException,
    ],
  }) as const;

const createVirtualGatewayOperation = () =>
  ({
    name: "CreateVirtualGateway",
    method: "PUT",
    path: "/v20190125/meshes/:meshName/virtualGateways",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateVirtualGatewayInput.mapFields(
        FxStruct_pick(["meshName"]),
      ),
      query: Schemas_CreateVirtualGatewayInput.mapFields(
        FxStruct_pick(["meshOwner"]),
      ),
      payload: Schemas_CreateVirtualGatewayInput.mapFields(
        FxStruct_pick(["clientToken", "virtualGatewayName", "spec", "tags"]),
      ),
    },
    input: Schemas_CreateVirtualGatewayInput,
    output: Schemas_VirtualGatewayData,
    errors: [
      appMeshErrorBadRequestException,
      appMeshErrorConflictException,
      appMeshErrorForbiddenException,
      appMeshErrorInternalServerErrorException,
      appMeshErrorLimitExceededException,
      appMeshErrorNotFoundException,
      appMeshErrorServiceUnavailableException,
      appMeshErrorTooManyRequestsException,
    ],
  }) as const;

const createVirtualNodeOperation = () =>
  ({
    name: "CreateVirtualNode",
    method: "PUT",
    path: "/v20190125/meshes/:meshName/virtualNodes",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateVirtualNodeInput.mapFields(
        FxStruct_pick(["meshName"]),
      ),
      query: Schemas_CreateVirtualNodeInput.mapFields(
        FxStruct_pick(["meshOwner"]),
      ),
      payload: Schemas_CreateVirtualNodeInput.mapFields(
        FxStruct_pick(["clientToken", "virtualNodeName", "spec", "tags"]),
      ),
    },
    input: Schemas_CreateVirtualNodeInput,
    output: Schemas_VirtualNodeData,
    errors: [
      appMeshErrorBadRequestException,
      appMeshErrorConflictException,
      appMeshErrorForbiddenException,
      appMeshErrorInternalServerErrorException,
      appMeshErrorLimitExceededException,
      appMeshErrorNotFoundException,
      appMeshErrorServiceUnavailableException,
      appMeshErrorTooManyRequestsException,
    ],
  }) as const;

const createVirtualRouterOperation = () =>
  ({
    name: "CreateVirtualRouter",
    method: "PUT",
    path: "/v20190125/meshes/:meshName/virtualRouters",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateVirtualRouterInput.mapFields(
        FxStruct_pick(["meshName"]),
      ),
      query: Schemas_CreateVirtualRouterInput.mapFields(
        FxStruct_pick(["meshOwner"]),
      ),
      payload: Schemas_CreateVirtualRouterInput.mapFields(
        FxStruct_pick(["clientToken", "virtualRouterName", "spec", "tags"]),
      ),
    },
    input: Schemas_CreateVirtualRouterInput,
    output: Schemas_VirtualRouterData,
    errors: [
      appMeshErrorBadRequestException,
      appMeshErrorConflictException,
      appMeshErrorForbiddenException,
      appMeshErrorInternalServerErrorException,
      appMeshErrorLimitExceededException,
      appMeshErrorNotFoundException,
      appMeshErrorServiceUnavailableException,
      appMeshErrorTooManyRequestsException,
    ],
  }) as const;

const createVirtualServiceOperation = () =>
  ({
    name: "CreateVirtualService",
    method: "PUT",
    path: "/v20190125/meshes/:meshName/virtualServices",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateVirtualServiceInput.mapFields(
        FxStruct_pick(["meshName"]),
      ),
      query: Schemas_CreateVirtualServiceInput.mapFields(
        FxStruct_pick(["meshOwner"]),
      ),
      payload: Schemas_CreateVirtualServiceInput.mapFields(
        FxStruct_pick(["virtualServiceName", "clientToken", "spec", "tags"]),
      ),
    },
    input: Schemas_CreateVirtualServiceInput,
    output: Schemas_VirtualServiceData,
    errors: [
      appMeshErrorBadRequestException,
      appMeshErrorConflictException,
      appMeshErrorForbiddenException,
      appMeshErrorInternalServerErrorException,
      appMeshErrorLimitExceededException,
      appMeshErrorNotFoundException,
      appMeshErrorServiceUnavailableException,
      appMeshErrorTooManyRequestsException,
    ],
  }) as const;

const deleteGatewayRouteOperation = () =>
  ({
    name: "DeleteGatewayRoute",
    method: "DELETE",
    path: "/v20190125/meshes/:meshName/virtualGateway/:virtualGatewayName/gatewayRoutes/:gatewayRouteName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteGatewayRouteInput.mapFields(
        FxStruct_pick(["gatewayRouteName", "virtualGatewayName", "meshName"]),
      ),
      query: Schemas_DeleteGatewayRouteInput.mapFields(
        FxStruct_pick(["meshOwner"]),
      ),
    },
    input: Schemas_DeleteGatewayRouteInput,
    output: Schemas_GatewayRouteData,
    errors: [
      appMeshErrorBadRequestException,
      appMeshErrorForbiddenException,
      appMeshErrorInternalServerErrorException,
      appMeshErrorNotFoundException,
      appMeshErrorResourceInUseException,
      appMeshErrorServiceUnavailableException,
      appMeshErrorTooManyRequestsException,
    ],
  }) as const;

const deleteMeshOperation = () =>
  ({
    name: "DeleteMesh",
    method: "DELETE",
    path: "/v20190125/meshes/:meshName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteMeshInput.mapFields(FxStruct_pick(["meshName"])),
    },
    input: Schemas_DeleteMeshInput,
    output: Schemas_MeshData,
    errors: [
      appMeshErrorBadRequestException,
      appMeshErrorForbiddenException,
      appMeshErrorInternalServerErrorException,
      appMeshErrorNotFoundException,
      appMeshErrorResourceInUseException,
      appMeshErrorServiceUnavailableException,
      appMeshErrorTooManyRequestsException,
    ],
  }) as const;

const deleteRouteOperation = () =>
  ({
    name: "DeleteRoute",
    method: "DELETE",
    path: "/v20190125/meshes/:meshName/virtualRouter/:virtualRouterName/routes/:routeName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteRouteInput.mapFields(
        FxStruct_pick(["meshName", "virtualRouterName", "routeName"]),
      ),
      query: Schemas_DeleteRouteInput.mapFields(FxStruct_pick(["meshOwner"])),
    },
    input: Schemas_DeleteRouteInput,
    output: Schemas_RouteData,
    errors: [
      appMeshErrorBadRequestException,
      appMeshErrorForbiddenException,
      appMeshErrorInternalServerErrorException,
      appMeshErrorNotFoundException,
      appMeshErrorResourceInUseException,
      appMeshErrorServiceUnavailableException,
      appMeshErrorTooManyRequestsException,
    ],
  }) as const;

const deleteVirtualGatewayOperation = () =>
  ({
    name: "DeleteVirtualGateway",
    method: "DELETE",
    path: "/v20190125/meshes/:meshName/virtualGateways/:virtualGatewayName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteVirtualGatewayInput.mapFields(
        FxStruct_pick(["virtualGatewayName", "meshName"]),
      ),
      query: Schemas_DeleteVirtualGatewayInput.mapFields(
        FxStruct_pick(["meshOwner"]),
      ),
    },
    input: Schemas_DeleteVirtualGatewayInput,
    output: Schemas_VirtualGatewayData,
    errors: [
      appMeshErrorBadRequestException,
      appMeshErrorForbiddenException,
      appMeshErrorInternalServerErrorException,
      appMeshErrorNotFoundException,
      appMeshErrorResourceInUseException,
      appMeshErrorServiceUnavailableException,
      appMeshErrorTooManyRequestsException,
    ],
  }) as const;

const deleteVirtualNodeOperation = () =>
  ({
    name: "DeleteVirtualNode",
    method: "DELETE",
    path: "/v20190125/meshes/:meshName/virtualNodes/:virtualNodeName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteVirtualNodeInput.mapFields(
        FxStruct_pick(["meshName", "virtualNodeName"]),
      ),
      query: Schemas_DeleteVirtualNodeInput.mapFields(
        FxStruct_pick(["meshOwner"]),
      ),
    },
    input: Schemas_DeleteVirtualNodeInput,
    output: Schemas_VirtualNodeData,
    errors: [
      appMeshErrorBadRequestException,
      appMeshErrorForbiddenException,
      appMeshErrorInternalServerErrorException,
      appMeshErrorNotFoundException,
      appMeshErrorResourceInUseException,
      appMeshErrorServiceUnavailableException,
      appMeshErrorTooManyRequestsException,
    ],
  }) as const;

const deleteVirtualRouterOperation = () =>
  ({
    name: "DeleteVirtualRouter",
    method: "DELETE",
    path: "/v20190125/meshes/:meshName/virtualRouters/:virtualRouterName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteVirtualRouterInput.mapFields(
        FxStruct_pick(["meshName", "virtualRouterName"]),
      ),
      query: Schemas_DeleteVirtualRouterInput.mapFields(
        FxStruct_pick(["meshOwner"]),
      ),
    },
    input: Schemas_DeleteVirtualRouterInput,
    output: Schemas_VirtualRouterData,
    errors: [
      appMeshErrorBadRequestException,
      appMeshErrorForbiddenException,
      appMeshErrorInternalServerErrorException,
      appMeshErrorNotFoundException,
      appMeshErrorResourceInUseException,
      appMeshErrorServiceUnavailableException,
      appMeshErrorTooManyRequestsException,
    ],
  }) as const;

const deleteVirtualServiceOperation = () =>
  ({
    name: "DeleteVirtualService",
    method: "DELETE",
    path: "/v20190125/meshes/:meshName/virtualServices/:virtualServiceName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteVirtualServiceInput.mapFields(
        FxStruct_pick(["virtualServiceName", "meshName"]),
      ),
      query: Schemas_DeleteVirtualServiceInput.mapFields(
        FxStruct_pick(["meshOwner"]),
      ),
    },
    input: Schemas_DeleteVirtualServiceInput,
    output: Schemas_VirtualServiceData,
    errors: [
      appMeshErrorBadRequestException,
      appMeshErrorForbiddenException,
      appMeshErrorInternalServerErrorException,
      appMeshErrorNotFoundException,
      appMeshErrorResourceInUseException,
      appMeshErrorServiceUnavailableException,
      appMeshErrorTooManyRequestsException,
    ],
  }) as const;

const describeGatewayRouteOperation = () =>
  ({
    name: "DescribeGatewayRoute",
    method: "GET",
    path: "/v20190125/meshes/:meshName/virtualGateway/:virtualGatewayName/gatewayRoutes/:gatewayRouteName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeGatewayRouteInput.mapFields(
        FxStruct_pick(["gatewayRouteName", "virtualGatewayName", "meshName"]),
      ),
      query: Schemas_DescribeGatewayRouteInput.mapFields(
        FxStruct_pick(["meshOwner"]),
      ),
    },
    input: Schemas_DescribeGatewayRouteInput,
    output: Schemas_GatewayRouteData,
    errors: [
      appMeshErrorBadRequestException,
      appMeshErrorForbiddenException,
      appMeshErrorInternalServerErrorException,
      appMeshErrorNotFoundException,
      appMeshErrorServiceUnavailableException,
      appMeshErrorTooManyRequestsException,
    ],
  }) as const;

const describeMeshOperation = () =>
  ({
    name: "DescribeMesh",
    method: "GET",
    path: "/v20190125/meshes/:meshName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeMeshInput.mapFields(FxStruct_pick(["meshName"])),
      query: Schemas_DescribeMeshInput.mapFields(FxStruct_pick(["meshOwner"])),
    },
    input: Schemas_DescribeMeshInput,
    output: Schemas_MeshData,
    errors: [
      appMeshErrorBadRequestException,
      appMeshErrorForbiddenException,
      appMeshErrorInternalServerErrorException,
      appMeshErrorNotFoundException,
      appMeshErrorServiceUnavailableException,
      appMeshErrorTooManyRequestsException,
    ],
  }) as const;

const describeRouteOperation = () =>
  ({
    name: "DescribeRoute",
    method: "GET",
    path: "/v20190125/meshes/:meshName/virtualRouter/:virtualRouterName/routes/:routeName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeRouteInput.mapFields(
        FxStruct_pick(["meshName", "virtualRouterName", "routeName"]),
      ),
      query: Schemas_DescribeRouteInput.mapFields(FxStruct_pick(["meshOwner"])),
    },
    input: Schemas_DescribeRouteInput,
    output: Schemas_RouteData,
    errors: [
      appMeshErrorBadRequestException,
      appMeshErrorForbiddenException,
      appMeshErrorInternalServerErrorException,
      appMeshErrorNotFoundException,
      appMeshErrorServiceUnavailableException,
      appMeshErrorTooManyRequestsException,
    ],
  }) as const;

const describeVirtualGatewayOperation = () =>
  ({
    name: "DescribeVirtualGateway",
    method: "GET",
    path: "/v20190125/meshes/:meshName/virtualGateways/:virtualGatewayName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeVirtualGatewayInput.mapFields(
        FxStruct_pick(["virtualGatewayName", "meshName"]),
      ),
      query: Schemas_DescribeVirtualGatewayInput.mapFields(
        FxStruct_pick(["meshOwner"]),
      ),
    },
    input: Schemas_DescribeVirtualGatewayInput,
    output: Schemas_VirtualGatewayData,
    errors: [
      appMeshErrorBadRequestException,
      appMeshErrorForbiddenException,
      appMeshErrorInternalServerErrorException,
      appMeshErrorNotFoundException,
      appMeshErrorServiceUnavailableException,
      appMeshErrorTooManyRequestsException,
    ],
  }) as const;

const describeVirtualNodeOperation = () =>
  ({
    name: "DescribeVirtualNode",
    method: "GET",
    path: "/v20190125/meshes/:meshName/virtualNodes/:virtualNodeName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeVirtualNodeInput.mapFields(
        FxStruct_pick(["meshName", "virtualNodeName"]),
      ),
      query: Schemas_DescribeVirtualNodeInput.mapFields(
        FxStruct_pick(["meshOwner"]),
      ),
    },
    input: Schemas_DescribeVirtualNodeInput,
    output: Schemas_VirtualNodeData,
    errors: [
      appMeshErrorBadRequestException,
      appMeshErrorForbiddenException,
      appMeshErrorInternalServerErrorException,
      appMeshErrorNotFoundException,
      appMeshErrorServiceUnavailableException,
      appMeshErrorTooManyRequestsException,
    ],
  }) as const;

const describeVirtualRouterOperation = () =>
  ({
    name: "DescribeVirtualRouter",
    method: "GET",
    path: "/v20190125/meshes/:meshName/virtualRouters/:virtualRouterName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeVirtualRouterInput.mapFields(
        FxStruct_pick(["meshName", "virtualRouterName"]),
      ),
      query: Schemas_DescribeVirtualRouterInput.mapFields(
        FxStruct_pick(["meshOwner"]),
      ),
    },
    input: Schemas_DescribeVirtualRouterInput,
    output: Schemas_VirtualRouterData,
    errors: [
      appMeshErrorBadRequestException,
      appMeshErrorForbiddenException,
      appMeshErrorInternalServerErrorException,
      appMeshErrorNotFoundException,
      appMeshErrorServiceUnavailableException,
      appMeshErrorTooManyRequestsException,
    ],
  }) as const;

const describeVirtualServiceOperation = () =>
  ({
    name: "DescribeVirtualService",
    method: "GET",
    path: "/v20190125/meshes/:meshName/virtualServices/:virtualServiceName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeVirtualServiceInput.mapFields(
        FxStruct_pick(["virtualServiceName", "meshName"]),
      ),
      query: Schemas_DescribeVirtualServiceInput.mapFields(
        FxStruct_pick(["meshOwner"]),
      ),
    },
    input: Schemas_DescribeVirtualServiceInput,
    output: Schemas_VirtualServiceData,
    errors: [
      appMeshErrorBadRequestException,
      appMeshErrorForbiddenException,
      appMeshErrorInternalServerErrorException,
      appMeshErrorNotFoundException,
      appMeshErrorServiceUnavailableException,
      appMeshErrorTooManyRequestsException,
    ],
  }) as const;

const listGatewayRoutesOperation = () =>
  ({
    name: "ListGatewayRoutes",
    method: "GET",
    path: "/v20190125/meshes/:meshName/virtualGateway/:virtualGatewayName/gatewayRoutes",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListGatewayRoutesInput.mapFields(
        FxStruct_pick(["virtualGatewayName", "meshName"]),
      ),
      query: Schemas_ListGatewayRoutesInput.mapFields(
        FxStruct_pick(["nextToken", "limit", "meshOwner"]),
      ),
    },
    input: Schemas_ListGatewayRoutesInput,
    output: Schemas_ListGatewayRoutesResponseContent,
    errors: [
      appMeshErrorBadRequestException,
      appMeshErrorForbiddenException,
      appMeshErrorInternalServerErrorException,
      appMeshErrorNotFoundException,
      appMeshErrorServiceUnavailableException,
      appMeshErrorTooManyRequestsException,
    ],
  }) as const;

const listMeshesOperation = () =>
  ({
    name: "ListMeshes",
    method: "GET",
    path: "/v20190125/meshes",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListMeshesInput.mapFields(
        FxStruct_pick(["nextToken", "limit"]),
      ),
    },
    input: Schemas_ListMeshesInput,
    output: Schemas_ListMeshesResponseContent,
    errors: [
      appMeshErrorBadRequestException,
      appMeshErrorForbiddenException,
      appMeshErrorInternalServerErrorException,
      appMeshErrorNotFoundException,
      appMeshErrorServiceUnavailableException,
      appMeshErrorTooManyRequestsException,
    ],
  }) as const;

const listRoutesOperation = () =>
  ({
    name: "ListRoutes",
    method: "GET",
    path: "/v20190125/meshes/:meshName/virtualRouter/:virtualRouterName/routes",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListRoutesInput.mapFields(
        FxStruct_pick(["meshName", "virtualRouterName"]),
      ),
      query: Schemas_ListRoutesInput.mapFields(
        FxStruct_pick(["nextToken", "limit", "meshOwner"]),
      ),
    },
    input: Schemas_ListRoutesInput,
    output: Schemas_ListRoutesResponseContent,
    errors: [
      appMeshErrorBadRequestException,
      appMeshErrorForbiddenException,
      appMeshErrorInternalServerErrorException,
      appMeshErrorNotFoundException,
      appMeshErrorServiceUnavailableException,
      appMeshErrorTooManyRequestsException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/v20190125/tags",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListTagsForResourceInput.mapFields(
        FxStruct_pick(["nextToken", "limit", "resourceArn"]),
      ),
    },
    input: Schemas_ListTagsForResourceInput,
    output: Schemas_ListTagsForResourceResponseContent,
    errors: [
      appMeshErrorBadRequestException,
      appMeshErrorForbiddenException,
      appMeshErrorInternalServerErrorException,
      appMeshErrorNotFoundException,
      appMeshErrorServiceUnavailableException,
      appMeshErrorTooManyRequestsException,
    ],
  }) as const;

const listVirtualGatewaysOperation = () =>
  ({
    name: "ListVirtualGateways",
    method: "GET",
    path: "/v20190125/meshes/:meshName/virtualGateways",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListVirtualGatewaysInput.mapFields(
        FxStruct_pick(["meshName"]),
      ),
      query: Schemas_ListVirtualGatewaysInput.mapFields(
        FxStruct_pick(["nextToken", "limit", "meshOwner"]),
      ),
    },
    input: Schemas_ListVirtualGatewaysInput,
    output: Schemas_ListVirtualGatewaysResponseContent,
    errors: [
      appMeshErrorBadRequestException,
      appMeshErrorForbiddenException,
      appMeshErrorInternalServerErrorException,
      appMeshErrorNotFoundException,
      appMeshErrorServiceUnavailableException,
      appMeshErrorTooManyRequestsException,
    ],
  }) as const;

const listVirtualNodesOperation = () =>
  ({
    name: "ListVirtualNodes",
    method: "GET",
    path: "/v20190125/meshes/:meshName/virtualNodes",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListVirtualNodesInput.mapFields(
        FxStruct_pick(["meshName"]),
      ),
      query: Schemas_ListVirtualNodesInput.mapFields(
        FxStruct_pick(["nextToken", "limit", "meshOwner"]),
      ),
    },
    input: Schemas_ListVirtualNodesInput,
    output: Schemas_ListVirtualNodesResponseContent,
    errors: [
      appMeshErrorBadRequestException,
      appMeshErrorForbiddenException,
      appMeshErrorInternalServerErrorException,
      appMeshErrorNotFoundException,
      appMeshErrorServiceUnavailableException,
      appMeshErrorTooManyRequestsException,
    ],
  }) as const;

const listVirtualRoutersOperation = () =>
  ({
    name: "ListVirtualRouters",
    method: "GET",
    path: "/v20190125/meshes/:meshName/virtualRouters",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListVirtualRoutersInput.mapFields(
        FxStruct_pick(["meshName"]),
      ),
      query: Schemas_ListVirtualRoutersInput.mapFields(
        FxStruct_pick(["nextToken", "limit", "meshOwner"]),
      ),
    },
    input: Schemas_ListVirtualRoutersInput,
    output: Schemas_ListVirtualRoutersResponseContent,
    errors: [
      appMeshErrorBadRequestException,
      appMeshErrorForbiddenException,
      appMeshErrorInternalServerErrorException,
      appMeshErrorNotFoundException,
      appMeshErrorServiceUnavailableException,
      appMeshErrorTooManyRequestsException,
    ],
  }) as const;

const listVirtualServicesOperation = () =>
  ({
    name: "ListVirtualServices",
    method: "GET",
    path: "/v20190125/meshes/:meshName/virtualServices",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListVirtualServicesInput.mapFields(
        FxStruct_pick(["meshName"]),
      ),
      query: Schemas_ListVirtualServicesInput.mapFields(
        FxStruct_pick(["nextToken", "limit", "meshOwner"]),
      ),
    },
    input: Schemas_ListVirtualServicesInput,
    output: Schemas_ListVirtualServicesResponseContent,
    errors: [
      appMeshErrorBadRequestException,
      appMeshErrorForbiddenException,
      appMeshErrorInternalServerErrorException,
      appMeshErrorNotFoundException,
      appMeshErrorServiceUnavailableException,
      appMeshErrorTooManyRequestsException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "PUT",
    path: "/v20190125/tag",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_TagResourceInput.mapFields(FxStruct_pick(["resourceArn"])),
      payload: Schemas_TagResourceInput.mapFields(FxStruct_pick(["tags"])),
    },
    input: Schemas_TagResourceInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      appMeshErrorBadRequestException,
      appMeshErrorForbiddenException,
      appMeshErrorInternalServerErrorException,
      appMeshErrorNotFoundException,
      appMeshErrorServiceUnavailableException,
      appMeshErrorTooManyRequestsException,
      appMeshErrorTooManyTagsException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "PUT",
    path: "/v20190125/untag",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_UntagResourceInput.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      payload: Schemas_UntagResourceInput.mapFields(FxStruct_pick(["tagKeys"])),
    },
    input: Schemas_UntagResourceInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      appMeshErrorBadRequestException,
      appMeshErrorForbiddenException,
      appMeshErrorInternalServerErrorException,
      appMeshErrorNotFoundException,
      appMeshErrorServiceUnavailableException,
      appMeshErrorTooManyRequestsException,
    ],
  }) as const;

const updateGatewayRouteOperation = () =>
  ({
    name: "UpdateGatewayRoute",
    method: "PUT",
    path: "/v20190125/meshes/:meshName/virtualGateway/:virtualGatewayName/gatewayRoutes/:gatewayRouteName",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateGatewayRouteInput.mapFields(
        FxStruct_pick(["gatewayRouteName", "virtualGatewayName", "meshName"]),
      ),
      query: Schemas_UpdateGatewayRouteInput.mapFields(
        FxStruct_pick(["meshOwner"]),
      ),
      payload: Schemas_UpdateGatewayRouteInput.mapFields(
        FxStruct_pick(["clientToken", "spec"]),
      ),
    },
    input: Schemas_UpdateGatewayRouteInput,
    output: Schemas_GatewayRouteData,
    errors: [
      appMeshErrorBadRequestException,
      appMeshErrorConflictException,
      appMeshErrorForbiddenException,
      appMeshErrorInternalServerErrorException,
      appMeshErrorLimitExceededException,
      appMeshErrorNotFoundException,
      appMeshErrorServiceUnavailableException,
      appMeshErrorTooManyRequestsException,
    ],
  }) as const;

const updateMeshOperation = () =>
  ({
    name: "UpdateMesh",
    method: "PUT",
    path: "/v20190125/meshes/:meshName",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateMeshInput.mapFields(FxStruct_pick(["meshName"])),
      payload: Schemas_UpdateMeshInput.mapFields(
        FxStruct_pick(["clientToken", "spec"]),
      ),
    },
    input: Schemas_UpdateMeshInput,
    output: Schemas_MeshData,
    errors: [
      appMeshErrorBadRequestException,
      appMeshErrorConflictException,
      appMeshErrorForbiddenException,
      appMeshErrorInternalServerErrorException,
      appMeshErrorNotFoundException,
      appMeshErrorServiceUnavailableException,
      appMeshErrorTooManyRequestsException,
    ],
  }) as const;

const updateRouteOperation = () =>
  ({
    name: "UpdateRoute",
    method: "PUT",
    path: "/v20190125/meshes/:meshName/virtualRouter/:virtualRouterName/routes/:routeName",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateRouteInput.mapFields(
        FxStruct_pick(["meshName", "virtualRouterName", "routeName"]),
      ),
      query: Schemas_UpdateRouteInput.mapFields(FxStruct_pick(["meshOwner"])),
      payload: Schemas_UpdateRouteInput.mapFields(
        FxStruct_pick(["clientToken", "spec"]),
      ),
    },
    input: Schemas_UpdateRouteInput,
    output: Schemas_RouteData,
    errors: [
      appMeshErrorBadRequestException,
      appMeshErrorConflictException,
      appMeshErrorForbiddenException,
      appMeshErrorInternalServerErrorException,
      appMeshErrorLimitExceededException,
      appMeshErrorNotFoundException,
      appMeshErrorServiceUnavailableException,
      appMeshErrorTooManyRequestsException,
    ],
  }) as const;

const updateVirtualGatewayOperation = () =>
  ({
    name: "UpdateVirtualGateway",
    method: "PUT",
    path: "/v20190125/meshes/:meshName/virtualGateways/:virtualGatewayName",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateVirtualGatewayInput.mapFields(
        FxStruct_pick(["virtualGatewayName", "meshName"]),
      ),
      query: Schemas_UpdateVirtualGatewayInput.mapFields(
        FxStruct_pick(["meshOwner"]),
      ),
      payload: Schemas_UpdateVirtualGatewayInput.mapFields(
        FxStruct_pick(["clientToken", "spec"]),
      ),
    },
    input: Schemas_UpdateVirtualGatewayInput,
    output: Schemas_VirtualGatewayData,
    errors: [
      appMeshErrorBadRequestException,
      appMeshErrorConflictException,
      appMeshErrorForbiddenException,
      appMeshErrorInternalServerErrorException,
      appMeshErrorLimitExceededException,
      appMeshErrorNotFoundException,
      appMeshErrorServiceUnavailableException,
      appMeshErrorTooManyRequestsException,
    ],
  }) as const;

const updateVirtualNodeOperation = () =>
  ({
    name: "UpdateVirtualNode",
    method: "PUT",
    path: "/v20190125/meshes/:meshName/virtualNodes/:virtualNodeName",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateVirtualNodeInput.mapFields(
        FxStruct_pick(["meshName", "virtualNodeName"]),
      ),
      query: Schemas_UpdateVirtualNodeInput.mapFields(
        FxStruct_pick(["meshOwner"]),
      ),
      payload: Schemas_UpdateVirtualNodeInput.mapFields(
        FxStruct_pick(["clientToken", "spec"]),
      ),
    },
    input: Schemas_UpdateVirtualNodeInput,
    output: Schemas_VirtualNodeData,
    errors: [
      appMeshErrorBadRequestException,
      appMeshErrorConflictException,
      appMeshErrorForbiddenException,
      appMeshErrorInternalServerErrorException,
      appMeshErrorLimitExceededException,
      appMeshErrorNotFoundException,
      appMeshErrorServiceUnavailableException,
      appMeshErrorTooManyRequestsException,
    ],
  }) as const;

const updateVirtualRouterOperation = () =>
  ({
    name: "UpdateVirtualRouter",
    method: "PUT",
    path: "/v20190125/meshes/:meshName/virtualRouters/:virtualRouterName",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateVirtualRouterInput.mapFields(
        FxStruct_pick(["meshName", "virtualRouterName"]),
      ),
      query: Schemas_UpdateVirtualRouterInput.mapFields(
        FxStruct_pick(["meshOwner"]),
      ),
      payload: Schemas_UpdateVirtualRouterInput.mapFields(
        FxStruct_pick(["clientToken", "spec"]),
      ),
    },
    input: Schemas_UpdateVirtualRouterInput,
    output: Schemas_VirtualRouterData,
    errors: [
      appMeshErrorBadRequestException,
      appMeshErrorConflictException,
      appMeshErrorForbiddenException,
      appMeshErrorInternalServerErrorException,
      appMeshErrorLimitExceededException,
      appMeshErrorNotFoundException,
      appMeshErrorServiceUnavailableException,
      appMeshErrorTooManyRequestsException,
    ],
  }) as const;

const updateVirtualServiceOperation = () =>
  ({
    name: "UpdateVirtualService",
    method: "PUT",
    path: "/v20190125/meshes/:meshName/virtualServices/:virtualServiceName",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateVirtualServiceInput.mapFields(
        FxStruct_pick(["virtualServiceName", "meshName"]),
      ),
      query: Schemas_UpdateVirtualServiceInput.mapFields(
        FxStruct_pick(["meshOwner"]),
      ),
      payload: Schemas_UpdateVirtualServiceInput.mapFields(
        FxStruct_pick(["clientToken", "spec"]),
      ),
    },
    input: Schemas_UpdateVirtualServiceInput,
    output: Schemas_VirtualServiceData,
    errors: [
      appMeshErrorBadRequestException,
      appMeshErrorConflictException,
      appMeshErrorForbiddenException,
      appMeshErrorInternalServerErrorException,
      appMeshErrorLimitExceededException,
      appMeshErrorNotFoundException,
      appMeshErrorServiceUnavailableException,
      appMeshErrorTooManyRequestsException,
    ],
  }) as const;

/** Creates a gateway route. */
export const makeCreateGatewayRoute = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMeshService)(createGatewayRouteOperation()),
  );

/** Creates a service mesh. */
export const makeCreateMesh = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMeshService)(createMeshOperation()),
  );

/** Creates a route that is associated with a virtual router. */
export const makeCreateRoute = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMeshService)(createRouteOperation()),
  );

/** Creates a virtual gateway. */
export const makeCreateVirtualGateway = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMeshService)(createVirtualGatewayOperation()),
  );

/** Creates a virtual node within a service mesh. */
export const makeCreateVirtualNode = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMeshService)(createVirtualNodeOperation()),
  );

/** Creates a virtual router within a service mesh. */
export const makeCreateVirtualRouter = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMeshService)(createVirtualRouterOperation()),
  );

/** Creates a virtual service within a service mesh. */
export const makeCreateVirtualService = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMeshService)(createVirtualServiceOperation()),
  );

/** Deletes an existing gateway route. */
export const makeDeleteGatewayRoute = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMeshService)(deleteGatewayRouteOperation()),
  );

/** Deletes an existing service mesh. */
export const makeDeleteMesh = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMeshService)(deleteMeshOperation()),
  );

/** Deletes an existing route. */
export const makeDeleteRoute = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMeshService)(deleteRouteOperation()),
  );

/** Deletes an existing virtual gateway. You cannot delete a virtual gateway if any gateway routes are associated to it. */
export const makeDeleteVirtualGateway = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMeshService)(deleteVirtualGatewayOperation()),
  );

/** Deletes an existing virtual node. */
export const makeDeleteVirtualNode = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMeshService)(deleteVirtualNodeOperation()),
  );

/** Deletes an existing virtual router. */
export const makeDeleteVirtualRouter = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMeshService)(deleteVirtualRouterOperation()),
  );

/** Deletes an existing virtual service. */
export const makeDeleteVirtualService = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMeshService)(deleteVirtualServiceOperation()),
  );

/** Describes an existing gateway route. */
export const makeDescribeGatewayRoute = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMeshService)(describeGatewayRouteOperation()),
  );

/** Describes an existing service mesh. */
export const makeDescribeMesh = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMeshService)(describeMeshOperation()),
  );

/** Describes an existing route. */
export const makeDescribeRoute = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMeshService)(describeRouteOperation()),
  );

/** Describes an existing virtual gateway. */
export const makeDescribeVirtualGateway = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMeshService)(describeVirtualGatewayOperation()),
  );

/** Describes an existing virtual node. */
export const makeDescribeVirtualNode = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMeshService)(describeVirtualNodeOperation()),
  );

/** Describes an existing virtual router. */
export const makeDescribeVirtualRouter = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMeshService)(describeVirtualRouterOperation()),
  );

/** Describes an existing virtual service. */
export const makeDescribeVirtualService = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMeshService)(describeVirtualServiceOperation()),
  );

/** Returns a list of existing gateway routes that are associated to a virtual gateway. This call returns one page. Use listGatewayRoutesPages to read subsequent pages. */
export const makeListGatewayRoutes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMeshService)(listGatewayRoutesOperation()),
  );

/** Returns a list of existing service meshes. This call returns one page. Use listMeshesPages to read subsequent pages. */
export const makeListMeshes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMeshService)(listMeshesOperation()),
  );

/** Returns a list of existing routes in a service mesh. This call returns one page. Use listRoutesPages to read subsequent pages. */
export const makeListRoutes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMeshService)(listRoutesOperation()),
  );

/** List the tags for an App Mesh resource. This call returns one page. Use listTagsForResourcePages to read subsequent pages. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMeshService)(listTagsForResourceOperation()),
  );

/** Returns a list of existing virtual gateways in a service mesh. This call returns one page. Use listVirtualGatewaysPages to read subsequent pages. */
export const makeListVirtualGateways = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMeshService)(listVirtualGatewaysOperation()),
  );

/** Returns a list of existing virtual nodes. This call returns one page. Use listVirtualNodesPages to read subsequent pages. */
export const makeListVirtualNodes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMeshService)(listVirtualNodesOperation()),
  );

/** Returns a list of existing virtual routers in a service mesh. This call returns one page. Use listVirtualRoutersPages to read subsequent pages. */
export const makeListVirtualRouters = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMeshService)(listVirtualRoutersOperation()),
  );

/** Returns a list of existing virtual services in a service mesh. This call returns one page. Use listVirtualServicesPages to read subsequent pages. */
export const makeListVirtualServices = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMeshService)(listVirtualServicesOperation()),
  );

/** Associates the specified tags to a resource with the specified resourceArn. If existing tags on a resource aren't specified in the request parameters, they aren't changed. When a resource is deleted, the tags associated with that resource are also deleted. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMeshService)(tagResourceOperation()),
  );

/** Deletes specified tags from a resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMeshService)(untagResourceOperation()),
  );

/** Updates an existing gateway route that is associated to a specified virtual gateway in a service mesh. */
export const makeUpdateGatewayRoute = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMeshService)(updateGatewayRouteOperation()),
  );

/** Updates an existing service mesh. */
export const makeUpdateMesh = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMeshService)(updateMeshOperation()),
  );

/** Updates an existing route for a specified service mesh and virtual router. */
export const makeUpdateRoute = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMeshService)(updateRouteOperation()),
  );

/** Updates an existing virtual gateway in a specified service mesh. */
export const makeUpdateVirtualGateway = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMeshService)(updateVirtualGatewayOperation()),
  );

/** Updates an existing virtual node in a specified service mesh. */
export const makeUpdateVirtualNode = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMeshService)(updateVirtualNodeOperation()),
  );

/** Updates an existing virtual router in a specified service mesh. */
export const makeUpdateVirtualRouter = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMeshService)(updateVirtualRouterOperation()),
  );

/** Updates an existing virtual service in a specified service mesh. */
export const makeUpdateVirtualService = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMeshService)(updateVirtualServiceOperation()),
  );

/** The makeAppMeshClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeAppMeshClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(appMeshService);
    const bindOperationPages = aws.bindOperationPages(appMeshService);
    const listGatewayRoutesOperationDefinition = listGatewayRoutesOperation();
    const listMeshesOperationDefinition = listMeshesOperation();
    const listRoutesOperationDefinition = listRoutesOperation();
    const listTagsForResourceOperationDefinition =
      listTagsForResourceOperation();
    const listVirtualGatewaysOperationDefinition =
      listVirtualGatewaysOperation();
    const listVirtualNodesOperationDefinition = listVirtualNodesOperation();
    const listVirtualRoutersOperationDefinition = listVirtualRoutersOperation();
    const listVirtualServicesOperationDefinition =
      listVirtualServicesOperation();
    return {
      /** Creates a gateway route. */
      createGatewayRoute: bindOperation(createGatewayRouteOperation()),
      /** Creates a service mesh. */
      createMesh: bindOperation(createMeshOperation()),
      /** Creates a route that is associated with a virtual router. */
      createRoute: bindOperation(createRouteOperation()),
      /** Creates a virtual gateway. */
      createVirtualGateway: bindOperation(createVirtualGatewayOperation()),
      /** Creates a virtual node within a service mesh. */
      createVirtualNode: bindOperation(createVirtualNodeOperation()),
      /** Creates a virtual router within a service mesh. */
      createVirtualRouter: bindOperation(createVirtualRouterOperation()),
      /** Creates a virtual service within a service mesh. */
      createVirtualService: bindOperation(createVirtualServiceOperation()),
      /** Deletes an existing gateway route. */
      deleteGatewayRoute: bindOperation(deleteGatewayRouteOperation()),
      /** Deletes an existing service mesh. */
      deleteMesh: bindOperation(deleteMeshOperation()),
      /** Deletes an existing route. */
      deleteRoute: bindOperation(deleteRouteOperation()),
      /** Deletes an existing virtual gateway. You cannot delete a virtual gateway if any gateway routes are associated to it. */
      deleteVirtualGateway: bindOperation(deleteVirtualGatewayOperation()),
      /** Deletes an existing virtual node. */
      deleteVirtualNode: bindOperation(deleteVirtualNodeOperation()),
      /** Deletes an existing virtual router. */
      deleteVirtualRouter: bindOperation(deleteVirtualRouterOperation()),
      /** Deletes an existing virtual service. */
      deleteVirtualService: bindOperation(deleteVirtualServiceOperation()),
      /** Describes an existing gateway route. */
      describeGatewayRoute: bindOperation(describeGatewayRouteOperation()),
      /** Describes an existing service mesh. */
      describeMesh: bindOperation(describeMeshOperation()),
      /** Describes an existing route. */
      describeRoute: bindOperation(describeRouteOperation()),
      /** Describes an existing virtual gateway. */
      describeVirtualGateway: bindOperation(describeVirtualGatewayOperation()),
      /** Describes an existing virtual node. */
      describeVirtualNode: bindOperation(describeVirtualNodeOperation()),
      /** Describes an existing virtual router. */
      describeVirtualRouter: bindOperation(describeVirtualRouterOperation()),
      /** Describes an existing virtual service. */
      describeVirtualService: bindOperation(describeVirtualServiceOperation()),
      /** Returns a list of existing gateway routes that are associated to a virtual gateway. This call returns one page. Use listGatewayRoutesPages to read subsequent pages. */
      listGatewayRoutes: bindOperation(listGatewayRoutesOperationDefinition),
      /** Returns a list of existing service meshes. This call returns one page. Use listMeshesPages to read subsequent pages. */
      listMeshes: bindOperation(listMeshesOperationDefinition),
      /** Returns a list of existing routes in a service mesh. This call returns one page. Use listRoutesPages to read subsequent pages. */
      listRoutes: bindOperation(listRoutesOperationDefinition),
      /** List the tags for an App Mesh resource. This call returns one page. Use listTagsForResourcePages to read subsequent pages. */
      listTagsForResource: bindOperation(
        listTagsForResourceOperationDefinition,
      ),
      /** Returns a list of existing virtual gateways in a service mesh. This call returns one page. Use listVirtualGatewaysPages to read subsequent pages. */
      listVirtualGateways: bindOperation(
        listVirtualGatewaysOperationDefinition,
      ),
      /** Returns a list of existing virtual nodes. This call returns one page. Use listVirtualNodesPages to read subsequent pages. */
      listVirtualNodes: bindOperation(listVirtualNodesOperationDefinition),
      /** Returns a list of existing virtual routers in a service mesh. This call returns one page. Use listVirtualRoutersPages to read subsequent pages. */
      listVirtualRouters: bindOperation(listVirtualRoutersOperationDefinition),
      /** Returns a list of existing virtual services in a service mesh. This call returns one page. Use listVirtualServicesPages to read subsequent pages. */
      listVirtualServices: bindOperation(
        listVirtualServicesOperationDefinition,
      ),
      /** Associates the specified tags to a resource with the specified resourceArn. If existing tags on a resource aren't specified in the request parameters, they aren't changed. When a resource is deleted, the tags associated with that resource are also deleted. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Deletes specified tags from a resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates an existing gateway route that is associated to a specified virtual gateway in a service mesh. */
      updateGatewayRoute: bindOperation(updateGatewayRouteOperation()),
      /** Updates an existing service mesh. */
      updateMesh: bindOperation(updateMeshOperation()),
      /** Updates an existing route for a specified service mesh and virtual router. */
      updateRoute: bindOperation(updateRouteOperation()),
      /** Updates an existing virtual gateway in a specified service mesh. */
      updateVirtualGateway: bindOperation(updateVirtualGatewayOperation()),
      /** Updates an existing virtual node in a specified service mesh. */
      updateVirtualNode: bindOperation(updateVirtualNodeOperation()),
      /** Updates an existing virtual router in a specified service mesh. */
      updateVirtualRouter: bindOperation(updateVirtualRouterOperation()),
      /** Updates an existing virtual service in a specified service mesh. */
      updateVirtualService: bindOperation(updateVirtualServiceOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listGatewayRoutesPages: bindOperationPages(
        listGatewayRoutesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listMeshesPages: bindOperationPages(listMeshesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRoutesPages: bindOperationPages(listRoutesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTagsForResourcePages: bindOperationPages(
        listTagsForResourceOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listVirtualGatewaysPages: bindOperationPages(
        listVirtualGatewaysOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listVirtualNodesPages: bindOperationPages(
        listVirtualNodesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listVirtualRoutersPages: bindOperationPages(
        listVirtualRoutersOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listVirtualServicesPages: bindOperationPages(
        listVirtualServicesOperationDefinition,
      ),
    };
  },
);
