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
  ConflictException as Schemas_ConflictException,
  CreateLandingZoneInput as Schemas_CreateLandingZoneInput,
  CreateLandingZoneResponseContent as Schemas_CreateLandingZoneResponseContent,
  DeleteLandingZoneInput as Schemas_DeleteLandingZoneInput,
  DeleteLandingZoneResponseContent as Schemas_DeleteLandingZoneResponseContent,
  DisableBaselineInput as Schemas_DisableBaselineInput,
  DisableBaselineResponseContent as Schemas_DisableBaselineResponseContent,
  DisableControlInput as Schemas_DisableControlInput,
  DisableControlResponseContent as Schemas_DisableControlResponseContent,
  EnableBaselineInput as Schemas_EnableBaselineInput,
  EnableBaselineResponseContent as Schemas_EnableBaselineResponseContent,
  EnableControlInput as Schemas_EnableControlInput,
  EnableControlResponseContent as Schemas_EnableControlResponseContent,
  GetBaselineInput as Schemas_GetBaselineInput,
  GetBaselineOperationInput as Schemas_GetBaselineOperationInput,
  GetBaselineOperationResponseContent as Schemas_GetBaselineOperationResponseContent,
  GetBaselineResponseContent as Schemas_GetBaselineResponseContent,
  GetControlOperationInput as Schemas_GetControlOperationInput,
  GetControlOperationResponseContent as Schemas_GetControlOperationResponseContent,
  GetEnabledBaselineInput as Schemas_GetEnabledBaselineInput,
  GetEnabledBaselineResponseContent as Schemas_GetEnabledBaselineResponseContent,
  GetEnabledControlInput as Schemas_GetEnabledControlInput,
  GetEnabledControlResponseContent as Schemas_GetEnabledControlResponseContent,
  GetLandingZoneInput as Schemas_GetLandingZoneInput,
  GetLandingZoneOperationInput as Schemas_GetLandingZoneOperationInput,
  GetLandingZoneOperationResponseContent as Schemas_GetLandingZoneOperationResponseContent,
  GetLandingZoneResponseContent as Schemas_GetLandingZoneResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListBaselinesInput as Schemas_ListBaselinesInput,
  ListBaselinesResponseContent as Schemas_ListBaselinesResponseContent,
  ListControlOperationsInput as Schemas_ListControlOperationsInput,
  ListControlOperationsResponseContent as Schemas_ListControlOperationsResponseContent,
  ListEnabledBaselinesInput as Schemas_ListEnabledBaselinesInput,
  ListEnabledBaselinesResponseContent as Schemas_ListEnabledBaselinesResponseContent,
  ListEnabledControlsInput as Schemas_ListEnabledControlsInput,
  ListEnabledControlsResponseContent as Schemas_ListEnabledControlsResponseContent,
  ListLandingZoneOperationsInput as Schemas_ListLandingZoneOperationsInput,
  ListLandingZoneOperationsResponseContent as Schemas_ListLandingZoneOperationsResponseContent,
  ListLandingZonesInput as Schemas_ListLandingZonesInput,
  ListLandingZonesResponseContent as Schemas_ListLandingZonesResponseContent,
  ListTagsForResourceInput as Schemas_ListTagsForResourceInput,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ResetEnabledBaselineInput as Schemas_ResetEnabledBaselineInput,
  ResetEnabledBaselineResponseContent as Schemas_ResetEnabledBaselineResponseContent,
  ResetEnabledControlInput as Schemas_ResetEnabledControlInput,
  ResetEnabledControlResponseContent as Schemas_ResetEnabledControlResponseContent,
  ResetLandingZoneInput as Schemas_ResetLandingZoneInput,
  ResetLandingZoneResponseContent as Schemas_ResetLandingZoneResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  TagResourceInput as Schemas_TagResourceInput,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceInput as Schemas_UntagResourceInput,
  UpdateEnabledBaselineInput as Schemas_UpdateEnabledBaselineInput,
  UpdateEnabledBaselineResponseContent as Schemas_UpdateEnabledBaselineResponseContent,
  UpdateEnabledControlInput as Schemas_UpdateEnabledControlInput,
  UpdateEnabledControlResponseContent as Schemas_UpdateEnabledControlResponseContent,
  UpdateLandingZoneInput as Schemas_UpdateLandingZoneInput,
  UpdateLandingZoneResponseContent as Schemas_UpdateLandingZoneResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const controlTowerService: AwsServiceDefinition = {
  service: "com.amazonaws.controltower#AWSControlTowerApis",
  version: "2018-05-10",
  protocol: "restJson1",
  signingName: "controltower",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://controltower.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://controltower.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://controltower.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://controltower.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://controltower.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://controltower.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://controltower-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://controltower-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://controltower-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://controltower-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://controltower-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://controltower-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://controltower.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://controltower.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://controltower.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://controltower.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://controltower.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://controltower.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://controltower-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://controltower-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://controltower-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://controltower-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://controltower-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://controltower-fips.{region}.api.amazonwebservices.eu",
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

const controlTowerErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const controlTowerErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const controlTowerErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: Schemas_InternalServerException,
};

const controlTowerErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: Schemas_ThrottlingException,
};

const controlTowerErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const controlTowerErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const controlTowerErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const createLandingZoneOperation = () =>
  ({
    name: "CreateLandingZone",
    method: "POST",
    path: "/create-landingzone",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateLandingZoneInput.mapFields(
        FxStruct_pick(["manifest", "version", "remediationTypes", "tags"]),
      ),
    },
    input: Schemas_CreateLandingZoneInput,
    output: Schemas_CreateLandingZoneResponseContent,
    errors: [
      controlTowerErrorAccessDeniedException,
      controlTowerErrorConflictException,
      controlTowerErrorInternalServerException,
      controlTowerErrorThrottlingException,
      controlTowerErrorValidationException,
    ],
  }) as const;

const deleteLandingZoneOperation = () =>
  ({
    name: "DeleteLandingZone",
    method: "POST",
    path: "/delete-landingzone",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DeleteLandingZoneInput.mapFields(
        FxStruct_pick(["landingZoneIdentifier"]),
      ),
    },
    input: Schemas_DeleteLandingZoneInput,
    output: Schemas_DeleteLandingZoneResponseContent,
    errors: [
      controlTowerErrorAccessDeniedException,
      controlTowerErrorConflictException,
      controlTowerErrorInternalServerException,
      controlTowerErrorResourceNotFoundException,
      controlTowerErrorThrottlingException,
      controlTowerErrorValidationException,
    ],
  }) as const;

const disableBaselineOperation = () =>
  ({
    name: "DisableBaseline",
    method: "POST",
    path: "/disable-baseline",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DisableBaselineInput.mapFields(
        FxStruct_pick(["enabledBaselineIdentifier"]),
      ),
    },
    input: Schemas_DisableBaselineInput,
    output: Schemas_DisableBaselineResponseContent,
    errors: [
      controlTowerErrorAccessDeniedException,
      controlTowerErrorConflictException,
      controlTowerErrorInternalServerException,
      controlTowerErrorResourceNotFoundException,
      controlTowerErrorServiceQuotaExceededException,
      controlTowerErrorThrottlingException,
      controlTowerErrorValidationException,
    ],
  }) as const;

const disableControlOperation = () =>
  ({
    name: "DisableControl",
    method: "POST",
    path: "/disable-control",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DisableControlInput.mapFields(
        FxStruct_pick([
          "targetIdentifier",
          "enabledControlIdentifier",
          "controlIdentifier",
        ]),
      ),
    },
    input: Schemas_DisableControlInput,
    output: Schemas_DisableControlResponseContent,
    errors: [
      controlTowerErrorAccessDeniedException,
      controlTowerErrorConflictException,
      controlTowerErrorInternalServerException,
      controlTowerErrorResourceNotFoundException,
      controlTowerErrorServiceQuotaExceededException,
      controlTowerErrorThrottlingException,
      controlTowerErrorValidationException,
    ],
  }) as const;

const enableBaselineOperation = () =>
  ({
    name: "EnableBaseline",
    method: "POST",
    path: "/enable-baseline",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_EnableBaselineInput.mapFields(
        FxStruct_pick([
          "baselineVersion",
          "targetIdentifier",
          "baselineIdentifier",
          "parameters",
          "tags",
        ]),
      ),
    },
    input: Schemas_EnableBaselineInput,
    output: Schemas_EnableBaselineResponseContent,
    errors: [
      controlTowerErrorAccessDeniedException,
      controlTowerErrorConflictException,
      controlTowerErrorInternalServerException,
      controlTowerErrorResourceNotFoundException,
      controlTowerErrorServiceQuotaExceededException,
      controlTowerErrorThrottlingException,
      controlTowerErrorValidationException,
    ],
  }) as const;

const enableControlOperation = () =>
  ({
    name: "EnableControl",
    method: "POST",
    path: "/enable-control",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_EnableControlInput.mapFields(
        FxStruct_pick([
          "targetIdentifier",
          "controlIdentifier",
          "parameters",
          "tags",
        ]),
      ),
    },
    input: Schemas_EnableControlInput,
    output: Schemas_EnableControlResponseContent,
    errors: [
      controlTowerErrorAccessDeniedException,
      controlTowerErrorConflictException,
      controlTowerErrorInternalServerException,
      controlTowerErrorResourceNotFoundException,
      controlTowerErrorServiceQuotaExceededException,
      controlTowerErrorThrottlingException,
      controlTowerErrorValidationException,
    ],
  }) as const;

