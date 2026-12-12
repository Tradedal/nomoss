import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  AssociateEipToVlanRequest as Schemas_AssociateEipToVlanRequest,
  AssociateEipToVlanResponse as Schemas_AssociateEipToVlanResponse,
  CreateEntitlementRequest as Schemas_CreateEntitlementRequest,
  CreateEntitlementResponse as Schemas_CreateEntitlementResponse,
  CreateEnvironmentConnectorRequest as Schemas_CreateEnvironmentConnectorRequest,
  CreateEnvironmentConnectorResponse as Schemas_CreateEnvironmentConnectorResponse,
  CreateEnvironmentHostRequest as Schemas_CreateEnvironmentHostRequest,
  CreateEnvironmentHostResponse as Schemas_CreateEnvironmentHostResponse,
  CreateEnvironmentRequest as Schemas_CreateEnvironmentRequest,
  CreateEnvironmentResponse as Schemas_CreateEnvironmentResponse,
  DeleteEntitlementRequest as Schemas_DeleteEntitlementRequest,
  DeleteEntitlementResponse as Schemas_DeleteEntitlementResponse,
  DeleteEnvironmentConnectorRequest as Schemas_DeleteEnvironmentConnectorRequest,
  DeleteEnvironmentConnectorResponse as Schemas_DeleteEnvironmentConnectorResponse,
  DeleteEnvironmentHostRequest as Schemas_DeleteEnvironmentHostRequest,
  DeleteEnvironmentHostResponse as Schemas_DeleteEnvironmentHostResponse,
  DeleteEnvironmentRequest as Schemas_DeleteEnvironmentRequest,
  DeleteEnvironmentResponse as Schemas_DeleteEnvironmentResponse,
  DisassociateEipFromVlanRequest as Schemas_DisassociateEipFromVlanRequest,
  DisassociateEipFromVlanResponse as Schemas_DisassociateEipFromVlanResponse,
  GetAccountSettingsRequest as Schemas_GetAccountSettingsRequest,
  GetAccountSettingsResponse as Schemas_GetAccountSettingsResponse,
  GetDepotUrlRequest as Schemas_GetDepotUrlRequest,
  GetDepotUrlResponse as Schemas_GetDepotUrlResponse,
  GetEnvironmentRequest as Schemas_GetEnvironmentRequest,
  GetEnvironmentResponse as Schemas_GetEnvironmentResponse,
  GetVersionsRequest as Schemas_GetVersionsRequest,
  GetVersionsResponse as Schemas_GetVersionsResponse,
  InternalServerException as Schemas_InternalServerException,
  ListEnvironmentConnectorsRequest as Schemas_ListEnvironmentConnectorsRequest,
  ListEnvironmentConnectorsResponse as Schemas_ListEnvironmentConnectorsResponse,
  ListEnvironmentHostsRequest as Schemas_ListEnvironmentHostsRequest,
  ListEnvironmentHostsResponse as Schemas_ListEnvironmentHostsResponse,
  ListEnvironmentsRequest as Schemas_ListEnvironmentsRequest,
  ListEnvironmentsResponse as Schemas_ListEnvironmentsResponse,
  ListEnvironmentVlansRequest as Schemas_ListEnvironmentVlansRequest,
  ListEnvironmentVlansResponse as Schemas_ListEnvironmentVlansResponse,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponse as Schemas_ListTagsForResourceResponse,
  ListVmEntitlementsRequest as Schemas_ListVmEntitlementsRequest,
  ListVmEntitlementsResponse as Schemas_ListVmEntitlementsResponse,
  PutAccountSettingsRequest as Schemas_PutAccountSettingsRequest,
  PutAccountSettingsResponse as Schemas_PutAccountSettingsResponse,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  TagPolicyException as Schemas_TagPolicyException,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  TooManyTagsException as Schemas_TooManyTagsException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateEnvironmentConnectorRequest as Schemas_UpdateEnvironmentConnectorRequest,
  UpdateEnvironmentConnectorResponse as Schemas_UpdateEnvironmentConnectorResponse,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const evsService: AwsServiceDefinition = {
  service: "com.amazonaws.evs#AmazonElasticVMwareService",
  version: "2023-07-27",
  protocol: "awsJson1_0",
  signingName: "evs",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://evs.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://evs.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://evs.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://evs.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://evs.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://evs.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://evs-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://evs-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://evs-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://evs-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://evs-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://evs-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://evs.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://evs.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://evs.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://evs.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://evs.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://evs.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://evs-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://evs-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://evs-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://evs-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://evs-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://evs-fips.{region}.api.amazonwebservices.eu",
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

const evsErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const evsErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const evsErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {},
  schema: Schemas_ThrottlingException,
};

const evsErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: Schemas_InternalServerException,
};

const evsErrorTagPolicyException = {
  name: "TagPolicyException",
  retryable: null,
  schema: Schemas_TagPolicyException,
};

const evsErrorTooManyTagsException = {
  name: "TooManyTagsException",
  retryable: null,
  schema: Schemas_TooManyTagsException,
};

const evsErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const associateEipToVlanOperation = () =>
  ({
    name: "AssociateEipToVlan",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonElasticVMwareService.AssociateEipToVlan",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: Schemas_AssociateEipToVlanRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_AssociateEipToVlanRequest,
    output: Schemas_AssociateEipToVlanResponse,
    errors: [
      evsErrorValidationException,
      evsErrorResourceNotFoundException,
      evsErrorThrottlingException,
    ],
  }) as const;

const createEntitlementOperation = () =>
  ({
    name: "CreateEntitlement",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonElasticVMwareService.CreateEntitlement",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: Schemas_CreateEntitlementRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateEntitlementRequest,
    output: Schemas_CreateEntitlementResponse,
    errors: [
      evsErrorValidationException,
      evsErrorResourceNotFoundException,
      evsErrorThrottlingException,
    ],
  }) as const;

const createEnvironmentOperation = () =>
  ({
    name: "CreateEnvironment",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonElasticVMwareService.CreateEnvironment",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: Schemas_CreateEnvironmentRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateEnvironmentRequest,
    output: Schemas_CreateEnvironmentResponse,
    errors: [evsErrorValidationException],
  }) as const;

const createEnvironmentConnectorOperation = () =>
  ({
    name: "CreateEnvironmentConnector",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonElasticVMwareService.CreateEnvironmentConnector",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: Schemas_CreateEnvironmentConnectorRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateEnvironmentConnectorRequest,
    output: Schemas_CreateEnvironmentConnectorResponse,
    errors: [
      evsErrorValidationException,
      evsErrorResourceNotFoundException,
      evsErrorThrottlingException,
    ],
  }) as const;

const createEnvironmentHostOperation = () =>
  ({
    name: "CreateEnvironmentHost",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonElasticVMwareService.CreateEnvironmentHost",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: Schemas_CreateEnvironmentHostRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateEnvironmentHostRequest,
    output: Schemas_CreateEnvironmentHostResponse,
    errors: [evsErrorValidationException, evsErrorThrottlingException],
  }) as const;

const deleteEntitlementOperation = () =>
  ({
    name: "DeleteEntitlement",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonElasticVMwareService.DeleteEntitlement",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: Schemas_DeleteEntitlementRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteEntitlementRequest,
    output: Schemas_DeleteEntitlementResponse,
    errors: [
      evsErrorValidationException,
      evsErrorResourceNotFoundException,
      evsErrorThrottlingException,
    ],
  }) as const;

const deleteEnvironmentOperation = () =>
  ({
    name: "DeleteEnvironment",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonElasticVMwareService.DeleteEnvironment",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: Schemas_DeleteEnvironmentRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteEnvironmentRequest,
    output: Schemas_DeleteEnvironmentResponse,
    errors: [evsErrorValidationException, evsErrorResourceNotFoundException],
  }) as const;

const deleteEnvironmentConnectorOperation = () =>
  ({
    name: "DeleteEnvironmentConnector",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonElasticVMwareService.DeleteEnvironmentConnector",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: Schemas_DeleteEnvironmentConnectorRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteEnvironmentConnectorRequest,
    output: Schemas_DeleteEnvironmentConnectorResponse,
    errors: [
      evsErrorValidationException,
      evsErrorResourceNotFoundException,
      evsErrorThrottlingException,
    ],
  }) as const;

