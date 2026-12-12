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
  AssociateServiceRoleToAccountRequest as Schemas_AssociateServiceRoleToAccountRequest,
  AssociateServiceRoleToAccountResponseContent as Schemas_AssociateServiceRoleToAccountResponseContent,
  BatchAssociateClientDeviceWithCoreDeviceRequest as Schemas_BatchAssociateClientDeviceWithCoreDeviceRequest,
  BatchAssociateClientDeviceWithCoreDeviceResponseContent as Schemas_BatchAssociateClientDeviceWithCoreDeviceResponseContent,
  BatchDisassociateClientDeviceFromCoreDeviceRequest as Schemas_BatchDisassociateClientDeviceFromCoreDeviceRequest,
  BatchDisassociateClientDeviceFromCoreDeviceResponseContent as Schemas_BatchDisassociateClientDeviceFromCoreDeviceResponseContent,
  CancelDeploymentRequest as Schemas_CancelDeploymentRequest,
  CancelDeploymentResponseContent as Schemas_CancelDeploymentResponseContent,
  ConflictException as Schemas_ConflictException,
  CreateComponentVersionRequest as Schemas_CreateComponentVersionRequest,
  CreateComponentVersionResponseContent as Schemas_CreateComponentVersionResponseContent,
  CreateDeploymentRequest as Schemas_CreateDeploymentRequest,
  CreateDeploymentResponseContent as Schemas_CreateDeploymentResponseContent,
  DeleteComponentRequest as Schemas_DeleteComponentRequest,
  DeleteCoreDeviceRequest as Schemas_DeleteCoreDeviceRequest,
  DeleteDeploymentRequest as Schemas_DeleteDeploymentRequest,
  DescribeComponentRequest as Schemas_DescribeComponentRequest,
  DescribeComponentResponseContent as Schemas_DescribeComponentResponseContent,
  DisassociateServiceRoleFromAccountRequest as Schemas_DisassociateServiceRoleFromAccountRequest,
  DisassociateServiceRoleFromAccountResponseContent as Schemas_DisassociateServiceRoleFromAccountResponseContent,
  GetComponentRequest as Schemas_GetComponentRequest,
  GetComponentResponseContent as Schemas_GetComponentResponseContent,
  GetComponentVersionArtifactRequest as Schemas_GetComponentVersionArtifactRequest,
  GetComponentVersionArtifactResponseContent as Schemas_GetComponentVersionArtifactResponseContent,
  GetConnectivityInfoRequest as Schemas_GetConnectivityInfoRequest,
  GetConnectivityInfoResponseContent as Schemas_GetConnectivityInfoResponseContent,
  GetCoreDeviceRequest as Schemas_GetCoreDeviceRequest,
  GetCoreDeviceResponseContent as Schemas_GetCoreDeviceResponseContent,
  GetDeploymentRequest as Schemas_GetDeploymentRequest,
  GetDeploymentResponseContent as Schemas_GetDeploymentResponseContent,
  GetServiceRoleForAccountRequest as Schemas_GetServiceRoleForAccountRequest,
  GetServiceRoleForAccountResponseContent as Schemas_GetServiceRoleForAccountResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListClientDevicesAssociatedWithCoreDeviceRequest as Schemas_ListClientDevicesAssociatedWithCoreDeviceRequest,
  ListClientDevicesAssociatedWithCoreDeviceResponseContent as Schemas_ListClientDevicesAssociatedWithCoreDeviceResponseContent,
  ListComponentsRequest as Schemas_ListComponentsRequest,
  ListComponentsResponseContent as Schemas_ListComponentsResponseContent,
  ListComponentVersionsRequest as Schemas_ListComponentVersionsRequest,
  ListComponentVersionsResponseContent as Schemas_ListComponentVersionsResponseContent,
  ListCoreDevicesRequest as Schemas_ListCoreDevicesRequest,
  ListCoreDevicesResponseContent as Schemas_ListCoreDevicesResponseContent,
  ListDeploymentsRequest as Schemas_ListDeploymentsRequest,
  ListDeploymentsResponseContent as Schemas_ListDeploymentsResponseContent,
  ListEffectiveDeploymentsRequest as Schemas_ListEffectiveDeploymentsRequest,
  ListEffectiveDeploymentsResponseContent as Schemas_ListEffectiveDeploymentsResponseContent,
  ListInstalledComponentsRequest as Schemas_ListInstalledComponentsRequest,
  ListInstalledComponentsResponseContent as Schemas_ListInstalledComponentsResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  RequestAlreadyInProgressException as Schemas_RequestAlreadyInProgressException,
  ResolveComponentCandidatesRequest as Schemas_ResolveComponentCandidatesRequest,
  ResolveComponentCandidatesResponseContent as Schemas_ResolveComponentCandidatesResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateConnectivityInfoRequest as Schemas_UpdateConnectivityInfoRequest,
  UpdateConnectivityInfoResponseContent as Schemas_UpdateConnectivityInfoResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const greengrassV2Service: AwsServiceDefinition = {
  service: "com.amazonaws.greengrassv2#GreengrassV2",
  version: "2020-11-30",
  protocol: "restJson1",
  signingName: "greengrass",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://greengrass.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://greengrass.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://greengrass.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://greengrass.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://greengrass.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://greengrass.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov-global"],
        url: "https://greengrass-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://greengrass.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://greengrass-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://greengrass-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://greengrass-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://greengrass-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://greengrass-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://greengrass.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://greengrass.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://greengrass.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://greengrass.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://greengrass.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://greengrass.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://greengrass-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://greengrass-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://greengrass-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://greengrass-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://greengrass-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://greengrass-fips.{region}.api.amazonwebservices.eu",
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

const greengrassV2ErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const greengrassV2ErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const greengrassV2ErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const greengrassV2ErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const greengrassV2ErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const greengrassV2ErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const greengrassV2ErrorRequestAlreadyInProgressException = {
  name: "RequestAlreadyInProgressException",
  retryable: null,
  schema: Schemas_RequestAlreadyInProgressException,
};

const greengrassV2ErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const associateServiceRoleToAccountOperation = () =>
  ({
    name: "AssociateServiceRoleToAccount",
    method: "PUT",
    path: "/greengrass/servicerole",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_AssociateServiceRoleToAccountRequest.mapFields(
        FxStruct_pick(["RoleArn"]),
      ),
    },
    input: Schemas_AssociateServiceRoleToAccountRequest,
    output: Schemas_AssociateServiceRoleToAccountResponseContent,
    errors: [
      greengrassV2ErrorInternalServerException,
      greengrassV2ErrorValidationException,
    ],
  }) as const;