const getBaselineOperation = () =>
  ({
    name: "GetBaseline",
    method: "POST",
    path: "/get-baseline",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetBaselineInput.mapFields(
        FxStruct_pick(["baselineIdentifier"]),
      ),
    },
    input: Schemas_GetBaselineInput,
    output: Schemas_GetBaselineResponseContent,
    errors: [
      controlTowerErrorAccessDeniedException,
      controlTowerErrorInternalServerException,
      controlTowerErrorResourceNotFoundException,
      controlTowerErrorThrottlingException,
      controlTowerErrorValidationException,
    ],
  }) as const;

const getBaselineOperationOperation = () =>
  ({
    name: "GetBaselineOperation",
    method: "POST",
    path: "/get-baseline-operation",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetBaselineOperationInput.mapFields(
        FxStruct_pick(["operationIdentifier"]),
      ),
    },
    input: Schemas_GetBaselineOperationInput,
    output: Schemas_GetBaselineOperationResponseContent,
    errors: [
      controlTowerErrorAccessDeniedException,
      controlTowerErrorInternalServerException,
      controlTowerErrorResourceNotFoundException,
      controlTowerErrorThrottlingException,
      controlTowerErrorValidationException,
    ],
  }) as const;

const getControlOperationOperation = () =>
  ({
    name: "GetControlOperation",
    method: "POST",
    path: "/get-control-operation",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetControlOperationInput.mapFields(
        FxStruct_pick(["operationIdentifier"]),
      ),
    },
    input: Schemas_GetControlOperationInput,
    output: Schemas_GetControlOperationResponseContent,
    errors: [
      controlTowerErrorAccessDeniedException,
      controlTowerErrorInternalServerException,
      controlTowerErrorResourceNotFoundException,
      controlTowerErrorThrottlingException,
      controlTowerErrorValidationException,
    ],
  }) as const;

const getEnabledBaselineOperation = () =>
  ({
    name: "GetEnabledBaseline",
    method: "POST",
    path: "/get-enabled-baseline",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetEnabledBaselineInput.mapFields(
        FxStruct_pick(["enabledBaselineIdentifier"]),
      ),
    },
    input: Schemas_GetEnabledBaselineInput,
    output: Schemas_GetEnabledBaselineResponseContent,
    errors: [
      controlTowerErrorAccessDeniedException,
      controlTowerErrorInternalServerException,
      controlTowerErrorResourceNotFoundException,
      controlTowerErrorThrottlingException,
      controlTowerErrorValidationException,
    ],
  }) as const;

const getEnabledControlOperation = () =>
  ({
    name: "GetEnabledControl",
    method: "POST",
    path: "/get-enabled-control",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetEnabledControlInput.mapFields(
        FxStruct_pick(["enabledControlIdentifier"]),
      ),
    },
    input: Schemas_GetEnabledControlInput,
    output: Schemas_GetEnabledControlResponseContent,
    errors: [
      controlTowerErrorAccessDeniedException,
      controlTowerErrorInternalServerException,
      controlTowerErrorResourceNotFoundException,
      controlTowerErrorThrottlingException,
      controlTowerErrorValidationException,
    ],
  }) as const;

const getLandingZoneOperation = () =>
  ({
    name: "GetLandingZone",
    method: "POST",
    path: "/get-landingzone",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetLandingZoneInput.mapFields(
        FxStruct_pick(["landingZoneIdentifier"]),
      ),
    },
    input: Schemas_GetLandingZoneInput,
    output: Schemas_GetLandingZoneResponseContent,
    errors: [
      controlTowerErrorAccessDeniedException,
      controlTowerErrorInternalServerException,
      controlTowerErrorResourceNotFoundException,
      controlTowerErrorThrottlingException,
      controlTowerErrorValidationException,
    ],
  }) as const;

const getLandingZoneOperationOperation = () =>
  ({
    name: "GetLandingZoneOperation",
    method: "POST",
    path: "/get-landingzone-operation",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetLandingZoneOperationInput.mapFields(
        FxStruct_pick(["operationIdentifier"]),
      ),
    },
    input: Schemas_GetLandingZoneOperationInput,
    output: Schemas_GetLandingZoneOperationResponseContent,
    errors: [
      controlTowerErrorAccessDeniedException,
      controlTowerErrorInternalServerException,
      controlTowerErrorResourceNotFoundException,
      controlTowerErrorThrottlingException,
      controlTowerErrorValidationException,
    ],
  }) as const;

