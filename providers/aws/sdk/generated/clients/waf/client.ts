import { awsHttpOperationClient as AwsClient } from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  CreateByteMatchSetRequest as Schemas_CreateByteMatchSetRequest,
  CreateByteMatchSetResponse as Schemas_CreateByteMatchSetResponse,
  CreateGeoMatchSetRequest as Schemas_CreateGeoMatchSetRequest,
  CreateGeoMatchSetResponse as Schemas_CreateGeoMatchSetResponse,
  CreateIPSetRequest as Schemas_CreateIPSetRequest,
  CreateIPSetResponse as Schemas_CreateIPSetResponse,
  CreateRateBasedRuleRequest as Schemas_CreateRateBasedRuleRequest,
  CreateRateBasedRuleResponse as Schemas_CreateRateBasedRuleResponse,
  CreateRegexMatchSetRequest as Schemas_CreateRegexMatchSetRequest,
  CreateRegexMatchSetResponse as Schemas_CreateRegexMatchSetResponse,
  CreateRegexPatternSetRequest as Schemas_CreateRegexPatternSetRequest,
  CreateRegexPatternSetResponse as Schemas_CreateRegexPatternSetResponse,
  CreateRuleGroupRequest as Schemas_CreateRuleGroupRequest,
  CreateRuleGroupResponse as Schemas_CreateRuleGroupResponse,
  CreateRuleRequest as Schemas_CreateRuleRequest,
  CreateRuleResponse as Schemas_CreateRuleResponse,
  CreateSizeConstraintSetRequest as Schemas_CreateSizeConstraintSetRequest,
  CreateSizeConstraintSetResponse as Schemas_CreateSizeConstraintSetResponse,
  CreateSqlInjectionMatchSetRequest as Schemas_CreateSqlInjectionMatchSetRequest,
  CreateSqlInjectionMatchSetResponse as Schemas_CreateSqlInjectionMatchSetResponse,
  CreateWebACLMigrationStackRequest as Schemas_CreateWebACLMigrationStackRequest,
  CreateWebACLMigrationStackResponse as Schemas_CreateWebACLMigrationStackResponse,
  CreateWebACLRequest as Schemas_CreateWebACLRequest,
  CreateWebACLResponse as Schemas_CreateWebACLResponse,
  CreateXssMatchSetRequest as Schemas_CreateXssMatchSetRequest,
  CreateXssMatchSetResponse as Schemas_CreateXssMatchSetResponse,
  DeleteByteMatchSetRequest as Schemas_DeleteByteMatchSetRequest,
  DeleteByteMatchSetResponse as Schemas_DeleteByteMatchSetResponse,
  DeleteGeoMatchSetRequest as Schemas_DeleteGeoMatchSetRequest,
  DeleteGeoMatchSetResponse as Schemas_DeleteGeoMatchSetResponse,
  DeleteIPSetRequest as Schemas_DeleteIPSetRequest,
  DeleteIPSetResponse as Schemas_DeleteIPSetResponse,
  DeleteLoggingConfigurationRequest as Schemas_DeleteLoggingConfigurationRequest,
  DeletePermissionPolicyRequest as Schemas_DeletePermissionPolicyRequest,
  DeleteRateBasedRuleRequest as Schemas_DeleteRateBasedRuleRequest,
  DeleteRateBasedRuleResponse as Schemas_DeleteRateBasedRuleResponse,
  DeleteRegexMatchSetRequest as Schemas_DeleteRegexMatchSetRequest,
  DeleteRegexMatchSetResponse as Schemas_DeleteRegexMatchSetResponse,
  DeleteRegexPatternSetRequest as Schemas_DeleteRegexPatternSetRequest,
  DeleteRegexPatternSetResponse as Schemas_DeleteRegexPatternSetResponse,
  DeleteRuleGroupRequest as Schemas_DeleteRuleGroupRequest,
  DeleteRuleGroupResponse as Schemas_DeleteRuleGroupResponse,
  DeleteRuleRequest as Schemas_DeleteRuleRequest,
  DeleteRuleResponse as Schemas_DeleteRuleResponse,
  DeleteSizeConstraintSetRequest as Schemas_DeleteSizeConstraintSetRequest,
  DeleteSizeConstraintSetResponse as Schemas_DeleteSizeConstraintSetResponse,
  DeleteSqlInjectionMatchSetRequest as Schemas_DeleteSqlInjectionMatchSetRequest,
  DeleteSqlInjectionMatchSetResponse as Schemas_DeleteSqlInjectionMatchSetResponse,
  DeleteWebACLRequest as Schemas_DeleteWebACLRequest,
  DeleteWebACLResponse as Schemas_DeleteWebACLResponse,
  DeleteXssMatchSetRequest as Schemas_DeleteXssMatchSetRequest,
  DeleteXssMatchSetResponse as Schemas_DeleteXssMatchSetResponse,
  GetByteMatchSetRequest as Schemas_GetByteMatchSetRequest,
  GetByteMatchSetResponse as Schemas_GetByteMatchSetResponse,
  GetChangeTokenRequest as Schemas_GetChangeTokenRequest,
  GetChangeTokenResponse as Schemas_GetChangeTokenResponse,
  GetChangeTokenStatusRequest as Schemas_GetChangeTokenStatusRequest,
  GetChangeTokenStatusResponse as Schemas_GetChangeTokenStatusResponse,
  GetGeoMatchSetRequest as Schemas_GetGeoMatchSetRequest,
  GetGeoMatchSetResponse as Schemas_GetGeoMatchSetResponse,
  GetIPSetRequest as Schemas_GetIPSetRequest,
  GetIPSetResponse as Schemas_GetIPSetResponse,
  GetLoggingConfigurationRequest as Schemas_GetLoggingConfigurationRequest,
  GetLoggingConfigurationResponse as Schemas_GetLoggingConfigurationResponse,
  GetPermissionPolicyRequest as Schemas_GetPermissionPolicyRequest,
  GetPermissionPolicyResponse as Schemas_GetPermissionPolicyResponse,
  GetRateBasedRuleManagedKeysRequest as Schemas_GetRateBasedRuleManagedKeysRequest,
  GetRateBasedRuleManagedKeysResponse as Schemas_GetRateBasedRuleManagedKeysResponse,
  GetRateBasedRuleRequest as Schemas_GetRateBasedRuleRequest,
  GetRateBasedRuleResponse as Schemas_GetRateBasedRuleResponse,
  GetRegexMatchSetRequest as Schemas_GetRegexMatchSetRequest,
  GetRegexMatchSetResponse as Schemas_GetRegexMatchSetResponse,
  GetRegexPatternSetRequest as Schemas_GetRegexPatternSetRequest,
  GetRegexPatternSetResponse as Schemas_GetRegexPatternSetResponse,
  GetRuleGroupRequest as Schemas_GetRuleGroupRequest,
  GetRuleGroupResponse as Schemas_GetRuleGroupResponse,
  GetRuleRequest as Schemas_GetRuleRequest,
  GetRuleResponse as Schemas_GetRuleResponse,
  GetSampledRequestsRequest as Schemas_GetSampledRequestsRequest,
  GetSampledRequestsResponse as Schemas_GetSampledRequestsResponse,
  GetSizeConstraintSetRequest as Schemas_GetSizeConstraintSetRequest,
  GetSizeConstraintSetResponse as Schemas_GetSizeConstraintSetResponse,
  GetSqlInjectionMatchSetRequest as Schemas_GetSqlInjectionMatchSetRequest,
  GetSqlInjectionMatchSetResponse as Schemas_GetSqlInjectionMatchSetResponse,
  GetWebACLRequest as Schemas_GetWebACLRequest,
  GetWebACLResponse as Schemas_GetWebACLResponse,
  GetXssMatchSetRequest as Schemas_GetXssMatchSetRequest,
  GetXssMatchSetResponse as Schemas_GetXssMatchSetResponse,
  ListActivatedRulesInRuleGroupRequest as Schemas_ListActivatedRulesInRuleGroupRequest,
  ListActivatedRulesInRuleGroupResponse as Schemas_ListActivatedRulesInRuleGroupResponse,
  ListByteMatchSetsRequest as Schemas_ListByteMatchSetsRequest,
  ListByteMatchSetsResponse as Schemas_ListByteMatchSetsResponse,
  ListGeoMatchSetsRequest as Schemas_ListGeoMatchSetsRequest,
  ListGeoMatchSetsResponse as Schemas_ListGeoMatchSetsResponse,
  ListIPSetsRequest as Schemas_ListIPSetsRequest,
  ListIPSetsResponse as Schemas_ListIPSetsResponse,
  ListLoggingConfigurationsRequest as Schemas_ListLoggingConfigurationsRequest,
  ListLoggingConfigurationsResponse as Schemas_ListLoggingConfigurationsResponse,
  ListRateBasedRulesRequest as Schemas_ListRateBasedRulesRequest,
  ListRateBasedRulesResponse as Schemas_ListRateBasedRulesResponse,
  ListRegexMatchSetsRequest as Schemas_ListRegexMatchSetsRequest,
  ListRegexMatchSetsResponse as Schemas_ListRegexMatchSetsResponse,
  ListRegexPatternSetsRequest as Schemas_ListRegexPatternSetsRequest,
  ListRegexPatternSetsResponse as Schemas_ListRegexPatternSetsResponse,
  ListRuleGroupsRequest as Schemas_ListRuleGroupsRequest,
  ListRuleGroupsResponse as Schemas_ListRuleGroupsResponse,
  ListRulesRequest as Schemas_ListRulesRequest,
  ListRulesResponse as Schemas_ListRulesResponse,
  ListSizeConstraintSetsRequest as Schemas_ListSizeConstraintSetsRequest,
  ListSizeConstraintSetsResponse as Schemas_ListSizeConstraintSetsResponse,
  ListSqlInjectionMatchSetsRequest as Schemas_ListSqlInjectionMatchSetsRequest,
  ListSqlInjectionMatchSetsResponse as Schemas_ListSqlInjectionMatchSetsResponse,
  ListSubscribedRuleGroupsRequest as Schemas_ListSubscribedRuleGroupsRequest,
  ListSubscribedRuleGroupsResponse as Schemas_ListSubscribedRuleGroupsResponse,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponse as Schemas_ListTagsForResourceResponse,
  ListWebACLsRequest as Schemas_ListWebACLsRequest,
  ListWebACLsResponse as Schemas_ListWebACLsResponse,
  ListXssMatchSetsRequest as Schemas_ListXssMatchSetsRequest,
  ListXssMatchSetsResponse as Schemas_ListXssMatchSetsResponse,
  PutLoggingConfigurationRequest as Schemas_PutLoggingConfigurationRequest,
  PutLoggingConfigurationResponse as Schemas_PutLoggingConfigurationResponse,
  PutPermissionPolicyRequest as Schemas_PutPermissionPolicyRequest,
  TagResourceRequest as Schemas_TagResourceRequest,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateByteMatchSetRequest as Schemas_UpdateByteMatchSetRequest,
  UpdateByteMatchSetResponse as Schemas_UpdateByteMatchSetResponse,
  UpdateGeoMatchSetRequest as Schemas_UpdateGeoMatchSetRequest,
  UpdateGeoMatchSetResponse as Schemas_UpdateGeoMatchSetResponse,
  UpdateIPSetRequest as Schemas_UpdateIPSetRequest,
  UpdateIPSetResponse as Schemas_UpdateIPSetResponse,
  UpdateRateBasedRuleRequest as Schemas_UpdateRateBasedRuleRequest,
  UpdateRateBasedRuleResponse as Schemas_UpdateRateBasedRuleResponse,
  UpdateRegexMatchSetRequest as Schemas_UpdateRegexMatchSetRequest,
  UpdateRegexMatchSetResponse as Schemas_UpdateRegexMatchSetResponse,
  UpdateRegexPatternSetRequest as Schemas_UpdateRegexPatternSetRequest,
  UpdateRegexPatternSetResponse as Schemas_UpdateRegexPatternSetResponse,
  UpdateRuleGroupRequest as Schemas_UpdateRuleGroupRequest,
  UpdateRuleGroupResponse as Schemas_UpdateRuleGroupResponse,
  UpdateRuleRequest as Schemas_UpdateRuleRequest,
  UpdateRuleResponse as Schemas_UpdateRuleResponse,
  UpdateSizeConstraintSetRequest as Schemas_UpdateSizeConstraintSetRequest,
  UpdateSizeConstraintSetResponse as Schemas_UpdateSizeConstraintSetResponse,
  UpdateSqlInjectionMatchSetRequest as Schemas_UpdateSqlInjectionMatchSetRequest,
  UpdateSqlInjectionMatchSetResponse as Schemas_UpdateSqlInjectionMatchSetResponse,
  UpdateWebACLRequest as Schemas_UpdateWebACLRequest,
  UpdateWebACLResponse as Schemas_UpdateWebACLResponse,
  UpdateXssMatchSetRequest as Schemas_UpdateXssMatchSetRequest,
  UpdateXssMatchSetResponse as Schemas_UpdateXssMatchSetResponse,
  WAFBadRequestException as Schemas_WAFBadRequestException,
  WAFDisallowedNameException as Schemas_WAFDisallowedNameException,
  WAFEntityMigrationException as Schemas_WAFEntityMigrationException,
  WAFInternalErrorException as Schemas_WAFInternalErrorException,
  WAFInvalidAccountException as Schemas_WAFInvalidAccountException,
  WAFInvalidOperationException as Schemas_WAFInvalidOperationException,
  WAFInvalidParameterException as Schemas_WAFInvalidParameterException,
  WAFInvalidPermissionPolicyException as Schemas_WAFInvalidPermissionPolicyException,
  WAFInvalidRegexPatternException as Schemas_WAFInvalidRegexPatternException,
  WAFLimitsExceededException as Schemas_WAFLimitsExceededException,
  WAFNonEmptyEntityException as Schemas_WAFNonEmptyEntityException,
  WAFNonexistentContainerException as Schemas_WAFNonexistentContainerException,
  WAFNonexistentItemException as Schemas_WAFNonexistentItemException,
  WAFReferencedItemException as Schemas_WAFReferencedItemException,
  WAFServiceLinkedRoleErrorException as Schemas_WAFServiceLinkedRoleErrorException,
  WAFStaleDataException as Schemas_WAFStaleDataException,
  WAFSubscriptionNotFoundException as Schemas_WAFSubscriptionNotFoundException,
  WAFTagOperationException as Schemas_WAFTagOperationException,
  WAFTagOperationInternalErrorException as Schemas_WAFTagOperationInternalErrorException,
} from "./schemas.js";

