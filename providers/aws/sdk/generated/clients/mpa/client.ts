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
  CancelSessionRequest as Schemas_CancelSessionRequest,
  ConflictException as Schemas_ConflictException,
  CreateApprovalTeamRequest as Schemas_CreateApprovalTeamRequest,
  CreateApprovalTeamResponseContent as Schemas_CreateApprovalTeamResponseContent,
  CreateIdentitySourceRequest as Schemas_CreateIdentitySourceRequest,
  CreateIdentitySourceResponseContent as Schemas_CreateIdentitySourceResponseContent,
  DeleteIdentitySourceRequest as Schemas_DeleteIdentitySourceRequest,
  DeleteInactiveApprovalTeamVersionRequest as Schemas_DeleteInactiveApprovalTeamVersionRequest,
  GetApprovalTeamRequest as Schemas_GetApprovalTeamRequest,
  GetApprovalTeamResponseContent as Schemas_GetApprovalTeamResponseContent,
  GetIdentitySourceRequest as Schemas_GetIdentitySourceRequest,
  GetIdentitySourceResponseContent as Schemas_GetIdentitySourceResponseContent,
  GetPolicyVersionRequest as Schemas_GetPolicyVersionRequest,
  GetPolicyVersionResponseContent as Schemas_GetPolicyVersionResponseContent,
  GetResourcePolicyRequest as Schemas_GetResourcePolicyRequest,
  GetResourcePolicyResponseContent as Schemas_GetResourcePolicyResponseContent,
  GetSessionRequest as Schemas_GetSessionRequest,
  GetSessionResponseContent as Schemas_GetSessionResponseContent,
  InternalServerException as Schemas_InternalServerException,
  InvalidParameterException as Schemas_InvalidParameterException,
  ListApprovalTeamsRequest as Schemas_ListApprovalTeamsRequest,
  ListApprovalTeamsResponseContent as Schemas_ListApprovalTeamsResponseContent,
  ListIdentitySourcesRequest as Schemas_ListIdentitySourcesRequest,
  ListIdentitySourcesResponseContent as Schemas_ListIdentitySourcesResponseContent,
  ListPoliciesRequest as Schemas_ListPoliciesRequest,
  ListPoliciesResponseContent as Schemas_ListPoliciesResponseContent,
  ListPolicyVersionsRequest as Schemas_ListPolicyVersionsRequest,
  ListPolicyVersionsResponseContent as Schemas_ListPolicyVersionsResponseContent,
  ListResourcePoliciesRequest as Schemas_ListResourcePoliciesRequest,
  ListResourcePoliciesResponseContent as Schemas_ListResourcePoliciesResponseContent,
  ListSessionsRequest as Schemas_ListSessionsRequest,
  ListSessionsResponseContent as Schemas_ListSessionsResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  StartActiveApprovalTeamDeletionRequest as Schemas_StartActiveApprovalTeamDeletionRequest,
  StartActiveApprovalTeamDeletionResponseContent as Schemas_StartActiveApprovalTeamDeletionResponseContent,
  StartApprovalTeamBaselineRequest as Schemas_StartApprovalTeamBaselineRequest,
  StartApprovalTeamBaselineResponseContent as Schemas_StartApprovalTeamBaselineResponseContent,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  TooManyTagsException as Schemas_TooManyTagsException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateApprovalTeamRequest as Schemas_UpdateApprovalTeamRequest,
  UpdateApprovalTeamResponseContent as Schemas_UpdateApprovalTeamResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const mpaService: AwsServiceDefinition = {
  service: "com.amazonaws.mpa#AWSFluffyCoreService",
  version: "2022-07-26",
  protocol: "restJson1",
  signingName: "mpa",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://mpa.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://mpa.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://mpa.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://mpa.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://mpa.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://mpa.{region}.api.amazonwebservices.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://mpa-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://mpa-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://mpa-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://mpa-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://mpa-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://mpa-fips.{region}.api.amazonwebservices.eu",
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

const mpaErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const mpaErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const mpaErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: Schemas_InternalServerException,
};

const mpaErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const mpaErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const mpaErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const mpaErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const mpaErrorInvalidParameterException = {
  name: "InvalidParameterException",
  retryable: null,
  schema: Schemas_InvalidParameterException,
};

const mpaErrorTooManyTagsException = {
  name: "TooManyTagsException",
  retryable: null,
  schema: Schemas_TooManyTagsException,
};

