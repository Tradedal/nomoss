import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsHttpQueryParams } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { Empty as HttpApiSchema_Empty } from "effect/http-api/HttpApiSchema";
import { encodeKeys as FxSchema_encodeKeys } from "effect/Schema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  AssociateHostedZoneInput as Schemas_AssociateHostedZoneInput,
  AssociateHostedZoneResponseContent as Schemas_AssociateHostedZoneResponseContent,
  BatchCreateFirewallRuleInput as Schemas_BatchCreateFirewallRuleInput,
  BatchCreateFirewallRuleResponseContent as Schemas_BatchCreateFirewallRuleResponseContent,
  BatchDeleteFirewallRuleInput as Schemas_BatchDeleteFirewallRuleInput,
  BatchDeleteFirewallRuleResponseContent as Schemas_BatchDeleteFirewallRuleResponseContent,
  BatchUpdateFirewallRuleInput as Schemas_BatchUpdateFirewallRuleInput,
  BatchUpdateFirewallRuleResponseContent as Schemas_BatchUpdateFirewallRuleResponseContent,
  ConflictException as Schemas_ConflictException,
  CreateAccessSourceInput as Schemas_CreateAccessSourceInput,
  CreateAccessSourceResponseContent as Schemas_CreateAccessSourceResponseContent,
  CreateAccessTokenInput as Schemas_CreateAccessTokenInput,
  CreateAccessTokenResponseContent as Schemas_CreateAccessTokenResponseContent,
  CreateDNSViewInput as Schemas_CreateDNSViewInput,
  CreateDNSViewResponseContent as Schemas_CreateDNSViewResponseContent,
  CreateFirewallDomainListInput as Schemas_CreateFirewallDomainListInput,
  CreateFirewallDomainListResponseContent as Schemas_CreateFirewallDomainListResponseContent,
  CreateFirewallRuleInput as Schemas_CreateFirewallRuleInput,
  CreateFirewallRuleResponseContent as Schemas_CreateFirewallRuleResponseContent,
  CreateGlobalResolverInput as Schemas_CreateGlobalResolverInput,
  CreateGlobalResolverResponseContent as Schemas_CreateGlobalResolverResponseContent,
  DeleteAccessSourceInput as Schemas_DeleteAccessSourceInput,
  DeleteAccessSourceResponseContent as Schemas_DeleteAccessSourceResponseContent,
  DeleteAccessTokenInput as Schemas_DeleteAccessTokenInput,
  DeleteAccessTokenResponseContent as Schemas_DeleteAccessTokenResponseContent,
  DeleteDNSViewInput as Schemas_DeleteDNSViewInput,
  DeleteDNSViewResponseContent as Schemas_DeleteDNSViewResponseContent,
  DeleteFirewallDomainListInput as Schemas_DeleteFirewallDomainListInput,
  DeleteFirewallDomainListResponseContent as Schemas_DeleteFirewallDomainListResponseContent,
  DeleteFirewallRuleInput as Schemas_DeleteFirewallRuleInput,
  DeleteFirewallRuleResponseContent as Schemas_DeleteFirewallRuleResponseContent,
  DeleteGlobalResolverInput as Schemas_DeleteGlobalResolverInput,
  DeleteGlobalResolverResponseContent as Schemas_DeleteGlobalResolverResponseContent,
  DisableDNSViewInput as Schemas_DisableDNSViewInput,
  DisableDNSViewResponseContent as Schemas_DisableDNSViewResponseContent,
  DisassociateHostedZoneInput as Schemas_DisassociateHostedZoneInput,
  DisassociateHostedZoneResponseContent as Schemas_DisassociateHostedZoneResponseContent,
  EnableDNSViewInput as Schemas_EnableDNSViewInput,
  EnableDNSViewResponseContent as Schemas_EnableDNSViewResponseContent,
  GetAccessSourceInput as Schemas_GetAccessSourceInput,
  GetAccessSourceResponseContent as Schemas_GetAccessSourceResponseContent,
  GetAccessTokenInput as Schemas_GetAccessTokenInput,
  GetAccessTokenResponseContent as Schemas_GetAccessTokenResponseContent,
  GetDNSViewInput as Schemas_GetDNSViewInput,
  GetDNSViewResponseContent as Schemas_GetDNSViewResponseContent,
  GetFirewallDomainListInput as Schemas_GetFirewallDomainListInput,
  GetFirewallDomainListResponseContent as Schemas_GetFirewallDomainListResponseContent,
  GetFirewallRuleInput as Schemas_GetFirewallRuleInput,
  GetFirewallRuleResponseContent as Schemas_GetFirewallRuleResponseContent,
  GetGlobalResolverInput as Schemas_GetGlobalResolverInput,
  GetGlobalResolverResponseContent as Schemas_GetGlobalResolverResponseContent,
  GetHostedZoneAssociationInput as Schemas_GetHostedZoneAssociationInput,
  GetHostedZoneAssociationResponseContent as Schemas_GetHostedZoneAssociationResponseContent,
  GetManagedFirewallDomainListInput as Schemas_GetManagedFirewallDomainListInput,
  GetManagedFirewallDomainListResponseContent as Schemas_GetManagedFirewallDomainListResponseContent,
  ImportFirewallDomainsInput as Schemas_ImportFirewallDomainsInput,
  ImportFirewallDomainsResponseContent as Schemas_ImportFirewallDomainsResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListAccessSourcesInput as Schemas_ListAccessSourcesInput,
  ListAccessSourcesResponseContent as Schemas_ListAccessSourcesResponseContent,
  ListAccessTokensInput as Schemas_ListAccessTokensInput,
  ListAccessTokensResponseContent as Schemas_ListAccessTokensResponseContent,
  ListDNSViewsInput as Schemas_ListDNSViewsInput,
  ListDNSViewsResponseContent as Schemas_ListDNSViewsResponseContent,
  ListFirewallDomainListsInput as Schemas_ListFirewallDomainListsInput,
  ListFirewallDomainListsResponseContent as Schemas_ListFirewallDomainListsResponseContent,
  ListFirewallDomainsInput as Schemas_ListFirewallDomainsInput,
  ListFirewallDomainsResponseContent as Schemas_ListFirewallDomainsResponseContent,
  ListFirewallRulesInput as Schemas_ListFirewallRulesInput,
  ListFirewallRulesResponseContent as Schemas_ListFirewallRulesResponseContent,
  ListGlobalResolversInput as Schemas_ListGlobalResolversInput,
  ListGlobalResolversResponseContent as Schemas_ListGlobalResolversResponseContent,
  ListHostedZoneAssociationsInput as Schemas_ListHostedZoneAssociationsInput,
  ListHostedZoneAssociationsResponseContent as Schemas_ListHostedZoneAssociationsResponseContent,
  ListManagedFirewallDomainListsInput as Schemas_ListManagedFirewallDomainListsInput,
  ListManagedFirewallDomainListsResponseContent as Schemas_ListManagedFirewallDomainListsResponseContent,
  ListSharedDNSViewsInput as Schemas_ListSharedDNSViewsInput,
  ListSharedDNSViewsResponseContent as Schemas_ListSharedDNSViewsResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateAccessSourceInput as Schemas_UpdateAccessSourceInput,
  UpdateAccessSourceResponseContent as Schemas_UpdateAccessSourceResponseContent,
  UpdateAccessTokenInput as Schemas_UpdateAccessTokenInput,
  UpdateAccessTokenResponseContent as Schemas_UpdateAccessTokenResponseContent,
  UpdateDNSViewInput as Schemas_UpdateDNSViewInput,
  UpdateDNSViewResponseContent as Schemas_UpdateDNSViewResponseContent,
  UpdateFirewallDomainsInput as Schemas_UpdateFirewallDomainsInput,
  UpdateFirewallDomainsResponseContent as Schemas_UpdateFirewallDomainsResponseContent,
  UpdateFirewallRuleInput as Schemas_UpdateFirewallRuleInput,
  UpdateFirewallRuleResponseContent as Schemas_UpdateFirewallRuleResponseContent,
  UpdateGlobalResolverInput as Schemas_UpdateGlobalResolverInput,
  UpdateGlobalResolverResponseContent as Schemas_UpdateGlobalResolverResponseContent,
  UpdateHostedZoneAssociationInput as Schemas_UpdateHostedZoneAssociationInput,
  UpdateHostedZoneAssociationResponseContent as Schemas_UpdateHostedZoneAssociationResponseContent,
  ValidationException as Schemas_ValidationException,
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
  schema: Schemas_AccessDeniedException,
};

