import { awsCborPayload } from "@nomoss/aws-sdk-core/cbor-codecs";
import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import {
  AccessDeniedException,
  AssociateCertificateRequest,
  AssociateCertificateResponse,
  ConflictException,
  CreateProxyRequest,
  CreateProxyResponse,
  DeleteProxyRequest,
  DeleteProxyResponse,
  DisassociateCertificateRequest,
  DisassociateCertificateResponse,
  GetProxyAttributesRequest,
  GetProxyAttributesResponse,
  GetProxyConfigurationContentsRequest,
  GetProxyConfigurationContentsResponse,
  GetProxyRequest,
  GetProxyResponse,
  GetProxyUpdateRequest,
  GetProxyUpdateResponse,
  InternalServerException,
  ListCertificateAssociationsRequest,
  ListCertificateAssociationsResponse,
  ListProxiesRequest,
  ListProxiesResponse,
  ListProxyUpdatesRequest,
  ListProxyUpdatesResponse,
  ListProxyVersionsRequest,
  ListProxyVersionsResponse,
  ListTagsForResourceInput,
  ListTagsForResourceOutput,
  OperationNotPermittedException,
  PriorRequestNotCompletedException,
  ResourceNotFoundException,
  ServiceQuotaExceededException,
  TagResourceInput,
  TagResourceOutput,
  ThrottlingException,
  UntagResourceInput,
  UntagResourceOutput,
  UpdateProxyAttributesRequest,
  UpdateProxyAttributesResponse,
  UpdateProxyConfigurationRequest,
  UpdateProxyConfigurationResponse,
  UpdateProxyNetworkConfigurationRequest,
  UpdateProxyNetworkConfigurationResponse,
  ValidationException,
} from "./schemas.js";

export const elbProxyService: AwsServiceDefinition = {
  service: "com.amazonaws.elbproxy#ELBProxy",
  version: "2026-11-20",
  protocol: "rpcv2Cbor",
  signingName: "elasticloadbalancing",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://elb-proxy.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://elb-proxy.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://elb-proxy.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://elb-proxy.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://elb-proxy.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://elb-proxy.{region}.api.amazonwebservices.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://elb-proxy-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://elb-proxy-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://elb-proxy-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://elb-proxy-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://elb-proxy-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://elb-proxy-fips.{region}.api.amazonwebservices.eu",
      },
    ],
    dualStack: [],
    fipsDualStack: [],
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

const elbProxyErrorValidationException = {
  name: "ValidationException",
  code: "ValidationError",
  retryable: null,
  schema: ValidationException,
};

const elbProxyErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const elbProxyErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const elbProxyErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const elbProxyErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const elbProxyErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: ThrottlingException,
};

const elbProxyErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: InternalServerException,
};

const elbProxyErrorOperationNotPermittedException = {
  name: "OperationNotPermittedException",
  retryable: null,
  schema: OperationNotPermittedException,
};

const elbProxyErrorPriorRequestNotCompletedException = {
  name: "PriorRequestNotCompletedException",
  retryable: null,
  schema: PriorRequestNotCompletedException,
};

const associateCertificateOperation = () =>
  ({
    name: "AssociateCertificate",
    method: "POST",
    path: "/service/ELBProxy/operation/AssociateCertificate",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: { payload: awsCborPayload(AssociateCertificateRequest) },
    input: AssociateCertificateRequest,
    output: awsCborPayload(AssociateCertificateResponse),
    errors: [
      elbProxyErrorValidationException,
      elbProxyErrorServiceQuotaExceededException,
      elbProxyErrorAccessDeniedException,
      elbProxyErrorResourceNotFoundException,
      elbProxyErrorConflictException,
      elbProxyErrorThrottlingException,
      elbProxyErrorInternalServerException,
    ],
  }) as const;

const createProxyOperation = () =>
  ({
    name: "CreateProxy",
    method: "POST",
    path: "/service/ELBProxy/operation/CreateProxy",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: { payload: awsCborPayload(CreateProxyRequest) },
    input: CreateProxyRequest,
    output: awsCborPayload(CreateProxyResponse),
    errors: [
      elbProxyErrorOperationNotPermittedException,
      elbProxyErrorValidationException,
      elbProxyErrorServiceQuotaExceededException,
      elbProxyErrorAccessDeniedException,
      elbProxyErrorConflictException,
      elbProxyErrorThrottlingException,
      elbProxyErrorInternalServerException,
    ],
  }) as const;

