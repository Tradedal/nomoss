import { awsHttpApiClient as AwsClient } from "@nomoss/aws-sdk-core";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import * as FxEffect from "effect/Effect";
import * as HttpApiSchema from "effect/http-api/HttpApiSchema";
import * as Schemas from "./schemas.js";

export const wafv2Service: AwsServiceDefinition = {
  service: "com.amazonaws.wafv2#AWSWAF_20190729",
  version: "2019-07-29",
  protocol: "awsJson1_1",
  signingName: "wafv2",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://wafv2.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://wafv2.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://wafv2.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://wafv2.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://wafv2.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://wafv2.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://wafv2-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://wafv2-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://wafv2-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://wafv2-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://wafv2-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://wafv2-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://wafv2.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://wafv2.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://wafv2.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://wafv2.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://wafv2.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://wafv2.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://wafv2-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://wafv2-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://wafv2-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://wafv2-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://wafv2-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://wafv2-fips.{region}.api.amazonwebservices.eu",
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

const wafv2ErrorWAFFeatureNotIncludedInPricingPlanException = {
  name: "WAFFeatureNotIncludedInPricingPlanException",
  retryable: null,
  schema: Schemas.WAFFeatureNotIncludedInPricingPlanException,
};

const wafv2ErrorWAFInvalidOperationException = {
  name: "WAFInvalidOperationException",
  retryable: null,
  schema: Schemas.WAFInvalidOperationException,
};

const wafv2ErrorWAFInvalidParameterException = {
  name: "WAFInvalidParameterException",
  retryable: null,
  schema: Schemas.WAFInvalidParameterException,
};

const wafv2ErrorWAFLimitsExceededException = {
  name: "WAFLimitsExceededException",
  retryable: null,
  schema: Schemas.WAFLimitsExceededException,
};

const wafv2ErrorWAFNonexistentItemException = {
  name: "WAFNonexistentItemException",
  retryable: null,
  schema: Schemas.WAFNonexistentItemException,
};

const wafv2ErrorWAFUnavailableEntityException = {
  name: "WAFUnavailableEntityException",
  retryable: null,
  schema: Schemas.WAFUnavailableEntityException,
};

const wafv2ErrorWAFInternalErrorException = {
  name: "WAFInternalErrorException",
  retryable: null,
  schema: Schemas.WAFInternalErrorException,
};

const wafv2ErrorWAFExpiredManagedRuleGroupVersionException = {
  name: "WAFExpiredManagedRuleGroupVersionException",
  retryable: null,
  schema: Schemas.WAFExpiredManagedRuleGroupVersionException,
};

const wafv2ErrorWAFInvalidResourceException = {
  name: "WAFInvalidResourceException",
  retryable: null,
  schema: Schemas.WAFInvalidResourceException,
};

const wafv2ErrorWAFSubscriptionNotFoundException = {
  name: "WAFSubscriptionNotFoundException",
  retryable: null,
  schema: Schemas.WAFSubscriptionNotFoundException,
};

const wafv2ErrorWAFDuplicateItemException = {
  name: "WAFDuplicateItemException",
  retryable: null,
  schema: Schemas.WAFDuplicateItemException,
};

const wafv2ErrorWAFOptimisticLockException = {
  name: "WAFOptimisticLockException",
  retryable: null,
  schema: Schemas.WAFOptimisticLockException,
};

const wafv2ErrorWAFTagOperationException = {
  name: "WAFTagOperationException",
  retryable: null,
  schema: Schemas.WAFTagOperationException,
};

const wafv2ErrorWAFTagOperationInternalErrorException = {
  name: "WAFTagOperationInternalErrorException",
  retryable: null,
  schema: Schemas.WAFTagOperationInternalErrorException,
};

const wafv2ErrorWAFConfigurationWarningException = {
  name: "WAFConfigurationWarningException",
  retryable: null,
  schema: Schemas.WAFConfigurationWarningException,
};

const wafv2ErrorWAFAssociatedItemException = {
  name: "WAFAssociatedItemException",
  retryable: null,
  schema: Schemas.WAFAssociatedItemException,
};

const wafv2ErrorWAFUnsupportedAggregateKeyTypeException = {
  name: "WAFUnsupportedAggregateKeyTypeException",
  retryable: null,
  schema: Schemas.WAFUnsupportedAggregateKeyTypeException,
};

const wafv2ErrorWAFLogDestinationPermissionIssueException = {
  name: "WAFLogDestinationPermissionIssueException",
  retryable: null,
  schema: Schemas.WAFLogDestinationPermissionIssueException,
};

const wafv2ErrorWAFServiceLinkedRoleErrorException = {
  name: "WAFServiceLinkedRoleErrorException",
  retryable: null,
  schema: Schemas.WAFServiceLinkedRoleErrorException,
};

const wafv2ErrorWAFInvalidPermissionPolicyException = {
  name: "WAFInvalidPermissionPolicyException",
  retryable: null,
  schema: Schemas.WAFInvalidPermissionPolicyException,
};

const associateWebACLOperation = () =>
  ({
    name: "AssociateWebACL",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20190729.AssociateWebACL",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.AssociateWebACLRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.AssociateWebACLRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      wafv2ErrorWAFFeatureNotIncludedInPricingPlanException,
      wafv2ErrorWAFInvalidOperationException,
      wafv2ErrorWAFInvalidParameterException,
      wafv2ErrorWAFLimitsExceededException,
      wafv2ErrorWAFNonexistentItemException,
      wafv2ErrorWAFUnavailableEntityException,
      wafv2ErrorWAFInternalErrorException,
    ],
  }) as const;

const checkCapacityOperation = () =>
  ({
    name: "CheckCapacity",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20190729.CheckCapacity",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CheckCapacityRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CheckCapacityRequest,
    output: Schemas.CheckCapacityResponse,
    errors: [
      wafv2ErrorWAFExpiredManagedRuleGroupVersionException,
      wafv2ErrorWAFInvalidOperationException,
      wafv2ErrorWAFInvalidParameterException,
      wafv2ErrorWAFInvalidResourceException,
      wafv2ErrorWAFLimitsExceededException,
      wafv2ErrorWAFNonexistentItemException,
      wafv2ErrorWAFSubscriptionNotFoundException,
      wafv2ErrorWAFUnavailableEntityException,
      wafv2ErrorWAFInternalErrorException,
    ],
  }) as const;

const createAPIKeyOperation = () =>
  ({
    name: "CreateAPIKey",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20190729.CreateAPIKey",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CreateAPIKeyRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateAPIKeyRequest,
    output: Schemas.CreateAPIKeyResponse,
    errors: [
      wafv2ErrorWAFInvalidOperationException,
      wafv2ErrorWAFInvalidParameterException,
      wafv2ErrorWAFLimitsExceededException,
      wafv2ErrorWAFInternalErrorException,
    ],
  }) as const;

const createIPSetOperation = () =>
  ({
    name: "CreateIPSet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20190729.CreateIPSet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CreateIPSetRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateIPSetRequest,
    output: Schemas.CreateIPSetResponse,
    errors: [
      wafv2ErrorWAFDuplicateItemException,
      wafv2ErrorWAFInvalidOperationException,
      wafv2ErrorWAFInvalidParameterException,
      wafv2ErrorWAFLimitsExceededException,
      wafv2ErrorWAFOptimisticLockException,
      wafv2ErrorWAFTagOperationException,
      wafv2ErrorWAFInternalErrorException,
      wafv2ErrorWAFTagOperationInternalErrorException,
    ],
  }) as const;

const createRegexPatternSetOperation = () =>
  ({
    name: "CreateRegexPatternSet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20190729.CreateRegexPatternSet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CreateRegexPatternSetRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateRegexPatternSetRequest,
    output: Schemas.CreateRegexPatternSetResponse,
    errors: [
      wafv2ErrorWAFDuplicateItemException,
      wafv2ErrorWAFInvalidOperationException,
      wafv2ErrorWAFInvalidParameterException,
      wafv2ErrorWAFLimitsExceededException,
      wafv2ErrorWAFOptimisticLockException,
      wafv2ErrorWAFTagOperationException,
      wafv2ErrorWAFInternalErrorException,
      wafv2ErrorWAFTagOperationInternalErrorException,
    ],
  }) as const;

