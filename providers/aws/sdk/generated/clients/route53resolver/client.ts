import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { asJson } from "effect/http-api/HttpApiSchema";
import {
  AccessDeniedException,
  AssociateFirewallRuleGroupRequest,
  AssociateFirewallRuleGroupResponse,
  AssociateResolverEndpointIpAddressRequest,
  AssociateResolverEndpointIpAddressResponse,
  AssociateResolverQueryLogConfigRequest,
  AssociateResolverQueryLogConfigResponse,
  AssociateResolverRuleRequest,
  AssociateResolverRuleResponse,
  BatchCreateFirewallRuleRequest,
  BatchCreateFirewallRuleResponse,
  BatchDeleteFirewallRuleRequest,
  BatchDeleteFirewallRuleResponse,
  BatchUpdateFirewallRuleRequest,
  BatchUpdateFirewallRuleResponse,
  ConflictException,
  CreateFirewallDomainListRequest,
  CreateFirewallDomainListResponse,
  CreateFirewallRuleGroupRequest,
  CreateFirewallRuleGroupResponse,
  CreateFirewallRuleRequest,
  CreateFirewallRuleResponse,
  CreateOutpostResolverRequest,
  CreateOutpostResolverResponse,
  CreateResolverEndpointRequest,
  CreateResolverEndpointResponse,
  CreateResolverQueryLogConfigRequest,
  CreateResolverQueryLogConfigResponse,
  CreateResolverRuleRequest,
  CreateResolverRuleResponse,
  DeleteFirewallDomainListRequest,
  DeleteFirewallDomainListResponse,
  DeleteFirewallRuleGroupRequest,
  DeleteFirewallRuleGroupResponse,
  DeleteFirewallRuleRequest,
  DeleteFirewallRuleResponse,
  DeleteOutpostResolverRequest,
  DeleteOutpostResolverResponse,
  DeleteResolverEndpointRequest,
  DeleteResolverEndpointResponse,
  DeleteResolverQueryLogConfigRequest,
  DeleteResolverQueryLogConfigResponse,
  DeleteResolverRuleRequest,
  DeleteResolverRuleResponse,
  DisassociateFirewallRuleGroupRequest,
  DisassociateFirewallRuleGroupResponse,
  DisassociateResolverEndpointIpAddressRequest,
  DisassociateResolverEndpointIpAddressResponse,
  DisassociateResolverQueryLogConfigRequest,
  DisassociateResolverQueryLogConfigResponse,
  DisassociateResolverRuleRequest,
  DisassociateResolverRuleResponse,
  GetFirewallConfigRequest,
  GetFirewallConfigResponse,
  GetFirewallDomainListRequest,
  GetFirewallDomainListResponse,
  GetFirewallRuleGroupAssociationRequest,
  GetFirewallRuleGroupAssociationResponse,
  GetFirewallRuleGroupPolicyRequest,
  GetFirewallRuleGroupPolicyResponse,
  GetFirewallRuleGroupRequest,
  GetFirewallRuleGroupResponse,
  GetOutpostResolverRequest,
  GetOutpostResolverResponse,
  GetResolverConfigRequest,
  GetResolverConfigResponse,
  GetResolverDnssecConfigRequest,
  GetResolverDnssecConfigResponse,
  GetResolverEndpointRequest,
  GetResolverEndpointResponse,
  GetResolverQueryLogConfigAssociationRequest,
  GetResolverQueryLogConfigAssociationResponse,
  GetResolverQueryLogConfigPolicyRequest,
  GetResolverQueryLogConfigPolicyResponse,
  GetResolverQueryLogConfigRequest,
  GetResolverQueryLogConfigResponse,
  GetResolverRuleAssociationRequest,
  GetResolverRuleAssociationResponse,
  GetResolverRulePolicyRequest,
  GetResolverRulePolicyResponse,
  GetResolverRuleRequest,
  GetResolverRuleResponse,
  ImportFirewallDomainsRequest,
  ImportFirewallDomainsResponse,
  InternalServiceErrorException,
  InvalidNextTokenException,
  InvalidParameterException,
  InvalidPolicyDocument,
  InvalidRequestException,
  InvalidTagException,
  LimitExceededException,
  ListFirewallConfigsRequest,
  ListFirewallConfigsResponse,
  ListFirewallDomainListsRequest,
  ListFirewallDomainListsResponse,
  ListFirewallDomainsRequest,
  ListFirewallDomainsResponse,
  ListFirewallRuleDomainsRequest,
  ListFirewallRuleDomainsResponse,
  ListFirewallRuleGroupAssociationsRequest,
  ListFirewallRuleGroupAssociationsResponse,
  ListFirewallRuleGroupsRequest,
  ListFirewallRuleGroupsResponse,
  ListFirewallRulesRequest,
  ListFirewallRulesResponse,
  ListFirewallRuleTypesRequest,
  ListFirewallRuleTypesResponse,
  ListOutpostResolversRequest,
  ListOutpostResolversResponse,
  ListResolverConfigsRequest,
  ListResolverConfigsResponse,
  ListResolverDnssecConfigsRequest,
  ListResolverDnssecConfigsResponse,
  ListResolverEndpointIpAddressesRequest,
  ListResolverEndpointIpAddressesResponse,
  ListResolverEndpointsRequest,
  ListResolverEndpointsResponse,
  ListResolverQueryLogConfigAssociationsRequest,
  ListResolverQueryLogConfigAssociationsResponse,
  ListResolverQueryLogConfigsRequest,
  ListResolverQueryLogConfigsResponse,
  ListResolverRuleAssociationsRequest,
  ListResolverRuleAssociationsResponse,
  ListResolverRulesRequest,
  ListResolverRulesResponse,
  ListTagsForResourceRequest,
  ListTagsForResourceResponse,
  PutFirewallRuleGroupPolicyRequest,
  PutFirewallRuleGroupPolicyResponse,
  PutResolverQueryLogConfigPolicyRequest,
  PutResolverQueryLogConfigPolicyResponse,
  PutResolverRulePolicyRequest,
  PutResolverRulePolicyResponse,
  ResourceExistsException,
  ResourceInUseException,
  ResourceNotFoundException,
  ResourceUnavailableException,
  ServiceQuotaExceededException,
  TagResourceRequest,
  ThrottlingException,
  UnknownResourceException,
  UntagResourceRequest,
  UpdateFirewallConfigRequest,
  UpdateFirewallConfigResponse,
  UpdateFirewallDomainsRequest,
  UpdateFirewallDomainsResponse,
  UpdateFirewallRuleGroupAssociationRequest,
  UpdateFirewallRuleGroupAssociationResponse,
  UpdateFirewallRuleRequest,
  UpdateFirewallRuleResponse,
  UpdateOutpostResolverRequest,
  UpdateOutpostResolverResponse,
  UpdateResolverConfigRequest,
  UpdateResolverConfigResponse,
  UpdateResolverDnssecConfigRequest,
  UpdateResolverDnssecConfigResponse,
  UpdateResolverEndpointRequest,
  UpdateResolverEndpointResponse,
  UpdateResolverRuleRequest,
  UpdateResolverRuleResponse,
  ValidationException,
} from "./schemas.js";

export const route53ResolverService: AwsServiceDefinition = {
  service: "com.amazonaws.route53resolver#Route53Resolver",
  version: "2018-04-01",
  protocol: "awsJson1_1",
  signingName: "route53resolver",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://route53resolver.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://route53resolver.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://route53resolver.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://route53resolver.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://route53resolver.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://route53resolver.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov-global"],
        url: "https://route53resolver-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://route53resolver.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://route53resolver-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://route53resolver-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://route53resolver-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://route53resolver-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://route53resolver-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://route53resolver.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://route53resolver.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://route53resolver.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://route53resolver.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://route53resolver.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://route53resolver.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://route53resolver-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://route53resolver-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://route53resolver-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://route53resolver-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://route53resolver-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://route53resolver-fips.{region}.api.amazonwebservices.eu",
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

const route53ResolverErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const route53ResolverErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const route53ResolverErrorInternalServiceErrorException = {
  name: "InternalServiceErrorException",
  retryable: null,
  schema: InternalServiceErrorException,
};

const route53ResolverErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: LimitExceededException,
};

const route53ResolverErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const route53ResolverErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: ThrottlingException,
};

const route53ResolverErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const route53ResolverErrorInvalidParameterException = {
  name: "InvalidParameterException",
  retryable: null,
  schema: InvalidParameterException,
};

const route53ResolverErrorInvalidRequestException = {
  name: "InvalidRequestException",
  retryable: null,
  schema: InvalidRequestException,
};

const route53ResolverErrorResourceExistsException = {
  name: "ResourceExistsException",
  retryable: null,
  schema: ResourceExistsException,
};

const route53ResolverErrorResourceUnavailableException = {
  name: "ResourceUnavailableException",
  retryable: null,
  schema: ResourceUnavailableException,
};

const route53ResolverErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const route53ResolverErrorResourceInUseException = {
  name: "ResourceInUseException",
  retryable: null,
  schema: ResourceInUseException,
};

const route53ResolverErrorUnknownResourceException = {
  name: "UnknownResourceException",
  retryable: null,
  schema: UnknownResourceException,
};

const route53ResolverErrorInvalidNextTokenException = {
  name: "InvalidNextTokenException",
  retryable: null,
  schema: InvalidNextTokenException,
};

const route53ResolverErrorInvalidPolicyDocument = {
  name: "InvalidPolicyDocument",
  retryable: null,
  schema: InvalidPolicyDocument,
};

const route53ResolverErrorInvalidTagException = {
  name: "InvalidTagException",
  retryable: null,
  schema: InvalidTagException,
};

