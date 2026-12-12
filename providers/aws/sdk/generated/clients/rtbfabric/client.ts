import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { Empty as HttpApiSchema_Empty } from "effect/http-api/HttpApiSchema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AcceptLinkRequest as Schemas_AcceptLinkRequest,
  AcceptLinkResponseContent as Schemas_AcceptLinkResponseContent,
  AccessDeniedException as Schemas_AccessDeniedException,
  AssociateCertificateRequest as Schemas_AssociateCertificateRequest,
  AssociateCertificateResponseContent as Schemas_AssociateCertificateResponseContent,
  ConflictException as Schemas_ConflictException,
  CreateInboundExternalLinkRequest as Schemas_CreateInboundExternalLinkRequest,
  CreateInboundExternalLinkResponseContent as Schemas_CreateInboundExternalLinkResponseContent,
  CreateLinkRequest as Schemas_CreateLinkRequest,
  CreateLinkResponseContent as Schemas_CreateLinkResponseContent,
  CreateLinkRoutingRuleRequest as Schemas_CreateLinkRoutingRuleRequest,
  CreateLinkRoutingRuleResponseContent as Schemas_CreateLinkRoutingRuleResponseContent,
  CreateOutboundExternalLinkRequest as Schemas_CreateOutboundExternalLinkRequest,
  CreateOutboundExternalLinkResponseContent as Schemas_CreateOutboundExternalLinkResponseContent,
  CreateRequesterGatewayRequest as Schemas_CreateRequesterGatewayRequest,
  CreateRequesterGatewayResponseContent as Schemas_CreateRequesterGatewayResponseContent,
  CreateResponderGatewayRequest as Schemas_CreateResponderGatewayRequest,
  CreateResponderGatewayResponseContent as Schemas_CreateResponderGatewayResponseContent,
  DeleteInboundExternalLinkRequest as Schemas_DeleteInboundExternalLinkRequest,
  DeleteInboundExternalLinkResponseContent as Schemas_DeleteInboundExternalLinkResponseContent,
  DeleteLinkRequest as Schemas_DeleteLinkRequest,
  DeleteLinkResponseContent as Schemas_DeleteLinkResponseContent,
  DeleteLinkRoutingRuleRequest as Schemas_DeleteLinkRoutingRuleRequest,
  DeleteLinkRoutingRuleResponseContent as Schemas_DeleteLinkRoutingRuleResponseContent,
  DeleteOutboundExternalLinkRequest as Schemas_DeleteOutboundExternalLinkRequest,
  DeleteOutboundExternalLinkResponseContent as Schemas_DeleteOutboundExternalLinkResponseContent,
  DeleteRequesterGatewayRequest as Schemas_DeleteRequesterGatewayRequest,
  DeleteRequesterGatewayResponseContent as Schemas_DeleteRequesterGatewayResponseContent,
  DeleteResponderGatewayRequest as Schemas_DeleteResponderGatewayRequest,
  DeleteResponderGatewayResponseContent as Schemas_DeleteResponderGatewayResponseContent,
  DisassociateCertificateRequest as Schemas_DisassociateCertificateRequest,
  DisassociateCertificateResponseContent as Schemas_DisassociateCertificateResponseContent,
  GetCertificateAssociationRequest as Schemas_GetCertificateAssociationRequest,
  GetCertificateAssociationResponseContent as Schemas_GetCertificateAssociationResponseContent,
  GetInboundExternalLinkRequest as Schemas_GetInboundExternalLinkRequest,
  GetInboundExternalLinkResponseContent as Schemas_GetInboundExternalLinkResponseContent,
  GetLinkRequest as Schemas_GetLinkRequest,
  GetLinkResponseContent as Schemas_GetLinkResponseContent,
  GetLinkRoutingRuleRequest as Schemas_GetLinkRoutingRuleRequest,
  GetLinkRoutingRuleResponseContent as Schemas_GetLinkRoutingRuleResponseContent,
  GetOutboundExternalLinkRequest as Schemas_GetOutboundExternalLinkRequest,
  GetOutboundExternalLinkResponseContent as Schemas_GetOutboundExternalLinkResponseContent,
  GetRequesterGatewayRequest as Schemas_GetRequesterGatewayRequest,
  GetRequesterGatewayResponseContent as Schemas_GetRequesterGatewayResponseContent,
  GetResponderGatewayRequest as Schemas_GetResponderGatewayRequest,
  GetResponderGatewayResponseContent as Schemas_GetResponderGatewayResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListCertificateAssociationsRequest as Schemas_ListCertificateAssociationsRequest,
  ListCertificateAssociationsResponseContent as Schemas_ListCertificateAssociationsResponseContent,
  ListLinkRoutingRulesRequest as Schemas_ListLinkRoutingRulesRequest,
  ListLinkRoutingRulesResponseContent as Schemas_ListLinkRoutingRulesResponseContent,
  ListLinksRequest as Schemas_ListLinksRequest,
  ListLinksResponseContent as Schemas_ListLinksResponseContent,
  ListRequesterGatewaysRequest as Schemas_ListRequesterGatewaysRequest,
  ListRequesterGatewaysResponseContent as Schemas_ListRequesterGatewaysResponseContent,
  ListResponderGatewaysRequest as Schemas_ListResponderGatewaysRequest,
  ListResponderGatewaysResponseContent as Schemas_ListResponderGatewaysResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  RejectLinkRequest as Schemas_RejectLinkRequest,
  RejectLinkResponseContent as Schemas_RejectLinkResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateLinkModuleFlowRequest as Schemas_UpdateLinkModuleFlowRequest,
  UpdateLinkModuleFlowResponseContent as Schemas_UpdateLinkModuleFlowResponseContent,
  UpdateLinkRequest as Schemas_UpdateLinkRequest,
  UpdateLinkResponseContent as Schemas_UpdateLinkResponseContent,
  UpdateLinkRoutingRuleRequest as Schemas_UpdateLinkRoutingRuleRequest,
  UpdateLinkRoutingRuleResponseContent as Schemas_UpdateLinkRoutingRuleResponseContent,
  UpdateRequesterGatewayRequest as Schemas_UpdateRequesterGatewayRequest,
  UpdateRequesterGatewayResponseContent as Schemas_UpdateRequesterGatewayResponseContent,
  UpdateResponderGatewayRequest as Schemas_UpdateResponderGatewayRequest,
  UpdateResponderGatewayResponseContent as Schemas_UpdateResponderGatewayResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const rtbFabricService: AwsServiceDefinition = {
  service: "com.amazonaws.rtbfabric#RTBFabric",
  version: "2023-05-15",
  protocol: "restJson1",
  signingName: "rtbfabric",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://rtbfabric.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://rtbfabric.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://rtbfabric.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://rtbfabric.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://rtbfabric.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://rtbfabric.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://rtbfabric-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://rtbfabric-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://rtbfabric-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://rtbfabric-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://rtbfabric-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://rtbfabric-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://rtbfabric.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://rtbfabric.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://rtbfabric.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://rtbfabric.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://rtbfabric.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://rtbfabric.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://rtbfabric-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://rtbfabric-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://rtbfabric-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://rtbfabric-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://rtbfabric-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://rtbfabric-fips.{region}.api.amazonwebservices.eu",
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

const rtbFabricErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const rtbFabricErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const rtbFabricErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: Schemas_InternalServerException,
};

const rtbFabricErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const rtbFabricErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {},
  schema: Schemas_ThrottlingException,
};

const rtbFabricErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const rtbFabricErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const acceptLinkOperation = () =>
  ({
    name: "AcceptLink",
    method: "POST",
    path: "/gateway/:gatewayId/link/:linkId/accept",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_AcceptLinkRequest.mapFields(
        FxStruct_pick(["linkId", "gatewayId"]),
      ),
      payload: Schemas_AcceptLinkRequest.mapFields(
        FxStruct_pick(["attributes", "logSettings", "timeoutInMillis"]),
      ),
    },
    input: Schemas_AcceptLinkRequest,
    output: Schemas_AcceptLinkResponseContent,
    errors: [
      rtbFabricErrorAccessDeniedException,
      rtbFabricErrorConflictException,
      rtbFabricErrorInternalServerException,
      rtbFabricErrorResourceNotFoundException,
      rtbFabricErrorThrottlingException,
      rtbFabricErrorValidationException,
    ],
  }) as const;

const associateCertificateOperation = () =>
  ({
    name: "AssociateCertificate",
    method: "POST",
    path: "/responder-gateway/:gatewayId/certificate",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_AssociateCertificateRequest.mapFields(
        FxStruct_pick(["gatewayId"]),
      ),
      payload: Schemas_AssociateCertificateRequest.mapFields(
        FxStruct_pick(["clientToken", "acmCertificateArn"]),
      ),
    },
    input: Schemas_AssociateCertificateRequest,
    output: Schemas_AssociateCertificateResponseContent,
    errors: [
      rtbFabricErrorAccessDeniedException,
      rtbFabricErrorConflictException,
      rtbFabricErrorInternalServerException,
      rtbFabricErrorResourceNotFoundException,
      rtbFabricErrorServiceQuotaExceededException,
      rtbFabricErrorThrottlingException,
      rtbFabricErrorValidationException,
    ],
  }) as const;

const createInboundExternalLinkOperation = () =>
  ({
    name: "CreateInboundExternalLink",
    method: "POST",
    path: "/responder-gateway/:gatewayId/inbound-external-link",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateInboundExternalLinkRequest.mapFields(
        FxStruct_pick(["gatewayId"]),
      ),
      payload: Schemas_CreateInboundExternalLinkRequest.mapFields(
        FxStruct_pick(["clientToken", "attributes", "logSettings", "tags"]),
      ),
    },
    input: Schemas_CreateInboundExternalLinkRequest,
    output: Schemas_CreateInboundExternalLinkResponseContent,
    errors: [
      rtbFabricErrorAccessDeniedException,
      rtbFabricErrorConflictException,
      rtbFabricErrorInternalServerException,
      rtbFabricErrorResourceNotFoundException,
      rtbFabricErrorServiceQuotaExceededException,
      rtbFabricErrorThrottlingException,
      rtbFabricErrorValidationException,
    ],
  }) as const;

const createLinkOperation = () =>
  ({
    name: "CreateLink",
    method: "POST",
    path: "/gateway/:gatewayId/create-link",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateLinkRequest.mapFields(FxStruct_pick(["gatewayId"])),
      payload: Schemas_CreateLinkRequest.mapFields(
        FxStruct_pick([
          "peerGatewayId",
          "attributes",
          "httpResponderAllowed",
          "logSettings",
          "tags",
          "timeoutInMillis",
        ]),
      ),
    },
    input: Schemas_CreateLinkRequest,
    output: Schemas_CreateLinkResponseContent,
    errors: [
      rtbFabricErrorAccessDeniedException,
      rtbFabricErrorConflictException,
      rtbFabricErrorInternalServerException,
      rtbFabricErrorResourceNotFoundException,
      rtbFabricErrorServiceQuotaExceededException,
      rtbFabricErrorThrottlingException,
      rtbFabricErrorValidationException,
    ],
  }) as const;