export const wafService: AwsServiceDefinition = {
  service: "com.amazonaws.waf#AWSWAF_20150824",
  version: "2015-08-24",
  protocol: "awsJson1_1",
  signingName: "waf",
  routes: {
    standard: [
      {
        locations: ["aws"],
        url: "https://waf.amazonaws.com",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-east-1"],
        url: "https://waf.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://waf.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://waf.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://waf.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://waf.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://waf.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://waf.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://waf-fips.amazonaws.com",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-east-1"],
        url: "https://waf-fips.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://waf-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://waf-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://waf-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://waf-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://waf-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://waf-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://waf.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://waf.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://waf.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://waf.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://waf.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://waf.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://waf-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://waf-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://waf-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://waf-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://waf-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://waf-fips.{region}.api.amazonwebservices.eu",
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

const wafErrorWAFDisallowedNameException = {
  name: "WAFDisallowedNameException",
  retryable: null,
  schema: Schemas_WAFDisallowedNameException,
};

const wafErrorWAFInvalidAccountException = {
  name: "WAFInvalidAccountException",
  retryable: null,
  schema: Schemas_WAFInvalidAccountException,
};

const wafErrorWAFInvalidParameterException = {
  name: "WAFInvalidParameterException",
  retryable: null,
  schema: Schemas_WAFInvalidParameterException,
};

const wafErrorWAFLimitsExceededException = {
  name: "WAFLimitsExceededException",
  retryable: null,
  schema: Schemas_WAFLimitsExceededException,
};

const wafErrorWAFStaleDataException = {
  name: "WAFStaleDataException",
  retryable: null,
  schema: Schemas_WAFStaleDataException,
};

const wafErrorWAFInternalErrorException = {
  name: "WAFInternalErrorException",
  retryable: null,
  schema: Schemas_WAFInternalErrorException,
};

const wafErrorWAFBadRequestException = {
  name: "WAFBadRequestException",
  retryable: null,
  schema: Schemas_WAFBadRequestException,
};

const wafErrorWAFTagOperationException = {
  name: "WAFTagOperationException",
  retryable: null,
  schema: Schemas_WAFTagOperationException,
};

const wafErrorWAFTagOperationInternalErrorException = {
  name: "WAFTagOperationInternalErrorException",
  retryable: null,
  schema: Schemas_WAFTagOperationInternalErrorException,
};

const wafErrorWAFEntityMigrationException = {
  name: "WAFEntityMigrationException",
  retryable: null,
  schema: Schemas_WAFEntityMigrationException,
};

const wafErrorWAFInvalidOperationException = {
  name: "WAFInvalidOperationException",
  retryable: null,
  schema: Schemas_WAFInvalidOperationException,
};

const wafErrorWAFNonexistentItemException = {
  name: "WAFNonexistentItemException",
  retryable: null,
  schema: Schemas_WAFNonexistentItemException,
};

const wafErrorWAFNonEmptyEntityException = {
  name: "WAFNonEmptyEntityException",
  retryable: null,
  schema: Schemas_WAFNonEmptyEntityException,
};

const wafErrorWAFReferencedItemException = {
  name: "WAFReferencedItemException",
  retryable: null,
  schema: Schemas_WAFReferencedItemException,
};

const wafErrorWAFServiceLinkedRoleErrorException = {
  name: "WAFServiceLinkedRoleErrorException",
  retryable: null,
  schema: Schemas_WAFServiceLinkedRoleErrorException,
};

const wafErrorWAFInvalidPermissionPolicyException = {
  name: "WAFInvalidPermissionPolicyException",
  retryable: null,
  schema: Schemas_WAFInvalidPermissionPolicyException,
};

const wafErrorWAFNonexistentContainerException = {
  name: "WAFNonexistentContainerException",
  retryable: null,
  schema: Schemas_WAFNonexistentContainerException,
};

const wafErrorWAFInvalidRegexPatternException = {
  name: "WAFInvalidRegexPatternException",
  retryable: null,
  schema: Schemas_WAFInvalidRegexPatternException,
};

const wafErrorWAFSubscriptionNotFoundException = {
  name: "WAFSubscriptionNotFoundException",
  retryable: null,
  schema: Schemas_WAFSubscriptionNotFoundException,
};

const createByteMatchSetOperation = () =>
  ({
    name: "CreateByteMatchSet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20150824.CreateByteMatchSet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateByteMatchSetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateByteMatchSetRequest,
    output: Schemas_CreateByteMatchSetResponse,
    errors: [
      wafErrorWAFDisallowedNameException,
      wafErrorWAFInvalidAccountException,
      wafErrorWAFInvalidParameterException,
      wafErrorWAFLimitsExceededException,
      wafErrorWAFStaleDataException,
      wafErrorWAFInternalErrorException,
    ],
  }) as const;

const createGeoMatchSetOperation = () =>
  ({
    name: "CreateGeoMatchSet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20150824.CreateGeoMatchSet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateGeoMatchSetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateGeoMatchSetRequest,
    output: Schemas_CreateGeoMatchSetResponse,
    errors: [
      wafErrorWAFDisallowedNameException,
      wafErrorWAFInvalidAccountException,
      wafErrorWAFInvalidParameterException,
      wafErrorWAFLimitsExceededException,
      wafErrorWAFStaleDataException,
      wafErrorWAFInternalErrorException,
    ],
  }) as const;

const createIPSetOperation = () =>
  ({
    name: "CreateIPSet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20150824.CreateIPSet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateIPSetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateIPSetRequest,
    output: Schemas_CreateIPSetResponse,
    errors: [
      wafErrorWAFDisallowedNameException,
      wafErrorWAFInvalidAccountException,
      wafErrorWAFInvalidParameterException,
      wafErrorWAFLimitsExceededException,
      wafErrorWAFStaleDataException,
      wafErrorWAFInternalErrorException,
    ],
  }) as const;

const createRateBasedRuleOperation = () =>
  ({
    name: "CreateRateBasedRule",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20150824.CreateRateBasedRule",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateRateBasedRuleRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateRateBasedRuleRequest,
    output: Schemas_CreateRateBasedRuleResponse,
    errors: [
      wafErrorWAFBadRequestException,
      wafErrorWAFDisallowedNameException,
      wafErrorWAFInvalidParameterException,
      wafErrorWAFLimitsExceededException,
      wafErrorWAFStaleDataException,
      wafErrorWAFTagOperationException,
      wafErrorWAFInternalErrorException,
      wafErrorWAFTagOperationInternalErrorException,
    ],
  }) as const;

const createRegexMatchSetOperation = () =>
  ({
    name: "CreateRegexMatchSet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20150824.CreateRegexMatchSet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateRegexMatchSetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateRegexMatchSetRequest,
    output: Schemas_CreateRegexMatchSetResponse,
    errors: [
      wafErrorWAFDisallowedNameException,
      wafErrorWAFLimitsExceededException,
      wafErrorWAFStaleDataException,
      wafErrorWAFInternalErrorException,
    ],
  }) as const;

const createRegexPatternSetOperation = () =>
  ({
    name: "CreateRegexPatternSet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20150824.CreateRegexPatternSet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateRegexPatternSetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateRegexPatternSetRequest,
    output: Schemas_CreateRegexPatternSetResponse,
    errors: [
      wafErrorWAFDisallowedNameException,
      wafErrorWAFLimitsExceededException,
      wafErrorWAFStaleDataException,
      wafErrorWAFInternalErrorException,
    ],
  }) as const;

const createRuleOperation = () =>
  ({
    name: "CreateRule",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20150824.CreateRule",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateRuleRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateRuleRequest,
    output: Schemas_CreateRuleResponse,
    errors: [
      wafErrorWAFBadRequestException,
      wafErrorWAFDisallowedNameException,
      wafErrorWAFInvalidParameterException,
      wafErrorWAFLimitsExceededException,
      wafErrorWAFStaleDataException,
      wafErrorWAFTagOperationException,
      wafErrorWAFInternalErrorException,
      wafErrorWAFTagOperationInternalErrorException,
    ],
  }) as const;

const createRuleGroupOperation = () =>
  ({
    name: "CreateRuleGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20150824.CreateRuleGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateRuleGroupRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateRuleGroupRequest,
    output: Schemas_CreateRuleGroupResponse,
    errors: [
      wafErrorWAFBadRequestException,
      wafErrorWAFDisallowedNameException,
      wafErrorWAFLimitsExceededException,
      wafErrorWAFStaleDataException,
      wafErrorWAFTagOperationException,
      wafErrorWAFInternalErrorException,
      wafErrorWAFTagOperationInternalErrorException,
    ],
  }) as const;

const createSizeConstraintSetOperation = () =>
  ({
    name: "CreateSizeConstraintSet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20150824.CreateSizeConstraintSet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateSizeConstraintSetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateSizeConstraintSetRequest,
    output: Schemas_CreateSizeConstraintSetResponse,
    errors: [
      wafErrorWAFDisallowedNameException,
      wafErrorWAFInvalidAccountException,
      wafErrorWAFInvalidParameterException,
      wafErrorWAFLimitsExceededException,
      wafErrorWAFStaleDataException,
      wafErrorWAFInternalErrorException,
    ],
  }) as const;

const createSqlInjectionMatchSetOperation = () =>
  ({
    name: "CreateSqlInjectionMatchSet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20150824.CreateSqlInjectionMatchSet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateSqlInjectionMatchSetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateSqlInjectionMatchSetRequest,
    output: Schemas_CreateSqlInjectionMatchSetResponse,
    errors: [
      wafErrorWAFDisallowedNameException,
      wafErrorWAFInvalidAccountException,
      wafErrorWAFInvalidParameterException,
      wafErrorWAFLimitsExceededException,
      wafErrorWAFStaleDataException,
      wafErrorWAFInternalErrorException,
    ],
  }) as const;

const createWebACLOperation = () =>
  ({
    name: "CreateWebACL",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20150824.CreateWebACL",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateWebACLRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateWebACLRequest,
    output: Schemas_CreateWebACLResponse,
    errors: [
      wafErrorWAFBadRequestException,
      wafErrorWAFDisallowedNameException,
      wafErrorWAFInvalidAccountException,
      wafErrorWAFInvalidParameterException,
      wafErrorWAFLimitsExceededException,
      wafErrorWAFStaleDataException,
      wafErrorWAFTagOperationException,
      wafErrorWAFInternalErrorException,
      wafErrorWAFTagOperationInternalErrorException,
    ],
  }) as const;

const createWebACLMigrationStackOperation = () =>
  ({
    name: "CreateWebACLMigrationStack",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20150824.CreateWebACLMigrationStack",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateWebACLMigrationStackRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateWebACLMigrationStackRequest,
    output: Schemas_CreateWebACLMigrationStackResponse,
    errors: [
      wafErrorWAFEntityMigrationException,
      wafErrorWAFInvalidOperationException,
      wafErrorWAFInvalidParameterException,
      wafErrorWAFNonexistentItemException,
      wafErrorWAFInternalErrorException,
    ],
  }) as const;

const createXssMatchSetOperation = () =>
  ({
    name: "CreateXssMatchSet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20150824.CreateXssMatchSet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateXssMatchSetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateXssMatchSetRequest,
    output: Schemas_CreateXssMatchSetResponse,
    errors: [
      wafErrorWAFDisallowedNameException,
      wafErrorWAFInvalidAccountException,
      wafErrorWAFInvalidParameterException,
      wafErrorWAFLimitsExceededException,
      wafErrorWAFStaleDataException,
      wafErrorWAFInternalErrorException,
    ],
  }) as const;

const deleteByteMatchSetOperation = () =>
  ({
    name: "DeleteByteMatchSet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20150824.DeleteByteMatchSet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteByteMatchSetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteByteMatchSetRequest,
    output: Schemas_DeleteByteMatchSetResponse,
    errors: [
      wafErrorWAFInvalidAccountException,
      wafErrorWAFNonEmptyEntityException,
      wafErrorWAFNonexistentItemException,
      wafErrorWAFReferencedItemException,
      wafErrorWAFStaleDataException,
      wafErrorWAFInternalErrorException,
    ],
  }) as const;

const deleteGeoMatchSetOperation = () =>
  ({
    name: "DeleteGeoMatchSet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20150824.DeleteGeoMatchSet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteGeoMatchSetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteGeoMatchSetRequest,
    output: Schemas_DeleteGeoMatchSetResponse,
    errors: [
      wafErrorWAFInvalidAccountException,
      wafErrorWAFNonEmptyEntityException,
      wafErrorWAFNonexistentItemException,
      wafErrorWAFReferencedItemException,
      wafErrorWAFStaleDataException,
      wafErrorWAFInternalErrorException,
    ],
  }) as const;

const deleteIPSetOperation = () =>
  ({
    name: "DeleteIPSet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20150824.DeleteIPSet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteIPSetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteIPSetRequest,
    output: Schemas_DeleteIPSetResponse,
    errors: [
      wafErrorWAFInvalidAccountException,
      wafErrorWAFNonEmptyEntityException,
      wafErrorWAFNonexistentItemException,
      wafErrorWAFReferencedItemException,
      wafErrorWAFStaleDataException,
      wafErrorWAFInternalErrorException,
    ],
  }) as const;

const deleteLoggingConfigurationOperation = () =>
  ({
    name: "DeleteLoggingConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20150824.DeleteLoggingConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteLoggingConfigurationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteLoggingConfigurationRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      wafErrorWAFNonexistentItemException,
      wafErrorWAFStaleDataException,
      wafErrorWAFInternalErrorException,
    ],
  }) as const;

const deletePermissionPolicyOperation = () =>
  ({
    name: "DeletePermissionPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20150824.DeletePermissionPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeletePermissionPolicyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeletePermissionPolicyRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      wafErrorWAFNonexistentItemException,
      wafErrorWAFStaleDataException,
      wafErrorWAFInternalErrorException,
    ],
  }) as const;

const deleteRateBasedRuleOperation = () =>
  ({
    name: "DeleteRateBasedRule",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20150824.DeleteRateBasedRule",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteRateBasedRuleRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteRateBasedRuleRequest,
    output: Schemas_DeleteRateBasedRuleResponse,
    errors: [
      wafErrorWAFInvalidAccountException,
      wafErrorWAFNonEmptyEntityException,
      wafErrorWAFNonexistentItemException,
      wafErrorWAFReferencedItemException,
      wafErrorWAFStaleDataException,
      wafErrorWAFTagOperationException,
      wafErrorWAFInternalErrorException,
      wafErrorWAFTagOperationInternalErrorException,
    ],
  }) as const;

const deleteRegexMatchSetOperation = () =>
  ({
    name: "DeleteRegexMatchSet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20150824.DeleteRegexMatchSet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteRegexMatchSetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteRegexMatchSetRequest,
    output: Schemas_DeleteRegexMatchSetResponse,
    errors: [
      wafErrorWAFInvalidAccountException,
      wafErrorWAFNonEmptyEntityException,
      wafErrorWAFNonexistentItemException,
      wafErrorWAFReferencedItemException,
      wafErrorWAFStaleDataException,
      wafErrorWAFInternalErrorException,
    ],
  }) as const;

const deleteRegexPatternSetOperation = () =>
  ({
    name: "DeleteRegexPatternSet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20150824.DeleteRegexPatternSet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteRegexPatternSetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteRegexPatternSetRequest,
    output: Schemas_DeleteRegexPatternSetResponse,
    errors: [
      wafErrorWAFInvalidAccountException,
      wafErrorWAFNonEmptyEntityException,
      wafErrorWAFNonexistentItemException,
      wafErrorWAFReferencedItemException,
      wafErrorWAFStaleDataException,
      wafErrorWAFInternalErrorException,
    ],
  }) as const;

const deleteRuleOperation = () =>
  ({
    name: "DeleteRule",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20150824.DeleteRule",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteRuleRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteRuleRequest,
    output: Schemas_DeleteRuleResponse,
    errors: [
      wafErrorWAFInvalidAccountException,
      wafErrorWAFNonEmptyEntityException,
      wafErrorWAFNonexistentItemException,
      wafErrorWAFReferencedItemException,
      wafErrorWAFStaleDataException,
      wafErrorWAFTagOperationException,
      wafErrorWAFInternalErrorException,
      wafErrorWAFTagOperationInternalErrorException,
    ],
  }) as const;

const deleteRuleGroupOperation = () =>
  ({
    name: "DeleteRuleGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20150824.DeleteRuleGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteRuleGroupRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteRuleGroupRequest,
    output: Schemas_DeleteRuleGroupResponse,
    errors: [
      wafErrorWAFInvalidOperationException,
      wafErrorWAFNonEmptyEntityException,
      wafErrorWAFNonexistentItemException,
      wafErrorWAFReferencedItemException,
      wafErrorWAFStaleDataException,
      wafErrorWAFTagOperationException,
      wafErrorWAFInternalErrorException,
      wafErrorWAFTagOperationInternalErrorException,
    ],
  }) as const;

const deleteSizeConstraintSetOperation = () =>
  ({
    name: "DeleteSizeConstraintSet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20150824.DeleteSizeConstraintSet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteSizeConstraintSetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteSizeConstraintSetRequest,
    output: Schemas_DeleteSizeConstraintSetResponse,
    errors: [
      wafErrorWAFInvalidAccountException,
      wafErrorWAFNonEmptyEntityException,
      wafErrorWAFNonexistentItemException,
      wafErrorWAFReferencedItemException,
      wafErrorWAFStaleDataException,
      wafErrorWAFInternalErrorException,
    ],
  }) as const;

const deleteSqlInjectionMatchSetOperation = () =>
  ({
    name: "DeleteSqlInjectionMatchSet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20150824.DeleteSqlInjectionMatchSet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteSqlInjectionMatchSetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteSqlInjectionMatchSetRequest,
    output: Schemas_DeleteSqlInjectionMatchSetResponse,
    errors: [
      wafErrorWAFInvalidAccountException,
      wafErrorWAFNonEmptyEntityException,
      wafErrorWAFNonexistentItemException,
      wafErrorWAFReferencedItemException,
      wafErrorWAFStaleDataException,
      wafErrorWAFInternalErrorException,
    ],
  }) as const;

const deleteWebACLOperation = () =>
  ({
    name: "DeleteWebACL",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20150824.DeleteWebACL",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteWebACLRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteWebACLRequest,
    output: Schemas_DeleteWebACLResponse,
    errors: [
      wafErrorWAFInvalidAccountException,
      wafErrorWAFNonEmptyEntityException,
      wafErrorWAFNonexistentItemException,
      wafErrorWAFReferencedItemException,
      wafErrorWAFStaleDataException,
      wafErrorWAFTagOperationException,
      wafErrorWAFInternalErrorException,
      wafErrorWAFTagOperationInternalErrorException,
    ],
  }) as const;

const deleteXssMatchSetOperation = () =>
  ({
    name: "DeleteXssMatchSet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20150824.DeleteXssMatchSet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteXssMatchSetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteXssMatchSetRequest,
    output: Schemas_DeleteXssMatchSetResponse,
    errors: [
      wafErrorWAFInvalidAccountException,
      wafErrorWAFNonEmptyEntityException,
      wafErrorWAFNonexistentItemException,
      wafErrorWAFReferencedItemException,
      wafErrorWAFStaleDataException,
      wafErrorWAFInternalErrorException,
    ],
  }) as const;

const getByteMatchSetOperation = () =>
  ({
    name: "GetByteMatchSet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20150824.GetByteMatchSet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetByteMatchSetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetByteMatchSetRequest,
    output: Schemas_GetByteMatchSetResponse,
    errors: [
      wafErrorWAFInvalidAccountException,
      wafErrorWAFNonexistentItemException,
      wafErrorWAFInternalErrorException,
    ],
  }) as const;

const getChangeTokenOperation = () =>
  ({
    name: "GetChangeToken",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20150824.GetChangeToken",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetChangeTokenRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetChangeTokenRequest,
    output: Schemas_GetChangeTokenResponse,
    errors: [wafErrorWAFInternalErrorException],
  }) as const;

const getChangeTokenStatusOperation = () =>
  ({
    name: "GetChangeTokenStatus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20150824.GetChangeTokenStatus",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetChangeTokenStatusRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetChangeTokenStatusRequest,
    output: Schemas_GetChangeTokenStatusResponse,
    errors: [
      wafErrorWAFNonexistentItemException,
      wafErrorWAFInternalErrorException,
    ],
  }) as const;

const getGeoMatchSetOperation = () =>
  ({
    name: "GetGeoMatchSet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20150824.GetGeoMatchSet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetGeoMatchSetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetGeoMatchSetRequest,
    output: Schemas_GetGeoMatchSetResponse,
    errors: [
      wafErrorWAFInvalidAccountException,
      wafErrorWAFNonexistentItemException,
      wafErrorWAFInternalErrorException,
    ],
  }) as const;

const getIPSetOperation = () =>
  ({
    name: "GetIPSet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20150824.GetIPSet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetIPSetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetIPSetRequest,
    output: Schemas_GetIPSetResponse,
    errors: [
      wafErrorWAFInvalidAccountException,
      wafErrorWAFNonexistentItemException,
      wafErrorWAFInternalErrorException,
    ],
  }) as const;

const getLoggingConfigurationOperation = () =>
  ({
    name: "GetLoggingConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20150824.GetLoggingConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetLoggingConfigurationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetLoggingConfigurationRequest,
    output: Schemas_GetLoggingConfigurationResponse,
    errors: [
      wafErrorWAFNonexistentItemException,
      wafErrorWAFInternalErrorException,
    ],
  }) as const;

const getPermissionPolicyOperation = () =>
  ({
    name: "GetPermissionPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20150824.GetPermissionPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetPermissionPolicyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetPermissionPolicyRequest,
    output: Schemas_GetPermissionPolicyResponse,
    errors: [
      wafErrorWAFNonexistentItemException,
      wafErrorWAFInternalErrorException,
    ],
  }) as const;

const getRateBasedRuleOperation = () =>
  ({
    name: "GetRateBasedRule",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20150824.GetRateBasedRule",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetRateBasedRuleRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetRateBasedRuleRequest,
    output: Schemas_GetRateBasedRuleResponse,
    errors: [
      wafErrorWAFInvalidAccountException,
      wafErrorWAFNonexistentItemException,
      wafErrorWAFInternalErrorException,
    ],
  }) as const;

const getRateBasedRuleManagedKeysOperation = () =>
  ({
    name: "GetRateBasedRuleManagedKeys",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20150824.GetRateBasedRuleManagedKeys",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetRateBasedRuleManagedKeysRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetRateBasedRuleManagedKeysRequest,
    output: Schemas_GetRateBasedRuleManagedKeysResponse,
    errors: [
      wafErrorWAFInvalidAccountException,
      wafErrorWAFInvalidParameterException,
      wafErrorWAFNonexistentItemException,
      wafErrorWAFInternalErrorException,
    ],
  }) as const;

const getRegexMatchSetOperation = () =>
  ({
    name: "GetRegexMatchSet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20150824.GetRegexMatchSet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetRegexMatchSetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetRegexMatchSetRequest,
    output: Schemas_GetRegexMatchSetResponse,
    errors: [
      wafErrorWAFInvalidAccountException,
      wafErrorWAFNonexistentItemException,
      wafErrorWAFInternalErrorException,
    ],
  }) as const;

const getRegexPatternSetOperation = () =>
  ({
    name: "GetRegexPatternSet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20150824.GetRegexPatternSet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetRegexPatternSetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetRegexPatternSetRequest,
    output: Schemas_GetRegexPatternSetResponse,
    errors: [
      wafErrorWAFInvalidAccountException,
      wafErrorWAFNonexistentItemException,
      wafErrorWAFInternalErrorException,
    ],
  }) as const;

const getRuleOperation = () =>
  ({
    name: "GetRule",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20150824.GetRule",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetRuleRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetRuleRequest,
    output: Schemas_GetRuleResponse,
    errors: [
      wafErrorWAFInvalidAccountException,
      wafErrorWAFNonexistentItemException,
      wafErrorWAFInternalErrorException,
    ],
  }) as const;

const getRuleGroupOperation = () =>
  ({
    name: "GetRuleGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20150824.GetRuleGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetRuleGroupRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetRuleGroupRequest,
    output: Schemas_GetRuleGroupResponse,
    errors: [
      wafErrorWAFNonexistentItemException,
      wafErrorWAFInternalErrorException,
    ],
  }) as const;

const getSampledRequestsOperation = () =>
  ({
    name: "GetSampledRequests",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20150824.GetSampledRequests",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetSampledRequestsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetSampledRequestsRequest,
    output: Schemas_GetSampledRequestsResponse,
    errors: [
      wafErrorWAFNonexistentItemException,
      wafErrorWAFInternalErrorException,
    ],
  }) as const;

const getSizeConstraintSetOperation = () =>
  ({
    name: "GetSizeConstraintSet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20150824.GetSizeConstraintSet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetSizeConstraintSetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetSizeConstraintSetRequest,
    output: Schemas_GetSizeConstraintSetResponse,
    errors: [
      wafErrorWAFInvalidAccountException,
      wafErrorWAFNonexistentItemException,
      wafErrorWAFInternalErrorException,
    ],
  }) as const;

const getSqlInjectionMatchSetOperation = () =>
  ({
    name: "GetSqlInjectionMatchSet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20150824.GetSqlInjectionMatchSet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetSqlInjectionMatchSetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetSqlInjectionMatchSetRequest,
    output: Schemas_GetSqlInjectionMatchSetResponse,
    errors: [
      wafErrorWAFInvalidAccountException,
      wafErrorWAFNonexistentItemException,
      wafErrorWAFInternalErrorException,
    ],
  }) as const;

const getWebACLOperation = () =>
  ({
    name: "GetWebACL",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20150824.GetWebACL",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetWebACLRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetWebACLRequest,
    output: Schemas_GetWebACLResponse,
    errors: [
      wafErrorWAFInvalidAccountException,
      wafErrorWAFNonexistentItemException,
      wafErrorWAFInternalErrorException,
    ],
  }) as const;

const getXssMatchSetOperation = () =>
  ({
    name: "GetXssMatchSet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20150824.GetXssMatchSet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetXssMatchSetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetXssMatchSetRequest,
    output: Schemas_GetXssMatchSetResponse,
    errors: [
      wafErrorWAFInvalidAccountException,
      wafErrorWAFNonexistentItemException,
      wafErrorWAFInternalErrorException,
    ],
  }) as const;

const listActivatedRulesInRuleGroupOperation = () =>
  ({
    name: "ListActivatedRulesInRuleGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20150824.ListActivatedRulesInRuleGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ListActivatedRulesInRuleGroupRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListActivatedRulesInRuleGroupRequest,
    output: Schemas_ListActivatedRulesInRuleGroupResponse,
    errors: [
      wafErrorWAFInvalidParameterException,
      wafErrorWAFNonexistentItemException,
      wafErrorWAFInternalErrorException,
    ],
  }) as const;

const listByteMatchSetsOperation = () =>
  ({
    name: "ListByteMatchSets",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20150824.ListByteMatchSets",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ListByteMatchSetsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListByteMatchSetsRequest,
    output: Schemas_ListByteMatchSetsResponse,
    errors: [
      wafErrorWAFInvalidAccountException,
      wafErrorWAFInternalErrorException,
    ],
  }) as const;

const listGeoMatchSetsOperation = () =>
  ({
    name: "ListGeoMatchSets",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20150824.ListGeoMatchSets",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ListGeoMatchSetsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListGeoMatchSetsRequest,
    output: Schemas_ListGeoMatchSetsResponse,
    errors: [
      wafErrorWAFInvalidAccountException,
      wafErrorWAFInternalErrorException,
    ],
  }) as const;

const listIPSetsOperation = () =>
  ({
    name: "ListIPSets",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20150824.ListIPSets",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ListIPSetsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListIPSetsRequest,
    output: Schemas_ListIPSetsResponse,
    errors: [
      wafErrorWAFInvalidAccountException,
      wafErrorWAFInternalErrorException,
    ],
  }) as const;

const listLoggingConfigurationsOperation = () =>
  ({
    name: "ListLoggingConfigurations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20150824.ListLoggingConfigurations",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ListLoggingConfigurationsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListLoggingConfigurationsRequest,
    output: Schemas_ListLoggingConfigurationsResponse,
    errors: [
      wafErrorWAFInvalidParameterException,
      wafErrorWAFNonexistentItemException,
      wafErrorWAFInternalErrorException,
    ],
  }) as const;

const listRateBasedRulesOperation = () =>
  ({
    name: "ListRateBasedRules",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20150824.ListRateBasedRules",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ListRateBasedRulesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListRateBasedRulesRequest,
    output: Schemas_ListRateBasedRulesResponse,
    errors: [
      wafErrorWAFInvalidAccountException,
      wafErrorWAFInternalErrorException,
    ],
  }) as const;

const listRegexMatchSetsOperation = () =>
  ({
    name: "ListRegexMatchSets",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20150824.ListRegexMatchSets",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ListRegexMatchSetsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListRegexMatchSetsRequest,
    output: Schemas_ListRegexMatchSetsResponse,
    errors: [
      wafErrorWAFInvalidAccountException,
      wafErrorWAFInternalErrorException,
    ],
  }) as const;

const listRegexPatternSetsOperation = () =>
  ({
    name: "ListRegexPatternSets",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20150824.ListRegexPatternSets",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ListRegexPatternSetsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListRegexPatternSetsRequest,
    output: Schemas_ListRegexPatternSetsResponse,
    errors: [
      wafErrorWAFInvalidAccountException,
      wafErrorWAFInternalErrorException,
    ],
  }) as const;

const listRuleGroupsOperation = () =>
  ({
    name: "ListRuleGroups",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20150824.ListRuleGroups",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ListRuleGroupsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListRuleGroupsRequest,
    output: Schemas_ListRuleGroupsResponse,
    errors: [wafErrorWAFInternalErrorException],
  }) as const;

const listRulesOperation = () =>
  ({
    name: "ListRules",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20150824.ListRules",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ListRulesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListRulesRequest,
    output: Schemas_ListRulesResponse,
    errors: [
      wafErrorWAFInvalidAccountException,
      wafErrorWAFInternalErrorException,
    ],
  }) as const;

const listSizeConstraintSetsOperation = () =>
  ({
    name: "ListSizeConstraintSets",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20150824.ListSizeConstraintSets",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ListSizeConstraintSetsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListSizeConstraintSetsRequest,
    output: Schemas_ListSizeConstraintSetsResponse,
    errors: [
      wafErrorWAFInvalidAccountException,
      wafErrorWAFInternalErrorException,
    ],
  }) as const;

const listSqlInjectionMatchSetsOperation = () =>
  ({
    name: "ListSqlInjectionMatchSets",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20150824.ListSqlInjectionMatchSets",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ListSqlInjectionMatchSetsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListSqlInjectionMatchSetsRequest,
    output: Schemas_ListSqlInjectionMatchSetsResponse,
    errors: [
      wafErrorWAFInvalidAccountException,
      wafErrorWAFInternalErrorException,
    ],
  }) as const;

const listSubscribedRuleGroupsOperation = () =>
  ({
    name: "ListSubscribedRuleGroups",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20150824.ListSubscribedRuleGroups",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ListSubscribedRuleGroupsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListSubscribedRuleGroupsRequest,
    output: Schemas_ListSubscribedRuleGroupsResponse,
    errors: [
      wafErrorWAFNonexistentItemException,
      wafErrorWAFInternalErrorException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20150824.ListTagsForResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ListTagsForResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponse,
    errors: [
      wafErrorWAFBadRequestException,
      wafErrorWAFInvalidParameterException,
      wafErrorWAFNonexistentItemException,
      wafErrorWAFTagOperationException,
      wafErrorWAFInternalErrorException,
      wafErrorWAFTagOperationInternalErrorException,
    ],
  }) as const;

const listWebACLsOperation = () =>
  ({
    name: "ListWebACLs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20150824.ListWebACLs",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ListWebACLsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListWebACLsRequest,
    output: Schemas_ListWebACLsResponse,
    errors: [
      wafErrorWAFInvalidAccountException,
      wafErrorWAFInternalErrorException,
    ],
  }) as const;

const listXssMatchSetsOperation = () =>
  ({
    name: "ListXssMatchSets",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20150824.ListXssMatchSets",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ListXssMatchSetsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListXssMatchSetsRequest,
    output: Schemas_ListXssMatchSetsResponse,
    errors: [
      wafErrorWAFInvalidAccountException,
      wafErrorWAFInternalErrorException,
    ],
  }) as const;

const putLoggingConfigurationOperation = () =>
  ({
    name: "PutLoggingConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20150824.PutLoggingConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_PutLoggingConfigurationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_PutLoggingConfigurationRequest,
    output: Schemas_PutLoggingConfigurationResponse,
    errors: [
      wafErrorWAFNonexistentItemException,
      wafErrorWAFServiceLinkedRoleErrorException,
      wafErrorWAFStaleDataException,
      wafErrorWAFInternalErrorException,
    ],
  }) as const;

const putPermissionPolicyOperation = () =>
  ({
    name: "PutPermissionPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20150824.PutPermissionPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_PutPermissionPolicyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_PutPermissionPolicyRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      wafErrorWAFInvalidPermissionPolicyException,
      wafErrorWAFNonexistentItemException,
      wafErrorWAFStaleDataException,
      wafErrorWAFInternalErrorException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20150824.TagResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_TagResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_TagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      wafErrorWAFBadRequestException,
      wafErrorWAFInvalidParameterException,
      wafErrorWAFLimitsExceededException,
      wafErrorWAFNonexistentItemException,
      wafErrorWAFTagOperationException,
      wafErrorWAFInternalErrorException,
      wafErrorWAFTagOperationInternalErrorException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20150824.UntagResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UntagResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UntagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      wafErrorWAFBadRequestException,
      wafErrorWAFInvalidParameterException,
      wafErrorWAFNonexistentItemException,
      wafErrorWAFTagOperationException,
      wafErrorWAFInternalErrorException,
      wafErrorWAFTagOperationInternalErrorException,
    ],
  }) as const;

const updateByteMatchSetOperation = () =>
  ({
    name: "UpdateByteMatchSet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20150824.UpdateByteMatchSet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateByteMatchSetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateByteMatchSetRequest,
    output: Schemas_UpdateByteMatchSetResponse,
    errors: [
      wafErrorWAFInvalidAccountException,
      wafErrorWAFInvalidOperationException,
      wafErrorWAFInvalidParameterException,
      wafErrorWAFLimitsExceededException,
      wafErrorWAFNonexistentContainerException,
      wafErrorWAFNonexistentItemException,
      wafErrorWAFStaleDataException,
      wafErrorWAFInternalErrorException,
    ],
  }) as const;

const updateGeoMatchSetOperation = () =>
  ({
    name: "UpdateGeoMatchSet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20150824.UpdateGeoMatchSet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateGeoMatchSetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateGeoMatchSetRequest,
    output: Schemas_UpdateGeoMatchSetResponse,
    errors: [
      wafErrorWAFInvalidAccountException,
      wafErrorWAFInvalidOperationException,
      wafErrorWAFInvalidParameterException,
      wafErrorWAFLimitsExceededException,
      wafErrorWAFNonexistentContainerException,
      wafErrorWAFNonexistentItemException,
      wafErrorWAFReferencedItemException,
      wafErrorWAFStaleDataException,
      wafErrorWAFInternalErrorException,
    ],
  }) as const;

const updateIPSetOperation = () =>
  ({
    name: "UpdateIPSet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20150824.UpdateIPSet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateIPSetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateIPSetRequest,
    output: Schemas_UpdateIPSetResponse,
    errors: [
      wafErrorWAFInvalidAccountException,
      wafErrorWAFInvalidOperationException,
      wafErrorWAFInvalidParameterException,
      wafErrorWAFLimitsExceededException,
      wafErrorWAFNonexistentContainerException,
      wafErrorWAFNonexistentItemException,
      wafErrorWAFReferencedItemException,
      wafErrorWAFStaleDataException,
      wafErrorWAFInternalErrorException,
    ],
  }) as const;

const updateRateBasedRuleOperation = () =>
  ({
    name: "UpdateRateBasedRule",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20150824.UpdateRateBasedRule",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateRateBasedRuleRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateRateBasedRuleRequest,
    output: Schemas_UpdateRateBasedRuleResponse,
    errors: [
      wafErrorWAFInvalidAccountException,
      wafErrorWAFInvalidOperationException,
      wafErrorWAFInvalidParameterException,
      wafErrorWAFLimitsExceededException,
      wafErrorWAFNonexistentContainerException,
      wafErrorWAFNonexistentItemException,
      wafErrorWAFReferencedItemException,
      wafErrorWAFStaleDataException,
      wafErrorWAFInternalErrorException,
    ],
  }) as const;

const updateRegexMatchSetOperation = () =>
  ({
    name: "UpdateRegexMatchSet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20150824.UpdateRegexMatchSet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateRegexMatchSetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateRegexMatchSetRequest,
    output: Schemas_UpdateRegexMatchSetResponse,
    errors: [
      wafErrorWAFDisallowedNameException,
      wafErrorWAFInvalidAccountException,
      wafErrorWAFInvalidOperationException,
      wafErrorWAFLimitsExceededException,
      wafErrorWAFNonexistentContainerException,
      wafErrorWAFNonexistentItemException,
      wafErrorWAFStaleDataException,
      wafErrorWAFInternalErrorException,
    ],
  }) as const;

const updateRegexPatternSetOperation = () =>
  ({
    name: "UpdateRegexPatternSet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20150824.UpdateRegexPatternSet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateRegexPatternSetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateRegexPatternSetRequest,
    output: Schemas_UpdateRegexPatternSetResponse,
    errors: [
      wafErrorWAFInvalidAccountException,
      wafErrorWAFInvalidOperationException,
      wafErrorWAFInvalidRegexPatternException,
      wafErrorWAFLimitsExceededException,
      wafErrorWAFNonexistentContainerException,
      wafErrorWAFNonexistentItemException,
      wafErrorWAFStaleDataException,
      wafErrorWAFInternalErrorException,
    ],
  }) as const;

const updateRuleOperation = () =>
  ({
    name: "UpdateRule",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20150824.UpdateRule",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateRuleRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateRuleRequest,
    output: Schemas_UpdateRuleResponse,
    errors: [
      wafErrorWAFInvalidAccountException,
      wafErrorWAFInvalidOperationException,
      wafErrorWAFInvalidParameterException,
      wafErrorWAFLimitsExceededException,
      wafErrorWAFNonexistentContainerException,
      wafErrorWAFNonexistentItemException,
      wafErrorWAFReferencedItemException,
      wafErrorWAFStaleDataException,
      wafErrorWAFInternalErrorException,
    ],
  }) as const;

const updateRuleGroupOperation = () =>
  ({
    name: "UpdateRuleGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20150824.UpdateRuleGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateRuleGroupRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateRuleGroupRequest,
    output: Schemas_UpdateRuleGroupResponse,
    errors: [
      wafErrorWAFInvalidOperationException,
      wafErrorWAFInvalidParameterException,
      wafErrorWAFLimitsExceededException,
      wafErrorWAFNonexistentContainerException,
      wafErrorWAFNonexistentItemException,
      wafErrorWAFStaleDataException,
      wafErrorWAFInternalErrorException,
    ],
  }) as const;

const updateSizeConstraintSetOperation = () =>
  ({
    name: "UpdateSizeConstraintSet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20150824.UpdateSizeConstraintSet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateSizeConstraintSetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateSizeConstraintSetRequest,
    output: Schemas_UpdateSizeConstraintSetResponse,
    errors: [
      wafErrorWAFInvalidAccountException,
      wafErrorWAFInvalidOperationException,
      wafErrorWAFInvalidParameterException,
      wafErrorWAFLimitsExceededException,
      wafErrorWAFNonexistentContainerException,
      wafErrorWAFNonexistentItemException,
      wafErrorWAFReferencedItemException,
      wafErrorWAFStaleDataException,
      wafErrorWAFInternalErrorException,
    ],
  }) as const;

const updateSqlInjectionMatchSetOperation = () =>
  ({
    name: "UpdateSqlInjectionMatchSet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20150824.UpdateSqlInjectionMatchSet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateSqlInjectionMatchSetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateSqlInjectionMatchSetRequest,
    output: Schemas_UpdateSqlInjectionMatchSetResponse,
    errors: [
      wafErrorWAFInvalidAccountException,
      wafErrorWAFInvalidOperationException,
      wafErrorWAFInvalidParameterException,
      wafErrorWAFLimitsExceededException,
      wafErrorWAFNonexistentContainerException,
      wafErrorWAFNonexistentItemException,
      wafErrorWAFStaleDataException,
      wafErrorWAFInternalErrorException,
    ],
  }) as const;

const updateWebACLOperation = () =>
  ({
    name: "UpdateWebACL",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20150824.UpdateWebACL",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateWebACLRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateWebACLRequest,
    output: Schemas_UpdateWebACLResponse,
    errors: [
      wafErrorWAFInvalidAccountException,
      wafErrorWAFInvalidOperationException,
      wafErrorWAFInvalidParameterException,
      wafErrorWAFLimitsExceededException,
      wafErrorWAFNonexistentContainerException,
      wafErrorWAFNonexistentItemException,
      wafErrorWAFReferencedItemException,
      wafErrorWAFStaleDataException,
      wafErrorWAFSubscriptionNotFoundException,
      wafErrorWAFInternalErrorException,
    ],
  }) as const;

const updateXssMatchSetOperation = () =>
  ({
    name: "UpdateXssMatchSet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSWAF_20150824.UpdateXssMatchSet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateXssMatchSetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateXssMatchSetRequest,
    output: Schemas_UpdateXssMatchSetResponse,
    errors: [
      wafErrorWAFInvalidAccountException,
      wafErrorWAFInvalidOperationException,
      wafErrorWAFInvalidParameterException,
      wafErrorWAFLimitsExceededException,
      wafErrorWAFNonexistentContainerException,
      wafErrorWAFNonexistentItemException,
      wafErrorWAFStaleDataException,
      wafErrorWAFInternalErrorException,
    ],
  }) as const;

/** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
export const makeCreateByteMatchSet = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(wafService)(createByteMatchSetOperation()),
  );

/** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
export const makeCreateGeoMatchSet = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(wafService)(createGeoMatchSetOperation()),
  );

/** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
export const makeCreateIPSet = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(wafService)(createIPSetOperation()),
  );

/** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
export const makeCreateRateBasedRule = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(wafService)(createRateBasedRuleOperation()),
  );

/** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
export const makeCreateRegexMatchSet = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(wafService)(createRegexMatchSetOperation()),
  );

/** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
export const makeCreateRegexPatternSet = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(wafService)(createRegexPatternSetOperation()),
  );

/** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
export const makeCreateRule = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(wafService)(createRuleOperation()),
  );

/** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
export const makeCreateRuleGroup = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(wafService)(createRuleGroupOperation()),
  );

/** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
export const makeCreateSizeConstraintSet = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(wafService)(createSizeConstraintSetOperation()),
  );

/** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
export const makeCreateSqlInjectionMatchSet = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(wafService)(createSqlInjectionMatchSetOperation()),
  );

/** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
export const makeCreateWebACL = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(wafService)(createWebACLOperation()),
  );

/** Creates an AWS CloudFormation WAFV2 template for the specified web ACL in the specified Amazon S3 bucket. Then, in CloudFormation, you create a stack from the template, to create the web ACL and its resources in AWS WAFV2. Use this to migrate your AWS WAF Classic web ACL to the latest version of AWS WAF. */
export const makeCreateWebACLMigrationStack = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(wafService)(createWebACLMigrationStackOperation()),
  );

/** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
export const makeCreateXssMatchSet = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(wafService)(createXssMatchSetOperation()),
  );

/** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
export const makeDeleteByteMatchSet = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(wafService)(deleteByteMatchSetOperation()),
  );

/** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
export const makeDeleteGeoMatchSet = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(wafService)(deleteGeoMatchSetOperation()),
  );

/** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
export const makeDeleteIPSet = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(wafService)(deleteIPSetOperation()),
  );

/** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. Success means AWS accepted the request. */
export const makeDeleteLoggingConfiguration = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(wafService)(deleteLoggingConfigurationOperation()),
  );

/** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. Success means AWS accepted the request. */
export const makeDeletePermissionPolicy = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(wafService)(deletePermissionPolicyOperation()),
  );

/** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
export const makeDeleteRateBasedRule = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(wafService)(deleteRateBasedRuleOperation()),
  );

/** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
export const makeDeleteRegexMatchSet = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(wafService)(deleteRegexMatchSetOperation()),
  );

/** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
export const makeDeleteRegexPatternSet = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(wafService)(deleteRegexPatternSetOperation()),
  );

/** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
export const makeDeleteRule = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(wafService)(deleteRuleOperation()),
  );

/** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
export const makeDeleteRuleGroup = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(wafService)(deleteRuleGroupOperation()),
  );

/** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
export const makeDeleteSizeConstraintSet = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(wafService)(deleteSizeConstraintSetOperation()),
  );

/** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
export const makeDeleteSqlInjectionMatchSet = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(wafService)(deleteSqlInjectionMatchSetOperation()),
  );

/** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
export const makeDeleteWebACL = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(wafService)(deleteWebACLOperation()),
  );

/** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
export const makeDeleteXssMatchSet = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(wafService)(deleteXssMatchSetOperation()),
  );

/** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
export const makeGetByteMatchSet = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(wafService)(getByteMatchSetOperation()),
  );

/** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
export const makeGetChangeToken = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(wafService)(getChangeTokenOperation()),
  );

/** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
export const makeGetChangeTokenStatus = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(wafService)(getChangeTokenStatusOperation()),
  );

/** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
export const makeGetGeoMatchSet = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(wafService)(getGeoMatchSetOperation()),
  );

/** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
export const makeGetIPSet = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(wafService)(getIPSetOperation()),
  );

/** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
export const makeGetLoggingConfiguration = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(wafService)(getLoggingConfigurationOperation()),
  );

/** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
export const makeGetPermissionPolicy = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(wafService)(getPermissionPolicyOperation()),
  );

/** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
export const makeGetRateBasedRule = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(wafService)(getRateBasedRuleOperation()),
  );

/** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
export const makeGetRateBasedRuleManagedKeys = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(wafService)(getRateBasedRuleManagedKeysOperation()),
  );

/** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
export const makeGetRegexMatchSet = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(wafService)(getRegexMatchSetOperation()),
  );

/** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
export const makeGetRegexPatternSet = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(wafService)(getRegexPatternSetOperation()),
  );

/** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
export const makeGetRule = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(wafService)(getRuleOperation()),
  );

/** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
export const makeGetRuleGroup = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(wafService)(getRuleGroupOperation()),
  );

/** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
export const makeGetSampledRequests = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(wafService)(getSampledRequestsOperation()),
  );

/** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
export const makeGetSizeConstraintSet = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(wafService)(getSizeConstraintSetOperation()),
  );

/** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
export const makeGetSqlInjectionMatchSet = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(wafService)(getSqlInjectionMatchSetOperation()),
  );

/** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
export const makeGetWebACL = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(wafService)(getWebACLOperation()),
  );

/** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
export const makeGetXssMatchSet = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(wafService)(getXssMatchSetOperation()),
  );

/** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
export const makeListActivatedRulesInRuleGroup = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(wafService)(listActivatedRulesInRuleGroupOperation()),
  );

/** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
export const makeListByteMatchSets = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(wafService)(listByteMatchSetsOperation()),
  );

/** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
export const makeListGeoMatchSets = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(wafService)(listGeoMatchSetsOperation()),
  );

/** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
export const makeListIPSets = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(wafService)(listIPSetsOperation()),
  );

/** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
export const makeListLoggingConfigurations = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(wafService)(listLoggingConfigurationsOperation()),
  );

/** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
export const makeListRateBasedRules = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(wafService)(listRateBasedRulesOperation()),
  );

/** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
export const makeListRegexMatchSets = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(wafService)(listRegexMatchSetsOperation()),
  );

/** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
export const makeListRegexPatternSets = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(wafService)(listRegexPatternSetsOperation()),
  );

/** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
export const makeListRuleGroups = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(wafService)(listRuleGroupsOperation()),
  );

/** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
export const makeListRules = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(wafService)(listRulesOperation()),
  );

/** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
export const makeListSizeConstraintSets = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(wafService)(listSizeConstraintSetsOperation()),
  );

/** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
export const makeListSqlInjectionMatchSets = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(wafService)(listSqlInjectionMatchSetsOperation()),
  );

/** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
export const makeListSubscribedRuleGroups = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(wafService)(listSubscribedRuleGroupsOperation()),
  );

/** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(wafService)(listTagsForResourceOperation()),
  );

/** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
export const makeListWebACLs = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(wafService)(listWebACLsOperation()),
  );

/** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
export const makeListXssMatchSets = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(wafService)(listXssMatchSetsOperation()),
  );

/** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
export const makePutLoggingConfiguration = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(wafService)(putLoggingConfigurationOperation()),
  );

/** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. Success means AWS accepted the request. */
export const makePutPermissionPolicy = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(wafService)(putPermissionPolicyOperation()),
  );

/** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(wafService)(tagResourceOperation()),
  );

/** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(wafService)(untagResourceOperation()),
  );

/** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
export const makeUpdateByteMatchSet = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(wafService)(updateByteMatchSetOperation()),
  );

/** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
export const makeUpdateGeoMatchSet = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(wafService)(updateGeoMatchSetOperation()),
  );

/** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
export const makeUpdateIPSet = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(wafService)(updateIPSetOperation()),
  );

/** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
export const makeUpdateRateBasedRule = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(wafService)(updateRateBasedRuleOperation()),
  );

/** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
export const makeUpdateRegexMatchSet = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(wafService)(updateRegexMatchSetOperation()),
  );

/** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
export const makeUpdateRegexPatternSet = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(wafService)(updateRegexPatternSetOperation()),
  );

/** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
export const makeUpdateRule = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(wafService)(updateRuleOperation()),
  );

/** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
export const makeUpdateRuleGroup = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(wafService)(updateRuleGroupOperation()),
  );

/** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
export const makeUpdateSizeConstraintSet = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(wafService)(updateSizeConstraintSetOperation()),
  );

/** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
export const makeUpdateSqlInjectionMatchSet = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(wafService)(updateSqlInjectionMatchSetOperation()),
  );

/** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
export const makeUpdateWebACL = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(wafService)(updateWebACLOperation()),
  );

/** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
export const makeUpdateXssMatchSet = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(wafService)(updateXssMatchSetOperation()),
  );

/** The makeWAFClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeWAFClient = /* @__PURE__ */ FxEffect_map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(wafService);
  return {
    /** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
    createByteMatchSet: bindOperation(createByteMatchSetOperation()),
    /** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
    createGeoMatchSet: bindOperation(createGeoMatchSetOperation()),
    /** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
    createIPSet: bindOperation(createIPSetOperation()),
    /** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
    createRateBasedRule: bindOperation(createRateBasedRuleOperation()),
    /** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
    createRegexMatchSet: bindOperation(createRegexMatchSetOperation()),
    /** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
    createRegexPatternSet: bindOperation(createRegexPatternSetOperation()),
    /** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
    createRule: bindOperation(createRuleOperation()),
    /** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
    createRuleGroup: bindOperation(createRuleGroupOperation()),
    /** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
    createSizeConstraintSet: bindOperation(createSizeConstraintSetOperation()),
    /** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
    createSqlInjectionMatchSet: bindOperation(
      createSqlInjectionMatchSetOperation(),
    ),
    /** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
    createWebACL: bindOperation(createWebACLOperation()),
    /** Creates an AWS CloudFormation WAFV2 template for the specified web ACL in the specified Amazon S3 bucket. Then, in CloudFormation, you create a stack from the template, to create the web ACL and its resources in AWS WAFV2. Use this to migrate your AWS WAF Classic web ACL to the latest version of AWS WAF. */
    createWebACLMigrationStack: bindOperation(
      createWebACLMigrationStackOperation(),
    ),
    /** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
    createXssMatchSet: bindOperation(createXssMatchSetOperation()),
    /** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
    deleteByteMatchSet: bindOperation(deleteByteMatchSetOperation()),
    /** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
    deleteGeoMatchSet: bindOperation(deleteGeoMatchSetOperation()),
    /** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
    deleteIPSet: bindOperation(deleteIPSetOperation()),
    /** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. Success means AWS accepted the request. */
    deleteLoggingConfiguration: bindOperation(
      deleteLoggingConfigurationOperation(),
    ),
    /** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. Success means AWS accepted the request. */
    deletePermissionPolicy: bindOperation(deletePermissionPolicyOperation()),
    /** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
    deleteRateBasedRule: bindOperation(deleteRateBasedRuleOperation()),
    /** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
    deleteRegexMatchSet: bindOperation(deleteRegexMatchSetOperation()),
    /** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
    deleteRegexPatternSet: bindOperation(deleteRegexPatternSetOperation()),
    /** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
    deleteRule: bindOperation(deleteRuleOperation()),
    /** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
    deleteRuleGroup: bindOperation(deleteRuleGroupOperation()),
    /** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
    deleteSizeConstraintSet: bindOperation(deleteSizeConstraintSetOperation()),
    /** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
    deleteSqlInjectionMatchSet: bindOperation(
      deleteSqlInjectionMatchSetOperation(),
    ),
    /** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
    deleteWebACL: bindOperation(deleteWebACLOperation()),
    /** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
    deleteXssMatchSet: bindOperation(deleteXssMatchSetOperation()),
    /** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
    getByteMatchSet: bindOperation(getByteMatchSetOperation()),
    /** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
    getChangeToken: bindOperation(getChangeTokenOperation()),
    /** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
    getChangeTokenStatus: bindOperation(getChangeTokenStatusOperation()),
    /** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
    getGeoMatchSet: bindOperation(getGeoMatchSetOperation()),
    /** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
    getIPSet: bindOperation(getIPSetOperation()),
    /** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
    getLoggingConfiguration: bindOperation(getLoggingConfigurationOperation()),
    /** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
    getPermissionPolicy: bindOperation(getPermissionPolicyOperation()),
    /** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
    getRateBasedRule: bindOperation(getRateBasedRuleOperation()),
    /** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
    getRateBasedRuleManagedKeys: bindOperation(
      getRateBasedRuleManagedKeysOperation(),
    ),
    /** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
    getRegexMatchSet: bindOperation(getRegexMatchSetOperation()),
    /** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
    getRegexPatternSet: bindOperation(getRegexPatternSetOperation()),
    /** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
    getRule: bindOperation(getRuleOperation()),
    /** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
    getRuleGroup: bindOperation(getRuleGroupOperation()),
    /** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
    getSampledRequests: bindOperation(getSampledRequestsOperation()),
    /** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
    getSizeConstraintSet: bindOperation(getSizeConstraintSetOperation()),
    /** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
    getSqlInjectionMatchSet: bindOperation(getSqlInjectionMatchSetOperation()),
    /** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
    getWebACL: bindOperation(getWebACLOperation()),
    /** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
    getXssMatchSet: bindOperation(getXssMatchSetOperation()),
    /** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
    listActivatedRulesInRuleGroup: bindOperation(
      listActivatedRulesInRuleGroupOperation(),
    ),
    /** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
    listByteMatchSets: bindOperation(listByteMatchSetsOperation()),
    /** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
    listGeoMatchSets: bindOperation(listGeoMatchSetsOperation()),
    /** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
    listIPSets: bindOperation(listIPSetsOperation()),
    /** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
    listLoggingConfigurations: bindOperation(
      listLoggingConfigurationsOperation(),
    ),
    /** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
    listRateBasedRules: bindOperation(listRateBasedRulesOperation()),
    /** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
    listRegexMatchSets: bindOperation(listRegexMatchSetsOperation()),
    /** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
    listRegexPatternSets: bindOperation(listRegexPatternSetsOperation()),
    /** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
    listRuleGroups: bindOperation(listRuleGroupsOperation()),
    /** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
    listRules: bindOperation(listRulesOperation()),
    /** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
    listSizeConstraintSets: bindOperation(listSizeConstraintSetsOperation()),
    /** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
    listSqlInjectionMatchSets: bindOperation(
      listSqlInjectionMatchSetsOperation(),
    ),
    /** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
    listSubscribedRuleGroups: bindOperation(
      listSubscribedRuleGroupsOperation(),
    ),
    /** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
    listTagsForResource: bindOperation(listTagsForResourceOperation()),
    /** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
    listWebACLs: bindOperation(listWebACLsOperation()),
    /** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
    listXssMatchSets: bindOperation(listXssMatchSetsOperation()),
    /** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
    putLoggingConfiguration: bindOperation(putLoggingConfigurationOperation()),
    /** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. Success means AWS accepted the request. */
    putPermissionPolicy: bindOperation(putPermissionPolicyOperation()),
    /** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation()),
    /** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation()),
    /** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
    updateByteMatchSet: bindOperation(updateByteMatchSetOperation()),
    /** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
    updateGeoMatchSet: bindOperation(updateGeoMatchSetOperation()),
    /** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
    updateIPSet: bindOperation(updateIPSetOperation()),
    /** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
    updateRateBasedRule: bindOperation(updateRateBasedRuleOperation()),
    /** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
    updateRegexMatchSet: bindOperation(updateRegexMatchSetOperation()),
    /** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
    updateRegexPatternSet: bindOperation(updateRegexPatternSetOperation()),
    /** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
    updateRule: bindOperation(updateRuleOperation()),
    /** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
    updateRuleGroup: bindOperation(updateRuleGroupOperation()),
    /** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
    updateSizeConstraintSet: bindOperation(updateSizeConstraintSetOperation()),
    /** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
    updateSqlInjectionMatchSet: bindOperation(
      updateSqlInjectionMatchSetOperation(),
    ),
    /** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
    updateWebACL: bindOperation(updateWebACLOperation()),
    /** This is AWS WAF Classic documentation. For more information, see AWS WAF Classic in the developer guide. */
    updateXssMatchSet: bindOperation(updateXssMatchSetOperation()),
  };
});