const associateFirewallRuleGroupOperation = () =>
  ({
    name: "AssociateFirewallRuleGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Resolver.AssociateFirewallRuleGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["CreatorRequestId"],
    requestFields: {
      payload: AssociateFirewallRuleGroupRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: AssociateFirewallRuleGroupRequest,
    output: AssociateFirewallRuleGroupResponse,
    errors: [
      route53ResolverErrorAccessDeniedException,
      route53ResolverErrorConflictException,
      route53ResolverErrorInternalServiceErrorException,
      route53ResolverErrorLimitExceededException,
      route53ResolverErrorResourceNotFoundException,
      route53ResolverErrorThrottlingException,
      route53ResolverErrorValidationException,
    ],
  }) as const;

const associateResolverEndpointIpAddressOperation = () =>
  ({
    name: "AssociateResolverEndpointIpAddress",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Resolver.AssociateResolverEndpointIpAddress",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: AssociateResolverEndpointIpAddressRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: AssociateResolverEndpointIpAddressRequest,
    output: AssociateResolverEndpointIpAddressResponse,
    errors: [
      route53ResolverErrorAccessDeniedException,
      route53ResolverErrorInternalServiceErrorException,
      route53ResolverErrorInvalidParameterException,
      route53ResolverErrorInvalidRequestException,
      route53ResolverErrorLimitExceededException,
      route53ResolverErrorResourceExistsException,
      route53ResolverErrorResourceNotFoundException,
      route53ResolverErrorThrottlingException,
    ],
  }) as const;

const associateResolverQueryLogConfigOperation = () =>
  ({
    name: "AssociateResolverQueryLogConfig",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Resolver.AssociateResolverQueryLogConfig",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: AssociateResolverQueryLogConfigRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: AssociateResolverQueryLogConfigRequest,
    output: AssociateResolverQueryLogConfigResponse,
    errors: [
      route53ResolverErrorAccessDeniedException,
      route53ResolverErrorInternalServiceErrorException,
      route53ResolverErrorInvalidParameterException,
      route53ResolverErrorInvalidRequestException,
      route53ResolverErrorLimitExceededException,
      route53ResolverErrorResourceExistsException,
      route53ResolverErrorResourceNotFoundException,
      route53ResolverErrorThrottlingException,
    ],
  }) as const;

const associateResolverRuleOperation = () =>
  ({
    name: "AssociateResolverRule",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Resolver.AssociateResolverRule",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: AssociateResolverRuleRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: AssociateResolverRuleRequest,
    output: AssociateResolverRuleResponse,
    errors: [
      route53ResolverErrorAccessDeniedException,
      route53ResolverErrorInternalServiceErrorException,
      route53ResolverErrorInvalidParameterException,
      route53ResolverErrorInvalidRequestException,
      route53ResolverErrorLimitExceededException,
      route53ResolverErrorResourceExistsException,
      route53ResolverErrorResourceNotFoundException,
      route53ResolverErrorResourceUnavailableException,
      route53ResolverErrorThrottlingException,
    ],
  }) as const;

const batchCreateFirewallRuleOperation = () =>
  ({
    name: "BatchCreateFirewallRule",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Resolver.BatchCreateFirewallRule",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: BatchCreateFirewallRuleRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: BatchCreateFirewallRuleRequest,
    output: BatchCreateFirewallRuleResponse,
    errors: [
      route53ResolverErrorAccessDeniedException,
      route53ResolverErrorInternalServiceErrorException,
      route53ResolverErrorLimitExceededException,
      route53ResolverErrorThrottlingException,
      route53ResolverErrorValidationException,
    ],
  }) as const;

const batchDeleteFirewallRuleOperation = () =>
  ({
    name: "BatchDeleteFirewallRule",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Resolver.BatchDeleteFirewallRule",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: BatchDeleteFirewallRuleRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: BatchDeleteFirewallRuleRequest,
    output: BatchDeleteFirewallRuleResponse,
    errors: [
      route53ResolverErrorAccessDeniedException,
      route53ResolverErrorInternalServiceErrorException,
      route53ResolverErrorLimitExceededException,
      route53ResolverErrorThrottlingException,
      route53ResolverErrorValidationException,
    ],
  }) as const;

const batchUpdateFirewallRuleOperation = () =>
  ({
    name: "BatchUpdateFirewallRule",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Resolver.BatchUpdateFirewallRule",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: BatchUpdateFirewallRuleRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: BatchUpdateFirewallRuleRequest,
    output: BatchUpdateFirewallRuleResponse,
    errors: [
      route53ResolverErrorAccessDeniedException,
      route53ResolverErrorInternalServiceErrorException,
      route53ResolverErrorLimitExceededException,
      route53ResolverErrorThrottlingException,
      route53ResolverErrorValidationException,
    ],
  }) as const;

const createFirewallDomainListOperation = () =>
  ({
    name: "CreateFirewallDomainList",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Resolver.CreateFirewallDomainList",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["CreatorRequestId"],
    requestFields: {
      payload: CreateFirewallDomainListRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateFirewallDomainListRequest,
    output: CreateFirewallDomainListResponse,
    errors: [
      route53ResolverErrorAccessDeniedException,
      route53ResolverErrorInternalServiceErrorException,
      route53ResolverErrorLimitExceededException,
      route53ResolverErrorThrottlingException,
      route53ResolverErrorValidationException,
    ],
  }) as const;

const createFirewallRuleOperation = () =>
  ({
    name: "CreateFirewallRule",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Resolver.CreateFirewallRule",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["CreatorRequestId"],
    requestFields: {
      payload: CreateFirewallRuleRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateFirewallRuleRequest,
    output: CreateFirewallRuleResponse,
    errors: [
      route53ResolverErrorAccessDeniedException,
      route53ResolverErrorInternalServiceErrorException,
      route53ResolverErrorLimitExceededException,
      route53ResolverErrorResourceNotFoundException,
      route53ResolverErrorThrottlingException,
      route53ResolverErrorValidationException,
    ],
  }) as const;

const createFirewallRuleGroupOperation = () =>
  ({
    name: "CreateFirewallRuleGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Resolver.CreateFirewallRuleGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["CreatorRequestId"],
    requestFields: {
      payload: CreateFirewallRuleGroupRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateFirewallRuleGroupRequest,
    output: CreateFirewallRuleGroupResponse,
    errors: [
      route53ResolverErrorAccessDeniedException,
      route53ResolverErrorInternalServiceErrorException,
      route53ResolverErrorLimitExceededException,
      route53ResolverErrorThrottlingException,
      route53ResolverErrorValidationException,
    ],
  }) as const;

const createOutpostResolverOperation = () =>
  ({
    name: "CreateOutpostResolver",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Resolver.CreateOutpostResolver",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateOutpostResolverRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateOutpostResolverRequest,
    output: CreateOutpostResolverResponse,
    errors: [
      route53ResolverErrorAccessDeniedException,
      route53ResolverErrorInternalServiceErrorException,
      route53ResolverErrorResourceNotFoundException,
      route53ResolverErrorServiceQuotaExceededException,
      route53ResolverErrorThrottlingException,
      route53ResolverErrorValidationException,
    ],
  }) as const;

const createResolverEndpointOperation = () =>
  ({
    name: "CreateResolverEndpoint",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Resolver.CreateResolverEndpoint",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateResolverEndpointRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateResolverEndpointRequest,
    output: CreateResolverEndpointResponse,
    errors: [
      route53ResolverErrorAccessDeniedException,
      route53ResolverErrorInternalServiceErrorException,
      route53ResolverErrorInvalidParameterException,
      route53ResolverErrorInvalidRequestException,
      route53ResolverErrorLimitExceededException,
      route53ResolverErrorResourceExistsException,
      route53ResolverErrorResourceNotFoundException,
      route53ResolverErrorThrottlingException,
    ],
  }) as const;

const createResolverQueryLogConfigOperation = () =>
  ({
    name: "CreateResolverQueryLogConfig",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Resolver.CreateResolverQueryLogConfig",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["CreatorRequestId"],
    requestFields: {
      payload: CreateResolverQueryLogConfigRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateResolverQueryLogConfigRequest,
    output: CreateResolverQueryLogConfigResponse,
    errors: [
      route53ResolverErrorAccessDeniedException,
      route53ResolverErrorInternalServiceErrorException,
      route53ResolverErrorInvalidParameterException,
      route53ResolverErrorInvalidRequestException,
      route53ResolverErrorLimitExceededException,
      route53ResolverErrorResourceExistsException,
      route53ResolverErrorResourceNotFoundException,
      route53ResolverErrorThrottlingException,
    ],
  }) as const;

const createResolverRuleOperation = () =>
  ({
    name: "CreateResolverRule",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Resolver.CreateResolverRule",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateResolverRuleRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateResolverRuleRequest,
    output: CreateResolverRuleResponse,
    errors: [
      route53ResolverErrorAccessDeniedException,
      route53ResolverErrorInternalServiceErrorException,
      route53ResolverErrorInvalidParameterException,
      route53ResolverErrorInvalidRequestException,
      route53ResolverErrorLimitExceededException,
      route53ResolverErrorResourceExistsException,
      route53ResolverErrorResourceNotFoundException,
      route53ResolverErrorResourceUnavailableException,
      route53ResolverErrorThrottlingException,
    ],
  }) as const;

const deleteFirewallDomainListOperation = () =>
  ({
    name: "DeleteFirewallDomainList",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Resolver.DeleteFirewallDomainList",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteFirewallDomainListRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteFirewallDomainListRequest,
    output: DeleteFirewallDomainListResponse,
    errors: [
      route53ResolverErrorAccessDeniedException,
      route53ResolverErrorConflictException,
      route53ResolverErrorInternalServiceErrorException,
      route53ResolverErrorResourceNotFoundException,
      route53ResolverErrorThrottlingException,
    ],
  }) as const;

const deleteFirewallRuleOperation = () =>
  ({
    name: "DeleteFirewallRule",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Resolver.DeleteFirewallRule",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteFirewallRuleRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteFirewallRuleRequest,
    output: DeleteFirewallRuleResponse,
    errors: [
      route53ResolverErrorAccessDeniedException,
      route53ResolverErrorInternalServiceErrorException,
      route53ResolverErrorResourceNotFoundException,
      route53ResolverErrorThrottlingException,
      route53ResolverErrorValidationException,
    ],
  }) as const;

const deleteFirewallRuleGroupOperation = () =>
  ({
    name: "DeleteFirewallRuleGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Resolver.DeleteFirewallRuleGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteFirewallRuleGroupRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteFirewallRuleGroupRequest,
    output: DeleteFirewallRuleGroupResponse,
    errors: [
      route53ResolverErrorAccessDeniedException,
      route53ResolverErrorConflictException,
      route53ResolverErrorInternalServiceErrorException,
      route53ResolverErrorResourceNotFoundException,
      route53ResolverErrorThrottlingException,
      route53ResolverErrorValidationException,
    ],
  }) as const;

const deleteOutpostResolverOperation = () =>
  ({
    name: "DeleteOutpostResolver",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Resolver.DeleteOutpostResolver",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteOutpostResolverRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteOutpostResolverRequest,
    output: DeleteOutpostResolverResponse,
    errors: [
      route53ResolverErrorAccessDeniedException,
      route53ResolverErrorConflictException,
      route53ResolverErrorInternalServiceErrorException,
      route53ResolverErrorResourceNotFoundException,
      route53ResolverErrorThrottlingException,
      route53ResolverErrorValidationException,
    ],
  }) as const;

const deleteResolverEndpointOperation = () =>
  ({
    name: "DeleteResolverEndpoint",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Resolver.DeleteResolverEndpoint",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteResolverEndpointRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteResolverEndpointRequest,
    output: DeleteResolverEndpointResponse,
    errors: [
      route53ResolverErrorAccessDeniedException,
      route53ResolverErrorInternalServiceErrorException,
      route53ResolverErrorInvalidParameterException,
      route53ResolverErrorInvalidRequestException,
      route53ResolverErrorResourceNotFoundException,
      route53ResolverErrorThrottlingException,
    ],
  }) as const;

const deleteResolverQueryLogConfigOperation = () =>
  ({
    name: "DeleteResolverQueryLogConfig",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Resolver.DeleteResolverQueryLogConfig",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteResolverQueryLogConfigRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteResolverQueryLogConfigRequest,
    output: DeleteResolverQueryLogConfigResponse,
    errors: [
      route53ResolverErrorAccessDeniedException,
      route53ResolverErrorInternalServiceErrorException,
      route53ResolverErrorInvalidParameterException,
      route53ResolverErrorInvalidRequestException,
      route53ResolverErrorResourceNotFoundException,
      route53ResolverErrorThrottlingException,
    ],
  }) as const;

const deleteResolverRuleOperation = () =>
  ({
    name: "DeleteResolverRule",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Resolver.DeleteResolverRule",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteResolverRuleRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteResolverRuleRequest,
    output: DeleteResolverRuleResponse,
    errors: [
      route53ResolverErrorAccessDeniedException,
      route53ResolverErrorInternalServiceErrorException,
      route53ResolverErrorInvalidParameterException,
      route53ResolverErrorInvalidRequestException,
      route53ResolverErrorResourceInUseException,
      route53ResolverErrorResourceNotFoundException,
      route53ResolverErrorThrottlingException,
    ],
  }) as const;

const disassociateFirewallRuleGroupOperation = () =>
  ({
    name: "DisassociateFirewallRuleGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Resolver.DisassociateFirewallRuleGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DisassociateFirewallRuleGroupRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DisassociateFirewallRuleGroupRequest,
    output: DisassociateFirewallRuleGroupResponse,
    errors: [
      route53ResolverErrorAccessDeniedException,
      route53ResolverErrorConflictException,
      route53ResolverErrorInternalServiceErrorException,
      route53ResolverErrorResourceNotFoundException,
      route53ResolverErrorThrottlingException,
      route53ResolverErrorValidationException,
    ],
  }) as const;

const disassociateResolverEndpointIpAddressOperation = () =>
  ({
    name: "DisassociateResolverEndpointIpAddress",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Resolver.DisassociateResolverEndpointIpAddress",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DisassociateResolverEndpointIpAddressRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DisassociateResolverEndpointIpAddressRequest,
    output: DisassociateResolverEndpointIpAddressResponse,
    errors: [
      route53ResolverErrorAccessDeniedException,
      route53ResolverErrorInternalServiceErrorException,
      route53ResolverErrorInvalidParameterException,
      route53ResolverErrorInvalidRequestException,
      route53ResolverErrorResourceExistsException,
      route53ResolverErrorResourceNotFoundException,
      route53ResolverErrorThrottlingException,
    ],
  }) as const;

const disassociateResolverQueryLogConfigOperation = () =>
  ({
    name: "DisassociateResolverQueryLogConfig",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Resolver.DisassociateResolverQueryLogConfig",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DisassociateResolverQueryLogConfigRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DisassociateResolverQueryLogConfigRequest,
    output: DisassociateResolverQueryLogConfigResponse,
    errors: [
      route53ResolverErrorAccessDeniedException,
      route53ResolverErrorInternalServiceErrorException,
      route53ResolverErrorInvalidParameterException,
      route53ResolverErrorInvalidRequestException,
      route53ResolverErrorResourceNotFoundException,
      route53ResolverErrorThrottlingException,
    ],
  }) as const;

const disassociateResolverRuleOperation = () =>
  ({
    name: "DisassociateResolverRule",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Resolver.DisassociateResolverRule",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DisassociateResolverRuleRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DisassociateResolverRuleRequest,
    output: DisassociateResolverRuleResponse,
    errors: [
      route53ResolverErrorAccessDeniedException,
      route53ResolverErrorInternalServiceErrorException,
      route53ResolverErrorInvalidParameterException,
      route53ResolverErrorInvalidRequestException,
      route53ResolverErrorResourceNotFoundException,
      route53ResolverErrorThrottlingException,
    ],
  }) as const;

const getFirewallConfigOperation = () =>
  ({
    name: "GetFirewallConfig",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Resolver.GetFirewallConfig",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetFirewallConfigRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetFirewallConfigRequest,
    output: GetFirewallConfigResponse,
    errors: [
      route53ResolverErrorAccessDeniedException,
      route53ResolverErrorInternalServiceErrorException,
      route53ResolverErrorResourceNotFoundException,
      route53ResolverErrorThrottlingException,
      route53ResolverErrorValidationException,
    ],
  }) as const;

const getFirewallDomainListOperation = () =>
  ({
    name: "GetFirewallDomainList",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Resolver.GetFirewallDomainList",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetFirewallDomainListRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetFirewallDomainListRequest,
    output: GetFirewallDomainListResponse,
    errors: [
      route53ResolverErrorAccessDeniedException,
      route53ResolverErrorInternalServiceErrorException,
      route53ResolverErrorResourceNotFoundException,
      route53ResolverErrorThrottlingException,
    ],
  }) as const;

const getFirewallRuleGroupOperation = () =>
  ({
    name: "GetFirewallRuleGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Resolver.GetFirewallRuleGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetFirewallRuleGroupRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetFirewallRuleGroupRequest,
    output: GetFirewallRuleGroupResponse,
    errors: [
      route53ResolverErrorAccessDeniedException,
      route53ResolverErrorInternalServiceErrorException,
      route53ResolverErrorResourceNotFoundException,
      route53ResolverErrorThrottlingException,
    ],
  }) as const;

const getFirewallRuleGroupAssociationOperation = () =>
  ({
    name: "GetFirewallRuleGroupAssociation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Resolver.GetFirewallRuleGroupAssociation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetFirewallRuleGroupAssociationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetFirewallRuleGroupAssociationRequest,
    output: GetFirewallRuleGroupAssociationResponse,
    errors: [
      route53ResolverErrorAccessDeniedException,
      route53ResolverErrorInternalServiceErrorException,
      route53ResolverErrorResourceNotFoundException,
      route53ResolverErrorThrottlingException,
    ],
  }) as const;

const getFirewallRuleGroupPolicyOperation = () =>
  ({
    name: "GetFirewallRuleGroupPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Resolver.GetFirewallRuleGroupPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetFirewallRuleGroupPolicyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetFirewallRuleGroupPolicyRequest,
    output: GetFirewallRuleGroupPolicyResponse,
    errors: [
      route53ResolverErrorAccessDeniedException,
      route53ResolverErrorInternalServiceErrorException,
      route53ResolverErrorResourceNotFoundException,
      route53ResolverErrorThrottlingException,
      route53ResolverErrorValidationException,
    ],
  }) as const;

const getOutpostResolverOperation = () =>
  ({
    name: "GetOutpostResolver",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Resolver.GetOutpostResolver",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetOutpostResolverRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetOutpostResolverRequest,
    output: GetOutpostResolverResponse,
    errors: [
      route53ResolverErrorAccessDeniedException,
      route53ResolverErrorInternalServiceErrorException,
      route53ResolverErrorResourceNotFoundException,
      route53ResolverErrorThrottlingException,
      route53ResolverErrorValidationException,
    ],
  }) as const;

const getResolverConfigOperation = () =>
  ({
    name: "GetResolverConfig",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Resolver.GetResolverConfig",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetResolverConfigRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetResolverConfigRequest,
    output: GetResolverConfigResponse,
    errors: [
      route53ResolverErrorAccessDeniedException,
      route53ResolverErrorInternalServiceErrorException,
      route53ResolverErrorInvalidParameterException,
      route53ResolverErrorResourceNotFoundException,
      route53ResolverErrorThrottlingException,
      route53ResolverErrorValidationException,
    ],
  }) as const;

const getResolverDnssecConfigOperation = () =>
  ({
    name: "GetResolverDnssecConfig",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Resolver.GetResolverDnssecConfig",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetResolverDnssecConfigRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetResolverDnssecConfigRequest,
    output: GetResolverDnssecConfigResponse,
    errors: [
      route53ResolverErrorAccessDeniedException,
      route53ResolverErrorInternalServiceErrorException,
      route53ResolverErrorInvalidParameterException,
      route53ResolverErrorInvalidRequestException,
      route53ResolverErrorResourceNotFoundException,
      route53ResolverErrorThrottlingException,
    ],
  }) as const;

const getResolverEndpointOperation = () =>
  ({
    name: "GetResolverEndpoint",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Resolver.GetResolverEndpoint",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetResolverEndpointRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetResolverEndpointRequest,
    output: GetResolverEndpointResponse,
    errors: [
      route53ResolverErrorAccessDeniedException,
      route53ResolverErrorInternalServiceErrorException,
      route53ResolverErrorInvalidParameterException,
      route53ResolverErrorResourceNotFoundException,
      route53ResolverErrorThrottlingException,
    ],
  }) as const;

const getResolverQueryLogConfigOperation = () =>
  ({
    name: "GetResolverQueryLogConfig",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Resolver.GetResolverQueryLogConfig",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetResolverQueryLogConfigRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetResolverQueryLogConfigRequest,
    output: GetResolverQueryLogConfigResponse,
    errors: [
      route53ResolverErrorAccessDeniedException,
      route53ResolverErrorInternalServiceErrorException,
      route53ResolverErrorInvalidParameterException,
      route53ResolverErrorInvalidRequestException,
      route53ResolverErrorResourceNotFoundException,
      route53ResolverErrorThrottlingException,
    ],
  }) as const;

const getResolverQueryLogConfigAssociationOperation = () =>
  ({
    name: "GetResolverQueryLogConfigAssociation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Resolver.GetResolverQueryLogConfigAssociation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetResolverQueryLogConfigAssociationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetResolverQueryLogConfigAssociationRequest,
    output: GetResolverQueryLogConfigAssociationResponse,
    errors: [
      route53ResolverErrorAccessDeniedException,
      route53ResolverErrorInternalServiceErrorException,
      route53ResolverErrorInvalidParameterException,
      route53ResolverErrorInvalidRequestException,
      route53ResolverErrorResourceNotFoundException,
      route53ResolverErrorThrottlingException,
    ],
  }) as const;

const getResolverQueryLogConfigPolicyOperation = () =>
  ({
    name: "GetResolverQueryLogConfigPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Resolver.GetResolverQueryLogConfigPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetResolverQueryLogConfigPolicyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetResolverQueryLogConfigPolicyRequest,
    output: GetResolverQueryLogConfigPolicyResponse,
    errors: [
      route53ResolverErrorAccessDeniedException,
      route53ResolverErrorInternalServiceErrorException,
      route53ResolverErrorInvalidParameterException,
      route53ResolverErrorInvalidRequestException,
      route53ResolverErrorUnknownResourceException,
    ],
  }) as const;

const getResolverRuleOperation = () =>
  ({
    name: "GetResolverRule",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Resolver.GetResolverRule",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetResolverRuleRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetResolverRuleRequest,
    output: GetResolverRuleResponse,
    errors: [
      route53ResolverErrorAccessDeniedException,
      route53ResolverErrorInternalServiceErrorException,
      route53ResolverErrorInvalidParameterException,
      route53ResolverErrorResourceNotFoundException,
      route53ResolverErrorThrottlingException,
    ],
  }) as const;

const getResolverRuleAssociationOperation = () =>
  ({
    name: "GetResolverRuleAssociation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Resolver.GetResolverRuleAssociation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetResolverRuleAssociationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetResolverRuleAssociationRequest,
    output: GetResolverRuleAssociationResponse,
    errors: [
      route53ResolverErrorAccessDeniedException,
      route53ResolverErrorInternalServiceErrorException,
      route53ResolverErrorInvalidParameterException,
      route53ResolverErrorResourceNotFoundException,
      route53ResolverErrorThrottlingException,
    ],
  }) as const;

const getResolverRulePolicyOperation = () =>
  ({
    name: "GetResolverRulePolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Resolver.GetResolverRulePolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetResolverRulePolicyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetResolverRulePolicyRequest,
    output: GetResolverRulePolicyResponse,
    errors: [
      route53ResolverErrorAccessDeniedException,
      route53ResolverErrorInternalServiceErrorException,
      route53ResolverErrorInvalidParameterException,
      route53ResolverErrorUnknownResourceException,
    ],
  }) as const;

const importFirewallDomainsOperation = () =>
  ({
    name: "ImportFirewallDomains",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Resolver.ImportFirewallDomains",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: ImportFirewallDomainsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ImportFirewallDomainsRequest,
    output: ImportFirewallDomainsResponse,
    errors: [
      route53ResolverErrorAccessDeniedException,
      route53ResolverErrorConflictException,
      route53ResolverErrorInternalServiceErrorException,
      route53ResolverErrorLimitExceededException,
      route53ResolverErrorResourceNotFoundException,
      route53ResolverErrorThrottlingException,
      route53ResolverErrorValidationException,
    ],
  }) as const;

const listFirewallConfigsOperation = () =>
  ({
    name: "ListFirewallConfigs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Resolver.ListFirewallConfigs",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListFirewallConfigsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListFirewallConfigsRequest,
    output: ListFirewallConfigsResponse,
    errors: [
      route53ResolverErrorAccessDeniedException,
      route53ResolverErrorInternalServiceErrorException,
      route53ResolverErrorThrottlingException,
      route53ResolverErrorValidationException,
    ],
  }) as const;

const listFirewallDomainListsOperation = () =>
  ({
    name: "ListFirewallDomainLists",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Resolver.ListFirewallDomainLists",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListFirewallDomainListsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListFirewallDomainListsRequest,
    output: ListFirewallDomainListsResponse,
    errors: [
      route53ResolverErrorAccessDeniedException,
      route53ResolverErrorInternalServiceErrorException,
      route53ResolverErrorThrottlingException,
      route53ResolverErrorValidationException,
    ],
  }) as const;

const listFirewallDomainsOperation = () =>
  ({
    name: "ListFirewallDomains",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Resolver.ListFirewallDomains",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListFirewallDomainsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListFirewallDomainsRequest,
    output: ListFirewallDomainsResponse,
    errors: [
      route53ResolverErrorAccessDeniedException,
      route53ResolverErrorInternalServiceErrorException,
      route53ResolverErrorResourceNotFoundException,
      route53ResolverErrorThrottlingException,
      route53ResolverErrorValidationException,
    ],
  }) as const;

const listFirewallRuleDomainsOperation = () =>
  ({
    name: "ListFirewallRuleDomains",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Resolver.ListFirewallRuleDomains",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListFirewallRuleDomainsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListFirewallRuleDomainsRequest,
    output: ListFirewallRuleDomainsResponse,
    errors: [
      route53ResolverErrorAccessDeniedException,
      route53ResolverErrorInternalServiceErrorException,
      route53ResolverErrorResourceNotFoundException,
      route53ResolverErrorThrottlingException,
      route53ResolverErrorValidationException,
    ],
  }) as const;

const listFirewallRuleGroupAssociationsOperation = () =>
  ({
    name: "ListFirewallRuleGroupAssociations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Resolver.ListFirewallRuleGroupAssociations",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListFirewallRuleGroupAssociationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListFirewallRuleGroupAssociationsRequest,
    output: ListFirewallRuleGroupAssociationsResponse,
    errors: [
      route53ResolverErrorAccessDeniedException,
      route53ResolverErrorInternalServiceErrorException,
      route53ResolverErrorThrottlingException,
      route53ResolverErrorValidationException,
    ],
  }) as const;

const listFirewallRuleGroupsOperation = () =>
  ({
    name: "ListFirewallRuleGroups",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Resolver.ListFirewallRuleGroups",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListFirewallRuleGroupsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListFirewallRuleGroupsRequest,
    output: ListFirewallRuleGroupsResponse,
    errors: [
      route53ResolverErrorAccessDeniedException,
      route53ResolverErrorInternalServiceErrorException,
      route53ResolverErrorThrottlingException,
      route53ResolverErrorValidationException,
    ],
  }) as const;

const listFirewallRuleTypesOperation = () =>
  ({
    name: "ListFirewallRuleTypes",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Resolver.ListFirewallRuleTypes",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListFirewallRuleTypesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListFirewallRuleTypesRequest,
    output: ListFirewallRuleTypesResponse,
    errors: [
      route53ResolverErrorAccessDeniedException,
      route53ResolverErrorInternalServiceErrorException,
      route53ResolverErrorThrottlingException,
      route53ResolverErrorValidationException,
    ],
  }) as const;

const listFirewallRulesOperation = () =>
  ({
    name: "ListFirewallRules",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Resolver.ListFirewallRules",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListFirewallRulesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListFirewallRulesRequest,
    output: ListFirewallRulesResponse,
    errors: [
      route53ResolverErrorAccessDeniedException,
      route53ResolverErrorInternalServiceErrorException,
      route53ResolverErrorResourceNotFoundException,
      route53ResolverErrorThrottlingException,
      route53ResolverErrorValidationException,
    ],
  }) as const;

const listOutpostResolversOperation = () =>
  ({
    name: "ListOutpostResolvers",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Resolver.ListOutpostResolvers",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListOutpostResolversRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListOutpostResolversRequest,
    output: ListOutpostResolversResponse,
    errors: [
      route53ResolverErrorAccessDeniedException,
      route53ResolverErrorInternalServiceErrorException,
      route53ResolverErrorResourceNotFoundException,
      route53ResolverErrorThrottlingException,
      route53ResolverErrorValidationException,
    ],
  }) as const;

const listResolverConfigsOperation = () =>
  ({
    name: "ListResolverConfigs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Resolver.ListResolverConfigs",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListResolverConfigsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListResolverConfigsRequest,
    output: ListResolverConfigsResponse,
    errors: [
      route53ResolverErrorAccessDeniedException,
      route53ResolverErrorInternalServiceErrorException,
      route53ResolverErrorInvalidNextTokenException,
      route53ResolverErrorInvalidParameterException,
      route53ResolverErrorInvalidRequestException,
      route53ResolverErrorThrottlingException,
      route53ResolverErrorValidationException,
    ],
  }) as const;

const listResolverDnssecConfigsOperation = () =>
  ({
    name: "ListResolverDnssecConfigs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Resolver.ListResolverDnssecConfigs",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListResolverDnssecConfigsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListResolverDnssecConfigsRequest,
    output: ListResolverDnssecConfigsResponse,
    errors: [
      route53ResolverErrorAccessDeniedException,
      route53ResolverErrorInternalServiceErrorException,
      route53ResolverErrorInvalidNextTokenException,
      route53ResolverErrorInvalidParameterException,
      route53ResolverErrorInvalidRequestException,
      route53ResolverErrorThrottlingException,
    ],
  }) as const;

const listResolverEndpointIpAddressesOperation = () =>
  ({
    name: "ListResolverEndpointIpAddresses",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Resolver.ListResolverEndpointIpAddresses",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListResolverEndpointIpAddressesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListResolverEndpointIpAddressesRequest,
    output: ListResolverEndpointIpAddressesResponse,
    errors: [
      route53ResolverErrorAccessDeniedException,
      route53ResolverErrorInternalServiceErrorException,
      route53ResolverErrorInvalidNextTokenException,
      route53ResolverErrorInvalidParameterException,
      route53ResolverErrorResourceNotFoundException,
      route53ResolverErrorThrottlingException,
    ],
  }) as const;

const listResolverEndpointsOperation = () =>
  ({
    name: "ListResolverEndpoints",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Resolver.ListResolverEndpoints",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListResolverEndpointsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListResolverEndpointsRequest,
    output: ListResolverEndpointsResponse,
    errors: [
      route53ResolverErrorAccessDeniedException,
      route53ResolverErrorInternalServiceErrorException,
      route53ResolverErrorInvalidNextTokenException,
      route53ResolverErrorInvalidParameterException,
      route53ResolverErrorInvalidRequestException,
      route53ResolverErrorThrottlingException,
    ],
  }) as const;

const listResolverQueryLogConfigAssociationsOperation = () =>
  ({
    name: "ListResolverQueryLogConfigAssociations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Resolver.ListResolverQueryLogConfigAssociations",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListResolverQueryLogConfigAssociationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListResolverQueryLogConfigAssociationsRequest,
    output: ListResolverQueryLogConfigAssociationsResponse,
    errors: [
      route53ResolverErrorAccessDeniedException,
      route53ResolverErrorInternalServiceErrorException,
      route53ResolverErrorInvalidParameterException,
      route53ResolverErrorInvalidRequestException,
      route53ResolverErrorLimitExceededException,
      route53ResolverErrorThrottlingException,
    ],
  }) as const;

const listResolverQueryLogConfigsOperation = () =>
  ({
    name: "ListResolverQueryLogConfigs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Resolver.ListResolverQueryLogConfigs",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListResolverQueryLogConfigsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListResolverQueryLogConfigsRequest,
    output: ListResolverQueryLogConfigsResponse,
    errors: [
      route53ResolverErrorAccessDeniedException,
      route53ResolverErrorInternalServiceErrorException,
      route53ResolverErrorInvalidNextTokenException,
      route53ResolverErrorInvalidParameterException,
      route53ResolverErrorInvalidRequestException,
      route53ResolverErrorThrottlingException,
    ],
  }) as const;

const listResolverRuleAssociationsOperation = () =>
  ({
    name: "ListResolverRuleAssociations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Resolver.ListResolverRuleAssociations",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListResolverRuleAssociationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListResolverRuleAssociationsRequest,
    output: ListResolverRuleAssociationsResponse,
    errors: [
      route53ResolverErrorAccessDeniedException,
      route53ResolverErrorInternalServiceErrorException,
      route53ResolverErrorInvalidNextTokenException,
      route53ResolverErrorInvalidParameterException,
      route53ResolverErrorInvalidRequestException,
      route53ResolverErrorThrottlingException,
    ],
  }) as const;

const listResolverRulesOperation = () =>
  ({
    name: "ListResolverRules",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Resolver.ListResolverRules",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListResolverRulesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListResolverRulesRequest,
    output: ListResolverRulesResponse,
    errors: [
      route53ResolverErrorAccessDeniedException,
      route53ResolverErrorInternalServiceErrorException,
      route53ResolverErrorInvalidNextTokenException,
      route53ResolverErrorInvalidParameterException,
      route53ResolverErrorInvalidRequestException,
      route53ResolverErrorThrottlingException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Resolver.ListTagsForResource",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListTagsForResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponse,
    errors: [
      route53ResolverErrorAccessDeniedException,
      route53ResolverErrorInternalServiceErrorException,
      route53ResolverErrorInvalidNextTokenException,
      route53ResolverErrorInvalidParameterException,
      route53ResolverErrorInvalidRequestException,
      route53ResolverErrorResourceNotFoundException,
      route53ResolverErrorThrottlingException,
    ],
  }) as const;

const putFirewallRuleGroupPolicyOperation = () =>
  ({
    name: "PutFirewallRuleGroupPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Resolver.PutFirewallRuleGroupPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: PutFirewallRuleGroupPolicyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PutFirewallRuleGroupPolicyRequest,
    output: PutFirewallRuleGroupPolicyResponse,
    errors: [
      route53ResolverErrorAccessDeniedException,
      route53ResolverErrorInternalServiceErrorException,
      route53ResolverErrorResourceNotFoundException,
      route53ResolverErrorThrottlingException,
      route53ResolverErrorValidationException,
    ],
  }) as const;

const putResolverQueryLogConfigPolicyOperation = () =>
  ({
    name: "PutResolverQueryLogConfigPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Resolver.PutResolverQueryLogConfigPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: PutResolverQueryLogConfigPolicyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PutResolverQueryLogConfigPolicyRequest,
    output: PutResolverQueryLogConfigPolicyResponse,
    errors: [
      route53ResolverErrorAccessDeniedException,
      route53ResolverErrorInternalServiceErrorException,
      route53ResolverErrorInvalidParameterException,
      route53ResolverErrorInvalidPolicyDocument,
      route53ResolverErrorInvalidRequestException,
      route53ResolverErrorUnknownResourceException,
    ],
  }) as const;

const putResolverRulePolicyOperation = () =>
  ({
    name: "PutResolverRulePolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Resolver.PutResolverRulePolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: PutResolverRulePolicyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PutResolverRulePolicyRequest,
    output: PutResolverRulePolicyResponse,
    errors: [
      route53ResolverErrorAccessDeniedException,
      route53ResolverErrorInternalServiceErrorException,
      route53ResolverErrorInvalidParameterException,
      route53ResolverErrorInvalidPolicyDocument,
      route53ResolverErrorUnknownResourceException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Resolver.TagResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: TagResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: TagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      route53ResolverErrorAccessDeniedException,
      route53ResolverErrorInternalServiceErrorException,
      route53ResolverErrorInvalidParameterException,
      route53ResolverErrorInvalidRequestException,
      route53ResolverErrorInvalidTagException,
      route53ResolverErrorLimitExceededException,
      route53ResolverErrorResourceNotFoundException,
      route53ResolverErrorThrottlingException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Resolver.UntagResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UntagResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UntagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      route53ResolverErrorAccessDeniedException,
      route53ResolverErrorInternalServiceErrorException,
      route53ResolverErrorInvalidParameterException,
      route53ResolverErrorInvalidRequestException,
      route53ResolverErrorResourceNotFoundException,
      route53ResolverErrorThrottlingException,
    ],
  }) as const;

const updateFirewallConfigOperation = () =>
  ({
    name: "UpdateFirewallConfig",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Resolver.UpdateFirewallConfig",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateFirewallConfigRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateFirewallConfigRequest,
    output: UpdateFirewallConfigResponse,
    errors: [
      route53ResolverErrorAccessDeniedException,
      route53ResolverErrorInternalServiceErrorException,
      route53ResolverErrorResourceNotFoundException,
      route53ResolverErrorThrottlingException,
      route53ResolverErrorValidationException,
    ],
  }) as const;

const updateFirewallDomainsOperation = () =>
  ({
    name: "UpdateFirewallDomains",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Resolver.UpdateFirewallDomains",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateFirewallDomainsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateFirewallDomainsRequest,
    output: UpdateFirewallDomainsResponse,
    errors: [
      route53ResolverErrorAccessDeniedException,
      route53ResolverErrorConflictException,
      route53ResolverErrorInternalServiceErrorException,
      route53ResolverErrorLimitExceededException,
      route53ResolverErrorResourceNotFoundException,
      route53ResolverErrorThrottlingException,
      route53ResolverErrorValidationException,
    ],
  }) as const;

const updateFirewallRuleOperation = () =>
  ({
    name: "UpdateFirewallRule",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Resolver.UpdateFirewallRule",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateFirewallRuleRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateFirewallRuleRequest,
    output: UpdateFirewallRuleResponse,
    errors: [
      route53ResolverErrorAccessDeniedException,
      route53ResolverErrorConflictException,
      route53ResolverErrorInternalServiceErrorException,
      route53ResolverErrorResourceNotFoundException,
      route53ResolverErrorThrottlingException,
      route53ResolverErrorValidationException,
    ],
  }) as const;

const updateFirewallRuleGroupAssociationOperation = () =>
  ({
    name: "UpdateFirewallRuleGroupAssociation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Resolver.UpdateFirewallRuleGroupAssociation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateFirewallRuleGroupAssociationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateFirewallRuleGroupAssociationRequest,
    output: UpdateFirewallRuleGroupAssociationResponse,
    errors: [
      route53ResolverErrorAccessDeniedException,
      route53ResolverErrorConflictException,
      route53ResolverErrorInternalServiceErrorException,
      route53ResolverErrorResourceNotFoundException,
      route53ResolverErrorThrottlingException,
      route53ResolverErrorValidationException,
    ],
  }) as const;

const updateOutpostResolverOperation = () =>
  ({
    name: "UpdateOutpostResolver",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Resolver.UpdateOutpostResolver",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateOutpostResolverRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateOutpostResolverRequest,
    output: UpdateOutpostResolverResponse,
    errors: [
      route53ResolverErrorAccessDeniedException,
      route53ResolverErrorConflictException,
      route53ResolverErrorInternalServiceErrorException,
      route53ResolverErrorResourceNotFoundException,
      route53ResolverErrorServiceQuotaExceededException,
      route53ResolverErrorThrottlingException,
      route53ResolverErrorValidationException,
    ],
  }) as const;

const updateResolverConfigOperation = () =>
  ({
    name: "UpdateResolverConfig",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Resolver.UpdateResolverConfig",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateResolverConfigRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateResolverConfigRequest,
    output: UpdateResolverConfigResponse,
    errors: [
      route53ResolverErrorAccessDeniedException,
      route53ResolverErrorInternalServiceErrorException,
      route53ResolverErrorInvalidParameterException,
      route53ResolverErrorInvalidRequestException,
      route53ResolverErrorLimitExceededException,
      route53ResolverErrorResourceNotFoundException,
      route53ResolverErrorResourceUnavailableException,
      route53ResolverErrorThrottlingException,
      route53ResolverErrorValidationException,
    ],
  }) as const;

const updateResolverDnssecConfigOperation = () =>
  ({
    name: "UpdateResolverDnssecConfig",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Resolver.UpdateResolverDnssecConfig",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateResolverDnssecConfigRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateResolverDnssecConfigRequest,
    output: UpdateResolverDnssecConfigResponse,
    errors: [
      route53ResolverErrorAccessDeniedException,
      route53ResolverErrorInternalServiceErrorException,
      route53ResolverErrorInvalidParameterException,
      route53ResolverErrorInvalidRequestException,
      route53ResolverErrorResourceNotFoundException,
      route53ResolverErrorThrottlingException,
    ],
  }) as const;

const updateResolverEndpointOperation = () =>
  ({
    name: "UpdateResolverEndpoint",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Resolver.UpdateResolverEndpoint",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateResolverEndpointRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateResolverEndpointRequest,
    output: UpdateResolverEndpointResponse,
    errors: [
      route53ResolverErrorAccessDeniedException,
      route53ResolverErrorInternalServiceErrorException,
      route53ResolverErrorInvalidParameterException,
      route53ResolverErrorInvalidRequestException,
      route53ResolverErrorResourceNotFoundException,
      route53ResolverErrorThrottlingException,
    ],
  }) as const;

const updateResolverRuleOperation = () =>
  ({
    name: "UpdateResolverRule",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53Resolver.UpdateResolverRule",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateResolverRuleRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateResolverRuleRequest,
    output: UpdateResolverRuleResponse,
    errors: [
      route53ResolverErrorAccessDeniedException,
      route53ResolverErrorInternalServiceErrorException,
      route53ResolverErrorInvalidParameterException,
      route53ResolverErrorInvalidRequestException,
      route53ResolverErrorLimitExceededException,
      route53ResolverErrorResourceNotFoundException,
      route53ResolverErrorResourceUnavailableException,
      route53ResolverErrorThrottlingException,
    ],
  }) as const;

/** Associates a FirewallRuleGroup with a VPC, to provide DNS filtering for the VPC. */
export const makeAssociateFirewallRuleGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ResolverService)(
      associateFirewallRuleGroupOperation(),
    ),
  );

/** Adds IP addresses to an inbound or an outbound Resolver endpoint. If you want to add more than one IP address, submit one AssociateResolverEndpointIpAddress request for each IP address. */
export const makeAssociateResolverEndpointIpAddress = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ResolverService)(
      associateResolverEndpointIpAddressOperation(),
    ),
  );

/** Associates an Amazon VPC with a specified query logging configuration. Route 53 Resolver logs DNS queries that originate in all of the Amazon VPCs that are associated with a specified query logging configuration. To associate more than one VPC with a configuration, submit one AssociateResolverQueryLogConfig request for each VPC. */
export const makeAssociateResolverQueryLogConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ResolverService)(
      associateResolverQueryLogConfigOperation(),
    ),
  );