const route53GlobalResolverErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const route53GlobalResolverErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: Schemas_InternalServerException,
};

const route53GlobalResolverErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const route53GlobalResolverErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const route53GlobalResolverErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: Schemas_ThrottlingException,
};

const route53GlobalResolverErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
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
      params: Schemas_AssociateHostedZoneInput.mapFields(
        FxStruct_pick(["hostedZoneId"]),
      ),
      payload: Schemas_AssociateHostedZoneInput.mapFields(
        FxStruct_pick(["name", "resourceArn"]),
      ),
    },
    input: Schemas_AssociateHostedZoneInput,
    output: Schemas_AssociateHostedZoneResponseContent,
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
      payload: Schemas_BatchCreateFirewallRuleInput.mapFields(
        FxStruct_pick(["firewallRules"]),
      ),
    },
    input: Schemas_BatchCreateFirewallRuleInput,
    output: Schemas_BatchCreateFirewallRuleResponseContent,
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
      payload: Schemas_BatchDeleteFirewallRuleInput.mapFields(
        FxStruct_pick(["firewallRules"]),
      ),
    },
    input: Schemas_BatchDeleteFirewallRuleInput,
    output: Schemas_BatchDeleteFirewallRuleResponseContent,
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
      payload: Schemas_BatchUpdateFirewallRuleInput.mapFields(
        FxStruct_pick(["firewallRules"]),
      ),
    },
    input: Schemas_BatchUpdateFirewallRuleInput,
    output: Schemas_BatchUpdateFirewallRuleResponseContent,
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
      payload: Schemas_CreateAccessSourceInput.mapFields(
        FxStruct_pick([
          "protocol",
          "clientToken",
          "name",
          "dnsViewId",
          "cidr",
          "ipAddressType",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateAccessSourceInput,
    output: Schemas_CreateAccessSourceResponseContent,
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
      params: Schemas_CreateAccessTokenInput.mapFields(
        FxStruct_pick(["dnsViewId"]),
      ),
      payload: Schemas_CreateAccessTokenInput.mapFields(
        FxStruct_pick(["clientToken", "name", "expiresAt", "tags"]),
      ),
    },
    input: Schemas_CreateAccessTokenInput,
    output: Schemas_CreateAccessTokenResponseContent,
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
      params: Schemas_CreateDNSViewInput.mapFields(
        FxStruct_pick(["globalResolverId"]),
      ),
      payload: Schemas_CreateDNSViewInput.mapFields(
        FxStruct_pick([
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
    input: Schemas_CreateDNSViewInput,
    output: Schemas_CreateDNSViewResponseContent,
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
      params: Schemas_CreateFirewallDomainListInput.mapFields(
        FxStruct_pick(["globalResolverId"]),
      ),
      payload: Schemas_CreateFirewallDomainListInput.mapFields(
        FxStruct_pick(["clientToken", "name", "description", "tags"]),
      ),
    },
    input: Schemas_CreateFirewallDomainListInput,
    output: Schemas_CreateFirewallDomainListResponseContent,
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
      payload: Schemas_CreateFirewallRuleInput.mapFields(
        FxStruct_pick([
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
    input: Schemas_CreateFirewallRuleInput,
    output: Schemas_CreateFirewallRuleResponseContent,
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
      payload: Schemas_CreateGlobalResolverInput.mapFields(
        FxStruct_pick([
          "regions",
          "clientToken",
          "name",
          "observabilityRegion",
          "description",
          "ipAddressType",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateGlobalResolverInput,
    output: Schemas_CreateGlobalResolverResponseContent,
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
      params: Schemas_DeleteAccessSourceInput.mapFields(
        FxStruct_pick(["accessSourceId"]),
      ),
    },
    input: Schemas_DeleteAccessSourceInput,
    output: Schemas_DeleteAccessSourceResponseContent,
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
      params: Schemas_DeleteAccessTokenInput.mapFields(
        FxStruct_pick(["accessTokenId"]),
      ),
    },
    input: Schemas_DeleteAccessTokenInput,
    output: Schemas_DeleteAccessTokenResponseContent,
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
      params: Schemas_DeleteDNSViewInput.mapFields(
        FxStruct_pick(["dnsViewId"]),
      ),
    },
    input: Schemas_DeleteDNSViewInput,
    output: Schemas_DeleteDNSViewResponseContent,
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
      params: Schemas_DeleteFirewallDomainListInput.mapFields(
        FxStruct_pick(["firewallDomainListId"]),
      ),
    },
    input: Schemas_DeleteFirewallDomainListInput,
    output: Schemas_DeleteFirewallDomainListResponseContent,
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
      params: Schemas_DeleteFirewallRuleInput.mapFields(
        FxStruct_pick(["firewallRuleId"]),
      ),
    },
    input: Schemas_DeleteFirewallRuleInput,
    output: Schemas_DeleteFirewallRuleResponseContent,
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
      params: Schemas_DeleteGlobalResolverInput.mapFields(
        FxStruct_pick(["globalResolverId"]),
      ),
    },
    input: Schemas_DeleteGlobalResolverInput,
    output: Schemas_DeleteGlobalResolverResponseContent,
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
      params: Schemas_DisableDNSViewInput.mapFields(
        FxStruct_pick(["dnsViewId"]),
      ),
    },
    input: Schemas_DisableDNSViewInput,
    output: Schemas_DisableDNSViewResponseContent,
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
      params: Schemas_DisassociateHostedZoneInput.mapFields(
        FxStruct_pick(["hostedZoneId", "resourceArn"]),
      ),
    },
    input: Schemas_DisassociateHostedZoneInput,
    output: Schemas_DisassociateHostedZoneResponseContent,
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
      params: Schemas_EnableDNSViewInput.mapFields(
        FxStruct_pick(["dnsViewId"]),
      ),
    },
    input: Schemas_EnableDNSViewInput,
    output: Schemas_EnableDNSViewResponseContent,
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
      params: Schemas_GetAccessSourceInput.mapFields(
        FxStruct_pick(["accessSourceId"]),
      ),
    },
    input: Schemas_GetAccessSourceInput,
    output: Schemas_GetAccessSourceResponseContent,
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
      params: Schemas_GetAccessTokenInput.mapFields(
        FxStruct_pick(["accessTokenId"]),
      ),
    },
    input: Schemas_GetAccessTokenInput,
    output: Schemas_GetAccessTokenResponseContent,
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
      params: Schemas_GetDNSViewInput.mapFields(FxStruct_pick(["dnsViewId"])),
    },
    input: Schemas_GetDNSViewInput,
    output: Schemas_GetDNSViewResponseContent,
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
      params: Schemas_GetFirewallDomainListInput.mapFields(
        FxStruct_pick(["firewallDomainListId"]),
      ),
    },
    input: Schemas_GetFirewallDomainListInput,
    output: Schemas_GetFirewallDomainListResponseContent,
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
      params: Schemas_GetFirewallRuleInput.mapFields(
        FxStruct_pick(["firewallRuleId"]),
      ),
    },
    input: Schemas_GetFirewallRuleInput,
    output: Schemas_GetFirewallRuleResponseContent,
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
      params: Schemas_GetGlobalResolverInput.mapFields(
        FxStruct_pick(["globalResolverId"]),
      ),
    },
    input: Schemas_GetGlobalResolverInput,
    output: Schemas_GetGlobalResolverResponseContent,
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
      params: Schemas_GetHostedZoneAssociationInput.mapFields(
        FxStruct_pick(["hostedZoneAssociationId"]),
      ),
    },
    input: Schemas_GetHostedZoneAssociationInput,
    output: Schemas_GetHostedZoneAssociationResponseContent,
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
      params: Schemas_GetManagedFirewallDomainListInput.mapFields(
        FxStruct_pick(["managedFirewallDomainListId"]),
      ),
    },
    input: Schemas_GetManagedFirewallDomainListInput,
    output: Schemas_GetManagedFirewallDomainListResponseContent,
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
      params: Schemas_ImportFirewallDomainsInput.mapFields(
        FxStruct_pick(["firewallDomainListId"]),
      ),
      payload: Schemas_ImportFirewallDomainsInput.mapFields(
        FxStruct_pick(["domainFileUrl", "operation"]),
      ),
    },
    input: Schemas_ImportFirewallDomainsInput,
    output: Schemas_ImportFirewallDomainsResponseContent,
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
        Schemas_ListAccessSourcesInput.mapFields(FxStruct_pick(["filters"])),
        "filters",
        Schemas_ListAccessSourcesInput.mapFields(
          FxStruct_pick(["maxResults", "nextToken"]),
        ).pipe(
          FxSchema_encodeKeys({
            maxResults: "max_results",
            nextToken: "next_token",
          }),
        ),
      ),
    },
    input: Schemas_ListAccessSourcesInput,
    output: Schemas_ListAccessSourcesResponseContent,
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
      params: Schemas_ListAccessTokensInput.mapFields(
        FxStruct_pick(["dnsViewId"]),
      ),
      query: awsHttpQueryParams(
        Schemas_ListAccessTokensInput.mapFields(FxStruct_pick(["filters"])),
        "filters",
        Schemas_ListAccessTokensInput.mapFields(
          FxStruct_pick(["maxResults", "nextToken"]),
        ).pipe(
          FxSchema_encodeKeys({
            maxResults: "max_results",
            nextToken: "next_token",
          }),
        ),
      ),
    },
    input: Schemas_ListAccessTokensInput,
    output: Schemas_ListAccessTokensResponseContent,
    errors: [
      route53GlobalResolverErrorAccessDeniedException,
      route53GlobalResolverErrorInternalServerException,
      route53GlobalResolverErrorResourceNotFoundException,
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
      params: Schemas_ListDNSViewsInput.mapFields(
        FxStruct_pick(["globalResolverId"]),
      ),
      query: Schemas_ListDNSViewsInput.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          maxResults: "max_results",
          nextToken: "next_token",
        }),
      ),
    },
    input: Schemas_ListDNSViewsInput,
    output: Schemas_ListDNSViewsResponseContent,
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
      query: Schemas_ListFirewallDomainListsInput.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "globalResolverId"]),
      ).pipe(
        FxSchema_encodeKeys({
          maxResults: "max_results",
          nextToken: "next_token",
          globalResolverId: "global_resolver_id",
        }),
      ),
    },
    input: Schemas_ListFirewallDomainListsInput,
    output: Schemas_ListFirewallDomainListsResponseContent,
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
      params: Schemas_ListFirewallDomainsInput.mapFields(
        FxStruct_pick(["firewallDomainListId"]),
      ),
      query: Schemas_ListFirewallDomainsInput.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          maxResults: "max_results",
          nextToken: "next_token",
        }),
      ),
    },
    input: Schemas_ListFirewallDomainsInput,
    output: Schemas_ListFirewallDomainsResponseContent,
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
        Schemas_ListFirewallRulesInput.mapFields(FxStruct_pick(["filters"])),
        "filters",
        Schemas_ListFirewallRulesInput.mapFields(
          FxStruct_pick(["maxResults", "nextToken", "dnsViewId"]),
        ).pipe(
          FxSchema_encodeKeys({
            maxResults: "max_results",
            nextToken: "next_token",
            dnsViewId: "dnsview_id",
          }),
        ),
      ),
    },
    input: Schemas_ListFirewallRulesInput,
    output: Schemas_ListFirewallRulesResponseContent,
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
      query: Schemas_ListGlobalResolversInput.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          maxResults: "max_results",
          nextToken: "next_token",
        }),
      ),
    },
    input: Schemas_ListGlobalResolversInput,
    output: Schemas_ListGlobalResolversResponseContent,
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
      query: Schemas_ListHostedZoneAssociationsInput.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "resourceArn"]),
      ).pipe(
        FxSchema_encodeKeys({
          maxResults: "max_results",
          nextToken: "next_token",
        }),
      ),
    },
    input: Schemas_ListHostedZoneAssociationsInput,
    output: Schemas_ListHostedZoneAssociationsResponseContent,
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
      params: Schemas_ListManagedFirewallDomainListsInput.mapFields(
        FxStruct_pick(["managedFirewallDomainListType"]),
      ),
      query: Schemas_ListManagedFirewallDomainListsInput.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          maxResults: "max_results",
          nextToken: "next_token",
        }),
      ),
    },
    input: Schemas_ListManagedFirewallDomainListsInput,
    output: Schemas_ListManagedFirewallDomainListsResponseContent,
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
      query: Schemas_ListSharedDNSViewsInput.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          maxResults: "max_results",
          nextToken: "next_token",
        }),
      ),
    },
    input: Schemas_ListSharedDNSViewsInput,
    output: Schemas_ListSharedDNSViewsResponseContent,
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
      payload: Schemas_ListTagsForResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponseContent,
    errors: [route53GlobalResolverErrorResourceNotFoundException],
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
      payload: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["resourceArn", "tags"]),
      ),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      route53GlobalResolverErrorResourceNotFoundException,
      route53GlobalResolverErrorServiceQuotaExceededException,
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
      payload: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["tagKeys", "resourceArn"]),
      ),
    },
    input: Schemas_UntagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      route53GlobalResolverErrorResourceNotFoundException,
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
      params: Schemas_UpdateAccessSourceInput.mapFields(
        FxStruct_pick(["accessSourceId"]),
      ),
      payload: Schemas_UpdateAccessSourceInput.mapFields(
        FxStruct_pick(["protocol", "name", "cidr", "ipAddressType"]),
      ),
    },
    input: Schemas_UpdateAccessSourceInput,
    output: Schemas_UpdateAccessSourceResponseContent,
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
      params: Schemas_UpdateAccessTokenInput.mapFields(
        FxStruct_pick(["accessTokenId"]),
      ),
      payload: Schemas_UpdateAccessTokenInput.mapFields(
        FxStruct_pick(["name"]),
      ),
    },
    input: Schemas_UpdateAccessTokenInput,
    output: Schemas_UpdateAccessTokenResponseContent,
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
      params: Schemas_UpdateDNSViewInput.mapFields(
        FxStruct_pick(["dnsViewId"]),
      ),
      payload: Schemas_UpdateDNSViewInput.mapFields(
        FxStruct_pick([
          "dnssecValidation",
          "firewallRulesFailOpen",
          "ednsClientSubnet",
          "name",
          "description",
        ]),
      ),
    },
    input: Schemas_UpdateDNSViewInput,
    output: Schemas_UpdateDNSViewResponseContent,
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
      params: Schemas_UpdateFirewallDomainsInput.mapFields(
        FxStruct_pick(["firewallDomainListId"]),
      ),
      payload: Schemas_UpdateFirewallDomainsInput.mapFields(
        FxStruct_pick(["domains", "operation"]),
      ),
    },
    input: Schemas_UpdateFirewallDomainsInput,
    output: Schemas_UpdateFirewallDomainsResponseContent,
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
      params: Schemas_UpdateFirewallRuleInput.mapFields(
        FxStruct_pick(["firewallRuleId"]),
      ),
      payload: Schemas_UpdateFirewallRuleInput.mapFields(
        FxStruct_pick([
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
    input: Schemas_UpdateFirewallRuleInput,
    output: Schemas_UpdateFirewallRuleResponseContent,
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
      params: Schemas_UpdateGlobalResolverInput.mapFields(
        FxStruct_pick(["globalResolverId"]),
      ),
      payload: Schemas_UpdateGlobalResolverInput.mapFields(
        FxStruct_pick([
          "regions",
          "name",
          "observabilityRegion",
          "description",
          "ipAddressType",
        ]),
      ),
    },
    input: Schemas_UpdateGlobalResolverInput,
    output: Schemas_UpdateGlobalResolverResponseContent,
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
      params: Schemas_UpdateHostedZoneAssociationInput.mapFields(
        FxStruct_pick(["hostedZoneAssociationId"]),
      ),
      payload: Schemas_UpdateHostedZoneAssociationInput.mapFields(
        FxStruct_pick(["name"]),
      ),
    },
    input: Schemas_UpdateHostedZoneAssociationInput,
    output: Schemas_UpdateHostedZoneAssociationResponseContent,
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
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(
      associateHostedZoneOperation(),
    ),
  );

