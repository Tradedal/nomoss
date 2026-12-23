import { awsHttpOperationClient as AwsClient } from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { asJson } from "effect/http-api/HttpApiSchema";
import {
  AssociateWebACLRequest,
  CheckCapacityRequest,
  CheckCapacityResponse,
  CreateAPIKeyRequest,
  CreateAPIKeyResponse,
  CreateIPSetRequest,
  CreateIPSetResponse,
  CreateRegexPatternSetRequest,
  CreateRegexPatternSetResponse,
  CreateRuleGroupRequest,
  CreateRuleGroupResponse,
  CreateWebACLRequest,
  CreateWebACLResponse,
  DeleteAPIKeyRequest,
  DeleteFirewallManagerRuleGroupsRequest,
  DeleteFirewallManagerRuleGroupsResponse,
  DeleteIPSetRequest,
  DeleteLoggingConfigurationRequest,
  DeletePermissionPolicyRequest,
  DeleteRegexPatternSetRequest,
  DeleteRuleGroupRequest,
  DeleteWebACLRequest,
  DescribeAllManagedProductsRequest,
  DescribeAllManagedProductsResponse,
  DescribeManagedProductsByVendorRequest,
  DescribeManagedProductsByVendorResponse,
  DescribeManagedRuleGroupRequest,
  DescribeManagedRuleGroupResponse,
  DisassociateWebACLRequest,
  GenerateMobileSdkReleaseUrlRequest,
  GenerateMobileSdkReleaseUrlResponse,
  GetDecryptedAPIKeyRequest,
  GetDecryptedAPIKeyResponse,
  GetEventActorRequest,
  GetEventActorResponse,
  GetEventRequest,
  GetEventResponse,
  GetIPSetRequest,
  GetIPSetResponse,
  GetLoggingConfigurationRequest,
  GetLoggingConfigurationResponse,
  GetManagedRuleSetRequest,
  GetManagedRuleSetResponse,
  GetMobileSdkReleaseRequest,
  GetMobileSdkReleaseResponse,
  GetPermissionPolicyRequest,
  GetPermissionPolicyResponse,
  GetRateBasedStatementManagedKeysRequest,
  GetRateBasedStatementManagedKeysResponse,
  GetRegexPatternSetRequest,
  GetRegexPatternSetResponse,
  GetRevenueStatisticsRequest,
  GetRevenueStatisticsResponse,
  GetRevenueStatisticsSummaryRequest,
  GetRevenueStatisticsSummaryResponse,
  GetRevenueStatisticsTimeSeriesRequest,
  GetRevenueStatisticsTimeSeriesResponse,
  GetRuleGroupRequest,
  GetRuleGroupResponse,
  GetSampledRequestsRequest,
  GetSampledRequestsResponse,
  GetTopPathStatisticsByTrafficRequest,
  GetTopPathStatisticsByTrafficResponse,
  GetWebACLForResourceRequest,
  GetWebACLForResourceResponse,
  GetWebACLRequest,
  GetWebACLResponse,
  ListAPIKeysRequest,
  ListAPIKeysResponse,
  ListAvailableManagedRuleGroupsRequest,
  ListAvailableManagedRuleGroupsResponse,
  ListAvailableManagedRuleGroupVersionsRequest,
  ListAvailableManagedRuleGroupVersionsResponse,
  ListEventActorsRequest,
  ListEventActorsResponse,
  ListEventsByWebACLRequest,
  ListEventsByWebACLResponse,
  ListEventsRequest,
  ListEventsResponse,
  ListIPSetsRequest,
  ListIPSetsResponse,
  ListLoggingConfigurationsRequest,
  ListLoggingConfigurationsResponse,
  ListManagedRuleSetsRequest,
  ListManagedRuleSetsResponse,
  ListMobileSdkReleasesRequest,
  ListMobileSdkReleasesResponse,
  ListRegexPatternSetsRequest,
  ListRegexPatternSetsResponse,
  ListResourcesForWebACLRequest,
  ListResourcesForWebACLResponse,
  ListRuleGroupsRequest,
  ListRuleGroupsResponse,
  ListSettlementRecordsRequest,
  ListSettlementRecordsResponse,
  ListTagsForResourceRequest,
  ListTagsForResourceResponse,
  ListWebACLsRequest,
  ListWebACLsResponse,
  PutLoggingConfigurationRequest,
  PutLoggingConfigurationResponse,
  PutManagedRuleSetVersionsRequest,
  PutManagedRuleSetVersionsResponse,
  PutPermissionPolicyRequest,
  TagResourceRequest,
  UntagResourceRequest,
  UpdateIPSetRequest,
  UpdateIPSetResponse,
  UpdateManagedRuleSetVersionExpiryDateRequest,
  UpdateManagedRuleSetVersionExpiryDateResponse,
  UpdateRegexPatternSetRequest,
  UpdateRegexPatternSetResponse,
  UpdateRuleGroupRequest,
  UpdateRuleGroupResponse,
  UpdateWebACLRequest,
  UpdateWebACLResponse,
  WAFAssociatedItemException,
  WAFConfigurationWarningException,
  WAFDuplicateItemException,
  WAFExpiredManagedRuleGroupVersionException,
  WAFFeatureNotIncludedInPricingPlanException,
  WAFInternalErrorException,
  WAFInvalidOperationException,
  WAFInvalidParameterException,
  WAFInvalidPermissionPolicyException,
  WAFInvalidResourceException,
  WAFLimitsExceededException,
  WAFLogDestinationPermissionIssueException,
  WAFNonexistentItemException,
  WAFOptimisticLockException,
  WAFServiceLinkedRoleErrorException,
  WAFSubscriptionNotFoundException,
  WAFTagOperationException,
  WAFTagOperationInternalErrorException,
  WAFUnavailableEntityException,
  WAFUnsupportedAggregateKeyTypeException,
} from "./schemas.js";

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
  schema: WAFFeatureNotIncludedInPricingPlanException,
};

