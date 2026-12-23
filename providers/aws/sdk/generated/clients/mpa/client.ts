import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { Empty } from "effect/http-api/HttpApiSchema";
import { pick } from "effect/Struct";
import {
  AccessDeniedException,
  CancelSessionRequest,
  ConflictException,
  CreateApprovalTeamRequest,
  CreateApprovalTeamResponseContent,
  CreateIdentitySourceRequest,
  CreateIdentitySourceResponseContent,
  DeleteIdentitySourceRequest,
  DeleteInactiveApprovalTeamVersionRequest,
  GetApprovalTeamRequest,
  GetApprovalTeamResponseContent,
  GetIdentitySourceRequest,
  GetIdentitySourceResponseContent,
  GetPolicyVersionRequest,
  GetPolicyVersionResponseContent,
  GetResourcePolicyRequest,
  GetResourcePolicyResponseContent,
  GetSessionRequest,
  GetSessionResponseContent,
  InternalServerException,
  InvalidParameterException,
  ListApprovalTeamsRequest,
  ListApprovalTeamsResponseContent,
  ListIdentitySourcesRequest,
  ListIdentitySourcesResponseContent,
  ListPoliciesRequest,
  ListPoliciesResponseContent,
  ListPolicyVersionsRequest,
  ListPolicyVersionsResponseContent,
  ListResourcePoliciesRequest,
  ListResourcePoliciesResponseContent,
  ListSessionsRequest,
  ListSessionsResponseContent,
  ListTagsForResourceRequest,
  ListTagsForResourceResponseContent,
  ResourceNotFoundException,
  ServiceQuotaExceededException,
  StartActiveApprovalTeamDeletionRequest,
  StartActiveApprovalTeamDeletionResponseContent,
  StartApprovalTeamBaselineRequest,
  StartApprovalTeamBaselineResponseContent,
  TagResourceRequest,
  ThrottlingException,
  TooManyTagsException,
  UntagResourceRequest,
  UpdateApprovalTeamRequest,
  UpdateApprovalTeamResponseContent,
  ValidationException,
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
  schema: AccessDeniedException,
};

const mpaErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const mpaErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: InternalServerException,
};

const mpaErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const mpaErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: ThrottlingException,
};

const mpaErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const mpaErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const mpaErrorInvalidParameterException = {
  name: "InvalidParameterException",
  retryable: null,
  schema: InvalidParameterException,
};