/** Associates a Resolver rule with a VPC. When you associate a rule with a VPC, Resolver forwards all DNS queries for the domain name that is specified in the rule and that originate in the VPC. The queries are forwarded to the IP addresses for the DNS resolvers that are specified in the rule. For more information about rules, see CreateResolverRule. */
export const makeAssociateResolverRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ResolverService)(associateResolverRuleOperation()),
  );

/** Creates multiple DNS Firewall rules in the specified rule group. */
export const makeBatchCreateFirewallRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ResolverService)(
      batchCreateFirewallRuleOperation(),
    ),
  );

/** Deletes multiple DNS Firewall rules from the specified rule group. Deleting an AutoAllowlist rule also deletes its managed domain list and the domains that you allowed. */
export const makeBatchDeleteFirewallRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ResolverService)(
      batchDeleteFirewallRuleOperation(),
    ),
  );

/** Updates multiple DNS Firewall rules in the specified rule group. */
export const makeBatchUpdateFirewallRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ResolverService)(
      batchUpdateFirewallRuleOperation(),
    ),
  );

/** Creates an empty firewall domain list for use in DNS Firewall rules. You can populate the domains for the new list with a file, using ImportFirewallDomains, or with domain strings, using UpdateFirewallDomains. */
export const makeCreateFirewallDomainList = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ResolverService)(
      createFirewallDomainListOperation(),
    ),
  );