const wafv2ErrorWAFInvalidOperationException = {
  name: "WAFInvalidOperationException",
  retryable: null,
  schema: WAFInvalidOperationException,
};

const wafv2ErrorWAFInvalidParameterException = {
  name: "WAFInvalidParameterException",
  retryable: null,
  schema: WAFInvalidParameterException,
};

const wafv2ErrorWAFLimitsExceededException = {
  name: "WAFLimitsExceededException",
  retryable: null,
  schema: WAFLimitsExceededException,
};

const wafv2ErrorWAFNonexistentItemException = {
  name: "WAFNonexistentItemException",
  retryable: null,
  schema: WAFNonexistentItemException,
};

const wafv2ErrorWAFUnavailableEntityException = {
  name: "WAFUnavailableEntityException",
  retryable: null,
  schema: WAFUnavailableEntityException,
};

const wafv2ErrorWAFInternalErrorException = {
  name: "WAFInternalErrorException",
  retryable: null,
  schema: WAFInternalErrorException,
};

const wafv2ErrorWAFExpiredManagedRuleGroupVersionException = {
  name: "WAFExpiredManagedRuleGroupVersionException",
  retryable: null,
  schema: WAFExpiredManagedRuleGroupVersionException,
};

const wafv2ErrorWAFInvalidResourceException = {
  name: "WAFInvalidResourceException",
  retryable: null,
  schema: WAFInvalidResourceException,
};

const wafv2ErrorWAFSubscriptionNotFoundException = {
  name: "WAFSubscriptionNotFoundException",
  retryable: null,
  schema: WAFSubscriptionNotFoundException,
};

const wafv2ErrorWAFDuplicateItemException = {
  name: "WAFDuplicateItemException",
  retryable: null,
  schema: WAFDuplicateItemException,
};

const wafv2ErrorWAFOptimisticLockException = {
  name: "WAFOptimisticLockException",
  retryable: null,
  schema: WAFOptimisticLockException,
};

const wafv2ErrorWAFTagOperationException = {
  name: "WAFTagOperationException",
  retryable: null,
  schema: WAFTagOperationException,
};

const wafv2ErrorWAFTagOperationInternalErrorException = {
  name: "WAFTagOperationInternalErrorException",
  retryable: null,
  schema: WAFTagOperationInternalErrorException,
};

const wafv2ErrorWAFConfigurationWarningException = {
  name: "WAFConfigurationWarningException",
  retryable: null,
  schema: WAFConfigurationWarningException,
};

const wafv2ErrorWAFAssociatedItemException = {
  name: "WAFAssociatedItemException",
  retryable: null,
  schema: WAFAssociatedItemException,
};

const wafv2ErrorWAFUnsupportedAggregateKeyTypeException = {
  name: "WAFUnsupportedAggregateKeyTypeException",
  retryable: null,
  schema: WAFUnsupportedAggregateKeyTypeException,
};

