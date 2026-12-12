import { awsHttpApiClient as AwsClient } from "@nomoss/aws-sdk-core";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import * as FxEffect from "effect/Effect";
import * as HttpApiSchema from "effect/http-api/HttpApiSchema";
import * as Schemas from "./schemas.js";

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
  schema: Schemas.AccessDeniedException,
};

const route53ResolverErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas.ConflictException,
};

const route53ResolverErrorInternalServiceErrorException = {
  name: "InternalServiceErrorException",
  retryable: null,
  schema: Schemas.InternalServiceErrorException,
};

const route53ResolverErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: Schemas.LimitExceededException,
};

const route53ResolverErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas.ResourceNotFoundException,
};

const route53ResolverErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas.ThrottlingException,
};

const route53ResolverErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas.ValidationException,
};

const route53ResolverErrorInvalidParameterException = {
  name: "InvalidParameterException",
  retryable: null,
  schema: Schemas.InvalidParameterException,
};

const route53ResolverErrorInvalidRequestException = {
  name: "InvalidRequestException",
  retryable: null,
  schema: Schemas.InvalidRequestException,
};

const route53ResolverErrorResourceExistsException = {
  name: "ResourceExistsException",
  retryable: null,
  schema: Schemas.ResourceExistsException,
};

const route53ResolverErrorResourceUnavailableException = {
  name: "ResourceUnavailableException",
  retryable: null,
  schema: Schemas.ResourceUnavailableException,
};

const route53ResolverErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas.ServiceQuotaExceededException,
};

const route53ResolverErrorResourceInUseException = {
  name: "ResourceInUseException",
  retryable: null,
  schema: Schemas.ResourceInUseException,
};

const route53ResolverErrorUnknownResourceException = {
  name: "UnknownResourceException",
  retryable: null,
  schema: Schemas.UnknownResourceException,
};

const route53ResolverErrorInvalidNextTokenException = {
  name: "InvalidNextTokenException",
  retryable: null,
  schema: Schemas.InvalidNextTokenException,
};

const route53ResolverErrorInvalidPolicyDocument = {
  name: "InvalidPolicyDocument",
  retryable: null,
  schema: Schemas.InvalidPolicyDocument,
};