const listBaselinesOperation = () =>
  ({
    name: "ListBaselines",
    method: "POST",
    path: "/list-baselines",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListBaselinesInput.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListBaselinesInput,
    output: Schemas_ListBaselinesResponseContent,
    errors: [
      controlTowerErrorAccessDeniedException,
      controlTowerErrorInternalServerException,
      controlTowerErrorThrottlingException,
      controlTowerErrorValidationException,
    ],
  }) as const;

const listControlOperationsOperation = () =>
  ({
    name: "ListControlOperations",
    method: "POST",
    path: "/list-control-operations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListControlOperationsInput.mapFields(
        FxStruct_pick(["filter", "nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListControlOperationsInput,
    output: Schemas_ListControlOperationsResponseContent,
    errors: [
      controlTowerErrorAccessDeniedException,
      controlTowerErrorInternalServerException,
      controlTowerErrorThrottlingException,
      controlTowerErrorValidationException,
    ],
  }) as const;

const listEnabledBaselinesOperation = () =>
  ({
    name: "ListEnabledBaselines",
    method: "POST",
    path: "/list-enabled-baselines",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListEnabledBaselinesInput.mapFields(
        FxStruct_pick(["filter", "includeChildren", "nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListEnabledBaselinesInput,
    output: Schemas_ListEnabledBaselinesResponseContent,
    errors: [
      controlTowerErrorAccessDeniedException,
      controlTowerErrorInternalServerException,
      controlTowerErrorThrottlingException,
      controlTowerErrorValidationException,
    ],
  }) as const;

const listEnabledControlsOperation = () =>
  ({
    name: "ListEnabledControls",
    method: "POST",
    path: "/list-enabled-controls",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListEnabledControlsInput.mapFields(
        FxStruct_pick([
          "filter",
          "targetIdentifier",
          "includeChildren",
          "nextToken",
          "maxResults",
        ]),
      ),
    },
    input: Schemas_ListEnabledControlsInput,
    output: Schemas_ListEnabledControlsResponseContent,
    errors: [
      controlTowerErrorAccessDeniedException,
      controlTowerErrorInternalServerException,
      controlTowerErrorResourceNotFoundException,
      controlTowerErrorThrottlingException,
      controlTowerErrorValidationException,
    ],
  }) as const;

const listLandingZoneOperationsOperation = () =>
  ({
    name: "ListLandingZoneOperations",
    method: "POST",
    path: "/list-landingzone-operations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListLandingZoneOperationsInput.mapFields(
        FxStruct_pick(["filter", "nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListLandingZoneOperationsInput,
    output: Schemas_ListLandingZoneOperationsResponseContent,
    errors: [
      controlTowerErrorAccessDeniedException,
      controlTowerErrorInternalServerException,
      controlTowerErrorThrottlingException,
      controlTowerErrorValidationException,
    ],
  }) as const;

const listLandingZonesOperation = () =>
  ({
    name: "ListLandingZones",
    method: "POST",
    path: "/list-landingzones",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListLandingZonesInput.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListLandingZonesInput,
    output: Schemas_ListLandingZonesResponseContent,
    errors: [
      controlTowerErrorAccessDeniedException,
      controlTowerErrorInternalServerException,
      controlTowerErrorThrottlingException,
      controlTowerErrorValidationException,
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
      controlTowerErrorInternalServerException,
      controlTowerErrorResourceNotFoundException,
      controlTowerErrorValidationException,
    ],
  }) as const;

const resetEnabledBaselineOperation = () =>
  ({
    name: "ResetEnabledBaseline",
    method: "POST",
    path: "/reset-enabled-baseline",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ResetEnabledBaselineInput.mapFields(
        FxStruct_pick(["enabledBaselineIdentifier"]),
      ),
    },
    input: Schemas_ResetEnabledBaselineInput,
    output: Schemas_ResetEnabledBaselineResponseContent,
    errors: [
      controlTowerErrorAccessDeniedException,
      controlTowerErrorConflictException,
      controlTowerErrorInternalServerException,
      controlTowerErrorResourceNotFoundException,
      controlTowerErrorServiceQuotaExceededException,
      controlTowerErrorThrottlingException,
      controlTowerErrorValidationException,
    ],
  }) as const;

const resetEnabledControlOperation = () =>
  ({
    name: "ResetEnabledControl",
    method: "POST",
    path: "/reset-enabled-control",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ResetEnabledControlInput.mapFields(
        FxStruct_pick(["enabledControlIdentifier"]),
      ),
    },
    input: Schemas_ResetEnabledControlInput,
    output: Schemas_ResetEnabledControlResponseContent,
    errors: [
      controlTowerErrorAccessDeniedException,
      controlTowerErrorConflictException,
      controlTowerErrorInternalServerException,
      controlTowerErrorResourceNotFoundException,
      controlTowerErrorServiceQuotaExceededException,
      controlTowerErrorThrottlingException,
      controlTowerErrorValidationException,
    ],
  }) as const;

const resetLandingZoneOperation = () =>
  ({
    name: "ResetLandingZone",
    method: "POST",
    path: "/reset-landingzone",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ResetLandingZoneInput.mapFields(
        FxStruct_pick(["landingZoneIdentifier"]),
      ),
    },
    input: Schemas_ResetLandingZoneInput,
    output: Schemas_ResetLandingZoneResponseContent,
    errors: [
      controlTowerErrorAccessDeniedException,
      controlTowerErrorConflictException,
      controlTowerErrorInternalServerException,
      controlTowerErrorResourceNotFoundException,
      controlTowerErrorThrottlingException,
      controlTowerErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tags/:resourceArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_TagResourceInput.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      payload: Schemas_TagResourceInput.mapFields(FxStruct_pick(["tags"])),
    },
    input: Schemas_TagResourceInput,
    output: HttpApiSchema_Empty(204),
    errors: [
      controlTowerErrorInternalServerException,
      controlTowerErrorResourceNotFoundException,
      controlTowerErrorValidationException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/tags/:resourceArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_UntagResourceInput.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      query: Schemas_UntagResourceInput.mapFields(FxStruct_pick(["tagKeys"])),
    },
    input: Schemas_UntagResourceInput,
    output: HttpApiSchema_Empty(204),
    errors: [
      controlTowerErrorInternalServerException,
      controlTowerErrorResourceNotFoundException,
      controlTowerErrorValidationException,
    ],
  }) as const;

const updateEnabledBaselineOperation = () =>
  ({
    name: "UpdateEnabledBaseline",
    method: "POST",
    path: "/update-enabled-baseline",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateEnabledBaselineInput.mapFields(
        FxStruct_pick([
          "enabledBaselineIdentifier",
          "baselineVersion",
          "parameters",
        ]),
      ),
    },
    input: Schemas_UpdateEnabledBaselineInput,
    output: Schemas_UpdateEnabledBaselineResponseContent,
    errors: [
      controlTowerErrorAccessDeniedException,
      controlTowerErrorConflictException,
      controlTowerErrorInternalServerException,
      controlTowerErrorResourceNotFoundException,
      controlTowerErrorServiceQuotaExceededException,
      controlTowerErrorThrottlingException,
      controlTowerErrorValidationException,
    ],
  }) as const;

const updateEnabledControlOperation = () =>
  ({
    name: "UpdateEnabledControl",
    method: "POST",
    path: "/update-enabled-control",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateEnabledControlInput.mapFields(
        FxStruct_pick(["enabledControlIdentifier", "parameters"]),
      ),
    },
    input: Schemas_UpdateEnabledControlInput,
    output: Schemas_UpdateEnabledControlResponseContent,
    errors: [
      controlTowerErrorAccessDeniedException,
      controlTowerErrorConflictException,
      controlTowerErrorInternalServerException,
      controlTowerErrorResourceNotFoundException,
      controlTowerErrorServiceQuotaExceededException,
      controlTowerErrorThrottlingException,
      controlTowerErrorValidationException,
    ],
  }) as const;

const updateLandingZoneOperation = () =>
  ({
    name: "UpdateLandingZone",
    method: "POST",
    path: "/update-landingzone",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateLandingZoneInput.mapFields(
        FxStruct_pick([
          "manifest",
          "landingZoneIdentifier",
          "version",
          "remediationTypes",
        ]),
      ),
    },
    input: Schemas_UpdateLandingZoneInput,
    output: Schemas_UpdateLandingZoneResponseContent,
    errors: [
      controlTowerErrorAccessDeniedException,
      controlTowerErrorConflictException,
      controlTowerErrorInternalServerException,
      controlTowerErrorResourceNotFoundException,
      controlTowerErrorThrottlingException,
      controlTowerErrorValidationException,
    ],
  }) as const;