const deleteProxyOperation = () =>
  ({
    name: "DeleteProxy",
    method: "POST",
    path: "/service/ELBProxy/operation/DeleteProxy",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: { payload: awsCborPayload(DeleteProxyRequest) },
    input: DeleteProxyRequest,
    output: awsCborPayload(DeleteProxyResponse),
    errors: [
      elbProxyErrorOperationNotPermittedException,
      elbProxyErrorValidationException,
      elbProxyErrorThrottlingException,
      elbProxyErrorInternalServerException,
    ],
  }) as const;

const disassociateCertificateOperation = () =>
  ({
    name: "DisassociateCertificate",
    method: "POST",
    path: "/service/ELBProxy/operation/DisassociateCertificate",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: { payload: awsCborPayload(DisassociateCertificateRequest) },
    input: DisassociateCertificateRequest,
    output: awsCborPayload(DisassociateCertificateResponse),
    errors: [
      elbProxyErrorValidationException,
      elbProxyErrorAccessDeniedException,
      elbProxyErrorResourceNotFoundException,
      elbProxyErrorConflictException,
      elbProxyErrorThrottlingException,
      elbProxyErrorInternalServerException,
    ],
  }) as const;

const getProxyOperation = () =>
  ({
    name: "GetProxy",
    method: "POST",
    path: "/service/ELBProxy/operation/GetProxy",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: { payload: awsCborPayload(GetProxyRequest) },
    input: GetProxyRequest,
    output: awsCborPayload(GetProxyResponse),
    errors: [
      elbProxyErrorValidationException,
      elbProxyErrorResourceNotFoundException,
      elbProxyErrorThrottlingException,
      elbProxyErrorInternalServerException,
    ],
  }) as const;

const getProxyAttributesOperation = () =>
  ({
    name: "GetProxyAttributes",
    method: "POST",
    path: "/service/ELBProxy/operation/GetProxyAttributes",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: { payload: awsCborPayload(GetProxyAttributesRequest) },
    input: GetProxyAttributesRequest,
    output: awsCborPayload(GetProxyAttributesResponse),
    errors: [
      elbProxyErrorValidationException,
      elbProxyErrorResourceNotFoundException,
      elbProxyErrorThrottlingException,
      elbProxyErrorInternalServerException,
    ],
  }) as const;

const getProxyConfigurationContentsOperation = () =>
  ({
    name: "GetProxyConfigurationContents",
    method: "POST",
    path: "/service/ELBProxy/operation/GetProxyConfigurationContents",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: {
      payload: awsCborPayload(GetProxyConfigurationContentsRequest),
    },
    input: GetProxyConfigurationContentsRequest,
    output: awsCborPayload(GetProxyConfigurationContentsResponse),
    errors: [
      elbProxyErrorValidationException,
      elbProxyErrorAccessDeniedException,
      elbProxyErrorResourceNotFoundException,
      elbProxyErrorThrottlingException,
      elbProxyErrorInternalServerException,
    ],
  }) as const;

const getProxyUpdateOperation = () =>
  ({
    name: "GetProxyUpdate",
    method: "POST",
    path: "/service/ELBProxy/operation/GetProxyUpdate",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: { payload: awsCborPayload(GetProxyUpdateRequest) },
    input: GetProxyUpdateRequest,
    output: awsCborPayload(GetProxyUpdateResponse),
    errors: [
      elbProxyErrorValidationException,
      elbProxyErrorAccessDeniedException,
      elbProxyErrorResourceNotFoundException,
      elbProxyErrorThrottlingException,
      elbProxyErrorInternalServerException,
    ],
  }) as const;