const createRuleGroupOperation = () =>
  ({
    name: "CreateRuleGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20190729.CreateRuleGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CreateRuleGroupRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateRuleGroupRequest,
    output: Schemas.CreateRuleGroupResponse,
    errors: [
      wafv2ErrorWAFDuplicateItemException,
      wafv2ErrorWAFInvalidOperationException,
      wafv2ErrorWAFInvalidParameterException,
      wafv2ErrorWAFLimitsExceededException,
      wafv2ErrorWAFNonexistentItemException,
      wafv2ErrorWAFOptimisticLockException,
      wafv2ErrorWAFSubscriptionNotFoundException,
      wafv2ErrorWAFTagOperationException,
      wafv2ErrorWAFUnavailableEntityException,
      wafv2ErrorWAFInternalErrorException,
      wafv2ErrorWAFTagOperationInternalErrorException,
    ],
  }) as const;

const createWebACLOperation = () =>
  ({
    name: "CreateWebACL",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20190729.CreateWebACL",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.CreateWebACLRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateWebACLRequest,
    output: Schemas.CreateWebACLResponse,
    errors: [
      wafv2ErrorWAFConfigurationWarningException,
      wafv2ErrorWAFDuplicateItemException,
      wafv2ErrorWAFExpiredManagedRuleGroupVersionException,
      wafv2ErrorWAFInvalidOperationException,
      wafv2ErrorWAFInvalidParameterException,
      wafv2ErrorWAFInvalidResourceException,
      wafv2ErrorWAFLimitsExceededException,
      wafv2ErrorWAFNonexistentItemException,
      wafv2ErrorWAFOptimisticLockException,
      wafv2ErrorWAFSubscriptionNotFoundException,
      wafv2ErrorWAFTagOperationException,
      wafv2ErrorWAFUnavailableEntityException,
      wafv2ErrorWAFInternalErrorException,
      wafv2ErrorWAFTagOperationInternalErrorException,
    ],
  }) as const;

const deleteAPIKeyOperation = () =>
  ({
    name: "DeleteAPIKey",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20190729.DeleteAPIKey",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteAPIKeyRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteAPIKeyRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      wafv2ErrorWAFInvalidOperationException,
      wafv2ErrorWAFInvalidParameterException,
      wafv2ErrorWAFNonexistentItemException,
      wafv2ErrorWAFOptimisticLockException,
      wafv2ErrorWAFInternalErrorException,
    ],
  }) as const;

const deleteFirewallManagerRuleGroupsOperation = () =>
  ({
    name: "DeleteFirewallManagerRuleGroups",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20190729.DeleteFirewallManagerRuleGroups",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteFirewallManagerRuleGroupsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteFirewallManagerRuleGroupsRequest,
    output: Schemas.DeleteFirewallManagerRuleGroupsResponse,
    errors: [
      wafv2ErrorWAFInvalidOperationException,
      wafv2ErrorWAFInvalidParameterException,
      wafv2ErrorWAFNonexistentItemException,
      wafv2ErrorWAFOptimisticLockException,
      wafv2ErrorWAFInternalErrorException,
    ],
  }) as const;

const deleteIPSetOperation = () =>
  ({
    name: "DeleteIPSet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20190729.DeleteIPSet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteIPSetRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteIPSetRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      wafv2ErrorWAFAssociatedItemException,
      wafv2ErrorWAFInvalidOperationException,
      wafv2ErrorWAFInvalidParameterException,
      wafv2ErrorWAFNonexistentItemException,
      wafv2ErrorWAFOptimisticLockException,
      wafv2ErrorWAFTagOperationException,
      wafv2ErrorWAFInternalErrorException,
      wafv2ErrorWAFTagOperationInternalErrorException,
    ],
  }) as const;

const deleteLoggingConfigurationOperation = () =>
  ({
    name: "DeleteLoggingConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20190729.DeleteLoggingConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteLoggingConfigurationRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteLoggingConfigurationRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      wafv2ErrorWAFInvalidOperationException,
      wafv2ErrorWAFInvalidParameterException,
      wafv2ErrorWAFNonexistentItemException,
      wafv2ErrorWAFOptimisticLockException,
      wafv2ErrorWAFInternalErrorException,
    ],
  }) as const;

const deletePermissionPolicyOperation = () =>
  ({
    name: "DeletePermissionPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20190729.DeletePermissionPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeletePermissionPolicyRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeletePermissionPolicyRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      wafv2ErrorWAFInvalidParameterException,
      wafv2ErrorWAFNonexistentItemException,
      wafv2ErrorWAFInternalErrorException,
    ],
  }) as const;

const deleteRegexPatternSetOperation = () =>
  ({
    name: "DeleteRegexPatternSet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20190729.DeleteRegexPatternSet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteRegexPatternSetRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteRegexPatternSetRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      wafv2ErrorWAFAssociatedItemException,
      wafv2ErrorWAFInvalidOperationException,
      wafv2ErrorWAFInvalidParameterException,
      wafv2ErrorWAFNonexistentItemException,
      wafv2ErrorWAFOptimisticLockException,
      wafv2ErrorWAFTagOperationException,
      wafv2ErrorWAFInternalErrorException,
      wafv2ErrorWAFTagOperationInternalErrorException,
    ],
  }) as const;

const deleteRuleGroupOperation = () =>
  ({
    name: "DeleteRuleGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20190729.DeleteRuleGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteRuleGroupRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteRuleGroupRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      wafv2ErrorWAFAssociatedItemException,
      wafv2ErrorWAFInvalidOperationException,
      wafv2ErrorWAFInvalidParameterException,
      wafv2ErrorWAFNonexistentItemException,
      wafv2ErrorWAFOptimisticLockException,
      wafv2ErrorWAFTagOperationException,
      wafv2ErrorWAFInternalErrorException,
      wafv2ErrorWAFTagOperationInternalErrorException,
    ],
  }) as const;

const deleteWebACLOperation = () =>
  ({
    name: "DeleteWebACL",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20190729.DeleteWebACL",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DeleteWebACLRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteWebACLRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      wafv2ErrorWAFAssociatedItemException,
      wafv2ErrorWAFInvalidOperationException,
      wafv2ErrorWAFInvalidParameterException,
      wafv2ErrorWAFNonexistentItemException,
      wafv2ErrorWAFOptimisticLockException,
      wafv2ErrorWAFTagOperationException,
      wafv2ErrorWAFInternalErrorException,
      wafv2ErrorWAFTagOperationInternalErrorException,
    ],
  }) as const;

const describeAllManagedProductsOperation = () =>
  ({
    name: "DescribeAllManagedProducts",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20190729.DescribeAllManagedProducts",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeAllManagedProductsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeAllManagedProductsRequest,
    output: Schemas.DescribeAllManagedProductsResponse,
    errors: [
      wafv2ErrorWAFInvalidOperationException,
      wafv2ErrorWAFInvalidParameterException,
      wafv2ErrorWAFInternalErrorException,
    ],
  }) as const;

const describeManagedProductsByVendorOperation = () =>
  ({
    name: "DescribeManagedProductsByVendor",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20190729.DescribeManagedProductsByVendor",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeManagedProductsByVendorRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeManagedProductsByVendorRequest,
    output: Schemas.DescribeManagedProductsByVendorResponse,
    errors: [
      wafv2ErrorWAFInvalidOperationException,
      wafv2ErrorWAFInvalidParameterException,
      wafv2ErrorWAFInternalErrorException,
    ],
  }) as const;

