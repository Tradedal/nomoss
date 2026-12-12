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
  BadRequestException as Schemas_BadRequestException,
  ConflictException as Schemas_ConflictException,
  CreateChallengeRequest as Schemas_CreateChallengeRequest,
  CreateChallengeResponseContent as Schemas_CreateChallengeResponseContent,
  CreateConnectorRequest as Schemas_CreateConnectorRequest,
  CreateConnectorResponseContent as Schemas_CreateConnectorResponseContent,
  DeleteChallengeRequest as Schemas_DeleteChallengeRequest,
  DeleteConnectorRequest as Schemas_DeleteConnectorRequest,
  GetChallengeMetadataRequest as Schemas_GetChallengeMetadataRequest,
  GetChallengeMetadataResponseContent as Schemas_GetChallengeMetadataResponseContent,
  GetChallengePasswordRequest as Schemas_GetChallengePasswordRequest,
  GetChallengePasswordResponseContent as Schemas_GetChallengePasswordResponseContent,
  GetConnectorRequest as Schemas_GetConnectorRequest,
  GetConnectorResponseContent as Schemas_GetConnectorResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListChallengeMetadataRequest as Schemas_ListChallengeMetadataRequest,
  ListChallengeMetadataResponseContent as Schemas_ListChallengeMetadataResponseContent,
  ListConnectorsRequest as Schemas_ListConnectorsRequest,
  ListConnectorsResponseContent as Schemas_ListConnectorsResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const pcaConnectorScepService: AwsServiceDefinition = {
  service: "com.amazonaws.pcaconnectorscep#PcaConnectorScep",
  version: "2018-05-10",
  protocol: "restJson1",
  signingName: "pca-connector-scep",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://pca-connector-scep.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://pca-connector-scep.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://pca-connector-scep.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://pca-connector-scep.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://pca-connector-scep.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://pca-connector-scep.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://pca-connector-scep-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://pca-connector-scep-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://pca-connector-scep-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://pca-connector-scep-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://pca-connector-scep-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://pca-connector-scep-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://pca-connector-scep.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://pca-connector-scep.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://pca-connector-scep.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://pca-connector-scep.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://pca-connector-scep.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://pca-connector-scep.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://pca-connector-scep-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://pca-connector-scep-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://pca-connector-scep-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://pca-connector-scep-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://pca-connector-scep-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://pca-connector-scep-fips.{region}.api.amazonwebservices.eu",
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

const pcaConnectorScepErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const pcaConnectorScepErrorBadRequestException = {
  name: "BadRequestException",
  retryable: null,
  schema: Schemas_BadRequestException,
};

const pcaConnectorScepErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const pcaConnectorScepErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: Schemas_InternalServerException,
};

const pcaConnectorScepErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const pcaConnectorScepErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const pcaConnectorScepErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: Schemas_ThrottlingException,
};

const pcaConnectorScepErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const createChallengeOperation = () =>
  ({
    name: "CreateChallenge",
    method: "POST",
    path: "/challenges",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      payload: Schemas_CreateChallengeRequest.mapFields(
        FxStruct_pick(["ConnectorArn", "ClientToken", "Tags"]),
      ),
    },
    input: Schemas_CreateChallengeRequest,
    output: Schemas_CreateChallengeResponseContent,
    errors: [
      pcaConnectorScepErrorAccessDeniedException,
      pcaConnectorScepErrorBadRequestException,
      pcaConnectorScepErrorConflictException,
      pcaConnectorScepErrorInternalServerException,
      pcaConnectorScepErrorResourceNotFoundException,
      pcaConnectorScepErrorServiceQuotaExceededException,
      pcaConnectorScepErrorThrottlingException,
      pcaConnectorScepErrorValidationException,
    ],
  }) as const;