const wafv2ErrorWAFLogDestinationPermissionIssueException = {
  name: "WAFLogDestinationPermissionIssueException",
  retryable: null,
  schema: WAFLogDestinationPermissionIssueException,
};

const wafv2ErrorWAFServiceLinkedRoleErrorException = {
  name: "WAFServiceLinkedRoleErrorException",
  retryable: null,
  schema: WAFServiceLinkedRoleErrorException,
};

const wafv2ErrorWAFInvalidPermissionPolicyException = {
  name: "WAFInvalidPermissionPolicyException",
  retryable: null,
  schema: WAFInvalidPermissionPolicyException,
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
      payload: AssociateWebACLRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: AssociateWebACLRequest,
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
      payload: CheckCapacityRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CheckCapacityRequest,
    output: CheckCapacityResponse,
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
      payload: CreateAPIKeyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateAPIKeyRequest,
    output: CreateAPIKeyResponse,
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
      payload: CreateIPSetRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateIPSetRequest,
    output: CreateIPSetResponse,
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
      payload: CreateRegexPatternSetRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateRegexPatternSetRequest,
    output: CreateRegexPatternSetResponse,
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
      payload: CreateRuleGroupRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateRuleGroupRequest,
    output: CreateRuleGroupResponse,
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
      payload: CreateWebACLRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateWebACLRequest,
    output: CreateWebACLResponse,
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
      payload: DeleteAPIKeyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteAPIKeyRequest,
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
      payload: DeleteFirewallManagerRuleGroupsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteFirewallManagerRuleGroupsRequest,
    output: DeleteFirewallManagerRuleGroupsResponse,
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
      payload: DeleteIPSetRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteIPSetRequest,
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
      payload: DeleteLoggingConfigurationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteLoggingConfigurationRequest,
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
      payload: DeletePermissionPolicyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeletePermissionPolicyRequest,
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
      payload: DeleteRegexPatternSetRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteRegexPatternSetRequest,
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
      payload: DeleteRuleGroupRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteRuleGroupRequest,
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
      payload: DeleteWebACLRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteWebACLRequest,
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
      payload: DescribeAllManagedProductsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeAllManagedProductsRequest,
    output: DescribeAllManagedProductsResponse,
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
      payload: DescribeManagedProductsByVendorRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeManagedProductsByVendorRequest,
    output: DescribeManagedProductsByVendorResponse,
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
      payload: DescribeManagedRuleGroupRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeManagedRuleGroupRequest,
    output: DescribeManagedRuleGroupResponse,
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
      payload: DisassociateWebACLRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DisassociateWebACLRequest,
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
      payload: GenerateMobileSdkReleaseUrlRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GenerateMobileSdkReleaseUrlRequest,
    output: GenerateMobileSdkReleaseUrlResponse,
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
      payload: GetDecryptedAPIKeyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetDecryptedAPIKeyRequest,
    output: GetDecryptedAPIKeyResponse,
    errors: [
      wafv2ErrorWAFInvalidOperationException,
      wafv2ErrorWAFInvalidParameterException,
      wafv2ErrorWAFInvalidResourceException,
      wafv2ErrorWAFNonexistentItemException,
      wafv2ErrorWAFInternalErrorException,
    ],
  }) as const;

const getEventOperation = () =>
  ({
    name: "GetEvent",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20190729.GetEvent",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetEventRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetEventRequest,
    output: GetEventResponse,
    errors: [
      wafv2ErrorWAFInvalidOperationException,
      wafv2ErrorWAFInvalidParameterException,
      wafv2ErrorWAFNonexistentItemException,
      wafv2ErrorWAFInternalErrorException,
    ],
  }) as const;

