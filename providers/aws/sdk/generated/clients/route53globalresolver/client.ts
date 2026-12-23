import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsHttpQueryParams } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { Empty } from "effect/http-api/HttpApiSchema";
import { encodeKeys } from "effect/Schema";
import { pick } from "effect/Struct";
import {
  AccessDeniedException,
  AssociateHostedZoneInput,
  AssociateHostedZoneResponseContent,
  BatchCreateFirewallRuleInput,
  BatchCreateFirewallRuleResponseContent,
  BatchDeleteFirewallRuleInput,
  BatchDeleteFirewallRuleResponseContent,
  BatchUpdateFirewallRuleInput,
  BatchUpdateFirewallRuleResponseContent,
  ConflictException,
  CreateAccessSourceInput,
  CreateAccessSourceResponseContent,
  CreateAccessTokenInput,
  CreateAccessTokenResponseContent,
  CreateCoreNetworkEndpointInput,
  CreateCoreNetworkEndpointResponseContent,
  CreateDNSViewInput,
  CreateDNSViewResponseContent,
  CreateFirewallDomainListInput,
  CreateFirewallDomainListResponseContent,
  CreateFirewallRuleInput,
  CreateFirewallRuleResponseContent,
  CreateGlobalResolverInput,
  CreateGlobalResolverResponseContent,
  DeleteAccessSourceInput,
  DeleteAccessSourceResponseContent,
  DeleteAccessTokenInput,
  DeleteAccessTokenResponseContent,
  DeleteCoreNetworkEndpointInput,
  DeleteCoreNetworkEndpointResponseContent,
  DeleteDNSViewInput,
  DeleteDNSViewResponseContent,
  DeleteFirewallDomainListInput,
  DeleteFirewallDomainListResponseContent,
  DeleteFirewallRuleInput,
  DeleteFirewallRuleResponseContent,
  DeleteGlobalResolverInput,
  DeleteGlobalResolverResponseContent,
  DisableDNSViewInput,
  DisableDNSViewResponseContent,
  DisassociateHostedZoneInput,
  DisassociateHostedZoneResponseContent,
  EnableDNSViewInput,
  EnableDNSViewResponseContent,
  GetAccessSourceInput,
  GetAccessSourceResponseContent,
  GetAccessTokenInput,
  GetAccessTokenResponseContent,
  GetCoreNetworkEndpointInput,
  GetCoreNetworkEndpointResponseContent,
  GetDNSViewInput,
  GetDNSViewResponseContent,
  GetFirewallDomainListInput,
  GetFirewallDomainListResponseContent,
  GetFirewallRuleInput,
  GetFirewallRuleResponseContent,
  GetGlobalResolverInput,
  GetGlobalResolverResponseContent,
  GetHostedZoneAssociationInput,
  GetHostedZoneAssociationResponseContent,
  GetManagedFirewallDomainListInput,
  GetManagedFirewallDomainListResponseContent,
  ImportFirewallDomainsInput,
  ImportFirewallDomainsResponseContent,
  InternalServerException,
  ListAccessSourcesInput,
  ListAccessSourcesResponseContent,
  ListAccessTokensInput,
  ListAccessTokensResponseContent,
  ListCoreNetworkEndpointsInput,
  ListCoreNetworkEndpointsResponseContent,
  ListDNSViewsInput,
  ListDNSViewsResponseContent,
  ListFirewallDomainListsInput,
  ListFirewallDomainListsResponseContent,
  ListFirewallDomainsInput,
  ListFirewallDomainsResponseContent,
  ListFirewallRulesInput,
  ListFirewallRulesResponseContent,
  ListGlobalResolversInput,
  ListGlobalResolversResponseContent,
  ListHostedZoneAssociationsInput,
  ListHostedZoneAssociationsResponseContent,
  ListManagedFirewallDomainListsInput,
  ListManagedFirewallDomainListsResponseContent,
  ListSharedDNSViewsInput,
  ListSharedDNSViewsResponseContent,
  ListTagsForResourceRequest,
  ListTagsForResourceResponseContent,
  ResourceNotFoundException,
  ServiceQuotaExceededException,
  TagResourceRequest,
  ThrottlingException,
  UntagResourceRequest,
  UpdateAccessSourceInput,
  UpdateAccessSourceResponseContent,
  UpdateAccessTokenInput,
  UpdateAccessTokenResponseContent,
  UpdateCoreNetworkEndpointInput,
  UpdateCoreNetworkEndpointResponseContent,
  UpdateDNSViewInput,
  UpdateDNSViewResponseContent,
  UpdateFirewallDomainsInput,
  UpdateFirewallDomainsResponseContent,
  UpdateFirewallRuleInput,
  UpdateFirewallRuleResponseContent,
  UpdateGlobalResolverInput,
  UpdateGlobalResolverResponseContent,
  UpdateHostedZoneAssociationInput,
  UpdateHostedZoneAssociationResponseContent,
  ValidationException,
} from "./schemas.js";

export const route53GlobalResolverService: AwsServiceDefinition = {
  service:
    "com.amazonaws.route53globalresolver#EC2DNSGlobalResolverCustomerAPI",
  version: "2022-09-27",
  protocol: "restJson1",
  signingName: "route53globalresolver",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://route53globalresolver.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://route53globalresolver.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://route53globalresolver.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://route53globalresolver.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://route53globalresolver.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://route53globalresolver.{region}.api.amazonwebservices.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://route53globalresolver-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://route53globalresolver-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://route53globalresolver-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://route53globalresolver-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://route53globalresolver-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://route53globalresolver-fips.{region}.api.amazonwebservices.eu",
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

const route53GlobalResolverErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const route53GlobalResolverErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const route53GlobalResolverErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: InternalServerException,
};

const route53GlobalResolverErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const route53GlobalResolverErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const route53GlobalResolverErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: ThrottlingException,
};

const route53GlobalResolverErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const associateHostedZoneOperation = () =>
  ({
    name: "AssociateHostedZone",
    method: "POST",
    path: "/hosted-zone-associations/:hostedZoneId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: AssociateHostedZoneInput.mapFields(pick(["hostedZoneId"])),
      payload: AssociateHostedZoneInput.mapFields(
        pick(["name", "resourceArn"]),
      ),
    },
    input: AssociateHostedZoneInput,
    output: AssociateHostedZoneResponseContent,
    errors: [
      route53GlobalResolverErrorAccessDeniedException,
      route53GlobalResolverErrorConflictException,
      route53GlobalResolverErrorInternalServerException,
      route53GlobalResolverErrorResourceNotFoundException,
      route53GlobalResolverErrorServiceQuotaExceededException,
      route53GlobalResolverErrorThrottlingException,
      route53GlobalResolverErrorValidationException,
    ],
  }) as const;

const batchCreateFirewallRuleOperation = () =>
  ({
    name: "BatchCreateFirewallRule",
    method: "POST",
    path: "/firewall-rules/batch-create",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: BatchCreateFirewallRuleInput.mapFields(pick(["firewallRules"])),
    },
    input: BatchCreateFirewallRuleInput,
    output: BatchCreateFirewallRuleResponseContent,
    errors: [
      route53GlobalResolverErrorAccessDeniedException,
      route53GlobalResolverErrorInternalServerException,
      route53GlobalResolverErrorThrottlingException,
      route53GlobalResolverErrorValidationException,
    ],
  }) as const;

const batchDeleteFirewallRuleOperation = () =>
  ({
    name: "BatchDeleteFirewallRule",
    method: "POST",
    path: "/firewall-rules/batch-delete",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: BatchDeleteFirewallRuleInput.mapFields(pick(["firewallRules"])),
    },
    input: BatchDeleteFirewallRuleInput,
    output: BatchDeleteFirewallRuleResponseContent,
    errors: [
      route53GlobalResolverErrorAccessDeniedException,
      route53GlobalResolverErrorInternalServerException,
      route53GlobalResolverErrorThrottlingException,
      route53GlobalResolverErrorValidationException,
    ],
  }) as const;

const batchUpdateFirewallRuleOperation = () =>
  ({
    name: "BatchUpdateFirewallRule",
    method: "POST",
    path: "/firewall-rules/batch-update",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: BatchUpdateFirewallRuleInput.mapFields(pick(["firewallRules"])),
    },
    input: BatchUpdateFirewallRuleInput,
    output: BatchUpdateFirewallRuleResponseContent,
    errors: [
      route53GlobalResolverErrorAccessDeniedException,
      route53GlobalResolverErrorInternalServerException,
      route53GlobalResolverErrorThrottlingException,
      route53GlobalResolverErrorValidationException,
    ],
  }) as const;