/** Creates a new landing zone. This API call starts an asynchronous operation that creates and configures a landing zone, based on the parameters specified in the manifest JSON file. */
export const makeCreateLandingZone = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(controlTowerService)(createLandingZoneOperation()),
  );

/** Decommissions a landing zone. This API call starts an asynchronous operation that deletes Amazon Web Services Control Tower resources deployed in accounts managed by Amazon Web Services Control Tower. */
export const makeDeleteLandingZone = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(controlTowerService)(deleteLandingZoneOperation()),
  );

/** Disable an EnabledBaseline resource on the specified Target. This API starts an asynchronous operation to remove all resources deployed as part of the baseline enablement. The resource will vary depending on the enabled baseline. For usage examples, see the Amazon Web Services Control Tower User Guide . */
export const makeDisableBaseline = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(controlTowerService)(disableBaselineOperation()),
  );

/** This API call turns off a control. It starts an asynchronous operation that deletes Amazon Web Services resources on the specified organizational unit and the accounts it contains. The resources will vary according to the control that you specify. For usage examples, see the Controls Reference Guide . */
export const makeDisableControl = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(controlTowerService)(disableControlOperation()),
  );

/** Enable (apply) a Baseline to a Target. This API starts an asynchronous operation to deploy resources specified by the Baseline to the specified Target. For usage examples, see the Amazon Web Services Control Tower User Guide . */
export const makeEnableBaseline = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(controlTowerService)(enableBaselineOperation()),
  );

