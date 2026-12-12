import { awsHttpOperationClient as AwsClient } from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { Empty as HttpApiSchema_Empty } from "effect/http-api/HttpApiSchema";
import { encodeKeys as FxSchema_encodeKeys } from "effect/Schema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  CreateLifecyclePolicyRequest as Schemas_CreateLifecyclePolicyRequest,
  CreateLifecyclePolicyResponseContent as Schemas_CreateLifecyclePolicyResponseContent,
  DeleteLifecyclePolicyRequest as Schemas_DeleteLifecyclePolicyRequest,
  GetLifecyclePoliciesRequest as Schemas_GetLifecyclePoliciesRequest,
  GetLifecyclePoliciesResponseContent as Schemas_GetLifecyclePoliciesResponseContent,
  GetLifecyclePolicyRequest as Schemas_GetLifecyclePolicyRequest,
  GetLifecyclePolicyResponseContent as Schemas_GetLifecyclePolicyResponseContent,
  InternalServerException as Schemas_InternalServerException,
  InvalidRequestException as Schemas_InvalidRequestException,
  LimitExceededException as Schemas_LimitExceededException,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  TagResourceRequest as Schemas_TagResourceRequest,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateLifecyclePolicyRequest as Schemas_UpdateLifecyclePolicyRequest,
} from "./schemas.js";

export const dlmService: AwsServiceDefinition = {
  service: "com.amazonaws.dlm#dlm_20180112",
  version: "2018-01-12",
  protocol: "restJson1",
  signingName: "dlm",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://dlm.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://dlm.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://dlm.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://dlm.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://dlm.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://dlm.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://dlm-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://dlm.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://dlm-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://dlm-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://dlm-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://dlm-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://dlm-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://dlm.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://dlm.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://dlm.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://dlm.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://dlm.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://dlm.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://dlm-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://dlm-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://dlm-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://dlm-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://dlm-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://dlm-fips.{region}.api.amazonwebservices.eu",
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

const dlmErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const dlmErrorInvalidRequestException = {
  name: "InvalidRequestException",
  retryable: null,
  schema: Schemas_InvalidRequestException,
};

const dlmErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: Schemas_LimitExceededException,
};

const dlmErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const createLifecyclePolicyOperation = () =>
  ({
    name: "CreateLifecyclePolicy",
    method: "POST",
    path: "/policies",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateLifecyclePolicyRequest.mapFields(
        FxStruct_pick([
          "ExecutionRoleArn",
          "DefaultPolicy",
          "CreateInterval",
          "Description",
          "ExtendDeletion",
          "Exclusions",
          "State",
          "CrossRegionCopyTargets",
          "PolicyDetails",
          "Tags",
          "RetainInterval",
          "CopyTags",
        ]),
      ),
    },
    input: Schemas_CreateLifecyclePolicyRequest,
    output: Schemas_CreateLifecyclePolicyResponseContent,
    errors: [
      dlmErrorInternalServerException,
      dlmErrorInvalidRequestException,
      dlmErrorLimitExceededException,
    ],
  }) as const;

const deleteLifecyclePolicyOperation = () =>
  ({
    name: "DeleteLifecyclePolicy",
    method: "DELETE",
    path: "/policies/:PolicyId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteLifecyclePolicyRequest.mapFields(
        FxStruct_pick(["PolicyId"]),
      ),
    },
    input: Schemas_DeleteLifecyclePolicyRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      dlmErrorInternalServerException,
      dlmErrorLimitExceededException,
      dlmErrorResourceNotFoundException,
    ],
  }) as const;

const getLifecyclePoliciesOperation = () =>
  ({
    name: "GetLifecyclePolicies",
    method: "GET",
    path: "/policies",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_GetLifecyclePoliciesRequest.mapFields(
        FxStruct_pick([
          "ResourceTypes",
          "TagsToAdd",
          "State",
          "PolicyIds",
          "TargetTags",
          "DefaultPolicyType",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          ResourceTypes: "resourceTypes",
          TagsToAdd: "tagsToAdd",
          State: "state",
          PolicyIds: "policyIds",
          TargetTags: "targetTags",
          DefaultPolicyType: "defaultPolicyType",
        }),
      ),
    },
    input: Schemas_GetLifecyclePoliciesRequest,
    output: Schemas_GetLifecyclePoliciesResponseContent,
    errors: [
      dlmErrorInternalServerException,
      dlmErrorInvalidRequestException,
      dlmErrorLimitExceededException,
      dlmErrorResourceNotFoundException,
    ],
  }) as const;

