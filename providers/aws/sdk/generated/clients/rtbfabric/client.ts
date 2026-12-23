import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { Empty } from "effect/http-api/HttpApiSchema";
import { pick } from "effect/Struct";
import {
  AcceptLinkRequest,
  AcceptLinkResponseContent,
  AccessDeniedException,
  AssociateCertificateRequest,
  AssociateCertificateResponseContent,
  ConflictException,
  CreateInboundExternalLinkRequest,
  CreateInboundExternalLinkResponseContent,
  CreateLinkRequest,
  CreateLinkResponseContent,
  CreateLinkRoutingRuleRequest,
  CreateLinkRoutingRuleResponseContent,
  CreateOutboundExternalLinkRequest,
  CreateOutboundExternalLinkResponseContent,
  CreateRequesterGatewayRequest,
  CreateRequesterGatewayResponseContent,
  CreateResponderGatewayRequest,
  CreateResponderGatewayResponseContent,
  DeleteInboundExternalLinkRequest,
  DeleteInboundExternalLinkResponseContent,
  DeleteLinkRequest,
  DeleteLinkResponseContent,
  DeleteLinkRoutingRuleRequest,
  DeleteLinkRoutingRuleResponseContent,
  DeleteOutboundExternalLinkRequest,
  DeleteOutboundExternalLinkResponseContent,
  DeleteRequesterGatewayRequest,
  DeleteRequesterGatewayResponseContent,
  DeleteResponderGatewayRequest,
  DeleteResponderGatewayResponseContent,
  DisassociateCertificateRequest,
  DisassociateCertificateResponseContent,
  GetAvailableModuleRequest,
  GetAvailableModuleResponseContent,
  GetAvailableModuleVersionRequest,
  GetAvailableModuleVersionResponseContent,
  GetCertificateAssociationRequest,
  GetCertificateAssociationResponseContent,
  GetInboundExternalLinkRequest,
  GetInboundExternalLinkResponseContent,
  GetLinkRequest,
  GetLinkResponseContent,
  GetLinkRoutingRuleRequest,
  GetLinkRoutingRuleResponseContent,
  GetOutboundExternalLinkRequest,
  GetOutboundExternalLinkResponseContent,
  GetRequesterGatewayRequest,
  GetRequesterGatewayResponseContent,
  GetResponderGatewayRequest,
  GetResponderGatewayResponseContent,
  GetUpdateRequest,
  GetUpdateResponseContent,
  InternalServerException,
  ListAvailableModulesRequest,
  ListAvailableModulesResponseContent,
  ListAvailableModuleVersionsRequest,
  ListAvailableModuleVersionsResponseContent,
  ListCertificateAssociationsRequest,
  ListCertificateAssociationsResponseContent,
  ListLinkRoutingRulesRequest,
  ListLinkRoutingRulesResponseContent,
  ListLinksRequest,
  ListLinksResponseContent,
  ListRequesterGatewaysRequest,
  ListRequesterGatewaysResponseContent,
  ListResponderGatewaysRequest,
  ListResponderGatewaysResponseContent,
  ListTagsForResourceRequest,
  ListTagsForResourceResponseContent,
  ListUpdatesRequest,
  ListUpdatesResponseContent,
  PutLinkFlowsRequest,
  PutLinkFlowsResponseContent,
  RejectLinkRequest,
  RejectLinkResponseContent,
  ResourceNotFoundException,
  ServiceQuotaExceededException,
  TagResourceRequest,
  ThrottlingException,
  UntagResourceRequest,
  UpdateLinkModuleFlowRequest,
  UpdateLinkModuleFlowResponseContent,
  UpdateLinkRequest,
  UpdateLinkResponseContent,
  UpdateLinkRoutingRuleRequest,
  UpdateLinkRoutingRuleResponseContent,
  UpdateRequesterGatewayRequest,
  UpdateRequesterGatewayResponseContent,
  UpdateResponderGatewayRequest,
  UpdateResponderGatewayResponseContent,
  ValidationException,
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
  schema: AccessDeniedException,
};

const rtbFabricErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const rtbFabricErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: InternalServerException,
};

const rtbFabricErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const rtbFabricErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {},
  schema: ThrottlingException,
};

const rtbFabricErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const rtbFabricErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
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
      params: AcceptLinkRequest.mapFields(pick(["linkId", "gatewayId"])),
      payload: AcceptLinkRequest.mapFields(
        pick(["attributes", "logSettings", "timeoutInMillis"]),
      ),
    },
    input: AcceptLinkRequest,
    output: AcceptLinkResponseContent,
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
      params: AssociateCertificateRequest.mapFields(pick(["gatewayId"])),
      payload: AssociateCertificateRequest.mapFields(
        pick(["clientToken", "acmCertificateArn"]),
      ),
    },
    input: AssociateCertificateRequest,
    output: AssociateCertificateResponseContent,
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
      params: CreateInboundExternalLinkRequest.mapFields(pick(["gatewayId"])),
      payload: CreateInboundExternalLinkRequest.mapFields(
        pick(["clientToken", "attributes", "logSettings", "tags"]),
      ),
    },
    input: CreateInboundExternalLinkRequest,
    output: CreateInboundExternalLinkResponseContent,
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
      params: CreateLinkRequest.mapFields(pick(["gatewayId"])),
      payload: CreateLinkRequest.mapFields(
        pick([
          "peerGatewayId",
          "attributes",
          "httpResponderAllowed",
          "logSettings",
          "tags",
          "timeoutInMillis",
        ]),
      ),
    },
    input: CreateLinkRequest,
    output: CreateLinkResponseContent,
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
      params: CreateLinkRoutingRuleRequest.mapFields(
        pick(["linkId", "gatewayId"]),
      ),
      payload: CreateLinkRoutingRuleRequest.mapFields(
        pick(["clientToken", "priority", "conditions", "tags"]),
      ),
    },
    input: CreateLinkRoutingRuleRequest,
    output: CreateLinkRoutingRuleResponseContent,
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
      params: CreateOutboundExternalLinkRequest.mapFields(pick(["gatewayId"])),
      payload: CreateOutboundExternalLinkRequest.mapFields(
        pick([
          "publicEndpoint",
          "clientToken",
          "attributes",
          "logSettings",
          "tags",
        ]),
      ),
    },
    input: CreateOutboundExternalLinkRequest,
    output: CreateOutboundExternalLinkResponseContent,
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
      payload: CreateRequesterGatewayRequest.mapFields(
        pick([
          "securityGroupIds",
          "clientToken",
          "vpcId",
          "description",
          "subnetIds",
          "tags",
        ]),
      ),
    },
    input: CreateRequesterGatewayRequest,
    output: CreateRequesterGatewayResponseContent,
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
      payload: CreateResponderGatewayRequest.mapFields(
        pick([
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
    input: CreateResponderGatewayRequest,
    output: CreateResponderGatewayResponseContent,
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
      params: DeleteInboundExternalLinkRequest.mapFields(
        pick(["linkId", "gatewayId"]),
      ),
    },
    input: DeleteInboundExternalLinkRequest,
    output: DeleteInboundExternalLinkResponseContent,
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
      params: DeleteLinkRequest.mapFields(pick(["linkId", "gatewayId"])),
    },
    input: DeleteLinkRequest,
    output: DeleteLinkResponseContent,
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
      params: DeleteLinkRoutingRuleRequest.mapFields(
        pick(["linkId", "ruleId", "gatewayId"]),
      ),
    },
    input: DeleteLinkRoutingRuleRequest,
    output: DeleteLinkRoutingRuleResponseContent,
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
      params: DeleteOutboundExternalLinkRequest.mapFields(
        pick(["linkId", "gatewayId"]),
      ),
    },
    input: DeleteOutboundExternalLinkRequest,
    output: DeleteOutboundExternalLinkResponseContent,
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
      params: DeleteRequesterGatewayRequest.mapFields(pick(["gatewayId"])),
    },
    input: DeleteRequesterGatewayRequest,
    output: DeleteRequesterGatewayResponseContent,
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
      params: DeleteResponderGatewayRequest.mapFields(pick(["gatewayId"])),
    },
    input: DeleteResponderGatewayRequest,
    output: DeleteResponderGatewayResponseContent,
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
      params: DisassociateCertificateRequest.mapFields(pick(["gatewayId"])),
      query: DisassociateCertificateRequest.mapFields(
        pick(["acmCertificateArn"]),
      ),
    },
    input: DisassociateCertificateRequest,
    output: DisassociateCertificateResponseContent,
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