/** Creates a single DNS Firewall rule in the specified rule group. The rule can use any one of the following match sources, and the chosen source must be supplied through the matching request field — they are mutually exclusive: */
export const makeCreateFirewallRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ResolverService)(createFirewallRuleOperation()),
  );

/** Creates an empty DNS Firewall rule group for filtering DNS network traffic in a VPC. You can add rules to the new rule group by calling CreateFirewallRule. */
export const makeCreateFirewallRuleGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ResolverService)(
      createFirewallRuleGroupOperation(),
    ),
  );

/** Creates a Route 53 Resolver on an Outpost. */
export const makeCreateOutpostResolver = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ResolverService)(createOutpostResolverOperation()),
  );

/** Creates a Resolver endpoint. There are two types of Resolver endpoints, inbound and outbound: */
export const makeCreateResolverEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ResolverService)(
      createResolverEndpointOperation(),
    ),
  );

/** Creates a Resolver query logging configuration, which defines where you want Resolver to save DNS query logs that originate in your VPCs. Resolver can log queries only for VPCs that are in the same Region as the query logging configuration. */
export const makeCreateResolverQueryLogConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ResolverService)(
      createResolverQueryLogConfigOperation(),
    ),
  );

/** For DNS queries that originate in your VPCs, specifies which Resolver endpoint the queries pass through, one domain name that you want to forward to your network, and the IP addresses of the DNS resolvers in your network. */
export const makeCreateResolverRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ResolverService)(createResolverRuleOperation()),
  );