const cancelSessionOperation = () =>
  ({
    name: "CancelSession",
    method: "PUT",
    path: "/sessions/:SessionArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CancelSessionRequest.mapFields(
        FxStruct_pick(["SessionArn"]),
      ),
    },
    input: Schemas_CancelSessionRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      mpaErrorAccessDeniedException,
      mpaErrorConflictException,
      mpaErrorInternalServerException,
      mpaErrorResourceNotFoundException,
      mpaErrorThrottlingException,
      mpaErrorValidationException,
    ],
  }) as const;

const createApprovalTeamOperation = () =>
  ({
    name: "CreateApprovalTeam",
    method: "POST",
    path: "/approval-teams",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateApprovalTeamRequest.mapFields(
        FxStruct_pick([
          "ApprovalStrategy",
          "Description",
          "Policies",
          "Approvers",
          "ClientToken",
          "Tags",
          "Name",
        ]),
      ),
    },
    input: Schemas_CreateApprovalTeamRequest,
    output: Schemas_CreateApprovalTeamResponseContent,
    errors: [
      mpaErrorAccessDeniedException,
      mpaErrorConflictException,
      mpaErrorInternalServerException,
      mpaErrorServiceQuotaExceededException,
      mpaErrorThrottlingException,
      mpaErrorValidationException,
    ],
  }) as const;

const createIdentitySourceOperation = () =>
  ({
    name: "CreateIdentitySource",
    method: "POST",
    path: "/identity-sources",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateIdentitySourceRequest.mapFields(
        FxStruct_pick(["IdentitySourceParameters", "ClientToken", "Tags"]),
      ),
    },
    input: Schemas_CreateIdentitySourceRequest,
    output: Schemas_CreateIdentitySourceResponseContent,
    errors: [
      mpaErrorAccessDeniedException,
      mpaErrorInternalServerException,
      mpaErrorServiceQuotaExceededException,
      mpaErrorThrottlingException,
      mpaErrorValidationException,
    ],
  }) as const;

const deleteIdentitySourceOperation = () =>
  ({
    name: "DeleteIdentitySource",
    method: "DELETE",
    path: "/identity-sources/:IdentitySourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteIdentitySourceRequest.mapFields(
        FxStruct_pick(["IdentitySourceArn"]),
      ),
    },
    input: Schemas_DeleteIdentitySourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      mpaErrorAccessDeniedException,
      mpaErrorConflictException,
      mpaErrorInternalServerException,
      mpaErrorThrottlingException,
      mpaErrorValidationException,
    ],
  }) as const;

const deleteInactiveApprovalTeamVersionOperation = () =>
  ({
    name: "DeleteInactiveApprovalTeamVersion",
    method: "DELETE",
    path: "/approval-teams/:Arn/:VersionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteInactiveApprovalTeamVersionRequest.mapFields(
        FxStruct_pick(["VersionId", "Arn"]),
      ),
    },
    input: Schemas_DeleteInactiveApprovalTeamVersionRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      mpaErrorAccessDeniedException,
      mpaErrorConflictException,
      mpaErrorInternalServerException,
      mpaErrorResourceNotFoundException,
      mpaErrorThrottlingException,
      mpaErrorValidationException,
    ],
  }) as const;

const getApprovalTeamOperation = () =>
  ({
    name: "GetApprovalTeam",
    method: "GET",
    path: "/approval-teams/:Arn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetApprovalTeamRequest.mapFields(FxStruct_pick(["Arn"])),
    },
    input: Schemas_GetApprovalTeamRequest,
    output: Schemas_GetApprovalTeamResponseContent,
    errors: [
      mpaErrorAccessDeniedException,
      mpaErrorInternalServerException,
      mpaErrorResourceNotFoundException,
      mpaErrorThrottlingException,
      mpaErrorValidationException,
    ],
  }) as const;

const getIdentitySourceOperation = () =>
  ({
    name: "GetIdentitySource",
    method: "GET",
    path: "/identity-sources/:IdentitySourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetIdentitySourceRequest.mapFields(
        FxStruct_pick(["IdentitySourceArn"]),
      ),
    },
    input: Schemas_GetIdentitySourceRequest,
    output: Schemas_GetIdentitySourceResponseContent,
    errors: [
      mpaErrorAccessDeniedException,
      mpaErrorInternalServerException,
      mpaErrorResourceNotFoundException,
      mpaErrorThrottlingException,
      mpaErrorValidationException,
    ],
  }) as const;