const getEventActorOperation = () =>
  ({
    name: "GetEventActor",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20190729.GetEventActor",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetEventActorRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetEventActorRequest,
    output: GetEventActorResponse,
    errors: [
      wafv2ErrorWAFInvalidOperationException,
      wafv2ErrorWAFInvalidParameterException,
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
      payload: GetIPSetRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetIPSetRequest,
    output: GetIPSetResponse,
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
      payload: GetLoggingConfigurationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetLoggingConfigurationRequest,
    output: GetLoggingConfigurationResponse,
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
      payload: GetManagedRuleSetRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetManagedRuleSetRequest,
    output: GetManagedRuleSetResponse,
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
      payload: GetMobileSdkReleaseRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetMobileSdkReleaseRequest,
    output: GetMobileSdkReleaseResponse,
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
      payload: GetPermissionPolicyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetPermissionPolicyRequest,
    output: GetPermissionPolicyResponse,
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
      payload: GetRateBasedStatementManagedKeysRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetRateBasedStatementManagedKeysRequest,
    output: GetRateBasedStatementManagedKeysResponse,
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
      payload: GetRegexPatternSetRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetRegexPatternSetRequest,
    output: GetRegexPatternSetResponse,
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
      payload: GetRevenueStatisticsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetRevenueStatisticsRequest,
    output: GetRevenueStatisticsResponse,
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
      payload: GetRevenueStatisticsSummaryRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetRevenueStatisticsSummaryRequest,
    output: GetRevenueStatisticsSummaryResponse,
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
      payload: GetRevenueStatisticsTimeSeriesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetRevenueStatisticsTimeSeriesRequest,
    output: GetRevenueStatisticsTimeSeriesResponse,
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
      payload: GetRuleGroupRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetRuleGroupRequest,
    output: GetRuleGroupResponse,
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
      payload: GetSampledRequestsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetSampledRequestsRequest,
    output: GetSampledRequestsResponse,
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
      payload: GetTopPathStatisticsByTrafficRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetTopPathStatisticsByTrafficRequest,
    output: GetTopPathStatisticsByTrafficResponse,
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
      payload: GetWebACLRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetWebACLRequest,
    output: GetWebACLResponse,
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
      payload: GetWebACLForResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetWebACLForResourceRequest,
    output: GetWebACLForResourceResponse,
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
      payload: ListAPIKeysRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListAPIKeysRequest,
    output: ListAPIKeysResponse,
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
      payload: ListAvailableManagedRuleGroupVersionsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListAvailableManagedRuleGroupVersionsRequest,
    output: ListAvailableManagedRuleGroupVersionsResponse,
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
      payload: ListAvailableManagedRuleGroupsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListAvailableManagedRuleGroupsRequest,
    output: ListAvailableManagedRuleGroupsResponse,
    errors: [
      wafv2ErrorWAFInvalidOperationException,
      wafv2ErrorWAFInvalidParameterException,
      wafv2ErrorWAFInternalErrorException,
    ],
  }) as const;

const listEventActorsOperation = () =>
  ({
    name: "ListEventActors",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20190729.ListEventActors",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: ListEventActorsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListEventActorsRequest,
    output: ListEventActorsResponse,
    errors: [
      wafv2ErrorWAFInvalidOperationException,
      wafv2ErrorWAFInvalidParameterException,
      wafv2ErrorWAFInternalErrorException,
    ],
  }) as const;

const listEventsOperation = () =>
  ({
    name: "ListEvents",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20190729.ListEvents",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: ListEventsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListEventsRequest,
    output: ListEventsResponse,
    errors: [
      wafv2ErrorWAFInvalidOperationException,
      wafv2ErrorWAFInvalidParameterException,
      wafv2ErrorWAFInternalErrorException,
    ],
  }) as const;

const listEventsByWebACLOperation = () =>
  ({
    name: "ListEventsByWebACL",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20190729.ListEventsByWebACL",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: ListEventsByWebACLRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListEventsByWebACLRequest,
    output: ListEventsByWebACLResponse,
    errors: [
      wafv2ErrorWAFInvalidOperationException,
      wafv2ErrorWAFInvalidParameterException,
      wafv2ErrorWAFNonexistentItemException,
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
      payload: ListIPSetsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListIPSetsRequest,
    output: ListIPSetsResponse,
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
      payload: ListLoggingConfigurationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListLoggingConfigurationsRequest,
    output: ListLoggingConfigurationsResponse,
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
      payload: ListManagedRuleSetsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListManagedRuleSetsRequest,
    output: ListManagedRuleSetsResponse,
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
      payload: ListMobileSdkReleasesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListMobileSdkReleasesRequest,
    output: ListMobileSdkReleasesResponse,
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
      payload: ListRegexPatternSetsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListRegexPatternSetsRequest,
    output: ListRegexPatternSetsResponse,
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
      payload: ListResourcesForWebACLRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListResourcesForWebACLRequest,
    output: ListResourcesForWebACLResponse,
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
      payload: ListRuleGroupsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListRuleGroupsRequest,
    output: ListRuleGroupsResponse,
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
      payload: ListSettlementRecordsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListSettlementRecordsRequest,
    output: ListSettlementRecordsResponse,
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
      payload: ListTagsForResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponse,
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
      payload: ListWebACLsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListWebACLsRequest,
    output: ListWebACLsResponse,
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
      payload: PutLoggingConfigurationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PutLoggingConfigurationRequest,
    output: PutLoggingConfigurationResponse,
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
      payload: PutManagedRuleSetVersionsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PutManagedRuleSetVersionsRequest,
    output: PutManagedRuleSetVersionsResponse,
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
      payload: PutPermissionPolicyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PutPermissionPolicyRequest,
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
      payload: TagResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: TagResourceRequest,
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
      payload: UntagResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UntagResourceRequest,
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
      payload: UpdateIPSetRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateIPSetRequest,
    output: UpdateIPSetResponse,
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
      payload: UpdateManagedRuleSetVersionExpiryDateRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateManagedRuleSetVersionExpiryDateRequest,
    output: UpdateManagedRuleSetVersionExpiryDateResponse,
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
      payload: UpdateRegexPatternSetRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateRegexPatternSetRequest,
    output: UpdateRegexPatternSetResponse,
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
      payload: UpdateRuleGroupRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateRuleGroupRequest,
    output: UpdateRuleGroupResponse,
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
      payload: UpdateWebACLRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateWebACLRequest,
    output: UpdateWebACLResponse,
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
  map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(associateWebACLOperation()),
  );

/** Returns the web ACL capacity unit (WCU) requirements for a specified scope and set of rules. You can use this to check the capacity requirements for the rules you want to use in a RuleGroup or WebACL. */
export const makeCheckCapacity = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(checkCapacityOperation()),
  );

/** Creates an API key that contains a set of token domains. */
export const makeCreateAPIKey = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(createAPIKeyOperation()),
  );

/** Creates an IPSet, which you use to identify web requests that originate from specific IP addresses or ranges of IP addresses. For example, if you're receiving a lot of requests from a ranges of IP addresses, you can configure WAF to block them using an IPSet that lists those IP addresses. */
export const makeCreateIPSet = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(createIPSetOperation()),
  );