const mpaErrorTooManyTagsException = {
  name: "TooManyTagsException",
  retryable: null,
  schema: TooManyTagsException,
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
      params: CancelSessionRequest.mapFields(pick(["SessionArn"])),
    },
    input: CancelSessionRequest,
    output: Empty(200),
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
      payload: CreateApprovalTeamRequest.mapFields(
        pick([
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
    input: CreateApprovalTeamRequest,
    output: CreateApprovalTeamResponseContent,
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
      payload: CreateIdentitySourceRequest.mapFields(
        pick(["IdentitySourceParameters", "ClientToken", "Tags"]),
      ),
    },
    input: CreateIdentitySourceRequest,
    output: CreateIdentitySourceResponseContent,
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
      params: DeleteIdentitySourceRequest.mapFields(
        pick(["IdentitySourceArn"]),
      ),
    },
    input: DeleteIdentitySourceRequest,
    output: Empty(200),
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
      params: DeleteInactiveApprovalTeamVersionRequest.mapFields(
        pick(["VersionId", "Arn"]),
      ),
    },
    input: DeleteInactiveApprovalTeamVersionRequest,
    output: Empty(200),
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
      params: GetApprovalTeamRequest.mapFields(pick(["Arn"])),
    },
    input: GetApprovalTeamRequest,
    output: GetApprovalTeamResponseContent,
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
      params: GetIdentitySourceRequest.mapFields(pick(["IdentitySourceArn"])),
    },
    input: GetIdentitySourceRequest,
    output: GetIdentitySourceResponseContent,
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
      params: GetPolicyVersionRequest.mapFields(pick(["PolicyVersionArn"])),
    },
    input: GetPolicyVersionRequest,
    output: GetPolicyVersionResponseContent,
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
      payload: GetResourcePolicyRequest.mapFields(
        pick(["ResourceArn", "PolicyType", "PolicyName"]),
      ),
    },
    input: GetResourcePolicyRequest,
    output: GetResourcePolicyResponseContent,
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
      params: GetSessionRequest.mapFields(pick(["SessionArn"])),
    },
    input: GetSessionRequest,
    output: GetSessionResponseContent,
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
      query: ListApprovalTeamsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ),
    },
    input: ListApprovalTeamsRequest,
    output: ListApprovalTeamsResponseContent,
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
      query: ListIdentitySourcesRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ),
    },
    input: ListIdentitySourcesRequest,
    output: ListIdentitySourcesResponseContent,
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
      query: ListPoliciesRequest.mapFields(pick(["NextToken", "MaxResults"])),
    },
    input: ListPoliciesRequest,
    output: ListPoliciesResponseContent,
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
      params: ListPolicyVersionsRequest.mapFields(pick(["PolicyArn"])),
      query: ListPolicyVersionsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ),
    },
    input: ListPolicyVersionsRequest,
    output: ListPolicyVersionsResponseContent,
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
      params: ListResourcePoliciesRequest.mapFields(pick(["ResourceArn"])),
      query: ListResourcePoliciesRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ),
    },
    input: ListResourcePoliciesRequest,
    output: ListResourcePoliciesResponseContent,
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
      params: ListSessionsRequest.mapFields(pick(["ApprovalTeamArn"])),
      payload: ListSessionsRequest.mapFields(
        pick(["Filters", "NextToken", "MaxResults"]),
      ),
    },
    input: ListSessionsRequest,
    output: ListSessionsResponseContent,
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
      params: ListTagsForResourceRequest.mapFields(pick(["ResourceArn"])),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponseContent,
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
      params: StartActiveApprovalTeamDeletionRequest.mapFields(pick(["Arn"])),
      payload: StartActiveApprovalTeamDeletionRequest.mapFields(
        pick(["PendingWindowDays"]),
      ),
    },
    input: StartActiveApprovalTeamDeletionRequest,
    output: StartActiveApprovalTeamDeletionResponseContent,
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
      params: StartApprovalTeamBaselineRequest.mapFields(pick(["Arn"])),
      payload: StartApprovalTeamBaselineRequest.mapFields(
        pick(["ApproverIds"]),
      ),
    },
    input: StartApprovalTeamBaselineRequest,
    output: StartApprovalTeamBaselineResponseContent,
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
      params: TagResourceRequest.mapFields(pick(["ResourceArn"])),
      payload: TagResourceRequest.mapFields(pick(["Tags"])),
    },
    input: TagResourceRequest,
    output: Empty(200),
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
      params: UntagResourceRequest.mapFields(pick(["ResourceArn"])),
      payload: UntagResourceRequest.mapFields(pick(["TagKeys"])),
    },
    input: UntagResourceRequest,
    output: Empty(200),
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
      params: UpdateApprovalTeamRequest.mapFields(pick(["Arn"])),
      payload: UpdateApprovalTeamRequest.mapFields(
        pick(["ApprovalStrategy", "UpdateActions", "Description", "Approvers"]),
      ),
    },
    input: UpdateApprovalTeamRequest,
    output: UpdateApprovalTeamResponseContent,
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
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mpaService)(cancelSessionOperation()),
  );

/** Creates a new approval team. For more information, see Approval team in the Multi-party approval User Guide. */
export const makeCreateApprovalTeam = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mpaService)(createApprovalTeamOperation()),
  );