/** Creates multiple DNS firewall rules in a single operation. This is more efficient than creating rules individually when you need to set up multiple rules at once. */
export const makeBatchCreateFirewallRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(
      batchCreateFirewallRuleOperation(),
    ),
  );

/** Deletes multiple DNS firewall rules in a single operation. This is more efficient than deleting rules individually. */
export const makeBatchDeleteFirewallRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(
      batchDeleteFirewallRuleOperation(),
    ),
  );

/** Updates multiple DNS firewall rules in a single operation. This is more efficient than updating rules individually. */
export const makeBatchUpdateFirewallRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(
      batchUpdateFirewallRuleOperation(),
    ),
  );

/** Creates an access source for a DNS view. Access sources define IP addresses or CIDR ranges that are allowed to send DNS queries to the Route 53 Global Resolver, along with the permitted DNS protocols. */
export const makeCreateAccessSource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(
      createAccessSourceOperation(),
    ),
  );

/** Creates an access token for a DNS view. Access tokens provide token-based authentication for DNS-over-HTTPS (DoH) and DNS-over-TLS (DoT) connections to the Route 53 Global Resolver. */
export const makeCreateAccessToken = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(
      createAccessTokenOperation(),
    ),
  );

/** Creates a DNS view within a Route 53 Global Resolver. A DNS view models end users, user groups, networks, and devices, and serves as a parent resource that holds configurations controlling access, authorization, DNS firewall rules, and forwarding rules. */
export const makeCreateDNSView = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(createDNSViewOperation()),
  );