const deleteEnvironmentHostOperation = () =>
  ({
    name: "DeleteEnvironmentHost",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonElasticVMwareService.DeleteEnvironmentHost",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: Schemas_DeleteEnvironmentHostRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteEnvironmentHostRequest,
    output: Schemas_DeleteEnvironmentHostResponse,
    errors: [evsErrorValidationException, evsErrorResourceNotFoundException],
  }) as const;

const disassociateEipFromVlanOperation = () =>
  ({
    name: "DisassociateEipFromVlan",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonElasticVMwareService.DisassociateEipFromVlan",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: Schemas_DisassociateEipFromVlanRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DisassociateEipFromVlanRequest,
    output: Schemas_DisassociateEipFromVlanResponse,
    errors: [
      evsErrorValidationException,
      evsErrorResourceNotFoundException,
      evsErrorThrottlingException,
    ],
  }) as const;

const getAccountSettingsOperation = () =>
  ({
    name: "GetAccountSettings",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonElasticVMwareService.GetAccountSettings",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetAccountSettingsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetAccountSettingsRequest,
    output: Schemas_GetAccountSettingsResponse,
    errors: [
      evsErrorValidationException,
      evsErrorThrottlingException,
      evsErrorInternalServerException,
    ],
  }) as const;

const getDepotUrlOperation = () =>
  ({
    name: "GetDepotUrl",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonElasticVMwareService.GetDepotUrl",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetDepotUrlRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetDepotUrlRequest,
    output: Schemas_GetDepotUrlResponse,
    errors: [
      evsErrorValidationException,
      evsErrorResourceNotFoundException,
      evsErrorThrottlingException,
    ],
  }) as const;

const getEnvironmentOperation = () =>
  ({
    name: "GetEnvironment",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonElasticVMwareService.GetEnvironment",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetEnvironmentRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetEnvironmentRequest,
    output: Schemas_GetEnvironmentResponse,
    errors: [evsErrorValidationException, evsErrorResourceNotFoundException],
  }) as const;

const getVersionsOperation = () =>
  ({
    name: "GetVersions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonElasticVMwareService.GetVersions",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetVersionsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetVersionsRequest,
    output: Schemas_GetVersionsResponse,
    errors: [evsErrorThrottlingException, evsErrorInternalServerException],
  }) as const;

const listEnvironmentConnectorsOperation = () =>
  ({
    name: "ListEnvironmentConnectors",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonElasticVMwareService.ListEnvironmentConnectors",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListEnvironmentConnectorsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListEnvironmentConnectorsRequest,
    output: Schemas_ListEnvironmentConnectorsResponse,
    errors: [evsErrorValidationException, evsErrorResourceNotFoundException],
  }) as const;

const listEnvironmentHostsOperation = () =>
  ({
    name: "ListEnvironmentHosts",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonElasticVMwareService.ListEnvironmentHosts",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListEnvironmentHostsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListEnvironmentHostsRequest,
    output: Schemas_ListEnvironmentHostsResponse,
    errors: [evsErrorValidationException, evsErrorResourceNotFoundException],
  }) as const;

const listEnvironmentVlansOperation = () =>
  ({
    name: "ListEnvironmentVlans",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonElasticVMwareService.ListEnvironmentVlans",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListEnvironmentVlansRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListEnvironmentVlansRequest,
    output: Schemas_ListEnvironmentVlansResponse,
    errors: [evsErrorValidationException, evsErrorResourceNotFoundException],
  }) as const;

const listEnvironmentsOperation = () =>
  ({
    name: "ListEnvironments",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonElasticVMwareService.ListEnvironments",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListEnvironmentsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListEnvironmentsRequest,
    output: Schemas_ListEnvironmentsResponse,
    errors: [evsErrorValidationException],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonElasticVMwareService.ListTagsForResource",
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
    errors: [evsErrorResourceNotFoundException],
  }) as const;

const listVmEntitlementsOperation = () =>
  ({
    name: "ListVmEntitlements",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonElasticVMwareService.ListVmEntitlements",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListVmEntitlementsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListVmEntitlementsRequest,
    output: Schemas_ListVmEntitlementsResponse,
    errors: [evsErrorValidationException, evsErrorResourceNotFoundException],
  }) as const;