const getPolicyVersionOperation = () =>
  ({
    name: "GetPolicyVersion",
    method: "GET",
    path: "/policy-versions/:PolicyVersionArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetPolicyVersionRequest.mapFields(
        FxStruct_pick(["PolicyVersionArn"]),
      ),
    },
    input: Schemas_GetPolicyVersionRequest,
    output: Schemas_GetPolicyVersionResponseContent,
    errors: [
      mpaErrorAccessDeniedException,
      mpaErrorInternalServerException,
      mpaErrorResourceNotFoundException,
      mpaErrorThrottlingException,
      mpaErrorValidationException,
    ],
  }) as const;

const getResourcePolicyOperation = () =>
  ({
    name: "GetResourcePolicy",
    method: "POST",
    path: "/GetResourcePolicy",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetResourcePolicyRequest.mapFields(
        FxStruct_pick(["ResourceArn", "PolicyType", "PolicyName"]),
      ),
    },
    input: Schemas_GetResourcePolicyRequest,
    output: Schemas_GetResourcePolicyResponseContent,
    errors: [
      mpaErrorAccessDeniedException,
      mpaErrorInvalidParameterException,
      mpaErrorResourceNotFoundException,
      mpaErrorThrottlingException,
      mpaErrorValidationException,
    ],
  }) as const;

const getSessionOperation = () =>
  ({
    name: "GetSession",
    method: "GET",
    path: "/sessions/:SessionArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetSessionRequest.mapFields(
        FxStruct_pick(["SessionArn"]),
      ),
    },
    input: Schemas_GetSessionRequest,
    output: Schemas_GetSessionResponseContent,
    errors: [
      mpaErrorAccessDeniedException,
      mpaErrorInternalServerException,
      mpaErrorResourceNotFoundException,
      mpaErrorThrottlingException,
      mpaErrorValidationException,
    ],
  }) as const;

const listApprovalTeamsOperation = () =>
  ({
    name: "ListApprovalTeams",
    method: "POST",
    path: "/approval-teams/?List",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListApprovalTeamsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListApprovalTeamsRequest,
    output: Schemas_ListApprovalTeamsResponseContent,
    errors: [
      mpaErrorAccessDeniedException,
      mpaErrorInternalServerException,
      mpaErrorThrottlingException,
      mpaErrorValidationException,
    ],
  }) as const;

const listIdentitySourcesOperation = () =>
  ({
    name: "ListIdentitySources",
    method: "POST",
    path: "/identity-sources/?List",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListIdentitySourcesRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListIdentitySourcesRequest,
    output: Schemas_ListIdentitySourcesResponseContent,
    errors: [
      mpaErrorAccessDeniedException,
      mpaErrorInternalServerException,
      mpaErrorThrottlingException,
      mpaErrorValidationException,
    ],
  }) as const;

const listPoliciesOperation = () =>
  ({
    name: "ListPolicies",
    method: "POST",
    path: "/policies/?List",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListPoliciesRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListPoliciesRequest,
    output: Schemas_ListPoliciesResponseContent,
    errors: [
      mpaErrorAccessDeniedException,
      mpaErrorInternalServerException,
      mpaErrorThrottlingException,
      mpaErrorValidationException,
    ],
  }) as const;

const listPolicyVersionsOperation = () =>
  ({
    name: "ListPolicyVersions",
    method: "POST",
    path: "/policies/:PolicyArn/?List",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListPolicyVersionsRequest.mapFields(
        FxStruct_pick(["PolicyArn"]),
      ),
      query: Schemas_ListPolicyVersionsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListPolicyVersionsRequest,
    output: Schemas_ListPolicyVersionsResponseContent,
    errors: [
      mpaErrorAccessDeniedException,
      mpaErrorInternalServerException,
      mpaErrorResourceNotFoundException,
      mpaErrorThrottlingException,
      mpaErrorValidationException,
    ],
  }) as const;

const listResourcePoliciesOperation = () =>
  ({
    name: "ListResourcePolicies",
    method: "POST",
    path: "/resource-policies/:ResourceArn/?List",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListResourcePoliciesRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
      query: Schemas_ListResourcePoliciesRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListResourcePoliciesRequest,
    output: Schemas_ListResourcePoliciesResponseContent,
    errors: [
      mpaErrorAccessDeniedException,
      mpaErrorInternalServerException,
      mpaErrorResourceNotFoundException,
      mpaErrorThrottlingException,
      mpaErrorValidationException,
    ],
  }) as const;