const createLinkRoutingRuleOperation = () =>
  ({
    name: "CreateLinkRoutingRule",
    method: "POST",
    path: "/responder-gateway/:gatewayId/link/:linkId/routing-rule",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateLinkRoutingRuleRequest.mapFields(
        FxStruct_pick(["linkId", "gatewayId"]),
      ),
      payload: Schemas_CreateLinkRoutingRuleRequest.mapFields(
        FxStruct_pick(["clientToken", "priority", "conditions", "tags"]),
      ),
    },
    input: Schemas_CreateLinkRoutingRuleRequest,
    output: Schemas_CreateLinkRoutingRuleResponseContent,
    errors: [
      rtbFabricErrorAccessDeniedException,
      rtbFabricErrorConflictException,
      rtbFabricErrorInternalServerException,
      rtbFabricErrorResourceNotFoundException,
      rtbFabricErrorServiceQuotaExceededException,
      rtbFabricErrorThrottlingException,
      rtbFabricErrorValidationException,
    ],
  }) as const;

const createOutboundExternalLinkOperation = () =>
  ({
    name: "CreateOutboundExternalLink",
    method: "POST",
    path: "/requester-gateway/:gatewayId/outbound-external-link",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateOutboundExternalLinkRequest.mapFields(
        FxStruct_pick(["gatewayId"]),
      ),
      payload: Schemas_CreateOutboundExternalLinkRequest.mapFields(
        FxStruct_pick([
          "publicEndpoint",
          "clientToken",
          "attributes",
          "logSettings",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateOutboundExternalLinkRequest,
    output: Schemas_CreateOutboundExternalLinkResponseContent,
    errors: [
      rtbFabricErrorAccessDeniedException,
      rtbFabricErrorConflictException,
      rtbFabricErrorInternalServerException,
      rtbFabricErrorResourceNotFoundException,
      rtbFabricErrorServiceQuotaExceededException,
      rtbFabricErrorThrottlingException,
      rtbFabricErrorValidationException,
    ],
  }) as const;

const createRequesterGatewayOperation = () =>
  ({
    name: "CreateRequesterGateway",
    method: "POST",
    path: "/requester-gateway",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateRequesterGatewayRequest.mapFields(
        FxStruct_pick([
          "securityGroupIds",
          "clientToken",
          "vpcId",
          "description",
          "subnetIds",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateRequesterGatewayRequest,
    output: Schemas_CreateRequesterGatewayResponseContent,
    errors: [
      rtbFabricErrorAccessDeniedException,
      rtbFabricErrorInternalServerException,
      rtbFabricErrorResourceNotFoundException,
      rtbFabricErrorServiceQuotaExceededException,
      rtbFabricErrorThrottlingException,
      rtbFabricErrorValidationException,
    ],
  }) as const;

const createResponderGatewayOperation = () =>
  ({
    name: "CreateResponderGateway",
    method: "POST",
    path: "/responder-gateway",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateResponderGatewayRequest.mapFields(
        FxStruct_pick([
          "clientToken",
          "listenerConfig",
          "description",
          "clientRoutingPolicy",
          "managedEndpointConfiguration",
          "trustStoreConfiguration",
          "tags",
          "protocol",
          "gatewayType",
          "port",
          "securityGroupIds",
          "vpcId",
          "domainName",
          "subnetIds",
        ]),
      ),
    },
    input: Schemas_CreateResponderGatewayRequest,
    output: Schemas_CreateResponderGatewayResponseContent,
    errors: [
      rtbFabricErrorAccessDeniedException,
      rtbFabricErrorInternalServerException,
      rtbFabricErrorResourceNotFoundException,
      rtbFabricErrorServiceQuotaExceededException,
      rtbFabricErrorThrottlingException,
      rtbFabricErrorValidationException,
    ],
  }) as const;

const deleteInboundExternalLinkOperation = () =>
  ({
    name: "DeleteInboundExternalLink",
    method: "DELETE",
    path: "/responder-gateway/:gatewayId/inbound-external-link/:linkId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteInboundExternalLinkRequest.mapFields(
        FxStruct_pick(["linkId", "gatewayId"]),
      ),
    },
    input: Schemas_DeleteInboundExternalLinkRequest,
    output: Schemas_DeleteInboundExternalLinkResponseContent,
    errors: [
      rtbFabricErrorAccessDeniedException,
      rtbFabricErrorConflictException,
      rtbFabricErrorInternalServerException,
      rtbFabricErrorResourceNotFoundException,
      rtbFabricErrorThrottlingException,
      rtbFabricErrorValidationException,
    ],
  }) as const;

const deleteLinkOperation = () =>
  ({
    name: "DeleteLink",
    method: "DELETE",
    path: "/gateway/:gatewayId/link/:linkId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteLinkRequest.mapFields(
        FxStruct_pick(["linkId", "gatewayId"]),
      ),
    },
    input: Schemas_DeleteLinkRequest,
    output: Schemas_DeleteLinkResponseContent,
    errors: [
      rtbFabricErrorAccessDeniedException,
      rtbFabricErrorConflictException,
      rtbFabricErrorInternalServerException,
      rtbFabricErrorResourceNotFoundException,
      rtbFabricErrorThrottlingException,
      rtbFabricErrorValidationException,
    ],
  }) as const;

const deleteLinkRoutingRuleOperation = () =>
  ({
    name: "DeleteLinkRoutingRule",
    method: "DELETE",
    path: "/responder-gateway/:gatewayId/link/:linkId/routing-rule/:ruleId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteLinkRoutingRuleRequest.mapFields(
        FxStruct_pick(["linkId", "ruleId", "gatewayId"]),
      ),
    },
    input: Schemas_DeleteLinkRoutingRuleRequest,
    output: Schemas_DeleteLinkRoutingRuleResponseContent,
    errors: [
      rtbFabricErrorAccessDeniedException,
      rtbFabricErrorConflictException,
      rtbFabricErrorInternalServerException,
      rtbFabricErrorResourceNotFoundException,
      rtbFabricErrorThrottlingException,
      rtbFabricErrorValidationException,
    ],
  }) as const;

