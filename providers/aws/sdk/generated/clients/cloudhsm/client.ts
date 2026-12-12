import { awsHttpOperationClient as AwsClient } from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  AddTagsToResourceRequest as Schemas_AddTagsToResourceRequest,
  AddTagsToResourceResponse as Schemas_AddTagsToResourceResponse,
  CloudHsmInternalException as Schemas_CloudHsmInternalException,
  CloudHsmServiceException as Schemas_CloudHsmServiceException,
  CreateHapgRequest as Schemas_CreateHapgRequest,
  CreateHapgResponse as Schemas_CreateHapgResponse,
  CreateHsmRequest as Schemas_CreateHsmRequest,
  CreateHsmResponse as Schemas_CreateHsmResponse,
  CreateLunaClientRequest as Schemas_CreateLunaClientRequest,
  CreateLunaClientResponse as Schemas_CreateLunaClientResponse,
  DeleteHapgRequest as Schemas_DeleteHapgRequest,
  DeleteHapgResponse as Schemas_DeleteHapgResponse,
  DeleteHsmRequest as Schemas_DeleteHsmRequest,
  DeleteHsmResponse as Schemas_DeleteHsmResponse,
  DeleteLunaClientRequest as Schemas_DeleteLunaClientRequest,
  DeleteLunaClientResponse as Schemas_DeleteLunaClientResponse,
  DescribeHapgRequest as Schemas_DescribeHapgRequest,
  DescribeHapgResponse as Schemas_DescribeHapgResponse,
  DescribeHsmRequest as Schemas_DescribeHsmRequest,
  DescribeHsmResponse as Schemas_DescribeHsmResponse,
  DescribeLunaClientRequest as Schemas_DescribeLunaClientRequest,
  DescribeLunaClientResponse as Schemas_DescribeLunaClientResponse,
  GetConfigRequest as Schemas_GetConfigRequest,
  GetConfigResponse as Schemas_GetConfigResponse,
  InvalidRequestException as Schemas_InvalidRequestException,
  ListAvailableZonesRequest as Schemas_ListAvailableZonesRequest,
  ListAvailableZonesResponse as Schemas_ListAvailableZonesResponse,
  ListHapgsRequest as Schemas_ListHapgsRequest,
  ListHapgsResponse as Schemas_ListHapgsResponse,
  ListHsmsRequest as Schemas_ListHsmsRequest,
  ListHsmsResponse as Schemas_ListHsmsResponse,
  ListLunaClientsRequest as Schemas_ListLunaClientsRequest,
  ListLunaClientsResponse as Schemas_ListLunaClientsResponse,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponse as Schemas_ListTagsForResourceResponse,
  ModifyHapgRequest as Schemas_ModifyHapgRequest,
  ModifyHapgResponse as Schemas_ModifyHapgResponse,
  ModifyHsmRequest as Schemas_ModifyHsmRequest,
  ModifyHsmResponse as Schemas_ModifyHsmResponse,
  ModifyLunaClientRequest as Schemas_ModifyLunaClientRequest,
  ModifyLunaClientResponse as Schemas_ModifyLunaClientResponse,
  RemoveTagsFromResourceRequest as Schemas_RemoveTagsFromResourceRequest,
  RemoveTagsFromResourceResponse as Schemas_RemoveTagsFromResourceResponse,
} from "./schemas.js";