/** Deletes the specified domain list. */
export const makeDeleteFirewallDomainList = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ResolverService)(
      deleteFirewallDomainListOperation(),
    ),
  );

/** Deletes the specified firewall rule. Identify the rule using either FirewallDomainListId (for domain-list and DNS Firewall Advanced rules) or FirewallThreatProtectionId (for partner-managed and DNS Firewall Advanced rules) — together with FirewallRuleGroupId. */
export const makeDeleteFirewallRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ResolverService)(deleteFirewallRuleOperation()),
  );

/** Deletes the specified firewall rule group. */
export const makeDeleteFirewallRuleGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ResolverService)(
      deleteFirewallRuleGroupOperation(),
    ),
  );

/** Deletes a Resolver on the Outpost. */
export const makeDeleteOutpostResolver = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ResolverService)(deleteOutpostResolverOperation()),
  );

/** Deletes a Resolver endpoint. The effect of deleting a Resolver endpoint depends on whether it's an inbound or an outbound Resolver endpoint: */
export const makeDeleteResolverEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ResolverService)(
      deleteResolverEndpointOperation(),
    ),
  );

/** Deletes a query logging configuration. When you delete a configuration, Resolver stops logging DNS queries for all of the Amazon VPCs that are associated with the configuration. This also applies if the query logging configuration is shared with other Amazon Web Services accounts, and the other accounts have associated VPCs with the shared configuration. */
export const makeDeleteResolverQueryLogConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ResolverService)(
      deleteResolverQueryLogConfigOperation(),
    ),
  );

/** Deletes a Resolver rule. Before you can delete a Resolver rule, you must disassociate it from all the VPCs that you associated the Resolver rule with. For more information, see DisassociateResolverRule. */
export const makeDeleteResolverRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ResolverService)(deleteResolverRuleOperation()),
  );