const createConnectorOperation = () =>
  ({
    name: "CreateConnector",
    method: "POST",
    path: "/connectors",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      payload: Schemas_CreateConnectorRequest.mapFields(
        FxStruct_pick([
          "CertificateAuthorityArn",
          "MobileDeviceManagement",
          "VpcEndpointId",
          "ClientToken",
          "Tags",
        ]),
      ),
    },
    input: Schemas_CreateConnectorRequest,
    output: Schemas_CreateConnectorResponseContent,
    errors: [
      pcaConnectorScepErrorAccessDeniedException,
      pcaConnectorScepErrorConflictException,
      pcaConnectorScepErrorInternalServerException,
      pcaConnectorScepErrorResourceNotFoundException,
      pcaConnectorScepErrorServiceQuotaExceededException,
      pcaConnectorScepErrorThrottlingException,
      pcaConnectorScepErrorValidationException,
    ],
  }) as const;

const deleteChallengeOperation = () =>
  ({
    name: "DeleteChallenge",
    method: "DELETE",
    path: "/challenges/:ChallengeArn",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DeleteChallengeRequest.mapFields(
        FxStruct_pick(["ChallengeArn"]),
      ),
    },
    input: Schemas_DeleteChallengeRequest,
    output: HttpApiSchema_Empty(202),
    errors: [
      pcaConnectorScepErrorAccessDeniedException,
      pcaConnectorScepErrorConflictException,
      pcaConnectorScepErrorInternalServerException,
      pcaConnectorScepErrorResourceNotFoundException,
      pcaConnectorScepErrorThrottlingException,
      pcaConnectorScepErrorValidationException,
    ],
  }) as const;

const deleteConnectorOperation = () =>
  ({
    name: "DeleteConnector",
    method: "DELETE",
    path: "/connectors/:ConnectorArn",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DeleteConnectorRequest.mapFields(
        FxStruct_pick(["ConnectorArn"]),
      ),
    },
    input: Schemas_DeleteConnectorRequest,
    output: HttpApiSchema_Empty(202),
    errors: [
      pcaConnectorScepErrorAccessDeniedException,
      pcaConnectorScepErrorConflictException,
      pcaConnectorScepErrorInternalServerException,
      pcaConnectorScepErrorResourceNotFoundException,
      pcaConnectorScepErrorThrottlingException,
      pcaConnectorScepErrorValidationException,
    ],
  }) as const;

const getChallengeMetadataOperation = () =>
  ({
    name: "GetChallengeMetadata",
    method: "GET",
    path: "/challengeMetadata/:ChallengeArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetChallengeMetadataRequest.mapFields(
        FxStruct_pick(["ChallengeArn"]),
      ),
    },
    input: Schemas_GetChallengeMetadataRequest,
    output: Schemas_GetChallengeMetadataResponseContent,
    errors: [
      pcaConnectorScepErrorAccessDeniedException,
      pcaConnectorScepErrorInternalServerException,
      pcaConnectorScepErrorResourceNotFoundException,
      pcaConnectorScepErrorThrottlingException,
      pcaConnectorScepErrorValidationException,
    ],
  }) as const;

const getChallengePasswordOperation = () =>
  ({
    name: "GetChallengePassword",
    method: "GET",
    path: "/challengePasswords/:ChallengeArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetChallengePasswordRequest.mapFields(
        FxStruct_pick(["ChallengeArn"]),
      ),
    },
    input: Schemas_GetChallengePasswordRequest,
    output: Schemas_GetChallengePasswordResponseContent,
    errors: [
      pcaConnectorScepErrorAccessDeniedException,
      pcaConnectorScepErrorInternalServerException,
      pcaConnectorScepErrorResourceNotFoundException,
      pcaConnectorScepErrorThrottlingException,
      pcaConnectorScepErrorValidationException,
    ],
  }) as const;

const getConnectorOperation = () =>
  ({
    name: "GetConnector",
    method: "GET",
    path: "/connectors/:ConnectorArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetConnectorRequest.mapFields(
        FxStruct_pick(["ConnectorArn"]),
      ),
    },
    input: Schemas_GetConnectorRequest,
    output: Schemas_GetConnectorResponseContent,
    errors: [
      pcaConnectorScepErrorAccessDeniedException,
      pcaConnectorScepErrorInternalServerException,
      pcaConnectorScepErrorResourceNotFoundException,
      pcaConnectorScepErrorThrottlingException,
      pcaConnectorScepErrorValidationException,
    ],
  }) as const;