export const cloudHsmService: AwsServiceDefinition = {
  service: "com.amazonaws.cloudhsm#CloudHsmFrontendService",
  version: "2014-05-30",
  protocol: "awsJson1_1",
  signingName: "cloudhsm",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://cloudhsm.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://cloudhsm.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cloudhsm.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cloudhsm.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cloudhsm.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cloudhsm.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://cloudhsm-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://cloudhsm-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cloudhsm-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cloudhsm-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cloudhsm-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cloudhsm-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://cloudhsm.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://cloudhsm.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cloudhsm.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cloudhsm.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cloudhsm.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cloudhsm.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://cloudhsm-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://cloudhsm-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cloudhsm-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cloudhsm-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cloudhsm-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cloudhsm-fips.{region}.api.amazonwebservices.eu",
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

const cloudHsmErrorCloudHsmServiceException = {
  name: "CloudHsmServiceException",
  retryable: null,
  schema: Schemas_CloudHsmServiceException,
};

const cloudHsmErrorInvalidRequestException = {
  name: "InvalidRequestException",
  retryable: null,
  schema: Schemas_InvalidRequestException,
};

const cloudHsmErrorCloudHsmInternalException = {
  name: "CloudHsmInternalException",
  retryable: null,
  schema: Schemas_CloudHsmInternalException,
};

const addTagsToResourceOperation = () =>
  ({
    name: "AddTagsToResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CloudHsmFrontendService.AddTagsToResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_AddTagsToResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_AddTagsToResourceRequest,
    output: Schemas_AddTagsToResourceResponse,
    errors: [
      cloudHsmErrorCloudHsmServiceException,
      cloudHsmErrorInvalidRequestException,
      cloudHsmErrorCloudHsmInternalException,
    ],
  }) as const;

const createHapgOperation = () =>
  ({
    name: "CreateHapg",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CloudHsmFrontendService.CreateHapg",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateHapgRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateHapgRequest,
    output: Schemas_CreateHapgResponse,
    errors: [
      cloudHsmErrorCloudHsmServiceException,
      cloudHsmErrorInvalidRequestException,
      cloudHsmErrorCloudHsmInternalException,
    ],
  }) as const;

const createHsmOperation = () =>
  ({
    name: "CreateHsm",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CloudHsmFrontendService.CreateHsm",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateHsmRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateHsmRequest,
    output: Schemas_CreateHsmResponse,
    errors: [
      cloudHsmErrorCloudHsmServiceException,
      cloudHsmErrorInvalidRequestException,
      cloudHsmErrorCloudHsmInternalException,
    ],
  }) as const;

const createLunaClientOperation = () =>
  ({
    name: "CreateLunaClient",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CloudHsmFrontendService.CreateLunaClient",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateLunaClientRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateLunaClientRequest,
    output: Schemas_CreateLunaClientResponse,
    errors: [
      cloudHsmErrorCloudHsmServiceException,
      cloudHsmErrorInvalidRequestException,
      cloudHsmErrorCloudHsmInternalException,
    ],
  }) as const;

const deleteHapgOperation = () =>
  ({
    name: "DeleteHapg",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CloudHsmFrontendService.DeleteHapg",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteHapgRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteHapgRequest,
    output: Schemas_DeleteHapgResponse,
    errors: [
      cloudHsmErrorCloudHsmServiceException,
      cloudHsmErrorInvalidRequestException,
      cloudHsmErrorCloudHsmInternalException,
    ],
  }) as const;

const deleteHsmOperation = () =>
  ({
    name: "DeleteHsm",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CloudHsmFrontendService.DeleteHsm",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteHsmRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteHsmRequest,
    output: Schemas_DeleteHsmResponse,
    errors: [
      cloudHsmErrorCloudHsmServiceException,
      cloudHsmErrorInvalidRequestException,
      cloudHsmErrorCloudHsmInternalException,
    ],
  }) as const;

const deleteLunaClientOperation = () =>
  ({
    name: "DeleteLunaClient",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CloudHsmFrontendService.DeleteLunaClient",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteLunaClientRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteLunaClientRequest,
    output: Schemas_DeleteLunaClientResponse,
    errors: [
      cloudHsmErrorCloudHsmServiceException,
      cloudHsmErrorInvalidRequestException,
      cloudHsmErrorCloudHsmInternalException,
    ],
  }) as const;

const describeHapgOperation = () =>
  ({
    name: "DescribeHapg",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CloudHsmFrontendService.DescribeHapg",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeHapgRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeHapgRequest,
    output: Schemas_DescribeHapgResponse,
    errors: [
      cloudHsmErrorCloudHsmServiceException,
      cloudHsmErrorInvalidRequestException,
      cloudHsmErrorCloudHsmInternalException,
    ],
  }) as const;

const describeHsmOperation = () =>
  ({
    name: "DescribeHsm",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CloudHsmFrontendService.DescribeHsm",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeHsmRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeHsmRequest,
    output: Schemas_DescribeHsmResponse,
    errors: [
      cloudHsmErrorCloudHsmServiceException,
      cloudHsmErrorInvalidRequestException,
      cloudHsmErrorCloudHsmInternalException,
    ],
  }) as const;

const describeLunaClientOperation = () =>
  ({
    name: "DescribeLunaClient",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CloudHsmFrontendService.DescribeLunaClient",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeLunaClientRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeLunaClientRequest,
    output: Schemas_DescribeLunaClientResponse,
    errors: [
      cloudHsmErrorCloudHsmServiceException,
      cloudHsmErrorInvalidRequestException,
      cloudHsmErrorCloudHsmInternalException,
    ],
  }) as const;

const getConfigOperation = () =>
  ({
    name: "GetConfig",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CloudHsmFrontendService.GetConfig",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetConfigRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetConfigRequest,
    output: Schemas_GetConfigResponse,
    errors: [
      cloudHsmErrorCloudHsmServiceException,
      cloudHsmErrorInvalidRequestException,
      cloudHsmErrorCloudHsmInternalException,
    ],
  }) as const;

const listAvailableZonesOperation = () =>
  ({
    name: "ListAvailableZones",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CloudHsmFrontendService.ListAvailableZones",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ListAvailableZonesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListAvailableZonesRequest,
    output: Schemas_ListAvailableZonesResponse,
    errors: [
      cloudHsmErrorCloudHsmServiceException,
      cloudHsmErrorInvalidRequestException,
      cloudHsmErrorCloudHsmInternalException,
    ],
  }) as const;

const listHapgsOperation = () =>
  ({
    name: "ListHapgs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CloudHsmFrontendService.ListHapgs",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ListHapgsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListHapgsRequest,
    output: Schemas_ListHapgsResponse,
    errors: [
      cloudHsmErrorCloudHsmServiceException,
      cloudHsmErrorInvalidRequestException,
      cloudHsmErrorCloudHsmInternalException,
    ],
  }) as const;

const listHsmsOperation = () =>
  ({
    name: "ListHsms",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CloudHsmFrontendService.ListHsms",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ListHsmsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListHsmsRequest,
    output: Schemas_ListHsmsResponse,
    errors: [
      cloudHsmErrorCloudHsmServiceException,
      cloudHsmErrorInvalidRequestException,
      cloudHsmErrorCloudHsmInternalException,
    ],
  }) as const;

const listLunaClientsOperation = () =>
  ({
    name: "ListLunaClients",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CloudHsmFrontendService.ListLunaClients",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ListLunaClientsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListLunaClientsRequest,
    output: Schemas_ListLunaClientsResponse,
    errors: [
      cloudHsmErrorCloudHsmServiceException,
      cloudHsmErrorInvalidRequestException,
      cloudHsmErrorCloudHsmInternalException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CloudHsmFrontendService.ListTagsForResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ListTagsForResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponse,
    errors: [
      cloudHsmErrorCloudHsmServiceException,
      cloudHsmErrorInvalidRequestException,
      cloudHsmErrorCloudHsmInternalException,
    ],
  }) as const;

const modifyHapgOperation = () =>
  ({
    name: "ModifyHapg",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CloudHsmFrontendService.ModifyHapg",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ModifyHapgRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ModifyHapgRequest,
    output: Schemas_ModifyHapgResponse,
    errors: [
      cloudHsmErrorCloudHsmServiceException,
      cloudHsmErrorInvalidRequestException,
      cloudHsmErrorCloudHsmInternalException,
    ],
  }) as const;

const modifyHsmOperation = () =>
  ({
    name: "ModifyHsm",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CloudHsmFrontendService.ModifyHsm",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ModifyHsmRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ModifyHsmRequest,
    output: Schemas_ModifyHsmResponse,
    errors: [
      cloudHsmErrorCloudHsmServiceException,
      cloudHsmErrorInvalidRequestException,
      cloudHsmErrorCloudHsmInternalException,
    ],
  }) as const;

const modifyLunaClientOperation = () =>
  ({
    name: "ModifyLunaClient",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CloudHsmFrontendService.ModifyLunaClient",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ModifyLunaClientRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ModifyLunaClientRequest,
    output: Schemas_ModifyLunaClientResponse,
    errors: [cloudHsmErrorCloudHsmServiceException],
  }) as const;

const removeTagsFromResourceOperation = () =>
  ({
    name: "RemoveTagsFromResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CloudHsmFrontendService.RemoveTagsFromResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_RemoveTagsFromResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_RemoveTagsFromResourceRequest,
    output: Schemas_RemoveTagsFromResourceResponse,
    errors: [
      cloudHsmErrorCloudHsmServiceException,
      cloudHsmErrorInvalidRequestException,
      cloudHsmErrorCloudHsmInternalException,
    ],
  }) as const;

/** This is documentation for AWS CloudHSM Classic. For more information, see AWS CloudHSM Classic FAQs, the AWS CloudHSM Classic User Guide, and the AWS CloudHSM Classic API Reference. */
export const makeAddTagsToResource = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudHsmService)(addTagsToResourceOperation()),
  );