/** Disassociates a FirewallRuleGroup from a VPC, to remove DNS filtering from the VPC. */
export const makeDisassociateFirewallRuleGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ResolverService)(
      disassociateFirewallRuleGroupOperation(),
    ),
  );

/** Removes IP addresses from an inbound or an outbound Resolver endpoint. If you want to remove more than one IP address, submit one DisassociateResolverEndpointIpAddress request for each IP address. */
export const makeDisassociateResolverEndpointIpAddress = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ResolverService)(
      disassociateResolverEndpointIpAddressOperation(),
    ),
  );

/** Disassociates a VPC from a query logging configuration. */
export const makeDisassociateResolverQueryLogConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ResolverService)(
      disassociateResolverQueryLogConfigOperation(),
    ),
  );

/** Removes the association between a specified Resolver rule and a specified VPC. */
export const makeDisassociateResolverRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ResolverService)(
      disassociateResolverRuleOperation(),
    ),
  );

/** Retrieves the configuration of the firewall behavior provided by DNS Firewall for a single VPC from Amazon Virtual Private Cloud (Amazon VPC). */
export const makeGetFirewallConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ResolverService)(getFirewallConfigOperation()),
  );

/** Retrieves the specified firewall domain list. */
export const makeGetFirewallDomainList = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ResolverService)(getFirewallDomainListOperation()),
  );

/** Retrieves the specified firewall rule group. */
export const makeGetFirewallRuleGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ResolverService)(getFirewallRuleGroupOperation()),
  );

/** Retrieves a firewall rule group association, which enables DNS filtering for a VPC with one rule group. A VPC can have more than one firewall rule group association, and a rule group can be associated with more than one VPC. */
export const makeGetFirewallRuleGroupAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ResolverService)(
      getFirewallRuleGroupAssociationOperation(),
    ),
  );

/** Returns the Identity and Access Management (Amazon Web Services IAM) policy for sharing the specified rule group. You can use the policy to share the rule group using Resource Access Manager (RAM). */
export const makeGetFirewallRuleGroupPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ResolverService)(
      getFirewallRuleGroupPolicyOperation(),
    ),
  );

/** Gets information about a specified Resolver on the Outpost, such as its instance count and type, name, and the current status of the Resolver. */
export const makeGetOutpostResolver = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ResolverService)(getOutpostResolverOperation()),
  );

/** Retrieves the behavior configuration of Route 53 Resolver behavior for a single VPC from Amazon Virtual Private Cloud. */
export const makeGetResolverConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ResolverService)(getResolverConfigOperation()),
  );

/** Gets DNSSEC validation information for a specified resource. */
export const makeGetResolverDnssecConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ResolverService)(
      getResolverDnssecConfigOperation(),
    ),
  );

/** Gets information about a specified Resolver endpoint, such as whether it's an inbound or an outbound Resolver endpoint, and the current status of the endpoint. */
export const makeGetResolverEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ResolverService)(getResolverEndpointOperation()),
  );

/** Gets information about a specified Resolver query logging configuration, such as the number of VPCs that the configuration is logging queries for and the location that logs are sent to. */
export const makeGetResolverQueryLogConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ResolverService)(
      getResolverQueryLogConfigOperation(),
    ),
  );

/** Gets information about a specified association between a Resolver query logging configuration and an Amazon VPC. When you associate a VPC with a query logging configuration, Resolver logs DNS queries that originate in that VPC. */
export const makeGetResolverQueryLogConfigAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ResolverService)(
      getResolverQueryLogConfigAssociationOperation(),
    ),
  );

/** Gets information about a query logging policy. A query logging policy specifies the Resolver query logging operations and resources that you want to allow another Amazon Web Services account to be able to use. */
export const makeGetResolverQueryLogConfigPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ResolverService)(
      getResolverQueryLogConfigPolicyOperation(),
    ),
  );

/** Gets information about a specified Resolver rule, such as the domain name that the rule forwards DNS queries for and the ID of the outbound Resolver endpoint that the rule is associated with. */
export const makeGetResolverRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ResolverService)(getResolverRuleOperation()),
  );

/** Gets information about an association between a specified Resolver rule and a VPC. You associate a Resolver rule and a VPC using AssociateResolverRule. */
export const makeGetResolverRuleAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ResolverService)(
      getResolverRuleAssociationOperation(),
    ),
  );

/** Gets information about the Resolver rule policy for a specified rule. A Resolver rule policy includes the rule that you want to share with another account, the account that you want to share the rule with, and the Resolver operations that you want to allow the account to use. */
export const makeGetResolverRulePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ResolverService)(getResolverRulePolicyOperation()),
  );

/** Imports domain names from a file into a domain list, for use in a DNS firewall rule group. */
export const makeImportFirewallDomains = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ResolverService)(importFirewallDomainsOperation()),
  );

/** Retrieves the firewall configurations that you have defined. DNS Firewall uses the configurations to manage firewall behavior for your VPCs. This call returns one page. Use listFirewallConfigsPages to read subsequent pages. */
export const makeListFirewallConfigs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ResolverService)(listFirewallConfigsOperation()),
  );

/** Retrieves the firewall domain lists that you have defined. For each firewall domain list, you can retrieve the domains that are defined for a list by calling ListFirewallDomains. This call returns one page. Use listFirewallDomainListsPages to read subsequent pages. */
export const makeListFirewallDomainLists = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ResolverService)(
      listFirewallDomainListsOperation(),
    ),
  );

/** Retrieves the domains that you have defined for the specified firewall domain list. This call returns one page. Use listFirewallDomainsPages to read subsequent pages. */
export const makeListFirewallDomains = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ResolverService)(listFirewallDomainsOperation()),
  );

/** Retrieves the domains of an AutoAllowlist firewall rule. Only the owner of the rule group can call this operation. Results are paginated. Use MaxResults and NextToken to retrieve additional domains. This call returns one page. Use listFirewallRuleDomainsPages to read subsequent pages. */
export const makeListFirewallRuleDomains = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ResolverService)(
      listFirewallRuleDomainsOperation(),
    ),
  );

/** Retrieves the firewall rule group associations that you have defined. Each association enables DNS filtering for a VPC with one rule group. This call returns one page. Use listFirewallRuleGroupAssociationsPages to read subsequent pages. */
export const makeListFirewallRuleGroupAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ResolverService)(
      listFirewallRuleGroupAssociationsOperation(),
    ),
  );

/** Retrieves the minimal high-level information for the rule groups that you have defined. This call returns one page. Use listFirewallRuleGroupsPages to read subsequent pages. */
export const makeListFirewallRuleGroups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ResolverService)(
      listFirewallRuleGroupsOperation(),
    ),
  );

/** Retrieves the rule-type variants that can be used in the FirewallRuleType field of CreateFirewallRule and UpdateFirewallRule. Each returned FirewallRuleTypeDefinition identifies one variant + value combination — for example, FirewallAdvancedContentCategory + VIOLENCE_AND_HATE_SPEECH, or PartnerThreatProtection + a partner-managed feed. This call returns one page. Use listFirewallRuleTypesPages to read subsequent pages. */
export const makeListFirewallRuleTypes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ResolverService)(listFirewallRuleTypesOperation()),
  );

/** Retrieves the firewall rules that you have defined for the specified firewall rule group. DNS Firewall uses the rules in a rule group to filter DNS network traffic for a VPC. This call returns one page. Use listFirewallRulesPages to read subsequent pages. */
export const makeListFirewallRules = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ResolverService)(listFirewallRulesOperation()),
  );

/** Lists all the Resolvers on Outposts that were created using the current Amazon Web Services account. This call returns one page. Use listOutpostResolversPages to read subsequent pages. */
export const makeListOutpostResolvers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ResolverService)(listOutpostResolversOperation()),
  );

/** Retrieves the Resolver configurations that you have defined. Route 53 Resolver uses the configurations to manage DNS resolution behavior for your VPCs. This call returns one page. Use listResolverConfigsPages to read subsequent pages. */
export const makeListResolverConfigs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ResolverService)(listResolverConfigsOperation()),
  );

/** Lists the configurations for DNSSEC validation that are associated with the current Amazon Web Services account. This call returns one page. Use listResolverDnssecConfigsPages to read subsequent pages. */
export const makeListResolverDnssecConfigs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ResolverService)(
      listResolverDnssecConfigsOperation(),
    ),
  );

/** Gets the IP addresses for a specified Resolver endpoint. This call returns one page. Use listResolverEndpointIpAddressesPages to read subsequent pages. */
export const makeListResolverEndpointIpAddresses = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ResolverService)(
      listResolverEndpointIpAddressesOperation(),
    ),
  );

/** Lists all the Resolver endpoints that were created using the current Amazon Web Services account. This call returns one page. Use listResolverEndpointsPages to read subsequent pages. */
export const makeListResolverEndpoints = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ResolverService)(listResolverEndpointsOperation()),
  );

/** Lists information about associations between Amazon VPCs and query logging configurations. This call returns one page. Use listResolverQueryLogConfigAssociationsPages to read subsequent pages. */
export const makeListResolverQueryLogConfigAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ResolverService)(
      listResolverQueryLogConfigAssociationsOperation(),
    ),
  );

/** Lists information about the specified query logging configurations. Each configuration defines where you want Resolver to save DNS query logs and specifies the VPCs that you want to log queries for. This call returns one page. Use listResolverQueryLogConfigsPages to read subsequent pages. */
export const makeListResolverQueryLogConfigs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ResolverService)(
      listResolverQueryLogConfigsOperation(),
    ),
  );

/** Lists the associations that were created between Resolver rules and VPCs using the current Amazon Web Services account. This call returns one page. Use listResolverRuleAssociationsPages to read subsequent pages. */
export const makeListResolverRuleAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ResolverService)(
      listResolverRuleAssociationsOperation(),
    ),
  );

/** Lists the Resolver rules that were created using the current Amazon Web Services account. This call returns one page. Use listResolverRulesPages to read subsequent pages. */
export const makeListResolverRules = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ResolverService)(listResolverRulesOperation()),
  );

/** Lists the tags that you associated with the specified resource. This call returns one page. Use listTagsForResourcePages to read subsequent pages. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ResolverService)(listTagsForResourceOperation()),
  );

/** Attaches an Identity and Access Management (Amazon Web Services IAM) policy for sharing the rule group. You can use the policy to share the rule group using Resource Access Manager (RAM). */
export const makePutFirewallRuleGroupPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ResolverService)(
      putFirewallRuleGroupPolicyOperation(),
    ),
  );

/** Specifies an Amazon Web Services account that you want to share a query logging configuration with, the query logging configuration that you want to share, and the operations that you want the account to be able to perform on the configuration. */
export const makePutResolverQueryLogConfigPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ResolverService)(
      putResolverQueryLogConfigPolicyOperation(),
    ),
  );

/** Specifies an Amazon Web Services rule that you want to share with another account, the account that you want to share the rule with, and the operations that you want the account to be able to perform on the rule. */
export const makePutResolverRulePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ResolverService)(putResolverRulePolicyOperation()),
  );

/** Adds one or more tags to a specified resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ResolverService)(tagResourceOperation()),
  );

/** Removes one or more tags from a specified resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ResolverService)(untagResourceOperation()),
  );

/** Updates the configuration of the firewall behavior provided by DNS Firewall for a single VPC from Amazon Virtual Private Cloud (Amazon VPC). */
export const makeUpdateFirewallConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ResolverService)(updateFirewallConfigOperation()),
  );

/** Updates the firewall domain list from an array of domain specifications. */
export const makeUpdateFirewallDomains = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ResolverService)(updateFirewallDomainsOperation()),
  );