const listChallengeMetadataOperation = () =>
  ({
    name: "ListChallengeMetadata",
    method: "GET",
    path: "/challengeMetadata",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListChallengeMetadataRequest.mapFields(
        FxStruct_pick(["ConnectorArn", "NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListChallengeMetadataRequest,
    output: Schemas_ListChallengeMetadataResponseContent,
    errors: [
      pcaConnectorScepErrorAccessDeniedException,
      pcaConnectorScepErrorInternalServerException,
      pcaConnectorScepErrorResourceNotFoundException,
      pcaConnectorScepErrorThrottlingException,
      pcaConnectorScepErrorValidationException,
    ],
  }) as const;

const listConnectorsOperation = () =>
  ({
    name: "ListConnectors",
    method: "GET",
    path: "/connectors",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListConnectorsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListConnectorsRequest,
    output: Schemas_ListConnectorsResponseContent,
    errors: [
      pcaConnectorScepErrorAccessDeniedException,
      pcaConnectorScepErrorInternalServerException,
      pcaConnectorScepErrorThrottlingException,
      pcaConnectorScepErrorValidationException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/tags/:ResourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListTagsForResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponseContent,
    errors: [
      pcaConnectorScepErrorAccessDeniedException,
      pcaConnectorScepErrorInternalServerException,
      pcaConnectorScepErrorResourceNotFoundException,
      pcaConnectorScepErrorThrottlingException,
      pcaConnectorScepErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tags/:ResourceArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
      payload: Schemas_TagResourceRequest.mapFields(FxStruct_pick(["Tags"])),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      pcaConnectorScepErrorAccessDeniedException,
      pcaConnectorScepErrorInternalServerException,
      pcaConnectorScepErrorResourceNotFoundException,
      pcaConnectorScepErrorThrottlingException,
      pcaConnectorScepErrorValidationException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/tags/:ResourceArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
      query: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["TagKeys"]),
      ).pipe(
        FxSchema_encodeKeys({
          TagKeys: "tagKeys",
        }),
      ),
    },
    input: Schemas_UntagResourceRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      pcaConnectorScepErrorAccessDeniedException,
      pcaConnectorScepErrorInternalServerException,
      pcaConnectorScepErrorResourceNotFoundException,
      pcaConnectorScepErrorThrottlingException,
      pcaConnectorScepErrorValidationException,
    ],
  }) as const;

/** For general-purpose connectors. Creates a challenge password for the specified connector. The SCEP protocol uses a challenge password to authenticate a request before issuing a certificate from a certificate authority (CA). Your SCEP clients include the challenge password as part of their certificate request to Connector for SCEP. To retrieve the connector Amazon Resource Names (ARNs) for the connectors in your account, call ListConnectors. */
export const makeCreateChallenge = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pcaConnectorScepService)(createChallengeOperation()),
  );

/** Creates a SCEP connector. A SCEP connector links Amazon Web Services Private Certificate Authority to your SCEP-compatible devices and mobile device management (MDM) systems. Before you create a connector, you must complete a set of prerequisites, including creation of a private certificate authority (CA) to use with this connector. For more information, see Connector for SCEP prerequisites. */
export const makeCreateConnector = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pcaConnectorScepService)(createConnectorOperation()),
  );

/** Deletes the specified Challenge. Success means AWS accepted the request. */
export const makeDeleteChallenge = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pcaConnectorScepService)(deleteChallengeOperation()),
  );

/** Deletes the specified Connector. This operation also deletes any challenges associated with the connector. Success means AWS accepted the request. */
export const makeDeleteConnector = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pcaConnectorScepService)(deleteConnectorOperation()),
  );

/** Retrieves the metadata for the specified Challenge. */
export const makeGetChallengeMetadata = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pcaConnectorScepService)(getChallengeMetadataOperation()),
  );

/** Retrieves the challenge password for the specified Challenge. */
export const makeGetChallengePassword = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pcaConnectorScepService)(getChallengePasswordOperation()),
  );