const route53ResolverErrorInvalidTagException = {
  name: "InvalidTagException",
  retryable: null,
  schema: Schemas.InvalidTagException,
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
      payload: Schemas.AssociateFirewallRuleGroupRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.AssociateFirewallRuleGroupRequest,
    output: Schemas.AssociateFirewallRuleGroupResponse,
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
      payload: Schemas.AssociateResolverEndpointIpAddressRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.AssociateResolverEndpointIpAddressRequest,
    output: Schemas.AssociateResolverEndpointIpAddressResponse,
    errors: [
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
      payload: Schemas.AssociateResolverQueryLogConfigRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.AssociateResolverQueryLogConfigRequest,
    output: Schemas.AssociateResolverQueryLogConfigResponse,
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
      payload: Schemas.AssociateResolverRuleRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.AssociateResolverRuleRequest,
    output: Schemas.AssociateResolverRuleResponse,
    errors: [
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
      payload: Schemas.BatchCreateFirewallRuleRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.BatchCreateFirewallRuleRequest,
    output: Schemas.BatchCreateFirewallRuleResponse,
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
      payload: Schemas.BatchDeleteFirewallRuleRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.BatchDeleteFirewallRuleRequest,
    output: Schemas.BatchDeleteFirewallRuleResponse,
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
      payload: Schemas.BatchUpdateFirewallRuleRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.BatchUpdateFirewallRuleRequest,
    output: Schemas.BatchUpdateFirewallRuleResponse,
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
      payload: Schemas.CreateFirewallDomainListRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateFirewallDomainListRequest,
    output: Schemas.CreateFirewallDomainListResponse,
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
      payload: Schemas.CreateFirewallRuleRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateFirewallRuleRequest,
    output: Schemas.CreateFirewallRuleResponse,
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
      payload: Schemas.CreateFirewallRuleGroupRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateFirewallRuleGroupRequest,
    output: Schemas.CreateFirewallRuleGroupResponse,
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
      payload: Schemas.CreateOutpostResolverRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateOutpostResolverRequest,
    output: Schemas.CreateOutpostResolverResponse,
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
      payload: Schemas.CreateResolverEndpointRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateResolverEndpointRequest,
    output: Schemas.CreateResolverEndpointResponse,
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
      payload: Schemas.CreateResolverQueryLogConfigRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateResolverQueryLogConfigRequest,
    output: Schemas.CreateResolverQueryLogConfigResponse,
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
      payload: Schemas.CreateResolverRuleRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateResolverRuleRequest,
    output: Schemas.CreateResolverRuleResponse,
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
      payload: Schemas.DeleteFirewallDomainListRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteFirewallDomainListRequest,
    output: Schemas.DeleteFirewallDomainListResponse,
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
      payload: Schemas.DeleteFirewallRuleRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteFirewallRuleRequest,
    output: Schemas.DeleteFirewallRuleResponse,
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
      payload: Schemas.DeleteFirewallRuleGroupRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteFirewallRuleGroupRequest,
    output: Schemas.DeleteFirewallRuleGroupResponse,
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
      payload: Schemas.DeleteOutpostResolverRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteOutpostResolverRequest,
    output: Schemas.DeleteOutpostResolverResponse,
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
      payload: Schemas.DeleteResolverEndpointRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteResolverEndpointRequest,
    output: Schemas.DeleteResolverEndpointResponse,
    errors: [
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
      payload: Schemas.DeleteResolverQueryLogConfigRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteResolverQueryLogConfigRequest,
    output: Schemas.DeleteResolverQueryLogConfigResponse,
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
      payload: Schemas.DeleteResolverRuleRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteResolverRuleRequest,
    output: Schemas.DeleteResolverRuleResponse,
    errors: [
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
      payload: Schemas.DisassociateFirewallRuleGroupRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DisassociateFirewallRuleGroupRequest,
    output: Schemas.DisassociateFirewallRuleGroupResponse,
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
      payload: Schemas.DisassociateResolverEndpointIpAddressRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DisassociateResolverEndpointIpAddressRequest,
    output: Schemas.DisassociateResolverEndpointIpAddressResponse,
    errors: [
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
      payload: Schemas.DisassociateResolverQueryLogConfigRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DisassociateResolverQueryLogConfigRequest,
    output: Schemas.DisassociateResolverQueryLogConfigResponse,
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
      payload: Schemas.DisassociateResolverRuleRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DisassociateResolverRuleRequest,
    output: Schemas.DisassociateResolverRuleResponse,
    errors: [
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
      payload: Schemas.GetFirewallConfigRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetFirewallConfigRequest,
    output: Schemas.GetFirewallConfigResponse,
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
      payload: Schemas.GetFirewallDomainListRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetFirewallDomainListRequest,
    output: Schemas.GetFirewallDomainListResponse,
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
      payload: Schemas.GetFirewallRuleGroupRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetFirewallRuleGroupRequest,
    output: Schemas.GetFirewallRuleGroupResponse,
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
      payload: Schemas.GetFirewallRuleGroupAssociationRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetFirewallRuleGroupAssociationRequest,
    output: Schemas.GetFirewallRuleGroupAssociationResponse,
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
      payload: Schemas.GetFirewallRuleGroupPolicyRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetFirewallRuleGroupPolicyRequest,
    output: Schemas.GetFirewallRuleGroupPolicyResponse,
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
      payload: Schemas.GetOutpostResolverRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetOutpostResolverRequest,
    output: Schemas.GetOutpostResolverResponse,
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
      payload: Schemas.GetResolverConfigRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetResolverConfigRequest,
    output: Schemas.GetResolverConfigResponse,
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
      payload: Schemas.GetResolverDnssecConfigRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetResolverDnssecConfigRequest,
    output: Schemas.GetResolverDnssecConfigResponse,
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
      payload: Schemas.GetResolverEndpointRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetResolverEndpointRequest,
    output: Schemas.GetResolverEndpointResponse,
    errors: [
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
      payload: Schemas.GetResolverQueryLogConfigRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetResolverQueryLogConfigRequest,
    output: Schemas.GetResolverQueryLogConfigResponse,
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
      payload: Schemas.GetResolverQueryLogConfigAssociationRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetResolverQueryLogConfigAssociationRequest,
    output: Schemas.GetResolverQueryLogConfigAssociationResponse,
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
      payload: Schemas.GetResolverQueryLogConfigPolicyRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetResolverQueryLogConfigPolicyRequest,
    output: Schemas.GetResolverQueryLogConfigPolicyResponse,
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
      payload: Schemas.GetResolverRuleRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetResolverRuleRequest,
    output: Schemas.GetResolverRuleResponse,
    errors: [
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
      payload: Schemas.GetResolverRuleAssociationRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetResolverRuleAssociationRequest,
    output: Schemas.GetResolverRuleAssociationResponse,
    errors: [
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
      payload: Schemas.GetResolverRulePolicyRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetResolverRulePolicyRequest,
    output: Schemas.GetResolverRulePolicyResponse,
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
      payload: Schemas.ImportFirewallDomainsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ImportFirewallDomainsRequest,
    output: Schemas.ImportFirewallDomainsResponse,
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
      payload: Schemas.ListFirewallConfigsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListFirewallConfigsRequest,
    output: Schemas.ListFirewallConfigsResponse,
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
      payload: Schemas.ListFirewallDomainListsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListFirewallDomainListsRequest,
    output: Schemas.ListFirewallDomainListsResponse,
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
      payload: Schemas.ListFirewallDomainsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListFirewallDomainsRequest,
    output: Schemas.ListFirewallDomainsResponse,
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
      payload: Schemas.ListFirewallRuleGroupAssociationsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListFirewallRuleGroupAssociationsRequest,
    output: Schemas.ListFirewallRuleGroupAssociationsResponse,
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
      payload: Schemas.ListFirewallRuleGroupsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListFirewallRuleGroupsRequest,
    output: Schemas.ListFirewallRuleGroupsResponse,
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
      payload: Schemas.ListFirewallRuleTypesRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListFirewallRuleTypesRequest,
    output: Schemas.ListFirewallRuleTypesResponse,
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
      payload: Schemas.ListFirewallRulesRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListFirewallRulesRequest,
    output: Schemas.ListFirewallRulesResponse,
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
      payload: Schemas.ListOutpostResolversRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListOutpostResolversRequest,
    output: Schemas.ListOutpostResolversResponse,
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
      payload: Schemas.ListResolverConfigsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListResolverConfigsRequest,
    output: Schemas.ListResolverConfigsResponse,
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
      payload: Schemas.ListResolverDnssecConfigsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListResolverDnssecConfigsRequest,
    output: Schemas.ListResolverDnssecConfigsResponse,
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
      payload: Schemas.ListResolverEndpointIpAddressesRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListResolverEndpointIpAddressesRequest,
    output: Schemas.ListResolverEndpointIpAddressesResponse,
    errors: [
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
      payload: Schemas.ListResolverEndpointsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListResolverEndpointsRequest,
    output: Schemas.ListResolverEndpointsResponse,
    errors: [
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
      payload: Schemas.ListResolverQueryLogConfigAssociationsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListResolverQueryLogConfigAssociationsRequest,
    output: Schemas.ListResolverQueryLogConfigAssociationsResponse,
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
      payload: Schemas.ListResolverQueryLogConfigsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListResolverQueryLogConfigsRequest,
    output: Schemas.ListResolverQueryLogConfigsResponse,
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
      payload: Schemas.ListResolverRuleAssociationsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListResolverRuleAssociationsRequest,
    output: Schemas.ListResolverRuleAssociationsResponse,
    errors: [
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
      payload: Schemas.ListResolverRulesRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListResolverRulesRequest,
    output: Schemas.ListResolverRulesResponse,
    errors: [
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
      payload: Schemas.ListTagsForResourceRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListTagsForResourceRequest,
    output: Schemas.ListTagsForResourceResponse,
    errors: [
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
      payload: Schemas.PutFirewallRuleGroupPolicyRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.PutFirewallRuleGroupPolicyRequest,
    output: Schemas.PutFirewallRuleGroupPolicyResponse,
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
      payload: Schemas.PutResolverQueryLogConfigPolicyRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.PutResolverQueryLogConfigPolicyRequest,
    output: Schemas.PutResolverQueryLogConfigPolicyResponse,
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
      payload: Schemas.PutResolverRulePolicyRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.PutResolverRulePolicyRequest,
    output: Schemas.PutResolverRulePolicyResponse,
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
      payload: Schemas.TagResourceRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.TagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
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
      payload: Schemas.UntagResourceRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UntagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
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
      payload: Schemas.UpdateFirewallConfigRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateFirewallConfigRequest,
    output: Schemas.UpdateFirewallConfigResponse,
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
      payload: Schemas.UpdateFirewallDomainsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateFirewallDomainsRequest,
    output: Schemas.UpdateFirewallDomainsResponse,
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
      payload: Schemas.UpdateFirewallRuleRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateFirewallRuleRequest,
    output: Schemas.UpdateFirewallRuleResponse,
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
      payload: Schemas.UpdateFirewallRuleGroupAssociationRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateFirewallRuleGroupAssociationRequest,
    output: Schemas.UpdateFirewallRuleGroupAssociationResponse,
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
      payload: Schemas.UpdateOutpostResolverRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateOutpostResolverRequest,
    output: Schemas.UpdateOutpostResolverResponse,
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
      payload: Schemas.UpdateResolverConfigRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateResolverConfigRequest,
    output: Schemas.UpdateResolverConfigResponse,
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
      payload: Schemas.UpdateResolverDnssecConfigRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateResolverDnssecConfigRequest,
    output: Schemas.UpdateResolverDnssecConfigResponse,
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
      payload: Schemas.UpdateResolverEndpointRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateResolverEndpointRequest,
    output: Schemas.UpdateResolverEndpointResponse,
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
      payload: Schemas.UpdateResolverRuleRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateResolverRuleRequest,
    output: Schemas.UpdateResolverRuleResponse,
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
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53ResolverService)(
      associateFirewallRuleGroupOperation(),
    ),
  );

/** Adds IP addresses to an inbound or an outbound Resolver endpoint. If you want to add more than one IP address, submit one AssociateResolverEndpointIpAddress request for each IP address. */
export const makeAssociateResolverEndpointIpAddress = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53ResolverService)(
      associateResolverEndpointIpAddressOperation(),
    ),
  );

/** Associates an Amazon VPC with a specified query logging configuration. Route 53 Resolver logs DNS queries that originate in all of the Amazon VPCs that are associated with a specified query logging configuration. To associate more than one VPC with a configuration, submit one AssociateResolverQueryLogConfig request for each VPC. */
export const makeAssociateResolverQueryLogConfig = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53ResolverService)(
      associateResolverQueryLogConfigOperation(),
    ),
  );

/** Associates a Resolver rule with a VPC. When you associate a rule with a VPC, Resolver forwards all DNS queries for the domain name that is specified in the rule and that originate in the VPC. The queries are forwarded to the IP addresses for the DNS resolvers that are specified in the rule. For more information about rules, see CreateResolverRule. */
export const makeAssociateResolverRule = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53ResolverService)(associateResolverRuleOperation()),
  );

/** Creates multiple DNS Firewall rules in the specified rule group. */
export const makeBatchCreateFirewallRule = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53ResolverService)(
      batchCreateFirewallRuleOperation(),
    ),
  );

/** Deletes multiple DNS Firewall rules from the specified rule group. */
export const makeBatchDeleteFirewallRule = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53ResolverService)(
      batchDeleteFirewallRuleOperation(),
    ),
  );

/** Updates multiple DNS Firewall rules in the specified rule group. */
export const makeBatchUpdateFirewallRule = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53ResolverService)(
      batchUpdateFirewallRuleOperation(),
    ),
  );

/** Creates an empty firewall domain list for use in DNS Firewall rules. You can populate the domains for the new list with a file, using ImportFirewallDomains, or with domain strings, using UpdateFirewallDomains. */
export const makeCreateFirewallDomainList = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53ResolverService)(
      createFirewallDomainListOperation(),
    ),
  );