const createAccessSourceOperation = () =>
  ({
    name: "CreateAccessSource",
    method: "POST",
    path: "/access-sources",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateAccessSourceInput.mapFields(
        pick([
          "coreNetworkEndpointId",
          "protocol",
          "clientToken",
          "segment",
          "name",
          "dnsViewId",
          "cidr",
          "ipAddressType",
          "tags",
        ]),
      ),
    },
    input: CreateAccessSourceInput,
    output: CreateAccessSourceResponseContent,
    errors: [
      route53GlobalResolverErrorAccessDeniedException,
      route53GlobalResolverErrorConflictException,
      route53GlobalResolverErrorInternalServerException,
      route53GlobalResolverErrorResourceNotFoundException,
      route53GlobalResolverErrorServiceQuotaExceededException,
      route53GlobalResolverErrorThrottlingException,
      route53GlobalResolverErrorValidationException,
    ],
  }) as const;

const createAccessTokenOperation = () =>
  ({
    name: "CreateAccessToken",
    method: "POST",
    path: "/tokens/:dnsViewId",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateAccessTokenInput.mapFields(pick(["dnsViewId"])),
      payload: CreateAccessTokenInput.mapFields(
        pick(["clientToken", "name", "expiresAt", "tags"]),
      ),
    },
    input: CreateAccessTokenInput,
    output: CreateAccessTokenResponseContent,
    errors: [
      route53GlobalResolverErrorAccessDeniedException,
      route53GlobalResolverErrorConflictException,
      route53GlobalResolverErrorInternalServerException,
      route53GlobalResolverErrorResourceNotFoundException,
      route53GlobalResolverErrorServiceQuotaExceededException,
      route53GlobalResolverErrorThrottlingException,
      route53GlobalResolverErrorValidationException,
    ],
  }) as const;

const createCoreNetworkEndpointOperation = () =>
  ({
    name: "CreateCoreNetworkEndpoint",
    method: "POST",
    path: "/core-network-endpoints",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateCoreNetworkEndpointInput.mapFields(
        pick([
          "coreNetworkArn",
          "clientToken",
          "name",
          "ipAddresses",
          "globalResolverId",
          "tags",
        ]),
      ),
    },
    input: CreateCoreNetworkEndpointInput,
    output: CreateCoreNetworkEndpointResponseContent,
    errors: [
      route53GlobalResolverErrorAccessDeniedException,
      route53GlobalResolverErrorConflictException,
      route53GlobalResolverErrorInternalServerException,
      route53GlobalResolverErrorResourceNotFoundException,
      route53GlobalResolverErrorServiceQuotaExceededException,
      route53GlobalResolverErrorThrottlingException,
      route53GlobalResolverErrorValidationException,
    ],
  }) as const;

const createDNSViewOperation = () =>
  ({
    name: "CreateDNSView",
    method: "POST",
    path: "/dns-views/:globalResolverId",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateDNSViewInput.mapFields(pick(["globalResolverId"])),
      payload: CreateDNSViewInput.mapFields(
        pick([
          "dnssecValidation",
          "firewallRulesFailOpen",
          "ednsClientSubnet",
          "clientToken",
          "name",
          "description",
          "tags",
        ]),
      ),
    },
    input: CreateDNSViewInput,
    output: CreateDNSViewResponseContent,
    errors: [
      route53GlobalResolverErrorAccessDeniedException,
      route53GlobalResolverErrorConflictException,
      route53GlobalResolverErrorInternalServerException,
      route53GlobalResolverErrorResourceNotFoundException,
      route53GlobalResolverErrorServiceQuotaExceededException,
      route53GlobalResolverErrorThrottlingException,
      route53GlobalResolverErrorValidationException,
    ],
  }) as const;

const createFirewallDomainListOperation = () =>
  ({
    name: "CreateFirewallDomainList",
    method: "POST",
    path: "/firewall-domain-lists/:globalResolverId",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateFirewallDomainListInput.mapFields(
        pick(["globalResolverId"]),
      ),
      payload: CreateFirewallDomainListInput.mapFields(
        pick(["clientToken", "name", "description", "tags"]),
      ),
    },
    input: CreateFirewallDomainListInput,
    output: CreateFirewallDomainListResponseContent,
    errors: [
      route53GlobalResolverErrorAccessDeniedException,
      route53GlobalResolverErrorConflictException,
      route53GlobalResolverErrorInternalServerException,
      route53GlobalResolverErrorResourceNotFoundException,
      route53GlobalResolverErrorServiceQuotaExceededException,
      route53GlobalResolverErrorThrottlingException,
      route53GlobalResolverErrorValidationException,
    ],
  }) as const;

const createFirewallRuleOperation = () =>
  ({
    name: "CreateFirewallRule",
    method: "POST",
    path: "/firewall-rules",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateFirewallRuleInput.mapFields(
        pick([
          "dnsAdvancedProtection",
          "clientToken",
          "confidenceThreshold",
          "blockOverrideTtl",
          "dnsViewId",
          "description",
          "blockOverrideDomain",
          "qType",
          "priority",
          "blockOverrideDnsType",
          "blockResponse",
          "firewallDomainListId",
          "name",
          "action",
        ]),
      ),
    },
    input: CreateFirewallRuleInput,
    output: CreateFirewallRuleResponseContent,
    errors: [
      route53GlobalResolverErrorAccessDeniedException,
      route53GlobalResolverErrorConflictException,
      route53GlobalResolverErrorInternalServerException,
      route53GlobalResolverErrorResourceNotFoundException,
      route53GlobalResolverErrorServiceQuotaExceededException,
      route53GlobalResolverErrorThrottlingException,
      route53GlobalResolverErrorValidationException,
    ],
  }) as const;

const createGlobalResolverOperation = () =>
  ({
    name: "CreateGlobalResolver",
    method: "POST",
    path: "/global-resolver",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateGlobalResolverInput.mapFields(
        pick([
          "regions",
          "clientToken",
          "name",
          "observabilityRegion",
          "description",
          "publicIpStatus",
          "ipAddressType",
          "tags",
        ]),
      ),
    },
    input: CreateGlobalResolverInput,
    output: CreateGlobalResolverResponseContent,
    errors: [
      route53GlobalResolverErrorAccessDeniedException,
      route53GlobalResolverErrorConflictException,
      route53GlobalResolverErrorInternalServerException,
      route53GlobalResolverErrorServiceQuotaExceededException,
      route53GlobalResolverErrorThrottlingException,
      route53GlobalResolverErrorValidationException,
    ],
  }) as const;

const deleteAccessSourceOperation = () =>
  ({
    name: "DeleteAccessSource",
    method: "DELETE",
    path: "/access-sources/:accessSourceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteAccessSourceInput.mapFields(pick(["accessSourceId"])),
    },
    input: DeleteAccessSourceInput,
    output: DeleteAccessSourceResponseContent,
    errors: [
      route53GlobalResolverErrorAccessDeniedException,
      route53GlobalResolverErrorConflictException,
      route53GlobalResolverErrorInternalServerException,
      route53GlobalResolverErrorResourceNotFoundException,
      route53GlobalResolverErrorThrottlingException,
      route53GlobalResolverErrorValidationException,
    ],
  }) as const;

const deleteAccessTokenOperation = () =>
  ({
    name: "DeleteAccessToken",
    method: "DELETE",
    path: "/tokens/:accessTokenId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteAccessTokenInput.mapFields(pick(["accessTokenId"])),
    },
    input: DeleteAccessTokenInput,
    output: DeleteAccessTokenResponseContent,
    errors: [
      route53GlobalResolverErrorAccessDeniedException,
      route53GlobalResolverErrorConflictException,
      route53GlobalResolverErrorInternalServerException,
      route53GlobalResolverErrorResourceNotFoundException,
      route53GlobalResolverErrorThrottlingException,
      route53GlobalResolverErrorValidationException,
    ],
  }) as const;

const deleteCoreNetworkEndpointOperation = () =>
  ({
    name: "DeleteCoreNetworkEndpoint",
    method: "DELETE",
    path: "/core-network-endpoints/:coreNetworkEndpointId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteCoreNetworkEndpointInput.mapFields(
        pick(["coreNetworkEndpointId"]),
      ),
    },
    input: DeleteCoreNetworkEndpointInput,
    output: DeleteCoreNetworkEndpointResponseContent,
    errors: [
      route53GlobalResolverErrorAccessDeniedException,
      route53GlobalResolverErrorConflictException,
      route53GlobalResolverErrorInternalServerException,
      route53GlobalResolverErrorResourceNotFoundException,
      route53GlobalResolverErrorThrottlingException,
      route53GlobalResolverErrorValidationException,
    ],
  }) as const;

const deleteDNSViewOperation = () =>
  ({
    name: "DeleteDNSView",
    method: "DELETE",
    path: "/dns-views/:dnsViewId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteDNSViewInput.mapFields(pick(["dnsViewId"])),
    },
    input: DeleteDNSViewInput,
    output: DeleteDNSViewResponseContent,
    errors: [
      route53GlobalResolverErrorAccessDeniedException,
      route53GlobalResolverErrorConflictException,
      route53GlobalResolverErrorInternalServerException,
      route53GlobalResolverErrorResourceNotFoundException,
      route53GlobalResolverErrorThrottlingException,
      route53GlobalResolverErrorValidationException,
    ],
  }) as const;