const deleteOutboundExternalLinkOperation = () =>
  ({
    name: "DeleteOutboundExternalLink",
    method: "DELETE",
    path: "/requester-gateway/:gatewayId/outbound-external-link/:linkId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteOutboundExternalLinkRequest.mapFields(
        FxStruct_pick(["linkId", "gatewayId"]),
      ),
    },
    input: Schemas_DeleteOutboundExternalLinkRequest,
    output: Schemas_DeleteOutboundExternalLinkResponseContent,
    errors: [
      rtbFabricErrorAccessDeniedException,
      rtbFabricErrorConflictException,
      rtbFabricErrorInternalServerException,
      rtbFabricErrorResourceNotFoundException,
      rtbFabricErrorThrottlingException,
      rtbFabricErrorValidationException,
    ],
  }) as const;

const deleteRequesterGatewayOperation = () =>
  ({
    name: "DeleteRequesterGateway",
    method: "DELETE",
    path: "/requester-gateway/:gatewayId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteRequesterGatewayRequest.mapFields(
        FxStruct_pick(["gatewayId"]),
      ),
    },
    input: Schemas_DeleteRequesterGatewayRequest,
    output: Schemas_DeleteRequesterGatewayResponseContent,
    errors: [
      rtbFabricErrorAccessDeniedException,
      rtbFabricErrorConflictException,
      rtbFabricErrorInternalServerException,
      rtbFabricErrorResourceNotFoundException,
      rtbFabricErrorThrottlingException,
      rtbFabricErrorValidationException,
    ],
  }) as const;

const deleteResponderGatewayOperation = () =>
  ({
    name: "DeleteResponderGateway",
    method: "DELETE",
    path: "/responder-gateway/:gatewayId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteResponderGatewayRequest.mapFields(
        FxStruct_pick(["gatewayId"]),
      ),
    },
    input: Schemas_DeleteResponderGatewayRequest,
    output: Schemas_DeleteResponderGatewayResponseContent,
    errors: [
      rtbFabricErrorAccessDeniedException,
      rtbFabricErrorConflictException,
      rtbFabricErrorInternalServerException,
      rtbFabricErrorResourceNotFoundException,
      rtbFabricErrorThrottlingException,
      rtbFabricErrorValidationException,
    ],
  }) as const;

const disassociateCertificateOperation = () =>
  ({
    name: "DisassociateCertificate",
    method: "DELETE",
    path: "/responder-gateway/:gatewayId/certificate",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DisassociateCertificateRequest.mapFields(
        FxStruct_pick(["gatewayId"]),
      ),
      query: Schemas_DisassociateCertificateRequest.mapFields(
        FxStruct_pick(["acmCertificateArn"]),
      ),
    },
    input: Schemas_DisassociateCertificateRequest,
    output: Schemas_DisassociateCertificateResponseContent,
    errors: [
      rtbFabricErrorAccessDeniedException,
      rtbFabricErrorConflictException,
      rtbFabricErrorInternalServerException,
      rtbFabricErrorResourceNotFoundException,
      rtbFabricErrorServiceQuotaExceededException,
      rtbFabricErrorThrottlingException,
      rtbFabricErrorValidationException,
    ],
  }) as const;

const getCertificateAssociationOperation = () =>
  ({
    name: "GetCertificateAssociation",
    method: "GET",
    path: "/responder-gateway/:gatewayId/certificate",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetCertificateAssociationRequest.mapFields(
        FxStruct_pick(["gatewayId"]),
      ),
      query: Schemas_GetCertificateAssociationRequest.mapFields(
        FxStruct_pick(["acmCertificateArn"]),
      ),
    },
    input: Schemas_GetCertificateAssociationRequest,
    output: Schemas_GetCertificateAssociationResponseContent,
    errors: [
      rtbFabricErrorAccessDeniedException,
      rtbFabricErrorInternalServerException,
      rtbFabricErrorResourceNotFoundException,
      rtbFabricErrorThrottlingException,
      rtbFabricErrorValidationException,
    ],
  }) as const;

const getInboundExternalLinkOperation = () =>
  ({
    name: "GetInboundExternalLink",
    method: "GET",
    path: "/responder-gateway/:gatewayId/inbound-external-link/:linkId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetInboundExternalLinkRequest.mapFields(
        FxStruct_pick(["linkId", "gatewayId"]),
      ),
    },
    input: Schemas_GetInboundExternalLinkRequest,
    output: Schemas_GetInboundExternalLinkResponseContent,
    errors: [
      rtbFabricErrorAccessDeniedException,
      rtbFabricErrorInternalServerException,
      rtbFabricErrorResourceNotFoundException,
      rtbFabricErrorThrottlingException,
      rtbFabricErrorValidationException,
    ],
  }) as const;

const getLinkOperation = () =>
  ({
    name: "GetLink",
    method: "GET",
    path: "/gateway/:gatewayId/link/:linkId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetLinkRequest.mapFields(
        FxStruct_pick(["linkId", "gatewayId"]),
      ),
    },
    input: Schemas_GetLinkRequest,
    output: Schemas_GetLinkResponseContent,
    errors: [
      rtbFabricErrorAccessDeniedException,
      rtbFabricErrorConflictException,
      rtbFabricErrorInternalServerException,
      rtbFabricErrorResourceNotFoundException,
      rtbFabricErrorThrottlingException,
      rtbFabricErrorValidationException,
    ],
  }) as const;

const getLinkRoutingRuleOperation = () =>
  ({
    name: "GetLinkRoutingRule",
    method: "GET",
    path: "/responder-gateway/:gatewayId/link/:linkId/routing-rule/:ruleId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetLinkRoutingRuleRequest.mapFields(
        FxStruct_pick(["linkId", "ruleId", "gatewayId"]),
      ),
    },
    input: Schemas_GetLinkRoutingRuleRequest,
    output: Schemas_GetLinkRoutingRuleResponseContent,
    errors: [
      rtbFabricErrorAccessDeniedException,
      rtbFabricErrorInternalServerException,
      rtbFabricErrorResourceNotFoundException,
      rtbFabricErrorThrottlingException,
      rtbFabricErrorValidationException,
    ],
  }) as const;