/** Creates a single DNS Firewall rule in the specified rule group. The rule can use any one of the following match sources, and the chosen source must be supplied through the matching request field — they are mutually exclusive: */
export const makeCreateFirewallRule = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53ResolverService)(createFirewallRuleOperation()),
  );

/** Creates an empty DNS Firewall rule group for filtering DNS network traffic in a VPC. You can add rules to the new rule group by calling CreateFirewallRule. */
export const makeCreateFirewallRuleGroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53ResolverService)(
      createFirewallRuleGroupOperation(),
    ),
  );

/** Creates a Route 53 Resolver on an Outpost. */
export const makeCreateOutpostResolver = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53ResolverService)(createOutpostResolverOperation()),
  );

/** Creates a Resolver endpoint. There are two types of Resolver endpoints, inbound and outbound: */
export const makeCreateResolverEndpoint = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53ResolverService)(
      createResolverEndpointOperation(),
    ),
  );

/** Creates a Resolver query logging configuration, which defines where you want Resolver to save DNS query logs that originate in your VPCs. Resolver can log queries only for VPCs that are in the same Region as the query logging configuration. */
export const makeCreateResolverQueryLogConfig = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53ResolverService)(
      createResolverQueryLogConfigOperation(),
    ),
  );

/** For DNS queries that originate in your VPCs, specifies which Resolver endpoint the queries pass through, one domain name that you want to forward to your network, and the IP addresses of the DNS resolvers in your network. */
export const makeCreateResolverRule = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53ResolverService)(createResolverRuleOperation()),
  );