const describeManagedRuleGroupOperation = () =>
  ({
    name: "DescribeManagedRuleGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20190729.DescribeManagedRuleGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DescribeManagedRuleGroupRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DescribeManagedRuleGroupRequest,
    output: Schemas.DescribeManagedRuleGroupResponse,
    errors: [
      wafv2ErrorWAFExpiredManagedRuleGroupVersionException,
      wafv2ErrorWAFInvalidOperationException,
      wafv2ErrorWAFInvalidParameterException,
      wafv2ErrorWAFInvalidResourceException,
      wafv2ErrorWAFNonexistentItemException,
      wafv2ErrorWAFInternalErrorException,
    ],
  }) as const;

const disassociateWebACLOperation = () =>
  ({
    name: "DisassociateWebACL",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20190729.DisassociateWebACL",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.DisassociateWebACLRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DisassociateWebACLRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      wafv2ErrorWAFInvalidOperationException,
      wafv2ErrorWAFInvalidParameterException,
      wafv2ErrorWAFNonexistentItemException,
      wafv2ErrorWAFInternalErrorException,
    ],
  }) as const;

const generateMobileSdkReleaseUrlOperation = () =>
  ({
    name: "GenerateMobileSdkReleaseUrl",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20190729.GenerateMobileSdkReleaseUrl",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.GenerateMobileSdkReleaseUrlRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GenerateMobileSdkReleaseUrlRequest,
    output: Schemas.GenerateMobileSdkReleaseUrlResponse,
    errors: [
      wafv2ErrorWAFInvalidOperationException,
      wafv2ErrorWAFInvalidParameterException,
      wafv2ErrorWAFNonexistentItemException,
      wafv2ErrorWAFInternalErrorException,
    ],
  }) as const;

const getDecryptedAPIKeyOperation = () =>
  ({
    name: "GetDecryptedAPIKey",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20190729.GetDecryptedAPIKey",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.GetDecryptedAPIKeyRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetDecryptedAPIKeyRequest,
    output: Schemas.GetDecryptedAPIKeyResponse,
    errors: [
      wafv2ErrorWAFInvalidOperationException,
      wafv2ErrorWAFInvalidParameterException,
      wafv2ErrorWAFInvalidResourceException,
      wafv2ErrorWAFNonexistentItemException,
      wafv2ErrorWAFInternalErrorException,
    ],
  }) as const;

const getIPSetOperation = () =>
  ({
    name: "GetIPSet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20190729.GetIPSet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.GetIPSetRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetIPSetRequest,
    output: Schemas.GetIPSetResponse,
    errors: [
      wafv2ErrorWAFInvalidOperationException,
      wafv2ErrorWAFInvalidParameterException,
      wafv2ErrorWAFNonexistentItemException,
      wafv2ErrorWAFInternalErrorException,
    ],
  }) as const;

const getLoggingConfigurationOperation = () =>
  ({
    name: "GetLoggingConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20190729.GetLoggingConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.GetLoggingConfigurationRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetLoggingConfigurationRequest,
    output: Schemas.GetLoggingConfigurationResponse,
    errors: [
      wafv2ErrorWAFInvalidOperationException,
      wafv2ErrorWAFInvalidParameterException,
      wafv2ErrorWAFNonexistentItemException,
      wafv2ErrorWAFInternalErrorException,
    ],
  }) as const;

const getManagedRuleSetOperation = () =>
  ({
    name: "GetManagedRuleSet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20190729.GetManagedRuleSet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.GetManagedRuleSetRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetManagedRuleSetRequest,
    output: Schemas.GetManagedRuleSetResponse,
    errors: [
      wafv2ErrorWAFInvalidOperationException,
      wafv2ErrorWAFInvalidParameterException,
      wafv2ErrorWAFNonexistentItemException,
      wafv2ErrorWAFInternalErrorException,
    ],
  }) as const;

const getMobileSdkReleaseOperation = () =>
  ({
    name: "GetMobileSdkRelease",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20190729.GetMobileSdkRelease",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.GetMobileSdkReleaseRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetMobileSdkReleaseRequest,
    output: Schemas.GetMobileSdkReleaseResponse,
    errors: [
      wafv2ErrorWAFInvalidOperationException,
      wafv2ErrorWAFInvalidParameterException,
      wafv2ErrorWAFNonexistentItemException,
      wafv2ErrorWAFInternalErrorException,
    ],
  }) as const;

const getPermissionPolicyOperation = () =>
  ({
    name: "GetPermissionPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20190729.GetPermissionPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.GetPermissionPolicyRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetPermissionPolicyRequest,
    output: Schemas.GetPermissionPolicyResponse,
    errors: [
      wafv2ErrorWAFInvalidParameterException,
      wafv2ErrorWAFNonexistentItemException,
      wafv2ErrorWAFInternalErrorException,
    ],
  }) as const;

const getRateBasedStatementManagedKeysOperation = () =>
  ({
    name: "GetRateBasedStatementManagedKeys",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20190729.GetRateBasedStatementManagedKeys",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.GetRateBasedStatementManagedKeysRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetRateBasedStatementManagedKeysRequest,
    output: Schemas.GetRateBasedStatementManagedKeysResponse,
    errors: [
      wafv2ErrorWAFInvalidOperationException,
      wafv2ErrorWAFInvalidParameterException,
      wafv2ErrorWAFNonexistentItemException,
      wafv2ErrorWAFUnsupportedAggregateKeyTypeException,
      wafv2ErrorWAFInternalErrorException,
    ],
  }) as const;

const getRegexPatternSetOperation = () =>
  ({
    name: "GetRegexPatternSet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20190729.GetRegexPatternSet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.GetRegexPatternSetRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetRegexPatternSetRequest,
    output: Schemas.GetRegexPatternSetResponse,
    errors: [
      wafv2ErrorWAFInvalidOperationException,
      wafv2ErrorWAFInvalidParameterException,
      wafv2ErrorWAFNonexistentItemException,
      wafv2ErrorWAFInternalErrorException,
    ],
  }) as const;

const getRevenueStatisticsOperation = () =>
  ({
    name: "GetRevenueStatistics",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20190729.GetRevenueStatistics",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.GetRevenueStatisticsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetRevenueStatisticsRequest,
    output: Schemas.GetRevenueStatisticsResponse,
    errors: [
      wafv2ErrorWAFInvalidOperationException,
      wafv2ErrorWAFInvalidParameterException,
      wafv2ErrorWAFNonexistentItemException,
      wafv2ErrorWAFInternalErrorException,
    ],
  }) as const;

const getRevenueStatisticsSummaryOperation = () =>
  ({
    name: "GetRevenueStatisticsSummary",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20190729.GetRevenueStatisticsSummary",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.GetRevenueStatisticsSummaryRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetRevenueStatisticsSummaryRequest,
    output: Schemas.GetRevenueStatisticsSummaryResponse,
    errors: [
      wafv2ErrorWAFInvalidOperationException,
      wafv2ErrorWAFInvalidParameterException,
      wafv2ErrorWAFNonexistentItemException,
      wafv2ErrorWAFInternalErrorException,
    ],
  }) as const;

const getRevenueStatisticsTimeSeriesOperation = () =>
  ({
    name: "GetRevenueStatisticsTimeSeries",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20190729.GetRevenueStatisticsTimeSeries",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.GetRevenueStatisticsTimeSeriesRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetRevenueStatisticsTimeSeriesRequest,
    output: Schemas.GetRevenueStatisticsTimeSeriesResponse,
    errors: [
      wafv2ErrorWAFInvalidOperationException,
      wafv2ErrorWAFInvalidParameterException,
      wafv2ErrorWAFNonexistentItemException,
      wafv2ErrorWAFInternalErrorException,
    ],
  }) as const;

const getRuleGroupOperation = () =>
  ({
    name: "GetRuleGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20190729.GetRuleGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.GetRuleGroupRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetRuleGroupRequest,
    output: Schemas.GetRuleGroupResponse,
    errors: [
      wafv2ErrorWAFInvalidOperationException,
      wafv2ErrorWAFInvalidParameterException,
      wafv2ErrorWAFNonexistentItemException,
      wafv2ErrorWAFInternalErrorException,
    ],
  }) as const;