const batchAssociateClientDeviceWithCoreDeviceOperation = () =>
  ({
    name: "BatchAssociateClientDeviceWithCoreDevice",
    method: "POST",
    path: "/greengrass/v2/coreDevices/:coreDeviceThingName/associateClientDevices",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_BatchAssociateClientDeviceWithCoreDeviceRequest.mapFields(
        FxStruct_pick(["coreDeviceThingName"]),
      ),
      payload:
        Schemas_BatchAssociateClientDeviceWithCoreDeviceRequest.mapFields(
          FxStruct_pick(["entries"]),
        ),
    },
    input: Schemas_BatchAssociateClientDeviceWithCoreDeviceRequest,
    output: Schemas_BatchAssociateClientDeviceWithCoreDeviceResponseContent,
    errors: [
      greengrassV2ErrorAccessDeniedException,
      greengrassV2ErrorInternalServerException,
      greengrassV2ErrorResourceNotFoundException,
      greengrassV2ErrorThrottlingException,
      greengrassV2ErrorValidationException,
    ],
  }) as const;

const batchDisassociateClientDeviceFromCoreDeviceOperation = () =>
  ({
    name: "BatchDisassociateClientDeviceFromCoreDevice",
    method: "POST",
    path: "/greengrass/v2/coreDevices/:coreDeviceThingName/disassociateClientDevices",
    rest: {
      status: 200,
    },
    requestFields: {
      params:
        Schemas_BatchDisassociateClientDeviceFromCoreDeviceRequest.mapFields(
          FxStruct_pick(["coreDeviceThingName"]),
        ),
      payload:
        Schemas_BatchDisassociateClientDeviceFromCoreDeviceRequest.mapFields(
          FxStruct_pick(["entries"]),
        ),
    },
    input: Schemas_BatchDisassociateClientDeviceFromCoreDeviceRequest,
    output: Schemas_BatchDisassociateClientDeviceFromCoreDeviceResponseContent,
    errors: [
      greengrassV2ErrorAccessDeniedException,
      greengrassV2ErrorInternalServerException,
      greengrassV2ErrorResourceNotFoundException,
      greengrassV2ErrorThrottlingException,
      greengrassV2ErrorValidationException,
    ],
  }) as const;

const cancelDeploymentOperation = () =>
  ({
    name: "CancelDeployment",
    method: "POST",
    path: "/greengrass/v2/deployments/:deploymentId/cancel",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CancelDeploymentRequest.mapFields(
        FxStruct_pick(["deploymentId"]),
      ),
    },
    input: Schemas_CancelDeploymentRequest,
    output: Schemas_CancelDeploymentResponseContent,
    errors: [
      greengrassV2ErrorAccessDeniedException,
      greengrassV2ErrorConflictException,
      greengrassV2ErrorInternalServerException,
      greengrassV2ErrorResourceNotFoundException,
      greengrassV2ErrorThrottlingException,
      greengrassV2ErrorValidationException,
    ],
  }) as const;