/** Deletes the specified domain list. */
export const makeDeleteFirewallDomainList = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53ResolverService)(
      deleteFirewallDomainListOperation(),
    ),
  );

/** Deletes the specified firewall rule. Identify the rule using either FirewallDomainListId (for domain-list and DNS Firewall Advanced rules) or FirewallThreatProtectionId (for partner-managed and DNS Firewall Advanced rules) — together with FirewallRuleGroupId. */
export const makeDeleteFirewallRule = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53ResolverService)(deleteFirewallRuleOperation()),
  );

/** Deletes the specified firewall rule group. */
export const makeDeleteFirewallRuleGroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53ResolverService)(
      deleteFirewallRuleGroupOperation(),
    ),
  );

/** Deletes a Resolver on the Outpost. */
export const makeDeleteOutpostResolver = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53ResolverService)(deleteOutpostResolverOperation()),
  );

/** Deletes a Resolver endpoint. The effect of deleting a Resolver endpoint depends on whether it's an inbound or an outbound Resolver endpoint: */
export const makeDeleteResolverEndpoint = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53ResolverService)(
      deleteResolverEndpointOperation(),
    ),
  );

/** Deletes a query logging configuration. When you delete a configuration, Resolver stops logging DNS queries for all of the Amazon VPCs that are associated with the configuration. This also applies if the query logging configuration is shared with other Amazon Web Services accounts, and the other accounts have associated VPCs with the shared configuration. */
export const makeDeleteResolverQueryLogConfig = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53ResolverService)(
      deleteResolverQueryLogConfigOperation(),
    ),
  );