/** This is documentation for AWS CloudHSM Classic. For more information, see AWS CloudHSM Classic FAQs, the AWS CloudHSM Classic User Guide, and the AWS CloudHSM Classic API Reference. */
export const makeCreateHapg = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudHsmService)(createHapgOperation()),
  );

/** This is documentation for AWS CloudHSM Classic. For more information, see AWS CloudHSM Classic FAQs, the AWS CloudHSM Classic User Guide, and the AWS CloudHSM Classic API Reference. */
export const makeCreateHsm = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudHsmService)(createHsmOperation()),
  );

/** This is documentation for AWS CloudHSM Classic. For more information, see AWS CloudHSM Classic FAQs, the AWS CloudHSM Classic User Guide, and the AWS CloudHSM Classic API Reference. */
export const makeCreateLunaClient = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudHsmService)(createLunaClientOperation()),
  );

/** This is documentation for AWS CloudHSM Classic. For more information, see AWS CloudHSM Classic FAQs, the AWS CloudHSM Classic User Guide, and the AWS CloudHSM Classic API Reference. */
export const makeDeleteHapg = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudHsmService)(deleteHapgOperation()),
  );

/** This is documentation for AWS CloudHSM Classic. For more information, see AWS CloudHSM Classic FAQs, the AWS CloudHSM Classic User Guide, and the AWS CloudHSM Classic API Reference. */
export const makeDeleteHsm = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudHsmService)(deleteHsmOperation()),
  );