const listCertificateAssociationsOperation = () =>
  ({
    name: "ListCertificateAssociations",
    method: "POST",
    path: "/service/ELBProxy/operation/ListCertificateAssociations",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: awsCborPayload(ListCertificateAssociationsRequest),
    },
    input: ListCertificateAssociationsRequest,
    output: awsCborPayload(ListCertificateAssociationsResponse),
    errors: [
      elbProxyErrorValidationException,
      elbProxyErrorAccessDeniedException,
      elbProxyErrorResourceNotFoundException,
      elbProxyErrorThrottlingException,
      elbProxyErrorInternalServerException,
    ],
  }) as const;

const listProxiesOperation = () =>
  ({
    name: "ListProxies",
    method: "POST",
    path: "/service/ELBProxy/operation/ListProxies",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: { payload: awsCborPayload(ListProxiesRequest) },
    input: ListProxiesRequest,
    output: awsCborPayload(ListProxiesResponse),
    errors: [
      elbProxyErrorValidationException,
      elbProxyErrorThrottlingException,
      elbProxyErrorInternalServerException,
    ],
  }) as const;

const listProxyUpdatesOperation = () =>
  ({
    name: "ListProxyUpdates",
    method: "POST",
    path: "/service/ELBProxy/operation/ListProxyUpdates",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: { payload: awsCborPayload(ListProxyUpdatesRequest) },
    input: ListProxyUpdatesRequest,
    output: awsCborPayload(ListProxyUpdatesResponse),
    errors: [
      elbProxyErrorValidationException,
      elbProxyErrorAccessDeniedException,
      elbProxyErrorResourceNotFoundException,
      elbProxyErrorThrottlingException,
      elbProxyErrorInternalServerException,
    ],
  }) as const;

const listProxyVersionsOperation = () =>
  ({
    name: "ListProxyVersions",
    method: "POST",
    path: "/service/ELBProxy/operation/ListProxyVersions",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: { payload: awsCborPayload(ListProxyVersionsRequest) },
    input: ListProxyVersionsRequest,
    output: awsCborPayload(ListProxyVersionsResponse),
    errors: [
      elbProxyErrorValidationException,
      elbProxyErrorThrottlingException,
      elbProxyErrorInternalServerException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/service/ELBProxy/operation/ListTagsForResource",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: { payload: awsCborPayload(ListTagsForResourceInput) },
    input: ListTagsForResourceInput,
    output: awsCborPayload(ListTagsForResourceOutput),
    errors: [
      elbProxyErrorValidationException,
      elbProxyErrorResourceNotFoundException,
      elbProxyErrorThrottlingException,
      elbProxyErrorInternalServerException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/service/ELBProxy/operation/TagResource",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: { payload: awsCborPayload(TagResourceInput) },
    input: TagResourceInput,
    output: awsCborPayload(TagResourceOutput),
    errors: [
      elbProxyErrorValidationException,
      elbProxyErrorServiceQuotaExceededException,
      elbProxyErrorAccessDeniedException,
      elbProxyErrorResourceNotFoundException,
      elbProxyErrorThrottlingException,
      elbProxyErrorInternalServerException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/service/ELBProxy/operation/UntagResource",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: { payload: awsCborPayload(UntagResourceInput) },
    input: UntagResourceInput,
    output: awsCborPayload(UntagResourceOutput),
    errors: [
      elbProxyErrorValidationException,
      elbProxyErrorAccessDeniedException,
      elbProxyErrorResourceNotFoundException,
      elbProxyErrorThrottlingException,
      elbProxyErrorInternalServerException,
    ],
  }) as const;

const updateProxyAttributesOperation = () =>
  ({
    name: "UpdateProxyAttributes",
    method: "POST",
    path: "/service/ELBProxy/operation/UpdateProxyAttributes",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: { payload: awsCborPayload(UpdateProxyAttributesRequest) },
    input: UpdateProxyAttributesRequest,
    output: awsCborPayload(UpdateProxyAttributesResponse),
    errors: [
      elbProxyErrorValidationException,
      elbProxyErrorResourceNotFoundException,
      elbProxyErrorThrottlingException,
      elbProxyErrorInternalServerException,
    ],
  }) as const;

const updateProxyConfigurationOperation = () =>
  ({
    name: "UpdateProxyConfiguration",
    method: "POST",
    path: "/service/ELBProxy/operation/UpdateProxyConfiguration",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: { payload: awsCborPayload(UpdateProxyConfigurationRequest) },
    input: UpdateProxyConfigurationRequest,
    output: awsCborPayload(UpdateProxyConfigurationResponse),
    errors: [
      elbProxyErrorPriorRequestNotCompletedException,
      elbProxyErrorValidationException,
      elbProxyErrorAccessDeniedException,
      elbProxyErrorResourceNotFoundException,
      elbProxyErrorThrottlingException,
      elbProxyErrorInternalServerException,
    ],
  }) as const;

const updateProxyNetworkConfigurationOperation = () =>
  ({
    name: "UpdateProxyNetworkConfiguration",
    method: "POST",
    path: "/service/ELBProxy/operation/UpdateProxyNetworkConfiguration",
    headers: {
      "smithy-protocol": "rpc-v2-cbor",
      accept: "application/cbor",
      "content-type": "application/cbor",
    },
    requestFields: {
      payload: awsCborPayload(UpdateProxyNetworkConfigurationRequest),
    },
    input: UpdateProxyNetworkConfigurationRequest,
    output: awsCborPayload(UpdateProxyNetworkConfigurationResponse),
    errors: [
      elbProxyErrorValidationException,
      elbProxyErrorAccessDeniedException,
      elbProxyErrorResourceNotFoundException,
      elbProxyErrorThrottlingException,
      elbProxyErrorInternalServerException,
    ],
  }) as const;

/** Associates an ACM certificate with the specified Proxy. */
export const makeAssociateCertificate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elbProxyService)(associateCertificateOperation()),
  );

/** Creates a proxy. A proxy is a fully managed, Envoy-based proxy that runs your Envoy configuration on Amazon EC2 instances inside your own virtual private cloud (VPC). AWS provisions and scales the proxy, upgrades the Envoy version, patches the operating system, and monitors its health. */
export const makeCreateProxy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elbProxyService)(createProxyOperation()),
  );