const getSampledRequestsOperation = () =>
  ({
    name: "GetSampledRequests",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20190729.GetSampledRequests",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.GetSampledRequestsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetSampledRequestsRequest,
    output: Schemas.GetSampledRequestsResponse,
    errors: [
      wafv2ErrorWAFInvalidParameterException,
      wafv2ErrorWAFNonexistentItemException,
      wafv2ErrorWAFInternalErrorException,
    ],
  }) as const;

const getTopPathStatisticsByTrafficOperation = () =>
  ({
    name: "GetTopPathStatisticsByTraffic",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20190729.GetTopPathStatisticsByTraffic",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.GetTopPathStatisticsByTrafficRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetTopPathStatisticsByTrafficRequest,
    output: Schemas.GetTopPathStatisticsByTrafficResponse,
    errors: [
      wafv2ErrorWAFFeatureNotIncludedInPricingPlanException,
      wafv2ErrorWAFInvalidOperationException,
      wafv2ErrorWAFInvalidParameterException,
      wafv2ErrorWAFNonexistentItemException,
      wafv2ErrorWAFInternalErrorException,
    ],
  }) as const;

const getWebACLOperation = () =>
  ({
    name: "GetWebACL",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20190729.GetWebACL",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.GetWebACLRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetWebACLRequest,
    output: Schemas.GetWebACLResponse,
    errors: [
      wafv2ErrorWAFInvalidOperationException,
      wafv2ErrorWAFInvalidParameterException,
      wafv2ErrorWAFNonexistentItemException,
      wafv2ErrorWAFInternalErrorException,
    ],
  }) as const;

const getWebACLForResourceOperation = () =>
  ({
    name: "GetWebACLForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20190729.GetWebACLForResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.GetWebACLForResourceRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetWebACLForResourceRequest,
    output: Schemas.GetWebACLForResourceResponse,
    errors: [
      wafv2ErrorWAFInvalidOperationException,
      wafv2ErrorWAFInvalidParameterException,
      wafv2ErrorWAFNonexistentItemException,
      wafv2ErrorWAFUnavailableEntityException,
      wafv2ErrorWAFInternalErrorException,
    ],
  }) as const;

const listAPIKeysOperation = () =>
  ({
    name: "ListAPIKeys",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20190729.ListAPIKeys",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.ListAPIKeysRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListAPIKeysRequest,
    output: Schemas.ListAPIKeysResponse,
    errors: [
      wafv2ErrorWAFInvalidOperationException,
      wafv2ErrorWAFInvalidParameterException,
      wafv2ErrorWAFInvalidResourceException,
      wafv2ErrorWAFInternalErrorException,
    ],
  }) as const;

const listAvailableManagedRuleGroupVersionsOperation = () =>
  ({
    name: "ListAvailableManagedRuleGroupVersions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20190729.ListAvailableManagedRuleGroupVersions",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.ListAvailableManagedRuleGroupVersionsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListAvailableManagedRuleGroupVersionsRequest,
    output: Schemas.ListAvailableManagedRuleGroupVersionsResponse,
    errors: [
      wafv2ErrorWAFInvalidOperationException,
      wafv2ErrorWAFInvalidParameterException,
      wafv2ErrorWAFNonexistentItemException,
      wafv2ErrorWAFInternalErrorException,
    ],
  }) as const;

const listAvailableManagedRuleGroupsOperation = () =>
  ({
    name: "ListAvailableManagedRuleGroups",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20190729.ListAvailableManagedRuleGroups",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.ListAvailableManagedRuleGroupsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListAvailableManagedRuleGroupsRequest,
    output: Schemas.ListAvailableManagedRuleGroupsResponse,
    errors: [
      wafv2ErrorWAFInvalidOperationException,
      wafv2ErrorWAFInvalidParameterException,
      wafv2ErrorWAFInternalErrorException,
    ],
  }) as const;

const listIPSetsOperation = () =>
  ({
    name: "ListIPSets",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20190729.ListIPSets",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.ListIPSetsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListIPSetsRequest,
    output: Schemas.ListIPSetsResponse,
    errors: [
      wafv2ErrorWAFInvalidOperationException,
      wafv2ErrorWAFInvalidParameterException,
      wafv2ErrorWAFInternalErrorException,
    ],
  }) as const;

const listLoggingConfigurationsOperation = () =>
  ({
    name: "ListLoggingConfigurations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20190729.ListLoggingConfigurations",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.ListLoggingConfigurationsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListLoggingConfigurationsRequest,
    output: Schemas.ListLoggingConfigurationsResponse,
    errors: [
      wafv2ErrorWAFInvalidOperationException,
      wafv2ErrorWAFInvalidParameterException,
      wafv2ErrorWAFInternalErrorException,
    ],
  }) as const;

const listManagedRuleSetsOperation = () =>
  ({
    name: "ListManagedRuleSets",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20190729.ListManagedRuleSets",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.ListManagedRuleSetsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListManagedRuleSetsRequest,
    output: Schemas.ListManagedRuleSetsResponse,
    errors: [
      wafv2ErrorWAFInvalidOperationException,
      wafv2ErrorWAFInvalidParameterException,
      wafv2ErrorWAFInternalErrorException,
    ],
  }) as const;

const listMobileSdkReleasesOperation = () =>
  ({
    name: "ListMobileSdkReleases",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20190729.ListMobileSdkReleases",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.ListMobileSdkReleasesRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListMobileSdkReleasesRequest,
    output: Schemas.ListMobileSdkReleasesResponse,
    errors: [
      wafv2ErrorWAFInvalidOperationException,
      wafv2ErrorWAFInvalidParameterException,
      wafv2ErrorWAFInternalErrorException,
    ],
  }) as const;

const listRegexPatternSetsOperation = () =>
  ({
    name: "ListRegexPatternSets",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20190729.ListRegexPatternSets",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.ListRegexPatternSetsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListRegexPatternSetsRequest,
    output: Schemas.ListRegexPatternSetsResponse,
    errors: [
      wafv2ErrorWAFInvalidOperationException,
      wafv2ErrorWAFInvalidParameterException,
      wafv2ErrorWAFInternalErrorException,
    ],
  }) as const;

const listResourcesForWebACLOperation = () =>
  ({
    name: "ListResourcesForWebACL",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20190729.ListResourcesForWebACL",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.ListResourcesForWebACLRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListResourcesForWebACLRequest,
    output: Schemas.ListResourcesForWebACLResponse,
    errors: [
      wafv2ErrorWAFInvalidOperationException,
      wafv2ErrorWAFInvalidParameterException,
      wafv2ErrorWAFNonexistentItemException,
      wafv2ErrorWAFInternalErrorException,
    ],
  }) as const;

const listRuleGroupsOperation = () =>
  ({
    name: "ListRuleGroups",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20190729.ListRuleGroups",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.ListRuleGroupsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListRuleGroupsRequest,
    output: Schemas.ListRuleGroupsResponse,
    errors: [
      wafv2ErrorWAFInvalidOperationException,
      wafv2ErrorWAFInvalidParameterException,
      wafv2ErrorWAFInternalErrorException,
    ],
  }) as const;

const listSettlementRecordsOperation = () =>
  ({
    name: "ListSettlementRecords",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20190729.ListSettlementRecords",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.ListSettlementRecordsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListSettlementRecordsRequest,
    output: Schemas.ListSettlementRecordsResponse,
    errors: [
      wafv2ErrorWAFInvalidOperationException,
      wafv2ErrorWAFInvalidParameterException,
      wafv2ErrorWAFNonexistentItemException,
      wafv2ErrorWAFInternalErrorException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20190729.ListTagsForResource",
      "content-type": "application/x-amz-json-1.1",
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
      wafv2ErrorWAFInvalidOperationException,
      wafv2ErrorWAFInvalidParameterException,
      wafv2ErrorWAFNonexistentItemException,
      wafv2ErrorWAFTagOperationException,
      wafv2ErrorWAFInternalErrorException,
      wafv2ErrorWAFTagOperationInternalErrorException,
    ],
  }) as const;