const getOutboundExternalLinkOperation = () =>
  ({
    name: "GetOutboundExternalLink",
    method: "GET",
    path: "/requester-gateway/:gatewayId/outbound-external-link/:linkId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetOutboundExternalLinkRequest.mapFields(
        FxStruct_pick(["linkId", "gatewayId"]),
      ),
    },
    input: Schemas_GetOutboundExternalLinkRequest,
    output: Schemas_GetOutboundExternalLinkResponseContent,
    errors: [
      rtbFabricErrorAccessDeniedException,
      rtbFabricErrorInternalServerException,
      rtbFabricErrorResourceNotFoundException,
      rtbFabricErrorThrottlingException,
      rtbFabricErrorValidationException,
    ],
  }) as const;

const getRequesterGatewayOperation = () =>
  ({
    name: "GetRequesterGateway",
    method: "GET",
    path: "/requester-gateway/:gatewayId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetRequesterGatewayRequest.mapFields(
        FxStruct_pick(["gatewayId"]),
      ),
    },
    input: Schemas_GetRequesterGatewayRequest,
    output: Schemas_GetRequesterGatewayResponseContent,
    errors: [
      rtbFabricErrorAccessDeniedException,
      rtbFabricErrorInternalServerException,
      rtbFabricErrorResourceNotFoundException,
      rtbFabricErrorThrottlingException,
      rtbFabricErrorValidationException,
    ],
  }) as const;

const getResponderGatewayOperation = () =>
  ({
    name: "GetResponderGateway",
    method: "GET",
    path: "/responder-gateway/:gatewayId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetResponderGatewayRequest.mapFields(
        FxStruct_pick(["gatewayId"]),
      ),
    },
    input: Schemas_GetResponderGatewayRequest,
    output: Schemas_GetResponderGatewayResponseContent,
    errors: [
      rtbFabricErrorAccessDeniedException,
      rtbFabricErrorInternalServerException,
      rtbFabricErrorResourceNotFoundException,
      rtbFabricErrorThrottlingException,
      rtbFabricErrorValidationException,
    ],
  }) as const;

const listCertificateAssociationsOperation = () =>
  ({
    name: "ListCertificateAssociations",
    method: "GET",
    path: "/responder-gateway/:gatewayId/certificates",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListCertificateAssociationsRequest.mapFields(
        FxStruct_pick(["gatewayId"]),
      ),
      query: Schemas_ListCertificateAssociationsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListCertificateAssociationsRequest,
    output: Schemas_ListCertificateAssociationsResponseContent,
    errors: [
      rtbFabricErrorAccessDeniedException,
      rtbFabricErrorInternalServerException,
      rtbFabricErrorResourceNotFoundException,
      rtbFabricErrorThrottlingException,
      rtbFabricErrorValidationException,
    ],
  }) as const;

const listLinkRoutingRulesOperation = () =>
  ({
    name: "ListLinkRoutingRules",
    method: "GET",
    path: "/responder-gateway/:gatewayId/link/:linkId/routing-rules",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListLinkRoutingRulesRequest.mapFields(
        FxStruct_pick(["linkId", "gatewayId"]),
      ),
      query: Schemas_ListLinkRoutingRulesRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListLinkRoutingRulesRequest,
    output: Schemas_ListLinkRoutingRulesResponseContent,
    errors: [
      rtbFabricErrorAccessDeniedException,
      rtbFabricErrorInternalServerException,
      rtbFabricErrorResourceNotFoundException,
      rtbFabricErrorThrottlingException,
      rtbFabricErrorValidationException,
    ],
  }) as const;

const listLinksOperation = () =>
  ({
    name: "ListLinks",
    method: "GET",
    path: "/gateway/:gatewayId/links/",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListLinksRequest.mapFields(FxStruct_pick(["gatewayId"])),
      query: Schemas_ListLinksRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListLinksRequest,
    output: Schemas_ListLinksResponseContent,
    errors: [
      rtbFabricErrorAccessDeniedException,
      rtbFabricErrorInternalServerException,
      rtbFabricErrorResourceNotFoundException,
      rtbFabricErrorThrottlingException,
      rtbFabricErrorValidationException,
    ],
  }) as const;

const listRequesterGatewaysOperation = () =>
  ({
    name: "ListRequesterGateways",
    method: "GET",
    path: "/requester-gateways",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListRequesterGatewaysRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListRequesterGatewaysRequest,
    output: Schemas_ListRequesterGatewaysResponseContent,
    errors: [
      rtbFabricErrorInternalServerException,
      rtbFabricErrorValidationException,
    ],
  }) as const;

const listResponderGatewaysOperation = () =>
  ({
    name: "ListResponderGateways",
    method: "GET",
    path: "/responder-gateways",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListResponderGatewaysRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListResponderGatewaysRequest,
    output: Schemas_ListResponderGatewaysResponseContent,
    errors: [
      rtbFabricErrorInternalServerException,
      rtbFabricErrorValidationException,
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
      rtbFabricErrorAccessDeniedException,
      rtbFabricErrorInternalServerException,
      rtbFabricErrorResourceNotFoundException,
      rtbFabricErrorThrottlingException,
      rtbFabricErrorValidationException,
    ],
  }) as const;