/** This API call activates a control. It starts an asynchronous operation that creates Amazon Web Services resources on the specified organizational unit and the accounts it contains. The resources created will vary according to the control that you specify. For usage examples, see the Controls Reference Guide . */
export const makeEnableControl = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(controlTowerService)(enableControlOperation()),
  );

/** Retrieve details about an existing Baseline resource by specifying its identifier. For usage examples, see the Amazon Web Services Control Tower User Guide . */
export const makeGetBaseline = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(controlTowerService)(getBaselineOperation()),
  );

/** Returns the details of an asynchronous baseline operation, as initiated by any of these APIs: EnableBaseline, DisableBaseline, UpdateEnabledBaseline, ResetEnabledBaseline. A status message is displayed in case of operation failure. For usage examples, see the Amazon Web Services Control Tower User Guide . */
export const makeGetBaselineOperation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(controlTowerService)(getBaselineOperationOperation()),
  );

/** Returns the status of a particular EnableControl or DisableControl operation. Displays a message in case of error. Details for an operation are available for 90 days. For usage examples, see the Controls Reference Guide . */
export const makeGetControlOperation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(controlTowerService)(getControlOperationOperation()),
  );

/** Retrieve details of an EnabledBaseline resource by specifying its identifier. */
export const makeGetEnabledBaseline = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(controlTowerService)(getEnabledBaselineOperation()),
  );

/** Retrieves details about an enabled control. For usage examples, see the Controls Reference Guide . */
export const makeGetEnabledControl = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(controlTowerService)(getEnabledControlOperation()),
  );

/** Returns details about the landing zone. Displays a message in case of error. */
export const makeGetLandingZone = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(controlTowerService)(getLandingZoneOperation()),
  );

/** Returns the status of the specified landing zone operation. Details for an operation are available for 90 days. */
export const makeGetLandingZoneOperation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(controlTowerService)(getLandingZoneOperationOperation()),
  );

/** Returns a summary list of all available baselines. For usage examples, see the Amazon Web Services Control Tower User Guide . This call returns one page. Use listBaselinesPages to read subsequent pages. */
export const makeListBaselines = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(controlTowerService)(listBaselinesOperation()),
  );

/** Provides a list of operations in progress or queued. For usage examples, see ListControlOperation examples. This call returns one page. Use listControlOperationsPages to read subsequent pages. */
export const makeListControlOperations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(controlTowerService)(listControlOperationsOperation()),
  );

/** Returns a list of summaries describing EnabledBaseline resources. You can filter the list by the corresponding Baseline or Target of the EnabledBaseline resources. For usage examples, see the Amazon Web Services Control Tower User Guide . This call returns one page. Use listEnabledBaselinesPages to read subsequent pages. */
export const makeListEnabledBaselines = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(controlTowerService)(listEnabledBaselinesOperation()),
  );

/** Lists the controls enabled by Amazon Web Services Control Tower on the specified organizational unit and the accounts it contains. For usage examples, see the Controls Reference Guide . This call returns one page. Use listEnabledControlsPages to read subsequent pages. */
export const makeListEnabledControls = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(controlTowerService)(listEnabledControlsOperation()),
  );

/** Lists all landing zone operations from the past 90 days. Results are sorted by time, with the most recent operation first. This call returns one page. Use listLandingZoneOperationsPages to read subsequent pages. */
export const makeListLandingZoneOperations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(controlTowerService)(
      listLandingZoneOperationsOperation(),
    ),
  );

/** Returns the landing zone ARN for the landing zone deployed in your managed account. This API also creates an ARN for existing accounts that do not yet have a landing zone ARN. This call returns one page. Use listLandingZonesPages to read subsequent pages. */
export const makeListLandingZones = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(controlTowerService)(listLandingZonesOperation()),
  );

/** Returns a list of tags associated with the resource. For usage examples, see the Controls Reference Guide . */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(controlTowerService)(listTagsForResourceOperation()),
  );