const createComponentVersionOperation = () =>
  ({
    name: "CreateComponentVersion",
    method: "POST",
    path: "/greengrass/v2/createComponentVersion",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateComponentVersionRequest.mapFields(
        FxStruct_pick([
          "lambdaFunction",
          "clientToken",
          "inlineRecipe",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateComponentVersionRequest,
    output: Schemas_CreateComponentVersionResponseContent,
    errors: [
      greengrassV2ErrorAccessDeniedException,
      greengrassV2ErrorConflictException,
      greengrassV2ErrorInternalServerException,
      greengrassV2ErrorRequestAlreadyInProgressException,
      greengrassV2ErrorServiceQuotaExceededException,
      greengrassV2ErrorThrottlingException,
      greengrassV2ErrorValidationException,
    ],
  }) as const;

const createDeploymentOperation = () =>
  ({
    name: "CreateDeployment",
    method: "POST",
    path: "/greengrass/v2/deployments",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateDeploymentRequest.mapFields(
        FxStruct_pick([
          "components",
          "iotJobConfiguration",
          "clientToken",
          "deploymentPolicies",
          "deploymentName",
          "parentTargetArn",
          "targetArn",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateDeploymentRequest,
    output: Schemas_CreateDeploymentResponseContent,
    errors: [
      greengrassV2ErrorAccessDeniedException,
      greengrassV2ErrorConflictException,
      greengrassV2ErrorInternalServerException,
      greengrassV2ErrorRequestAlreadyInProgressException,
      greengrassV2ErrorResourceNotFoundException,
      greengrassV2ErrorThrottlingException,
      greengrassV2ErrorValidationException,
    ],
  }) as const;

const deleteComponentOperation = () =>
  ({
    name: "DeleteComponent",
    method: "DELETE",
    path: "/greengrass/v2/components/:arn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteComponentRequest.mapFields(FxStruct_pick(["arn"])),
    },
    input: Schemas_DeleteComponentRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      greengrassV2ErrorAccessDeniedException,
      greengrassV2ErrorConflictException,
      greengrassV2ErrorInternalServerException,
      greengrassV2ErrorResourceNotFoundException,
      greengrassV2ErrorThrottlingException,
      greengrassV2ErrorValidationException,
    ],
  }) as const;

const deleteCoreDeviceOperation = () =>
  ({
    name: "DeleteCoreDevice",
    method: "DELETE",
    path: "/greengrass/v2/coreDevices/:coreDeviceThingName",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteCoreDeviceRequest.mapFields(
        FxStruct_pick(["coreDeviceThingName"]),
      ),
    },
    input: Schemas_DeleteCoreDeviceRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      greengrassV2ErrorAccessDeniedException,
      greengrassV2ErrorConflictException,
      greengrassV2ErrorInternalServerException,
      greengrassV2ErrorResourceNotFoundException,
      greengrassV2ErrorThrottlingException,
      greengrassV2ErrorValidationException,
    ],
  }) as const;

const deleteDeploymentOperation = () =>
  ({
    name: "DeleteDeployment",
    method: "DELETE",
    path: "/greengrass/v2/deployments/:deploymentId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteDeploymentRequest.mapFields(
        FxStruct_pick(["deploymentId"]),
      ),
    },
    input: Schemas_DeleteDeploymentRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      greengrassV2ErrorAccessDeniedException,
      greengrassV2ErrorConflictException,
      greengrassV2ErrorInternalServerException,
      greengrassV2ErrorResourceNotFoundException,
      greengrassV2ErrorThrottlingException,
      greengrassV2ErrorValidationException,
    ],
  }) as const;

const describeComponentOperation = () =>
  ({
    name: "DescribeComponent",
    method: "GET",
    path: "/greengrass/v2/components/:arn/metadata",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeComponentRequest.mapFields(
        FxStruct_pick(["arn"]),
      ),
    },
    input: Schemas_DescribeComponentRequest,
    output: Schemas_DescribeComponentResponseContent,
    errors: [
      greengrassV2ErrorAccessDeniedException,
      greengrassV2ErrorInternalServerException,
      greengrassV2ErrorResourceNotFoundException,
      greengrassV2ErrorThrottlingException,
      greengrassV2ErrorValidationException,
    ],
  }) as const;

const disassociateServiceRoleFromAccountOperation = () =>
  ({
    name: "DisassociateServiceRoleFromAccount",
    method: "DELETE",
    path: "/greengrass/servicerole",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_DisassociateServiceRoleFromAccountRequest,
    output: Schemas_DisassociateServiceRoleFromAccountResponseContent,
    errors: [greengrassV2ErrorInternalServerException],
  }) as const;

const getComponentOperation = () =>
  ({
    name: "GetComponent",
    method: "GET",
    path: "/greengrass/v2/components/:arn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetComponentRequest.mapFields(FxStruct_pick(["arn"])),
      query: Schemas_GetComponentRequest.mapFields(
        FxStruct_pick(["recipeOutputFormat"]),
      ),
    },
    input: Schemas_GetComponentRequest,
    output: Schemas_GetComponentResponseContent,
    errors: [
      greengrassV2ErrorAccessDeniedException,
      greengrassV2ErrorInternalServerException,
      greengrassV2ErrorResourceNotFoundException,
      greengrassV2ErrorThrottlingException,
      greengrassV2ErrorValidationException,
    ],
  }) as const;

const getComponentVersionArtifactOperation = () =>
  ({
    name: "GetComponentVersionArtifact",
    method: "GET",
    path: "/greengrass/v2/components/:arn/artifacts/{artifactName+}",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetComponentVersionArtifactRequest.mapFields(
        FxStruct_pick(["artifactName", "arn"]),
      ),
      query: Schemas_GetComponentVersionArtifactRequest.mapFields(
        FxStruct_pick(["s3EndpointType"]),
      ),
      headers: Schemas_GetComponentVersionArtifactRequest.mapFields(
        FxStruct_pick(["iotEndpointType"]),
      ).pipe(
        FxSchema_encodeKeys({
          iotEndpointType: "x-amz-iot-endpoint-type",
        }),
      ),
    },
    input: Schemas_GetComponentVersionArtifactRequest,
    output: Schemas_GetComponentVersionArtifactResponseContent,
    errors: [
      greengrassV2ErrorAccessDeniedException,
      greengrassV2ErrorInternalServerException,
      greengrassV2ErrorResourceNotFoundException,
      greengrassV2ErrorThrottlingException,
      greengrassV2ErrorValidationException,
    ],
  }) as const;