const rejectLinkOperation = () =>
  ({
    name: "RejectLink",
    method: "POST",
    path: "/gateway/:gatewayId/link/:linkId/reject",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_RejectLinkRequest.mapFields(
        FxStruct_pick(["linkId", "gatewayId"]),
      ),
    },
    input: Schemas_RejectLinkRequest,
    output: Schemas_RejectLinkResponseContent,
    errors: [
      rtbFabricErrorAccessDeniedException,
      rtbFabricErrorConflictException,
      rtbFabricErrorInternalServerException,
      rtbFabricErrorResourceNotFoundException,
      rtbFabricErrorThrottlingException,
      rtbFabricErrorValidationException,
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
      params: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      payload: Schemas_TagResourceRequest.mapFields(FxStruct_pick(["tags"])),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      rtbFabricErrorAccessDeniedException,
      rtbFabricErrorInternalServerException,
      rtbFabricErrorResourceNotFoundException,
      rtbFabricErrorThrottlingException,
      rtbFabricErrorValidationException,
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
      params: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      query: Schemas_UntagResourceRequest.mapFields(FxStruct_pick(["tagKeys"])),
    },
    input: Schemas_UntagResourceRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      rtbFabricErrorAccessDeniedException,
      rtbFabricErrorInternalServerException,
      rtbFabricErrorResourceNotFoundException,
      rtbFabricErrorThrottlingException,
      rtbFabricErrorValidationException,
    ],
  }) as const;

const updateLinkOperation = () =>
  ({
    name: "UpdateLink",
    method: "PATCH",
    path: "/gateway/:gatewayId/link/:linkId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateLinkRequest.mapFields(
        FxStruct_pick(["linkId", "gatewayId"]),
      ),
      payload: Schemas_UpdateLinkRequest.mapFields(
        FxStruct_pick(["logSettings", "timeoutInMillis"]),
      ),
    },
    input: Schemas_UpdateLinkRequest,
    output: Schemas_UpdateLinkResponseContent,
    errors: [
      rtbFabricErrorAccessDeniedException,
      rtbFabricErrorConflictException,
      rtbFabricErrorInternalServerException,
      rtbFabricErrorResourceNotFoundException,
      rtbFabricErrorThrottlingException,
      rtbFabricErrorValidationException,
    ],
  }) as const;

const updateLinkModuleFlowOperation = () =>
  ({
    name: "UpdateLinkModuleFlow",
    method: "POST",
    path: "/gateway/:gatewayId/link/:linkId/module-flow",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateLinkModuleFlowRequest.mapFields(
        FxStruct_pick(["linkId", "gatewayId"]),
      ),
      payload: Schemas_UpdateLinkModuleFlowRequest.mapFields(
        FxStruct_pick(["clientToken", "modules"]),
      ),
    },
    input: Schemas_UpdateLinkModuleFlowRequest,
    output: Schemas_UpdateLinkModuleFlowResponseContent,
    errors: [
      rtbFabricErrorAccessDeniedException,
      rtbFabricErrorConflictException,
      rtbFabricErrorInternalServerException,
      rtbFabricErrorResourceNotFoundException,
      rtbFabricErrorServiceQuotaExceededException,
      rtbFabricErrorThrottlingException,
      rtbFabricErrorValidationException,
    ],
  }) as const;

const updateLinkRoutingRuleOperation = () =>
  ({
    name: "UpdateLinkRoutingRule",
    method: "PUT",
    path: "/responder-gateway/:gatewayId/link/:linkId/routing-rule/:ruleId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateLinkRoutingRuleRequest.mapFields(
        FxStruct_pick(["linkId", "ruleId", "gatewayId"]),
      ),
      payload: Schemas_UpdateLinkRoutingRuleRequest.mapFields(
        FxStruct_pick(["priority", "conditions"]),
      ),
    },
    input: Schemas_UpdateLinkRoutingRuleRequest,
    output: Schemas_UpdateLinkRoutingRuleResponseContent,
    errors: [
      rtbFabricErrorAccessDeniedException,
      rtbFabricErrorConflictException,
      rtbFabricErrorInternalServerException,
      rtbFabricErrorResourceNotFoundException,
      rtbFabricErrorThrottlingException,
      rtbFabricErrorValidationException,
    ],
  }) as const;

const updateRequesterGatewayOperation = () =>
  ({
    name: "UpdateRequesterGateway",
    method: "POST",
    path: "/requester-gateway/:gatewayId/update",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateRequesterGatewayRequest.mapFields(
        FxStruct_pick(["gatewayId"]),
      ),
      payload: Schemas_UpdateRequesterGatewayRequest.mapFields(
        FxStruct_pick(["clientToken", "description"]),
      ),
    },
    input: Schemas_UpdateRequesterGatewayRequest,
    output: Schemas_UpdateRequesterGatewayResponseContent,
    errors: [
      rtbFabricErrorAccessDeniedException,
      rtbFabricErrorConflictException,
      rtbFabricErrorInternalServerException,
      rtbFabricErrorResourceNotFoundException,
      rtbFabricErrorThrottlingException,
      rtbFabricErrorValidationException,
    ],
  }) as const;

const updateResponderGatewayOperation = () =>
  ({
    name: "UpdateResponderGateway",
    method: "POST",
    path: "/responder-gateway/:gatewayId/update",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateResponderGatewayRequest.mapFields(
        FxStruct_pick(["gatewayId"]),
      ),
      payload: Schemas_UpdateResponderGatewayRequest.mapFields(
        FxStruct_pick([
          "protocol",
          "port",
          "clientToken",
          "domainName",
          "listenerConfig",
          "description",
          "clientRoutingPolicy",
          "managedEndpointConfiguration",
          "trustStoreConfiguration",
        ]),
      ),
    },
    input: Schemas_UpdateResponderGatewayRequest,
    output: Schemas_UpdateResponderGatewayResponseContent,
    errors: [
      rtbFabricErrorAccessDeniedException,
      rtbFabricErrorConflictException,
      rtbFabricErrorInternalServerException,
      rtbFabricErrorResourceNotFoundException,
      rtbFabricErrorThrottlingException,
      rtbFabricErrorValidationException,
    ],
  }) as const;