/** Creates a RegexPatternSet, which you reference in a RegexPatternSetReferenceStatement, to have WAF inspect a web request component for the specified patterns. */
export const makeCreateRegexPatternSet = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(createRegexPatternSetOperation()),
  );

/** Creates a RuleGroup per the specifications provided. */
export const makeCreateRuleGroup = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(createRuleGroupOperation()),
  );

/** Creates a WebACL per the specifications provided. */
export const makeCreateWebACL = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(createWebACLOperation()),
  );

/** Deletes the specified API key. Success means AWS accepted the request. */
export const makeDeleteAPIKey = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(deleteAPIKeyOperation()),
  );

/** Deletes all rule groups that are managed by Firewall Manager from the specified WebACL. */
export const makeDeleteFirewallManagerRuleGroups = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(deleteFirewallManagerRuleGroupsOperation()),
  );

/** Deletes the specified IPSet. Success means AWS accepted the request. */
export const makeDeleteIPSet = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(deleteIPSetOperation()),
  );

/** Deletes the LoggingConfiguration from the specified web ACL. Success means AWS accepted the request. */
export const makeDeleteLoggingConfiguration = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(deleteLoggingConfigurationOperation()),
  );

/** Permanently deletes an IAM policy from the specified rule group. Success means AWS accepted the request. */
export const makeDeletePermissionPolicy = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(deletePermissionPolicyOperation()),
  );

/** Deletes the specified RegexPatternSet. Success means AWS accepted the request. */
export const makeDeleteRegexPatternSet = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(deleteRegexPatternSetOperation()),
  );

/** Deletes the specified RuleGroup. Success means AWS accepted the request. */
export const makeDeleteRuleGroup = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(deleteRuleGroupOperation()),
  );

/** Deletes the specified WebACL. Success means AWS accepted the request. */
export const makeDeleteWebACL = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(deleteWebACLOperation()),
  );

/** Provides high-level information for the Amazon Web Services Managed Rules rule groups and Amazon Web Services Marketplace managed rule groups. */
export const makeDescribeAllManagedProducts = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(describeAllManagedProductsOperation()),
  );

/** Provides high-level information for the managed rule groups owned by a specific vendor. */
export const makeDescribeManagedProductsByVendor = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(describeManagedProductsByVendorOperation()),
  );

/** Provides high-level information for a managed rule group, including descriptions of the rules. */
export const makeDescribeManagedRuleGroup = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(describeManagedRuleGroupOperation()),
  );

