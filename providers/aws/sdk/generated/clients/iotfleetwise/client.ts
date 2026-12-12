import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  AssociateVehicleFleetRequest as Schemas_AssociateVehicleFleetRequest,
  BatchCreateVehicleRequest as Schemas_BatchCreateVehicleRequest,
  BatchCreateVehicleResponse as Schemas_BatchCreateVehicleResponse,
  BatchUpdateVehicleRequest as Schemas_BatchUpdateVehicleRequest,
  BatchUpdateVehicleResponse as Schemas_BatchUpdateVehicleResponse,
  ConflictException as Schemas_ConflictException,
  CreateCampaignRequest as Schemas_CreateCampaignRequest,
  CreateCampaignResponse as Schemas_CreateCampaignResponse,
  CreateDecoderManifestRequest as Schemas_CreateDecoderManifestRequest,
  CreateDecoderManifestResponse as Schemas_CreateDecoderManifestResponse,
  CreateFleetRequest as Schemas_CreateFleetRequest,
  CreateFleetResponse as Schemas_CreateFleetResponse,
  CreateModelManifestRequest as Schemas_CreateModelManifestRequest,
  CreateModelManifestResponse as Schemas_CreateModelManifestResponse,
  CreateSignalCatalogRequest as Schemas_CreateSignalCatalogRequest,
  CreateSignalCatalogResponse as Schemas_CreateSignalCatalogResponse,
  CreateStateTemplateRequest as Schemas_CreateStateTemplateRequest,
  CreateStateTemplateResponse as Schemas_CreateStateTemplateResponse,
  CreateVehicleRequest as Schemas_CreateVehicleRequest,
  CreateVehicleResponse as Schemas_CreateVehicleResponse,
  DecoderManifestValidationException as Schemas_DecoderManifestValidationException,
  DeleteCampaignRequest as Schemas_DeleteCampaignRequest,
  DeleteCampaignResponse as Schemas_DeleteCampaignResponse,
  DeleteDecoderManifestRequest as Schemas_DeleteDecoderManifestRequest,
  DeleteDecoderManifestResponse as Schemas_DeleteDecoderManifestResponse,
  DeleteFleetRequest as Schemas_DeleteFleetRequest,
  DeleteFleetResponse as Schemas_DeleteFleetResponse,
  DeleteModelManifestRequest as Schemas_DeleteModelManifestRequest,
  DeleteModelManifestResponse as Schemas_DeleteModelManifestResponse,
  DeleteSignalCatalogRequest as Schemas_DeleteSignalCatalogRequest,
  DeleteSignalCatalogResponse as Schemas_DeleteSignalCatalogResponse,
  DeleteStateTemplateRequest as Schemas_DeleteStateTemplateRequest,
  DeleteStateTemplateResponse as Schemas_DeleteStateTemplateResponse,
  DeleteVehicleRequest as Schemas_DeleteVehicleRequest,
  DeleteVehicleResponse as Schemas_DeleteVehicleResponse,
  DisassociateVehicleFleetRequest as Schemas_DisassociateVehicleFleetRequest,
  GetCampaignRequest as Schemas_GetCampaignRequest,
  GetCampaignResponse as Schemas_GetCampaignResponse,
  GetDecoderManifestRequest as Schemas_GetDecoderManifestRequest,
  GetDecoderManifestResponse as Schemas_GetDecoderManifestResponse,
  GetEncryptionConfigurationRequest as Schemas_GetEncryptionConfigurationRequest,
  GetEncryptionConfigurationResponse as Schemas_GetEncryptionConfigurationResponse,
  GetFleetRequest as Schemas_GetFleetRequest,
  GetFleetResponse as Schemas_GetFleetResponse,
  GetLoggingOptionsRequest as Schemas_GetLoggingOptionsRequest,
  GetLoggingOptionsResponse as Schemas_GetLoggingOptionsResponse,
  GetModelManifestRequest as Schemas_GetModelManifestRequest,
  GetModelManifestResponse as Schemas_GetModelManifestResponse,
  GetRegisterAccountStatusRequest as Schemas_GetRegisterAccountStatusRequest,
  GetRegisterAccountStatusResponse as Schemas_GetRegisterAccountStatusResponse,
  GetSignalCatalogRequest as Schemas_GetSignalCatalogRequest,
  GetSignalCatalogResponse as Schemas_GetSignalCatalogResponse,
  GetStateTemplateRequest as Schemas_GetStateTemplateRequest,
  GetStateTemplateResponse as Schemas_GetStateTemplateResponse,
  GetVehicleRequest as Schemas_GetVehicleRequest,
  GetVehicleResponse as Schemas_GetVehicleResponse,
  GetVehicleStatusRequest as Schemas_GetVehicleStatusRequest,
  GetVehicleStatusResponse as Schemas_GetVehicleStatusResponse,
  ImportDecoderManifestRequest as Schemas_ImportDecoderManifestRequest,
  ImportDecoderManifestResponse as Schemas_ImportDecoderManifestResponse,
  ImportSignalCatalogRequest as Schemas_ImportSignalCatalogRequest,
  ImportSignalCatalogResponse as Schemas_ImportSignalCatalogResponse,
  InternalServerException as Schemas_InternalServerException,
  InvalidNodeException as Schemas_InvalidNodeException,
  InvalidSignalsException as Schemas_InvalidSignalsException,
  LimitExceededException as Schemas_LimitExceededException,
  ListCampaignsRequest as Schemas_ListCampaignsRequest,
  ListCampaignsResponse as Schemas_ListCampaignsResponse,
  ListDecoderManifestNetworkInterfacesRequest as Schemas_ListDecoderManifestNetworkInterfacesRequest,
  ListDecoderManifestNetworkInterfacesResponse as Schemas_ListDecoderManifestNetworkInterfacesResponse,
  ListDecoderManifestSignalsRequest as Schemas_ListDecoderManifestSignalsRequest,
  ListDecoderManifestSignalsResponse as Schemas_ListDecoderManifestSignalsResponse,
  ListDecoderManifestsRequest as Schemas_ListDecoderManifestsRequest,
  ListDecoderManifestsResponse as Schemas_ListDecoderManifestsResponse,
  ListFleetsForVehicleRequest as Schemas_ListFleetsForVehicleRequest,
  ListFleetsForVehicleResponse as Schemas_ListFleetsForVehicleResponse,
  ListFleetsRequest as Schemas_ListFleetsRequest,
  ListFleetsResponse as Schemas_ListFleetsResponse,
  ListModelManifestNodesRequest as Schemas_ListModelManifestNodesRequest,
  ListModelManifestNodesResponse as Schemas_ListModelManifestNodesResponse,
  ListModelManifestsRequest as Schemas_ListModelManifestsRequest,
  ListModelManifestsResponse as Schemas_ListModelManifestsResponse,
  ListSignalCatalogNodesRequest as Schemas_ListSignalCatalogNodesRequest,
  ListSignalCatalogNodesResponse as Schemas_ListSignalCatalogNodesResponse,
  ListSignalCatalogsRequest as Schemas_ListSignalCatalogsRequest,
  ListSignalCatalogsResponse as Schemas_ListSignalCatalogsResponse,
  ListStateTemplatesRequest as Schemas_ListStateTemplatesRequest,
  ListStateTemplatesResponse as Schemas_ListStateTemplatesResponse,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponse as Schemas_ListTagsForResourceResponse,
  ListVehiclesInFleetRequest as Schemas_ListVehiclesInFleetRequest,
  ListVehiclesInFleetResponse as Schemas_ListVehiclesInFleetResponse,
  ListVehiclesRequest as Schemas_ListVehiclesRequest,
  ListVehiclesResponse as Schemas_ListVehiclesResponse,
  PutEncryptionConfigurationRequest as Schemas_PutEncryptionConfigurationRequest,
  PutEncryptionConfigurationResponse as Schemas_PutEncryptionConfigurationResponse,
  PutLoggingOptionsRequest as Schemas_PutLoggingOptionsRequest,
  RegisterAccountRequest as Schemas_RegisterAccountRequest,
  RegisterAccountResponse as Schemas_RegisterAccountResponse,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateCampaignRequest as Schemas_UpdateCampaignRequest,
  UpdateCampaignResponse as Schemas_UpdateCampaignResponse,
  UpdateDecoderManifestRequest as Schemas_UpdateDecoderManifestRequest,
  UpdateDecoderManifestResponse as Schemas_UpdateDecoderManifestResponse,
  UpdateFleetRequest as Schemas_UpdateFleetRequest,
  UpdateFleetResponse as Schemas_UpdateFleetResponse,
  UpdateModelManifestRequest as Schemas_UpdateModelManifestRequest,
  UpdateModelManifestResponse as Schemas_UpdateModelManifestResponse,
  UpdateSignalCatalogRequest as Schemas_UpdateSignalCatalogRequest,
  UpdateSignalCatalogResponse as Schemas_UpdateSignalCatalogResponse,
  UpdateStateTemplateRequest as Schemas_UpdateStateTemplateRequest,
  UpdateStateTemplateResponse as Schemas_UpdateStateTemplateResponse,
  UpdateVehicleRequest as Schemas_UpdateVehicleRequest,
  UpdateVehicleResponse as Schemas_UpdateVehicleResponse,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const ioTFleetWiseService: AwsServiceDefinition = {
  service: "com.amazonaws.iotfleetwise#IoTAutobahnControlPlane",
  version: "2021-06-17",
  protocol: "awsJson1_0",
  signingName: "iotfleetwise",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://iotfleetwise.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://iotfleetwise.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://iotfleetwise.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://iotfleetwise.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://iotfleetwise.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://iotfleetwise.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://iotfleetwise-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://iotfleetwise-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://iotfleetwise-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://iotfleetwise-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://iotfleetwise-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://iotfleetwise-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://iotfleetwise.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://iotfleetwise.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://iotfleetwise.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://iotfleetwise.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://iotfleetwise.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://iotfleetwise.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://iotfleetwise-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://iotfleetwise-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://iotfleetwise-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://iotfleetwise-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://iotfleetwise-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://iotfleetwise-fips.{region}.api.amazonwebservices.eu",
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

const ioTFleetWiseErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: Schemas_LimitExceededException,
};

const ioTFleetWiseErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const ioTFleetWiseErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const ioTFleetWiseErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const ioTFleetWiseErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const ioTFleetWiseErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const ioTFleetWiseErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const ioTFleetWiseErrorDecoderManifestValidationException = {
  name: "DecoderManifestValidationException",
  retryable: null,
  schema: Schemas_DecoderManifestValidationException,
};

const ioTFleetWiseErrorInvalidSignalsException = {
  name: "InvalidSignalsException",
  retryable: null,
  schema: Schemas_InvalidSignalsException,
};

const ioTFleetWiseErrorInvalidNodeException = {
  name: "InvalidNodeException",
  retryable: null,
  schema: Schemas_InvalidNodeException,
};

const associateVehicleFleetOperation = () =>
  ({
    name: "AssociateVehicleFleet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IoTAutobahnControlPlane.AssociateVehicleFleet",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_AssociateVehicleFleetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_AssociateVehicleFleetRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      ioTFleetWiseErrorLimitExceededException,
      ioTFleetWiseErrorValidationException,
      ioTFleetWiseErrorAccessDeniedException,
      ioTFleetWiseErrorResourceNotFoundException,
      ioTFleetWiseErrorThrottlingException,
      ioTFleetWiseErrorInternalServerException,
    ],
  }) as const;

const batchCreateVehicleOperation = () =>
  ({
    name: "BatchCreateVehicle",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IoTAutobahnControlPlane.BatchCreateVehicle",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_BatchCreateVehicleRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_BatchCreateVehicleRequest,
    output: Schemas_BatchCreateVehicleResponse,
    errors: [
      ioTFleetWiseErrorLimitExceededException,
      ioTFleetWiseErrorValidationException,
      ioTFleetWiseErrorAccessDeniedException,
      ioTFleetWiseErrorThrottlingException,
      ioTFleetWiseErrorInternalServerException,
    ],
  }) as const;

const batchUpdateVehicleOperation = () =>
  ({
    name: "BatchUpdateVehicle",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IoTAutobahnControlPlane.BatchUpdateVehicle",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_BatchUpdateVehicleRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_BatchUpdateVehicleRequest,
    output: Schemas_BatchUpdateVehicleResponse,
    errors: [
      ioTFleetWiseErrorLimitExceededException,
      ioTFleetWiseErrorValidationException,
      ioTFleetWiseErrorAccessDeniedException,
      ioTFleetWiseErrorThrottlingException,
      ioTFleetWiseErrorInternalServerException,
    ],
  }) as const;

const createCampaignOperation = () =>
  ({
    name: "CreateCampaign",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IoTAutobahnControlPlane.CreateCampaign",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_CreateCampaignRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateCampaignRequest,
    output: Schemas_CreateCampaignResponse,
    errors: [
      ioTFleetWiseErrorLimitExceededException,
      ioTFleetWiseErrorValidationException,
      ioTFleetWiseErrorAccessDeniedException,
      ioTFleetWiseErrorResourceNotFoundException,
      ioTFleetWiseErrorConflictException,
      ioTFleetWiseErrorThrottlingException,
      ioTFleetWiseErrorInternalServerException,
    ],
  }) as const;

const createDecoderManifestOperation = () =>
  ({
    name: "CreateDecoderManifest",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IoTAutobahnControlPlane.CreateDecoderManifest",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_CreateDecoderManifestRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateDecoderManifestRequest,
    output: Schemas_CreateDecoderManifestResponse,
    errors: [
      ioTFleetWiseErrorDecoderManifestValidationException,
      ioTFleetWiseErrorLimitExceededException,
      ioTFleetWiseErrorValidationException,
      ioTFleetWiseErrorAccessDeniedException,
      ioTFleetWiseErrorResourceNotFoundException,
      ioTFleetWiseErrorConflictException,
      ioTFleetWiseErrorThrottlingException,
      ioTFleetWiseErrorInternalServerException,
    ],
  }) as const;

const createFleetOperation = () =>
  ({
    name: "CreateFleet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IoTAutobahnControlPlane.CreateFleet",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_CreateFleetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateFleetRequest,
    output: Schemas_CreateFleetResponse,
    errors: [
      ioTFleetWiseErrorLimitExceededException,
      ioTFleetWiseErrorValidationException,
      ioTFleetWiseErrorAccessDeniedException,
      ioTFleetWiseErrorResourceNotFoundException,
      ioTFleetWiseErrorConflictException,
      ioTFleetWiseErrorThrottlingException,
      ioTFleetWiseErrorInternalServerException,
    ],
  }) as const;

const createModelManifestOperation = () =>
  ({
    name: "CreateModelManifest",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IoTAutobahnControlPlane.CreateModelManifest",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_CreateModelManifestRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateModelManifestRequest,
    output: Schemas_CreateModelManifestResponse,
    errors: [
      ioTFleetWiseErrorInvalidSignalsException,
      ioTFleetWiseErrorLimitExceededException,
      ioTFleetWiseErrorValidationException,
      ioTFleetWiseErrorAccessDeniedException,
      ioTFleetWiseErrorResourceNotFoundException,
      ioTFleetWiseErrorConflictException,
      ioTFleetWiseErrorThrottlingException,
      ioTFleetWiseErrorInternalServerException,
    ],
  }) as const;

const createSignalCatalogOperation = () =>
  ({
    name: "CreateSignalCatalog",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IoTAutobahnControlPlane.CreateSignalCatalog",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_CreateSignalCatalogRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateSignalCatalogRequest,
    output: Schemas_CreateSignalCatalogResponse,
    errors: [
      ioTFleetWiseErrorInvalidNodeException,
      ioTFleetWiseErrorInvalidSignalsException,
      ioTFleetWiseErrorLimitExceededException,
      ioTFleetWiseErrorValidationException,
      ioTFleetWiseErrorAccessDeniedException,
      ioTFleetWiseErrorConflictException,
      ioTFleetWiseErrorThrottlingException,
      ioTFleetWiseErrorInternalServerException,
    ],
  }) as const;

const createStateTemplateOperation = () =>
  ({
    name: "CreateStateTemplate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IoTAutobahnControlPlane.CreateStateTemplate",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_CreateStateTemplateRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateStateTemplateRequest,
    output: Schemas_CreateStateTemplateResponse,
    errors: [
      ioTFleetWiseErrorInvalidSignalsException,
      ioTFleetWiseErrorLimitExceededException,
      ioTFleetWiseErrorValidationException,
      ioTFleetWiseErrorAccessDeniedException,
      ioTFleetWiseErrorResourceNotFoundException,
      ioTFleetWiseErrorConflictException,
      ioTFleetWiseErrorThrottlingException,
      ioTFleetWiseErrorInternalServerException,
    ],
  }) as const;

