import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { asJson } from "effect/http-api/HttpApiSchema";
import {
  AssociateEipToVlanRequest,
  AssociateEipToVlanResponse,
  CreateEntitlementRequest,
  CreateEntitlementResponse,
  CreateEnvironmentConnectorRequest,
  CreateEnvironmentConnectorResponse,
  CreateEnvironmentHostRequest,
  CreateEnvironmentHostResponse,
  CreateEnvironmentRequest,
  CreateEnvironmentResponse,
  DeleteEntitlementRequest,
  DeleteEntitlementResponse,
  DeleteEnvironmentConnectorRequest,
  DeleteEnvironmentConnectorResponse,
  DeleteEnvironmentHostRequest,
  DeleteEnvironmentHostResponse,
  DeleteEnvironmentRequest,
  DeleteEnvironmentResponse,
  DisassociateEipFromVlanRequest,
  DisassociateEipFromVlanResponse,
  GetAccountSettingsRequest,
  GetAccountSettingsResponse,
  GetDepotUrlRequest,
  GetDepotUrlResponse,
  GetEnvironmentRequest,
  GetEnvironmentResponse,
  GetVersionsRequest,
  GetVersionsResponse,
  InternalServerException,
  ListEnvironmentConnectorsRequest,
  ListEnvironmentConnectorsResponse,
  ListEnvironmentHostsRequest,
  ListEnvironmentHostsResponse,
  ListEnvironmentsRequest,
  ListEnvironmentsResponse,
  ListEnvironmentVlansRequest,
  ListEnvironmentVlansResponse,
  ListTagsForResourceRequest,
  ListTagsForResourceResponse,
  ListVmEntitlementsRequest,
  ListVmEntitlementsResponse,
  PutAccountSettingsRequest,
  PutAccountSettingsResponse,
  ResourceNotFoundException,
  ServiceQuotaExceededException,
  TagPolicyException,
  TagResourceRequest,
  ThrottlingException,
  TooManyTagsException,
  UntagResourceRequest,
  UpdateEnvironmentConnectorRequest,
  UpdateEnvironmentConnectorResponse,
  ValidationException,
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
  schema: ValidationException,
};

const evsErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const evsErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {},
  schema: ThrottlingException,
};

const evsErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: InternalServerException,
};

const evsErrorTagPolicyException = {
  name: "TagPolicyException",
  retryable: null,
  schema: TagPolicyException,
};

const evsErrorTooManyTagsException = {
  name: "TooManyTagsException",
  retryable: null,
  schema: TooManyTagsException,
};

const evsErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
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
      payload: AssociateEipToVlanRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: AssociateEipToVlanRequest,
    output: AssociateEipToVlanResponse,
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
      payload: CreateEntitlementRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateEntitlementRequest,
    output: CreateEntitlementResponse,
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
      payload: CreateEnvironmentRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateEnvironmentRequest,
    output: CreateEnvironmentResponse,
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
      payload: CreateEnvironmentConnectorRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateEnvironmentConnectorRequest,
    output: CreateEnvironmentConnectorResponse,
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
      payload: CreateEnvironmentHostRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateEnvironmentHostRequest,
    output: CreateEnvironmentHostResponse,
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
      payload: DeleteEntitlementRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteEntitlementRequest,
    output: DeleteEntitlementResponse,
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
      payload: DeleteEnvironmentRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteEnvironmentRequest,
    output: DeleteEnvironmentResponse,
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
      payload: DeleteEnvironmentConnectorRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteEnvironmentConnectorRequest,
    output: DeleteEnvironmentConnectorResponse,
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
      payload: DeleteEnvironmentHostRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteEnvironmentHostRequest,
    output: DeleteEnvironmentHostResponse,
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
      payload: DisassociateEipFromVlanRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DisassociateEipFromVlanRequest,
    output: DisassociateEipFromVlanResponse,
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
      payload: GetAccountSettingsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetAccountSettingsRequest,
    output: GetAccountSettingsResponse,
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
      payload: GetDepotUrlRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetDepotUrlRequest,
    output: GetDepotUrlResponse,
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
      payload: GetEnvironmentRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetEnvironmentRequest,
    output: GetEnvironmentResponse,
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
      payload: GetVersionsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetVersionsRequest,
    output: GetVersionsResponse,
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
      payload: ListEnvironmentConnectorsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListEnvironmentConnectorsRequest,
    output: ListEnvironmentConnectorsResponse,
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
      payload: ListEnvironmentHostsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListEnvironmentHostsRequest,
    output: ListEnvironmentHostsResponse,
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
      payload: ListEnvironmentVlansRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListEnvironmentVlansRequest,
    output: ListEnvironmentVlansResponse,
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
      payload: ListEnvironmentsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListEnvironmentsRequest,
    output: ListEnvironmentsResponse,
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
      payload: ListTagsForResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponse,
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
      payload: ListVmEntitlementsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListVmEntitlementsRequest,
    output: ListVmEntitlementsResponse,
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
      payload: PutAccountSettingsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: PutAccountSettingsRequest,
    output: PutAccountSettingsResponse,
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
      payload: TagResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: TagResourceRequest,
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
      payload: UntagResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UntagResourceRequest,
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
      payload: UpdateEnvironmentConnectorRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdateEnvironmentConnectorRequest,
    output: UpdateEnvironmentConnectorResponse,
    errors: [
      evsErrorValidationException,
      evsErrorResourceNotFoundException,
      evsErrorThrottlingException,
    ],
  }) as const;