/** Creates a new identity source. For more information, see Identity Source in the Multi-party approval User Guide. */
export const makeCreateIdentitySource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mpaService)(createIdentitySourceOperation()),
  );

/** Deletes an identity source. For more information, see Identity Source in the Multi-party approval User Guide. Success means AWS accepted the request. */
export const makeDeleteIdentitySource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mpaService)(deleteIdentitySourceOperation()),
  );

/** Deletes an inactive approval team. For more information, see Team health in the Multi-party approval User Guide. Success means AWS accepted the request. */
export const makeDeleteInactiveApprovalTeamVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mpaService)(deleteInactiveApprovalTeamVersionOperation()),
  );

/** Returns details for an approval team. */
export const makeGetApprovalTeam = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mpaService)(getApprovalTeamOperation()),
  );

/** Returns details for an identity source. For more information, see Identity Source in the Multi-party approval User Guide. */
export const makeGetIdentitySource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mpaService)(getIdentitySourceOperation()),
  );

/** Returns details for the version of a policy. Policies define the permissions for team resources. */
export const makeGetPolicyVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mpaService)(getPolicyVersionOperation()),
  );

/** Returns details about a policy for a resource. */
export const makeGetResourcePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mpaService)(getResourcePolicyOperation()),
  );

/** Returns details for an approval session. For more information, see Session in the Multi-party approval User Guide. */
export const makeGetSession = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mpaService)(getSessionOperation()),
  );

/** Returns a list of approval teams. This call returns one page. Use listApprovalTeamsPages to read subsequent pages. */
export const makeListApprovalTeams = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mpaService)(listApprovalTeamsOperation()),
  );

/** Returns a list of identity sources. For more information, see Identity Source in the Multi-party approval User Guide. This call returns one page. Use listIdentitySourcesPages to read subsequent pages. */
export const makeListIdentitySources = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mpaService)(listIdentitySourcesOperation()),
  );

/** Returns a list of policies. Policies define the permissions for team resources. This call returns one page. Use listPoliciesPages to read subsequent pages. */
export const makeListPolicies = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mpaService)(listPoliciesOperation()),
  );

/** Returns a list of the versions for policies. Policies define the permissions for team resources. This call returns one page. Use listPolicyVersionsPages to read subsequent pages. */
export const makeListPolicyVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mpaService)(listPolicyVersionsOperation()),
  );

/** Returns a list of policies for a resource. This call returns one page. Use listResourcePoliciesPages to read subsequent pages. */
export const makeListResourcePolicies = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mpaService)(listResourcePoliciesOperation()),
  );

/** Returns a list of approval sessions. For more information, see Session in the Multi-party approval User Guide. This call returns one page. Use listSessionsPages to read subsequent pages. */
export const makeListSessions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mpaService)(listSessionsOperation()),
  );

/** Returns a list of the tags for a resource. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mpaService)(listTagsForResourceOperation()),
  );

/** Starts the deletion process for an active approval team. */
export const makeStartActiveApprovalTeamDeletion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mpaService)(startActiveApprovalTeamDeletionOperation()),
  );

/** Starts a baseline session for specified approvers on an ACTIVE approval team. */
export const makeStartApprovalTeamBaseline = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mpaService)(startApprovalTeamBaselineOperation()),
  );

/** Creates or updates a resource tag. Each tag is a label consisting of a user-defined key and value. Tags can help you manage, identify, organize, search for, and filter resources. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mpaService)(tagResourceOperation()),
  );

/** Removes a resource tag. Each tag is a label consisting of a user-defined key and value. Tags can help you manage, identify, organize, search for, and filter resources. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mpaService)(untagResourceOperation()),
  );

/** Updates an approval team. You can request to update the team description, approval threshold, and approvers in the team. */
export const makeUpdateApprovalTeam = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mpaService)(updateApprovalTeamOperation()),
  );

/** The makeMPAClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeMPAClient = /* @__PURE__ */ map(AwsClient, (aws) => {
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