const createVehicleOperation = () =>
  ({
    name: "CreateVehicle",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IoTAutobahnControlPlane.CreateVehicle",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_CreateVehicleRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateVehicleRequest,
    output: Schemas_CreateVehicleResponse,
    errors: [
      ioTFleetWiseErrorLimitExceededException,
      ioTFleetWiseErrorValidationException,
      ioTFleetWiseErrorAccessDeniedException,
      ioTFleetWiseErrorResourceNotFoundException,
      ioTFleetWiseErrorConflictException,
      ioTFleetWiseErrorThrottlingException,
      ioTFleetWiseErrorInternalServerException,
    ],
  }) as const;

const deleteCampaignOperation = () =>
  ({
    name: "DeleteCampaign",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IoTAutobahnControlPlane.DeleteCampaign",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteCampaignRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteCampaignRequest,
    output: Schemas_DeleteCampaignResponse,
    errors: [
      ioTFleetWiseErrorValidationException,
      ioTFleetWiseErrorAccessDeniedException,
      ioTFleetWiseErrorResourceNotFoundException,
      ioTFleetWiseErrorThrottlingException,
      ioTFleetWiseErrorInternalServerException,
    ],
  }) as const;

const deleteDecoderManifestOperation = () =>
  ({
    name: "DeleteDecoderManifest",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IoTAutobahnControlPlane.DeleteDecoderManifest",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteDecoderManifestRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteDecoderManifestRequest,
    output: Schemas_DeleteDecoderManifestResponse,
    errors: [
      ioTFleetWiseErrorValidationException,
      ioTFleetWiseErrorAccessDeniedException,
      ioTFleetWiseErrorConflictException,
      ioTFleetWiseErrorThrottlingException,
      ioTFleetWiseErrorInternalServerException,
    ],
  }) as const;

const deleteFleetOperation = () =>
  ({
    name: "DeleteFleet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IoTAutobahnControlPlane.DeleteFleet",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteFleetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteFleetRequest,
    output: Schemas_DeleteFleetResponse,
    errors: [
      ioTFleetWiseErrorValidationException,
      ioTFleetWiseErrorAccessDeniedException,
      ioTFleetWiseErrorThrottlingException,
      ioTFleetWiseErrorInternalServerException,
    ],
  }) as const;

const deleteModelManifestOperation = () =>
  ({
    name: "DeleteModelManifest",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IoTAutobahnControlPlane.DeleteModelManifest",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteModelManifestRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteModelManifestRequest,
    output: Schemas_DeleteModelManifestResponse,
    errors: [
      ioTFleetWiseErrorValidationException,
      ioTFleetWiseErrorAccessDeniedException,
      ioTFleetWiseErrorConflictException,
      ioTFleetWiseErrorThrottlingException,
      ioTFleetWiseErrorInternalServerException,
    ],
  }) as const;

const deleteSignalCatalogOperation = () =>
  ({
    name: "DeleteSignalCatalog",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IoTAutobahnControlPlane.DeleteSignalCatalog",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteSignalCatalogRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteSignalCatalogRequest,
    output: Schemas_DeleteSignalCatalogResponse,
    errors: [
      ioTFleetWiseErrorValidationException,
      ioTFleetWiseErrorAccessDeniedException,
      ioTFleetWiseErrorConflictException,
      ioTFleetWiseErrorThrottlingException,
      ioTFleetWiseErrorInternalServerException,
    ],
  }) as const;

const deleteStateTemplateOperation = () =>
  ({
    name: "DeleteStateTemplate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IoTAutobahnControlPlane.DeleteStateTemplate",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteStateTemplateRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteStateTemplateRequest,
    output: Schemas_DeleteStateTemplateResponse,
    errors: [
      ioTFleetWiseErrorValidationException,
      ioTFleetWiseErrorAccessDeniedException,
      ioTFleetWiseErrorThrottlingException,
      ioTFleetWiseErrorInternalServerException,
    ],
  }) as const;

const deleteVehicleOperation = () =>
  ({
    name: "DeleteVehicle",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IoTAutobahnControlPlane.DeleteVehicle",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteVehicleRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteVehicleRequest,
    output: Schemas_DeleteVehicleResponse,
    errors: [
      ioTFleetWiseErrorValidationException,
      ioTFleetWiseErrorAccessDeniedException,
      ioTFleetWiseErrorThrottlingException,
      ioTFleetWiseErrorInternalServerException,
    ],
  }) as const;

const disassociateVehicleFleetOperation = () =>
  ({
    name: "DisassociateVehicleFleet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IoTAutobahnControlPlane.DisassociateVehicleFleet",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DisassociateVehicleFleetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DisassociateVehicleFleetRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      ioTFleetWiseErrorValidationException,
      ioTFleetWiseErrorAccessDeniedException,
      ioTFleetWiseErrorResourceNotFoundException,
      ioTFleetWiseErrorThrottlingException,
      ioTFleetWiseErrorInternalServerException,
    ],
  }) as const;

const getCampaignOperation = () =>
  ({
    name: "GetCampaign",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IoTAutobahnControlPlane.GetCampaign",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetCampaignRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetCampaignRequest,
    output: Schemas_GetCampaignResponse,
    errors: [
      ioTFleetWiseErrorValidationException,
      ioTFleetWiseErrorAccessDeniedException,
      ioTFleetWiseErrorResourceNotFoundException,
      ioTFleetWiseErrorThrottlingException,
      ioTFleetWiseErrorInternalServerException,
    ],
  }) as const;

const getDecoderManifestOperation = () =>
  ({
    name: "GetDecoderManifest",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IoTAutobahnControlPlane.GetDecoderManifest",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetDecoderManifestRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetDecoderManifestRequest,
    output: Schemas_GetDecoderManifestResponse,
    errors: [
      ioTFleetWiseErrorValidationException,
      ioTFleetWiseErrorAccessDeniedException,
      ioTFleetWiseErrorResourceNotFoundException,
      ioTFleetWiseErrorThrottlingException,
      ioTFleetWiseErrorInternalServerException,
    ],
  }) as const;

const getEncryptionConfigurationOperation = () =>
  ({
    name: "GetEncryptionConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IoTAutobahnControlPlane.GetEncryptionConfiguration",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetEncryptionConfigurationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetEncryptionConfigurationRequest,
    output: Schemas_GetEncryptionConfigurationResponse,
    errors: [
      ioTFleetWiseErrorValidationException,
      ioTFleetWiseErrorAccessDeniedException,
      ioTFleetWiseErrorResourceNotFoundException,
      ioTFleetWiseErrorThrottlingException,
      ioTFleetWiseErrorInternalServerException,
    ],
  }) as const;

const getFleetOperation = () =>
  ({
    name: "GetFleet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IoTAutobahnControlPlane.GetFleet",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetFleetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetFleetRequest,
    output: Schemas_GetFleetResponse,
    errors: [
      ioTFleetWiseErrorValidationException,
      ioTFleetWiseErrorAccessDeniedException,
      ioTFleetWiseErrorResourceNotFoundException,
      ioTFleetWiseErrorThrottlingException,
      ioTFleetWiseErrorInternalServerException,
    ],
  }) as const;

const getLoggingOptionsOperation = () =>
  ({
    name: "GetLoggingOptions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IoTAutobahnControlPlane.GetLoggingOptions",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetLoggingOptionsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetLoggingOptionsRequest,
    output: Schemas_GetLoggingOptionsResponse,
    errors: [
      ioTFleetWiseErrorAccessDeniedException,
      ioTFleetWiseErrorThrottlingException,
      ioTFleetWiseErrorInternalServerException,
    ],
  }) as const;

const getModelManifestOperation = () =>
  ({
    name: "GetModelManifest",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IoTAutobahnControlPlane.GetModelManifest",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetModelManifestRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetModelManifestRequest,
    output: Schemas_GetModelManifestResponse,
    errors: [
      ioTFleetWiseErrorValidationException,
      ioTFleetWiseErrorAccessDeniedException,
      ioTFleetWiseErrorResourceNotFoundException,
      ioTFleetWiseErrorThrottlingException,
      ioTFleetWiseErrorInternalServerException,
    ],
  }) as const;

const getRegisterAccountStatusOperation = () =>
  ({
    name: "GetRegisterAccountStatus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IoTAutobahnControlPlane.GetRegisterAccountStatus",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetRegisterAccountStatusRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetRegisterAccountStatusRequest,
    output: Schemas_GetRegisterAccountStatusResponse,
    errors: [
      ioTFleetWiseErrorValidationException,
      ioTFleetWiseErrorAccessDeniedException,
      ioTFleetWiseErrorResourceNotFoundException,
      ioTFleetWiseErrorThrottlingException,
      ioTFleetWiseErrorInternalServerException,
    ],
  }) as const;