const getAvailableModuleOperation = () =>
  ({
    name: "GetAvailableModule",
    method: "GET",
    path: "/available-modules/:moduleId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetAvailableModuleRequest.mapFields(pick(["moduleId"])),
    },
    input: GetAvailableModuleRequest,
    output: GetAvailableModuleResponseContent,
    errors: [
      rtbFabricErrorAccessDeniedException,
      rtbFabricErrorInternalServerException,
      rtbFabricErrorResourceNotFoundException,
      rtbFabricErrorThrottlingException,
      rtbFabricErrorValidationException,
    ],
  }) as const;

const getAvailableModuleVersionOperation = () =>
  ({
    name: "GetAvailableModuleVersion",
    method: "GET",
    path: "/available-modules/:moduleId/versions/:version",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetAvailableModuleVersionRequest.mapFields(
        pick(["moduleId", "version"]),
      ),
    },
    input: GetAvailableModuleVersionRequest,
    output: GetAvailableModuleVersionResponseContent,
    errors: [
      rtbFabricErrorAccessDeniedException,
      rtbFabricErrorInternalServerException,
      rtbFabricErrorResourceNotFoundException,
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
      params: GetCertificateAssociationRequest.mapFields(pick(["gatewayId"])),
      query: GetCertificateAssociationRequest.mapFields(
        pick(["acmCertificateArn"]),
      ),
    },
    input: GetCertificateAssociationRequest,
    output: GetCertificateAssociationResponseContent,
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
      params: GetInboundExternalLinkRequest.mapFields(
        pick(["linkId", "gatewayId"]),
      ),
    },
    input: GetInboundExternalLinkRequest,
    output: GetInboundExternalLinkResponseContent,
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
      params: GetLinkRequest.mapFields(pick(["linkId", "gatewayId"])),
    },
    input: GetLinkRequest,
    output: GetLinkResponseContent,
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
      params: GetLinkRoutingRuleRequest.mapFields(
        pick(["linkId", "ruleId", "gatewayId"]),
      ),
    },
    input: GetLinkRoutingRuleRequest,
    output: GetLinkRoutingRuleResponseContent,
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
      params: GetOutboundExternalLinkRequest.mapFields(
        pick(["linkId", "gatewayId"]),
      ),
    },
    input: GetOutboundExternalLinkRequest,
    output: GetOutboundExternalLinkResponseContent,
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
      params: GetRequesterGatewayRequest.mapFields(pick(["gatewayId"])),
    },
    input: GetRequesterGatewayRequest,
    output: GetRequesterGatewayResponseContent,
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
      params: GetResponderGatewayRequest.mapFields(pick(["gatewayId"])),
    },
    input: GetResponderGatewayRequest,
    output: GetResponderGatewayResponseContent,
    errors: [
      rtbFabricErrorAccessDeniedException,
      rtbFabricErrorInternalServerException,
      rtbFabricErrorResourceNotFoundException,
      rtbFabricErrorThrottlingException,
      rtbFabricErrorValidationException,
    ],
  }) as const;

const getUpdateOperation = () =>
  ({
    name: "GetUpdate",
    method: "GET",
    path: "/gateway/:gatewayId/updates/:updateId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetUpdateRequest.mapFields(pick(["updateId", "gatewayId"])),
    },
    input: GetUpdateRequest,
    output: GetUpdateResponseContent,
    errors: [
      rtbFabricErrorAccessDeniedException,
      rtbFabricErrorInternalServerException,
      rtbFabricErrorResourceNotFoundException,
      rtbFabricErrorThrottlingException,
      rtbFabricErrorValidationException,
    ],
  }) as const;

const listAvailableModuleVersionsOperation = () =>
  ({
    name: "ListAvailableModuleVersions",
    method: "GET",
    path: "/available-modules/:moduleId/versions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListAvailableModuleVersionsRequest.mapFields(pick(["moduleId"])),
      query: ListAvailableModuleVersionsRequest.mapFields(
        pick(["maxResults", "nextToken", "status"]),
      ),
    },
    input: ListAvailableModuleVersionsRequest,
    output: ListAvailableModuleVersionsResponseContent,
    errors: [
      rtbFabricErrorAccessDeniedException,
      rtbFabricErrorInternalServerException,
      rtbFabricErrorResourceNotFoundException,
      rtbFabricErrorThrottlingException,
      rtbFabricErrorValidationException,
    ],
  }) as const;