/** Updates the specified firewall rule. The rule's FirewallRuleType, FirewallDomainListId, and top-level DnsThreatProtection match source cannot be changed after creation. Rules whose Status is CREATING or CREATION_FAILED cannot be updated; remove a failed rule with DeleteFirewallRule. */
export const makeUpdateFirewallRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ResolverService)(updateFirewallRuleOperation()),
  );

/** Changes the association of a FirewallRuleGroup with a VPC. The association enables DNS filtering for the VPC. */
export const makeUpdateFirewallRuleGroupAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ResolverService)(
      updateFirewallRuleGroupAssociationOperation(),
    ),
  );

/** You can use UpdateOutpostResolver to update the instance count, type, or name of a Resolver on an Outpost. */
export const makeUpdateOutpostResolver = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ResolverService)(updateOutpostResolverOperation()),
  );

/** Updates the behavior configuration of Route 53 Resolver behavior for a single VPC from Amazon Virtual Private Cloud. */
export const makeUpdateResolverConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ResolverService)(updateResolverConfigOperation()),
  );

/** Updates an existing DNSSEC validation configuration. If there is no existing DNSSEC validation configuration, one is created. */
export const makeUpdateResolverDnssecConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ResolverService)(
      updateResolverDnssecConfigOperation(),
    ),
  );

/** Updates the name, or endpoint type for an inbound or an outbound Resolver endpoint. You can only update between IPV4 and DUALSTACK, IPV6 endpoint type can't be updated to other type. */
export const makeUpdateResolverEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ResolverService)(
      updateResolverEndpointOperation(),
    ),
  );

/** Updates settings for a specified Resolver rule. ResolverRuleId is required, and all other parameters are optional. If you don't specify a parameter, it retains its current value. */
export const makeUpdateResolverRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53ResolverService)(updateResolverRuleOperation()),
  );