const getConnectivityInfoOperation = () =>
  ({
    name: "GetConnectivityInfo",
    method: "GET",
    path: "/greengrass/things/:thingName/connectivityInfo",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetConnectivityInfoRequest.mapFields(
        FxStruct_pick(["thingName"]),
      ),
    },
    input: Schemas_GetConnectivityInfoRequest,
    output: Schemas_GetConnectivityInfoResponseContent,
    errors: [
      greengrassV2ErrorInternalServerException,
      greengrassV2ErrorValidationException,
    ],
  }) as const;

const getCoreDeviceOperation = () =>
  ({
    name: "GetCoreDevice",
    method: "GET",
    path: "/greengrass/v2/coreDevices/:coreDeviceThingName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetCoreDeviceRequest.mapFields(
        FxStruct_pick(["coreDeviceThingName"]),
      ),
    },
    input: Schemas_GetCoreDeviceRequest,
    output: Schemas_GetCoreDeviceResponseContent,
    errors: [
      greengrassV2ErrorAccessDeniedException,
      greengrassV2ErrorInternalServerException,
      greengrassV2ErrorResourceNotFoundException,
      greengrassV2ErrorThrottlingException,
      greengrassV2ErrorValidationException,
    ],
  }) as const;

const getDeploymentOperation = () =>
  ({
    name: "GetDeployment",
    method: "GET",
    path: "/greengrass/v2/deployments/:deploymentId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetDeploymentRequest.mapFields(
        FxStruct_pick(["deploymentId"]),
      ),
    },
    input: Schemas_GetDeploymentRequest,
    output: Schemas_GetDeploymentResponseContent,
    errors: [
      greengrassV2ErrorAccessDeniedException,
      greengrassV2ErrorInternalServerException,
      greengrassV2ErrorResourceNotFoundException,
      greengrassV2ErrorThrottlingException,
      greengrassV2ErrorValidationException,
    ],
  }) as const;

const getServiceRoleForAccountOperation = () =>
  ({
    name: "GetServiceRoleForAccount",
    method: "GET",
    path: "/greengrass/servicerole",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_GetServiceRoleForAccountRequest,
    output: Schemas_GetServiceRoleForAccountResponseContent,
    errors: [greengrassV2ErrorInternalServerException],
  }) as const;

const listClientDevicesAssociatedWithCoreDeviceOperation = () =>
  ({
    name: "ListClientDevicesAssociatedWithCoreDevice",
    method: "GET",
    path: "/greengrass/v2/coreDevices/:coreDeviceThingName/associatedClientDevices",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params:
        Schemas_ListClientDevicesAssociatedWithCoreDeviceRequest.mapFields(
          FxStruct_pick(["coreDeviceThingName"]),
        ),
      query: Schemas_ListClientDevicesAssociatedWithCoreDeviceRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListClientDevicesAssociatedWithCoreDeviceRequest,
    output: Schemas_ListClientDevicesAssociatedWithCoreDeviceResponseContent,
    errors: [
      greengrassV2ErrorAccessDeniedException,
      greengrassV2ErrorInternalServerException,
      greengrassV2ErrorResourceNotFoundException,
      greengrassV2ErrorThrottlingException,
      greengrassV2ErrorValidationException,
    ],
  }) as const;

const listComponentVersionsOperation = () =>
  ({
    name: "ListComponentVersions",
    method: "GET",
    path: "/greengrass/v2/components/:arn/versions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListComponentVersionsRequest.mapFields(
        FxStruct_pick(["arn"]),
      ),
      query: Schemas_ListComponentVersionsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListComponentVersionsRequest,
    output: Schemas_ListComponentVersionsResponseContent,
    errors: [
      greengrassV2ErrorAccessDeniedException,
      greengrassV2ErrorInternalServerException,
      greengrassV2ErrorResourceNotFoundException,
      greengrassV2ErrorThrottlingException,
      greengrassV2ErrorValidationException,
    ],
  }) as const;

const listComponentsOperation = () =>
  ({
    name: "ListComponents",
    method: "GET",
    path: "/greengrass/v2/components",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListComponentsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "scope"]),
      ),
    },
    input: Schemas_ListComponentsRequest,
    output: Schemas_ListComponentsResponseContent,
    errors: [
      greengrassV2ErrorAccessDeniedException,
      greengrassV2ErrorInternalServerException,
      greengrassV2ErrorResourceNotFoundException,
      greengrassV2ErrorThrottlingException,
      greengrassV2ErrorValidationException,
    ],
  }) as const;