const deleteFirewallDomainListOperation = () =>
  ({
    name: "DeleteFirewallDomainList",
    method: "DELETE",
    path: "/firewall-domain-lists/:firewallDomainListId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteFirewallDomainListInput.mapFields(
        pick(["firewallDomainListId"]),
      ),
    },
    input: DeleteFirewallDomainListInput,
    output: DeleteFirewallDomainListResponseContent,
    errors: [
      route53GlobalResolverErrorAccessDeniedException,
      route53GlobalResolverErrorConflictException,
      route53GlobalResolverErrorInternalServerException,
      route53GlobalResolverErrorResourceNotFoundException,
      route53GlobalResolverErrorThrottlingException,
      route53GlobalResolverErrorValidationException,
    ],
  }) as const;

const deleteFirewallRuleOperation = () =>
  ({
    name: "DeleteFirewallRule",
    method: "DELETE",
    path: "/firewall-rules/:firewallRuleId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteFirewallRuleInput.mapFields(pick(["firewallRuleId"])),
    },
    input: DeleteFirewallRuleInput,
    output: DeleteFirewallRuleResponseContent,
    errors: [
      route53GlobalResolverErrorAccessDeniedException,
      route53GlobalResolverErrorConflictException,
      route53GlobalResolverErrorInternalServerException,
      route53GlobalResolverErrorResourceNotFoundException,
      route53GlobalResolverErrorThrottlingException,
      route53GlobalResolverErrorValidationException,
    ],
  }) as const;

const deleteGlobalResolverOperation = () =>
  ({
    name: "DeleteGlobalResolver",
    method: "DELETE",
    path: "/global-resolver/:globalResolverId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteGlobalResolverInput.mapFields(pick(["globalResolverId"])),
    },
    input: DeleteGlobalResolverInput,
    output: DeleteGlobalResolverResponseContent,
    errors: [
      route53GlobalResolverErrorAccessDeniedException,
      route53GlobalResolverErrorConflictException,
      route53GlobalResolverErrorInternalServerException,
      route53GlobalResolverErrorResourceNotFoundException,
      route53GlobalResolverErrorThrottlingException,
      route53GlobalResolverErrorValidationException,
    ],
  }) as const;

const disableDNSViewOperation = () =>
  ({
    name: "DisableDNSView",
    method: "PATCH",
    path: "/dns-views/:dnsViewId/disable",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DisableDNSViewInput.mapFields(pick(["dnsViewId"])),
    },
    input: DisableDNSViewInput,
    output: DisableDNSViewResponseContent,
    errors: [
      route53GlobalResolverErrorAccessDeniedException,
      route53GlobalResolverErrorConflictException,
      route53GlobalResolverErrorInternalServerException,
      route53GlobalResolverErrorResourceNotFoundException,
      route53GlobalResolverErrorServiceQuotaExceededException,
      route53GlobalResolverErrorThrottlingException,
      route53GlobalResolverErrorValidationException,
    ],
  }) as const;

const disassociateHostedZoneOperation = () =>
  ({
    name: "DisassociateHostedZone",
    method: "DELETE",
    path: "/hosted-zone-associations/hosted-zone/:hostedZoneId/resource-arn/{resourceArn+}",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DisassociateHostedZoneInput.mapFields(
        pick(["hostedZoneId", "resourceArn"]),
      ),
    },
    input: DisassociateHostedZoneInput,
    output: DisassociateHostedZoneResponseContent,
    errors: [
      route53GlobalResolverErrorAccessDeniedException,
      route53GlobalResolverErrorConflictException,
      route53GlobalResolverErrorInternalServerException,
      route53GlobalResolverErrorResourceNotFoundException,
      route53GlobalResolverErrorThrottlingException,
      route53GlobalResolverErrorValidationException,
    ],
  }) as const;

const enableDNSViewOperation = () =>
  ({
    name: "EnableDNSView",
    method: "PATCH",
    path: "/dns-views/:dnsViewId/enable",
    rest: {
      status: 200,
    },
    requestFields: {
      params: EnableDNSViewInput.mapFields(pick(["dnsViewId"])),
    },
    input: EnableDNSViewInput,
    output: EnableDNSViewResponseContent,
    errors: [
      route53GlobalResolverErrorAccessDeniedException,
      route53GlobalResolverErrorConflictException,
      route53GlobalResolverErrorInternalServerException,
      route53GlobalResolverErrorResourceNotFoundException,
      route53GlobalResolverErrorServiceQuotaExceededException,
      route53GlobalResolverErrorThrottlingException,
      route53GlobalResolverErrorValidationException,
    ],
  }) as const;

const getAccessSourceOperation = () =>
  ({
    name: "GetAccessSource",
    method: "GET",
    path: "/access-sources/:accessSourceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetAccessSourceInput.mapFields(pick(["accessSourceId"])),
    },
    input: GetAccessSourceInput,
    output: GetAccessSourceResponseContent,
    errors: [
      route53GlobalResolverErrorAccessDeniedException,
      route53GlobalResolverErrorInternalServerException,
      route53GlobalResolverErrorResourceNotFoundException,
      route53GlobalResolverErrorThrottlingException,
      route53GlobalResolverErrorValidationException,
    ],
  }) as const;

const getAccessTokenOperation = () =>
  ({
    name: "GetAccessToken",
    method: "GET",
    path: "/tokens/:accessTokenId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetAccessTokenInput.mapFields(pick(["accessTokenId"])),
    },
    input: GetAccessTokenInput,
    output: GetAccessTokenResponseContent,
    errors: [
      route53GlobalResolverErrorAccessDeniedException,
      route53GlobalResolverErrorInternalServerException,
      route53GlobalResolverErrorResourceNotFoundException,
      route53GlobalResolverErrorThrottlingException,
      route53GlobalResolverErrorValidationException,
    ],
  }) as const;

const getCoreNetworkEndpointOperation = () =>
  ({
    name: "GetCoreNetworkEndpoint",
    method: "GET",
    path: "/core-network-endpoints/:coreNetworkEndpointId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetCoreNetworkEndpointInput.mapFields(
        pick(["coreNetworkEndpointId"]),
      ),
    },
    input: GetCoreNetworkEndpointInput,
    output: GetCoreNetworkEndpointResponseContent,
    errors: [
      route53GlobalResolverErrorAccessDeniedException,
      route53GlobalResolverErrorInternalServerException,
      route53GlobalResolverErrorResourceNotFoundException,
      route53GlobalResolverErrorThrottlingException,
      route53GlobalResolverErrorValidationException,
    ],
  }) as const;

const getDNSViewOperation = () =>
  ({
    name: "GetDNSView",
    method: "GET",
    path: "/dns-views/:dnsViewId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetDNSViewInput.mapFields(pick(["dnsViewId"])),
    },
    input: GetDNSViewInput,
    output: GetDNSViewResponseContent,
    errors: [
      route53GlobalResolverErrorAccessDeniedException,
      route53GlobalResolverErrorInternalServerException,
      route53GlobalResolverErrorResourceNotFoundException,
      route53GlobalResolverErrorThrottlingException,
      route53GlobalResolverErrorValidationException,
    ],
  }) as const;

const getFirewallDomainListOperation = () =>
  ({
    name: "GetFirewallDomainList",
    method: "GET",
    path: "/firewall-domain-lists/:firewallDomainListId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetFirewallDomainListInput.mapFields(
        pick(["firewallDomainListId"]),
      ),
    },
    input: GetFirewallDomainListInput,
    output: GetFirewallDomainListResponseContent,
    errors: [
      route53GlobalResolverErrorAccessDeniedException,
      route53GlobalResolverErrorInternalServerException,
      route53GlobalResolverErrorResourceNotFoundException,
      route53GlobalResolverErrorThrottlingException,
      route53GlobalResolverErrorValidationException,
    ],
  }) as const;

const getFirewallRuleOperation = () =>
  ({
    name: "GetFirewallRule",
    method: "GET",
    path: "/firewall-rules/:firewallRuleId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetFirewallRuleInput.mapFields(pick(["firewallRuleId"])),
    },
    input: GetFirewallRuleInput,
    output: GetFirewallRuleResponseContent,
    errors: [
      route53GlobalResolverErrorAccessDeniedException,
      route53GlobalResolverErrorInternalServerException,
      route53GlobalResolverErrorResourceNotFoundException,
      route53GlobalResolverErrorThrottlingException,
      route53GlobalResolverErrorValidationException,
    ],
  }) as const;

const getGlobalResolverOperation = () =>
  ({
    name: "GetGlobalResolver",
    method: "GET",
    path: "/global-resolver/:globalResolverId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetGlobalResolverInput.mapFields(pick(["globalResolverId"])),
    },
    input: GetGlobalResolverInput,
    output: GetGlobalResolverResponseContent,
    errors: [
      route53GlobalResolverErrorAccessDeniedException,
      route53GlobalResolverErrorInternalServerException,
      route53GlobalResolverErrorResourceNotFoundException,
      route53GlobalResolverErrorThrottlingException,
      route53GlobalResolverErrorValidationException,
    ],
  }) as const;