/** Creates a firewall domain list. Domain lists are reusable sets of domain specifications that you use in DNS firewall rules to allow, block, or alert on DNS queries to specific domains. */
export const makeCreateFirewallDomainList = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(
      createFirewallDomainListOperation(),
    ),
  );

/** Creates a DNS firewall rule. Firewall rules define actions (ALLOW, BLOCK, or ALERT) to take on DNS queries that match specified domain lists, managed domain lists, or advanced threat protections. */
export const makeCreateFirewallRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(
      createFirewallRuleOperation(),
    ),
  );

/** Creates a new Route 53 Global Resolver instance. A Route 53 Global Resolver is a global, internet-accessible DNS resolver that provides secure DNS resolution for both public and private domains through global anycast IP addresses. */
export const makeCreateGlobalResolver = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(
      createGlobalResolverOperation(),
    ),
  );

/** Deletes an access source. This operation cannot be undone. */
export const makeDeleteAccessSource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(
      deleteAccessSourceOperation(),
    ),
  );

/** Deletes an access token. This operation cannot be undone. */
export const makeDeleteAccessToken = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(
      deleteAccessTokenOperation(),
    ),
  );

/** Deletes a DNS view. This operation cannot be undone. */
export const makeDeleteDNSView = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(deleteDNSViewOperation()),
  );