const listSessionsOperation = () =>
  ({
    name: "ListSessions",
    method: "POST",
    path: "/approval-teams/:ApprovalTeamArn/sessions/?List",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListSessionsRequest.mapFields(
        FxStruct_pick(["ApprovalTeamArn"]),
      ),
      payload: Schemas_ListSessionsRequest.mapFields(
        FxStruct_pick(["Filters", "NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListSessionsRequest,
    output: Schemas_ListSessionsResponseContent,
    errors: [
      mpaErrorAccessDeniedException,
      mpaErrorInternalServerException,
      mpaErrorResourceNotFoundException,
      mpaErrorThrottlingException,
      mpaErrorValidationException,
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
      mpaErrorAccessDeniedException,
      mpaErrorInternalServerException,
      mpaErrorResourceNotFoundException,
      mpaErrorThrottlingException,
      mpaErrorValidationException,
    ],
  }) as const;

const startActiveApprovalTeamDeletionOperation = () =>
  ({
    name: "StartActiveApprovalTeamDeletion",
    method: "POST",
    path: "/approval-teams/:Arn?Delete",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StartActiveApprovalTeamDeletionRequest.mapFields(
        FxStruct_pick(["Arn"]),
      ),
      payload: Schemas_StartActiveApprovalTeamDeletionRequest.mapFields(
        FxStruct_pick(["PendingWindowDays"]),
      ),
    },
    input: Schemas_StartActiveApprovalTeamDeletionRequest,
    output: Schemas_StartActiveApprovalTeamDeletionResponseContent,
    errors: [
      mpaErrorAccessDeniedException,
      mpaErrorConflictException,
      mpaErrorInternalServerException,
      mpaErrorResourceNotFoundException,
      mpaErrorThrottlingException,
      mpaErrorValidationException,
    ],
  }) as const;

const startApprovalTeamBaselineOperation = () =>
  ({
    name: "StartApprovalTeamBaseline",
    method: "POST",
    path: "/approval-teams/:Arn/baseline",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StartApprovalTeamBaselineRequest.mapFields(
        FxStruct_pick(["Arn"]),
      ),
      payload: Schemas_StartApprovalTeamBaselineRequest.mapFields(
        FxStruct_pick(["ApproverIds"]),
      ),
    },
    input: Schemas_StartApprovalTeamBaselineRequest,
    output: Schemas_StartApprovalTeamBaselineResponseContent,
    errors: [
      mpaErrorAccessDeniedException,
      mpaErrorInternalServerException,
      mpaErrorResourceNotFoundException,
      mpaErrorThrottlingException,
      mpaErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "PUT",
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
      mpaErrorAccessDeniedException,
      mpaErrorInternalServerException,
      mpaErrorResourceNotFoundException,
      mpaErrorThrottlingException,
      mpaErrorTooManyTagsException,
      mpaErrorValidationException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/tags/:ResourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
      payload: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["TagKeys"]),
      ),
    },
    input: Schemas_UntagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      mpaErrorAccessDeniedException,
      mpaErrorInternalServerException,
      mpaErrorResourceNotFoundException,
      mpaErrorThrottlingException,
      mpaErrorValidationException,
    ],
  }) as const;

const updateApprovalTeamOperation = () =>
  ({
    name: "UpdateApprovalTeam",
    method: "PATCH",
    path: "/approval-teams/:Arn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateApprovalTeamRequest.mapFields(
        FxStruct_pick(["Arn"]),
      ),
      payload: Schemas_UpdateApprovalTeamRequest.mapFields(
        FxStruct_pick([
          "ApprovalStrategy",
          "UpdateActions",
          "Description",
          "Approvers",
        ]),
      ),
    },
    input: Schemas_UpdateApprovalTeamRequest,
    output: Schemas_UpdateApprovalTeamResponseContent,
    errors: [
      mpaErrorAccessDeniedException,
      mpaErrorConflictException,
      mpaErrorInternalServerException,
      mpaErrorResourceNotFoundException,
      mpaErrorServiceQuotaExceededException,
      mpaErrorThrottlingException,
      mpaErrorValidationException,
    ],
  }) as const;

/** Cancels an approval session. For more information, see Session in the Multi-party approval User Guide. Success means AWS accepted the request. */
export const makeCancelSession = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mpaService)(cancelSessionOperation()),
  );

/** Creates a new approval team. For more information, see Approval team in the Multi-party approval User Guide. */
export const makeCreateApprovalTeam = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mpaService)(createApprovalTeamOperation()),
  );