const getHostedZoneAssociationOperation = () =>
  ({
    name: "GetHostedZoneAssociation",
    method: "GET",
    path: "/hosted-zone-associations/:hostedZoneAssociationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetHostedZoneAssociationInput.mapFields(
        pick(["hostedZoneAssociationId"]),
      ),
    },
    input: GetHostedZoneAssociationInput,
    output: GetHostedZoneAssociationResponseContent,
    errors: [
      route53GlobalResolverErrorAccessDeniedException,
      route53GlobalResolverErrorInternalServerException,
      route53GlobalResolverErrorResourceNotFoundException,
      route53GlobalResolverErrorThrottlingException,
      route53GlobalResolverErrorValidationException,
    ],
  }) as const;

const getManagedFirewallDomainListOperation = () =>
  ({
    name: "GetManagedFirewallDomainList",
    method: "GET",
    path: "/managed-firewall-domain-lists/:managedFirewallDomainListId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetManagedFirewallDomainListInput.mapFields(
        pick(["managedFirewallDomainListId"]),
      ),
    },
    input: GetManagedFirewallDomainListInput,
    output: GetManagedFirewallDomainListResponseContent,
    errors: [
      route53GlobalResolverErrorAccessDeniedException,
      route53GlobalResolverErrorInternalServerException,
      route53GlobalResolverErrorResourceNotFoundException,
      route53GlobalResolverErrorThrottlingException,
      route53GlobalResolverErrorValidationException,
    ],
  }) as const;

const importFirewallDomainsOperation = () =>
  ({
    name: "ImportFirewallDomains",
    method: "PATCH",
    path: "/firewall-domain-lists/:firewallDomainListId/domains/s3_file_url",
    rest: {
      status: 200,
    },
    requestFields: {
      params: ImportFirewallDomainsInput.mapFields(
        pick(["firewallDomainListId"]),
      ),
      payload: ImportFirewallDomainsInput.mapFields(
        pick(["domainFileUrl", "operation"]),
      ),
    },
    input: ImportFirewallDomainsInput,
    output: ImportFirewallDomainsResponseContent,
    errors: [
      route53GlobalResolverErrorAccessDeniedException,
      route53GlobalResolverErrorConflictException,
      route53GlobalResolverErrorInternalServerException,
      route53GlobalResolverErrorResourceNotFoundException,
      route53GlobalResolverErrorServiceQuotaExceededException,
      route53GlobalResolverErrorThrottlingException,
      route53GlobalResolverErrorValidationException,
    ],
  }) as const;

const listAccessSourcesOperation = () =>
  ({
    name: "ListAccessSources",
    method: "GET",
    path: "/access-sources",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: awsHttpQueryParams(
        ListAccessSourcesInput.mapFields(pick(["filters"])),
        "filters",
        ListAccessSourcesInput.mapFields(
          pick(["maxResults", "nextToken"]),
        ).pipe(
          encodeKeys({
            maxResults: "max_results",
            nextToken: "next_token",
          }),
        ),
      ),
    },
    input: ListAccessSourcesInput,
    output: ListAccessSourcesResponseContent,
    errors: [
      route53GlobalResolverErrorAccessDeniedException,
      route53GlobalResolverErrorInternalServerException,
      route53GlobalResolverErrorThrottlingException,
      route53GlobalResolverErrorValidationException,
    ],
  }) as const;

const listAccessTokensOperation = () =>
  ({
    name: "ListAccessTokens",
    method: "GET",
    path: "/tokens/dns-view/:dnsViewId",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListAccessTokensInput.mapFields(pick(["dnsViewId"])),
      query: awsHttpQueryParams(
        ListAccessTokensInput.mapFields(pick(["filters"])),
        "filters",
        ListAccessTokensInput.mapFields(pick(["maxResults", "nextToken"])).pipe(
          encodeKeys({
            maxResults: "max_results",
            nextToken: "next_token",
          }),
        ),
      ),
    },
    input: ListAccessTokensInput,
    output: ListAccessTokensResponseContent,
    errors: [
      route53GlobalResolverErrorAccessDeniedException,
      route53GlobalResolverErrorInternalServerException,
      route53GlobalResolverErrorResourceNotFoundException,
      route53GlobalResolverErrorThrottlingException,
      route53GlobalResolverErrorValidationException,
    ],
  }) as const;

const listCoreNetworkEndpointsOperation = () =>
  ({
    name: "ListCoreNetworkEndpoints",
    method: "GET",
    path: "/core-network-endpoints",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: awsHttpQueryParams(
        ListCoreNetworkEndpointsInput.mapFields(pick(["filters"])),
        "filters",
        ListCoreNetworkEndpointsInput.mapFields(
          pick(["maxResults", "nextToken"]),
        ).pipe(
          encodeKeys({
            maxResults: "max_results",
            nextToken: "next_token",
          }),
        ),
      ),
    },
    input: ListCoreNetworkEndpointsInput,
    output: ListCoreNetworkEndpointsResponseContent,
    errors: [
      route53GlobalResolverErrorAccessDeniedException,
      route53GlobalResolverErrorInternalServerException,
      route53GlobalResolverErrorThrottlingException,
      route53GlobalResolverErrorValidationException,
    ],
  }) as const;

const listDNSViewsOperation = () =>
  ({
    name: "ListDNSViews",
    method: "GET",
    path: "/dns-views/resolver/:globalResolverId",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListDNSViewsInput.mapFields(pick(["globalResolverId"])),
      query: ListDNSViewsInput.mapFields(
        pick(["maxResults", "nextToken"]),
      ).pipe(
        encodeKeys({
          maxResults: "max_results",
          nextToken: "next_token",
        }),
      ),
    },
    input: ListDNSViewsInput,
    output: ListDNSViewsResponseContent,
    errors: [
      route53GlobalResolverErrorAccessDeniedException,
      route53GlobalResolverErrorInternalServerException,
      route53GlobalResolverErrorResourceNotFoundException,
      route53GlobalResolverErrorThrottlingException,
      route53GlobalResolverErrorValidationException,
    ],
  }) as const;

const listFirewallDomainListsOperation = () =>
  ({
    name: "ListFirewallDomainLists",
    method: "GET",
    path: "/firewall-domain-lists",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListFirewallDomainListsInput.mapFields(
        pick(["maxResults", "nextToken", "globalResolverId"]),
      ).pipe(
        encodeKeys({
          maxResults: "max_results",
          nextToken: "next_token",
          globalResolverId: "global_resolver_id",
        }),
      ),
    },
    input: ListFirewallDomainListsInput,
    output: ListFirewallDomainListsResponseContent,
    errors: [
      route53GlobalResolverErrorAccessDeniedException,
      route53GlobalResolverErrorInternalServerException,
      route53GlobalResolverErrorResourceNotFoundException,
      route53GlobalResolverErrorThrottlingException,
      route53GlobalResolverErrorValidationException,
    ],
  }) as const;

const listFirewallDomainsOperation = () =>
  ({
    name: "ListFirewallDomains",
    method: "GET",
    path: "/firewall-domain-lists/:firewallDomainListId/domains",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListFirewallDomainsInput.mapFields(
        pick(["firewallDomainListId"]),
      ),
      query: ListFirewallDomainsInput.mapFields(
        pick(["maxResults", "nextToken"]),
      ).pipe(
        encodeKeys({
          maxResults: "max_results",
          nextToken: "next_token",
        }),
      ),
    },
    input: ListFirewallDomainsInput,
    output: ListFirewallDomainsResponseContent,
    errors: [
      route53GlobalResolverErrorAccessDeniedException,
      route53GlobalResolverErrorInternalServerException,
      route53GlobalResolverErrorResourceNotFoundException,
      route53GlobalResolverErrorThrottlingException,
      route53GlobalResolverErrorValidationException,
    ],
  }) as const;

const listFirewallRulesOperation = () =>
  ({
    name: "ListFirewallRules",
    method: "GET",
    path: "/firewall-rules",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: awsHttpQueryParams(
        ListFirewallRulesInput.mapFields(pick(["filters"])),
        "filters",
        ListFirewallRulesInput.mapFields(
          pick(["maxResults", "nextToken", "dnsViewId"]),
        ).pipe(
          encodeKeys({
            maxResults: "max_results",
            nextToken: "next_token",
            dnsViewId: "dnsview_id",
          }),
        ),
      ),
    },
    input: ListFirewallRulesInput,
    output: ListFirewallRulesResponseContent,
    errors: [
      route53GlobalResolverErrorAccessDeniedException,
      route53GlobalResolverErrorInternalServerException,
      route53GlobalResolverErrorResourceNotFoundException,
      route53GlobalResolverErrorThrottlingException,
      route53GlobalResolverErrorValidationException,
    ],
  }) as const;