/** Disassociates the specified resource from its web ACL association, if it has one. Success means AWS accepted the request. */
export const makeDisassociateWebACL = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(disassociateWebACLOperation()),
  );

/** Generates a presigned download URL for the specified release of the mobile SDK. */
export const makeGenerateMobileSdkReleaseUrl = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(generateMobileSdkReleaseUrlOperation()),
  );

/** Returns your API key in decrypted form. Use this to check the token domains that you have defined for the key. */
export const makeGetDecryptedAPIKey = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(getDecryptedAPIKeyOperation()),
  );

/** Retrieves the details of the specified event for the specified web ACL, including the event actors that are associated with the event and the event timeline. Currently, this operation supports API Security Amazon Web Services Managed Rules. */
export const makeGetEvent = () =>
  map(AwsClient, (aws) => aws.bindOperation(wafv2Service)(getEventOperation()));

/** Retrieves the details of the specified event actor. An event actor is a client that is associated with one or more events. The details include the latest observed attributes of the event actor, the events that it's associated with, and the history of changes to its attributes. Currently, this operation supports API Security Amazon Web Services Managed Rules. */
export const makeGetEventActor = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(getEventActorOperation()),
  );

/** Retrieves the specified IPSet. */
export const makeGetIPSet = () =>
  map(AwsClient, (aws) => aws.bindOperation(wafv2Service)(getIPSetOperation()));

/** Returns the LoggingConfiguration for the specified web ACL. */
export const makeGetLoggingConfiguration = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(getLoggingConfigurationOperation()),
  );

/** Retrieves the specified managed rule set. */
export const makeGetManagedRuleSet = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(getManagedRuleSetOperation()),
  );

/** Retrieves information for the specified mobile SDK release, including release notes and tags. */
export const makeGetMobileSdkRelease = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(getMobileSdkReleaseOperation()),
  );

/** Returns the IAM policy that is attached to the specified rule group. */
export const makeGetPermissionPolicy = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(getPermissionPolicyOperation()),
  );

/** Retrieves the IP addresses that are currently blocked by a rate-based rule instance. This is only available for rate-based rules that aggregate solely on the IP address or on the forwarded IP address. */
export const makeGetRateBasedStatementManagedKeys = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(
      getRateBasedStatementManagedKeysOperation(),
    ),
  );

/** Retrieves the specified RegexPatternSet. */
export const makeGetRegexPatternSet = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(getRegexPatternSetOperation()),
  );

/** Retrieves ranked monetization statistics. Use the StatisticType parameter to specify the ranking: TOP_SOURCES_BY_REVENUE for top sources by revenue, or TOP_PATHS_BY_REVENUE for top content paths by revenue. This operation is only available for CLOUDFRONT scope. The maximum supported time window is 90 days. When no CurrencyMode filter is provided, results default to REAL. To retrieve test data, include a CurrencyMode filter with the value TEST. */
export const makeGetRevenueStatistics = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(getRevenueStatisticsOperation()),
  );

/** Retrieves a summary of monetization revenue for the specified time window. Returns total revenue, revenue by verification tier, total settlements, and total HTTP 402 responses served. This operation is only available for CLOUDFRONT scope. The maximum supported time window is 90 days. When no CurrencyMode filter is provided, results default to REAL. To retrieve test data, include a CurrencyMode filter with the value TEST. */
export const makeGetRevenueStatisticsSummary = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(getRevenueStatisticsSummaryOperation()),
  );

/** Retrieves time series data for monetization revenue. Returns data points aggregated at the specified interval for the given time window. This operation is only available for CLOUDFRONT scope. The maximum supported time window is 90 days. When no CurrencyMode filter is provided, results default to REAL. To retrieve test data, include a CurrencyMode filter with the value TEST. */
export const makeGetRevenueStatisticsTimeSeries = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(getRevenueStatisticsTimeSeriesOperation()),
  );

/** Retrieves the specified RuleGroup. */
export const makeGetRuleGroup = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(getRuleGroupOperation()),
  );

/** Gets detailed information about a specified number of requests--a sample--that WAF randomly selects from among the first 5,000 requests that your Amazon Web Services resource received during a time range that you choose. You can specify a sample size of up to 500 requests, and you can specify any time range in the previous three hours. */
export const makeGetSampledRequests = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(getSampledRequestsOperation()),
  );