/** Accepts a link request between gateways. */
export const makeAcceptLink = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rtbFabricService)(acceptLinkOperation()),
  );

/** Associates an ACM certificate with a responder gateway. */
export const makeAssociateCertificate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rtbFabricService)(associateCertificateOperation()),
  );

/** Creates an inbound external link. */
export const makeCreateInboundExternalLink = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rtbFabricService)(createInboundExternalLinkOperation()),
  );

/** Creates a new link between gateways. */
export const makeCreateLink = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rtbFabricService)(createLinkOperation()),
  );

/** Creates a routing rule for a link. */
export const makeCreateLinkRoutingRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rtbFabricService)(createLinkRoutingRuleOperation()),
  );

/** Creates an outbound external link. */
export const makeCreateOutboundExternalLink = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rtbFabricService)(createOutboundExternalLinkOperation()),
  );

/** Creates a requester gateway. */
export const makeCreateRequesterGateway = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rtbFabricService)(createRequesterGatewayOperation()),
  );

/** Creates a responder gateway. */
export const makeCreateResponderGateway = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rtbFabricService)(createResponderGatewayOperation()),
  );

/** Deletes an inbound external link. */
export const makeDeleteInboundExternalLink = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rtbFabricService)(deleteInboundExternalLinkOperation()),
  );

/** Deletes a link between gateways. */
export const makeDeleteLink = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rtbFabricService)(deleteLinkOperation()),
  );

/** Deletes a routing rule from a link. */
export const makeDeleteLinkRoutingRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rtbFabricService)(deleteLinkRoutingRuleOperation()),
  );

/** Deletes an outbound external link. */
export const makeDeleteOutboundExternalLink = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rtbFabricService)(deleteOutboundExternalLinkOperation()),
  );

/** Deletes a requester gateway. */
export const makeDeleteRequesterGateway = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rtbFabricService)(deleteRequesterGatewayOperation()),
  );

/** Deletes a responder gateway. */
export const makeDeleteResponderGateway = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rtbFabricService)(deleteResponderGatewayOperation()),
  );

/** Removes a certificate association from a responder gateway. */
export const makeDisassociateCertificate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rtbFabricService)(disassociateCertificateOperation()),
  );

/** Retrieves the details of a certificate association with a responder gateway. */
export const makeGetCertificateAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rtbFabricService)(getCertificateAssociationOperation()),
  );

/** Retrieves information about an inbound external link. */
export const makeGetInboundExternalLink = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rtbFabricService)(getInboundExternalLinkOperation()),
  );

/** Retrieves information about a link between gateways. */
export const makeGetLink = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rtbFabricService)(getLinkOperation()),
  );

/** Retrieves the details of a routing rule for a link. */
export const makeGetLinkRoutingRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rtbFabricService)(getLinkRoutingRuleOperation()),
  );

/** Retrieves information about an outbound external link. */
export const makeGetOutboundExternalLink = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rtbFabricService)(getOutboundExternalLinkOperation()),
  );

/** Retrieves information about a requester gateway. */
export const makeGetRequesterGateway = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rtbFabricService)(getRequesterGatewayOperation()),
  );

/** Retrieves information about a responder gateway. */
export const makeGetResponderGateway = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rtbFabricService)(getResponderGatewayOperation()),
  );

/** Lists the certificate associations for a responder gateway. This call returns one page. Use listCertificateAssociationsPages to read subsequent pages. */
export const makeListCertificateAssociations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rtbFabricService)(listCertificateAssociationsOperation()),
  );

/** Lists the routing rules for a link. This call returns one page. Use listLinkRoutingRulesPages to read subsequent pages. */
export const makeListLinkRoutingRules = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rtbFabricService)(listLinkRoutingRulesOperation()),
  );

/** Lists links associated with gateways. This call returns one page. Use listLinksPages to read subsequent pages. */
export const makeListLinks = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rtbFabricService)(listLinksOperation()),
  );

/** Lists requester gateways. This call returns one page. Use listRequesterGatewaysPages to read subsequent pages. */
export const makeListRequesterGateways = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rtbFabricService)(listRequesterGatewaysOperation()),
  );

/** Lists reponder gateways. This call returns one page. Use listResponderGatewaysPages to read subsequent pages. */
export const makeListResponderGateways = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rtbFabricService)(listResponderGatewaysOperation()),
  );

/** Lists tags for a resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rtbFabricService)(listTagsForResourceOperation()),
  );

/** Rejects a link request between gateways. */
export const makeRejectLink = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rtbFabricService)(rejectLinkOperation()),
  );

/** Assigns one or more tags (key-value pairs) to the specified resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rtbFabricService)(tagResourceOperation()),
  );

/** Removes a tag or tags from a resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rtbFabricService)(untagResourceOperation()),
  );

/** Updates the configuration of a link between gateways. */
export const makeUpdateLink = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rtbFabricService)(updateLinkOperation()),
  );

/** Updates a link module flow. */
export const makeUpdateLinkModuleFlow = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rtbFabricService)(updateLinkModuleFlowOperation()),
  );

/** Updates a routing rule for a link. */
export const makeUpdateLinkRoutingRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rtbFabricService)(updateLinkRoutingRuleOperation()),
  );

/** Updates a requester gateway. */
export const makeUpdateRequesterGateway = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rtbFabricService)(updateRequesterGatewayOperation()),
  );

/** Updates the description, Auto Scaling group managed endpoint configuration, trust store configuration, and client routing policy of a responder gateway. This operation also updates the protocols list in the listener configuration. */
export const makeUpdateResponderGateway = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rtbFabricService)(updateResponderGatewayOperation()),
  );