const listGlobalResolversOperation = () =>
  ({
    name: "ListGlobalResolvers",
    method: "GET",
    path: "/global-resolver",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListGlobalResolversInput.mapFields(
        pick(["maxResults", "nextToken"]),
      ).pipe(
        encodeKeys({
          maxResults: "max_results",
          nextToken: "next_token",
        }),
      ),
    },
    input: ListGlobalResolversInput,
    output: ListGlobalResolversResponseContent,
    errors: [
      route53GlobalResolverErrorAccessDeniedException,
      route53GlobalResolverErrorInternalServerException,
      route53GlobalResolverErrorThrottlingException,
      route53GlobalResolverErrorValidationException,
    ],
  }) as const;

const listHostedZoneAssociationsOperation = () =>
  ({
    name: "ListHostedZoneAssociations",
    method: "GET",
    path: "/hosted-zone-associations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListHostedZoneAssociationsInput.mapFields(
        pick(["maxResults", "nextToken", "resourceArn"]),
      ).pipe(
        encodeKeys({
          maxResults: "max_results",
          nextToken: "next_token",
        }),
      ),
    },
    input: ListHostedZoneAssociationsInput,
    output: ListHostedZoneAssociationsResponseContent,
    errors: [
      route53GlobalResolverErrorAccessDeniedException,
      route53GlobalResolverErrorInternalServerException,
      route53GlobalResolverErrorResourceNotFoundException,
      route53GlobalResolverErrorThrottlingException,
      route53GlobalResolverErrorValidationException,
    ],
  }) as const;

const listManagedFirewallDomainListsOperation = () =>
  ({
    name: "ListManagedFirewallDomainLists",
    method: "GET",
    path: "/list-managed-firewall-domain-lists/:managedFirewallDomainListType",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListManagedFirewallDomainListsInput.mapFields(
        pick(["managedFirewallDomainListType"]),
      ),
      query: ListManagedFirewallDomainListsInput.mapFields(
        pick(["maxResults", "nextToken"]),
      ).pipe(
        encodeKeys({
          maxResults: "max_results",
          nextToken: "next_token",
        }),
      ),
    },
    input: ListManagedFirewallDomainListsInput,
    output: ListManagedFirewallDomainListsResponseContent,
    errors: [
      route53GlobalResolverErrorAccessDeniedException,
      route53GlobalResolverErrorInternalServerException,
      route53GlobalResolverErrorThrottlingException,
      route53GlobalResolverErrorValidationException,
    ],
  }) as const;

const listSharedDNSViewsOperation = () =>
  ({
    name: "ListSharedDNSViews",
    method: "GET",
    path: "/shared-dns-views",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListSharedDNSViewsInput.mapFields(
        pick(["maxResults", "nextToken"]),
      ).pipe(
        encodeKeys({
          maxResults: "max_results",
          nextToken: "next_token",
        }),
      ),
    },
    input: ListSharedDNSViewsInput,
    output: ListSharedDNSViewsResponseContent,
    errors: [
      route53GlobalResolverErrorAccessDeniedException,
      route53GlobalResolverErrorInternalServerException,
      route53GlobalResolverErrorThrottlingException,
      route53GlobalResolverErrorValidationException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/get-all-tags",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListTagsForResourceRequest.mapFields(pick(["resourceArn"])),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponseContent,
    errors: [
      route53GlobalResolverErrorAccessDeniedException,
      route53GlobalResolverErrorInternalServerException,
      route53GlobalResolverErrorResourceNotFoundException,
      route53GlobalResolverErrorThrottlingException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tag-resource",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: TagResourceRequest.mapFields(pick(["resourceArn", "tags"])),
    },
    input: TagResourceRequest,
    output: Empty(200),
    errors: [
      route53GlobalResolverErrorAccessDeniedException,
      route53GlobalResolverErrorInternalServerException,
      route53GlobalResolverErrorResourceNotFoundException,
      route53GlobalResolverErrorServiceQuotaExceededException,
      route53GlobalResolverErrorThrottlingException,
      route53GlobalResolverErrorValidationException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/untag-resource",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: UntagResourceRequest.mapFields(pick(["tagKeys", "resourceArn"])),
    },
    input: UntagResourceRequest,
    output: Empty(200),
    errors: [
      route53GlobalResolverErrorAccessDeniedException,
      route53GlobalResolverErrorInternalServerException,
      route53GlobalResolverErrorResourceNotFoundException,
      route53GlobalResolverErrorThrottlingException,
      route53GlobalResolverErrorValidationException,
    ],
  }) as const;

const updateAccessSourceOperation = () =>
  ({
    name: "UpdateAccessSource",
    method: "PATCH",
    path: "/access-sources/:accessSourceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateAccessSourceInput.mapFields(pick(["accessSourceId"])),
      payload: UpdateAccessSourceInput.mapFields(
        pick(["protocol", "dnsViewId", "name", "cidr", "ipAddressType"]),
      ),
    },
    input: UpdateAccessSourceInput,
    output: UpdateAccessSourceResponseContent,
    errors: [
      route53GlobalResolverErrorAccessDeniedException,
      route53GlobalResolverErrorConflictException,
      route53GlobalResolverErrorInternalServerException,
      route53GlobalResolverErrorResourceNotFoundException,
      route53GlobalResolverErrorServiceQuotaExceededException,
      route53GlobalResolverErrorThrottlingException,
      route53GlobalResolverErrorValidationException,
    ],
  }) as const;

const updateAccessTokenOperation = () =>
  ({
    name: "UpdateAccessToken",
    method: "PATCH",
    path: "/tokens/:accessTokenId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateAccessTokenInput.mapFields(pick(["accessTokenId"])),
      payload: UpdateAccessTokenInput.mapFields(pick(["name"])),
    },
    input: UpdateAccessTokenInput,
    output: UpdateAccessTokenResponseContent,
    errors: [
      route53GlobalResolverErrorAccessDeniedException,
      route53GlobalResolverErrorConflictException,
      route53GlobalResolverErrorInternalServerException,
      route53GlobalResolverErrorResourceNotFoundException,
      route53GlobalResolverErrorServiceQuotaExceededException,
      route53GlobalResolverErrorThrottlingException,
      route53GlobalResolverErrorValidationException,
    ],
  }) as const;

const updateCoreNetworkEndpointOperation = () =>
  ({
    name: "UpdateCoreNetworkEndpoint",
    method: "PATCH",
    path: "/core-network-endpoints/:coreNetworkEndpointId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateCoreNetworkEndpointInput.mapFields(
        pick(["coreNetworkEndpointId"]),
      ),
      payload: UpdateCoreNetworkEndpointInput.mapFields(
        pick(["updateIpAddresses", "name"]),
      ),
    },
    input: UpdateCoreNetworkEndpointInput,
    output: UpdateCoreNetworkEndpointResponseContent,
    errors: [
      route53GlobalResolverErrorAccessDeniedException,
      route53GlobalResolverErrorConflictException,
      route53GlobalResolverErrorInternalServerException,
      route53GlobalResolverErrorResourceNotFoundException,
      route53GlobalResolverErrorServiceQuotaExceededException,
      route53GlobalResolverErrorThrottlingException,
      route53GlobalResolverErrorValidationException,
    ],
  }) as const;

const updateDNSViewOperation = () =>
  ({
    name: "UpdateDNSView",
    method: "PATCH",
    path: "/dns-views/:dnsViewId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateDNSViewInput.mapFields(pick(["dnsViewId"])),
      payload: UpdateDNSViewInput.mapFields(
        pick([
          "dnssecValidation",
          "firewallRulesFailOpen",
          "ednsClientSubnet",
          "name",
          "description",
        ]),
      ),
    },
    input: UpdateDNSViewInput,
    output: UpdateDNSViewResponseContent,
    errors: [
      route53GlobalResolverErrorAccessDeniedException,
      route53GlobalResolverErrorConflictException,
      route53GlobalResolverErrorInternalServerException,
      route53GlobalResolverErrorResourceNotFoundException,
      route53GlobalResolverErrorServiceQuotaExceededException,
      route53GlobalResolverErrorThrottlingException,
      route53GlobalResolverErrorValidationException,
    ],
  }) as const;

const updateFirewallDomainsOperation = () =>
  ({
    name: "UpdateFirewallDomains",
    method: "PATCH",
    path: "/firewall-domain-lists/:firewallDomainListId/domains",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateFirewallDomainsInput.mapFields(
        pick(["firewallDomainListId"]),
      ),
      payload: UpdateFirewallDomainsInput.mapFields(
        pick(["domains", "operation"]),
      ),
    },
    input: UpdateFirewallDomainsInput,
    output: UpdateFirewallDomainsResponseContent,
    errors: [
      route53GlobalResolverErrorAccessDeniedException,
      route53GlobalResolverErrorConflictException,
      route53GlobalResolverErrorInternalServerException,
      route53GlobalResolverErrorResourceNotFoundException,
      route53GlobalResolverErrorServiceQuotaExceededException,
      route53GlobalResolverErrorThrottlingException,
      route53GlobalResolverErrorValidationException,
    ],
  }) as const;