const getSignalCatalogOperation = () =>
  ({
    name: "GetSignalCatalog",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IoTAutobahnControlPlane.GetSignalCatalog",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetSignalCatalogRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetSignalCatalogRequest,
    output: Schemas_GetSignalCatalogResponse,
    errors: [
      ioTFleetWiseErrorValidationException,
      ioTFleetWiseErrorAccessDeniedException,
      ioTFleetWiseErrorResourceNotFoundException,
      ioTFleetWiseErrorThrottlingException,
      ioTFleetWiseErrorInternalServerException,
    ],
  }) as const;

const getStateTemplateOperation = () =>
  ({
    name: "GetStateTemplate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IoTAutobahnControlPlane.GetStateTemplate",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetStateTemplateRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetStateTemplateRequest,
    output: Schemas_GetStateTemplateResponse,
    errors: [
      ioTFleetWiseErrorValidationException,
      ioTFleetWiseErrorAccessDeniedException,
      ioTFleetWiseErrorResourceNotFoundException,
      ioTFleetWiseErrorThrottlingException,
      ioTFleetWiseErrorInternalServerException,
    ],
  }) as const;

const getVehicleOperation = () =>
  ({
    name: "GetVehicle",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IoTAutobahnControlPlane.GetVehicle",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetVehicleRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetVehicleRequest,
    output: Schemas_GetVehicleResponse,
    errors: [
      ioTFleetWiseErrorValidationException,
      ioTFleetWiseErrorAccessDeniedException,
      ioTFleetWiseErrorResourceNotFoundException,
      ioTFleetWiseErrorThrottlingException,
      ioTFleetWiseErrorInternalServerException,
    ],
  }) as const;

const getVehicleStatusOperation = () =>
  ({
    name: "GetVehicleStatus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IoTAutobahnControlPlane.GetVehicleStatus",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_GetVehicleStatusRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetVehicleStatusRequest,
    output: Schemas_GetVehicleStatusResponse,
    errors: [
      ioTFleetWiseErrorValidationException,
      ioTFleetWiseErrorAccessDeniedException,
      ioTFleetWiseErrorResourceNotFoundException,
      ioTFleetWiseErrorThrottlingException,
      ioTFleetWiseErrorInternalServerException,
    ],
  }) as const;

const importDecoderManifestOperation = () =>
  ({
    name: "ImportDecoderManifest",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IoTAutobahnControlPlane.ImportDecoderManifest",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_ImportDecoderManifestRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ImportDecoderManifestRequest,
    output: Schemas_ImportDecoderManifestResponse,
    errors: [
      ioTFleetWiseErrorDecoderManifestValidationException,
      ioTFleetWiseErrorInvalidSignalsException,
      ioTFleetWiseErrorValidationException,
      ioTFleetWiseErrorAccessDeniedException,
      ioTFleetWiseErrorResourceNotFoundException,
      ioTFleetWiseErrorConflictException,
      ioTFleetWiseErrorThrottlingException,
      ioTFleetWiseErrorInternalServerException,
    ],
  }) as const;

const importSignalCatalogOperation = () =>
  ({
    name: "ImportSignalCatalog",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IoTAutobahnControlPlane.ImportSignalCatalog",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_ImportSignalCatalogRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ImportSignalCatalogRequest,
    output: Schemas_ImportSignalCatalogResponse,
    errors: [
      ioTFleetWiseErrorInvalidSignalsException,
      ioTFleetWiseErrorLimitExceededException,
      ioTFleetWiseErrorValidationException,
      ioTFleetWiseErrorAccessDeniedException,
      ioTFleetWiseErrorResourceNotFoundException,
      ioTFleetWiseErrorConflictException,
      ioTFleetWiseErrorThrottlingException,
      ioTFleetWiseErrorInternalServerException,
    ],
  }) as const;

const listCampaignsOperation = () =>
  ({
    name: "ListCampaigns",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IoTAutobahnControlPlane.ListCampaigns",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListCampaignsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListCampaignsRequest,
    output: Schemas_ListCampaignsResponse,
    errors: [
      ioTFleetWiseErrorValidationException,
      ioTFleetWiseErrorAccessDeniedException,
      ioTFleetWiseErrorThrottlingException,
      ioTFleetWiseErrorInternalServerException,
    ],
  }) as const;

const listDecoderManifestNetworkInterfacesOperation = () =>
  ({
    name: "ListDecoderManifestNetworkInterfaces",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "IoTAutobahnControlPlane.ListDecoderManifestNetworkInterfaces",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListDecoderManifestNetworkInterfacesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListDecoderManifestNetworkInterfacesRequest,
    output: Schemas_ListDecoderManifestNetworkInterfacesResponse,
    errors: [
      ioTFleetWiseErrorValidationException,
      ioTFleetWiseErrorAccessDeniedException,
      ioTFleetWiseErrorResourceNotFoundException,
      ioTFleetWiseErrorThrottlingException,
      ioTFleetWiseErrorInternalServerException,
    ],
  }) as const;

const listDecoderManifestSignalsOperation = () =>
  ({
    name: "ListDecoderManifestSignals",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IoTAutobahnControlPlane.ListDecoderManifestSignals",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListDecoderManifestSignalsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListDecoderManifestSignalsRequest,
    output: Schemas_ListDecoderManifestSignalsResponse,
    errors: [
      ioTFleetWiseErrorValidationException,
      ioTFleetWiseErrorAccessDeniedException,
      ioTFleetWiseErrorResourceNotFoundException,
      ioTFleetWiseErrorThrottlingException,
      ioTFleetWiseErrorInternalServerException,
    ],
  }) as const;

const listDecoderManifestsOperation = () =>
  ({
    name: "ListDecoderManifests",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IoTAutobahnControlPlane.ListDecoderManifests",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListDecoderManifestsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListDecoderManifestsRequest,
    output: Schemas_ListDecoderManifestsResponse,
    errors: [
      ioTFleetWiseErrorValidationException,
      ioTFleetWiseErrorAccessDeniedException,
      ioTFleetWiseErrorThrottlingException,
      ioTFleetWiseErrorInternalServerException,
    ],
  }) as const;

const listFleetsOperation = () =>
  ({
    name: "ListFleets",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IoTAutobahnControlPlane.ListFleets",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListFleetsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListFleetsRequest,
    output: Schemas_ListFleetsResponse,
    errors: [
      ioTFleetWiseErrorValidationException,
      ioTFleetWiseErrorAccessDeniedException,
      ioTFleetWiseErrorResourceNotFoundException,
      ioTFleetWiseErrorThrottlingException,
      ioTFleetWiseErrorInternalServerException,
    ],
  }) as const;

const listFleetsForVehicleOperation = () =>
  ({
    name: "ListFleetsForVehicle",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IoTAutobahnControlPlane.ListFleetsForVehicle",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListFleetsForVehicleRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListFleetsForVehicleRequest,
    output: Schemas_ListFleetsForVehicleResponse,
    errors: [
      ioTFleetWiseErrorValidationException,
      ioTFleetWiseErrorAccessDeniedException,
      ioTFleetWiseErrorResourceNotFoundException,
      ioTFleetWiseErrorThrottlingException,
      ioTFleetWiseErrorInternalServerException,
    ],
  }) as const;

const listModelManifestNodesOperation = () =>
  ({
    name: "ListModelManifestNodes",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IoTAutobahnControlPlane.ListModelManifestNodes",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListModelManifestNodesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListModelManifestNodesRequest,
    output: Schemas_ListModelManifestNodesResponse,
    errors: [
      ioTFleetWiseErrorLimitExceededException,
      ioTFleetWiseErrorValidationException,
      ioTFleetWiseErrorAccessDeniedException,
      ioTFleetWiseErrorResourceNotFoundException,
      ioTFleetWiseErrorThrottlingException,
      ioTFleetWiseErrorInternalServerException,
    ],
  }) as const;

const listModelManifestsOperation = () =>
  ({
    name: "ListModelManifests",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IoTAutobahnControlPlane.ListModelManifests",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListModelManifestsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListModelManifestsRequest,
    output: Schemas_ListModelManifestsResponse,
    errors: [
      ioTFleetWiseErrorValidationException,
      ioTFleetWiseErrorAccessDeniedException,
      ioTFleetWiseErrorThrottlingException,
      ioTFleetWiseErrorInternalServerException,
    ],
  }) as const;