/** Re-enables an EnabledBaseline resource. For example, this API can re-apply the existing Baseline after a new member account is moved to the target OU. For usage examples, see the Amazon Web Services Control Tower User Guide . */
export const makeResetEnabledBaseline = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(controlTowerService)(resetEnabledBaselineOperation()),
  );

/** Resets an enabled control. Does not work for controls implemented with SCPs. */
export const makeResetEnabledControl = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(controlTowerService)(resetEnabledControlOperation()),
  );

/** This API call resets a landing zone. It starts an asynchronous operation that resets the landing zone to the parameters specified in the original configuration, which you specified in the manifest file. Nothing in the manifest file's original landing zone configuration is changed during the reset process, by default. This API is not the same as a rollback of a landing zone version, which is not a supported operation. */
export const makeResetLandingZone = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(controlTowerService)(resetLandingZoneOperation()),
  );

/** Applies tags to a resource. For usage examples, see the Controls Reference Guide . Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(controlTowerService)(tagResourceOperation()),
  );

/** Removes tags from a resource. For usage examples, see the Controls Reference Guide . Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(controlTowerService)(untagResourceOperation()),
  );

/** Updates an EnabledBaseline resource's applied parameters or version. For usage examples, see the Amazon Web Services Control Tower User Guide . */
export const makeUpdateEnabledBaseline = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(controlTowerService)(updateEnabledBaselineOperation()),
  );

/** Updates the configuration of an already enabled control. */
export const makeUpdateEnabledControl = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(controlTowerService)(updateEnabledControlOperation()),
  );

/** This API call updates the landing zone. It starts an asynchronous operation that updates the landing zone based on the new landing zone version, or on the changed parameters specified in the updated manifest file. */
export const makeUpdateLandingZone = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(controlTowerService)(updateLandingZoneOperation()),
  );