const updateFirewallRuleOperation = () =>
  ({
    name: "UpdateFirewallRule",
    method: "PATCH",
    path: "/firewall-rules/:firewallRuleId",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateFirewallRuleInput.mapFields(pick(["firewallRuleId"])),
      payload: UpdateFirewallRuleInput.mapFields(
        pick([
          "blockOverrideDnsType",
          "dnsAdvancedProtection",
          "clientToken",
          "confidenceThreshold",
          "blockOverrideTtl",
          "blockResponse",
          "name",
          "action",
          "description",
          "blockOverrideDomain",
          "priority",
        ]),
      ),
    },
    input: UpdateFirewallRuleInput,
    output: UpdateFirewallRuleResponseContent,
    errors: [
      route53GlobalResolverErrorAccessDeniedException,
      route53GlobalResolverErrorConflictException,
      route53GlobalResolverErrorInternalServerException,
      route53GlobalResolverErrorResourceNotFoundException,
      route53GlobalResolverErrorServiceQuotaExceededException,
      route53GlobalResolverErrorThrottlingException,
      route53GlobalResolverErrorValidationException,
    ],
  }) as const;

const updateGlobalResolverOperation = () =>
  ({
    name: "UpdateGlobalResolver",
    method: "PATCH",
    path: "/global-resolver/:globalResolverId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateGlobalResolverInput.mapFields(pick(["globalResolverId"])),
      payload: UpdateGlobalResolverInput.mapFields(
        pick([
          "regions",
          "name",
          "observabilityRegion",
          "description",
          "publicIpStatus",
          "ipAddressType",
        ]),
      ),
    },
    input: UpdateGlobalResolverInput,
    output: UpdateGlobalResolverResponseContent,
    errors: [
      route53GlobalResolverErrorAccessDeniedException,
      route53GlobalResolverErrorConflictException,
      route53GlobalResolverErrorInternalServerException,
      route53GlobalResolverErrorResourceNotFoundException,
      route53GlobalResolverErrorServiceQuotaExceededException,
      route53GlobalResolverErrorThrottlingException,
      route53GlobalResolverErrorValidationException,
    ],
  }) as const;

const updateHostedZoneAssociationOperation = () =>
  ({
    name: "UpdateHostedZoneAssociation",
    method: "PATCH",
    path: "/hosted-zone-associations/:hostedZoneAssociationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateHostedZoneAssociationInput.mapFields(
        pick(["hostedZoneAssociationId"]),
      ),
      payload: UpdateHostedZoneAssociationInput.mapFields(pick(["name"])),
    },
    input: UpdateHostedZoneAssociationInput,
    output: UpdateHostedZoneAssociationResponseContent,
    errors: [
      route53GlobalResolverErrorAccessDeniedException,
      route53GlobalResolverErrorConflictException,
      route53GlobalResolverErrorInternalServerException,
      route53GlobalResolverErrorResourceNotFoundException,
      route53GlobalResolverErrorServiceQuotaExceededException,
      route53GlobalResolverErrorThrottlingException,
      route53GlobalResolverErrorValidationException,
    ],
  }) as const;

/** Associates a Route 53 private hosted zone with a Route 53 Global Resolver resource. This allows the resolver to resolve DNS queries for the private hosted zone from anywhere globally. */
export const makeAssociateHostedZone = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(
      associateHostedZoneOperation(),
    ),
  );

/** Creates multiple DNS firewall rules in a single operation. This is more efficient than creating rules individually when you need to set up multiple rules at once. */
export const makeBatchCreateFirewallRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(
      batchCreateFirewallRuleOperation(),
    ),
  );

/** Deletes multiple DNS firewall rules in a single operation. This is more efficient than deleting rules individually. */
export const makeBatchDeleteFirewallRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(
      batchDeleteFirewallRuleOperation(),
    ),
  );

/** Updates multiple DNS firewall rules in a single operation. This is more efficient than updating rules individually. */
export const makeBatchUpdateFirewallRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(
      batchUpdateFirewallRuleOperation(),
    ),
  );

/** Creates an access source for a DNS view. Access sources define IP addresses or CIDR ranges that are allowed to send DNS queries to the Route 53 Global Resolver, along with the permitted DNS protocols. */
export const makeCreateAccessSource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(
      createAccessSourceOperation(),
    ),
  );

/** Creates an access token for a DNS view. Access tokens provide token-based authentication for DNS-over-HTTPS (DoH) and DNS-over-TLS (DoT) connections to the Route 53 Global Resolver. */
export const makeCreateAccessToken = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(
      createAccessTokenOperation(),
    ),
  );

/** Creates a core network endpoint, which enables DNS resolution for Amazon Web Services Cloud WAN core network segments. The endpoint connects a Route 53 Global Resolver to an Amazon Web Services Cloud WAN core network so that resources attached to the core network can send DNS queries to the resolver. */
export const makeCreateCoreNetworkEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(
      createCoreNetworkEndpointOperation(),
    ),
  );

/** Creates a DNS view within a Route 53 Global Resolver. A DNS view models end users, user groups, networks, and devices, and serves as a parent resource that holds configurations controlling access, authorization, DNS firewall rules, and forwarding rules. */
export const makeCreateDNSView = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(createDNSViewOperation()),
  );

/** Creates a firewall domain list. Domain lists are reusable sets of domain specifications that you use in DNS firewall rules to allow, block, or alert on DNS queries to specific domains. */
export const makeCreateFirewallDomainList = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(
      createFirewallDomainListOperation(),
    ),
  );

/** Creates a DNS firewall rule. Firewall rules define actions (ALLOW, BLOCK, or ALERT) to take on DNS queries that match specified domain lists, managed domain lists, or advanced threat protections. */
export const makeCreateFirewallRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(
      createFirewallRuleOperation(),
    ),
  );

/** Creates a new Route 53 Global Resolver instance. A Route 53 Global Resolver is a global, internet-accessible DNS resolver that provides secure DNS resolution for both public and private domains through global anycast IP addresses. */
export const makeCreateGlobalResolver = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(
      createGlobalResolverOperation(),
    ),
  );

/** Deletes an access source. This operation cannot be undone. */
export const makeDeleteAccessSource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(
      deleteAccessSourceOperation(),
    ),
  );

/** Deletes an access token. This operation cannot be undone. */
export const makeDeleteAccessToken = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(
      deleteAccessTokenOperation(),
    ),
  );

/** Deletes a core network endpoint. This operation cannot be undone. */
export const makeDeleteCoreNetworkEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(
      deleteCoreNetworkEndpointOperation(),
    ),
  );

/** Deletes a DNS view. This operation cannot be undone. */
export const makeDeleteDNSView = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(deleteDNSViewOperation()),
  );

/** Deletes a firewall domain list. This operation cannot be undone. */
export const makeDeleteFirewallDomainList = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(
      deleteFirewallDomainListOperation(),
    ),
  );

/** Deletes a DNS firewall rule. This operation cannot be undone. */
export const makeDeleteFirewallRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(
      deleteFirewallRuleOperation(),
    ),
  );

/** Deletes a Route 53 Global Resolver instance. This operation cannot be undone. All associated DNS views, access sources, tokens, and firewall rules are also deleted. */
export const makeDeleteGlobalResolver = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(
      deleteGlobalResolverOperation(),
    ),
  );

/** Disables a DNS view, preventing it from serving DNS queries. */
export const makeDisableDNSView = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(disableDNSViewOperation()),
  );

/** Disassociates a Route 53 private hosted zone from a Route 53 Global Resolver resource. */
export const makeDisassociateHostedZone = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(
      disassociateHostedZoneOperation(),
    ),
  );

/** Enables a disabled DNS view, allowing it to serve DNS queries again. */
export const makeEnableDNSView = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(enableDNSViewOperation()),
  );

/** Retrieves information about an access source. */
export const makeGetAccessSource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(getAccessSourceOperation()),
  );

/** Retrieves information about an access token. */
export const makeGetAccessToken = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(getAccessTokenOperation()),
  );

/** Retrieves information about a core network endpoint. */
export const makeGetCoreNetworkEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(
      getCoreNetworkEndpointOperation(),
    ),
  );

/** Retrieves information about a DNS view. */
export const makeGetDNSView = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(getDNSViewOperation()),
  );

/** Retrieves information about a firewall domain list. */
export const makeGetFirewallDomainList = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(
      getFirewallDomainListOperation(),
    ),
  );

/** Retrieves information about a DNS firewall rule. */
export const makeGetFirewallRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(getFirewallRuleOperation()),
  );