const getLifecyclePolicyOperation = () =>
  ({
    name: "GetLifecyclePolicy",
    method: "GET",
    path: "/policies/:PolicyId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetLifecyclePolicyRequest.mapFields(
        FxStruct_pick(["PolicyId"]),
      ),
    },
    input: Schemas_GetLifecyclePolicyRequest,
    output: Schemas_GetLifecyclePolicyResponseContent,
    errors: [
      dlmErrorInternalServerException,
      dlmErrorLimitExceededException,
      dlmErrorResourceNotFoundException,
    ],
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
      dlmErrorInternalServerException,
      dlmErrorInvalidRequestException,
      dlmErrorResourceNotFoundException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tags/:ResourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
      payload: Schemas_TagResourceRequest.mapFields(FxStruct_pick(["Tags"])),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      dlmErrorInternalServerException,
      dlmErrorInvalidRequestException,
      dlmErrorResourceNotFoundException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/tags/:ResourceArn",
    rest: {
      status: 200,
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
    output: HttpApiSchema_Empty(200),
    errors: [
      dlmErrorInternalServerException,
      dlmErrorInvalidRequestException,
      dlmErrorResourceNotFoundException,
    ],
  }) as const;

const updateLifecyclePolicyOperation = () =>
  ({
    name: "UpdateLifecyclePolicy",
    method: "PATCH",
    path: "/policies/:PolicyId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateLifecyclePolicyRequest.mapFields(
        FxStruct_pick(["PolicyId"]),
      ),
      payload: Schemas_UpdateLifecyclePolicyRequest.mapFields(
        FxStruct_pick([
          "ExecutionRoleArn",
          "CreateInterval",
          "Description",
          "ExtendDeletion",
          "Exclusions",
          "State",
          "CrossRegionCopyTargets",
          "PolicyDetails",
          "RetainInterval",
          "CopyTags",
        ]),
      ),
    },
    input: Schemas_UpdateLifecyclePolicyRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      dlmErrorInternalServerException,
      dlmErrorInvalidRequestException,
      dlmErrorLimitExceededException,
      dlmErrorResourceNotFoundException,
    ],
  }) as const;

/** Creates an Amazon Data Lifecycle Manager lifecycle policy. Amazon Data Lifecycle Manager supports the following policy types: */
export const makeCreateLifecyclePolicy = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(dlmService)(createLifecyclePolicyOperation()),
  );

/** Deletes the specified lifecycle policy and halts the automated operations that the policy specified. Success means AWS accepted the request. */
export const makeDeleteLifecyclePolicy = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(dlmService)(deleteLifecyclePolicyOperation()),
  );

/** Gets summary information about all or the specified data lifecycle policies. */
export const makeGetLifecyclePolicies = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(dlmService)(getLifecyclePoliciesOperation()),
  );

/** Gets detailed information about the specified lifecycle policy. */
export const makeGetLifecyclePolicy = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(dlmService)(getLifecyclePolicyOperation()),
  );

/** Lists the tags for the specified resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(dlmService)(listTagsForResourceOperation()),
  );

/** Adds the specified tags to the specified resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(dlmService)(tagResourceOperation()),
  );

/** Removes the specified tags from the specified resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(dlmService)(untagResourceOperation()),
  );

/** Updates the specified lifecycle policy. Success means AWS accepted the request. */
export const makeUpdateLifecyclePolicy = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(dlmService)(updateLifecyclePolicyOperation()),
  );

/** The makeDLMClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeDLMClient = /* @__PURE__ */ FxEffect_map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(dlmService);
  return {
    /** Creates an Amazon Data Lifecycle Manager lifecycle policy. Amazon Data Lifecycle Manager supports the following policy types: */
    createLifecyclePolicy: bindOperation(createLifecyclePolicyOperation()),
    /** Deletes the specified lifecycle policy and halts the automated operations that the policy specified. Success means AWS accepted the request. */
    deleteLifecyclePolicy: bindOperation(deleteLifecyclePolicyOperation()),
    /** Gets summary information about all or the specified data lifecycle policies. */
    getLifecyclePolicies: bindOperation(getLifecyclePoliciesOperation()),
    /** Gets detailed information about the specified lifecycle policy. */
    getLifecyclePolicy: bindOperation(getLifecyclePolicyOperation()),
    /** Lists the tags for the specified resource. */
    listTagsForResource: bindOperation(listTagsForResourceOperation()),
    /** Adds the specified tags to the specified resource. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation()),
    /** Removes the specified tags from the specified resource. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation()),
    /** Updates the specified lifecycle policy. Success means AWS accepted the request. */
    updateLifecyclePolicy: bindOperation(updateLifecyclePolicyOperation()),
  };
});