/** The makeControlTowerClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeControlTowerClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(controlTowerService);
    const bindOperationPages = aws.bindOperationPages(controlTowerService);
    const listBaselinesOperationDefinition = listBaselinesOperation();
    const listControlOperationsOperationDefinition =
      listControlOperationsOperation();
    const listEnabledBaselinesOperationDefinition =
      listEnabledBaselinesOperation();
    const listEnabledControlsOperationDefinition =
      listEnabledControlsOperation();
    const listLandingZoneOperationsOperationDefinition =
      listLandingZoneOperationsOperation();
    const listLandingZonesOperationDefinition = listLandingZonesOperation();
    return {
      /** Creates a new landing zone. This API call starts an asynchronous operation that creates and configures a landing zone, based on the parameters specified in the manifest JSON file. */
      createLandingZone: bindOperation(createLandingZoneOperation()),
      /** Decommissions a landing zone. This API call starts an asynchronous operation that deletes Amazon Web Services Control Tower resources deployed in accounts managed by Amazon Web Services Control Tower. */
      deleteLandingZone: bindOperation(deleteLandingZoneOperation()),
      /** Disable an EnabledBaseline resource on the specified Target. This API starts an asynchronous operation to remove all resources deployed as part of the baseline enablement. The resource will vary depending on the enabled baseline. For usage examples, see the Amazon Web Services Control Tower User Guide . */
      disableBaseline: bindOperation(disableBaselineOperation()),
      /** This API call turns off a control. It starts an asynchronous operation that deletes Amazon Web Services resources on the specified organizational unit and the accounts it contains. The resources will vary according to the control that you specify. For usage examples, see the Controls Reference Guide . */
      disableControl: bindOperation(disableControlOperation()),
      /** Enable (apply) a Baseline to a Target. This API starts an asynchronous operation to deploy resources specified by the Baseline to the specified Target. For usage examples, see the Amazon Web Services Control Tower User Guide . */
      enableBaseline: bindOperation(enableBaselineOperation()),
      /** This API call activates a control. It starts an asynchronous operation that creates Amazon Web Services resources on the specified organizational unit and the accounts it contains. The resources created will vary according to the control that you specify. For usage examples, see the Controls Reference Guide . */
      enableControl: bindOperation(enableControlOperation()),
      /** Retrieve details about an existing Baseline resource by specifying its identifier. For usage examples, see the Amazon Web Services Control Tower User Guide . */
      getBaseline: bindOperation(getBaselineOperation()),
      /** Returns the details of an asynchronous baseline operation, as initiated by any of these APIs: EnableBaseline, DisableBaseline, UpdateEnabledBaseline, ResetEnabledBaseline. A status message is displayed in case of operation failure. For usage examples, see the Amazon Web Services Control Tower User Guide . */
      getBaselineOperation: bindOperation(getBaselineOperationOperation()),
      /** Returns the status of a particular EnableControl or DisableControl operation. Displays a message in case of error. Details for an operation are available for 90 days. For usage examples, see the Controls Reference Guide . */
      getControlOperation: bindOperation(getControlOperationOperation()),
      /** Retrieve details of an EnabledBaseline resource by specifying its identifier. */
      getEnabledBaseline: bindOperation(getEnabledBaselineOperation()),
      /** Retrieves details about an enabled control. For usage examples, see the Controls Reference Guide . */
      getEnabledControl: bindOperation(getEnabledControlOperation()),
      /** Returns details about the landing zone. Displays a message in case of error. */
      getLandingZone: bindOperation(getLandingZoneOperation()),
      /** Returns the status of the specified landing zone operation. Details for an operation are available for 90 days. */
      getLandingZoneOperation: bindOperation(
        getLandingZoneOperationOperation(),
      ),
      /** Returns a summary list of all available baselines. For usage examples, see the Amazon Web Services Control Tower User Guide . This call returns one page. Use listBaselinesPages to read subsequent pages. */
      listBaselines: bindOperation(listBaselinesOperationDefinition),
      /** Provides a list of operations in progress or queued. For usage examples, see ListControlOperation examples. This call returns one page. Use listControlOperationsPages to read subsequent pages. */
      listControlOperations: bindOperation(
        listControlOperationsOperationDefinition,
      ),
      /** Returns a list of summaries describing EnabledBaseline resources. You can filter the list by the corresponding Baseline or Target of the EnabledBaseline resources. For usage examples, see the Amazon Web Services Control Tower User Guide . This call returns one page. Use listEnabledBaselinesPages to read subsequent pages. */
      listEnabledBaselines: bindOperation(
        listEnabledBaselinesOperationDefinition,
      ),
      /** Lists the controls enabled by Amazon Web Services Control Tower on the specified organizational unit and the accounts it contains. For usage examples, see the Controls Reference Guide . This call returns one page. Use listEnabledControlsPages to read subsequent pages. */
      listEnabledControls: bindOperation(
        listEnabledControlsOperationDefinition,
      ),
      /** Lists all landing zone operations from the past 90 days. Results are sorted by time, with the most recent operation first. This call returns one page. Use listLandingZoneOperationsPages to read subsequent pages. */
      listLandingZoneOperations: bindOperation(
        listLandingZoneOperationsOperationDefinition,
      ),
      /** Returns the landing zone ARN for the landing zone deployed in your managed account. This API also creates an ARN for existing accounts that do not yet have a landing zone ARN. This call returns one page. Use listLandingZonesPages to read subsequent pages. */
      listLandingZones: bindOperation(listLandingZonesOperationDefinition),
      /** Returns a list of tags associated with the resource. For usage examples, see the Controls Reference Guide . */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Re-enables an EnabledBaseline resource. For example, this API can re-apply the existing Baseline after a new member account is moved to the target OU. For usage examples, see the Amazon Web Services Control Tower User Guide . */
      resetEnabledBaseline: bindOperation(resetEnabledBaselineOperation()),
      /** Resets an enabled control. Does not work for controls implemented with SCPs. */
      resetEnabledControl: bindOperation(resetEnabledControlOperation()),
      /** This API call resets a landing zone. It starts an asynchronous operation that resets the landing zone to the parameters specified in the original configuration, which you specified in the manifest file. Nothing in the manifest file's original landing zone configuration is changed during the reset process, by default. This API is not the same as a rollback of a landing zone version, which is not a supported operation. */
      resetLandingZone: bindOperation(resetLandingZoneOperation()),
      /** Applies tags to a resource. For usage examples, see the Controls Reference Guide . Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes tags from a resource. For usage examples, see the Controls Reference Guide . Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates an EnabledBaseline resource's applied parameters or version. For usage examples, see the Amazon Web Services Control Tower User Guide . */
      updateEnabledBaseline: bindOperation(updateEnabledBaselineOperation()),
      /** Updates the configuration of an already enabled control. */
      updateEnabledControl: bindOperation(updateEnabledControlOperation()),
      /** This API call updates the landing zone. It starts an asynchronous operation that updates the landing zone based on the new landing zone version, or on the changed parameters specified in the updated manifest file. */
      updateLandingZone: bindOperation(updateLandingZoneOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listBaselinesPages: bindOperationPages(listBaselinesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listControlOperationsPages: bindOperationPages(
        listControlOperationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listEnabledBaselinesPages: bindOperationPages(
        listEnabledBaselinesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listEnabledControlsPages: bindOperationPages(
        listEnabledControlsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listLandingZoneOperationsPages: bindOperationPages(
        listLandingZoneOperationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listLandingZonesPages: bindOperationPages(
        listLandingZonesOperationDefinition,
      ),
    };
  },
);