const listCoreDevicesOperation = () =>
  ({
    name: "ListCoreDevices",
    method: "GET",
    path: "/greengrass/v2/coreDevices",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListCoreDevicesRequest.mapFields(
        FxStruct_pick([
          "maxResults",
          "nextToken",
          "runtime",
          "thingGroupArn",
          "status",
        ]),
      ),
    },
    input: Schemas_ListCoreDevicesRequest,
    output: Schemas_ListCoreDevicesResponseContent,
    errors: [
      greengrassV2ErrorAccessDeniedException,
      greengrassV2ErrorInternalServerException,
      greengrassV2ErrorThrottlingException,
      greengrassV2ErrorValidationException,
    ],
  }) as const;

const listDeploymentsOperation = () =>
  ({
    name: "ListDeployments",
    method: "GET",
    path: "/greengrass/v2/deployments",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListDeploymentsRequest.mapFields(
        FxStruct_pick([
          "historyFilter",
          "maxResults",
          "nextToken",
          "parentTargetArn",
          "targetArn",
        ]),
      ),
    },
    input: Schemas_ListDeploymentsRequest,
    output: Schemas_ListDeploymentsResponseContent,
    errors: [
      greengrassV2ErrorAccessDeniedException,
      greengrassV2ErrorInternalServerException,
      greengrassV2ErrorThrottlingException,
      greengrassV2ErrorValidationException,
    ],
  }) as const;

const listEffectiveDeploymentsOperation = () =>
  ({
    name: "ListEffectiveDeployments",
    method: "GET",
    path: "/greengrass/v2/coreDevices/:coreDeviceThingName/effectiveDeployments",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListEffectiveDeploymentsRequest.mapFields(
        FxStruct_pick(["coreDeviceThingName"]),
      ),
      query: Schemas_ListEffectiveDeploymentsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListEffectiveDeploymentsRequest,
    output: Schemas_ListEffectiveDeploymentsResponseContent,
    errors: [
      greengrassV2ErrorAccessDeniedException,
      greengrassV2ErrorInternalServerException,
      greengrassV2ErrorResourceNotFoundException,
      greengrassV2ErrorThrottlingException,
      greengrassV2ErrorValidationException,
    ],
  }) as const;

const listInstalledComponentsOperation = () =>
  ({
    name: "ListInstalledComponents",
    method: "GET",
    path: "/greengrass/v2/coreDevices/:coreDeviceThingName/installedComponents",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListInstalledComponentsRequest.mapFields(
        FxStruct_pick(["coreDeviceThingName"]),
      ),
      query: Schemas_ListInstalledComponentsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "topologyFilter"]),
      ),
    },
    input: Schemas_ListInstalledComponentsRequest,
    output: Schemas_ListInstalledComponentsResponseContent,
    errors: [
      greengrassV2ErrorAccessDeniedException,
      greengrassV2ErrorInternalServerException,
      greengrassV2ErrorResourceNotFoundException,
      greengrassV2ErrorThrottlingException,
      greengrassV2ErrorValidationException,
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
      greengrassV2ErrorInternalServerException,
      greengrassV2ErrorResourceNotFoundException,
      greengrassV2ErrorValidationException,
    ],
  }) as const;

const resolveComponentCandidatesOperation = () =>
  ({
    name: "ResolveComponentCandidates",
    method: "POST",
    path: "/greengrass/v2/resolveComponentCandidates",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ResolveComponentCandidatesRequest.mapFields(
        FxStruct_pick(["platform", "componentCandidates"]),
      ),
    },
    input: Schemas_ResolveComponentCandidatesRequest,
    output: Schemas_ResolveComponentCandidatesResponseContent,
    errors: [
      greengrassV2ErrorAccessDeniedException,
      greengrassV2ErrorConflictException,
      greengrassV2ErrorInternalServerException,
      greengrassV2ErrorResourceNotFoundException,
      greengrassV2ErrorThrottlingException,
      greengrassV2ErrorValidationException,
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
      greengrassV2ErrorInternalServerException,
      greengrassV2ErrorResourceNotFoundException,
      greengrassV2ErrorValidationException,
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
      greengrassV2ErrorInternalServerException,
      greengrassV2ErrorResourceNotFoundException,
      greengrassV2ErrorValidationException,
    ],
  }) as const;

const updateConnectivityInfoOperation = () =>
  ({
    name: "UpdateConnectivityInfo",
    method: "PUT",
    path: "/greengrass/things/:thingName/connectivityInfo",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateConnectivityInfoRequest.mapFields(
        FxStruct_pick(["ThingName"]),
      ).pipe(
        FxSchema_encodeKeys({
          ThingName: "thingName",
        }),
      ),
      payload: Schemas_UpdateConnectivityInfoRequest.mapFields(
        FxStruct_pick(["ConnectivityInfo"]),
      ),
    },
    input: Schemas_UpdateConnectivityInfoRequest,
    output: Schemas_UpdateConnectivityInfoResponseContent,
    errors: [
      greengrassV2ErrorInternalServerException,
      greengrassV2ErrorValidationException,
    ],
  }) as const;

/** Associates a Greengrass service role with IoT Greengrass for your Amazon Web Services account in this Amazon Web Services Region. IoT Greengrass uses this role to verify the identity of client devices and manage core device connectivity information. The role must include the AWSGreengrassResourceAccessRolePolicy managed policy or a custom policy that defines equivalent permissions for the IoT Greengrass features that you use. For more information, see Greengrass service role in the IoT Greengrass Version 2 Developer Guide. */
export const makeAssociateServiceRoleToAccount = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(greengrassV2Service)(
      associateServiceRoleToAccountOperation(),
    ),
  );