/** Creates a new identity source. For more information, see Identity Source in the Multi-party approval User Guide. */
export const makeCreateIdentitySource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mpaService)(createIdentitySourceOperation()),
  );

/** Deletes an identity source. For more information, see Identity Source in the Multi-party approval User Guide. Success means AWS accepted the request. */
export const makeDeleteIdentitySource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mpaService)(deleteIdentitySourceOperation()),
  );

/** Deletes an inactive approval team. For more information, see Team health in the Multi-party approval User Guide. Success means AWS accepted the request. */
export const makeDeleteInactiveApprovalTeamVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mpaService)(deleteInactiveApprovalTeamVersionOperation()),
  );

/** Returns details for an approval team. */
export const makeGetApprovalTeam = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mpaService)(getApprovalTeamOperation()),
  );

/** Returns details for an identity source. For more information, see Identity Source in the Multi-party approval User Guide. */
export const makeGetIdentitySource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mpaService)(getIdentitySourceOperation()),
  );

/** Returns details for the version of a policy. Policies define the permissions for team resources. */
export const makeGetPolicyVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mpaService)(getPolicyVersionOperation()),
  );

/** Returns details about a policy for a resource. */
export const makeGetResourcePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mpaService)(getResourcePolicyOperation()),
  );

/** Returns details for an approval session. For more information, see Session in the Multi-party approval User Guide. */
export const makeGetSession = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mpaService)(getSessionOperation()),
  );

/** Returns a list of approval teams. This call returns one page. Use listApprovalTeamsPages to read subsequent pages. */
export const makeListApprovalTeams = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mpaService)(listApprovalTeamsOperation()),
  );

/** Returns a list of identity sources. For more information, see Identity Source in the Multi-party approval User Guide. This call returns one page. Use listIdentitySourcesPages to read subsequent pages. */
export const makeListIdentitySources = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mpaService)(listIdentitySourcesOperation()),
  );

/** Returns a list of policies. Policies define the permissions for team resources. This call returns one page. Use listPoliciesPages to read subsequent pages. */
export const makeListPolicies = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mpaService)(listPoliciesOperation()),
  );

/** Returns a list of the versions for policies. Policies define the permissions for team resources. This call returns one page. Use listPolicyVersionsPages to read subsequent pages. */
export const makeListPolicyVersions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mpaService)(listPolicyVersionsOperation()),
  );

/** Returns a list of policies for a resource. This call returns one page. Use listResourcePoliciesPages to read subsequent pages. */
export const makeListResourcePolicies = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mpaService)(listResourcePoliciesOperation()),
  );

/** Returns a list of approval sessions. For more information, see Session in the Multi-party approval User Guide. This call returns one page. Use listSessionsPages to read subsequent pages. */
export const makeListSessions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mpaService)(listSessionsOperation()),
  );

/** Returns a list of the tags for a resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mpaService)(listTagsForResourceOperation()),
  );

/** Starts the deletion process for an active approval team. */
export const makeStartActiveApprovalTeamDeletion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mpaService)(startActiveApprovalTeamDeletionOperation()),
  );

/** Starts a baseline session for specified approvers on an ACTIVE approval team. */
export const makeStartApprovalTeamBaseline = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mpaService)(startApprovalTeamBaselineOperation()),
  );

/** Creates or updates a resource tag. Each tag is a label consisting of a user-defined key and value. Tags can help you manage, identify, organize, search for, and filter resources. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mpaService)(tagResourceOperation()),
  );

/** Removes a resource tag. Each tag is a label consisting of a user-defined key and value. Tags can help you manage, identify, organize, search for, and filter resources. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mpaService)(untagResourceOperation()),
  );

/** Updates an approval team. You can request to update the team description, approval threshold, and approvers in the team. */
export const makeUpdateApprovalTeam = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mpaService)(updateApprovalTeamOperation()),
  );