/** Deletes a proxy. */
export const makeDeleteProxy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elbProxyService)(deleteProxyOperation()),
  );

/** Disassociates an ACM certificate from the specified proxy. */
export const makeDisassociateCertificate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elbProxyService)(disassociateCertificateOperation()),
  );

/** Retrieves information about the specified proxy. */
export const makeGetProxy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elbProxyService)(getProxyOperation()),
  );

/** Retrieves the attributes for the specified proxy. */
export const makeGetProxyAttributes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elbProxyService)(getProxyAttributesOperation()),
  );

/** Retrieves the configuration file, the configuration archive, or both for the specified proxy. This operation is separate from GetProxy so that you can grant access to proxy metadata without granting access to the configuration content. */
export const makeGetProxyConfigurationContents = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elbProxyService)(
      getProxyConfigurationContentsOperation(),
    ),
  );

/** Retrieves information about the specified proxy update. */
export const makeGetProxyUpdate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elbProxyService)(getProxyUpdateOperation()),
  );

/** Lists the ACM certificate associations for the specified proxy. This call returns one page. Use listCertificateAssociationsPages to read subsequent pages. */
export const makeListCertificateAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elbProxyService)(listCertificateAssociationsOperation()),
  );

/** Lists the proxies owned by the caller account. This call returns one page. Use listProxiesPages to read subsequent pages. */
export const makeListProxies = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elbProxyService)(listProxiesOperation()),
  );

/** Lists the updates for the specified proxy, most recently submitted first. This call returns one page. Use listProxyUpdatesPages to read subsequent pages. */
export const makeListProxyUpdates = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elbProxyService)(listProxyUpdatesOperation()),
  );

/** Lists the available proxy versions. This call returns one page. Use listProxyVersionsPages to read subsequent pages. */
export const makeListProxyVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elbProxyService)(listProxyVersionsOperation()),
  );

/** Lists the tags for the specified resource. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elbProxyService)(listTagsForResourceOperation()),
  );

/** Adds the specified tags to the specified resource. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elbProxyService)(tagResourceOperation()),
  );

/** Removes the specified tags from the specified resource. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elbProxyService)(untagResourceOperation()),
  );

/** Updates the attributes for the specified proxy. */
export const makeUpdateProxyAttributes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elbProxyService)(updateProxyAttributesOperation()),
  );