const listWebACLsOperation = () =>
  ({
    name: "ListWebACLs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20190729.ListWebACLs",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.ListWebACLsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListWebACLsRequest,
    output: Schemas.ListWebACLsResponse,
    errors: [
      wafv2ErrorWAFInvalidOperationException,
      wafv2ErrorWAFInvalidParameterException,
      wafv2ErrorWAFInternalErrorException,
    ],
  }) as const;

const putLoggingConfigurationOperation = () =>
  ({
    name: "PutLoggingConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20190729.PutLoggingConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.PutLoggingConfigurationRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.PutLoggingConfigurationRequest,
    output: Schemas.PutLoggingConfigurationResponse,
    errors: [
      wafv2ErrorWAFFeatureNotIncludedInPricingPlanException,
      wafv2ErrorWAFInvalidOperationException,
      wafv2ErrorWAFInvalidParameterException,
      wafv2ErrorWAFLimitsExceededException,
      wafv2ErrorWAFLogDestinationPermissionIssueException,
      wafv2ErrorWAFNonexistentItemException,
      wafv2ErrorWAFOptimisticLockException,
      wafv2ErrorWAFServiceLinkedRoleErrorException,
      wafv2ErrorWAFInternalErrorException,
    ],
  }) as const;

const putManagedRuleSetVersionsOperation = () =>
  ({
    name: "PutManagedRuleSetVersions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20190729.PutManagedRuleSetVersions",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.PutManagedRuleSetVersionsRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.PutManagedRuleSetVersionsRequest,
    output: Schemas.PutManagedRuleSetVersionsResponse,
    errors: [
      wafv2ErrorWAFInvalidOperationException,
      wafv2ErrorWAFInvalidParameterException,
      wafv2ErrorWAFNonexistentItemException,
      wafv2ErrorWAFOptimisticLockException,
      wafv2ErrorWAFInternalErrorException,
    ],
  }) as const;

const putPermissionPolicyOperation = () =>
  ({
    name: "PutPermissionPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20190729.PutPermissionPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.PutPermissionPolicyRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.PutPermissionPolicyRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      wafv2ErrorWAFInvalidParameterException,
      wafv2ErrorWAFInvalidPermissionPolicyException,
      wafv2ErrorWAFNonexistentItemException,
      wafv2ErrorWAFInternalErrorException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20190729.TagResource",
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
      wafv2ErrorWAFInvalidOperationException,
      wafv2ErrorWAFInvalidParameterException,
      wafv2ErrorWAFLimitsExceededException,
      wafv2ErrorWAFNonexistentItemException,
      wafv2ErrorWAFTagOperationException,
      wafv2ErrorWAFInternalErrorException,
      wafv2ErrorWAFTagOperationInternalErrorException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20190729.UntagResource",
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
      wafv2ErrorWAFInvalidOperationException,
      wafv2ErrorWAFInvalidParameterException,
      wafv2ErrorWAFNonexistentItemException,
      wafv2ErrorWAFTagOperationException,
      wafv2ErrorWAFInternalErrorException,
      wafv2ErrorWAFTagOperationInternalErrorException,
    ],
  }) as const;

const updateIPSetOperation = () =>
  ({
    name: "UpdateIPSet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20190729.UpdateIPSet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateIPSetRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateIPSetRequest,
    output: Schemas.UpdateIPSetResponse,
    errors: [
      wafv2ErrorWAFDuplicateItemException,
      wafv2ErrorWAFInvalidOperationException,
      wafv2ErrorWAFInvalidParameterException,
      wafv2ErrorWAFLimitsExceededException,
      wafv2ErrorWAFNonexistentItemException,
      wafv2ErrorWAFOptimisticLockException,
      wafv2ErrorWAFInternalErrorException,
    ],
  }) as const;

const updateManagedRuleSetVersionExpiryDateOperation = () =>
  ({
    name: "UpdateManagedRuleSetVersionExpiryDate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20190729.UpdateManagedRuleSetVersionExpiryDate",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateManagedRuleSetVersionExpiryDateRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateManagedRuleSetVersionExpiryDateRequest,
    output: Schemas.UpdateManagedRuleSetVersionExpiryDateResponse,
    errors: [
      wafv2ErrorWAFInvalidOperationException,
      wafv2ErrorWAFInvalidParameterException,
      wafv2ErrorWAFNonexistentItemException,
      wafv2ErrorWAFOptimisticLockException,
      wafv2ErrorWAFInternalErrorException,
    ],
  }) as const;

const updateRegexPatternSetOperation = () =>
  ({
    name: "UpdateRegexPatternSet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20190729.UpdateRegexPatternSet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateRegexPatternSetRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateRegexPatternSetRequest,
    output: Schemas.UpdateRegexPatternSetResponse,
    errors: [
      wafv2ErrorWAFDuplicateItemException,
      wafv2ErrorWAFInvalidOperationException,
      wafv2ErrorWAFInvalidParameterException,
      wafv2ErrorWAFLimitsExceededException,
      wafv2ErrorWAFNonexistentItemException,
      wafv2ErrorWAFOptimisticLockException,
      wafv2ErrorWAFInternalErrorException,
    ],
  }) as const;

const updateRuleGroupOperation = () =>
  ({
    name: "UpdateRuleGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20190729.UpdateRuleGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateRuleGroupRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateRuleGroupRequest,
    output: Schemas.UpdateRuleGroupResponse,
    errors: [
      wafv2ErrorWAFConfigurationWarningException,
      wafv2ErrorWAFDuplicateItemException,
      wafv2ErrorWAFInvalidOperationException,
      wafv2ErrorWAFInvalidParameterException,
      wafv2ErrorWAFLimitsExceededException,
      wafv2ErrorWAFNonexistentItemException,
      wafv2ErrorWAFOptimisticLockException,
      wafv2ErrorWAFSubscriptionNotFoundException,
      wafv2ErrorWAFUnavailableEntityException,
      wafv2ErrorWAFInternalErrorException,
    ],
  }) as const;

const updateWebACLOperation = () =>
  ({
    name: "UpdateWebACL",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20190729.UpdateWebACL",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas.UpdateWebACLRequest.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateWebACLRequest,
    output: Schemas.UpdateWebACLResponse,
    errors: [
      wafv2ErrorWAFConfigurationWarningException,
      wafv2ErrorWAFDuplicateItemException,
      wafv2ErrorWAFExpiredManagedRuleGroupVersionException,
      wafv2ErrorWAFFeatureNotIncludedInPricingPlanException,
      wafv2ErrorWAFInvalidOperationException,
      wafv2ErrorWAFInvalidParameterException,
      wafv2ErrorWAFInvalidResourceException,
      wafv2ErrorWAFLimitsExceededException,
      wafv2ErrorWAFNonexistentItemException,
      wafv2ErrorWAFOptimisticLockException,
      wafv2ErrorWAFSubscriptionNotFoundException,
      wafv2ErrorWAFUnavailableEntityException,
      wafv2ErrorWAFInternalErrorException,
    ],
  }) as const;

/** Associates a web ACL with a resource, to protect the resource. Success means AWS accepted the request. */
export const makeAssociateWebACL = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(associateWebACLOperation()),
  );

/** Returns the web ACL capacity unit (WCU) requirements for a specified scope and set of rules. You can use this to check the capacity requirements for the rules you want to use in a RuleGroup or WebACL. */
export const makeCheckCapacity = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(checkCapacityOperation()),
  );

/** Creates an API key that contains a set of token domains. */
export const makeCreateAPIKey = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(createAPIKeyOperation()),
  );

/** Creates an IPSet, which you use to identify web requests that originate from specific IP addresses or ranges of IP addresses. For example, if you're receiving a lot of requests from a ranges of IP addresses, you can configure WAF to block them using an IPSet that lists those IP addresses. */
export const makeCreateIPSet = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(createIPSetOperation()),
  );