/** Retrieves details about the specified Connector. Calling this action returns important details about the connector, such as the public SCEP URL where your clients can request certificates. */
export const makeGetConnector = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pcaConnectorScepService)(getConnectorOperation()),
  );

/** Retrieves the challenge metadata for the specified ARN. This call returns one page. Use listChallengeMetadataPages to read subsequent pages. */
export const makeListChallengeMetadata = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pcaConnectorScepService)(
      listChallengeMetadataOperation(),
    ),
  );

/** Lists the connectors belonging to your Amazon Web Services account. This call returns one page. Use listConnectorsPages to read subsequent pages. */
export const makeListConnectors = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pcaConnectorScepService)(listConnectorsOperation()),
  );

/** Retrieves the tags associated with the specified resource. Tags are key-value pairs that you can use to categorize and manage your resources, for purposes like billing. For example, you might set the tag key to "customer" and the value to the customer name or ID. You can specify one or more tags to add to each Amazon Web Services resource, up to 50 tags for a resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pcaConnectorScepService)(listTagsForResourceOperation()),
  );

/** Adds one or more tags to your resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pcaConnectorScepService)(tagResourceOperation()),
  );

/** Removes one or more tags from your resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pcaConnectorScepService)(untagResourceOperation()),
  );

/** The makePcaConnectorScepClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makePcaConnectorScepClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(pcaConnectorScepService);
    const bindOperationPages = aws.bindOperationPages(pcaConnectorScepService);
    const listChallengeMetadataOperationDefinition =
      listChallengeMetadataOperation();
    const listConnectorsOperationDefinition = listConnectorsOperation();
    return {
      /** For general-purpose connectors. Creates a challenge password for the specified connector. The SCEP protocol uses a challenge password to authenticate a request before issuing a certificate from a certificate authority (CA). Your SCEP clients include the challenge password as part of their certificate request to Connector for SCEP. To retrieve the connector Amazon Resource Names (ARNs) for the connectors in your account, call ListConnectors. */
      createChallenge: bindOperation(createChallengeOperation()),
      /** Creates a SCEP connector. A SCEP connector links Amazon Web Services Private Certificate Authority to your SCEP-compatible devices and mobile device management (MDM) systems. Before you create a connector, you must complete a set of prerequisites, including creation of a private certificate authority (CA) to use with this connector. For more information, see Connector for SCEP prerequisites. */
      createConnector: bindOperation(createConnectorOperation()),
      /** Deletes the specified Challenge. Success means AWS accepted the request. */
      deleteChallenge: bindOperation(deleteChallengeOperation()),
      /** Deletes the specified Connector. This operation also deletes any challenges associated with the connector. Success means AWS accepted the request. */
      deleteConnector: bindOperation(deleteConnectorOperation()),
      /** Retrieves the metadata for the specified Challenge. */
      getChallengeMetadata: bindOperation(getChallengeMetadataOperation()),
      /** Retrieves the challenge password for the specified Challenge. */
      getChallengePassword: bindOperation(getChallengePasswordOperation()),
      /** Retrieves details about the specified Connector. Calling this action returns important details about the connector, such as the public SCEP URL where your clients can request certificates. */
      getConnector: bindOperation(getConnectorOperation()),
      /** Retrieves the challenge metadata for the specified ARN. This call returns one page. Use listChallengeMetadataPages to read subsequent pages. */
      listChallengeMetadata: bindOperation(
        listChallengeMetadataOperationDefinition,
      ),
      /** Lists the connectors belonging to your Amazon Web Services account. This call returns one page. Use listConnectorsPages to read subsequent pages. */
      listConnectors: bindOperation(listConnectorsOperationDefinition),
      /** Retrieves the tags associated with the specified resource. Tags are key-value pairs that you can use to categorize and manage your resources, for purposes like billing. For example, you might set the tag key to "customer" and the value to the customer name or ID. You can specify one or more tags to add to each Amazon Web Services resource, up to 50 tags for a resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Adds one or more tags to your resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes one or more tags from your resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listChallengeMetadataPages: bindOperationPages(
        listChallengeMetadataOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listConnectorsPages: bindOperationPages(
        listConnectorsOperationDefinition,
      ),
    };
  },
);
