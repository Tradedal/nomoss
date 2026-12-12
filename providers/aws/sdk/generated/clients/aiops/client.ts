import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { Empty as HttpApiSchema_Empty } from "effect/http-api/HttpApiSchema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  ConflictException as Schemas_ConflictException,
  CreateInvestigationGroupInput as Schemas_CreateInvestigationGroupInput,
  CreateInvestigationGroupResponseContent as Schemas_CreateInvestigationGroupResponseContent,
  DeleteInvestigationGroupPolicyRequest as Schemas_DeleteInvestigationGroupPolicyRequest,
  DeleteInvestigationGroupRequest as Schemas_DeleteInvestigationGroupRequest,
  ForbiddenException as Schemas_ForbiddenException,
  GetInvestigationGroupPolicyRequest as Schemas_GetInvestigationGroupPolicyRequest,
  GetInvestigationGroupPolicyResponseContent as Schemas_GetInvestigationGroupPolicyResponseContent,
  GetInvestigationGroupRequest as Schemas_GetInvestigationGroupRequest,
  GetInvestigationGroupResponseContent as Schemas_GetInvestigationGroupResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListInvestigationGroupsInput as Schemas_ListInvestigationGroupsInput,
  ListInvestigationGroupsResponseContent as Schemas_ListInvestigationGroupsResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  PutInvestigationGroupPolicyRequest as Schemas_PutInvestigationGroupPolicyRequest,
  PutInvestigationGroupPolicyResponseContent as Schemas_PutInvestigationGroupPolicyResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateInvestigationGroupRequest as Schemas_UpdateInvestigationGroupRequest,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const aiOpsService: AwsServiceDefinition = {
  service: "com.amazonaws.aiops#AIOps",
  version: "2018-05-10",
  protocol: "restJson1",
  signingName: "aiops",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://aiops.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://aiops.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://aiops.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://aiops.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://aiops.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://aiops.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://aiops-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://aiops-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://aiops-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://aiops-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://aiops-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://aiops-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://aiops.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://aiops.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://aiops.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://aiops.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://aiops.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://aiops.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://aiops-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://aiops-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://aiops-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://aiops-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://aiops-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://aiops-fips.{region}.api.amazonwebservices.eu",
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

const aiOpsErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const aiOpsErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const aiOpsErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const aiOpsErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const aiOpsErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const aiOpsErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const aiOpsErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const aiOpsErrorForbiddenException = {
  name: "ForbiddenException",
  retryable: null,
  schema: Schemas_ForbiddenException,
};

const createInvestigationGroupOperation = () =>
  ({
    name: "CreateInvestigationGroup",
    method: "POST",
    path: "/investigationGroups",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateInvestigationGroupInput.mapFields(
        FxStruct_pick([
          "tagKeyBoundaries",
          "retentionInDays",
          "isCloudTrailEventHistoryEnabled",
          "chatbotNotificationChannel",
          "roleArn",
          "name",
          "encryptionConfiguration",
          "crossAccountConfigurations",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateInvestigationGroupInput,
    output: Schemas_CreateInvestigationGroupResponseContent,
    errors: [
      aiOpsErrorAccessDeniedException,
      aiOpsErrorConflictException,
      aiOpsErrorInternalServerException,
      aiOpsErrorResourceNotFoundException,
      aiOpsErrorServiceQuotaExceededException,
      aiOpsErrorThrottlingException,
      aiOpsErrorValidationException,
      aiOpsErrorForbiddenException,
    ],
  }) as const;

const deleteInvestigationGroupOperation = () =>
  ({
    name: "DeleteInvestigationGroup",
    method: "DELETE",
    path: "/investigationGroups/:identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteInvestigationGroupRequest.mapFields(
        FxStruct_pick(["identifier"]),
      ),
    },
    input: Schemas_DeleteInvestigationGroupRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      aiOpsErrorAccessDeniedException,
      aiOpsErrorInternalServerException,
      aiOpsErrorResourceNotFoundException,
      aiOpsErrorThrottlingException,
      aiOpsErrorConflictException,
      aiOpsErrorForbiddenException,
      aiOpsErrorValidationException,
    ],
  }) as const;

const deleteInvestigationGroupPolicyOperation = () =>
  ({
    name: "DeleteInvestigationGroupPolicy",
    method: "DELETE",
    path: "/investigationGroups/:identifier/policy",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteInvestigationGroupPolicyRequest.mapFields(
        FxStruct_pick(["identifier"]),
      ),
    },
    input: Schemas_DeleteInvestigationGroupPolicyRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      aiOpsErrorAccessDeniedException,
      aiOpsErrorInternalServerException,
      aiOpsErrorResourceNotFoundException,
      aiOpsErrorThrottlingException,
      aiOpsErrorValidationException,
      aiOpsErrorConflictException,
      aiOpsErrorForbiddenException,
    ],
  }) as const;