const listAvailableModulesOperation = () =>
  ({
    name: "ListAvailableModules",
    method: "GET",
    path: "/available-modules",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListAvailableModulesRequest.mapFields(
        pick(["subscriptionType", "maxResults", "nextToken"]),
      ),
    },
    input: ListAvailableModulesRequest,
    output: ListAvailableModulesResponseContent,
    errors: [
      rtbFabricErrorAccessDeniedException,
      rtbFabricErrorInternalServerException,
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
      params: ListCertificateAssociationsRequest.mapFields(pick(["gatewayId"])),
      query: ListCertificateAssociationsRequest.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: ListCertificateAssociationsRequest,
    output: ListCertificateAssociationsResponseContent,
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
      params: ListLinkRoutingRulesRequest.mapFields(
        pick(["linkId", "gatewayId"]),
      ),
      query: ListLinkRoutingRulesRequest.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: ListLinkRoutingRulesRequest,
    output: ListLinkRoutingRulesResponseContent,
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
      params: ListLinksRequest.mapFields(pick(["gatewayId"])),
      query: ListLinksRequest.mapFields(pick(["nextToken", "maxResults"])),
    },
    input: ListLinksRequest,
    output: ListLinksResponseContent,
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
      query: ListRequesterGatewaysRequest.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: ListRequesterGatewaysRequest,
    output: ListRequesterGatewaysResponseContent,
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
      query: ListResponderGatewaysRequest.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: ListResponderGatewaysRequest,
    output: ListResponderGatewaysResponseContent,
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
      params: ListTagsForResourceRequest.mapFields(pick(["resourceArn"])),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponseContent,
    errors: [
      rtbFabricErrorAccessDeniedException,
      rtbFabricErrorInternalServerException,
      rtbFabricErrorResourceNotFoundException,
      rtbFabricErrorThrottlingException,
      rtbFabricErrorValidationException,
    ],
  }) as const;

const listUpdatesOperation = () =>
  ({
    name: "ListUpdates",
    method: "GET",
    path: "/gateway/:gatewayId/updates",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListUpdatesRequest.mapFields(pick(["gatewayId"])),
      query: ListUpdatesRequest.mapFields(
        pick(["linkId", "nextToken", "maxResults", "ruleId", "type", "status"]),
      ),
    },
    input: ListUpdatesRequest,
    output: ListUpdatesResponseContent,
    errors: [
      rtbFabricErrorAccessDeniedException,
      rtbFabricErrorInternalServerException,
      rtbFabricErrorResourceNotFoundException,
      rtbFabricErrorThrottlingException,
      rtbFabricErrorValidationException,
    ],
  }) as const;

const putLinkFlowsOperation = () =>
  ({
    name: "PutLinkFlows",
    method: "PUT",
    path: "/gateway/:gatewayId/link/:linkId/flows",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: PutLinkFlowsRequest.mapFields(pick(["linkId", "gatewayId"])),
      payload: PutLinkFlowsRequest.mapFields(
        pick(["flows", "clientToken", "lockToken"]),
      ),
    },
    input: PutLinkFlowsRequest,
    output: PutLinkFlowsResponseContent,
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

const rejectLinkOperation = () =>
  ({
    name: "RejectLink",
    method: "POST",
    path: "/gateway/:gatewayId/link/:linkId/reject",
    rest: {
      status: 200,
    },
    requestFields: {
      params: RejectLinkRequest.mapFields(pick(["linkId", "gatewayId"])),
    },
    input: RejectLinkRequest,
    output: RejectLinkResponseContent,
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
      params: TagResourceRequest.mapFields(pick(["resourceArn"])),
      payload: TagResourceRequest.mapFields(pick(["tags"])),
    },
    input: TagResourceRequest,
    output: Empty(204),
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
      params: UntagResourceRequest.mapFields(pick(["resourceArn"])),
      query: UntagResourceRequest.mapFields(pick(["tagKeys"])),
    },
    input: UntagResourceRequest,
    output: Empty(204),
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
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateLinkRequest.mapFields(pick(["linkId", "gatewayId"])),
      payload: UpdateLinkRequest.mapFields(
        pick(["clientToken", "logSettings", "timeoutInMillis"]),
      ),
    },
    input: UpdateLinkRequest,
    output: UpdateLinkResponseContent,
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
      params: UpdateLinkModuleFlowRequest.mapFields(
        pick(["linkId", "gatewayId"]),
      ),
      payload: UpdateLinkModuleFlowRequest.mapFields(
        pick(["clientToken", "modules"]),
      ),
    },
    input: UpdateLinkModuleFlowRequest,
    output: UpdateLinkModuleFlowResponseContent,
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
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateLinkRoutingRuleRequest.mapFields(
        pick(["linkId", "ruleId", "gatewayId"]),
      ),
      payload: UpdateLinkRoutingRuleRequest.mapFields(
        pick(["clientToken", "priority", "conditions"]),
      ),
    },
    input: UpdateLinkRoutingRuleRequest,
    output: UpdateLinkRoutingRuleResponseContent,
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
      params: UpdateRequesterGatewayRequest.mapFields(pick(["gatewayId"])),
      payload: UpdateRequesterGatewayRequest.mapFields(
        pick(["clientToken", "description"]),
      ),
    },
    input: UpdateRequesterGatewayRequest,
    output: UpdateRequesterGatewayResponseContent,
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
      params: UpdateResponderGatewayRequest.mapFields(pick(["gatewayId"])),
      payload: UpdateResponderGatewayRequest.mapFields(
        pick([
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
    input: UpdateResponderGatewayRequest,
    output: UpdateResponderGatewayResponseContent,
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
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rtbFabricService)(acceptLinkOperation()),
  );

/** Associates an ACM certificate with a responder gateway. */
export const makeAssociateCertificate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rtbFabricService)(associateCertificateOperation()),
  );