/** The makeRTBFabricClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeRTBFabricClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(rtbFabricService);
    const bindOperationPages = aws.bindOperationPages(rtbFabricService);
    const listCertificateAssociationsOperationDefinition =
      listCertificateAssociationsOperation();
    const listLinkRoutingRulesOperationDefinition =
      listLinkRoutingRulesOperation();
    const listLinksOperationDefinition = listLinksOperation();
    const listRequesterGatewaysOperationDefinition =
      listRequesterGatewaysOperation();
    const listResponderGatewaysOperationDefinition =
      listResponderGatewaysOperation();
    return {
      /** Accepts a link request between gateways. */
      acceptLink: bindOperation(acceptLinkOperation()),
      /** Associates an ACM certificate with a responder gateway. */
      associateCertificate: bindOperation(associateCertificateOperation()),
      /** Creates an inbound external link. */
      createInboundExternalLink: bindOperation(
        createInboundExternalLinkOperation(),
      ),
      /** Creates a new link between gateways. */
      createLink: bindOperation(createLinkOperation()),
      /** Creates a routing rule for a link. */
      createLinkRoutingRule: bindOperation(createLinkRoutingRuleOperation()),
      /** Creates an outbound external link. */
      createOutboundExternalLink: bindOperation(
        createOutboundExternalLinkOperation(),
      ),
      /** Creates a requester gateway. */
      createRequesterGateway: bindOperation(createRequesterGatewayOperation()),
      /** Creates a responder gateway. */
      createResponderGateway: bindOperation(createResponderGatewayOperation()),
      /** Deletes an inbound external link. */
      deleteInboundExternalLink: bindOperation(
        deleteInboundExternalLinkOperation(),
      ),
      /** Deletes a link between gateways. */
      deleteLink: bindOperation(deleteLinkOperation()),
      /** Deletes a routing rule from a link. */
      deleteLinkRoutingRule: bindOperation(deleteLinkRoutingRuleOperation()),
      /** Deletes an outbound external link. */
      deleteOutboundExternalLink: bindOperation(
        deleteOutboundExternalLinkOperation(),
      ),
      /** Deletes a requester gateway. */
      deleteRequesterGateway: bindOperation(deleteRequesterGatewayOperation()),
      /** Deletes a responder gateway. */
      deleteResponderGateway: bindOperation(deleteResponderGatewayOperation()),
      /** Removes a certificate association from a responder gateway. */
      disassociateCertificate: bindOperation(
        disassociateCertificateOperation(),
      ),
      /** Retrieves the details of a certificate association with a responder gateway. */
      getCertificateAssociation: bindOperation(
        getCertificateAssociationOperation(),
      ),
      /** Retrieves information about an inbound external link. */
      getInboundExternalLink: bindOperation(getInboundExternalLinkOperation()),
      /** Retrieves information about a link between gateways. */
      getLink: bindOperation(getLinkOperation()),
      /** Retrieves the details of a routing rule for a link. */
      getLinkRoutingRule: bindOperation(getLinkRoutingRuleOperation()),
      /** Retrieves information about an outbound external link. */
      getOutboundExternalLink: bindOperation(
        getOutboundExternalLinkOperation(),
      ),
      /** Retrieves information about a requester gateway. */
      getRequesterGateway: bindOperation(getRequesterGatewayOperation()),
      /** Retrieves information about a responder gateway. */
      getResponderGateway: bindOperation(getResponderGatewayOperation()),
      /** Lists the certificate associations for a responder gateway. This call returns one page. Use listCertificateAssociationsPages to read subsequent pages. */
      listCertificateAssociations: bindOperation(
        listCertificateAssociationsOperationDefinition,
      ),
      /** Lists the routing rules for a link. This call returns one page. Use listLinkRoutingRulesPages to read subsequent pages. */
      listLinkRoutingRules: bindOperation(
        listLinkRoutingRulesOperationDefinition,
      ),
      /** Lists links associated with gateways. This call returns one page. Use listLinksPages to read subsequent pages. */
      listLinks: bindOperation(listLinksOperationDefinition),
      /** Lists requester gateways. This call returns one page. Use listRequesterGatewaysPages to read subsequent pages. */
      listRequesterGateways: bindOperation(
        listRequesterGatewaysOperationDefinition,
      ),
      /** Lists reponder gateways. This call returns one page. Use listResponderGatewaysPages to read subsequent pages. */
      listResponderGateways: bindOperation(
        listResponderGatewaysOperationDefinition,
      ),
      /** Lists tags for a resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Rejects a link request between gateways. */
      rejectLink: bindOperation(rejectLinkOperation()),
      /** Assigns one or more tags (key-value pairs) to the specified resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes a tag or tags from a resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates the configuration of a link between gateways. */
      updateLink: bindOperation(updateLinkOperation()),
      /** Updates a link module flow. */
      updateLinkModuleFlow: bindOperation(updateLinkModuleFlowOperation()),
      /** Updates a routing rule for a link. */
      updateLinkRoutingRule: bindOperation(updateLinkRoutingRuleOperation()),
      /** Updates a requester gateway. */
      updateRequesterGateway: bindOperation(updateRequesterGatewayOperation()),
      /** Updates the description, Auto Scaling group managed endpoint configuration, trust store configuration, and client routing policy of a responder gateway. This operation also updates the protocols list in the listener configuration. */
      updateResponderGateway: bindOperation(updateResponderGatewayOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCertificateAssociationsPages: bindOperationPages(
        listCertificateAssociationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listLinkRoutingRulesPages: bindOperationPages(
        listLinkRoutingRulesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listLinksPages: bindOperationPages(listLinksOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRequesterGatewaysPages: bindOperationPages(
        listRequesterGatewaysOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listResponderGatewaysPages: bindOperationPages(
        listResponderGatewaysOperationDefinition,
      ),
    };
  },
);