const listSignalCatalogNodesOperation = () =>
  ({
    name: "ListSignalCatalogNodes",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IoTAutobahnControlPlane.ListSignalCatalogNodes",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListSignalCatalogNodesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListSignalCatalogNodesRequest,
    output: Schemas_ListSignalCatalogNodesResponse,
    errors: [
      ioTFleetWiseErrorLimitExceededException,
      ioTFleetWiseErrorValidationException,
      ioTFleetWiseErrorAccessDeniedException,
      ioTFleetWiseErrorResourceNotFoundException,
      ioTFleetWiseErrorThrottlingException,
      ioTFleetWiseErrorInternalServerException,
    ],
  }) as const;

const listSignalCatalogsOperation = () =>
  ({
    name: "ListSignalCatalogs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IoTAutobahnControlPlane.ListSignalCatalogs",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListSignalCatalogsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListSignalCatalogsRequest,
    output: Schemas_ListSignalCatalogsResponse,
    errors: [
      ioTFleetWiseErrorValidationException,
      ioTFleetWiseErrorAccessDeniedException,
      ioTFleetWiseErrorThrottlingException,
      ioTFleetWiseErrorInternalServerException,
    ],
  }) as const;

const listStateTemplatesOperation = () =>
  ({
    name: "ListStateTemplates",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IoTAutobahnControlPlane.ListStateTemplates",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListStateTemplatesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListStateTemplatesRequest,
    output: Schemas_ListStateTemplatesResponse,
    errors: [
      ioTFleetWiseErrorValidationException,
      ioTFleetWiseErrorAccessDeniedException,
      ioTFleetWiseErrorThrottlingException,
      ioTFleetWiseErrorInternalServerException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IoTAutobahnControlPlane.ListTagsForResource",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_ListTagsForResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponse,
    errors: [
      ioTFleetWiseErrorValidationException,
      ioTFleetWiseErrorAccessDeniedException,
      ioTFleetWiseErrorResourceNotFoundException,
      ioTFleetWiseErrorThrottlingException,
      ioTFleetWiseErrorInternalServerException,
    ],
  }) as const;

const listVehiclesOperation = () =>
  ({
    name: "ListVehicles",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IoTAutobahnControlPlane.ListVehicles",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListVehiclesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListVehiclesRequest,
    output: Schemas_ListVehiclesResponse,
    errors: [
      ioTFleetWiseErrorValidationException,
      ioTFleetWiseErrorAccessDeniedException,
      ioTFleetWiseErrorThrottlingException,
      ioTFleetWiseErrorInternalServerException,
    ],
  }) as const;

const listVehiclesInFleetOperation = () =>
  ({
    name: "ListVehiclesInFleet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IoTAutobahnControlPlane.ListVehiclesInFleet",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListVehiclesInFleetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListVehiclesInFleetRequest,
    output: Schemas_ListVehiclesInFleetResponse,
    errors: [
      ioTFleetWiseErrorValidationException,
      ioTFleetWiseErrorAccessDeniedException,
      ioTFleetWiseErrorResourceNotFoundException,
      ioTFleetWiseErrorThrottlingException,
      ioTFleetWiseErrorInternalServerException,
    ],
  }) as const;

const putEncryptionConfigurationOperation = () =>
  ({
    name: "PutEncryptionConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IoTAutobahnControlPlane.PutEncryptionConfiguration",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_PutEncryptionConfigurationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_PutEncryptionConfigurationRequest,
    output: Schemas_PutEncryptionConfigurationResponse,
    errors: [
      ioTFleetWiseErrorValidationException,
      ioTFleetWiseErrorAccessDeniedException,
      ioTFleetWiseErrorResourceNotFoundException,
      ioTFleetWiseErrorConflictException,
      ioTFleetWiseErrorThrottlingException,
      ioTFleetWiseErrorInternalServerException,
    ],
  }) as const;

const putLoggingOptionsOperation = () =>
  ({
    name: "PutLoggingOptions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IoTAutobahnControlPlane.PutLoggingOptions",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_PutLoggingOptionsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_PutLoggingOptionsRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      ioTFleetWiseErrorValidationException,
      ioTFleetWiseErrorAccessDeniedException,
      ioTFleetWiseErrorResourceNotFoundException,
      ioTFleetWiseErrorConflictException,
      ioTFleetWiseErrorThrottlingException,
      ioTFleetWiseErrorInternalServerException,
    ],
  }) as const;

const registerAccountOperation = () =>
  ({
    name: "RegisterAccount",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IoTAutobahnControlPlane.RegisterAccount",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_RegisterAccountRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_RegisterAccountRequest,
    output: Schemas_RegisterAccountResponse,
    errors: [
      ioTFleetWiseErrorValidationException,
      ioTFleetWiseErrorAccessDeniedException,
      ioTFleetWiseErrorResourceNotFoundException,
      ioTFleetWiseErrorConflictException,
      ioTFleetWiseErrorThrottlingException,
      ioTFleetWiseErrorInternalServerException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IoTAutobahnControlPlane.TagResource",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_TagResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_TagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      ioTFleetWiseErrorValidationException,
      ioTFleetWiseErrorAccessDeniedException,
      ioTFleetWiseErrorResourceNotFoundException,
      ioTFleetWiseErrorThrottlingException,
      ioTFleetWiseErrorInternalServerException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IoTAutobahnControlPlane.UntagResource",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UntagResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UntagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      ioTFleetWiseErrorValidationException,
      ioTFleetWiseErrorAccessDeniedException,
      ioTFleetWiseErrorResourceNotFoundException,
      ioTFleetWiseErrorThrottlingException,
      ioTFleetWiseErrorInternalServerException,
    ],
  }) as const;

const updateCampaignOperation = () =>
  ({
    name: "UpdateCampaign",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IoTAutobahnControlPlane.UpdateCampaign",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateCampaignRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateCampaignRequest,
    output: Schemas_UpdateCampaignResponse,
    errors: [
      ioTFleetWiseErrorValidationException,
      ioTFleetWiseErrorAccessDeniedException,
      ioTFleetWiseErrorResourceNotFoundException,
      ioTFleetWiseErrorConflictException,
      ioTFleetWiseErrorThrottlingException,
      ioTFleetWiseErrorInternalServerException,
    ],
  }) as const;

const updateDecoderManifestOperation = () =>
  ({
    name: "UpdateDecoderManifest",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IoTAutobahnControlPlane.UpdateDecoderManifest",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateDecoderManifestRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateDecoderManifestRequest,
    output: Schemas_UpdateDecoderManifestResponse,
    errors: [
      ioTFleetWiseErrorDecoderManifestValidationException,
      ioTFleetWiseErrorLimitExceededException,
      ioTFleetWiseErrorValidationException,
      ioTFleetWiseErrorAccessDeniedException,
      ioTFleetWiseErrorResourceNotFoundException,
      ioTFleetWiseErrorConflictException,
      ioTFleetWiseErrorThrottlingException,
      ioTFleetWiseErrorInternalServerException,
    ],
  }) as const;

const updateFleetOperation = () =>
  ({
    name: "UpdateFleet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IoTAutobahnControlPlane.UpdateFleet",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateFleetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateFleetRequest,
    output: Schemas_UpdateFleetResponse,
    errors: [
      ioTFleetWiseErrorValidationException,
      ioTFleetWiseErrorAccessDeniedException,
      ioTFleetWiseErrorResourceNotFoundException,
      ioTFleetWiseErrorConflictException,
      ioTFleetWiseErrorThrottlingException,
      ioTFleetWiseErrorInternalServerException,
    ],
  }) as const;

const updateModelManifestOperation = () =>
  ({
    name: "UpdateModelManifest",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IoTAutobahnControlPlane.UpdateModelManifest",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateModelManifestRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateModelManifestRequest,
    output: Schemas_UpdateModelManifestResponse,
    errors: [
      ioTFleetWiseErrorInvalidSignalsException,
      ioTFleetWiseErrorValidationException,
      ioTFleetWiseErrorAccessDeniedException,
      ioTFleetWiseErrorResourceNotFoundException,
      ioTFleetWiseErrorConflictException,
      ioTFleetWiseErrorThrottlingException,
      ioTFleetWiseErrorInternalServerException,
    ],
  }) as const;

const updateSignalCatalogOperation = () =>
  ({
    name: "UpdateSignalCatalog",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IoTAutobahnControlPlane.UpdateSignalCatalog",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateSignalCatalogRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateSignalCatalogRequest,
    output: Schemas_UpdateSignalCatalogResponse,
    errors: [
      ioTFleetWiseErrorInvalidNodeException,
      ioTFleetWiseErrorInvalidSignalsException,
      ioTFleetWiseErrorLimitExceededException,
      ioTFleetWiseErrorValidationException,
      ioTFleetWiseErrorAccessDeniedException,
      ioTFleetWiseErrorResourceNotFoundException,
      ioTFleetWiseErrorConflictException,
      ioTFleetWiseErrorThrottlingException,
      ioTFleetWiseErrorInternalServerException,
    ],
  }) as const;