/** Creates an inbound external link. */
export const makeCreateInboundExternalLink = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rtbFabricService)(createInboundExternalLinkOperation()),
  );

/** Creates a new link between gateways. */
export const makeCreateLink = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rtbFabricService)(createLinkOperation()),
  );

/** Creates a routing rule for a link. */
export const makeCreateLinkRoutingRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rtbFabricService)(createLinkRoutingRuleOperation()),
  );

/** Creates an outbound external link. */
export const makeCreateOutboundExternalLink = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rtbFabricService)(createOutboundExternalLinkOperation()),
  );

/** Creates a requester gateway. */
export const makeCreateRequesterGateway = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rtbFabricService)(createRequesterGatewayOperation()),
  );

/** Creates a responder gateway. */
export const makeCreateResponderGateway = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rtbFabricService)(createResponderGatewayOperation()),
  );

/** Deletes an inbound external link. */
export const makeDeleteInboundExternalLink = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rtbFabricService)(deleteInboundExternalLinkOperation()),
  );

/** Deletes a link between gateways. */
export const makeDeleteLink = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rtbFabricService)(deleteLinkOperation()),
  );

/** Deletes a routing rule from a link. */
export const makeDeleteLinkRoutingRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rtbFabricService)(deleteLinkRoutingRuleOperation()),
  );

/** Deletes an outbound external link. */
export const makeDeleteOutboundExternalLink = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rtbFabricService)(deleteOutboundExternalLinkOperation()),
  );

/** Deletes a requester gateway. */
export const makeDeleteRequesterGateway = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rtbFabricService)(deleteRequesterGatewayOperation()),
  );

/** Deletes a responder gateway. */
export const makeDeleteResponderGateway = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rtbFabricService)(deleteResponderGatewayOperation()),
  );

/** Removes a certificate association from a responder gateway. */
export const makeDisassociateCertificate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rtbFabricService)(disassociateCertificateOperation()),
  );

/** Returns a module that you can attach. If you can't attach the module, the operation returns ResourceNotFoundException, the same as for a missing one. */
export const makeGetAvailableModule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rtbFabricService)(getAvailableModuleOperation()),
  );

/** Returns an ACTIVE or DEPRECATED version of a module that you can attach. If you can't attach the module, or the version is in another status, the operation returns ResourceNotFoundException, the same as for a missing one. */
export const makeGetAvailableModuleVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rtbFabricService)(getAvailableModuleVersionOperation()),
  );

/** Retrieves the details of a certificate association with a responder gateway. */
export const makeGetCertificateAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rtbFabricService)(getCertificateAssociationOperation()),
  );

/** Retrieves information about an inbound external link. */
export const makeGetInboundExternalLink = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rtbFabricService)(getInboundExternalLinkOperation()),
  );