/** Creates a RegexPatternSet, which you reference in a RegexPatternSetReferenceStatement, to have WAF inspect a web request component for the specified patterns. */
export const makeCreateRegexPatternSet = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(createRegexPatternSetOperation()),
  );

/** Creates a RuleGroup per the specifications provided. */
export const makeCreateRuleGroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(createRuleGroupOperation()),
  );

/** Creates a WebACL per the specifications provided. */
export const makeCreateWebACL = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(createWebACLOperation()),
  );

/** Deletes the specified API key. Success means AWS accepted the request. */
export const makeDeleteAPIKey = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(deleteAPIKeyOperation()),
  );

/** Deletes all rule groups that are managed by Firewall Manager from the specified WebACL. */
export const makeDeleteFirewallManagerRuleGroups = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(deleteFirewallManagerRuleGroupsOperation()),
  );

/** Deletes the specified IPSet. Success means AWS accepted the request. */
export const makeDeleteIPSet = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(deleteIPSetOperation()),
  );

/** Deletes the LoggingConfiguration from the specified web ACL. Success means AWS accepted the request. */
export const makeDeleteLoggingConfiguration = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(deleteLoggingConfigurationOperation()),
  );

/** Permanently deletes an IAM policy from the specified rule group. Success means AWS accepted the request. */
export const makeDeletePermissionPolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(deletePermissionPolicyOperation()),
  );

/** Deletes the specified RegexPatternSet. Success means AWS accepted the request. */
export const makeDeleteRegexPatternSet = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(deleteRegexPatternSetOperation()),
  );

/** Deletes the specified RuleGroup. Success means AWS accepted the request. */
export const makeDeleteRuleGroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(deleteRuleGroupOperation()),
  );

/** Deletes the specified WebACL. Success means AWS accepted the request. */
export const makeDeleteWebACL = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(deleteWebACLOperation()),
  );

/** Provides high-level information for the Amazon Web Services Managed Rules rule groups and Amazon Web Services Marketplace managed rule groups. */
export const makeDescribeAllManagedProducts = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(describeAllManagedProductsOperation()),
  );

/** Provides high-level information for the managed rule groups owned by a specific vendor. */
export const makeDescribeManagedProductsByVendor = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(describeManagedProductsByVendorOperation()),
  );

/** Provides high-level information for a managed rule group, including descriptions of the rules. */
export const makeDescribeManagedRuleGroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(describeManagedRuleGroupOperation()),
  );

/** Disassociates the specified resource from its web ACL association, if it has one. Success means AWS accepted the request. */
export const makeDisassociateWebACL = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(disassociateWebACLOperation()),
  );

/** Generates a presigned download URL for the specified release of the mobile SDK. */
export const makeGenerateMobileSdkReleaseUrl = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(generateMobileSdkReleaseUrlOperation()),
  );

/** Returns your API key in decrypted form. Use this to check the token domains that you have defined for the key. */
export const makeGetDecryptedAPIKey = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(getDecryptedAPIKeyOperation()),
  );

/** Retrieves the specified IPSet. */
export const makeGetIPSet = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(getIPSetOperation()),
  );

/** Returns the LoggingConfiguration for the specified web ACL. */
export const makeGetLoggingConfiguration = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(getLoggingConfigurationOperation()),
  );

/** Retrieves the specified managed rule set. */
export const makeGetManagedRuleSet = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(getManagedRuleSetOperation()),
  );

/** Retrieves information for the specified mobile SDK release, including release notes and tags. */
export const makeGetMobileSdkRelease = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(getMobileSdkReleaseOperation()),
  );

/** Returns the IAM policy that is attached to the specified rule group. */
export const makeGetPermissionPolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(getPermissionPolicyOperation()),
  );

/** Retrieves the IP addresses that are currently blocked by a rate-based rule instance. This is only available for rate-based rules that aggregate solely on the IP address or on the forwarded IP address. */
export const makeGetRateBasedStatementManagedKeys = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(
      getRateBasedStatementManagedKeysOperation(),
    ),
  );

/** Retrieves the specified RegexPatternSet. */
export const makeGetRegexPatternSet = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(getRegexPatternSetOperation()),
  );

/** Retrieves ranked monetization statistics. Use the StatisticType parameter to specify the ranking: TOP_SOURCES_BY_REVENUE for top sources by revenue, or TOP_PATHS_BY_REVENUE for top content paths by revenue. This operation is only available for CLOUDFRONT scope. The maximum supported time window is 90 days. When no CurrencyMode filter is provided, results default to REAL. To retrieve test data, include a CurrencyMode filter with the value TEST. */
export const makeGetRevenueStatistics = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(getRevenueStatisticsOperation()),
  );

/** Retrieves a summary of monetization revenue for the specified time window. Returns total revenue, revenue by verification tier, total settlements, and total HTTP 402 responses served. This operation is only available for CLOUDFRONT scope. The maximum supported time window is 90 days. When no CurrencyMode filter is provided, results default to REAL. To retrieve test data, include a CurrencyMode filter with the value TEST. */
export const makeGetRevenueStatisticsSummary = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(getRevenueStatisticsSummaryOperation()),
  );

/** Retrieves time series data for monetization revenue. Returns data points aggregated at the specified interval for the given time window. This operation is only available for CLOUDFRONT scope. The maximum supported time window is 90 days. When no CurrencyMode filter is provided, results default to REAL. To retrieve test data, include a CurrencyMode filter with the value TEST. */
export const makeGetRevenueStatisticsTimeSeries = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(getRevenueStatisticsTimeSeriesOperation()),
  );

/** Retrieves the specified RuleGroup. */
export const makeGetRuleGroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(getRuleGroupOperation()),
  );

/** Gets detailed information about a specified number of requests--a sample--that WAF randomly selects from among the first 5,000 requests that your Amazon Web Services resource received during a time range that you choose. You can specify a sample size of up to 500 requests, and you can specify any time range in the previous three hours. */
export const makeGetSampledRequests = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(getSampledRequestsOperation()),
  );

/** Retrieves aggregated statistics about the top URI paths accessed by bot traffic for a specified web ACL and time window. You can use this operation to analyze which paths on your web application receive the most bot traffic and identify the specific bots accessing those paths. The operation supports filtering by bot category, organization, or name, and allows you to drill down into specific path prefixes to view detailed URI-level statistics. */
export const makeGetTopPathStatisticsByTraffic = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(getTopPathStatisticsByTrafficOperation()),
  );

/** Retrieves the specified WebACL. */
export const makeGetWebACL = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(getWebACLOperation()),
  );

/** Retrieves the WebACL for the specified resource. */
export const makeGetWebACLForResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(getWebACLForResourceOperation()),
  );

/** Retrieves a list of the API keys that you've defined for the specified scope. */
export const makeListAPIKeys = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(listAPIKeysOperation()),
  );

/** Returns a list of the available versions for the specified managed rule group. */
export const makeListAvailableManagedRuleGroupVersions = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(
      listAvailableManagedRuleGroupVersionsOperation(),
    ),
  );

/** Retrieves an array of managed rule groups that are available for you to use. This list includes all Amazon Web Services Managed Rules rule groups and all of the Amazon Web Services Marketplace managed rule groups that you're subscribed to. */
export const makeListAvailableManagedRuleGroups = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(listAvailableManagedRuleGroupsOperation()),
  );

/** Retrieves an array of IPSetSummary objects for the IP sets that you manage. */
export const makeListIPSets = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(listIPSetsOperation()),
  );

/** Retrieves an array of your LoggingConfiguration objects. */
export const makeListLoggingConfigurations = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(listLoggingConfigurationsOperation()),
  );

/** Retrieves the managed rule sets that you own. */
export const makeListManagedRuleSets = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(listManagedRuleSetsOperation()),
  );

/** Retrieves a list of the available releases for the mobile SDK and the specified device platform. */
export const makeListMobileSdkReleases = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(listMobileSdkReleasesOperation()),
  );