const updateStateTemplateOperation = () =>
  ({
    name: "UpdateStateTemplate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IoTAutobahnControlPlane.UpdateStateTemplate",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateStateTemplateRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateStateTemplateRequest,
    output: Schemas_UpdateStateTemplateResponse,
    errors: [
      ioTFleetWiseErrorInvalidSignalsException,
      ioTFleetWiseErrorLimitExceededException,
      ioTFleetWiseErrorValidationException,
      ioTFleetWiseErrorAccessDeniedException,
      ioTFleetWiseErrorResourceNotFoundException,
      ioTFleetWiseErrorThrottlingException,
      ioTFleetWiseErrorInternalServerException,
    ],
  }) as const;

const updateVehicleOperation = () =>
  ({
    name: "UpdateVehicle",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "IoTAutobahnControlPlane.UpdateVehicle",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateVehicleRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateVehicleRequest,
    output: Schemas_UpdateVehicleResponse,
    errors: [
      ioTFleetWiseErrorLimitExceededException,
      ioTFleetWiseErrorValidationException,
      ioTFleetWiseErrorAccessDeniedException,
      ioTFleetWiseErrorResourceNotFoundException,
      ioTFleetWiseErrorConflictException,
      ioTFleetWiseErrorThrottlingException,
      ioTFleetWiseErrorInternalServerException,
    ],
  }) as const;

/** Adds, or associates, a vehicle with a fleet. Success means AWS accepted the request. */
export const makeAssociateVehicleFleet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTFleetWiseService)(associateVehicleFleetOperation()),
  );

/** Creates a group, or batch, of vehicles. */
export const makeBatchCreateVehicle = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTFleetWiseService)(batchCreateVehicleOperation()),
  );

/** Updates a group, or batch, of vehicles. */
export const makeBatchUpdateVehicle = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTFleetWiseService)(batchUpdateVehicleOperation()),
  );

/** Creates an orchestration of data collection rules. The Amazon Web Services IoT FleetWise Edge Agent software running in vehicles uses campaigns to decide how to collect and transfer data to the cloud. You create campaigns in the cloud. After you or your team approve campaigns, Amazon Web Services IoT FleetWise automatically deploys them to vehicles. */
export const makeCreateCampaign = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTFleetWiseService)(createCampaignOperation()),
  );

/** Creates the decoder manifest associated with a model manifest. To create a decoder manifest, the following must be true: */
export const makeCreateDecoderManifest = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTFleetWiseService)(createDecoderManifestOperation()),
  );

/** Creates a fleet that represents a group of vehicles. */
export const makeCreateFleet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTFleetWiseService)(createFleetOperation()),
  );

/** Creates a vehicle model (model manifest) that specifies signals (attributes, branches, sensors, and actuators). */
export const makeCreateModelManifest = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTFleetWiseService)(createModelManifestOperation()),
  );

/** Creates a collection of standardized signals that can be reused to create vehicle models. */
export const makeCreateSignalCatalog = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTFleetWiseService)(createSignalCatalogOperation()),
  );

/** Creates a state template. State templates contain state properties, which are signals that belong to a signal catalog that is synchronized between the Amazon Web Services IoT FleetWise Edge and the Amazon Web Services Cloud. */
export const makeCreateStateTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTFleetWiseService)(createStateTemplateOperation()),
  );

/** Creates a vehicle, which is an instance of a vehicle model (model manifest). Vehicles created from the same vehicle model consist of the same signals inherited from the vehicle model. */
export const makeCreateVehicle = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTFleetWiseService)(createVehicleOperation()),
  );

/** Deletes a data collection campaign. Deleting a campaign suspends all data collection and removes it from any vehicles. */
export const makeDeleteCampaign = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTFleetWiseService)(deleteCampaignOperation()),
  );

/** Deletes a decoder manifest. You can't delete a decoder manifest if it has vehicles associated with it. */
export const makeDeleteDecoderManifest = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTFleetWiseService)(deleteDecoderManifestOperation()),
  );

/** Deletes a fleet. Before you delete a fleet, all vehicles must be dissociated from the fleet. For more information, see Delete a fleet (AWS CLI) in the Amazon Web Services IoT FleetWise Developer Guide. */
export const makeDeleteFleet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTFleetWiseService)(deleteFleetOperation()),
  );

/** Deletes a vehicle model (model manifest). */
export const makeDeleteModelManifest = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTFleetWiseService)(deleteModelManifestOperation()),
  );

/** Deletes a signal catalog. */
export const makeDeleteSignalCatalog = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTFleetWiseService)(deleteSignalCatalogOperation()),
  );

/** Deletes a state template. */
export const makeDeleteStateTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTFleetWiseService)(deleteStateTemplateOperation()),
  );

/** Deletes a vehicle and removes it from any campaigns. */
export const makeDeleteVehicle = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTFleetWiseService)(deleteVehicleOperation()),
  );

/** Removes, or disassociates, a vehicle from a fleet. Disassociating a vehicle from a fleet doesn't delete the vehicle. Success means AWS accepted the request. */
export const makeDisassociateVehicleFleet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTFleetWiseService)(disassociateVehicleFleetOperation()),
  );

/** Retrieves information about a campaign. */
export const makeGetCampaign = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTFleetWiseService)(getCampaignOperation()),
  );

/** Retrieves information about a created decoder manifest. */
export const makeGetDecoderManifest = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTFleetWiseService)(getDecoderManifestOperation()),
  );

/** Retrieves the encryption configuration for resources and data in Amazon Web Services IoT FleetWise. */
export const makeGetEncryptionConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTFleetWiseService)(
      getEncryptionConfigurationOperation(),
    ),
  );

/** Retrieves information about a fleet. */
export const makeGetFleet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTFleetWiseService)(getFleetOperation()),
  );

/** Retrieves the logging options. */
export const makeGetLoggingOptions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTFleetWiseService)(getLoggingOptionsOperation()),
  );

/** Retrieves information about a vehicle model (model manifest). */
export const makeGetModelManifest = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTFleetWiseService)(getModelManifestOperation()),
  );

/** Retrieves information about the status of registering your Amazon Web Services account, IAM, and Amazon Timestream resources so that Amazon Web Services IoT FleetWise can transfer your vehicle data to the Amazon Web Services Cloud. */
export const makeGetRegisterAccountStatus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTFleetWiseService)(getRegisterAccountStatusOperation()),
  );

/** Retrieves information about a signal catalog. */
export const makeGetSignalCatalog = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTFleetWiseService)(getSignalCatalogOperation()),
  );

/** Retrieves information about a state template. */
export const makeGetStateTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTFleetWiseService)(getStateTemplateOperation()),
  );

/** Retrieves information about a vehicle. */
export const makeGetVehicle = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTFleetWiseService)(getVehicleOperation()),
  );

/** Retrieves information about the status of campaigns, decoder manifests, or state templates associated with a vehicle. This call returns one page. Use getVehicleStatusPages to read subsequent pages. */
export const makeGetVehicleStatus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTFleetWiseService)(getVehicleStatusOperation()),
  );

/** Creates a decoder manifest using your existing CAN DBC file from your local device. */
export const makeImportDecoderManifest = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTFleetWiseService)(importDecoderManifestOperation()),
  );

/** Creates a signal catalog using your existing VSS formatted content from your local device. */
export const makeImportSignalCatalog = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTFleetWiseService)(importSignalCatalogOperation()),
  );

/** Lists information about created campaigns. This call returns one page. Use listCampaignsPages to read subsequent pages. */
export const makeListCampaigns = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTFleetWiseService)(listCampaignsOperation()),
  );

/** Lists the network interfaces specified in a decoder manifest. This call returns one page. Use listDecoderManifestNetworkInterfacesPages to read subsequent pages. */
export const makeListDecoderManifestNetworkInterfaces = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTFleetWiseService)(
      listDecoderManifestNetworkInterfacesOperation(),
    ),
  );

/** A list of information about signal decoders specified in a decoder manifest. This call returns one page. Use listDecoderManifestSignalsPages to read subsequent pages. */
export const makeListDecoderManifestSignals = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTFleetWiseService)(
      listDecoderManifestSignalsOperation(),
    ),
  );