/** Retrieves information about a Route 53 Global Resolver instance. */
export const makeGetGlobalResolver = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(
      getGlobalResolverOperation(),
    ),
  );

/** Retrieves information about a hosted zone association. */
export const makeGetHostedZoneAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(
      getHostedZoneAssociationOperation(),
    ),
  );

/** Retrieves information about an Amazon Web Services-managed firewall domain list. Managed domain lists contain domains associated with malicious activity, content categories, or specific threats. */
export const makeGetManagedFirewallDomainList = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(
      getManagedFirewallDomainListOperation(),
    ),
  );

/** Imports a list of domains from an Amazon S3 file into a firewall domain list. The file should contain one domain per line. */
export const makeImportFirewallDomains = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(
      importFirewallDomainsOperation(),
    ),
  );

/** Lists all access sources with pagination support. This call returns one page. Use listAccessSourcesPages to read subsequent pages. */
export const makeListAccessSources = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(
      listAccessSourcesOperation(),
    ),
  );

/** Lists all access tokens for a DNS view with pagination support. This call returns one page. Use listAccessTokensPages to read subsequent pages. */
export const makeListAccessTokens = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(
      listAccessTokensOperation(),
    ),
  );

/** Lists the core network endpoints in your Amazon Web Services account, with pagination support. This call returns one page. Use listCoreNetworkEndpointsPages to read subsequent pages. */
export const makeListCoreNetworkEndpoints = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(
      listCoreNetworkEndpointsOperation(),
    ),
  );

/** Lists all DNS views for a Route 53 Global Resolver with pagination support. This call returns one page. Use listDNSViewsPages to read subsequent pages. */
export const makeListDNSViews = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(listDNSViewsOperation()),
  );

/** Lists all firewall domain lists for a Route 53 Global Resolver with pagination support. This call returns one page. Use listFirewallDomainListsPages to read subsequent pages. */
export const makeListFirewallDomainLists = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(
      listFirewallDomainListsOperation(),
    ),
  );

/** Lists all the domains in DNS Firewall domain list you have created. This call returns one page. Use listFirewallDomainsPages to read subsequent pages. */
export const makeListFirewallDomains = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(
      listFirewallDomainsOperation(),
    ),
  );

/** Lists all DNS firewall rules for a DNS view with pagination support. This call returns one page. Use listFirewallRulesPages to read subsequent pages. */
export const makeListFirewallRules = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(
      listFirewallRulesOperation(),
    ),
  );

/** Lists all Route 53 Global Resolver instances in your account with pagination support. This call returns one page. Use listGlobalResolversPages to read subsequent pages. */
export const makeListGlobalResolvers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(
      listGlobalResolversOperation(),
    ),
  );

/** Lists hosted zone associations with pagination support. Specify a DNS view through the resourceArn parameter to list the hosted zone associations for that DNS view, or omit it to list all hosted zone associations in your Amazon Web Services account. This call returns one page. Use listHostedZoneAssociationsPages to read subsequent pages. */
export const makeListHostedZoneAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(
      listHostedZoneAssociationsOperation(),
    ),
  );

/** Returns a paginated list of the Amazon Web Services Managed DNS Lists and the categories for DNS Firewall. The categories are either THREAT or CONTENT. This call returns one page. Use listManagedFirewallDomainListsPages to read subsequent pages. */
export const makeListManagedFirewallDomainLists = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(
      listManagedFirewallDomainListsOperation(),
    ),
  );

/** Lists the DNS views that have been shared with your Amazon Web Services account through Amazon Web Services Resource Access Manager (Amazon Web Services RAM), with pagination support. This call returns one page. Use listSharedDNSViewsPages to read subsequent pages. */
export const makeListSharedDNSViews = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(
      listSharedDNSViewsOperation(),
    ),
  );

/** Lists the tags associated with a Route 53 Global Resolver resource. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(
      listTagsForResourceOperation(),
    ),
  );

/** Adds or updates tags for a Route 53 Global Resolver resource. Tags are key-value pairs that help you organize and identify your resources. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(tagResourceOperation()),
  );

/** Removes tags from a Route 53 Global Resolver resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(untagResourceOperation()),
  );

/** Updates the configuration of an access source. */
export const makeUpdateAccessSource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(
      updateAccessSourceOperation(),
    ),
  );

/** Updates the configuration of an access token. */
export const makeUpdateAccessToken = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(
      updateAccessTokenOperation(),
    ),
  );

/** Updates the configuration of a core network endpoint. You can change the name and modify the IP addresses that the endpoint uses for DNS resolution. */
export const makeUpdateCoreNetworkEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(
      updateCoreNetworkEndpointOperation(),
    ),
  );

/** Updates the configuration of a DNS view. */
export const makeUpdateDNSView = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(updateDNSViewOperation()),
  );

/** Updates a DNS Firewall domain list from an array of specified domains. */
export const makeUpdateFirewallDomains = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(
      updateFirewallDomainsOperation(),
    ),
  );

/** Updates the configuration of a DNS firewall rule. */
export const makeUpdateFirewallRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(
      updateFirewallRuleOperation(),
    ),
  );

/** Updates the configuration of a Route 53 Global Resolver instance. You can modify the name, description, and observability Region. */
export const makeUpdateGlobalResolver = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(
      updateGlobalResolverOperation(),
    ),
  );

/** Updates the configuration of a hosted zone association. */
export const makeUpdateHostedZoneAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(
      updateHostedZoneAssociationOperation(),
    ),
  );