/** Deletes a Resolver rule. Before you can delete a Resolver rule, you must disassociate it from all the VPCs that you associated the Resolver rule with. For more information, see DisassociateResolverRule. */
export const makeDeleteResolverRule = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53ResolverService)(deleteResolverRuleOperation()),
  );

/** Disassociates a FirewallRuleGroup from a VPC, to remove DNS filtering from the VPC. */
export const makeDisassociateFirewallRuleGroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53ResolverService)(
      disassociateFirewallRuleGroupOperation(),
    ),
  );

/** Removes IP addresses from an inbound or an outbound Resolver endpoint. If you want to remove more than one IP address, submit one DisassociateResolverEndpointIpAddress request for each IP address. */
export const makeDisassociateResolverEndpointIpAddress = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53ResolverService)(
      disassociateResolverEndpointIpAddressOperation(),
    ),
  );

/** Disassociates a VPC from a query logging configuration. */
export const makeDisassociateResolverQueryLogConfig = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53ResolverService)(
      disassociateResolverQueryLogConfigOperation(),
    ),
  );

/** Removes the association between a specified Resolver rule and a specified VPC. */
export const makeDisassociateResolverRule = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53ResolverService)(
      disassociateResolverRuleOperation(),
    ),
  );

/** Retrieves the configuration of the firewall behavior provided by DNS Firewall for a single VPC from Amazon Virtual Private Cloud (Amazon VPC). */
export const makeGetFirewallConfig = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53ResolverService)(getFirewallConfigOperation()),
  );