/** Lists decoder manifests. This call returns one page. Use listDecoderManifestsPages to read subsequent pages. */
export const makeListDecoderManifests = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTFleetWiseService)(listDecoderManifestsOperation()),
  );

/** Retrieves information for each created fleet in an Amazon Web Services account. This call returns one page. Use listFleetsPages to read subsequent pages. */
export const makeListFleets = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTFleetWiseService)(listFleetsOperation()),
  );

/** Retrieves a list of IDs for all fleets that the vehicle is associated with. This call returns one page. Use listFleetsForVehiclePages to read subsequent pages. */
export const makeListFleetsForVehicle = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTFleetWiseService)(listFleetsForVehicleOperation()),
  );

/** Lists information about nodes specified in a vehicle model (model manifest). This call returns one page. Use listModelManifestNodesPages to read subsequent pages. */
export const makeListModelManifestNodes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTFleetWiseService)(listModelManifestNodesOperation()),
  );

/** Retrieves a list of vehicle models (model manifests). This call returns one page. Use listModelManifestsPages to read subsequent pages. */
export const makeListModelManifests = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTFleetWiseService)(listModelManifestsOperation()),
  );

/** Lists of information about the signals (nodes) specified in a signal catalog. This call returns one page. Use listSignalCatalogNodesPages to read subsequent pages. */
export const makeListSignalCatalogNodes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTFleetWiseService)(listSignalCatalogNodesOperation()),
  );

/** Lists all the created signal catalogs in an Amazon Web Services account. This call returns one page. Use listSignalCatalogsPages to read subsequent pages. */
export const makeListSignalCatalogs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTFleetWiseService)(listSignalCatalogsOperation()),
  );

/** Lists information about created state templates. This call returns one page. Use listStateTemplatesPages to read subsequent pages. */
export const makeListStateTemplates = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTFleetWiseService)(listStateTemplatesOperation()),
  );

/** Lists the tags (metadata) you have assigned to the resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTFleetWiseService)(listTagsForResourceOperation()),
  );

/** Retrieves a list of summaries of created vehicles. This call returns one page. Use listVehiclesPages to read subsequent pages. */
export const makeListVehicles = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTFleetWiseService)(listVehiclesOperation()),
  );

/** Retrieves a list of summaries of all vehicles associated with a fleet. This call returns one page. Use listVehiclesInFleetPages to read subsequent pages. */
export const makeListVehiclesInFleet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTFleetWiseService)(listVehiclesInFleetOperation()),
  );

/** Creates or updates the encryption configuration. Amazon Web Services IoT FleetWise can encrypt your data and resources using an Amazon Web Services managed key. Or, you can use a KMS key that you own and manage. For more information, see Data encryption in the Amazon Web Services IoT FleetWise Developer Guide. */
export const makePutEncryptionConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTFleetWiseService)(
      putEncryptionConfigurationOperation(),
    ),
  );

/** Creates or updates the logging option. Success means AWS accepted the request. */
export const makePutLoggingOptions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTFleetWiseService)(putLoggingOptionsOperation()),
  );

/** This API operation contains deprecated parameters. Register your account again without the Timestream resources parameter so that Amazon Web Services IoT FleetWise can remove the Timestream metadata stored. You should then pass the data destination into the CreateCampaign API operation. */
export const makeRegisterAccount = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTFleetWiseService)(registerAccountOperation()),
  );

/** Adds to or modifies the tags of the given resource. Tags are metadata which can be used to manage a resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTFleetWiseService)(tagResourceOperation()),
  );

/** Removes the given tags (metadata) from the resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTFleetWiseService)(untagResourceOperation()),
  );

/** Updates a campaign. */
export const makeUpdateCampaign = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTFleetWiseService)(updateCampaignOperation()),
  );

/** Updates a decoder manifest. */
export const makeUpdateDecoderManifest = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTFleetWiseService)(updateDecoderManifestOperation()),
  );

/** Updates the description of an existing fleet. */
export const makeUpdateFleet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTFleetWiseService)(updateFleetOperation()),
  );

/** Updates a vehicle model (model manifest). If created vehicles are associated with a vehicle model, it can't be updated. */
export const makeUpdateModelManifest = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTFleetWiseService)(updateModelManifestOperation()),
  );

/** Updates a signal catalog. */
export const makeUpdateSignalCatalog = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTFleetWiseService)(updateSignalCatalogOperation()),
  );

/** Updates a state template. */
export const makeUpdateStateTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTFleetWiseService)(updateStateTemplateOperation()),
  );

/** Updates a vehicle. */
export const makeUpdateVehicle = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTFleetWiseService)(updateVehicleOperation()),
  );