const putAccountSettingsOperation = () =>
  ({
    name: "PutAccountSettings",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonElasticVMwareService.PutAccountSettings",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_PutAccountSettingsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_PutAccountSettingsRequest,
    output: Schemas_PutAccountSettingsResponse,
    errors: [
      evsErrorValidationException,
      evsErrorThrottlingException,
      evsErrorInternalServerException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonElasticVMwareService.TagResource",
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
      evsErrorTagPolicyException,
      evsErrorTooManyTagsException,
      evsErrorServiceQuotaExceededException,
      evsErrorResourceNotFoundException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonElasticVMwareService.UntagResource",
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
    errors: [evsErrorTagPolicyException, evsErrorResourceNotFoundException],
  }) as const;

const updateEnvironmentConnectorOperation = () =>
  ({
    name: "UpdateEnvironmentConnector",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonElasticVMwareService.UpdateEnvironmentConnector",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: Schemas_UpdateEnvironmentConnectorRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateEnvironmentConnectorRequest,
    output: Schemas_UpdateEnvironmentConnectorResponse,
    errors: [
      evsErrorValidationException,
      evsErrorResourceNotFoundException,
      evsErrorThrottlingException,
    ],
  }) as const;

/** Associates an Elastic IP address with a public HCX VLAN. This operation is only allowed for public HCX VLANs at this time. */
export const makeAssociateEipToVlan = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(evsService)(associateEipToVlanOperation()),
  );

/** Creates a Windows Server License entitlement for virtual machines in an Amazon EVS environment using the provided vCenter Server connector. This is an asynchronous operation. Amazon EVS validates the specified virtual machines before starting usage tracking. */
export const makeCreateEntitlement = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(evsService)(createEntitlementOperation()),
  );

/** Creates an Amazon EVS environment that runs VCF software, such as SDDC Manager, NSX Manager, and vCenter Server. */
export const makeCreateEnvironment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(evsService)(createEnvironmentOperation()),
  );

/** Creates a connector for an Amazon EVS environment. A connector allows the Amazon EVS control plane to interface with VCF appliances using a fully qualified domain name. */
export const makeCreateEnvironmentConnector = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(evsService)(createEnvironmentConnectorOperation()),
  );

/** Creates an ESX host and adds it to an Amazon EVS environment. */
export const makeCreateEnvironmentHost = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(evsService)(createEnvironmentHostOperation()),
  );

/** Deletes a Windows Server License entitlement for virtual machines in an Amazon EVS environment. Deleting an entitlement stops usage tracking for the specified virtual machines. */
export const makeDeleteEntitlement = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(evsService)(deleteEntitlementOperation()),
  );

/** Deletes an Amazon EVS environment. */
export const makeDeleteEnvironment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(evsService)(deleteEnvironmentOperation()),
  );

/** Deletes a connector from an Amazon EVS environment. */
export const makeDeleteEnvironmentConnector = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(evsService)(deleteEnvironmentConnectorOperation()),
  );

/** Deletes a host from an Amazon EVS environment. */
export const makeDeleteEnvironmentHost = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(evsService)(deleteEnvironmentHostOperation()),
  );

/** Disassociates an Elastic IP address from a public HCX VLAN. This operation is only allowed for public HCX VLANs at this time. */
export const makeDisassociateEipFromVlan = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(evsService)(disassociateEipFromVlanOperation()),
  );

/** Returns the configured EVS settings for your Amazon Web Services account in the specified Amazon Web Services Region. If no settings have been set, an empty list is returned. */
export const makeGetAccountSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(evsService)(getAccountSettingsOperation()),
  );

/** Returns a URL and authentication token for accessing the Amazon EVS Custom Addon depot. Configure the depot URL as a download source in vSphere Lifecycle Manager (vLCM) to sync and install the Amazon EVS Custom Addon. */
export const makeGetDepotUrl = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(evsService)(getDepotUrlOperation()),
  );

/** Returns a description of the specified environment. */
export const makeGetEnvironment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(evsService)(getEnvironmentOperation()),
  );

/** Returns information about VCF versions, ESX versions and EC2 instance types provided by Amazon EVS. For each VCF version, the response also includes the default ESX version and provided EC2 instance types. */
export const makeGetVersions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(evsService)(getVersionsOperation()),
  );

/** Lists the connectors within an environment. Returns the status of each connector and its applicable checks, among other connector details. This call returns one page. Use listEnvironmentConnectorsPages to read subsequent pages. */
export const makeListEnvironmentConnectors = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(evsService)(listEnvironmentConnectorsOperation()),
  );