/** The makeRoute53GlobalResolverClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeRoute53GlobalResolverClient = /* @__PURE__ */ map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(route53GlobalResolverService);
    const bindOperationPages = aws.bindOperationPages(
      route53GlobalResolverService,
    );
    const listAccessSourcesOperationDefinition = listAccessSourcesOperation();
    const listAccessTokensOperationDefinition = listAccessTokensOperation();
    const listCoreNetworkEndpointsOperationDefinition =
      listCoreNetworkEndpointsOperation();
    const listDNSViewsOperationDefinition = listDNSViewsOperation();
    const listFirewallDomainListsOperationDefinition =
      listFirewallDomainListsOperation();
    const listFirewallDomainsOperationDefinition =
      listFirewallDomainsOperation();
    const listFirewallRulesOperationDefinition = listFirewallRulesOperation();
    const listGlobalResolversOperationDefinition =
      listGlobalResolversOperation();
    const listHostedZoneAssociationsOperationDefinition =
      listHostedZoneAssociationsOperation();
    const listManagedFirewallDomainListsOperationDefinition =
      listManagedFirewallDomainListsOperation();
    const listSharedDNSViewsOperationDefinition = listSharedDNSViewsOperation();
    return {
      /** Associates a Route 53 private hosted zone with a Route 53 Global Resolver resource. This allows the resolver to resolve DNS queries for the private hosted zone from anywhere globally. */
      associateHostedZone: bindOperation(associateHostedZoneOperation()),
      /** Creates multiple DNS firewall rules in a single operation. This is more efficient than creating rules individually when you need to set up multiple rules at once. */
      batchCreateFirewallRule: bindOperation(
        batchCreateFirewallRuleOperation(),
      ),
      /** Deletes multiple DNS firewall rules in a single operation. This is more efficient than deleting rules individually. */
      batchDeleteFirewallRule: bindOperation(
        batchDeleteFirewallRuleOperation(),
      ),
      /** Updates multiple DNS firewall rules in a single operation. This is more efficient than updating rules individually. */
      batchUpdateFirewallRule: bindOperation(
        batchUpdateFirewallRuleOperation(),
      ),
      /** Creates an access source for a DNS view. Access sources define IP addresses or CIDR ranges that are allowed to send DNS queries to the Route 53 Global Resolver, along with the permitted DNS protocols. */
      createAccessSource: bindOperation(createAccessSourceOperation()),
      /** Creates an access token for a DNS view. Access tokens provide token-based authentication for DNS-over-HTTPS (DoH) and DNS-over-TLS (DoT) connections to the Route 53 Global Resolver. */
      createAccessToken: bindOperation(createAccessTokenOperation()),
      /** Creates a core network endpoint, which enables DNS resolution for Amazon Web Services Cloud WAN core network segments. The endpoint connects a Route 53 Global Resolver to an Amazon Web Services Cloud WAN core network so that resources attached to the core network can send DNS queries to the resolver. */
      createCoreNetworkEndpoint: bindOperation(
        createCoreNetworkEndpointOperation(),
      ),
      /** Creates a DNS view within a Route 53 Global Resolver. A DNS view models end users, user groups, networks, and devices, and serves as a parent resource that holds configurations controlling access, authorization, DNS firewall rules, and forwarding rules. */
      createDNSView: bindOperation(createDNSViewOperation()),
      /** Creates a firewall domain list. Domain lists are reusable sets of domain specifications that you use in DNS firewall rules to allow, block, or alert on DNS queries to specific domains. */
      createFirewallDomainList: bindOperation(
        createFirewallDomainListOperation(),
      ),
      /** Creates a DNS firewall rule. Firewall rules define actions (ALLOW, BLOCK, or ALERT) to take on DNS queries that match specified domain lists, managed domain lists, or advanced threat protections. */
      createFirewallRule: bindOperation(createFirewallRuleOperation()),
      /** Creates a new Route 53 Global Resolver instance. A Route 53 Global Resolver is a global, internet-accessible DNS resolver that provides secure DNS resolution for both public and private domains through global anycast IP addresses. */
      createGlobalResolver: bindOperation(createGlobalResolverOperation()),
      /** Deletes an access source. This operation cannot be undone. */
      deleteAccessSource: bindOperation(deleteAccessSourceOperation()),
      /** Deletes an access token. This operation cannot be undone. */
      deleteAccessToken: bindOperation(deleteAccessTokenOperation()),
      /** Deletes a core network endpoint. This operation cannot be undone. */
      deleteCoreNetworkEndpoint: bindOperation(
        deleteCoreNetworkEndpointOperation(),
      ),
      /** Deletes a DNS view. This operation cannot be undone. */
      deleteDNSView: bindOperation(deleteDNSViewOperation()),
      /** Deletes a firewall domain list. This operation cannot be undone. */
      deleteFirewallDomainList: bindOperation(
        deleteFirewallDomainListOperation(),
      ),
      /** Deletes a DNS firewall rule. This operation cannot be undone. */
      deleteFirewallRule: bindOperation(deleteFirewallRuleOperation()),
      /** Deletes a Route 53 Global Resolver instance. This operation cannot be undone. All associated DNS views, access sources, tokens, and firewall rules are also deleted. */
      deleteGlobalResolver: bindOperation(deleteGlobalResolverOperation()),
      /** Disables a DNS view, preventing it from serving DNS queries. */
      disableDNSView: bindOperation(disableDNSViewOperation()),
      /** Disassociates a Route 53 private hosted zone from a Route 53 Global Resolver resource. */
      disassociateHostedZone: bindOperation(disassociateHostedZoneOperation()),
      /** Enables a disabled DNS view, allowing it to serve DNS queries again. */
      enableDNSView: bindOperation(enableDNSViewOperation()),
      /** Retrieves information about an access source. */
      getAccessSource: bindOperation(getAccessSourceOperation()),
      /** Retrieves information about an access token. */
      getAccessToken: bindOperation(getAccessTokenOperation()),
      /** Retrieves information about a core network endpoint. */
      getCoreNetworkEndpoint: bindOperation(getCoreNetworkEndpointOperation()),
      /** Retrieves information about a DNS view. */
      getDNSView: bindOperation(getDNSViewOperation()),
      /** Retrieves information about a firewall domain list. */
      getFirewallDomainList: bindOperation(getFirewallDomainListOperation()),
      /** Retrieves information about a DNS firewall rule. */
      getFirewallRule: bindOperation(getFirewallRuleOperation()),
      /** Retrieves information about a Route 53 Global Resolver instance. */
      getGlobalResolver: bindOperation(getGlobalResolverOperation()),
      /** Retrieves information about a hosted zone association. */
      getHostedZoneAssociation: bindOperation(
        getHostedZoneAssociationOperation(),
      ),
      /** Retrieves information about an Amazon Web Services-managed firewall domain list. Managed domain lists contain domains associated with malicious activity, content categories, or specific threats. */
      getManagedFirewallDomainList: bindOperation(
        getManagedFirewallDomainListOperation(),
      ),
      /** Imports a list of domains from an Amazon S3 file into a firewall domain list. The file should contain one domain per line. */
      importFirewallDomains: bindOperation(importFirewallDomainsOperation()),
      /** Lists all access sources with pagination support. This call returns one page. Use listAccessSourcesPages to read subsequent pages. */
      listAccessSources: bindOperation(listAccessSourcesOperationDefinition),
      /** Lists all access tokens for a DNS view with pagination support. This call returns one page. Use listAccessTokensPages to read subsequent pages. */
      listAccessTokens: bindOperation(listAccessTokensOperationDefinition),
      /** Lists the core network endpoints in your Amazon Web Services account, with pagination support. This call returns one page. Use listCoreNetworkEndpointsPages to read subsequent pages. */
      listCoreNetworkEndpoints: bindOperation(
        listCoreNetworkEndpointsOperationDefinition,
      ),
      /** Lists all DNS views for a Route 53 Global Resolver with pagination support. This call returns one page. Use listDNSViewsPages to read subsequent pages. */
      listDNSViews: bindOperation(listDNSViewsOperationDefinition),
      /** Lists all firewall domain lists for a Route 53 Global Resolver with pagination support. This call returns one page. Use listFirewallDomainListsPages to read subsequent pages. */
      listFirewallDomainLists: bindOperation(
        listFirewallDomainListsOperationDefinition,
      ),
      /** Lists all the domains in DNS Firewall domain list you have created. This call returns one page. Use listFirewallDomainsPages to read subsequent pages. */
      listFirewallDomains: bindOperation(
        listFirewallDomainsOperationDefinition,
      ),
      /** Lists all DNS firewall rules for a DNS view with pagination support. This call returns one page. Use listFirewallRulesPages to read subsequent pages. */
      listFirewallRules: bindOperation(listFirewallRulesOperationDefinition),
      /** Lists all Route 53 Global Resolver instances in your account with pagination support. This call returns one page. Use listGlobalResolversPages to read subsequent pages. */
      listGlobalResolvers: bindOperation(
        listGlobalResolversOperationDefinition,
      ),
      /** Lists hosted zone associations with pagination support. Specify a DNS view through the resourceArn parameter to list the hosted zone associations for that DNS view, or omit it to list all hosted zone associations in your Amazon Web Services account. This call returns one page. Use listHostedZoneAssociationsPages to read subsequent pages. */
      listHostedZoneAssociations: bindOperation(
        listHostedZoneAssociationsOperationDefinition,
      ),
      /** Returns a paginated list of the Amazon Web Services Managed DNS Lists and the categories for DNS Firewall. The categories are either THREAT or CONTENT. This call returns one page. Use listManagedFirewallDomainListsPages to read subsequent pages. */
      listManagedFirewallDomainLists: bindOperation(
        listManagedFirewallDomainListsOperationDefinition,
      ),
      /** Lists the DNS views that have been shared with your Amazon Web Services account through Amazon Web Services Resource Access Manager (Amazon Web Services RAM), with pagination support. This call returns one page. Use listSharedDNSViewsPages to read subsequent pages. */
      listSharedDNSViews: bindOperation(listSharedDNSViewsOperationDefinition),
      /** Lists the tags associated with a Route 53 Global Resolver resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Adds or updates tags for a Route 53 Global Resolver resource. Tags are key-value pairs that help you organize and identify your resources. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes tags from a Route 53 Global Resolver resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates the configuration of an access source. */
      updateAccessSource: bindOperation(updateAccessSourceOperation()),
      /** Updates the configuration of an access token. */
      updateAccessToken: bindOperation(updateAccessTokenOperation()),
      /** Updates the configuration of a core network endpoint. You can change the name and modify the IP addresses that the endpoint uses for DNS resolution. */
      updateCoreNetworkEndpoint: bindOperation(
        updateCoreNetworkEndpointOperation(),
      ),
      /** Updates the configuration of a DNS view. */
      updateDNSView: bindOperation(updateDNSViewOperation()),
      /** Updates a DNS Firewall domain list from an array of specified domains. */
      updateFirewallDomains: bindOperation(updateFirewallDomainsOperation()),
      /** Updates the configuration of a DNS firewall rule. */
      updateFirewallRule: bindOperation(updateFirewallRuleOperation()),
      /** Updates the configuration of a Route 53 Global Resolver instance. You can modify the name, description, and observability Region. */
      updateGlobalResolver: bindOperation(updateGlobalResolverOperation()),
      /** Updates the configuration of a hosted zone association. */
      updateHostedZoneAssociation: bindOperation(
        updateHostedZoneAssociationOperation(),
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAccessSourcesPages: bindOperationPages(
        listAccessSourcesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAccessTokensPages: bindOperationPages(
        listAccessTokensOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCoreNetworkEndpointsPages: bindOperationPages(
        listCoreNetworkEndpointsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDNSViewsPages: bindOperationPages(listDNSViewsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listFirewallDomainListsPages: bindOperationPages(
        listFirewallDomainListsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listFirewallDomainsPages: bindOperationPages(
        listFirewallDomainsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listFirewallRulesPages: bindOperationPages(
        listFirewallRulesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listGlobalResolversPages: bindOperationPages(
        listGlobalResolversOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listHostedZoneAssociationsPages: bindOperationPages(
        listHostedZoneAssociationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listManagedFirewallDomainListsPages: bindOperationPages(
        listManagedFirewallDomainListsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSharedDNSViewsPages: bindOperationPages(
        listSharedDNSViewsOperationDefinition,
      ),
    };
  },
);