/** The makeIoTFleetWiseClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeIoTFleetWiseClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(ioTFleetWiseService);
    const bindOperationPages = aws.bindOperationPages(ioTFleetWiseService);
    const getVehicleStatusOperationDefinition = getVehicleStatusOperation();
    const listCampaignsOperationDefinition = listCampaignsOperation();
    const listDecoderManifestNetworkInterfacesOperationDefinition =
      listDecoderManifestNetworkInterfacesOperation();
    const listDecoderManifestSignalsOperationDefinition =
      listDecoderManifestSignalsOperation();
    const listDecoderManifestsOperationDefinition =
      listDecoderManifestsOperation();
    const listFleetsOperationDefinition = listFleetsOperation();
    const listFleetsForVehicleOperationDefinition =
      listFleetsForVehicleOperation();
    const listModelManifestNodesOperationDefinition =
      listModelManifestNodesOperation();
    const listModelManifestsOperationDefinition = listModelManifestsOperation();
    const listSignalCatalogNodesOperationDefinition =
      listSignalCatalogNodesOperation();
    const listSignalCatalogsOperationDefinition = listSignalCatalogsOperation();
    const listStateTemplatesOperationDefinition = listStateTemplatesOperation();
    const listVehiclesOperationDefinition = listVehiclesOperation();
    const listVehiclesInFleetOperationDefinition =
      listVehiclesInFleetOperation();
    return {
      /** Adds, or associates, a vehicle with a fleet. Success means AWS accepted the request. */
      associateVehicleFleet: bindOperation(associateVehicleFleetOperation()),
      /** Creates a group, or batch, of vehicles. */
      batchCreateVehicle: bindOperation(batchCreateVehicleOperation()),
      /** Updates a group, or batch, of vehicles. */
      batchUpdateVehicle: bindOperation(batchUpdateVehicleOperation()),
      /** Creates an orchestration of data collection rules. The Amazon Web Services IoT FleetWise Edge Agent software running in vehicles uses campaigns to decide how to collect and transfer data to the cloud. You create campaigns in the cloud. After you or your team approve campaigns, Amazon Web Services IoT FleetWise automatically deploys them to vehicles. */
      createCampaign: bindOperation(createCampaignOperation()),
      /** Creates the decoder manifest associated with a model manifest. To create a decoder manifest, the following must be true: */
      createDecoderManifest: bindOperation(createDecoderManifestOperation()),
      /** Creates a fleet that represents a group of vehicles. */
      createFleet: bindOperation(createFleetOperation()),
      /** Creates a vehicle model (model manifest) that specifies signals (attributes, branches, sensors, and actuators). */
      createModelManifest: bindOperation(createModelManifestOperation()),
      /** Creates a collection of standardized signals that can be reused to create vehicle models. */
      createSignalCatalog: bindOperation(createSignalCatalogOperation()),
      /** Creates a state template. State templates contain state properties, which are signals that belong to a signal catalog that is synchronized between the Amazon Web Services IoT FleetWise Edge and the Amazon Web Services Cloud. */
      createStateTemplate: bindOperation(createStateTemplateOperation()),
      /** Creates a vehicle, which is an instance of a vehicle model (model manifest). Vehicles created from the same vehicle model consist of the same signals inherited from the vehicle model. */
      createVehicle: bindOperation(createVehicleOperation()),
      /** Deletes a data collection campaign. Deleting a campaign suspends all data collection and removes it from any vehicles. */
      deleteCampaign: bindOperation(deleteCampaignOperation()),
      /** Deletes a decoder manifest. You can't delete a decoder manifest if it has vehicles associated with it. */
      deleteDecoderManifest: bindOperation(deleteDecoderManifestOperation()),
      /** Deletes a fleet. Before you delete a fleet, all vehicles must be dissociated from the fleet. For more information, see Delete a fleet (AWS CLI) in the Amazon Web Services IoT FleetWise Developer Guide. */
      deleteFleet: bindOperation(deleteFleetOperation()),
      /** Deletes a vehicle model (model manifest). */
      deleteModelManifest: bindOperation(deleteModelManifestOperation()),
      /** Deletes a signal catalog. */
      deleteSignalCatalog: bindOperation(deleteSignalCatalogOperation()),
      /** Deletes a state template. */
      deleteStateTemplate: bindOperation(deleteStateTemplateOperation()),
      /** Deletes a vehicle and removes it from any campaigns. */
      deleteVehicle: bindOperation(deleteVehicleOperation()),
      /** Removes, or disassociates, a vehicle from a fleet. Disassociating a vehicle from a fleet doesn't delete the vehicle. Success means AWS accepted the request. */
      disassociateVehicleFleet: bindOperation(
        disassociateVehicleFleetOperation(),
      ),
      /** Retrieves information about a campaign. */
      getCampaign: bindOperation(getCampaignOperation()),
      /** Retrieves information about a created decoder manifest. */
      getDecoderManifest: bindOperation(getDecoderManifestOperation()),
      /** Retrieves the encryption configuration for resources and data in Amazon Web Services IoT FleetWise. */
      getEncryptionConfiguration: bindOperation(
        getEncryptionConfigurationOperation(),
      ),
      /** Retrieves information about a fleet. */
      getFleet: bindOperation(getFleetOperation()),
      /** Retrieves the logging options. */
      getLoggingOptions: bindOperation(getLoggingOptionsOperation()),
      /** Retrieves information about a vehicle model (model manifest). */
      getModelManifest: bindOperation(getModelManifestOperation()),
      /** Retrieves information about the status of registering your Amazon Web Services account, IAM, and Amazon Timestream resources so that Amazon Web Services IoT FleetWise can transfer your vehicle data to the Amazon Web Services Cloud. */
      getRegisterAccountStatus: bindOperation(
        getRegisterAccountStatusOperation(),
      ),
      /** Retrieves information about a signal catalog. */
      getSignalCatalog: bindOperation(getSignalCatalogOperation()),
      /** Retrieves information about a state template. */
      getStateTemplate: bindOperation(getStateTemplateOperation()),
      /** Retrieves information about a vehicle. */
      getVehicle: bindOperation(getVehicleOperation()),
      /** Retrieves information about the status of campaigns, decoder manifests, or state templates associated with a vehicle. This call returns one page. Use getVehicleStatusPages to read subsequent pages. */
      getVehicleStatus: bindOperation(getVehicleStatusOperationDefinition),
      /** Creates a decoder manifest using your existing CAN DBC file from your local device. */
      importDecoderManifest: bindOperation(importDecoderManifestOperation()),
      /** Creates a signal catalog using your existing VSS formatted content from your local device. */
      importSignalCatalog: bindOperation(importSignalCatalogOperation()),
      /** Lists information about created campaigns. This call returns one page. Use listCampaignsPages to read subsequent pages. */
      listCampaigns: bindOperation(listCampaignsOperationDefinition),
      /** Lists the network interfaces specified in a decoder manifest. This call returns one page. Use listDecoderManifestNetworkInterfacesPages to read subsequent pages. */
      listDecoderManifestNetworkInterfaces: bindOperation(
        listDecoderManifestNetworkInterfacesOperationDefinition,
      ),
      /** A list of information about signal decoders specified in a decoder manifest. This call returns one page. Use listDecoderManifestSignalsPages to read subsequent pages. */
      listDecoderManifestSignals: bindOperation(
        listDecoderManifestSignalsOperationDefinition,
      ),
      /** Lists decoder manifests. This call returns one page. Use listDecoderManifestsPages to read subsequent pages. */
      listDecoderManifests: bindOperation(
        listDecoderManifestsOperationDefinition,
      ),
      /** Retrieves information for each created fleet in an Amazon Web Services account. This call returns one page. Use listFleetsPages to read subsequent pages. */
      listFleets: bindOperation(listFleetsOperationDefinition),
      /** Retrieves a list of IDs for all fleets that the vehicle is associated with. This call returns one page. Use listFleetsForVehiclePages to read subsequent pages. */
      listFleetsForVehicle: bindOperation(
        listFleetsForVehicleOperationDefinition,
      ),
      /** Lists information about nodes specified in a vehicle model (model manifest). This call returns one page. Use listModelManifestNodesPages to read subsequent pages. */
      listModelManifestNodes: bindOperation(
        listModelManifestNodesOperationDefinition,
      ),
      /** Retrieves a list of vehicle models (model manifests). This call returns one page. Use listModelManifestsPages to read subsequent pages. */
      listModelManifests: bindOperation(listModelManifestsOperationDefinition),
      /** Lists of information about the signals (nodes) specified in a signal catalog. This call returns one page. Use listSignalCatalogNodesPages to read subsequent pages. */
      listSignalCatalogNodes: bindOperation(
        listSignalCatalogNodesOperationDefinition,
      ),
      /** Lists all the created signal catalogs in an Amazon Web Services account. This call returns one page. Use listSignalCatalogsPages to read subsequent pages. */
      listSignalCatalogs: bindOperation(listSignalCatalogsOperationDefinition),
      /** Lists information about created state templates. This call returns one page. Use listStateTemplatesPages to read subsequent pages. */
      listStateTemplates: bindOperation(listStateTemplatesOperationDefinition),
      /** Lists the tags (metadata) you have assigned to the resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Retrieves a list of summaries of created vehicles. This call returns one page. Use listVehiclesPages to read subsequent pages. */
      listVehicles: bindOperation(listVehiclesOperationDefinition),
      /** Retrieves a list of summaries of all vehicles associated with a fleet. This call returns one page. Use listVehiclesInFleetPages to read subsequent pages. */
      listVehiclesInFleet: bindOperation(
        listVehiclesInFleetOperationDefinition,
      ),
      /** Creates or updates the encryption configuration. Amazon Web Services IoT FleetWise can encrypt your data and resources using an Amazon Web Services managed key. Or, you can use a KMS key that you own and manage. For more information, see Data encryption in the Amazon Web Services IoT FleetWise Developer Guide. */
      putEncryptionConfiguration: bindOperation(
        putEncryptionConfigurationOperation(),
      ),
      /** Creates or updates the logging option. Success means AWS accepted the request. */
      putLoggingOptions: bindOperation(putLoggingOptionsOperation()),
      /** This API operation contains deprecated parameters. Register your account again without the Timestream resources parameter so that Amazon Web Services IoT FleetWise can remove the Timestream metadata stored. You should then pass the data destination into the CreateCampaign API operation. */
      registerAccount: bindOperation(registerAccountOperation()),
      /** Adds to or modifies the tags of the given resource. Tags are metadata which can be used to manage a resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes the given tags (metadata) from the resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates a campaign. */
      updateCampaign: bindOperation(updateCampaignOperation()),
      /** Updates a decoder manifest. */
      updateDecoderManifest: bindOperation(updateDecoderManifestOperation()),
      /** Updates the description of an existing fleet. */
      updateFleet: bindOperation(updateFleetOperation()),
      /** Updates a vehicle model (model manifest). If created vehicles are associated with a vehicle model, it can't be updated. */
      updateModelManifest: bindOperation(updateModelManifestOperation()),
      /** Updates a signal catalog. */
      updateSignalCatalog: bindOperation(updateSignalCatalogOperation()),
      /** Updates a state template. */
      updateStateTemplate: bindOperation(updateStateTemplateOperation()),
      /** Updates a vehicle. */
      updateVehicle: bindOperation(updateVehicleOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getVehicleStatusPages: bindOperationPages(
        getVehicleStatusOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCampaignsPages: bindOperationPages(listCampaignsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDecoderManifestNetworkInterfacesPages: bindOperationPages(
        listDecoderManifestNetworkInterfacesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDecoderManifestSignalsPages: bindOperationPages(
        listDecoderManifestSignalsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDecoderManifestsPages: bindOperationPages(
        listDecoderManifestsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listFleetsPages: bindOperationPages(listFleetsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listFleetsForVehiclePages: bindOperationPages(
        listFleetsForVehicleOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listModelManifestNodesPages: bindOperationPages(
        listModelManifestNodesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listModelManifestsPages: bindOperationPages(
        listModelManifestsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSignalCatalogNodesPages: bindOperationPages(
        listSignalCatalogNodesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSignalCatalogsPages: bindOperationPages(
        listSignalCatalogsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listStateTemplatesPages: bindOperationPages(
        listStateTemplatesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listVehiclesPages: bindOperationPages(listVehiclesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listVehiclesInFleetPages: bindOperationPages(
        listVehiclesInFleetOperationDefinition,
      ),
    };
  },
);