/** Associates a list of client devices with a core device. Use this API operation to specify which client devices can discover a core device through cloud discovery. With cloud discovery, client devices connect to IoT Greengrass to retrieve associated core devices' connectivity information and certificates. For more information, see Configure cloud discovery in the IoT Greengrass V2 Developer Guide. */
export const makeBatchAssociateClientDeviceWithCoreDevice = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(greengrassV2Service)(
      batchAssociateClientDeviceWithCoreDeviceOperation(),
    ),
  );

/** Disassociates a list of client devices from a core device. After you disassociate a client device from a core device, the client device won't be able to use cloud discovery to retrieve the core device's connectivity information and certificates. */
export const makeBatchDisassociateClientDeviceFromCoreDevice = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(greengrassV2Service)(
      batchDisassociateClientDeviceFromCoreDeviceOperation(),
    ),
  );

/** Cancels a deployment. This operation cancels the deployment for devices that haven't yet received it. If a device already received the deployment, this operation doesn't change anything for that device. */
export const makeCancelDeployment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(greengrassV2Service)(cancelDeploymentOperation()),
  );

/** Creates a component. Components are software that run on Greengrass core devices. After you develop and test a component on your core device, you can use this operation to upload your component to IoT Greengrass. Then, you can deploy the component to other core devices. */
export const makeCreateComponentVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(greengrassV2Service)(createComponentVersionOperation()),
  );

/** Creates a continuous deployment for a target, which is a Greengrass core device or group of core devices. When you add a new core device to a group of core devices that has a deployment, IoT Greengrass deploys that group's deployment to the new device. */
export const makeCreateDeployment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(greengrassV2Service)(createDeploymentOperation()),
  );

/** Deletes a version of a component from IoT Greengrass. Success means AWS accepted the request. */
export const makeDeleteComponent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(greengrassV2Service)(deleteComponentOperation()),
  );

/** Deletes a Greengrass core device, which is an IoT thing. This operation removes the core device from the list of core devices. This operation doesn't delete the IoT thing. For more information about how to delete the IoT thing, see DeleteThing in the IoT API Reference. Success means AWS accepted the request. */
export const makeDeleteCoreDevice = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(greengrassV2Service)(deleteCoreDeviceOperation()),
  );

/** Deletes a deployment. To delete an active deployment, you must first cancel it. For more information, see CancelDeployment. Success means AWS accepted the request. */
export const makeDeleteDeployment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(greengrassV2Service)(deleteDeploymentOperation()),
  );

/** Retrieves metadata for a version of a component. */
export const makeDescribeComponent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(greengrassV2Service)(describeComponentOperation()),
  );

/** Disassociates the Greengrass service role from IoT Greengrass for your Amazon Web Services account in this Amazon Web Services Region. Without a service role, IoT Greengrass can't verify the identity of client devices or manage core device connectivity information. For more information, see Greengrass service role in the IoT Greengrass Version 2 Developer Guide. */
export const makeDisassociateServiceRoleFromAccount = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(greengrassV2Service)(
      disassociateServiceRoleFromAccountOperation(),
    ),
  );

/** Gets the recipe for a version of a component. */
export const makeGetComponent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(greengrassV2Service)(getComponentOperation()),
  );

/** Gets the pre-signed URL to download a public or a Lambda component artifact. Core devices call this operation to identify the URL that they can use to download an artifact to install. */
export const makeGetComponentVersionArtifact = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(greengrassV2Service)(
      getComponentVersionArtifactOperation(),
    ),
  );

/** Retrieves connectivity information for a Greengrass core device. */
export const makeGetConnectivityInfo = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(greengrassV2Service)(getConnectivityInfoOperation()),
  );

/** Retrieves metadata for a Greengrass core device. */
export const makeGetCoreDevice = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(greengrassV2Service)(getCoreDeviceOperation()),
  );

/** Gets a deployment. Deployments define the components that run on Greengrass core devices. */
export const makeGetDeployment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(greengrassV2Service)(getDeploymentOperation()),
  );

/** Gets the service role associated with IoT Greengrass for your Amazon Web Services account in this Amazon Web Services Region. IoT Greengrass uses this role to verify the identity of client devices and manage core device connectivity information. For more information, see Greengrass service role in the IoT Greengrass Version 2 Developer Guide. */
export const makeGetServiceRoleForAccount = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(greengrassV2Service)(getServiceRoleForAccountOperation()),
  );

/** Retrieves a paginated list of client devices that are associated with a core device. This call returns one page. Use listClientDevicesAssociatedWithCoreDevicePages to read subsequent pages. */
export const makeListClientDevicesAssociatedWithCoreDevice = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(greengrassV2Service)(
      listClientDevicesAssociatedWithCoreDeviceOperation(),
    ),
  );

/** Retrieves a paginated list of all versions for a component. Greater versions are listed first. This call returns one page. Use listComponentVersionsPages to read subsequent pages. */
export const makeListComponentVersions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(greengrassV2Service)(listComponentVersionsOperation()),
  );

/** Retrieves a paginated list of component summaries. This list includes components that you have permission to view. This call returns one page. Use listComponentsPages to read subsequent pages. */
export const makeListComponents = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(greengrassV2Service)(listComponentsOperation()),
  );