/** Deletes a firewall domain list. This operation cannot be undone. */
export const makeDeleteFirewallDomainList = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(
      deleteFirewallDomainListOperation(),
    ),
  );

/** Deletes a DNS firewall rule. This operation cannot be undone. */
export const makeDeleteFirewallRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(
      deleteFirewallRuleOperation(),
    ),
  );

/** Deletes a Route 53 Global Resolver instance. This operation cannot be undone. All associated DNS views, access sources, tokens, and firewall rules are also deleted. */
export const makeDeleteGlobalResolver = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(
      deleteGlobalResolverOperation(),
    ),
  );

/** Disables a DNS view, preventing it from serving DNS queries. */
export const makeDisableDNSView = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(disableDNSViewOperation()),
  );

/** Disassociates a Route 53 private hosted zone from a Route 53 Global Resolver resource. */
export const makeDisassociateHostedZone = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(
      disassociateHostedZoneOperation(),
    ),
  );

/** Enables a disabled DNS view, allowing it to serve DNS queries again. */
export const makeEnableDNSView = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(enableDNSViewOperation()),
  );

/** Retrieves information about an access source. */
export const makeGetAccessSource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(getAccessSourceOperation()),
  );

/** Retrieves information about an access token. */
export const makeGetAccessToken = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(getAccessTokenOperation()),
  );