/** The makeMPAClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeMPAClient = /* @__PURE__ */ FxEffect_map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(mpaService);
  const bindOperationPages = aws.bindOperationPages(mpaService);
  const listApprovalTeamsOperationDefinition = listApprovalTeamsOperation();
  const listIdentitySourcesOperationDefinition = listIdentitySourcesOperation();
  const listPoliciesOperationDefinition = listPoliciesOperation();
  const listPolicyVersionsOperationDefinition = listPolicyVersionsOperation();
  const listResourcePoliciesOperationDefinition =
    listResourcePoliciesOperation();
  const listSessionsOperationDefinition = listSessionsOperation();
  return {
    /** Cancels an approval session. For more information, see Session in the Multi-party approval User Guide. Success means AWS accepted the request. */
    cancelSession: bindOperation(cancelSessionOperation()),
    /** Creates a new approval team. For more information, see Approval team in the Multi-party approval User Guide. */
    createApprovalTeam: bindOperation(createApprovalTeamOperation()),
    /** Creates a new identity source. For more information, see Identity Source in the Multi-party approval User Guide. */
    createIdentitySource: bindOperation(createIdentitySourceOperation()),
    /** Deletes an identity source. For more information, see Identity Source in the Multi-party approval User Guide. Success means AWS accepted the request. */
    deleteIdentitySource: bindOperation(deleteIdentitySourceOperation()),
    /** Deletes an inactive approval team. For more information, see Team health in the Multi-party approval User Guide. Success means AWS accepted the request. */
    deleteInactiveApprovalTeamVersion: bindOperation(
      deleteInactiveApprovalTeamVersionOperation(),
    ),
    /** Returns details for an approval team. */
    getApprovalTeam: bindOperation(getApprovalTeamOperation()),
    /** Returns details for an identity source. For more information, see Identity Source in the Multi-party approval User Guide. */
    getIdentitySource: bindOperation(getIdentitySourceOperation()),
    /** Returns details for the version of a policy. Policies define the permissions for team resources. */
    getPolicyVersion: bindOperation(getPolicyVersionOperation()),
    /** Returns details about a policy for a resource. */
    getResourcePolicy: bindOperation(getResourcePolicyOperation()),
    /** Returns details for an approval session. For more information, see Session in the Multi-party approval User Guide. */
    getSession: bindOperation(getSessionOperation()),
    /** Returns a list of approval teams. This call returns one page. Use listApprovalTeamsPages to read subsequent pages. */
    listApprovalTeams: bindOperation(listApprovalTeamsOperationDefinition),
    /** Returns a list of identity sources. For more information, see Identity Source in the Multi-party approval User Guide. This call returns one page. Use listIdentitySourcesPages to read subsequent pages. */
    listIdentitySources: bindOperation(listIdentitySourcesOperationDefinition),
    /** Returns a list of policies. Policies define the permissions for team resources. This call returns one page. Use listPoliciesPages to read subsequent pages. */
    listPolicies: bindOperation(listPoliciesOperationDefinition),
    /** Returns a list of the versions for policies. Policies define the permissions for team resources. This call returns one page. Use listPolicyVersionsPages to read subsequent pages. */
    listPolicyVersions: bindOperation(listPolicyVersionsOperationDefinition),
    /** Returns a list of policies for a resource. This call returns one page. Use listResourcePoliciesPages to read subsequent pages. */
    listResourcePolicies: bindOperation(
      listResourcePoliciesOperationDefinition,
    ),
    /** Returns a list of approval sessions. For more information, see Session in the Multi-party approval User Guide. This call returns one page. Use listSessionsPages to read subsequent pages. */
    listSessions: bindOperation(listSessionsOperationDefinition),
    /** Returns a list of the tags for a resource. */
    listTagsForResource: bindOperation(listTagsForResourceOperation()),
    /** Starts the deletion process for an active approval team. */
    startActiveApprovalTeamDeletion: bindOperation(
      startActiveApprovalTeamDeletionOperation(),
    ),
    /** Starts a baseline session for specified approvers on an ACTIVE approval team. */
    startApprovalTeamBaseline: bindOperation(
      startApprovalTeamBaselineOperation(),
    ),
    /** Creates or updates a resource tag. Each tag is a label consisting of a user-defined key and value. Tags can help you manage, identify, organize, search for, and filter resources. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation()),
    /** Removes a resource tag. Each tag is a label consisting of a user-defined key and value. Tags can help you manage, identify, organize, search for, and filter resources. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation()),
    /** Updates an approval team. You can request to update the team description, approval threshold, and approvers in the team. */
    updateApprovalTeam: bindOperation(updateApprovalTeamOperation()),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listApprovalTeamsPages: bindOperationPages(
      listApprovalTeamsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listIdentitySourcesPages: bindOperationPages(
      listIdentitySourcesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPoliciesPages: bindOperationPages(listPoliciesOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPolicyVersionsPages: bindOperationPages(
      listPolicyVersionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listResourcePoliciesPages: bindOperationPages(
      listResourcePoliciesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listSessionsPages: bindOperationPages(listSessionsOperationDefinition),
  };
});