/** Retrieves a paginated list of Greengrass core devices. This call returns one page. Use listCoreDevicesPages to read subsequent pages. */
export const makeListCoreDevices = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(greengrassV2Service)(listCoreDevicesOperation()),
  );

/** Retrieves a paginated list of deployments. This call returns one page. Use listDeploymentsPages to read subsequent pages. */
export const makeListDeployments = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(greengrassV2Service)(listDeploymentsOperation()),
  );

/** Retrieves a paginated list of deployment jobs that IoT Greengrass sends to Greengrass core devices. This call returns one page. Use listEffectiveDeploymentsPages to read subsequent pages. */
export const makeListEffectiveDeployments = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(greengrassV2Service)(listEffectiveDeploymentsOperation()),
  );

/** Retrieves a paginated list of the components that a Greengrass core device runs. By default, this list doesn't include components that are deployed as dependencies of other components. To include dependencies in the response, set the topologyFilter parameter to ALL. This call returns one page. Use listInstalledComponentsPages to read subsequent pages. */
export const makeListInstalledComponents = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(greengrassV2Service)(listInstalledComponentsOperation()),
  );

/** Retrieves the list of tags for an IoT Greengrass resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(greengrassV2Service)(listTagsForResourceOperation()),
  );

/** Retrieves a list of components that meet the component, version, and platform requirements of a deployment. Greengrass core devices call this operation when they receive a deployment to identify the components to install. */
export const makeResolveComponentCandidates = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(greengrassV2Service)(
      resolveComponentCandidatesOperation(),
    ),
  );

/** Adds tags to an IoT Greengrass resource. If a tag already exists for the resource, this operation updates the tag's value. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(greengrassV2Service)(tagResourceOperation()),
  );

/** Removes a tag from an IoT Greengrass resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(greengrassV2Service)(untagResourceOperation()),
  );

/** Updates connectivity information for a Greengrass core device. */
export const makeUpdateConnectivityInfo = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(greengrassV2Service)(updateConnectivityInfoOperation()),
  );

