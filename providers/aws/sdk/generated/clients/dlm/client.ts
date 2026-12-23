import { awsHttpOperationClient as AwsClient } from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { Empty } from "effect/http-api/HttpApiSchema";
import { encodeKeys } from "effect/Schema";
import { pick } from "effect/Struct";
import {
  CreateLifecyclePolicyRequest,
  CreateLifecyclePolicyResponseContent,
  DeleteLifecyclePolicyRequest,
  GetLifecyclePoliciesRequest,
  GetLifecyclePoliciesResponseContent,
  GetLifecyclePolicyRequest,
  GetLifecyclePolicyResponseContent,
  InternalServerException,
  InvalidRequestException,
  LimitExceededException,
  ListTagsForResourceRequest,
  ListTagsForResourceResponseContent,
  ResourceNotFoundException,
  TagResourceRequest,
  UntagResourceRequest,
  UpdateLifecyclePolicyRequest,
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
  schema: InternalServerException,
};

const dlmErrorInvalidRequestException = {
  name: "InvalidRequestException",
  retryable: null,
  schema: InvalidRequestException,
};

const dlmErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: LimitExceededException,
};

const dlmErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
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
      payload: CreateLifecyclePolicyRequest.mapFields(
        pick([
          "CreateInterval",
          "Description",
          "ExtendDeletion",
          "CrossRegionCopyConfiguration",
          "Exclusions",
          "RetainInterval",
          "ExecutionRoleArn",
          "DefaultPolicy",
          "State",
          "PolicyClass",
          "CrossRegionCopyTargets",
          "PolicyDetails",
          "Tags",
          "CopyTags",
        ]),
      ),
    },
    input: CreateLifecyclePolicyRequest,
    output: CreateLifecyclePolicyResponseContent,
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
      params: DeleteLifecyclePolicyRequest.mapFields(pick(["PolicyId"])),
    },
    input: DeleteLifecyclePolicyRequest,
    output: Empty(200),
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
      query: GetLifecyclePoliciesRequest.mapFields(
        pick([
          "ResourceTypes",
          "TagsToAdd",
          "State",
          "PolicyClass",
          "PolicyIds",
          "TargetTags",
          "DefaultPolicyType",
        ]),
      ).pipe(
        encodeKeys({
          ResourceTypes: "resourceTypes",
          TagsToAdd: "tagsToAdd",
          State: "state",
          PolicyClass: "policyClass",
          PolicyIds: "policyIds",
          TargetTags: "targetTags",
          DefaultPolicyType: "defaultPolicyType",
        }),
      ),
    },
    input: GetLifecyclePoliciesRequest,
    output: GetLifecyclePoliciesResponseContent,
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
      params: GetLifecyclePolicyRequest.mapFields(pick(["PolicyId"])),
    },
    input: GetLifecyclePolicyRequest,
    output: GetLifecyclePolicyResponseContent,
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
      params: ListTagsForResourceRequest.mapFields(pick(["ResourceArn"])),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponseContent,
    errors: [
      dlmErrorInternalServerException,
      dlmErrorInvalidRequestException,
      dlmErrorLimitExceededException,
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
      params: TagResourceRequest.mapFields(pick(["ResourceArn"])),
      payload: TagResourceRequest.mapFields(pick(["Tags"])),
    },
    input: TagResourceRequest,
    output: Empty(200),
    errors: [
      dlmErrorInternalServerException,
      dlmErrorInvalidRequestException,
      dlmErrorLimitExceededException,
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
      params: UntagResourceRequest.mapFields(pick(["ResourceArn"])),
      query: UntagResourceRequest.mapFields(pick(["TagKeys"])).pipe(
        encodeKeys({
          TagKeys: "tagKeys",
        }),
      ),
    },
    input: UntagResourceRequest,
    output: Empty(200),
    errors: [
      dlmErrorInternalServerException,
      dlmErrorInvalidRequestException,
      dlmErrorLimitExceededException,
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
      params: UpdateLifecyclePolicyRequest.mapFields(pick(["PolicyId"])),
      payload: UpdateLifecyclePolicyRequest.mapFields(
        pick([
          "ExecutionRoleArn",
          "CreateInterval",
          "Description",
          "ExtendDeletion",
          "CrossRegionCopyConfiguration",
          "Exclusions",
          "State",
          "CrossRegionCopyTargets",
          "PolicyDetails",
          "RetainInterval",
          "CopyTags",
        ]),
      ),
    },
    input: UpdateLifecyclePolicyRequest,
    output: Empty(200),
    errors: [
      dlmErrorInternalServerException,
      dlmErrorInvalidRequestException,
      dlmErrorLimitExceededException,
      dlmErrorResourceNotFoundException,
    ],
  }) as const;

/** Creates an Amazon Data Lifecycle Manager lifecycle policy. Amazon Data Lifecycle Manager supports the following policy types: */
export const makeCreateLifecyclePolicy = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(dlmService)(createLifecyclePolicyOperation()),
  );

/** Deletes the specified lifecycle policy and halts the automated operations that the policy specified. Success means AWS accepted the request. */
export const makeDeleteLifecyclePolicy = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(dlmService)(deleteLifecyclePolicyOperation()),
  );

/** Gets summary information about all or the specified data lifecycle policies. */
export const makeGetLifecyclePolicies = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(dlmService)(getLifecyclePoliciesOperation()),
  );

/** Gets detailed information about the specified lifecycle policy. */
export const makeGetLifecyclePolicy = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(dlmService)(getLifecyclePolicyOperation()),
  );

/** Lists the tags for the specified resource. */
export const makeListTagsForResource = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(dlmService)(listTagsForResourceOperation()),
  );

/** Adds the specified tags to the specified resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(dlmService)(tagResourceOperation()),
  );

/** Removes the specified tags from the specified resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(dlmService)(untagResourceOperation()),
  );

/** Updates the specified lifecycle policy. Success means AWS accepted the request. */
export const makeUpdateLifecyclePolicy = () =>
  map(AwsClient, (aws) =>
    aws.bindOperation(dlmService)(updateLifecyclePolicyOperation()),
  );

/** The makeDLMClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeDLMClient = /* @__PURE__ */ map(AwsClient, (aws) => {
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