/** Retrieves the specified firewall domain list. */
export const makeGetFirewallDomainList = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53ResolverService)(getFirewallDomainListOperation()),
  );

/** Retrieves the specified firewall rule group. */
export const makeGetFirewallRuleGroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53ResolverService)(getFirewallRuleGroupOperation()),
  );

/** Retrieves a firewall rule group association, which enables DNS filtering for a VPC with one rule group. A VPC can have more than one firewall rule group association, and a rule group can be associated with more than one VPC. */
export const makeGetFirewallRuleGroupAssociation = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53ResolverService)(
      getFirewallRuleGroupAssociationOperation(),
    ),
  );

/** Returns the Identity and Access Management (Amazon Web Services IAM) policy for sharing the specified rule group. You can use the policy to share the rule group using Resource Access Manager (RAM). */
export const makeGetFirewallRuleGroupPolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53ResolverService)(
      getFirewallRuleGroupPolicyOperation(),
    ),
  );

/** Gets information about a specified Resolver on the Outpost, such as its instance count and type, name, and the current status of the Resolver. */
export const makeGetOutpostResolver = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53ResolverService)(getOutpostResolverOperation()),
  );

/** Retrieves the behavior configuration of Route 53 Resolver behavior for a single VPC from Amazon Virtual Private Cloud. */
export const makeGetResolverConfig = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53ResolverService)(getResolverConfigOperation()),
  );

/** Gets DNSSEC validation information for a specified resource. */
export const makeGetResolverDnssecConfig = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53ResolverService)(
      getResolverDnssecConfigOperation(),
    ),
  );

/** Gets information about a specified Resolver endpoint, such as whether it's an inbound or an outbound Resolver endpoint, and the current status of the endpoint. */
export const makeGetResolverEndpoint = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53ResolverService)(getResolverEndpointOperation()),
  );

/** Gets information about a specified Resolver query logging configuration, such as the number of VPCs that the configuration is logging queries for and the location that logs are sent to. */
export const makeGetResolverQueryLogConfig = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53ResolverService)(
      getResolverQueryLogConfigOperation(),
    ),
  );

/** Gets information about a specified association between a Resolver query logging configuration and an Amazon VPC. When you associate a VPC with a query logging configuration, Resolver logs DNS queries that originate in that VPC. */
export const makeGetResolverQueryLogConfigAssociation = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53ResolverService)(
      getResolverQueryLogConfigAssociationOperation(),
    ),
  );

/** Gets information about a query logging policy. A query logging policy specifies the Resolver query logging operations and resources that you want to allow another Amazon Web Services account to be able to use. */
export const makeGetResolverQueryLogConfigPolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53ResolverService)(
      getResolverQueryLogConfigPolicyOperation(),
    ),
  );

/** Gets information about a specified Resolver rule, such as the domain name that the rule forwards DNS queries for and the ID of the outbound Resolver endpoint that the rule is associated with. */
export const makeGetResolverRule = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53ResolverService)(getResolverRuleOperation()),
  );

/** Gets information about an association between a specified Resolver rule and a VPC. You associate a Resolver rule and a VPC using AssociateResolverRule. */
export const makeGetResolverRuleAssociation = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53ResolverService)(
      getResolverRuleAssociationOperation(),
    ),
  );

/** Gets information about the Resolver rule policy for a specified rule. A Resolver rule policy includes the rule that you want to share with another account, the account that you want to share the rule with, and the Resolver operations that you want to allow the account to use. */
export const makeGetResolverRulePolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53ResolverService)(getResolverRulePolicyOperation()),
  );

/** Imports domain names from a file into a domain list, for use in a DNS firewall rule group. */
export const makeImportFirewallDomains = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53ResolverService)(importFirewallDomainsOperation()),
  );

/** Retrieves the firewall configurations that you have defined. DNS Firewall uses the configurations to manage firewall behavior for your VPCs. This call returns one page. Use listFirewallConfigsPages to read subsequent pages. */
export const makeListFirewallConfigs = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53ResolverService)(listFirewallConfigsOperation()),
  );