/** The makeGreengrassV2Client Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeGreengrassV2Client = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(greengrassV2Service);
    const bindOperationPages = aws.bindOperationPages(greengrassV2Service);
    const listClientDevicesAssociatedWithCoreDeviceOperationDefinition =
      listClientDevicesAssociatedWithCoreDeviceOperation();
    const listComponentVersionsOperationDefinition =
      listComponentVersionsOperation();
    const listComponentsOperationDefinition = listComponentsOperation();
    const listCoreDevicesOperationDefinition = listCoreDevicesOperation();
    const listDeploymentsOperationDefinition = listDeploymentsOperation();
    const listEffectiveDeploymentsOperationDefinition =
      listEffectiveDeploymentsOperation();
    const listInstalledComponentsOperationDefinition =
      listInstalledComponentsOperation();
    return {
      /** Associates a Greengrass service role with IoT Greengrass for your Amazon Web Services account in this Amazon Web Services Region. IoT Greengrass uses this role to verify the identity of client devices and manage core device connectivity information. The role must include the AWSGreengrassResourceAccessRolePolicy managed policy or a custom policy that defines equivalent permissions for the IoT Greengrass features that you use. For more information, see Greengrass service role in the IoT Greengrass Version 2 Developer Guide. */
      associateServiceRoleToAccount: bindOperation(
        associateServiceRoleToAccountOperation(),
      ),
      /** Associates a list of client devices with a core device. Use this API operation to specify which client devices can discover a core device through cloud discovery. With cloud discovery, client devices connect to IoT Greengrass to retrieve associated core devices' connectivity information and certificates. For more information, see Configure cloud discovery in the IoT Greengrass V2 Developer Guide. */
      batchAssociateClientDeviceWithCoreDevice: bindOperation(
        batchAssociateClientDeviceWithCoreDeviceOperation(),
      ),
      /** Disassociates a list of client devices from a core device. After you disassociate a client device from a core device, the client device won't be able to use cloud discovery to retrieve the core device's connectivity information and certificates. */
      batchDisassociateClientDeviceFromCoreDevice: bindOperation(
        batchDisassociateClientDeviceFromCoreDeviceOperation(),
      ),
      /** Cancels a deployment. This operation cancels the deployment for devices that haven't yet received it. If a device already received the deployment, this operation doesn't change anything for that device. */
      cancelDeployment: bindOperation(cancelDeploymentOperation()),
      /** Creates a component. Components are software that run on Greengrass core devices. After you develop and test a component on your core device, you can use this operation to upload your component to IoT Greengrass. Then, you can deploy the component to other core devices. */
      createComponentVersion: bindOperation(createComponentVersionOperation()),
      /** Creates a continuous deployment for a target, which is a Greengrass core device or group of core devices. When you add a new core device to a group of core devices that has a deployment, IoT Greengrass deploys that group's deployment to the new device. */
      createDeployment: bindOperation(createDeploymentOperation()),
      /** Deletes a version of a component from IoT Greengrass. Success means AWS accepted the request. */
      deleteComponent: bindOperation(deleteComponentOperation()),
      /** Deletes a Greengrass core device, which is an IoT thing. This operation removes the core device from the list of core devices. This operation doesn't delete the IoT thing. For more information about how to delete the IoT thing, see DeleteThing in the IoT API Reference. Success means AWS accepted the request. */
      deleteCoreDevice: bindOperation(deleteCoreDeviceOperation()),
      /** Deletes a deployment. To delete an active deployment, you must first cancel it. For more information, see CancelDeployment. Success means AWS accepted the request. */
      deleteDeployment: bindOperation(deleteDeploymentOperation()),
      /** Retrieves metadata for a version of a component. */
      describeComponent: bindOperation(describeComponentOperation()),
      /** Disassociates the Greengrass service role from IoT Greengrass for your Amazon Web Services account in this Amazon Web Services Region. Without a service role, IoT Greengrass can't verify the identity of client devices or manage core device connectivity information. For more information, see Greengrass service role in the IoT Greengrass Version 2 Developer Guide. */
      disassociateServiceRoleFromAccount: bindOperation(
        disassociateServiceRoleFromAccountOperation(),
      ),
      /** Gets the recipe for a version of a component. */
      getComponent: bindOperation(getComponentOperation()),
      /** Gets the pre-signed URL to download a public or a Lambda component artifact. Core devices call this operation to identify the URL that they can use to download an artifact to install. */
      getComponentVersionArtifact: bindOperation(
        getComponentVersionArtifactOperation(),
      ),
      /** Retrieves connectivity information for a Greengrass core device. */
      getConnectivityInfo: bindOperation(getConnectivityInfoOperation()),
      /** Retrieves metadata for a Greengrass core device. */
      getCoreDevice: bindOperation(getCoreDeviceOperation()),
      /** Gets a deployment. Deployments define the components that run on Greengrass core devices. */
      getDeployment: bindOperation(getDeploymentOperation()),
      /** Gets the service role associated with IoT Greengrass for your Amazon Web Services account in this Amazon Web Services Region. IoT Greengrass uses this role to verify the identity of client devices and manage core device connectivity information. For more information, see Greengrass service role in the IoT Greengrass Version 2 Developer Guide. */
      getServiceRoleForAccount: bindOperation(
        getServiceRoleForAccountOperation(),
      ),
      /** Retrieves a paginated list of client devices that are associated with a core device. This call returns one page. Use listClientDevicesAssociatedWithCoreDevicePages to read subsequent pages. */
      listClientDevicesAssociatedWithCoreDevice: bindOperation(
        listClientDevicesAssociatedWithCoreDeviceOperationDefinition,
      ),
      /** Retrieves a paginated list of all versions for a component. Greater versions are listed first. This call returns one page. Use listComponentVersionsPages to read subsequent pages. */
      listComponentVersions: bindOperation(
        listComponentVersionsOperationDefinition,
      ),
      /** Retrieves a paginated list of component summaries. This list includes components that you have permission to view. This call returns one page. Use listComponentsPages to read subsequent pages. */
      listComponents: bindOperation(listComponentsOperationDefinition),
      /** Retrieves a paginated list of Greengrass core devices. This call returns one page. Use listCoreDevicesPages to read subsequent pages. */
      listCoreDevices: bindOperation(listCoreDevicesOperationDefinition),
      /** Retrieves a paginated list of deployments. This call returns one page. Use listDeploymentsPages to read subsequent pages. */
      listDeployments: bindOperation(listDeploymentsOperationDefinition),
      /** Retrieves a paginated list of deployment jobs that IoT Greengrass sends to Greengrass core devices. This call returns one page. Use listEffectiveDeploymentsPages to read subsequent pages. */
      listEffectiveDeployments: bindOperation(
        listEffectiveDeploymentsOperationDefinition,
      ),
      /** Retrieves a paginated list of the components that a Greengrass core device runs. By default, this list doesn't include components that are deployed as dependencies of other components. To include dependencies in the response, set the topologyFilter parameter to ALL. This call returns one page. Use listInstalledComponentsPages to read subsequent pages. */
      listInstalledComponents: bindOperation(
        listInstalledComponentsOperationDefinition,
      ),
      /** Retrieves the list of tags for an IoT Greengrass resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Retrieves a list of components that meet the component, version, and platform requirements of a deployment. Greengrass core devices call this operation when they receive a deployment to identify the components to install. */
      resolveComponentCandidates: bindOperation(
        resolveComponentCandidatesOperation(),
      ),
      /** Adds tags to an IoT Greengrass resource. If a tag already exists for the resource, this operation updates the tag's value. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes a tag from an IoT Greengrass resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates connectivity information for a Greengrass core device. */
      updateConnectivityInfo: bindOperation(updateConnectivityInfoOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listClientDevicesAssociatedWithCoreDevicePages: bindOperationPages(
        listClientDevicesAssociatedWithCoreDeviceOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listComponentVersionsPages: bindOperationPages(
        listComponentVersionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listComponentsPages: bindOperationPages(
        listComponentsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCoreDevicesPages: bindOperationPages(
        listCoreDevicesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDeploymentsPages: bindOperationPages(
        listDeploymentsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listEffectiveDeploymentsPages: bindOperationPages(
        listEffectiveDeploymentsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listInstalledComponentsPages: bindOperationPages(
        listInstalledComponentsOperationDefinition,
      ),
    };
  },
);