/** Retrieves an array of RegexPatternSetSummary objects for the regex pattern sets that you manage. */
export const makeListRegexPatternSets = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(listRegexPatternSetsOperation()),
  );

/** Retrieves an array of the Amazon Resource Names (ARNs) for the resources that are associated with the specified web ACL. */
export const makeListResourcesForWebACL = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(listResourcesForWebACLOperation()),
  );

/** Retrieves an array of RuleGroupSummary objects for the rule groups that you manage. */
export const makeListRuleGroups = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(listRuleGroupsOperation()),
  );

/** Retrieves individual settlement transaction records for monetization. Each record represents a single payment transaction between a client and your protected resource. This operation is only available for CLOUDFRONT scope. The maximum supported time window is 90 days. When no CurrencyMode filter is provided, results default to REAL. To retrieve test data, include a CurrencyMode filter with the value TEST. */
export const makeListSettlementRecords = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(listSettlementRecordsOperation()),
  );

/** Retrieves the TagInfoForResource for the specified resource. Tags are key:value pairs that you can use to categorize and manage your resources, for purposes like billing. For example, you might set the tag key to "customer" and the value to the customer name or ID. You can specify one or more tags to add to each Amazon Web Services resource, up to 50 tags for a resource. */
export const makeListTagsForResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(listTagsForResourceOperation()),
  );

/** Retrieves an array of WebACLSummary objects for the web ACLs that you manage. */
export const makeListWebACLs = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(listWebACLsOperation()),
  );

/** Enables the specified LoggingConfiguration, to start logging from a web ACL, according to the configuration provided. */
export const makePutLoggingConfiguration = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(putLoggingConfigurationOperation()),
  );

/** Defines the versions of your managed rule set that you are offering to the customers. Customers see your offerings as managed rule groups with versioning. */
export const makePutManagedRuleSetVersions = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(putManagedRuleSetVersionsOperation()),
  );

/** Use this to share a rule group with other accounts. Success means AWS accepted the request. */
export const makePutPermissionPolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(putPermissionPolicyOperation()),
  );

/** Associates tags with the specified Amazon Web Services resource. Tags are key:value pairs that you can use to categorize and manage your resources, for purposes like billing. For example, you might set the tag key to "customer" and the value to the customer name or ID. You can specify one or more tags to add to each Amazon Web Services resource, up to 50 tags for a resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(tagResourceOperation()),
  );

/** Disassociates tags from an Amazon Web Services resource. Tags are key:value pairs that you can associate with Amazon Web Services resources. For example, the tag key might be "customer" and the tag value might be "companyA." You can specify one or more tags to add to each container. You can add up to 50 tags to each Amazon Web Services resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(untagResourceOperation()),
  );

/** Updates the specified IPSet. */
export const makeUpdateIPSet = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(updateIPSetOperation()),
  );

/** Updates the expiration information for your managed rule set. Use this to initiate the expiration of a managed rule group version. After you initiate expiration for a version, WAF excludes it from the response to ListAvailableManagedRuleGroupVersions for the managed rule group. */
export const makeUpdateManagedRuleSetVersionExpiryDate = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(
      updateManagedRuleSetVersionExpiryDateOperation(),
    ),
  );

/** Updates the specified RegexPatternSet. */
export const makeUpdateRegexPatternSet = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(updateRegexPatternSetOperation()),
  );

/** Updates the specified RuleGroup. */
export const makeUpdateRuleGroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(updateRuleGroupOperation()),
  );

/** Updates the specified WebACL. While updating a web ACL, WAF provides continuous coverage to the resources that you have associated with the web ACL. */
export const makeUpdateWebACL = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(updateWebACLOperation()),
  );