/** Retrieves aggregated statistics about the top URI paths accessed by bot traffic for a specified web ACL and time window. You can use this operation to analyze which paths on your web application receive the most bot traffic and identify the specific bots accessing those paths. The operation supports filtering by bot category, organization, or name, and allows you to drill down into specific path prefixes to view detailed URI-level statistics. */
export const makeGetTopPathStatisticsByTraffic = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(getTopPathStatisticsByTrafficOperation()),
  );

/** Retrieves the specified WebACL. */
export const makeGetWebACL = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(getWebACLOperation()),
  );

/** Retrieves the WebACL for the specified resource. */
export const makeGetWebACLForResource = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(getWebACLForResourceOperation()),
  );

/** Retrieves a list of the API keys that you've defined for the specified scope. */
export const makeListAPIKeys = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(listAPIKeysOperation()),
  );

/** Returns a list of the available versions for the specified managed rule group. */
export const makeListAvailableManagedRuleGroupVersions = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(
      listAvailableManagedRuleGroupVersionsOperation(),
    ),
  );

/** Retrieves an array of managed rule groups that are available for you to use. This list includes all Amazon Web Services Managed Rules rule groups and all of the Amazon Web Services Marketplace managed rule groups that you're subscribed to. */
export const makeListAvailableManagedRuleGroups = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(listAvailableManagedRuleGroupsOperation()),
  );

/** Retrieves a paginated list of the event actors in your account that are associated with events in the specified time window. An event actor is a client that is associated with one or more events. The operation returns up to the top 100 event actors by event count. Results are paginated. Use the NextMarker value from the response to retrieve the next batch of results. Currently, this operation supports API Security Amazon Web Services Managed Rules. */
export const makeListEventActors = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(listEventActorsOperation()),
  );

/** Retrieves a paginated list of event summaries for your account. Use this operation to monitor and investigate potential threats to the resources that your web ACLs protect. Results are paginated. Use the NextMarker value from the response to retrieve the next batch of results. Currently, this operation supports API Security Amazon Web Services Managed Rules. */
export const makeListEvents = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(listEventsOperation()),
  );

/** Retrieves a paginated list of event summaries for the specified web ACL. Use this operation to monitor and investigate potential threats to the resources that the web ACL protects. Results are paginated. Use the NextMarker value from the response to retrieve the next batch of results. Currently, this operation supports API Security Amazon Web Services Managed Rules. */
export const makeListEventsByWebACL = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(listEventsByWebACLOperation()),
  );

/** Retrieves an array of IPSetSummary objects for the IP sets that you manage. */
export const makeListIPSets = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(listIPSetsOperation()),
  );

/** Retrieves an array of your LoggingConfiguration objects. */
export const makeListLoggingConfigurations = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(listLoggingConfigurationsOperation()),
  );

/** Retrieves the managed rule sets that you own. */
export const makeListManagedRuleSets = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(listManagedRuleSetsOperation()),
  );

/** Retrieves a list of the available releases for the mobile SDK and the specified device platform. */
export const makeListMobileSdkReleases = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(listMobileSdkReleasesOperation()),
  );

/** Retrieves an array of RegexPatternSetSummary objects for the regex pattern sets that you manage. */
export const makeListRegexPatternSets = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(listRegexPatternSetsOperation()),
  );

/** Retrieves an array of the Amazon Resource Names (ARNs) for the resources that are associated with the specified web ACL. */
export const makeListResourcesForWebACL = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(listResourcesForWebACLOperation()),
  );

/** Retrieves an array of RuleGroupSummary objects for the rule groups that you manage. */
export const makeListRuleGroups = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(listRuleGroupsOperation()),
  );

/** Retrieves individual settlement transaction records for monetization. Each record represents a single payment transaction between a client and your protected resource. This operation is only available for CLOUDFRONT scope. The maximum supported time window is 90 days. When no CurrencyMode filter is provided, results default to REAL. To retrieve test data, include a CurrencyMode filter with the value TEST. */
export const makeListSettlementRecords = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(listSettlementRecordsOperation()),
  );

/** Retrieves the TagInfoForResource for the specified resource. Tags are key:value pairs that you can use to categorize and manage your resources, for purposes like billing. For example, you might set the tag key to "customer" and the value to the customer name or ID. You can specify one or more tags to add to each Amazon Web Services resource, up to 50 tags for a resource. */
export const makeListTagsForResource = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(listTagsForResourceOperation()),
  );