/** List the hosts within an environment. This call returns one page. Use listEnvironmentHostsPages to read subsequent pages. */
export const makeListEnvironmentHosts = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(evsService)(listEnvironmentHostsOperation()),
  );

/** Lists environment VLANs that are associated with the specified environment. This call returns one page. Use listEnvironmentVlansPages to read subsequent pages. */
export const makeListEnvironmentVlans = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(evsService)(listEnvironmentVlansOperation()),
  );

/** Lists the Amazon EVS environments in your Amazon Web Services account in the specified Amazon Web Services Region. This call returns one page. Use listEnvironmentsPages to read subsequent pages. */
export const makeListEnvironments = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(evsService)(listEnvironmentsOperation()),
  );

/** Lists the tags for an Amazon EVS resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(evsService)(listTagsForResourceOperation()),
  );

/** Lists the Windows Server License entitlements for virtual machines in an Amazon EVS environment. Returns existing entitlements for virtual machines associated with the specified environment and connector. This call returns one page. Use listVmEntitlementsPages to read subsequent pages. */
export const makeListVmEntitlements = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(evsService)(listVmEntitlementsOperation()),
  );

/** Creates or updates account-level EVS settings for your Amazon Web Services account in the specified Amazon Web Services Region. */
export const makePutAccountSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(evsService)(putAccountSettingsOperation()),
  );

/** Associates the specified tags to an Amazon EVS resource with the specified resourceArn. If existing tags on a resource are not specified in the request parameters, they aren't changed. When a resource is deleted, the tags associated with that resource are also deleted. Tags that you create for Amazon EVS resources don't propagate to any other resources associated with the environment. For example, if you tag an environment with this operation, that tag doesn't automatically propagate to the VLAN subnets and hosts associated with the environment. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(evsService)(tagResourceOperation()),
  );

/** Deletes specified tags from an Amazon EVS resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(evsService)(untagResourceOperation()),
  );

/** Updates a connector for an Amazon EVS environment. You can update the Amazon Web Services Secrets Manager secret ARN or the appliance FQDN to reconfigure the connector metadata. */
export const makeUpdateEnvironmentConnector = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(evsService)(updateEnvironmentConnectorOperation()),
  );