/** The makeWAFV2Client Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeWAFV2Client = /* @__PURE__ */ FxEffect.map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(wafv2Service);
    return {
      /** Associates a web ACL with a resource, to protect the resource. Success means AWS accepted the request. */
      associateWebACL: bindOperation(associateWebACLOperation()),
      /** Returns the web ACL capacity unit (WCU) requirements for a specified scope and set of rules. You can use this to check the capacity requirements for the rules you want to use in a RuleGroup or WebACL. */
      checkCapacity: bindOperation(checkCapacityOperation()),
      /** Creates an API key that contains a set of token domains. */
      createAPIKey: bindOperation(createAPIKeyOperation()),
      /** Creates an IPSet, which you use to identify web requests that originate from specific IP addresses or ranges of IP addresses. For example, if you're receiving a lot of requests from a ranges of IP addresses, you can configure WAF to block them using an IPSet that lists those IP addresses. */
      createIPSet: bindOperation(createIPSetOperation()),
      /** Creates a RegexPatternSet, which you reference in a RegexPatternSetReferenceStatement, to have WAF inspect a web request component for the specified patterns. */
      createRegexPatternSet: bindOperation(createRegexPatternSetOperation()),
      /** Creates a RuleGroup per the specifications provided. */
      createRuleGroup: bindOperation(createRuleGroupOperation()),
      /** Creates a WebACL per the specifications provided. */
      createWebACL: bindOperation(createWebACLOperation()),
      /** Deletes the specified API key. Success means AWS accepted the request. */
      deleteAPIKey: bindOperation(deleteAPIKeyOperation()),
      /** Deletes all rule groups that are managed by Firewall Manager from the specified WebACL. */
      deleteFirewallManagerRuleGroups: bindOperation(
        deleteFirewallManagerRuleGroupsOperation(),
      ),
      /** Deletes the specified IPSet. Success means AWS accepted the request. */
      deleteIPSet: bindOperation(deleteIPSetOperation()),
      /** Deletes the LoggingConfiguration from the specified web ACL. Success means AWS accepted the request. */
      deleteLoggingConfiguration: bindOperation(
        deleteLoggingConfigurationOperation(),
      ),
      /** Permanently deletes an IAM policy from the specified rule group. Success means AWS accepted the request. */
      deletePermissionPolicy: bindOperation(deletePermissionPolicyOperation()),
      /** Deletes the specified RegexPatternSet. Success means AWS accepted the request. */
      deleteRegexPatternSet: bindOperation(deleteRegexPatternSetOperation()),
      /** Deletes the specified RuleGroup. Success means AWS accepted the request. */
      deleteRuleGroup: bindOperation(deleteRuleGroupOperation()),
      /** Deletes the specified WebACL. Success means AWS accepted the request. */
      deleteWebACL: bindOperation(deleteWebACLOperation()),
      /** Provides high-level information for the Amazon Web Services Managed Rules rule groups and Amazon Web Services Marketplace managed rule groups. */
      describeAllManagedProducts: bindOperation(
        describeAllManagedProductsOperation(),
      ),
      /** Provides high-level information for the managed rule groups owned by a specific vendor. */
      describeManagedProductsByVendor: bindOperation(
        describeManagedProductsByVendorOperation(),
      ),
      /** Provides high-level information for a managed rule group, including descriptions of the rules. */
      describeManagedRuleGroup: bindOperation(
        describeManagedRuleGroupOperation(),
      ),
      /** Disassociates the specified resource from its web ACL association, if it has one. Success means AWS accepted the request. */
      disassociateWebACL: bindOperation(disassociateWebACLOperation()),
      /** Generates a presigned download URL for the specified release of the mobile SDK. */
      generateMobileSdkReleaseUrl: bindOperation(
        generateMobileSdkReleaseUrlOperation(),
      ),
      /** Returns your API key in decrypted form. Use this to check the token domains that you have defined for the key. */
      getDecryptedAPIKey: bindOperation(getDecryptedAPIKeyOperation()),
      /** Retrieves the specified IPSet. */
      getIPSet: bindOperation(getIPSetOperation()),
      /** Returns the LoggingConfiguration for the specified web ACL. */
      getLoggingConfiguration: bindOperation(
        getLoggingConfigurationOperation(),
      ),
      /** Retrieves the specified managed rule set. */
      getManagedRuleSet: bindOperation(getManagedRuleSetOperation()),
      /** Retrieves information for the specified mobile SDK release, including release notes and tags. */
      getMobileSdkRelease: bindOperation(getMobileSdkReleaseOperation()),
      /** Returns the IAM policy that is attached to the specified rule group. */
      getPermissionPolicy: bindOperation(getPermissionPolicyOperation()),
      /** Retrieves the IP addresses that are currently blocked by a rate-based rule instance. This is only available for rate-based rules that aggregate solely on the IP address or on the forwarded IP address. */
      getRateBasedStatementManagedKeys: bindOperation(
        getRateBasedStatementManagedKeysOperation(),
      ),
      /** Retrieves the specified RegexPatternSet. */
      getRegexPatternSet: bindOperation(getRegexPatternSetOperation()),
      /** Retrieves ranked monetization statistics. Use the StatisticType parameter to specify the ranking: TOP_SOURCES_BY_REVENUE for top sources by revenue, or TOP_PATHS_BY_REVENUE for top content paths by revenue. This operation is only available for CLOUDFRONT scope. The maximum supported time window is 90 days. When no CurrencyMode filter is provided, results default to REAL. To retrieve test data, include a CurrencyMode filter with the value TEST. */
      getRevenueStatistics: bindOperation(getRevenueStatisticsOperation()),
      /** Retrieves a summary of monetization revenue for the specified time window. Returns total revenue, revenue by verification tier, total settlements, and total HTTP 402 responses served. This operation is only available for CLOUDFRONT scope. The maximum supported time window is 90 days. When no CurrencyMode filter is provided, results default to REAL. To retrieve test data, include a CurrencyMode filter with the value TEST. */
      getRevenueStatisticsSummary: bindOperation(
        getRevenueStatisticsSummaryOperation(),
      ),
      /** Retrieves time series data for monetization revenue. Returns data points aggregated at the specified interval for the given time window. This operation is only available for CLOUDFRONT scope. The maximum supported time window is 90 days. When no CurrencyMode filter is provided, results default to REAL. To retrieve test data, include a CurrencyMode filter with the value TEST. */
      getRevenueStatisticsTimeSeries: bindOperation(
        getRevenueStatisticsTimeSeriesOperation(),
      ),
      /** Retrieves the specified RuleGroup. */
      getRuleGroup: bindOperation(getRuleGroupOperation()),
      /** Gets detailed information about a specified number of requests--a sample--that WAF randomly selects from among the first 5,000 requests that your Amazon Web Services resource received during a time range that you choose. You can specify a sample size of up to 500 requests, and you can specify any time range in the previous three hours. */
      getSampledRequests: bindOperation(getSampledRequestsOperation()),
      /** Retrieves aggregated statistics about the top URI paths accessed by bot traffic for a specified web ACL and time window. You can use this operation to analyze which paths on your web application receive the most bot traffic and identify the specific bots accessing those paths. The operation supports filtering by bot category, organization, or name, and allows you to drill down into specific path prefixes to view detailed URI-level statistics. */
      getTopPathStatisticsByTraffic: bindOperation(
        getTopPathStatisticsByTrafficOperation(),
      ),
      /** Retrieves the specified WebACL. */
      getWebACL: bindOperation(getWebACLOperation()),
      /** Retrieves the WebACL for the specified resource. */
      getWebACLForResource: bindOperation(getWebACLForResourceOperation()),
      /** Retrieves a list of the API keys that you've defined for the specified scope. */
      listAPIKeys: bindOperation(listAPIKeysOperation()),
      /** Returns a list of the available versions for the specified managed rule group. */
      listAvailableManagedRuleGroupVersions: bindOperation(
        listAvailableManagedRuleGroupVersionsOperation(),
      ),
      /** Retrieves an array of managed rule groups that are available for you to use. This list includes all Amazon Web Services Managed Rules rule groups and all of the Amazon Web Services Marketplace managed rule groups that you're subscribed to. */
      listAvailableManagedRuleGroups: bindOperation(
        listAvailableManagedRuleGroupsOperation(),
      ),
      /** Retrieves an array of IPSetSummary objects for the IP sets that you manage. */
      listIPSets: bindOperation(listIPSetsOperation()),
      /** Retrieves an array of your LoggingConfiguration objects. */
      listLoggingConfigurations: bindOperation(
        listLoggingConfigurationsOperation(),
      ),
      /** Retrieves the managed rule sets that you own. */
      listManagedRuleSets: bindOperation(listManagedRuleSetsOperation()),
      /** Retrieves a list of the available releases for the mobile SDK and the specified device platform. */
      listMobileSdkReleases: bindOperation(listMobileSdkReleasesOperation()),
      /** Retrieves an array of RegexPatternSetSummary objects for the regex pattern sets that you manage. */
      listRegexPatternSets: bindOperation(listRegexPatternSetsOperation()),
      /** Retrieves an array of the Amazon Resource Names (ARNs) for the resources that are associated with the specified web ACL. */
      listResourcesForWebACL: bindOperation(listResourcesForWebACLOperation()),
      /** Retrieves an array of RuleGroupSummary objects for the rule groups that you manage. */
      listRuleGroups: bindOperation(listRuleGroupsOperation()),
      /** Retrieves individual settlement transaction records for monetization. Each record represents a single payment transaction between a client and your protected resource. This operation is only available for CLOUDFRONT scope. The maximum supported time window is 90 days. When no CurrencyMode filter is provided, results default to REAL. To retrieve test data, include a CurrencyMode filter with the value TEST. */
      listSettlementRecords: bindOperation(listSettlementRecordsOperation()),
      /** Retrieves the TagInfoForResource for the specified resource. Tags are key:value pairs that you can use to categorize and manage your resources, for purposes like billing. For example, you might set the tag key to "customer" and the value to the customer name or ID. You can specify one or more tags to add to each Amazon Web Services resource, up to 50 tags for a resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Retrieves an array of WebACLSummary objects for the web ACLs that you manage. */
      listWebACLs: bindOperation(listWebACLsOperation()),
      /** Enables the specified LoggingConfiguration, to start logging from a web ACL, according to the configuration provided. */
      putLoggingConfiguration: bindOperation(
        putLoggingConfigurationOperation(),
      ),
      /** Defines the versions of your managed rule set that you are offering to the customers. Customers see your offerings as managed rule groups with versioning. */
      putManagedRuleSetVersions: bindOperation(
        putManagedRuleSetVersionsOperation(),
      ),
      /** Use this to share a rule group with other accounts. Success means AWS accepted the request. */
      putPermissionPolicy: bindOperation(putPermissionPolicyOperation()),
      /** Associates tags with the specified Amazon Web Services resource. Tags are key:value pairs that you can use to categorize and manage your resources, for purposes like billing. For example, you might set the tag key to "customer" and the value to the customer name or ID. You can specify one or more tags to add to each Amazon Web Services resource, up to 50 tags for a resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Disassociates tags from an Amazon Web Services resource. Tags are key:value pairs that you can associate with Amazon Web Services resources. For example, the tag key might be "customer" and the tag value might be "companyA." You can specify one or more tags to add to each container. You can add up to 50 tags to each Amazon Web Services resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates the specified IPSet. */
      updateIPSet: bindOperation(updateIPSetOperation()),
      /** Updates the expiration information for your managed rule set. Use this to initiate the expiration of a managed rule group version. After you initiate expiration for a version, WAF excludes it from the response to ListAvailableManagedRuleGroupVersions for the managed rule group. */
      updateManagedRuleSetVersionExpiryDate: bindOperation(
        updateManagedRuleSetVersionExpiryDateOperation(),
      ),
      /** Updates the specified RegexPatternSet. */
      updateRegexPatternSet: bindOperation(updateRegexPatternSetOperation()),
      /** Updates the specified RuleGroup. */
      updateRuleGroup: bindOperation(updateRuleGroupOperation()),
      /** Updates the specified WebACL. While updating a web ACL, WAF provides continuous coverage to the resources that you have associated with the web ACL. */
      updateWebACL: bindOperation(updateWebACLOperation()),
    };
  },
);