/** Retrieves information about a DNS view. */
export const makeGetDNSView = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(getDNSViewOperation()),
  );

/** Retrieves information about a firewall domain list. */
export const makeGetFirewallDomainList = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(
      getFirewallDomainListOperation(),
    ),
  );

/** Retrieves information about a DNS firewall rule. */
export const makeGetFirewallRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(getFirewallRuleOperation()),
  );

/** Retrieves information about a Route 53 Global Resolver instance. */
export const makeGetGlobalResolver = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(
      getGlobalResolverOperation(),
    ),
  );

/** Retrieves information about a hosted zone association. */
export const makeGetHostedZoneAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(
      getHostedZoneAssociationOperation(),
    ),
  );

/** Retrieves information about an Amazon Web Services-managed firewall domain list. Managed domain lists contain domains associated with malicious activity, content categories, or specific threats. */
export const makeGetManagedFirewallDomainList = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(
      getManagedFirewallDomainListOperation(),
    ),
  );

/** Imports a list of domains from an Amazon S3 file into a firewall domain list. The file should contain one domain per line. */
export const makeImportFirewallDomains = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(
      importFirewallDomainsOperation(),
    ),
  );

/** Lists all access sources with pagination support. This call returns one page. Use listAccessSourcesPages to read subsequent pages. */
export const makeListAccessSources = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(
      listAccessSourcesOperation(),
    ),
  );