/** Retrieves information about a link between gateways. */
export const makeGetLink = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rtbFabricService)(getLinkOperation()),
  );

/** Retrieves the details of a routing rule for a link. */
export const makeGetLinkRoutingRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rtbFabricService)(getLinkRoutingRuleOperation()),
  );

/** Retrieves information about an outbound external link. */
export const makeGetOutboundExternalLink = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rtbFabricService)(getOutboundExternalLinkOperation()),
  );

/** Retrieves information about a requester gateway. */
export const makeGetRequesterGateway = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rtbFabricService)(getRequesterGatewayOperation()),
  );

/** Retrieves information about a responder gateway. */
export const makeGetResponderGateway = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rtbFabricService)(getResponderGatewayOperation()),
  );

/** Returns ResourceNotFoundException for an updateId past the 90-day retention window, indistinguishable in the response from an id that never existed. */
export const makeGetUpdate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rtbFabricService)(getUpdateOperation()),
  );

/** Lists the ACTIVE and DEPRECATED versions of a module that you can attach, highest version first (numerically by MAJOR, then MINOR, then PATCH). If you can't attach the module, the operation returns ResourceNotFoundException, the same as for a missing one. If the module has no ACTIVE or DEPRECATED versions, the operation returns an empty list. The operation lists DEPRECATED versions so that you can inspect one that you've attached, but you can't attach them. Results are paginated. Use nextToken to get the next page. This call returns one page. Use listAvailableModuleVersionsPages to read subsequent pages. */
export const makeListAvailableModuleVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rtbFabricService)(listAvailableModuleVersionsOperation()),
  );

/** Lists the modules that you can attach, newest first by createdAt. Results are paginated. Use nextToken to get the next page. This call returns one page. Use listAvailableModulesPages to read subsequent pages. */
export const makeListAvailableModules = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rtbFabricService)(listAvailableModulesOperation()),
  );

/** Lists the certificate associations for a responder gateway. This call returns one page. Use listCertificateAssociationsPages to read subsequent pages. */
export const makeListCertificateAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rtbFabricService)(listCertificateAssociationsOperation()),
  );

/** Lists the routing rules for a link. This call returns one page. Use listLinkRoutingRulesPages to read subsequent pages. */
export const makeListLinkRoutingRules = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rtbFabricService)(listLinkRoutingRulesOperation()),
  );

/** Lists links associated with gateways. This call returns one page. Use listLinksPages to read subsequent pages. */
export const makeListLinks = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rtbFabricService)(listLinksOperation()),
  );

/** Lists requester gateways. This call returns one page. Use listRequesterGatewaysPages to read subsequent pages. */
export const makeListRequesterGateways = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rtbFabricService)(listRequesterGatewaysOperation()),
  );

/** Lists reponder gateways. This call returns one page. Use listResponderGatewaysPages to read subsequent pages. */
export const makeListResponderGateways = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rtbFabricService)(listResponderGatewaysOperation()),
  );

/** Lists tags for a resource. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rtbFabricService)(listTagsForResourceOperation()),
  );

/** Lists the updates on a gateway. Results are paginated. Use nextToken to get the next page. This call returns one page. Use listUpdatesPages to read subsequent pages. */
export const makeListUpdates = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rtbFabricService)(listUpdatesOperation()),
  );

/** Replaces a link's flow configuration. The change applies asynchronously. The call returns once the change is accepted, and the link serves its prior flows until the update commits atomically. RTB Fabric validates the request before accepting it, and a request that fails validation changes nothing. After the call, use GetLink. Once the change completes, the link's status is ACTIVE again and its flows show the change. */
export const makePutLinkFlows = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rtbFabricService)(putLinkFlowsOperation()),
  );

/** Rejects a link request between gateways. */
export const makeRejectLink = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rtbFabricService)(rejectLinkOperation()),
  );

/** Assigns one or more tags (key-value pairs) to the specified resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rtbFabricService)(tagResourceOperation()),
  );

/** Removes a tag or tags from a resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rtbFabricService)(untagResourceOperation()),
  );

/** Updates the configuration of a link between gateways. */
export const makeUpdateLink = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rtbFabricService)(updateLinkOperation()),
  );

/** Updates a link module flow. */
export const makeUpdateLinkModuleFlow = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rtbFabricService)(updateLinkModuleFlowOperation()),
  );