/** Updates the configuration for the specified proxy. You can update the configuration file, the configuration archive, or both. */
export const makeUpdateProxyConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elbProxyService)(updateProxyConfigurationOperation()),
  );

/** Updates the network configuration for the specified proxy. */
export const makeUpdateProxyNetworkConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elbProxyService)(
      updateProxyNetworkConfigurationOperation(),
    ),
  );

/** The makeELBProxyClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeELBProxyClient = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(elbProxyService);
  const bindOperationPages = aws.bindOperationPages(elbProxyService);
  const listCertificateAssociationsOperationDefinition =
    listCertificateAssociationsOperation();
  const listProxiesOperationDefinition = listProxiesOperation();
  const listProxyUpdatesOperationDefinition = listProxyUpdatesOperation();
  const listProxyVersionsOperationDefinition = listProxyVersionsOperation();
  return {
    /** Associates an ACM certificate with the specified Proxy. */
    associateCertificate: bindOperation(associateCertificateOperation()),
    /** Creates a proxy. A proxy is a fully managed, Envoy-based proxy that runs your Envoy configuration on Amazon EC2 instances inside your own virtual private cloud (VPC). AWS provisions and scales the proxy, upgrades the Envoy version, patches the operating system, and monitors its health. */
    createProxy: bindOperation(createProxyOperation()),
    /** Deletes a proxy. */
    deleteProxy: bindOperation(deleteProxyOperation()),
    /** Disassociates an ACM certificate from the specified proxy. */
    disassociateCertificate: bindOperation(disassociateCertificateOperation()),
    /** Retrieves information about the specified proxy. */
    getProxy: bindOperation(getProxyOperation()),
    /** Retrieves the attributes for the specified proxy. */
    getProxyAttributes: bindOperation(getProxyAttributesOperation()),
    /** Retrieves the configuration file, the configuration archive, or both for the specified proxy. This operation is separate from GetProxy so that you can grant access to proxy metadata without granting access to the configuration content. */
    getProxyConfigurationContents: bindOperation(
      getProxyConfigurationContentsOperation(),
    ),
    /** Retrieves information about the specified proxy update. */
    getProxyUpdate: bindOperation(getProxyUpdateOperation()),
    /** Lists the ACM certificate associations for the specified proxy. This call returns one page. Use listCertificateAssociationsPages to read subsequent pages. */
    listCertificateAssociations: bindOperation(
      listCertificateAssociationsOperationDefinition,
    ),
    /** Lists the proxies owned by the caller account. This call returns one page. Use listProxiesPages to read subsequent pages. */
    listProxies: bindOperation(listProxiesOperationDefinition),
    /** Lists the updates for the specified proxy, most recently submitted first. This call returns one page. Use listProxyUpdatesPages to read subsequent pages. */
    listProxyUpdates: bindOperation(listProxyUpdatesOperationDefinition),
    /** Lists the available proxy versions. This call returns one page. Use listProxyVersionsPages to read subsequent pages. */
    listProxyVersions: bindOperation(listProxyVersionsOperationDefinition),
    /** Lists the tags for the specified resource. */
    listTagsForResource: bindOperation(listTagsForResourceOperation()),
    /** Adds the specified tags to the specified resource. */
    tagResource: bindOperation(tagResourceOperation()),
    /** Removes the specified tags from the specified resource. */
    untagResource: bindOperation(untagResourceOperation()),
    /** Updates the attributes for the specified proxy. */
    updateProxyAttributes: bindOperation(updateProxyAttributesOperation()),
    /** Updates the configuration for the specified proxy. You can update the configuration file, the configuration archive, or both. */
    updateProxyConfiguration: bindOperation(
      updateProxyConfigurationOperation(),
    ),
    /** Updates the network configuration for the specified proxy. */
    updateProxyNetworkConfiguration: bindOperation(
      updateProxyNetworkConfigurationOperation(),
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listCertificateAssociationsPages: bindOperationPages(
      listCertificateAssociationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listProxiesPages: bindOperationPages(listProxiesOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listProxyUpdatesPages: bindOperationPages(
      listProxyUpdatesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listProxyVersionsPages: bindOperationPages(
      listProxyVersionsOperationDefinition,
    ),
  };
});