/** Lists all access tokens for a DNS view with pagination support. This call returns one page. Use listAccessTokensPages to read subsequent pages. */
export const makeListAccessTokens = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(
      listAccessTokensOperation(),
    ),
  );

/** Lists all DNS views for a Route 53 Global Resolver with pagination support. This call returns one page. Use listDNSViewsPages to read subsequent pages. */
export const makeListDNSViews = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(listDNSViewsOperation()),
  );

/** Lists all firewall domain lists for a Route 53 Global Resolver with pagination support. This call returns one page. Use listFirewallDomainListsPages to read subsequent pages. */
export const makeListFirewallDomainLists = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(
      listFirewallDomainListsOperation(),
    ),
  );

/** Lists all the domains in DNS Firewall domain list you have created. This call returns one page. Use listFirewallDomainsPages to read subsequent pages. */
export const makeListFirewallDomains = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(
      listFirewallDomainsOperation(),
    ),
  );

/** Lists all DNS firewall rules for a DNS view with pagination support. This call returns one page. Use listFirewallRulesPages to read subsequent pages. */
export const makeListFirewallRules = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(
      listFirewallRulesOperation(),
    ),
  );

/** Lists all Route 53 Global Resolver instances in your account with pagination support. This call returns one page. Use listGlobalResolversPages to read subsequent pages. */
export const makeListGlobalResolvers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(
      listGlobalResolversOperation(),
    ),
  );