/** This is documentation for AWS CloudHSM Classic. For more information, see AWS CloudHSM Classic FAQs, the AWS CloudHSM Classic User Guide, and the AWS CloudHSM Classic API Reference. */
export const makeDeleteLunaClient = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudHsmService)(deleteLunaClientOperation()),
  );

/** This is documentation for AWS CloudHSM Classic. For more information, see AWS CloudHSM Classic FAQs, the AWS CloudHSM Classic User Guide, and the AWS CloudHSM Classic API Reference. */
export const makeDescribeHapg = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudHsmService)(describeHapgOperation()),
  );

/** This is documentation for AWS CloudHSM Classic. For more information, see AWS CloudHSM Classic FAQs, the AWS CloudHSM Classic User Guide, and the AWS CloudHSM Classic API Reference. */
export const makeDescribeHsm = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudHsmService)(describeHsmOperation()),
  );

/** This is documentation for AWS CloudHSM Classic. For more information, see AWS CloudHSM Classic FAQs, the AWS CloudHSM Classic User Guide, and the AWS CloudHSM Classic API Reference. */
export const makeDescribeLunaClient = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudHsmService)(describeLunaClientOperation()),
  );

/** This is documentation for AWS CloudHSM Classic. For more information, see AWS CloudHSM Classic FAQs, the AWS CloudHSM Classic User Guide, and the AWS CloudHSM Classic API Reference. */
export const makeGetConfig = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudHsmService)(getConfigOperation()),
  );