/** Retrieves the firewall domain lists that you have defined. For each firewall domain list, you can retrieve the domains that are defined for a list by calling ListFirewallDomains. This call returns one page. Use listFirewallDomainListsPages to read subsequent pages. */
export const makeListFirewallDomainLists = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53ResolverService)(
      listFirewallDomainListsOperation(),
    ),
  );

/** Retrieves the domains that you have defined for the specified firewall domain list. This call returns one page. Use listFirewallDomainsPages to read subsequent pages. */
export const makeListFirewallDomains = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53ResolverService)(listFirewallDomainsOperation()),
  );

/** Retrieves the firewall rule group associations that you have defined. Each association enables DNS filtering for a VPC with one rule group. This call returns one page. Use listFirewallRuleGroupAssociationsPages to read subsequent pages. */
export const makeListFirewallRuleGroupAssociations = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53ResolverService)(
      listFirewallRuleGroupAssociationsOperation(),
    ),
  );

/** Retrieves the minimal high-level information for the rule groups that you have defined. This call returns one page. Use listFirewallRuleGroupsPages to read subsequent pages. */
export const makeListFirewallRuleGroups = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53ResolverService)(
      listFirewallRuleGroupsOperation(),
    ),
  );

/** Retrieves the rule-type variants that can be used in the FirewallRuleType field of CreateFirewallRule and UpdateFirewallRule. Each returned FirewallRuleTypeDefinition identifies one variant + value combination — for example, FirewallAdvancedContentCategory + VIOLENCE_AND_HATE_SPEECH, or PartnerThreatProtection + a partner-managed feed. This call returns one page. Use listFirewallRuleTypesPages to read subsequent pages. */
export const makeListFirewallRuleTypes = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53ResolverService)(listFirewallRuleTypesOperation()),
  );

/** Retrieves the firewall rules that you have defined for the specified firewall rule group. DNS Firewall uses the rules in a rule group to filter DNS network traffic for a VPC. This call returns one page. Use listFirewallRulesPages to read subsequent pages. */
export const makeListFirewallRules = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53ResolverService)(listFirewallRulesOperation()),
  );

/** Lists all the Resolvers on Outposts that were created using the current Amazon Web Services account. This call returns one page. Use listOutpostResolversPages to read subsequent pages. */
export const makeListOutpostResolvers = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53ResolverService)(listOutpostResolversOperation()),
  );

/** Retrieves the Resolver configurations that you have defined. Route 53 Resolver uses the configurations to manage DNS resolution behavior for your VPCs. This call returns one page. Use listResolverConfigsPages to read subsequent pages. */
export const makeListResolverConfigs = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53ResolverService)(listResolverConfigsOperation()),
  );

/** Lists the configurations for DNSSEC validation that are associated with the current Amazon Web Services account. This call returns one page. Use listResolverDnssecConfigsPages to read subsequent pages. */
export const makeListResolverDnssecConfigs = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53ResolverService)(
      listResolverDnssecConfigsOperation(),
    ),
  );

/** Gets the IP addresses for a specified Resolver endpoint. This call returns one page. Use listResolverEndpointIpAddressesPages to read subsequent pages. */
export const makeListResolverEndpointIpAddresses = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53ResolverService)(
      listResolverEndpointIpAddressesOperation(),
    ),
  );

/** Lists all the Resolver endpoints that were created using the current Amazon Web Services account. This call returns one page. Use listResolverEndpointsPages to read subsequent pages. */
export const makeListResolverEndpoints = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53ResolverService)(listResolverEndpointsOperation()),
  );

/** Lists information about associations between Amazon VPCs and query logging configurations. This call returns one page. Use listResolverQueryLogConfigAssociationsPages to read subsequent pages. */
export const makeListResolverQueryLogConfigAssociations = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53ResolverService)(
      listResolverQueryLogConfigAssociationsOperation(),
    ),
  );

/** Lists information about the specified query logging configurations. Each configuration defines where you want Resolver to save DNS query logs and specifies the VPCs that you want to log queries for. This call returns one page. Use listResolverQueryLogConfigsPages to read subsequent pages. */
export const makeListResolverQueryLogConfigs = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53ResolverService)(
      listResolverQueryLogConfigsOperation(),
    ),
  );