/** Lists hosted zone associations with pagination support. Specify a DNS view through the resourceArn parameter to list the hosted zone associations for that DNS view, or omit it to list all hosted zone associations in your Amazon Web Services account. This call returns one page. Use listHostedZoneAssociationsPages to read subsequent pages. */
export const makeListHostedZoneAssociations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(
      listHostedZoneAssociationsOperation(),
    ),
  );

/** Returns a paginated list of the Amazon Web Services Managed DNS Lists and the categories for DNS Firewall. The categories are either THREAT or CONTENT. This call returns one page. Use listManagedFirewallDomainListsPages to read subsequent pages. */
export const makeListManagedFirewallDomainLists = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(
      listManagedFirewallDomainListsOperation(),
    ),
  );

/** Lists the DNS views that have been shared with your Amazon Web Services account through Amazon Web Services Resource Access Manager (Amazon Web Services RAM), with pagination support. This call returns one page. Use listSharedDNSViewsPages to read subsequent pages. */
export const makeListSharedDNSViews = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(
      listSharedDNSViewsOperation(),
    ),
  );

/** Lists the tags associated with a Route 53 Global Resolver resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(
      listTagsForResourceOperation(),
    ),
  );

/** Adds or updates tags for a Route 53 Global Resolver resource. Tags are key-value pairs that help you organize and identify your resources. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(tagResourceOperation()),
  );

/** Removes tags from a Route 53 Global Resolver resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(untagResourceOperation()),
  );

/** Updates the configuration of an access source. */
export const makeUpdateAccessSource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(
      updateAccessSourceOperation(),
    ),
  );

/** Updates the configuration of an access token. */
export const makeUpdateAccessToken = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(
      updateAccessTokenOperation(),
    ),
  );

/** Updates the configuration of a DNS view. */
export const makeUpdateDNSView = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(updateDNSViewOperation()),
  );

/** Updates a DNS Firewall domain list from an array of specified domains. */
export const makeUpdateFirewallDomains = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(
      updateFirewallDomainsOperation(),
    ),
  );

/** Updates the configuration of a DNS firewall rule. */
export const makeUpdateFirewallRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(
      updateFirewallRuleOperation(),
    ),
  );

/** Updates the configuration of a Route 53 Global Resolver instance. You can modify the name, description, and observability Region. */
export const makeUpdateGlobalResolver = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(
      updateGlobalResolverOperation(),
    ),
  );

/** Updates the configuration of a hosted zone association. */
export const makeUpdateHostedZoneAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53GlobalResolverService)(
      updateHostedZoneAssociationOperation(),
    ),
  );

/** The makeRoute53GlobalResolverClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeRoute53GlobalResolverClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(route53GlobalResolverService);
    const bindOperationPages = aws.bindOperationPages(
      route53GlobalResolverService,
    );
    const listAccessSourcesOperationDefinition = listAccessSourcesOperation();
    const listAccessTokensOperationDefinition = listAccessTokensOperation();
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