/** This is documentation for AWS CloudHSM Classic. For more information, see AWS CloudHSM Classic FAQs, the AWS CloudHSM Classic User Guide, and the AWS CloudHSM Classic API Reference. */
export const makeListAvailableZones = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudHsmService)(listAvailableZonesOperation()),
  );

/** This is documentation for AWS CloudHSM Classic. For more information, see AWS CloudHSM Classic FAQs, the AWS CloudHSM Classic User Guide, and the AWS CloudHSM Classic API Reference. */
export const makeListHapgs = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudHsmService)(listHapgsOperation()),
  );

/** This is documentation for AWS CloudHSM Classic. For more information, see AWS CloudHSM Classic FAQs, the AWS CloudHSM Classic User Guide, and the AWS CloudHSM Classic API Reference. */
export const makeListHsms = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudHsmService)(listHsmsOperation()),
  );

/** This is documentation for AWS CloudHSM Classic. For more information, see AWS CloudHSM Classic FAQs, the AWS CloudHSM Classic User Guide, and the AWS CloudHSM Classic API Reference. */
export const makeListLunaClients = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudHsmService)(listLunaClientsOperation()),
  );

/** This is documentation for AWS CloudHSM Classic. For more information, see AWS CloudHSM Classic FAQs, the AWS CloudHSM Classic User Guide, and the AWS CloudHSM Classic API Reference. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudHsmService)(listTagsForResourceOperation()),
  );

/** This is documentation for AWS CloudHSM Classic. For more information, see AWS CloudHSM Classic FAQs, the AWS CloudHSM Classic User Guide, and the AWS CloudHSM Classic API Reference. */
export const makeModifyHapg = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudHsmService)(modifyHapgOperation()),
  );

/** This is documentation for AWS CloudHSM Classic. For more information, see AWS CloudHSM Classic FAQs, the AWS CloudHSM Classic User Guide, and the AWS CloudHSM Classic API Reference. */
export const makeModifyHsm = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudHsmService)(modifyHsmOperation()),
  );

/** This is documentation for AWS CloudHSM Classic. For more information, see AWS CloudHSM Classic FAQs, the AWS CloudHSM Classic User Guide, and the AWS CloudHSM Classic API Reference. */
export const makeModifyLunaClient = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudHsmService)(modifyLunaClientOperation()),
  );

/** This is documentation for AWS CloudHSM Classic. For more information, see AWS CloudHSM Classic FAQs, the AWS CloudHSM Classic User Guide, and the AWS CloudHSM Classic API Reference. */
export const makeRemoveTagsFromResource = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(cloudHsmService)(removeTagsFromResourceOperation()),
  );