/** Lists the associations that were created between Resolver rules and VPCs using the current Amazon Web Services account. This call returns one page. Use listResolverRuleAssociationsPages to read subsequent pages. */
export const makeListResolverRuleAssociations = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53ResolverService)(
      listResolverRuleAssociationsOperation(),
    ),
  );

/** Lists the Resolver rules that were created using the current Amazon Web Services account. This call returns one page. Use listResolverRulesPages to read subsequent pages. */
export const makeListResolverRules = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53ResolverService)(listResolverRulesOperation()),
  );

/** Lists the tags that you associated with the specified resource. This call returns one page. Use listTagsForResourcePages to read subsequent pages. */
export const makeListTagsForResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53ResolverService)(listTagsForResourceOperation()),
  );

/** Attaches an Identity and Access Management (Amazon Web Services IAM) policy for sharing the rule group. You can use the policy to share the rule group using Resource Access Manager (RAM). */
export const makePutFirewallRuleGroupPolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53ResolverService)(
      putFirewallRuleGroupPolicyOperation(),
    ),
  );

/** Specifies an Amazon Web Services account that you want to share a query logging configuration with, the query logging configuration that you want to share, and the operations that you want the account to be able to perform on the configuration. */
export const makePutResolverQueryLogConfigPolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53ResolverService)(
      putResolverQueryLogConfigPolicyOperation(),
    ),
  );

/** Specifies an Amazon Web Services rule that you want to share with another account, the account that you want to share the rule with, and the operations that you want the account to be able to perform on the rule. */
export const makePutResolverRulePolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53ResolverService)(putResolverRulePolicyOperation()),
  );

/** Adds one or more tags to a specified resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53ResolverService)(tagResourceOperation()),
  );

/** Removes one or more tags from a specified resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53ResolverService)(untagResourceOperation()),
  );

/** Updates the configuration of the firewall behavior provided by DNS Firewall for a single VPC from Amazon Virtual Private Cloud (Amazon VPC). */
export const makeUpdateFirewallConfig = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53ResolverService)(updateFirewallConfigOperation()),
  );

/** Updates the firewall domain list from an array of domain specifications. */
export const makeUpdateFirewallDomains = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53ResolverService)(updateFirewallDomainsOperation()),
  );

/** Updates the specified firewall rule. The rule's FirewallRuleType, FirewallDomainListId, and top-level DnsThreatProtection match source cannot be changed after creation. Rules whose Status is CREATING or CREATION_FAILED cannot be updated; remove a failed rule with DeleteFirewallRule. */
export const makeUpdateFirewallRule = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53ResolverService)(updateFirewallRuleOperation()),
  );

/** Changes the association of a FirewallRuleGroup with a VPC. The association enables DNS filtering for the VPC. */
export const makeUpdateFirewallRuleGroupAssociation = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53ResolverService)(
      updateFirewallRuleGroupAssociationOperation(),
    ),
  );

/** You can use UpdateOutpostResolver to update the instance count, type, or name of a Resolver on an Outpost. */
export const makeUpdateOutpostResolver = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53ResolverService)(updateOutpostResolverOperation()),
  );

/** Updates the behavior configuration of Route 53 Resolver behavior for a single VPC from Amazon Virtual Private Cloud. */
export const makeUpdateResolverConfig = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53ResolverService)(updateResolverConfigOperation()),
  );

/** Updates an existing DNSSEC validation configuration. If there is no existing DNSSEC validation configuration, one is created. */
export const makeUpdateResolverDnssecConfig = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53ResolverService)(
      updateResolverDnssecConfigOperation(),
    ),
  );

/** Updates the name, or endpoint type for an inbound or an outbound Resolver endpoint. You can only update between IPV4 and DUALSTACK, IPV6 endpoint type can't be updated to other type. */
export const makeUpdateResolverEndpoint = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53ResolverService)(
      updateResolverEndpointOperation(),
    ),
  );

/** Updates settings for a specified Resolver rule. ResolverRuleId is required, and all other parameters are optional. If you don't specify a parameter, it retains its current value. */
export const makeUpdateResolverRule = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53ResolverService)(updateResolverRuleOperation()),
  );

/** The makeRoute53ResolverClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeRoute53ResolverClient = /* @__PURE__ */ FxEffect.map(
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
      /** Deletes multiple DNS Firewall rules from the specified rule group. */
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