const getInvestigationGroupOperation = () =>
  ({
    name: "GetInvestigationGroup",
    method: "GET",
    path: "/investigationGroups/:identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetInvestigationGroupRequest.mapFields(
        FxStruct_pick(["identifier"]),
      ),
    },
    input: Schemas_GetInvestigationGroupRequest,
    output: Schemas_GetInvestigationGroupResponseContent,
    errors: [
      aiOpsErrorAccessDeniedException,
      aiOpsErrorInternalServerException,
      aiOpsErrorResourceNotFoundException,
      aiOpsErrorThrottlingException,
      aiOpsErrorConflictException,
      aiOpsErrorForbiddenException,
      aiOpsErrorValidationException,
    ],
  }) as const;

const getInvestigationGroupPolicyOperation = () =>
  ({
    name: "GetInvestigationGroupPolicy",
    method: "GET",
    path: "/investigationGroups/:identifier/policy",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetInvestigationGroupPolicyRequest.mapFields(
        FxStruct_pick(["identifier"]),
      ),
    },
    input: Schemas_GetInvestigationGroupPolicyRequest,
    output: Schemas_GetInvestigationGroupPolicyResponseContent,
    errors: [
      aiOpsErrorAccessDeniedException,
      aiOpsErrorInternalServerException,
      aiOpsErrorResourceNotFoundException,
      aiOpsErrorThrottlingException,
      aiOpsErrorValidationException,
      aiOpsErrorConflictException,
      aiOpsErrorForbiddenException,
    ],
  }) as const;

const listInvestigationGroupsOperation = () =>
  ({
    name: "ListInvestigationGroups",
    method: "GET",
    path: "/investigationGroups",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListInvestigationGroupsInput.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListInvestigationGroupsInput,
    output: Schemas_ListInvestigationGroupsResponseContent,
    errors: [
      aiOpsErrorAccessDeniedException,
      aiOpsErrorInternalServerException,
      aiOpsErrorThrottlingException,
      aiOpsErrorConflictException,
      aiOpsErrorForbiddenException,
      aiOpsErrorResourceNotFoundException,
      aiOpsErrorValidationException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListTagsForResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponseContent,
    errors: [
      aiOpsErrorAccessDeniedException,
      aiOpsErrorConflictException,
      aiOpsErrorInternalServerException,
      aiOpsErrorResourceNotFoundException,
      aiOpsErrorThrottlingException,
      aiOpsErrorValidationException,
      aiOpsErrorForbiddenException,
    ],
  }) as const;

const putInvestigationGroupPolicyOperation = () =>
  ({
    name: "PutInvestigationGroupPolicy",
    method: "POST",
    path: "/investigationGroups/:identifier/policy",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PutInvestigationGroupPolicyRequest.mapFields(
        FxStruct_pick(["identifier"]),
      ),
      payload: Schemas_PutInvestigationGroupPolicyRequest.mapFields(
        FxStruct_pick(["policy"]),
      ),
    },
    input: Schemas_PutInvestigationGroupPolicyRequest,
    output: Schemas_PutInvestigationGroupPolicyResponseContent,
    errors: [
      aiOpsErrorAccessDeniedException,
      aiOpsErrorConflictException,
      aiOpsErrorInternalServerException,
      aiOpsErrorResourceNotFoundException,
      aiOpsErrorThrottlingException,
      aiOpsErrorValidationException,
      aiOpsErrorForbiddenException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      payload: Schemas_TagResourceRequest.mapFields(FxStruct_pick(["tags"])),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      aiOpsErrorAccessDeniedException,
      aiOpsErrorConflictException,
      aiOpsErrorInternalServerException,
      aiOpsErrorResourceNotFoundException,
      aiOpsErrorThrottlingException,
      aiOpsErrorValidationException,
      aiOpsErrorForbiddenException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      query: Schemas_UntagResourceRequest.mapFields(FxStruct_pick(["tagKeys"])),
    },
    input: Schemas_UntagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      aiOpsErrorAccessDeniedException,
      aiOpsErrorConflictException,
      aiOpsErrorInternalServerException,
      aiOpsErrorResourceNotFoundException,
      aiOpsErrorThrottlingException,
      aiOpsErrorValidationException,
      aiOpsErrorForbiddenException,
    ],
  }) as const;