/** Retrieves an array of WebACLSummary objects for the web ACLs that you manage. */
export const makeListWebACLs = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(listWebACLsOperation()),
  );

/** Enables the specified LoggingConfiguration, to start logging from a web ACL, according to the configuration provided. */
export const makePutLoggingConfiguration = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(putLoggingConfigurationOperation()),
  );

/** Defines the versions of your managed rule set that you are offering to the customers. Customers see your offerings as managed rule groups with versioning. */
export const makePutManagedRuleSetVersions = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(putManagedRuleSetVersionsOperation()),
  );

/** Use this to share a rule group with other accounts. Success means AWS accepted the request. */
export const makePutPermissionPolicy = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(putPermissionPolicyOperation()),
  );

/** Associates tags with the specified Amazon Web Services resource. Tags are key:value pairs that you can use to categorize and manage your resources, for purposes like billing. For example, you might set the tag key to "customer" and the value to the customer name or ID. You can specify one or more tags to add to each Amazon Web Services resource, up to 50 tags for a resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(tagResourceOperation()),
  );

/** Disassociates tags from an Amazon Web Services resource. Tags are key:value pairs that you can associate with Amazon Web Services resources. For example, the tag key might be "customer" and the tag value might be "companyA." You can specify one or more tags to add to each container. You can add up to 50 tags to each Amazon Web Services resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(untagResourceOperation()),
  );

/** Updates the specified IPSet. */
export const makeUpdateIPSet = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(updateIPSetOperation()),
  );

/** Updates the expiration information for your managed rule set. Use this to initiate the expiration of a managed rule group version. After you initiate expiration for a version, WAF excludes it from the response to ListAvailableManagedRuleGroupVersions for the managed rule group. */
export const makeUpdateManagedRuleSetVersionExpiryDate = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(
      updateManagedRuleSetVersionExpiryDateOperation(),
    ),
  );

/** Updates the specified RegexPatternSet. */
export const makeUpdateRegexPatternSet = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(updateRegexPatternSetOperation()),
  );

/** Updates the specified RuleGroup. */
export const makeUpdateRuleGroup = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(updateRuleGroupOperation()),
  );

/** Updates the specified WebACL. While updating a web ACL, WAF provides continuous coverage to the resources that you have associated with the web ACL. */
export const makeUpdateWebACL = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(wafv2Service)(updateWebACLOperation()),
  );

/** The makeWAFV2Client Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeWAFV2Client = /* @__PURE__ */ map(AwsClient, (aws) => {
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
    /** Retrieves the details of the specified event for the specified web ACL, including the event actors that are associated with the event and the event timeline. Currently, this operation supports API Security Amazon Web Services Managed Rules. */
    getEvent: bindOperation(getEventOperation()),
    /** Retrieves the details of the specified event actor. An event actor is a client that is associated with one or more events. The details include the latest observed attributes of the event actor, the events that it's associated with, and the history of changes to its attributes. Currently, this operation supports API Security Amazon Web Services Managed Rules. */
    getEventActor: bindOperation(getEventActorOperation()),
    /** Retrieves the specified IPSet. */
    getIPSet: bindOperation(getIPSetOperation()),
    /** Returns the LoggingConfiguration for the specified web ACL. */
    getLoggingConfiguration: bindOperation(getLoggingConfigurationOperation()),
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
    /** Retrieves a paginated list of the event actors in your account that are associated with events in the specified time window. An event actor is a client that is associated with one or more events. The operation returns up to the top 100 event actors by event count. Results are paginated. Use the NextMarker value from the response to retrieve the next batch of results. Currently, this operation supports API Security Amazon Web Services Managed Rules. */
    listEventActors: bindOperation(listEventActorsOperation()),
    /** Retrieves a paginated list of event summaries for your account. Use this operation to monitor and investigate potential threats to the resources that your web ACLs protect. Results are paginated. Use the NextMarker value from the response to retrieve the next batch of results. Currently, this operation supports API Security Amazon Web Services Managed Rules. */
    listEvents: bindOperation(listEventsOperation()),
    /** Retrieves a paginated list of event summaries for the specified web ACL. Use this operation to monitor and investigate potential threats to the resources that the web ACL protects. Results are paginated. Use the NextMarker value from the response to retrieve the next batch of results. Currently, this operation supports API Security Amazon Web Services Managed Rules. */
    listEventsByWebACL: bindOperation(listEventsByWebACLOperation()),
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
    putLoggingConfiguration: bindOperation(putLoggingConfigurationOperation()),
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
});