/** The makeRoute53ResolverClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeRoute53ResolverClient = /* @__PURE__ */ map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(route53ResolverService);
    const bindOperationPages = aws.bindOperationPages(route53ResolverService);
    const listFirewallConfigsOperationDefinition =
      listFirewallConfigsOperation();
    const listFirewallDomainListsOperationDefinition =
      listFirewallDomainListsOperation();
    const listFirewallDomainsOperationDefinition =
      listFirewallDomainsOperation();
    const listFirewallRuleDomainsOperationDefinition =
      listFirewallRuleDomainsOperation();
    const listFirewallRuleGroupAssociationsOperationDefinition =
      listFirewallRuleGroupAssociationsOperation();
    const listFirewallRuleGroupsOperationDefinition =
      listFirewallRuleGroupsOperation();
    const listFirewallRuleTypesOperationDefinition =
      listFirewallRuleTypesOperation();
    const listFirewallRulesOperationDefinition = listFirewallRulesOperation();
    const listOutpostResolversOperationDefinition =
      listOutpostResolversOperation();
    const listResolverConfigsOperationDefinition =
      listResolverConfigsOperation();
    const listResolverDnssecConfigsOperationDefinition =
      listResolverDnssecConfigsOperation();
    const listResolverEndpointIpAddressesOperationDefinition =
      listResolverEndpointIpAddressesOperation();
    const listResolverEndpointsOperationDefinition =
      listResolverEndpointsOperation();
    const listResolverQueryLogConfigAssociationsOperationDefinition =
      listResolverQueryLogConfigAssociationsOperation();
    const listResolverQueryLogConfigsOperationDefinition =
      listResolverQueryLogConfigsOperation();
    const listResolverRuleAssociationsOperationDefinition =
      listResolverRuleAssociationsOperation();
    const listResolverRulesOperationDefinition = listResolverRulesOperation();
    const listTagsForResourceOperationDefinition =
      listTagsForResourceOperation();
    return {
      /** Associates a FirewallRuleGroup with a VPC, to provide DNS filtering for the VPC. */
      associateFirewallRuleGroup: bindOperation(
        associateFirewallRuleGroupOperation(),
      ),
      /** Adds IP addresses to an inbound or an outbound Resolver endpoint. If you want to add more than one IP address, submit one AssociateResolverEndpointIpAddress request for each IP address. */
      associateResolverEndpointIpAddress: bindOperation(
        associateResolverEndpointIpAddressOperation(),
      ),
      /** Associates an Amazon VPC with a specified query logging configuration. Route 53 Resolver logs DNS queries that originate in all of the Amazon VPCs that are associated with a specified query logging configuration. To associate more than one VPC with a configuration, submit one AssociateResolverQueryLogConfig request for each VPC. */
      associateResolverQueryLogConfig: bindOperation(
        associateResolverQueryLogConfigOperation(),
      ),
      /** Associates a Resolver rule with a VPC. When you associate a rule with a VPC, Resolver forwards all DNS queries for the domain name that is specified in the rule and that originate in the VPC. The queries are forwarded to the IP addresses for the DNS resolvers that are specified in the rule. For more information about rules, see CreateResolverRule. */
      associateResolverRule: bindOperation(associateResolverRuleOperation()),
      /** Creates multiple DNS Firewall rules in the specified rule group. */
      batchCreateFirewallRule: bindOperation(
        batchCreateFirewallRuleOperation(),
      ),
      /** Deletes multiple DNS Firewall rules from the specified rule group. Deleting an AutoAllowlist rule also deletes its managed domain list and the domains that you allowed. */
      batchDeleteFirewallRule: bindOperation(
        batchDeleteFirewallRuleOperation(),
      ),
      /** Updates multiple DNS Firewall rules in the specified rule group. */
      batchUpdateFirewallRule: bindOperation(
        batchUpdateFirewallRuleOperation(),
      ),
      /** Creates an empty firewall domain list for use in DNS Firewall rules. You can populate the domains for the new list with a file, using ImportFirewallDomains, or with domain strings, using UpdateFirewallDomains. */
      createFirewallDomainList: bindOperation(
        createFirewallDomainListOperation(),
      ),
      /** Creates a single DNS Firewall rule in the specified rule group. The rule can use any one of the following match sources, and the chosen source must be supplied through the matching request field — they are mutually exclusive: */
      createFirewallRule: bindOperation(createFirewallRuleOperation()),
      /** Creates an empty DNS Firewall rule group for filtering DNS network traffic in a VPC. You can add rules to the new rule group by calling CreateFirewallRule. */
      createFirewallRuleGroup: bindOperation(
        createFirewallRuleGroupOperation(),
      ),
      /** Creates a Route 53 Resolver on an Outpost. */
      createOutpostResolver: bindOperation(createOutpostResolverOperation()),
      /** Creates a Resolver endpoint. There are two types of Resolver endpoints, inbound and outbound: */
      createResolverEndpoint: bindOperation(createResolverEndpointOperation()),
      /** Creates a Resolver query logging configuration, which defines where you want Resolver to save DNS query logs that originate in your VPCs. Resolver can log queries only for VPCs that are in the same Region as the query logging configuration. */
      createResolverQueryLogConfig: bindOperation(
        createResolverQueryLogConfigOperation(),
      ),
      /** For DNS queries that originate in your VPCs, specifies which Resolver endpoint the queries pass through, one domain name that you want to forward to your network, and the IP addresses of the DNS resolvers in your network. */
      createResolverRule: bindOperation(createResolverRuleOperation()),
      /** Deletes the specified domain list. */
      deleteFirewallDomainList: bindOperation(
        deleteFirewallDomainListOperation(),
      ),
      /** Deletes the specified firewall rule. Identify the rule using either FirewallDomainListId (for domain-list and DNS Firewall Advanced rules) or FirewallThreatProtectionId (for partner-managed and DNS Firewall Advanced rules) — together with FirewallRuleGroupId. */
      deleteFirewallRule: bindOperation(deleteFirewallRuleOperation()),
      /** Deletes the specified firewall rule group. */
      deleteFirewallRuleGroup: bindOperation(
        deleteFirewallRuleGroupOperation(),
      ),
      /** Deletes a Resolver on the Outpost. */
      deleteOutpostResolver: bindOperation(deleteOutpostResolverOperation()),
      /** Deletes a Resolver endpoint. The effect of deleting a Resolver endpoint depends on whether it's an inbound or an outbound Resolver endpoint: */
      deleteResolverEndpoint: bindOperation(deleteResolverEndpointOperation()),
      /** Deletes a query logging configuration. When you delete a configuration, Resolver stops logging DNS queries for all of the Amazon VPCs that are associated with the configuration. This also applies if the query logging configuration is shared with other Amazon Web Services accounts, and the other accounts have associated VPCs with the shared configuration. */
      deleteResolverQueryLogConfig: bindOperation(
        deleteResolverQueryLogConfigOperation(),
      ),
      /** Deletes a Resolver rule. Before you can delete a Resolver rule, you must disassociate it from all the VPCs that you associated the Resolver rule with. For more information, see DisassociateResolverRule. */
      deleteResolverRule: bindOperation(deleteResolverRuleOperation()),
      /** Disassociates a FirewallRuleGroup from a VPC, to remove DNS filtering from the VPC. */
      disassociateFirewallRuleGroup: bindOperation(
        disassociateFirewallRuleGroupOperation(),
      ),
      /** Removes IP addresses from an inbound or an outbound Resolver endpoint. If you want to remove more than one IP address, submit one DisassociateResolverEndpointIpAddress request for each IP address. */
      disassociateResolverEndpointIpAddress: bindOperation(
        disassociateResolverEndpointIpAddressOperation(),
      ),
      /** Disassociates a VPC from a query logging configuration. */
      disassociateResolverQueryLogConfig: bindOperation(
        disassociateResolverQueryLogConfigOperation(),
      ),
      /** Removes the association between a specified Resolver rule and a specified VPC. */
      disassociateResolverRule: bindOperation(
        disassociateResolverRuleOperation(),
      ),
      /** Retrieves the configuration of the firewall behavior provided by DNS Firewall for a single VPC from Amazon Virtual Private Cloud (Amazon VPC). */
      getFirewallConfig: bindOperation(getFirewallConfigOperation()),
      /** Retrieves the specified firewall domain list. */
      getFirewallDomainList: bindOperation(getFirewallDomainListOperation()),
      /** Retrieves the specified firewall rule group. */
      getFirewallRuleGroup: bindOperation(getFirewallRuleGroupOperation()),
      /** Retrieves a firewall rule group association, which enables DNS filtering for a VPC with one rule group. A VPC can have more than one firewall rule group association, and a rule group can be associated with more than one VPC. */
      getFirewallRuleGroupAssociation: bindOperation(
        getFirewallRuleGroupAssociationOperation(),
      ),
      /** Returns the Identity and Access Management (Amazon Web Services IAM) policy for sharing the specified rule group. You can use the policy to share the rule group using Resource Access Manager (RAM). */
      getFirewallRuleGroupPolicy: bindOperation(
        getFirewallRuleGroupPolicyOperation(),
      ),
      /** Gets information about a specified Resolver on the Outpost, such as its instance count and type, name, and the current status of the Resolver. */
      getOutpostResolver: bindOperation(getOutpostResolverOperation()),
      /** Retrieves the behavior configuration of Route 53 Resolver behavior for a single VPC from Amazon Virtual Private Cloud. */
      getResolverConfig: bindOperation(getResolverConfigOperation()),
      /** Gets DNSSEC validation information for a specified resource. */
      getResolverDnssecConfig: bindOperation(
        getResolverDnssecConfigOperation(),
      ),
      /** Gets information about a specified Resolver endpoint, such as whether it's an inbound or an outbound Resolver endpoint, and the current status of the endpoint. */
      getResolverEndpoint: bindOperation(getResolverEndpointOperation()),
      /** Gets information about a specified Resolver query logging configuration, such as the number of VPCs that the configuration is logging queries for and the location that logs are sent to. */
      getResolverQueryLogConfig: bindOperation(
        getResolverQueryLogConfigOperation(),
      ),
      /** Gets information about a specified association between a Resolver query logging configuration and an Amazon VPC. When you associate a VPC with a query logging configuration, Resolver logs DNS queries that originate in that VPC. */
      getResolverQueryLogConfigAssociation: bindOperation(
        getResolverQueryLogConfigAssociationOperation(),
      ),
      /** Gets information about a query logging policy. A query logging policy specifies the Resolver query logging operations and resources that you want to allow another Amazon Web Services account to be able to use. */
      getResolverQueryLogConfigPolicy: bindOperation(
        getResolverQueryLogConfigPolicyOperation(),
      ),
      /** Gets information about a specified Resolver rule, such as the domain name that the rule forwards DNS queries for and the ID of the outbound Resolver endpoint that the rule is associated with. */
      getResolverRule: bindOperation(getResolverRuleOperation()),
      /** Gets information about an association between a specified Resolver rule and a VPC. You associate a Resolver rule and a VPC using AssociateResolverRule. */
      getResolverRuleAssociation: bindOperation(
        getResolverRuleAssociationOperation(),
      ),
      /** Gets information about the Resolver rule policy for a specified rule. A Resolver rule policy includes the rule that you want to share with another account, the account that you want to share the rule with, and the Resolver operations that you want to allow the account to use. */
      getResolverRulePolicy: bindOperation(getResolverRulePolicyOperation()),
      /** Imports domain names from a file into a domain list, for use in a DNS firewall rule group. */
      importFirewallDomains: bindOperation(importFirewallDomainsOperation()),
      /** Retrieves the firewall configurations that you have defined. DNS Firewall uses the configurations to manage firewall behavior for your VPCs. This call returns one page. Use listFirewallConfigsPages to read subsequent pages. */
      listFirewallConfigs: bindOperation(
        listFirewallConfigsOperationDefinition,
      ),
      /** Retrieves the firewall domain lists that you have defined. For each firewall domain list, you can retrieve the domains that are defined for a list by calling ListFirewallDomains. This call returns one page. Use listFirewallDomainListsPages to read subsequent pages. */
      listFirewallDomainLists: bindOperation(
        listFirewallDomainListsOperationDefinition,
      ),
      /** Retrieves the domains that you have defined for the specified firewall domain list. This call returns one page. Use listFirewallDomainsPages to read subsequent pages. */
      listFirewallDomains: bindOperation(
        listFirewallDomainsOperationDefinition,
      ),
      /** Retrieves the domains of an AutoAllowlist firewall rule. Only the owner of the rule group can call this operation. Results are paginated. Use MaxResults and NextToken to retrieve additional domains. This call returns one page. Use listFirewallRuleDomainsPages to read subsequent pages. */
      listFirewallRuleDomains: bindOperation(
        listFirewallRuleDomainsOperationDefinition,
      ),
      /** Retrieves the firewall rule group associations that you have defined. Each association enables DNS filtering for a VPC with one rule group. This call returns one page. Use listFirewallRuleGroupAssociationsPages to read subsequent pages. */
      listFirewallRuleGroupAssociations: bindOperation(
        listFirewallRuleGroupAssociationsOperationDefinition,
      ),
      /** Retrieves the minimal high-level information for the rule groups that you have defined. This call returns one page. Use listFirewallRuleGroupsPages to read subsequent pages. */
      listFirewallRuleGroups: bindOperation(
        listFirewallRuleGroupsOperationDefinition,
      ),
      /** Retrieves the rule-type variants that can be used in the FirewallRuleType field of CreateFirewallRule and UpdateFirewallRule. Each returned FirewallRuleTypeDefinition identifies one variant + value combination — for example, FirewallAdvancedContentCategory + VIOLENCE_AND_HATE_SPEECH, or PartnerThreatProtection + a partner-managed feed. This call returns one page. Use listFirewallRuleTypesPages to read subsequent pages. */
      listFirewallRuleTypes: bindOperation(
        listFirewallRuleTypesOperationDefinition,
      ),
      /** Retrieves the firewall rules that you have defined for the specified firewall rule group. DNS Firewall uses the rules in a rule group to filter DNS network traffic for a VPC. This call returns one page. Use listFirewallRulesPages to read subsequent pages. */
      listFirewallRules: bindOperation(listFirewallRulesOperationDefinition),
      /** Lists all the Resolvers on Outposts that were created using the current Amazon Web Services account. This call returns one page. Use listOutpostResolversPages to read subsequent pages. */
      listOutpostResolvers: bindOperation(
        listOutpostResolversOperationDefinition,
      ),
      /** Retrieves the Resolver configurations that you have defined. Route 53 Resolver uses the configurations to manage DNS resolution behavior for your VPCs. This call returns one page. Use listResolverConfigsPages to read subsequent pages. */
      listResolverConfigs: bindOperation(
        listResolverConfigsOperationDefinition,
      ),
      /** Lists the configurations for DNSSEC validation that are associated with the current Amazon Web Services account. This call returns one page. Use listResolverDnssecConfigsPages to read subsequent pages. */
      listResolverDnssecConfigs: bindOperation(
        listResolverDnssecConfigsOperationDefinition,
      ),
      /** Gets the IP addresses for a specified Resolver endpoint. This call returns one page. Use listResolverEndpointIpAddressesPages to read subsequent pages. */
      listResolverEndpointIpAddresses: bindOperation(
        listResolverEndpointIpAddressesOperationDefinition,
      ),
      /** Lists all the Resolver endpoints that were created using the current Amazon Web Services account. This call returns one page. Use listResolverEndpointsPages to read subsequent pages. */
      listResolverEndpoints: bindOperation(
        listResolverEndpointsOperationDefinition,
      ),
      /** Lists information about associations between Amazon VPCs and query logging configurations. This call returns one page. Use listResolverQueryLogConfigAssociationsPages to read subsequent pages. */
      listResolverQueryLogConfigAssociations: bindOperation(
        listResolverQueryLogConfigAssociationsOperationDefinition,
      ),
      /** Lists information about the specified query logging configurations. Each configuration defines where you want Resolver to save DNS query logs and specifies the VPCs that you want to log queries for. This call returns one page. Use listResolverQueryLogConfigsPages to read subsequent pages. */
      listResolverQueryLogConfigs: bindOperation(
        listResolverQueryLogConfigsOperationDefinition,
      ),
      /** Lists the associations that were created between Resolver rules and VPCs using the current Amazon Web Services account. This call returns one page. Use listResolverRuleAssociationsPages to read subsequent pages. */
      listResolverRuleAssociations: bindOperation(
        listResolverRuleAssociationsOperationDefinition,
      ),
      /** Lists the Resolver rules that were created using the current Amazon Web Services account. This call returns one page. Use listResolverRulesPages to read subsequent pages. */
      listResolverRules: bindOperation(listResolverRulesOperationDefinition),
      /** Lists the tags that you associated with the specified resource. This call returns one page. Use listTagsForResourcePages to read subsequent pages. */
      listTagsForResource: bindOperation(
        listTagsForResourceOperationDefinition,
      ),
      /** Attaches an Identity and Access Management (Amazon Web Services IAM) policy for sharing the rule group. You can use the policy to share the rule group using Resource Access Manager (RAM). */
      putFirewallRuleGroupPolicy: bindOperation(
        putFirewallRuleGroupPolicyOperation(),
      ),
      /** Specifies an Amazon Web Services account that you want to share a query logging configuration with, the query logging configuration that you want to share, and the operations that you want the account to be able to perform on the configuration. */
      putResolverQueryLogConfigPolicy: bindOperation(
        putResolverQueryLogConfigPolicyOperation(),
      ),
      /** Specifies an Amazon Web Services rule that you want to share with another account, the account that you want to share the rule with, and the operations that you want the account to be able to perform on the rule. */
      putResolverRulePolicy: bindOperation(putResolverRulePolicyOperation()),
      /** Adds one or more tags to a specified resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes one or more tags from a specified resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates the configuration of the firewall behavior provided by DNS Firewall for a single VPC from Amazon Virtual Private Cloud (Amazon VPC). */
      updateFirewallConfig: bindOperation(updateFirewallConfigOperation()),
      /** Updates the firewall domain list from an array of domain specifications. */
      updateFirewallDomains: bindOperation(updateFirewallDomainsOperation()),
      /** Updates the specified firewall rule. The rule's FirewallRuleType, FirewallDomainListId, and top-level DnsThreatProtection match source cannot be changed after creation. Rules whose Status is CREATING or CREATION_FAILED cannot be updated; remove a failed rule with DeleteFirewallRule. */
      updateFirewallRule: bindOperation(updateFirewallRuleOperation()),
      /** Changes the association of a FirewallRuleGroup with a VPC. The association enables DNS filtering for the VPC. */
      updateFirewallRuleGroupAssociation: bindOperation(
        updateFirewallRuleGroupAssociationOperation(),
      ),
      /** You can use UpdateOutpostResolver to update the instance count, type, or name of a Resolver on an Outpost. */
      updateOutpostResolver: bindOperation(updateOutpostResolverOperation()),
      /** Updates the behavior configuration of Route 53 Resolver behavior for a single VPC from Amazon Virtual Private Cloud. */
      updateResolverConfig: bindOperation(updateResolverConfigOperation()),
      /** Updates an existing DNSSEC validation configuration. If there is no existing DNSSEC validation configuration, one is created. */
      updateResolverDnssecConfig: bindOperation(
        updateResolverDnssecConfigOperation(),
      ),
      /** Updates the name, or endpoint type for an inbound or an outbound Resolver endpoint. You can only update between IPV4 and DUALSTACK, IPV6 endpoint type can't be updated to other type. */
      updateResolverEndpoint: bindOperation(updateResolverEndpointOperation()),
      /** Updates settings for a specified Resolver rule. ResolverRuleId is required, and all other parameters are optional. If you don't specify a parameter, it retains its current value. */
      updateResolverRule: bindOperation(updateResolverRuleOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listFirewallConfigsPages: bindOperationPages(
        listFirewallConfigsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listFirewallDomainListsPages: bindOperationPages(
        listFirewallDomainListsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listFirewallDomainsPages: bindOperationPages(
        listFirewallDomainsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listFirewallRuleDomainsPages: bindOperationPages(
        listFirewallRuleDomainsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listFirewallRuleGroupAssociationsPages: bindOperationPages(
        listFirewallRuleGroupAssociationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listFirewallRuleGroupsPages: bindOperationPages(
        listFirewallRuleGroupsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listFirewallRuleTypesPages: bindOperationPages(
        listFirewallRuleTypesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listFirewallRulesPages: bindOperationPages(
        listFirewallRulesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listOutpostResolversPages: bindOperationPages(
        listOutpostResolversOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listResolverConfigsPages: bindOperationPages(
        listResolverConfigsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listResolverDnssecConfigsPages: bindOperationPages(
        listResolverDnssecConfigsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listResolverEndpointIpAddressesPages: bindOperationPages(
        listResolverEndpointIpAddressesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listResolverEndpointsPages: bindOperationPages(
        listResolverEndpointsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listResolverQueryLogConfigAssociationsPages: bindOperationPages(
        listResolverQueryLogConfigAssociationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listResolverQueryLogConfigsPages: bindOperationPages(
        listResolverQueryLogConfigsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listResolverRuleAssociationsPages: bindOperationPages(
        listResolverRuleAssociationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listResolverRulesPages: bindOperationPages(
        listResolverRulesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTagsForResourcePages: bindOperationPages(
        listTagsForResourceOperationDefinition,
      ),
    };
  },
);