const updateInvestigationGroupOperation = () =>
  ({
    name: "UpdateInvestigationGroup",
    method: "PATCH",
    path: "/investigationGroups/:identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateInvestigationGroupRequest.mapFields(
        FxStruct_pick(["identifier"]),
      ),
      payload: Schemas_UpdateInvestigationGroupRequest.mapFields(
        FxStruct_pick([
          "tagKeyBoundaries",
          "isCloudTrailEventHistoryEnabled",
          "chatbotNotificationChannel",
          "roleArn",
          "encryptionConfiguration",
          "crossAccountConfigurations",
        ]),
      ),
    },
    input: Schemas_UpdateInvestigationGroupRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      aiOpsErrorAccessDeniedException,
      aiOpsErrorConflictException,
      aiOpsErrorInternalServerException,
      aiOpsErrorResourceNotFoundException,
      aiOpsErrorThrottlingException,
      aiOpsErrorValidationException,
      aiOpsErrorForbiddenException,
    ],
  }) as const;

/** Creates an investigation group in your account. Creating an investigation group is a one-time setup task for each Region in your account. It is a necessary task to be able to perform investigations. */
export const makeCreateInvestigationGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(aiOpsService)(createInvestigationGroupOperation()),
  );

/** Deletes the specified investigation group from your account. You can currently have one investigation group per Region in your account. After you delete an investigation group, you can later create a new investigation group in the same Region. Success means AWS accepted the request. */
export const makeDeleteInvestigationGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(aiOpsService)(deleteInvestigationGroupOperation()),
  );

/** Removes the IAM resource policy from being associated with the investigation group that you specify. Success means AWS accepted the request. */
export const makeDeleteInvestigationGroupPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(aiOpsService)(deleteInvestigationGroupPolicyOperation()),
  );

/** Returns the configuration information for the specified investigation group. */
export const makeGetInvestigationGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(aiOpsService)(getInvestigationGroupOperation()),
  );

/** Returns the JSON of the IAM resource policy associated with the specified investigation group in a string. For example, {\"Version\":\"2012-10-17\",\"Statement\":[{\"Effect\":\"Allow\",\"Principal\":{\"Service\":\"aiops.alarms.cloudwatch.amazonaws.com\"},\"Action\":[\"aiops:CreateInvestigation\",\"aiops:CreateInvestigationEvent\"],\"Resource\":\"*\",\"Condition\":{\"StringEquals\":{\"aws:SourceAccount\":\"111122223333\"},\"ArnLike\":{\"aws:SourceArn\":\"arn:aws:cloudwatch:us-east-1:111122223333:alarm:*\"}}}]}. */
export const makeGetInvestigationGroupPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(aiOpsService)(getInvestigationGroupPolicyOperation()),
  );

