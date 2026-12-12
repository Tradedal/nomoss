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
  ConflictException as Schemas_ConflictException,
  CreateRuleRequest as Schemas_CreateRuleRequest,
  CreateRuleResponseContent as Schemas_CreateRuleResponseContent,
  DeleteRuleRequest as Schemas_DeleteRuleRequest,
  GetRuleRequest as Schemas_GetRuleRequest,
  GetRuleResponseContent as Schemas_GetRuleResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListRulesRequest as Schemas_ListRulesRequest,
  ListRulesResponseContent as Schemas_ListRulesResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  LockRuleRequest as Schemas_LockRuleRequest,
  LockRuleResponseContent as Schemas_LockRuleResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  TagResourceRequest as Schemas_TagResourceRequest,
  UnlockRuleRequest as Schemas_UnlockRuleRequest,
  UnlockRuleResponseContent as Schemas_UnlockRuleResponseContent,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateRuleRequest as Schemas_UpdateRuleRequest,
  UpdateRuleResponseContent as Schemas_UpdateRuleResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const rbinService: AwsServiceDefinition = {
  service: "com.amazonaws.rbin#AmazonRecycleBin",
  version: "2021-06-15",
  protocol: "restJson1",
  signingName: "rbin",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://rbin.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://rbin.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://rbin.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://rbin.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://rbin.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://rbin.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://rbin-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://rbin-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://rbin-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://rbin-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://rbin-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://rbin-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://rbin.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://rbin.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://rbin.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://rbin.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://rbin.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://rbin.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://rbin-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://rbin-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://rbin-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://rbin-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://rbin-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://rbin-fips.{region}.api.amazonwebservices.eu",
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

const rbinErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const rbinErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const rbinErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const rbinErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const rbinErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const createRuleOperation = () =>
  ({
    name: "CreateRule",
    method: "POST",
    path: "/rules",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateRuleRequest.mapFields(
        FxStruct_pick([
          "Description",
          "ResourceTags",
          "LockConfiguration",
          "ExcludeResourceTags",
          "ResourceType",
          "RetentionPeriod",
          "Tags",
        ]),
      ),
    },
    input: Schemas_CreateRuleRequest,
    output: Schemas_CreateRuleResponseContent,
    errors: [
      rbinErrorInternalServerException,
      rbinErrorServiceQuotaExceededException,
      rbinErrorValidationException,
    ],
  }) as const;

const deleteRuleOperation = () =>
  ({
    name: "DeleteRule",
    method: "DELETE",
    path: "/rules/:Identifier",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteRuleRequest.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
    },
    input: Schemas_DeleteRuleRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      rbinErrorConflictException,
      rbinErrorInternalServerException,
      rbinErrorResourceNotFoundException,
      rbinErrorValidationException,
    ],
  }) as const;

const getRuleOperation = () =>
  ({
    name: "GetRule",
    method: "GET",
    path: "/rules/:Identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetRuleRequest.mapFields(FxStruct_pick(["Identifier"])),
    },
    input: Schemas_GetRuleRequest,
    output: Schemas_GetRuleResponseContent,
    errors: [
      rbinErrorInternalServerException,
      rbinErrorResourceNotFoundException,
      rbinErrorValidationException,
    ],
  }) as const;

const listRulesOperation = () =>
  ({
    name: "ListRules",
    method: "POST",
    path: "/list-rules",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListRulesRequest.mapFields(
        FxStruct_pick([
          "NextToken",
          "ResourceTags",
          "MaxResults",
          "ExcludeResourceTags",
          "ResourceType",
          "LockState",
        ]),
      ),
    },
    input: Schemas_ListRulesRequest,
    output: Schemas_ListRulesResponseContent,
    errors: [rbinErrorInternalServerException, rbinErrorValidationException],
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
      rbinErrorInternalServerException,
      rbinErrorResourceNotFoundException,
      rbinErrorValidationException,
    ],
  }) as const;

const lockRuleOperation = () =>
  ({
    name: "LockRule",
    method: "PATCH",
    path: "/rules/:Identifier/lock",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_LockRuleRequest.mapFields(FxStruct_pick(["Identifier"])),
      payload: Schemas_LockRuleRequest.mapFields(
        FxStruct_pick(["LockConfiguration"]),
      ),
    },
    input: Schemas_LockRuleRequest,
    output: Schemas_LockRuleResponseContent,
    errors: [
      rbinErrorConflictException,
      rbinErrorInternalServerException,
      rbinErrorResourceNotFoundException,
      rbinErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tags/:ResourceArn",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
      payload: Schemas_TagResourceRequest.mapFields(FxStruct_pick(["Tags"])),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(201),
    errors: [
      rbinErrorInternalServerException,
      rbinErrorResourceNotFoundException,
      rbinErrorServiceQuotaExceededException,
      rbinErrorValidationException,
    ],
  }) as const;