/** The makeEvsClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeEvsClient = /* @__PURE__ */ FxEffect_map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(evsService);
  const bindOperationPages = aws.bindOperationPages(evsService);
  const listEnvironmentConnectorsOperationDefinition =
    listEnvironmentConnectorsOperation();
  const listEnvironmentHostsOperationDefinition =
    listEnvironmentHostsOperation();
  const listEnvironmentVlansOperationDefinition =
    listEnvironmentVlansOperation();
  const listEnvironmentsOperationDefinition = listEnvironmentsOperation();
  const listVmEntitlementsOperationDefinition = listVmEntitlementsOperation();
  return {
    /** Associates an Elastic IP address with a public HCX VLAN. This operation is only allowed for public HCX VLANs at this time. */
    associateEipToVlan: bindOperation(associateEipToVlanOperation()),
    /** Creates a Windows Server License entitlement for virtual machines in an Amazon EVS environment using the provided vCenter Server connector. This is an asynchronous operation. Amazon EVS validates the specified virtual machines before starting usage tracking. */
    createEntitlement: bindOperation(createEntitlementOperation()),
    /** Creates an Amazon EVS environment that runs VCF software, such as SDDC Manager, NSX Manager, and vCenter Server. */
    createEnvironment: bindOperation(createEnvironmentOperation()),
    /** Creates a connector for an Amazon EVS environment. A connector allows the Amazon EVS control plane to interface with VCF appliances using a fully qualified domain name. */
    createEnvironmentConnector: bindOperation(
      createEnvironmentConnectorOperation(),
    ),
    /** Creates an ESX host and adds it to an Amazon EVS environment. */
    createEnvironmentHost: bindOperation(createEnvironmentHostOperation()),
    /** Deletes a Windows Server License entitlement for virtual machines in an Amazon EVS environment. Deleting an entitlement stops usage tracking for the specified virtual machines. */
    deleteEntitlement: bindOperation(deleteEntitlementOperation()),
    /** Deletes an Amazon EVS environment. */
    deleteEnvironment: bindOperation(deleteEnvironmentOperation()),
    /** Deletes a connector from an Amazon EVS environment. */
    deleteEnvironmentConnector: bindOperation(
      deleteEnvironmentConnectorOperation(),
    ),
    /** Deletes a host from an Amazon EVS environment. */
    deleteEnvironmentHost: bindOperation(deleteEnvironmentHostOperation()),
    /** Disassociates an Elastic IP address from a public HCX VLAN. This operation is only allowed for public HCX VLANs at this time. */
    disassociateEipFromVlan: bindOperation(disassociateEipFromVlanOperation()),
    /** Returns the configured EVS settings for your Amazon Web Services account in the specified Amazon Web Services Region. If no settings have been set, an empty list is returned. */
    getAccountSettings: bindOperation(getAccountSettingsOperation()),
    /** Returns a URL and authentication token for accessing the Amazon EVS Custom Addon depot. Configure the depot URL as a download source in vSphere Lifecycle Manager (vLCM) to sync and install the Amazon EVS Custom Addon. */
    getDepotUrl: bindOperation(getDepotUrlOperation()),
    /** Returns a description of the specified environment. */
    getEnvironment: bindOperation(getEnvironmentOperation()),
    /** Returns information about VCF versions, ESX versions and EC2 instance types provided by Amazon EVS. For each VCF version, the response also includes the default ESX version and provided EC2 instance types. */
    getVersions: bindOperation(getVersionsOperation()),
    /** Lists the connectors within an environment. Returns the status of each connector and its applicable checks, among other connector details. This call returns one page. Use listEnvironmentConnectorsPages to read subsequent pages. */
    listEnvironmentConnectors: bindOperation(
      listEnvironmentConnectorsOperationDefinition,
    ),
    /** List the hosts within an environment. This call returns one page. Use listEnvironmentHostsPages to read subsequent pages. */
    listEnvironmentHosts: bindOperation(
      listEnvironmentHostsOperationDefinition,
    ),
    /** Lists environment VLANs that are associated with the specified environment. This call returns one page. Use listEnvironmentVlansPages to read subsequent pages. */
    listEnvironmentVlans: bindOperation(
      listEnvironmentVlansOperationDefinition,
    ),
    /** Lists the Amazon EVS environments in your Amazon Web Services account in the specified Amazon Web Services Region. This call returns one page. Use listEnvironmentsPages to read subsequent pages. */
    listEnvironments: bindOperation(listEnvironmentsOperationDefinition),
    /** Lists the tags for an Amazon EVS resource. */
    listTagsForResource: bindOperation(listTagsForResourceOperation()),
    /** Lists the Windows Server License entitlements for virtual machines in an Amazon EVS environment. Returns existing entitlements for virtual machines associated with the specified environment and connector. This call returns one page. Use listVmEntitlementsPages to read subsequent pages. */
    listVmEntitlements: bindOperation(listVmEntitlementsOperationDefinition),
    /** Creates or updates account-level EVS settings for your Amazon Web Services account in the specified Amazon Web Services Region. */
    putAccountSettings: bindOperation(putAccountSettingsOperation()),
    /** Associates the specified tags to an Amazon EVS resource with the specified resourceArn. If existing tags on a resource are not specified in the request parameters, they aren't changed. When a resource is deleted, the tags associated with that resource are also deleted. Tags that you create for Amazon EVS resources don't propagate to any other resources associated with the environment. For example, if you tag an environment with this operation, that tag doesn't automatically propagate to the VLAN subnets and hosts associated with the environment. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation()),
    /** Deletes specified tags from an Amazon EVS resource. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation()),
    /** Updates a connector for an Amazon EVS environment. You can update the Amazon Web Services Secrets Manager secret ARN or the appliance FQDN to reconfigure the connector metadata. */
    updateEnvironmentConnector: bindOperation(
      updateEnvironmentConnectorOperation(),
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listEnvironmentConnectorsPages: bindOperationPages(
      listEnvironmentConnectorsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listEnvironmentHostsPages: bindOperationPages(
      listEnvironmentHostsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listEnvironmentVlansPages: bindOperationPages(
      listEnvironmentVlansOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listEnvironmentsPages: bindOperationPages(
      listEnvironmentsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listVmEntitlementsPages: bindOperationPages(
      listVmEntitlementsOperationDefinition,
    ),
  };
});