/** Returns the ARN and name of each investigation group in the account. This call returns one page. Use listInvestigationGroupsPages to read subsequent pages. */
export const makeListInvestigationGroups = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(aiOpsService)(listInvestigationGroupsOperation()),
  );

/** Displays the tags associated with a CloudWatch investigations resource. Currently, investigation groups support tagging. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(aiOpsService)(listTagsForResourceOperation()),
  );

/** Creates an IAM resource policy and assigns it to the specified investigation group. */
export const makePutInvestigationGroupPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(aiOpsService)(putInvestigationGroupPolicyOperation()),
  );

/** Assigns one or more tags (key-value pairs) to the specified resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(aiOpsService)(tagResourceOperation()),
  );

/** Removes one or more tags from the specified resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(aiOpsService)(untagResourceOperation()),
  );

/** Updates the configuration of the specified investigation group. Success means AWS accepted the request. */
export const makeUpdateInvestigationGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(aiOpsService)(updateInvestigationGroupOperation()),
  );

/** The makeAIOpsClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeAIOpsClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(aiOpsService);
    const bindOperationPages = aws.bindOperationPages(aiOpsService);
    const listInvestigationGroupsOperationDefinition =
      listInvestigationGroupsOperation();
    return {
      /** Creates an investigation group in your account. Creating an investigation group is a one-time setup task for each Region in your account. It is a necessary task to be able to perform investigations. */
      createInvestigationGroup: bindOperation(
        createInvestigationGroupOperation(),
      ),
      /** Deletes the specified investigation group from your account. You can currently have one investigation group per Region in your account. After you delete an investigation group, you can later create a new investigation group in the same Region. Success means AWS accepted the request. */
      deleteInvestigationGroup: bindOperation(
        deleteInvestigationGroupOperation(),
      ),
      /** Removes the IAM resource policy from being associated with the investigation group that you specify. Success means AWS accepted the request. */
      deleteInvestigationGroupPolicy: bindOperation(
        deleteInvestigationGroupPolicyOperation(),
      ),
      /** Returns the configuration information for the specified investigation group. */
      getInvestigationGroup: bindOperation(getInvestigationGroupOperation()),
      /** Returns the JSON of the IAM resource policy associated with the specified investigation group in a string. For example, {\"Version\":\"2012-10-17\",\"Statement\":[{\"Effect\":\"Allow\",\"Principal\":{\"Service\":\"aiops.alarms.cloudwatch.amazonaws.com\"},\"Action\":[\"aiops:CreateInvestigation\",\"aiops:CreateInvestigationEvent\"],\"Resource\":\"*\",\"Condition\":{\"StringEquals\":{\"aws:SourceAccount\":\"111122223333\"},\"ArnLike\":{\"aws:SourceArn\":\"arn:aws:cloudwatch:us-east-1:111122223333:alarm:*\"}}}]}. */
      getInvestigationGroupPolicy: bindOperation(
        getInvestigationGroupPolicyOperation(),
      ),
      /** Returns the ARN and name of each investigation group in the account. This call returns one page. Use listInvestigationGroupsPages to read subsequent pages. */
      listInvestigationGroups: bindOperation(
        listInvestigationGroupsOperationDefinition,
      ),
      /** Displays the tags associated with a CloudWatch investigations resource. Currently, investigation groups support tagging. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Creates an IAM resource policy and assigns it to the specified investigation group. */
      putInvestigationGroupPolicy: bindOperation(
        putInvestigationGroupPolicyOperation(),
      ),
      /** Assigns one or more tags (key-value pairs) to the specified resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes one or more tags from the specified resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates the configuration of the specified investigation group. Success means AWS accepted the request. */
      updateInvestigationGroup: bindOperation(
        updateInvestigationGroupOperation(),
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listInvestigationGroupsPages: bindOperationPages(
        listInvestigationGroupsOperationDefinition,
      ),
    };
  },
);