const unlockRuleOperation = () =>
  ({
    name: "UnlockRule",
    method: "PATCH",
    path: "/rules/:Identifier/unlock",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UnlockRuleRequest.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
    },
    input: Schemas_UnlockRuleRequest,
    output: Schemas_UnlockRuleResponseContent,
    errors: [
      rbinErrorConflictException,
      rbinErrorInternalServerException,
      rbinErrorResourceNotFoundException,
      rbinErrorValidationException,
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
      rbinErrorInternalServerException,
      rbinErrorResourceNotFoundException,
      rbinErrorValidationException,
    ],
  }) as const;

const updateRuleOperation = () =>
  ({
    name: "UpdateRule",
    method: "PATCH",
    path: "/rules/:Identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateRuleRequest.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
      payload: Schemas_UpdateRuleRequest.mapFields(
        FxStruct_pick([
          "Description",
          "ResourceTags",
          "ExcludeResourceTags",
          "ResourceType",
          "RetentionPeriod",
        ]),
      ),
    },
    input: Schemas_UpdateRuleRequest,
    output: Schemas_UpdateRuleResponseContent,
    errors: [
      rbinErrorConflictException,
      rbinErrorInternalServerException,
      rbinErrorResourceNotFoundException,
      rbinErrorServiceQuotaExceededException,
      rbinErrorValidationException,
    ],
  }) as const;

/** Creates a Recycle Bin retention rule. You can create two types of retention rules: */
export const makeCreateRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rbinService)(createRuleOperation()),
  );

/** Deletes a Recycle Bin retention rule. For more information, see Delete Recycle Bin retention rules in the Amazon Elastic Compute Cloud User Guide. Success means AWS accepted the request. */
export const makeDeleteRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rbinService)(deleteRuleOperation()),
  );

/** Gets information about a Recycle Bin retention rule. */
export const makeGetRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rbinService)(getRuleOperation()),
  );

/** Lists the Recycle Bin retention rules in the Region. This call returns one page. Use listRulesPages to read subsequent pages. */
export const makeListRules = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rbinService)(listRulesOperation()),
  );

/** Lists the tags assigned to a retention rule. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rbinService)(listTagsForResourceOperation()),
  );

/** Locks a Region-level retention rule. A locked retention rule can't be modified or deleted. */
export const makeLockRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rbinService)(lockRuleOperation()),
  );

/** Assigns tags to the specified retention rule. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rbinService)(tagResourceOperation()),
  );

/** Unlocks a retention rule. After a retention rule is unlocked, it can be modified or deleted only after the unlock delay period expires. */
export const makeUnlockRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rbinService)(unlockRuleOperation()),
  );

/** Unassigns a tag from a retention rule. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rbinService)(untagResourceOperation()),
  );

/** Updates an existing Recycle Bin retention rule. You can update a retention rule's description, resource tags, and retention period at any time after creation. You can't update a retention rule's resource type after creation. For more information, see Update Recycle Bin retention rules in the Amazon Elastic Compute Cloud User Guide. */
export const makeUpdateRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rbinService)(updateRuleOperation()),
  );

/** The makerbinClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makerbinClient = /* @__PURE__ */ FxEffect_map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(rbinService);
  const bindOperationPages = aws.bindOperationPages(rbinService);
  const listRulesOperationDefinition = listRulesOperation();
  return {
    /** Creates a Recycle Bin retention rule. You can create two types of retention rules: */
    createRule: bindOperation(createRuleOperation()),
    /** Deletes a Recycle Bin retention rule. For more information, see Delete Recycle Bin retention rules in the Amazon Elastic Compute Cloud User Guide. Success means AWS accepted the request. */
    deleteRule: bindOperation(deleteRuleOperation()),
    /** Gets information about a Recycle Bin retention rule. */
    getRule: bindOperation(getRuleOperation()),
    /** Lists the Recycle Bin retention rules in the Region. This call returns one page. Use listRulesPages to read subsequent pages. */
    listRules: bindOperation(listRulesOperationDefinition),
    /** Lists the tags assigned to a retention rule. */
    listTagsForResource: bindOperation(listTagsForResourceOperation()),
    /** Locks a Region-level retention rule. A locked retention rule can't be modified or deleted. */
    lockRule: bindOperation(lockRuleOperation()),
    /** Assigns tags to the specified retention rule. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation()),
    /** Unlocks a retention rule. After a retention rule is unlocked, it can be modified or deleted only after the unlock delay period expires. */
    unlockRule: bindOperation(unlockRuleOperation()),
    /** Unassigns a tag from a retention rule. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation()),
    /** Updates an existing Recycle Bin retention rule. You can update a retention rule's description, resource tags, and retention period at any time after creation. You can't update a retention rule's resource type after creation. For more information, see Update Recycle Bin retention rules in the Amazon Elastic Compute Cloud User Guide. */
    updateRule: bindOperation(updateRuleOperation()),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listRulesPages: bindOperationPages(listRulesOperationDefinition),
  };
});