/** The makeCloudHSMClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeCloudHSMClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(cloudHsmService);
    return {
      /** This is documentation for AWS CloudHSM Classic. For more information, see AWS CloudHSM Classic FAQs, the AWS CloudHSM Classic User Guide, and the AWS CloudHSM Classic API Reference. */
      addTagsToResource: bindOperation(addTagsToResourceOperation()),
      /** This is documentation for AWS CloudHSM Classic. For more information, see AWS CloudHSM Classic FAQs, the AWS CloudHSM Classic User Guide, and the AWS CloudHSM Classic API Reference. */
      createHapg: bindOperation(createHapgOperation()),
      /** This is documentation for AWS CloudHSM Classic. For more information, see AWS CloudHSM Classic FAQs, the AWS CloudHSM Classic User Guide, and the AWS CloudHSM Classic API Reference. */
      createHsm: bindOperation(createHsmOperation()),
      /** This is documentation for AWS CloudHSM Classic. For more information, see AWS CloudHSM Classic FAQs, the AWS CloudHSM Classic User Guide, and the AWS CloudHSM Classic API Reference. */
      createLunaClient: bindOperation(createLunaClientOperation()),
      /** This is documentation for AWS CloudHSM Classic. For more information, see AWS CloudHSM Classic FAQs, the AWS CloudHSM Classic User Guide, and the AWS CloudHSM Classic API Reference. */
      deleteHapg: bindOperation(deleteHapgOperation()),
      /** This is documentation for AWS CloudHSM Classic. For more information, see AWS CloudHSM Classic FAQs, the AWS CloudHSM Classic User Guide, and the AWS CloudHSM Classic API Reference. */
      deleteHsm: bindOperation(deleteHsmOperation()),
      /** This is documentation for AWS CloudHSM Classic. For more information, see AWS CloudHSM Classic FAQs, the AWS CloudHSM Classic User Guide, and the AWS CloudHSM Classic API Reference. */
      deleteLunaClient: bindOperation(deleteLunaClientOperation()),
      /** This is documentation for AWS CloudHSM Classic. For more information, see AWS CloudHSM Classic FAQs, the AWS CloudHSM Classic User Guide, and the AWS CloudHSM Classic API Reference. */
      describeHapg: bindOperation(describeHapgOperation()),
      /** This is documentation for AWS CloudHSM Classic. For more information, see AWS CloudHSM Classic FAQs, the AWS CloudHSM Classic User Guide, and the AWS CloudHSM Classic API Reference. */
      describeHsm: bindOperation(describeHsmOperation()),
      /** This is documentation for AWS CloudHSM Classic. For more information, see AWS CloudHSM Classic FAQs, the AWS CloudHSM Classic User Guide, and the AWS CloudHSM Classic API Reference. */
      describeLunaClient: bindOperation(describeLunaClientOperation()),
      /** This is documentation for AWS CloudHSM Classic. For more information, see AWS CloudHSM Classic FAQs, the AWS CloudHSM Classic User Guide, and the AWS CloudHSM Classic API Reference. */
      getConfig: bindOperation(getConfigOperation()),
      /** This is documentation for AWS CloudHSM Classic. For more information, see AWS CloudHSM Classic FAQs, the AWS CloudHSM Classic User Guide, and the AWS CloudHSM Classic API Reference. */
      listAvailableZones: bindOperation(listAvailableZonesOperation()),
      /** This is documentation for AWS CloudHSM Classic. For more information, see AWS CloudHSM Classic FAQs, the AWS CloudHSM Classic User Guide, and the AWS CloudHSM Classic API Reference. */
      listHapgs: bindOperation(listHapgsOperation()),
      /** This is documentation for AWS CloudHSM Classic. For more information, see AWS CloudHSM Classic FAQs, the AWS CloudHSM Classic User Guide, and the AWS CloudHSM Classic API Reference. */
      listHsms: bindOperation(listHsmsOperation()),
      /** This is documentation for AWS CloudHSM Classic. For more information, see AWS CloudHSM Classic FAQs, the AWS CloudHSM Classic User Guide, and the AWS CloudHSM Classic API Reference. */
      listLunaClients: bindOperation(listLunaClientsOperation()),
      /** This is documentation for AWS CloudHSM Classic. For more information, see AWS CloudHSM Classic FAQs, the AWS CloudHSM Classic User Guide, and the AWS CloudHSM Classic API Reference. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** This is documentation for AWS CloudHSM Classic. For more information, see AWS CloudHSM Classic FAQs, the AWS CloudHSM Classic User Guide, and the AWS CloudHSM Classic API Reference. */
      modifyHapg: bindOperation(modifyHapgOperation()),
      /** This is documentation for AWS CloudHSM Classic. For more information, see AWS CloudHSM Classic FAQs, the AWS CloudHSM Classic User Guide, and the AWS CloudHSM Classic API Reference. */
      modifyHsm: bindOperation(modifyHsmOperation()),
      /** This is documentation for AWS CloudHSM Classic. For more information, see AWS CloudHSM Classic FAQs, the AWS CloudHSM Classic User Guide, and the AWS CloudHSM Classic API Reference. */
      modifyLunaClient: bindOperation(modifyLunaClientOperation()),
      /** This is documentation for AWS CloudHSM Classic. For more information, see AWS CloudHSM Classic FAQs, the AWS CloudHSM Classic User Guide, and the AWS CloudHSM Classic API Reference. */
      removeTagsFromResource: bindOperation(removeTagsFromResourceOperation()),
    };
  },
);