/** Associates an Elastic IP address with a public HCX VLAN. This operation is only allowed for public HCX VLANs at this time. */
export const makeAssociateEipToVlan = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(evsService)(associateEipToVlanOperation()),
  );

/** Creates a Windows Server License entitlement for virtual machines in an Amazon EVS environment using the provided vCenter Server connector. This is an asynchronous operation. Amazon EVS validates the specified virtual machines before starting usage tracking. */
export const makeCreateEntitlement = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(evsService)(createEntitlementOperation()),
  );

/** Creates an Amazon EVS environment that runs VCF software, such as SDDC Manager, NSX Manager, and vCenter Server. */
export const makeCreateEnvironment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(evsService)(createEnvironmentOperation()),
  );

/** Creates a connector for an Amazon EVS environment. A connector allows the Amazon EVS control plane to interface with VCF appliances using a fully qualified domain name. */
export const makeCreateEnvironmentConnector = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(evsService)(createEnvironmentConnectorOperation()),
  );

/** Creates an ESX host and adds it to an Amazon EVS environment. */
export const makeCreateEnvironmentHost = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(evsService)(createEnvironmentHostOperation()),
  );

/** Deletes a Windows Server License entitlement for virtual machines in an Amazon EVS environment. Deleting an entitlement stops usage tracking for the specified virtual machines. */
export const makeDeleteEntitlement = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(evsService)(deleteEntitlementOperation()),
  );

/** Deletes an Amazon EVS environment. */
export const makeDeleteEnvironment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(evsService)(deleteEnvironmentOperation()),
  );

/** Deletes a connector from an Amazon EVS environment. */
export const makeDeleteEnvironmentConnector = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(evsService)(deleteEnvironmentConnectorOperation()),
  );

/** Deletes a host from an Amazon EVS environment. */
export const makeDeleteEnvironmentHost = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(evsService)(deleteEnvironmentHostOperation()),
  );

/** Disassociates an Elastic IP address from a public HCX VLAN. This operation is only allowed for public HCX VLANs at this time. */
export const makeDisassociateEipFromVlan = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(evsService)(disassociateEipFromVlanOperation()),
  );

/** Returns the configured EVS settings for your Amazon Web Services account in the specified Amazon Web Services Region. If no settings have been set, an empty list is returned. */
export const makeGetAccountSettings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(evsService)(getAccountSettingsOperation()),
  );

/** Returns a URL and authentication token for accessing the Amazon EVS Custom Addon depot. Configure the depot URL as a download source in vSphere Lifecycle Manager (vLCM) to sync and install the Amazon EVS Custom Addon. */
export const makeGetDepotUrl = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(evsService)(getDepotUrlOperation()),
  );

/** Returns a description of the specified environment. */
export const makeGetEnvironment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(evsService)(getEnvironmentOperation()),
  );

/** Returns information about VCF versions, ESX versions and EC2 instance types provided by Amazon EVS. For each VCF version, the response also includes the default ESX version and provided EC2 instance types. */
export const makeGetVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(evsService)(getVersionsOperation()),
  );

/** Lists the connectors within an environment. Returns the status of each connector and its applicable checks, among other connector details. This call returns one page. Use listEnvironmentConnectorsPages to read subsequent pages. */
export const makeListEnvironmentConnectors = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(evsService)(listEnvironmentConnectorsOperation()),
  );

/** List the hosts within an environment. This call returns one page. Use listEnvironmentHostsPages to read subsequent pages. */
export const makeListEnvironmentHosts = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(evsService)(listEnvironmentHostsOperation()),
  );

/** Lists environment VLANs that are associated with the specified environment. This call returns one page. Use listEnvironmentVlansPages to read subsequent pages. */
export const makeListEnvironmentVlans = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(evsService)(listEnvironmentVlansOperation()),
  );

/** Lists the Amazon EVS environments in your Amazon Web Services account in the specified Amazon Web Services Region. This call returns one page. Use listEnvironmentsPages to read subsequent pages. */
export const makeListEnvironments = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(evsService)(listEnvironmentsOperation()),
  );

/** Lists the tags for an Amazon EVS resource. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(evsService)(listTagsForResourceOperation()),
  );

/** Lists the Windows Server License entitlements for virtual machines in an Amazon EVS environment. Returns existing entitlements for virtual machines associated with the specified environment and connector. This call returns one page. Use listVmEntitlementsPages to read subsequent pages. */
export const makeListVmEntitlements = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(evsService)(listVmEntitlementsOperation()),
  );

/** Creates or updates account-level EVS settings for your Amazon Web Services account in the specified Amazon Web Services Region. */
export const makePutAccountSettings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(evsService)(putAccountSettingsOperation()),
  );

/** Associates the specified tags to an Amazon EVS resource with the specified resourceArn. If existing tags on a resource are not specified in the request parameters, they aren't changed. When a resource is deleted, the tags associated with that resource are also deleted. Tags that you create for Amazon EVS resources don't propagate to any other resources associated with the environment. For example, if you tag an environment with this operation, that tag doesn't automatically propagate to the VLAN subnets and hosts associated with the environment. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(evsService)(tagResourceOperation()),
  );

/** Deletes specified tags from an Amazon EVS resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(evsService)(untagResourceOperation()),
  );

/** Updates a connector for an Amazon EVS environment. You can update the Amazon Web Services Secrets Manager secret ARN or the appliance FQDN to reconfigure the connector metadata. */
export const makeUpdateEnvironmentConnector = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(evsService)(updateEnvironmentConnectorOperation()),
  );

/** The makeEvsClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeEvsClient = /* @__PURE__ */ map(AwsClient, (aws) => {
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