/** Updates a routing rule for a link. */
export const makeUpdateLinkRoutingRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rtbFabricService)(updateLinkRoutingRuleOperation()),
  );

/** Updates a requester gateway. */
export const makeUpdateRequesterGateway = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rtbFabricService)(updateRequesterGatewayOperation()),
  );

/** Updates the description, Auto Scaling group managed endpoint configuration, trust store configuration, and client routing policy of a responder gateway. This operation also updates the protocols list in the listener configuration. */
export const makeUpdateResponderGateway = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(rtbFabricService)(updateResponderGatewayOperation()),
  );

/** The makeRTBFabricClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeRTBFabricClient = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(rtbFabricService);
  const bindOperationPages = aws.bindOperationPages(rtbFabricService);
  const listAvailableModuleVersionsOperationDefinition =
    listAvailableModuleVersionsOperation();
  const listAvailableModulesOperationDefinition =
    listAvailableModulesOperation();
  const listCertificateAssociationsOperationDefinition =
    listCertificateAssociationsOperation();
  const listLinkRoutingRulesOperationDefinition =
    listLinkRoutingRulesOperation();
  const listLinksOperationDefinition = listLinksOperation();
  const listRequesterGatewaysOperationDefinition =
    listRequesterGatewaysOperation();
  const listResponderGatewaysOperationDefinition =
    listResponderGatewaysOperation();
  const listUpdatesOperationDefinition = listUpdatesOperation();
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
    disassociateCertificate: bindOperation(disassociateCertificateOperation()),
    /** Returns a module that you can attach. If you can't attach the module, the operation returns ResourceNotFoundException, the same as for a missing one. */
    getAvailableModule: bindOperation(getAvailableModuleOperation()),
    /** Returns an ACTIVE or DEPRECATED version of a module that you can attach. If you can't attach the module, or the version is in another status, the operation returns ResourceNotFoundException, the same as for a missing one. */
    getAvailableModuleVersion: bindOperation(
      getAvailableModuleVersionOperation(),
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
    getOutboundExternalLink: bindOperation(getOutboundExternalLinkOperation()),
    /** Retrieves information about a requester gateway. */
    getRequesterGateway: bindOperation(getRequesterGatewayOperation()),
    /** Retrieves information about a responder gateway. */
    getResponderGateway: bindOperation(getResponderGatewayOperation()),
    /** Returns ResourceNotFoundException for an updateId past the 90-day retention window, indistinguishable in the response from an id that never existed. */
    getUpdate: bindOperation(getUpdateOperation()),
    /** Lists the ACTIVE and DEPRECATED versions of a module that you can attach, highest version first (numerically by MAJOR, then MINOR, then PATCH). If you can't attach the module, the operation returns ResourceNotFoundException, the same as for a missing one. If the module has no ACTIVE or DEPRECATED versions, the operation returns an empty list. The operation lists DEPRECATED versions so that you can inspect one that you've attached, but you can't attach them. Results are paginated. Use nextToken to get the next page. This call returns one page. Use listAvailableModuleVersionsPages to read subsequent pages. */
    listAvailableModuleVersions: bindOperation(
      listAvailableModuleVersionsOperationDefinition,
    ),
    /** Lists the modules that you can attach, newest first by createdAt. Results are paginated. Use nextToken to get the next page. This call returns one page. Use listAvailableModulesPages to read subsequent pages. */
    listAvailableModules: bindOperation(
      listAvailableModulesOperationDefinition,
    ),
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
    /** Lists the updates on a gateway. Results are paginated. Use nextToken to get the next page. This call returns one page. Use listUpdatesPages to read subsequent pages. */
    listUpdates: bindOperation(listUpdatesOperationDefinition),
    /** Replaces a link's flow configuration. The change applies asynchronously. The call returns once the change is accepted, and the link serves its prior flows until the update commits atomically. RTB Fabric validates the request before accepting it, and a request that fails validation changes nothing. After the call, use GetLink. Once the change completes, the link's status is ACTIVE again and its flows show the change. */
    putLinkFlows: bindOperation(putLinkFlowsOperation()),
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
    listAvailableModuleVersionsPages: bindOperationPages(
      listAvailableModuleVersionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAvailableModulesPages: bindOperationPages(
      listAvailableModulesOperationDefinition,
    ),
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
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listUpdatesPages: bindOperationPages(listUpdatesOperationDefinition),
  };
});
