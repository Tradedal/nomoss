import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { Empty } from "effect/http-api/HttpApiSchema";
import { encodeKeys } from "effect/Schema";
import { pick } from "effect/Struct";
import {
  AcceptInvitationRequest,
  AccessDeniedException,
  BatchGetGraphMemberDatasourcesRequest,
  BatchGetGraphMemberDatasourcesResponseContent,
  BatchGetMembershipDatasourcesRequest,
  BatchGetMembershipDatasourcesResponseContent,
  ConflictException,
  CreateGraphRequest,
  CreateGraphResponseContent,
  CreateMembersRequest,
  CreateMembersResponseContent,
  DeleteGraphRequest,
  DeleteMembersRequest,
  DeleteMembersResponseContent,
  DescribeOrganizationConfigurationRequest,
  DescribeOrganizationConfigurationResponseContent,
  DisassociateMembershipRequest,
  EnableOrganizationAdminAccountRequest,
  GetInvestigationRequest,
  GetInvestigationResponseContent,
  GetMembersRequest,
  GetMembersResponseContent,
  InternalServerException,
  ListDatasourcePackagesRequest,
  ListDatasourcePackagesResponseContent,
  ListGraphsRequest,
  ListGraphsResponseContent,
  ListIndicatorsRequest,
  ListIndicatorsResponseContent,
  ListInvestigationsRequest,
  ListInvestigationsResponseContent,
  ListInvitationsRequest,
  ListInvitationsResponseContent,
  ListMembersRequest,
  ListMembersResponseContent,
  ListOrganizationAdminAccountsRequest,
  ListOrganizationAdminAccountsResponseContent,
  ListTagsForResourceRequest,
  ListTagsForResourceResponseContent,
  RejectInvitationRequest,
  ResourceNotFoundException,
  ServiceQuotaExceededException,
  StartInvestigationRequest,
  StartInvestigationResponseContent,
  StartMonitoringMemberRequest,
  TagResourceRequest,
  TooManyRequestsException,
  Unit,
  UntagResourceRequest,
  UpdateDatasourcePackagesRequest,
  UpdateInvestigationStateRequest,
  UpdateOrganizationConfigurationRequest,
  ValidationException,
} from "./schemas.js";

export const detectiveService: AwsServiceDefinition = {
  service: "com.amazonaws.detective#AmazonDetective",
  version: "2018-10-26",
  protocol: "restJson1",
  signingName: "detective",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://api.detective.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://api.detective.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://api.detective.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://api.detective.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://api.detective.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://api.detective.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://api.detective-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://api.detective-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://api.detective-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://api.detective-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://api.detective-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://api.detective-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://detective.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://api.detective.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://api.detective.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://api.detective.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://api.detective.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://api.detective.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://detective-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://api.detective-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://api.detective-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://api.detective-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://api.detective-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://api.detective-fips.{region}.api.amazonwebservices.eu",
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

const detectiveErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const detectiveErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const detectiveErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: InternalServerException,
};

const detectiveErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const detectiveErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const detectiveErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const detectiveErrorTooManyRequestsException = {
  name: "TooManyRequestsException",
  retryable: null,
  schema: TooManyRequestsException,
};

const acceptInvitationOperation = () =>
  ({
    name: "AcceptInvitation",
    method: "PUT",
    path: "/invitation",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: AcceptInvitationRequest.mapFields(pick(["GraphArn"])),
    },
    input: AcceptInvitationRequest,
    output: Empty(200),
    errors: [
      detectiveErrorAccessDeniedException,
      detectiveErrorConflictException,
      detectiveErrorInternalServerException,
      detectiveErrorResourceNotFoundException,
      detectiveErrorValidationException,
    ],
  }) as const;

const batchGetGraphMemberDatasourcesOperation = () =>
  ({
    name: "BatchGetGraphMemberDatasources",
    method: "POST",
    path: "/graph/datasources/get",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: BatchGetGraphMemberDatasourcesRequest.mapFields(
        pick(["AccountIds", "GraphArn"]),
      ),
    },
    input: BatchGetGraphMemberDatasourcesRequest,
    output: BatchGetGraphMemberDatasourcesResponseContent,
    errors: [
      detectiveErrorAccessDeniedException,
      detectiveErrorInternalServerException,
      detectiveErrorResourceNotFoundException,
      detectiveErrorValidationException,
    ],
  }) as const;

const batchGetMembershipDatasourcesOperation = () =>
  ({
    name: "BatchGetMembershipDatasources",
    method: "POST",
    path: "/membership/datasources/get",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: BatchGetMembershipDatasourcesRequest.mapFields(
        pick(["GraphArns"]),
      ),
    },
    input: BatchGetMembershipDatasourcesRequest,
    output: BatchGetMembershipDatasourcesResponseContent,
    errors: [
      detectiveErrorAccessDeniedException,
      detectiveErrorInternalServerException,
      detectiveErrorResourceNotFoundException,
      detectiveErrorValidationException,
    ],
  }) as const;

const createGraphOperation = () =>
  ({
    name: "CreateGraph",
    method: "POST",
    path: "/graph",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateGraphRequest.mapFields(pick(["Tags"])),
    },
    input: CreateGraphRequest,
    output: CreateGraphResponseContent,
    errors: [
      detectiveErrorAccessDeniedException,
      detectiveErrorConflictException,
      detectiveErrorInternalServerException,
      detectiveErrorServiceQuotaExceededException,
    ],
  }) as const;

const createMembersOperation = () =>
  ({
    name: "CreateMembers",
    method: "POST",
    path: "/graph/members",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateMembersRequest.mapFields(
        pick(["Message", "GraphArn", "DisableEmailNotification", "Accounts"]),
      ),
    },
    input: CreateMembersRequest,
    output: CreateMembersResponseContent,
    errors: [
      detectiveErrorAccessDeniedException,
      detectiveErrorInternalServerException,
      detectiveErrorResourceNotFoundException,
      detectiveErrorServiceQuotaExceededException,
      detectiveErrorValidationException,
    ],
  }) as const;

const deleteGraphOperation = () =>
  ({
    name: "DeleteGraph",
    method: "POST",
    path: "/graph/removal",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: DeleteGraphRequest.mapFields(pick(["GraphArn"])),
    },
    input: DeleteGraphRequest,
    output: Empty(200),
    errors: [
      detectiveErrorAccessDeniedException,
      detectiveErrorInternalServerException,
      detectiveErrorResourceNotFoundException,
      detectiveErrorValidationException,
    ],
  }) as const;

const deleteMembersOperation = () =>
  ({
    name: "DeleteMembers",
    method: "POST",
    path: "/graph/members/removal",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: DeleteMembersRequest.mapFields(pick(["AccountIds", "GraphArn"])),
    },
    input: DeleteMembersRequest,
    output: DeleteMembersResponseContent,
    errors: [
      detectiveErrorAccessDeniedException,
      detectiveErrorConflictException,
      detectiveErrorInternalServerException,
      detectiveErrorResourceNotFoundException,
      detectiveErrorValidationException,
    ],
  }) as const;

const describeOrganizationConfigurationOperation = () =>
  ({
    name: "DescribeOrganizationConfiguration",
    method: "POST",
    path: "/orgs/describeOrganizationConfiguration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: DescribeOrganizationConfigurationRequest.mapFields(
        pick(["GraphArn"]),
      ),
    },
    input: DescribeOrganizationConfigurationRequest,
    output: DescribeOrganizationConfigurationResponseContent,
    errors: [
      detectiveErrorAccessDeniedException,
      detectiveErrorInternalServerException,
      detectiveErrorTooManyRequestsException,
      detectiveErrorValidationException,
    ],
  }) as const;

const disableOrganizationAdminAccountOperation = () =>
  ({
    name: "DisableOrganizationAdminAccount",
    method: "POST",
    path: "/orgs/disableAdminAccount",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Unit,
    output: Empty(200),
    errors: [
      detectiveErrorAccessDeniedException,
      detectiveErrorInternalServerException,
      detectiveErrorTooManyRequestsException,
      detectiveErrorValidationException,
    ],
  }) as const;

const disassociateMembershipOperation = () =>
  ({
    name: "DisassociateMembership",
    method: "POST",
    path: "/membership/removal",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: DisassociateMembershipRequest.mapFields(pick(["GraphArn"])),
    },
    input: DisassociateMembershipRequest,
    output: Empty(200),
    errors: [
      detectiveErrorAccessDeniedException,
      detectiveErrorConflictException,
      detectiveErrorInternalServerException,
      detectiveErrorResourceNotFoundException,
      detectiveErrorValidationException,
    ],
  }) as const;

const enableOrganizationAdminAccountOperation = () =>
  ({
    name: "EnableOrganizationAdminAccount",
    method: "POST",
    path: "/orgs/enableAdminAccount",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: EnableOrganizationAdminAccountRequest.mapFields(
        pick(["AccountId"]),
      ),
    },
    input: EnableOrganizationAdminAccountRequest,
    output: Empty(200),
    errors: [
      detectiveErrorAccessDeniedException,
      detectiveErrorInternalServerException,
      detectiveErrorTooManyRequestsException,
      detectiveErrorValidationException,
    ],
  }) as const;

const getInvestigationOperation = () =>
  ({
    name: "GetInvestigation",
    method: "POST",
    path: "/investigations/getInvestigation",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: GetInvestigationRequest.mapFields(
        pick(["GraphArn", "InvestigationId"]),
      ),
    },
    input: GetInvestigationRequest,
    output: GetInvestigationResponseContent,
    errors: [
      detectiveErrorAccessDeniedException,
      detectiveErrorInternalServerException,
      detectiveErrorResourceNotFoundException,
      detectiveErrorTooManyRequestsException,
      detectiveErrorValidationException,
    ],
  }) as const;

const getMembersOperation = () =>
  ({
    name: "GetMembers",
    method: "POST",
    path: "/graph/members/get",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: GetMembersRequest.mapFields(pick(["AccountIds", "GraphArn"])),
    },
    input: GetMembersRequest,
    output: GetMembersResponseContent,
    errors: [
      detectiveErrorAccessDeniedException,
      detectiveErrorInternalServerException,
      detectiveErrorResourceNotFoundException,
      detectiveErrorValidationException,
    ],
  }) as const;

const listDatasourcePackagesOperation = () =>
  ({
    name: "ListDatasourcePackages",
    method: "POST",
    path: "/graph/datasources/list",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListDatasourcePackagesRequest.mapFields(
        pick(["NextToken", "GraphArn", "MaxResults"]),
      ),
    },
    input: ListDatasourcePackagesRequest,
    output: ListDatasourcePackagesResponseContent,
    errors: [
      detectiveErrorAccessDeniedException,
      detectiveErrorInternalServerException,
      detectiveErrorResourceNotFoundException,
      detectiveErrorValidationException,
    ],
  }) as const;

const listGraphsOperation = () =>
  ({
    name: "ListGraphs",
    method: "POST",
    path: "/graphs/list",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListGraphsRequest.mapFields(pick(["NextToken", "MaxResults"])),
    },
    input: ListGraphsRequest,
    output: ListGraphsResponseContent,
    errors: [
      detectiveErrorAccessDeniedException,
      detectiveErrorInternalServerException,
      detectiveErrorValidationException,
    ],
  }) as const;

const listIndicatorsOperation = () =>
  ({
    name: "ListIndicators",
    method: "POST",
    path: "/investigations/listIndicators",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListIndicatorsRequest.mapFields(
        pick([
          "IndicatorType",
          "NextToken",
          "GraphArn",
          "MaxResults",
          "InvestigationId",
        ]),
      ),
    },
    input: ListIndicatorsRequest,
    output: ListIndicatorsResponseContent,
    errors: [
      detectiveErrorAccessDeniedException,
      detectiveErrorInternalServerException,
      detectiveErrorResourceNotFoundException,
      detectiveErrorTooManyRequestsException,
      detectiveErrorValidationException,
    ],
  }) as const;

const listInvestigationsOperation = () =>
  ({
    name: "ListInvestigations",
    method: "POST",
    path: "/investigations/listInvestigations",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListInvestigationsRequest.mapFields(
        pick([
          "SortCriteria",
          "NextToken",
          "GraphArn",
          "MaxResults",
          "FilterCriteria",
        ]),
      ),
    },
    input: ListInvestigationsRequest,
    output: ListInvestigationsResponseContent,
    errors: [
      detectiveErrorAccessDeniedException,
      detectiveErrorInternalServerException,
      detectiveErrorResourceNotFoundException,
      detectiveErrorTooManyRequestsException,
      detectiveErrorValidationException,
    ],
  }) as const;

const listInvitationsOperation = () =>
  ({
    name: "ListInvitations",
    method: "POST",
    path: "/invitations/list",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListInvitationsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ),
    },
    input: ListInvitationsRequest,
    output: ListInvitationsResponseContent,
    errors: [
      detectiveErrorAccessDeniedException,
      detectiveErrorInternalServerException,
      detectiveErrorValidationException,
    ],
  }) as const;

const listMembersOperation = () =>
  ({
    name: "ListMembers",
    method: "POST",
    path: "/graph/members/list",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListMembersRequest.mapFields(
        pick(["NextToken", "GraphArn", "MaxResults"]),
      ),
    },
    input: ListMembersRequest,
    output: ListMembersResponseContent,
    errors: [
      detectiveErrorAccessDeniedException,
      detectiveErrorInternalServerException,
      detectiveErrorResourceNotFoundException,
      detectiveErrorValidationException,
    ],
  }) as const;

const listOrganizationAdminAccountsOperation = () =>
  ({
    name: "ListOrganizationAdminAccounts",
    method: "POST",
    path: "/orgs/adminAccountslist",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListOrganizationAdminAccountsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ),
    },
    input: ListOrganizationAdminAccountsRequest,
    output: ListOrganizationAdminAccountsResponseContent,
    errors: [
      detectiveErrorAccessDeniedException,
      detectiveErrorInternalServerException,
      detectiveErrorTooManyRequestsException,
      detectiveErrorValidationException,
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
      detectiveErrorAccessDeniedException,
      detectiveErrorInternalServerException,
      detectiveErrorResourceNotFoundException,
      detectiveErrorValidationException,
    ],
  }) as const;

const rejectInvitationOperation = () =>
  ({
    name: "RejectInvitation",
    method: "POST",
    path: "/invitation/removal",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: RejectInvitationRequest.mapFields(pick(["GraphArn"])),
    },
    input: RejectInvitationRequest,
    output: Empty(200),
    errors: [
      detectiveErrorAccessDeniedException,
      detectiveErrorConflictException,
      detectiveErrorInternalServerException,
      detectiveErrorResourceNotFoundException,
      detectiveErrorValidationException,
    ],
  }) as const;

const startInvestigationOperation = () =>
  ({
    name: "StartInvestigation",
    method: "POST",
    path: "/investigations/startInvestigation",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: StartInvestigationRequest.mapFields(
        pick(["ScopeStartTime", "ScopeEndTime", "GraphArn", "EntityArn"]),
      ),
    },
    input: StartInvestigationRequest,
    output: StartInvestigationResponseContent,
    errors: [
      detectiveErrorAccessDeniedException,
      detectiveErrorInternalServerException,
      detectiveErrorResourceNotFoundException,
      detectiveErrorTooManyRequestsException,
      detectiveErrorValidationException,
    ],
  }) as const;

const startMonitoringMemberOperation = () =>
  ({
    name: "StartMonitoringMember",
    method: "POST",
    path: "/graph/member/monitoringstate",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: StartMonitoringMemberRequest.mapFields(
        pick(["AccountId", "GraphArn"]),
      ),
    },
    input: StartMonitoringMemberRequest,
    output: Empty(200),
    errors: [
      detectiveErrorAccessDeniedException,
      detectiveErrorConflictException,
      detectiveErrorInternalServerException,
      detectiveErrorResourceNotFoundException,
      detectiveErrorServiceQuotaExceededException,
      detectiveErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tags/:ResourceArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: TagResourceRequest.mapFields(pick(["ResourceArn"])),
      payload: TagResourceRequest.mapFields(pick(["Tags"])),
    },
    input: TagResourceRequest,
    output: Empty(204),
    errors: [
      detectiveErrorAccessDeniedException,
      detectiveErrorInternalServerException,
      detectiveErrorResourceNotFoundException,
      detectiveErrorValidationException,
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
      params: UntagResourceRequest.mapFields(pick(["ResourceArn"])),
      query: UntagResourceRequest.mapFields(pick(["TagKeys"])).pipe(
        encodeKeys({
          TagKeys: "tagKeys",
        }),
      ),
    },
    input: UntagResourceRequest,
    output: Empty(204),
    errors: [
      detectiveErrorAccessDeniedException,
      detectiveErrorInternalServerException,
      detectiveErrorResourceNotFoundException,
      detectiveErrorValidationException,
    ],
  }) as const;

const updateDatasourcePackagesOperation = () =>
  ({
    name: "UpdateDatasourcePackages",
    method: "POST",
    path: "/graph/datasources/update",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: UpdateDatasourcePackagesRequest.mapFields(
        pick(["GraphArn", "DatasourcePackages"]),
      ),
    },
    input: UpdateDatasourcePackagesRequest,
    output: Empty(200),
    errors: [
      detectiveErrorAccessDeniedException,
      detectiveErrorInternalServerException,
      detectiveErrorResourceNotFoundException,
      detectiveErrorServiceQuotaExceededException,
      detectiveErrorValidationException,
    ],
  }) as const;

const updateInvestigationStateOperation = () =>
  ({
    name: "UpdateInvestigationState",
    method: "POST",
    path: "/investigations/updateInvestigationState",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: UpdateInvestigationStateRequest.mapFields(
        pick(["GraphArn", "State", "InvestigationId"]),
      ),
    },
    input: UpdateInvestigationStateRequest,
    output: Empty(200),
    errors: [
      detectiveErrorAccessDeniedException,
      detectiveErrorInternalServerException,
      detectiveErrorResourceNotFoundException,
      detectiveErrorTooManyRequestsException,
      detectiveErrorValidationException,
    ],
  }) as const;

const updateOrganizationConfigurationOperation = () =>
  ({
    name: "UpdateOrganizationConfiguration",
    method: "POST",
    path: "/orgs/updateOrganizationConfiguration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: UpdateOrganizationConfigurationRequest.mapFields(
        pick(["AutoEnable", "GraphArn"]),
      ),
    },
    input: UpdateOrganizationConfigurationRequest,
    output: Empty(200),
    errors: [
      detectiveErrorAccessDeniedException,
      detectiveErrorInternalServerException,
      detectiveErrorTooManyRequestsException,
      detectiveErrorValidationException,
    ],
  }) as const;

/** Accepts an invitation for the member account to contribute data to a behavior graph. This operation can only be called by an invited member account. Success means AWS accepted the request. */
export const makeAcceptInvitation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(detectiveService)(acceptInvitationOperation()),
  );

/** Gets data source package information for the behavior graph. */
export const makeBatchGetGraphMemberDatasources = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(detectiveService)(
      batchGetGraphMemberDatasourcesOperation(),
    ),
  );

/** Gets information on the data source package history for an account. */
export const makeBatchGetMembershipDatasources = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(detectiveService)(
      batchGetMembershipDatasourcesOperation(),
    ),
  );

/** Creates a new behavior graph for the calling account, and sets that account as the administrator account. This operation is called by the account that is enabling Detective. */
export const makeCreateGraph = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(detectiveService)(createGraphOperation()),
  );

/** CreateMembers is used to send invitations to accounts. For the organization behavior graph, the Detective administrator account uses CreateMembers to enable organization accounts as member accounts. */
export const makeCreateMembers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(detectiveService)(createMembersOperation()),
  );

/** Disables the specified behavior graph and queues it to be deleted. This operation removes the behavior graph from each member account's list of behavior graphs. Success means AWS accepted the request. */
export const makeDeleteGraph = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(detectiveService)(deleteGraphOperation()),
  );

/** Removes the specified member accounts from the behavior graph. The removed accounts no longer contribute data to the behavior graph. This operation can only be called by the administrator account for the behavior graph. */
export const makeDeleteMembers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(detectiveService)(deleteMembersOperation()),
  );

/** Returns information about the configuration for the organization behavior graph. Currently indicates whether to automatically enable new organization accounts as member accounts. */
export const makeDescribeOrganizationConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(detectiveService)(
      describeOrganizationConfigurationOperation(),
    ),
  );

/** Removes the Detective administrator account in the current Region. Deletes the organization behavior graph. Success means AWS accepted the request. */
export const makeDisableOrganizationAdminAccount = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(detectiveService)(
      disableOrganizationAdminAccountOperation(),
    ),
  );

/** Removes the member account from the specified behavior graph. This operation can only be called by an invited member account that has the ENABLED status. Success means AWS accepted the request. */
export const makeDisassociateMembership = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(detectiveService)(disassociateMembershipOperation()),
  );

/** Designates the Detective administrator account for the organization in the current Region. Success means AWS accepted the request. */
export const makeEnableOrganizationAdminAccount = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(detectiveService)(
      enableOrganizationAdminAccountOperation(),
    ),
  );

/** Detective investigations lets you investigate IAM users and IAM roles using indicators of compromise. An indicator of compromise (IOC) is an artifact observed in or on a network, system, or environment that can (with a high level of confidence) identify malicious activity or a security incident. GetInvestigation returns the investigation results of an investigation for a behavior graph. */
export const makeGetInvestigation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(detectiveService)(getInvestigationOperation()),
  );

/** Returns the membership details for specified member accounts for a behavior graph. */
export const makeGetMembers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(detectiveService)(getMembersOperation()),
  );

/** Lists data source packages in the behavior graph. This call returns one page. Use listDatasourcePackagesPages to read subsequent pages. */
export const makeListDatasourcePackages = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(detectiveService)(listDatasourcePackagesOperation()),
  );

/** Returns the list of behavior graphs that the calling account is an administrator account of. This operation can only be called by an administrator account. This call returns one page. Use listGraphsPages to read subsequent pages. */
export const makeListGraphs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(detectiveService)(listGraphsOperation()),
  );

/** Gets the indicators from an investigation. You can use the information from the indicators to determine if an IAM user and/or IAM role is involved in an unusual activity that could indicate malicious behavior and its impact. */
export const makeListIndicators = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(detectiveService)(listIndicatorsOperation()),
  );

/** Detective investigations lets you investigate IAM users and IAM roles using indicators of compromise. An indicator of compromise (IOC) is an artifact observed in or on a network, system, or environment that can (with a high level of confidence) identify malicious activity or a security incident. ListInvestigations lists all active Detective investigations. */
export const makeListInvestigations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(detectiveService)(listInvestigationsOperation()),
  );

/** Retrieves the list of open and accepted behavior graph invitations for the member account. This operation can only be called by an invited member account. This call returns one page. Use listInvitationsPages to read subsequent pages. */
export const makeListInvitations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(detectiveService)(listInvitationsOperation()),
  );

/** Retrieves the list of member accounts for a behavior graph. This call returns one page. Use listMembersPages to read subsequent pages. */
export const makeListMembers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(detectiveService)(listMembersOperation()),
  );

/** Returns information about the Detective administrator account for an organization. Can only be called by the organization management account. This call returns one page. Use listOrganizationAdminAccountsPages to read subsequent pages. */
export const makeListOrganizationAdminAccounts = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(detectiveService)(
      listOrganizationAdminAccountsOperation(),
    ),
  );

/** Returns the tag values that are assigned to a behavior graph. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(detectiveService)(listTagsForResourceOperation()),
  );

/** Rejects an invitation to contribute the account data to a behavior graph. This operation must be called by an invited member account that has the INVITED status. Success means AWS accepted the request. */
export const makeRejectInvitation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(detectiveService)(rejectInvitationOperation()),
  );

/** Detective investigations lets you investigate IAM users and IAM roles using indicators of compromise. An indicator of compromise (IOC) is an artifact observed in or on a network, system, or environment that can (with a high level of confidence) identify malicious activity or a security incident. StartInvestigation initiates an investigation on an entity in a behavior graph. */
export const makeStartInvestigation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(detectiveService)(startInvestigationOperation()),
  );

/** Sends a request to enable data ingest for a member account that has a status of ACCEPTED_BUT_DISABLED. Success means AWS accepted the request. */
export const makeStartMonitoringMember = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(detectiveService)(startMonitoringMemberOperation()),
  );

/** Applies tag values to a behavior graph. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(detectiveService)(tagResourceOperation()),
  );

/** Removes tags from a behavior graph. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(detectiveService)(untagResourceOperation()),
  );

/** Starts a data source package for the Detective behavior graph. Success means AWS accepted the request. */
export const makeUpdateDatasourcePackages = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(detectiveService)(updateDatasourcePackagesOperation()),
  );

/** Updates the state of an investigation. Success means AWS accepted the request. */
export const makeUpdateInvestigationState = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(detectiveService)(updateInvestigationStateOperation()),
  );

/** Updates the configuration for the Organizations integration in the current Region. Can only be called by the Detective administrator account for the organization. Success means AWS accepted the request. */
export const makeUpdateOrganizationConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(detectiveService)(
      updateOrganizationConfigurationOperation(),
    ),
  );

/** The makeDetectiveClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeDetectiveClient = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(detectiveService);
  const bindOperationPages = aws.bindOperationPages(detectiveService);
  const listDatasourcePackagesOperationDefinition =
    listDatasourcePackagesOperation();
  const listGraphsOperationDefinition = listGraphsOperation();
  const listInvitationsOperationDefinition = listInvitationsOperation();
  const listMembersOperationDefinition = listMembersOperation();
  const listOrganizationAdminAccountsOperationDefinition =
    listOrganizationAdminAccountsOperation();
  return {
    /** Accepts an invitation for the member account to contribute data to a behavior graph. This operation can only be called by an invited member account. Success means AWS accepted the request. */
    acceptInvitation: bindOperation(acceptInvitationOperation()),
    /** Gets data source package information for the behavior graph. */
    batchGetGraphMemberDatasources: bindOperation(
      batchGetGraphMemberDatasourcesOperation(),
    ),
    /** Gets information on the data source package history for an account. */
    batchGetMembershipDatasources: bindOperation(
      batchGetMembershipDatasourcesOperation(),
    ),
    /** Creates a new behavior graph for the calling account, and sets that account as the administrator account. This operation is called by the account that is enabling Detective. */
    createGraph: bindOperation(createGraphOperation()),
    /** CreateMembers is used to send invitations to accounts. For the organization behavior graph, the Detective administrator account uses CreateMembers to enable organization accounts as member accounts. */
    createMembers: bindOperation(createMembersOperation()),
    /** Disables the specified behavior graph and queues it to be deleted. This operation removes the behavior graph from each member account's list of behavior graphs. Success means AWS accepted the request. */
    deleteGraph: bindOperation(deleteGraphOperation()),
    /** Removes the specified member accounts from the behavior graph. The removed accounts no longer contribute data to the behavior graph. This operation can only be called by the administrator account for the behavior graph. */
    deleteMembers: bindOperation(deleteMembersOperation()),
    /** Returns information about the configuration for the organization behavior graph. Currently indicates whether to automatically enable new organization accounts as member accounts. */
    describeOrganizationConfiguration: bindOperation(
      describeOrganizationConfigurationOperation(),
    ),
    /** Removes the Detective administrator account in the current Region. Deletes the organization behavior graph. Success means AWS accepted the request. */
    disableOrganizationAdminAccount: bindOperation(
      disableOrganizationAdminAccountOperation(),
    ),
    /** Removes the member account from the specified behavior graph. This operation can only be called by an invited member account that has the ENABLED status. Success means AWS accepted the request. */
    disassociateMembership: bindOperation(disassociateMembershipOperation()),
    /** Designates the Detective administrator account for the organization in the current Region. Success means AWS accepted the request. */
    enableOrganizationAdminAccount: bindOperation(
      enableOrganizationAdminAccountOperation(),
    ),
    /** Detective investigations lets you investigate IAM users and IAM roles using indicators of compromise. An indicator of compromise (IOC) is an artifact observed in or on a network, system, or environment that can (with a high level of confidence) identify malicious activity or a security incident. GetInvestigation returns the investigation results of an investigation for a behavior graph. */
    getInvestigation: bindOperation(getInvestigationOperation()),
    /** Returns the membership details for specified member accounts for a behavior graph. */
    getMembers: bindOperation(getMembersOperation()),
    /** Lists data source packages in the behavior graph. This call returns one page. Use listDatasourcePackagesPages to read subsequent pages. */
    listDatasourcePackages: bindOperation(
      listDatasourcePackagesOperationDefinition,
    ),
    /** Returns the list of behavior graphs that the calling account is an administrator account of. This operation can only be called by an administrator account. This call returns one page. Use listGraphsPages to read subsequent pages. */
    listGraphs: bindOperation(listGraphsOperationDefinition),
    /** Gets the indicators from an investigation. You can use the information from the indicators to determine if an IAM user and/or IAM role is involved in an unusual activity that could indicate malicious behavior and its impact. */
    listIndicators: bindOperation(listIndicatorsOperation()),
    /** Detective investigations lets you investigate IAM users and IAM roles using indicators of compromise. An indicator of compromise (IOC) is an artifact observed in or on a network, system, or environment that can (with a high level of confidence) identify malicious activity or a security incident. ListInvestigations lists all active Detective investigations. */
    listInvestigations: bindOperation(listInvestigationsOperation()),
    /** Retrieves the list of open and accepted behavior graph invitations for the member account. This operation can only be called by an invited member account. This call returns one page. Use listInvitationsPages to read subsequent pages. */
    listInvitations: bindOperation(listInvitationsOperationDefinition),
    /** Retrieves the list of member accounts for a behavior graph. This call returns one page. Use listMembersPages to read subsequent pages. */
    listMembers: bindOperation(listMembersOperationDefinition),
    /** Returns information about the Detective administrator account for an organization. Can only be called by the organization management account. This call returns one page. Use listOrganizationAdminAccountsPages to read subsequent pages. */
    listOrganizationAdminAccounts: bindOperation(
      listOrganizationAdminAccountsOperationDefinition,
    ),
    /** Returns the tag values that are assigned to a behavior graph. */
    listTagsForResource: bindOperation(listTagsForResourceOperation()),
    /** Rejects an invitation to contribute the account data to a behavior graph. This operation must be called by an invited member account that has the INVITED status. Success means AWS accepted the request. */
    rejectInvitation: bindOperation(rejectInvitationOperation()),
    /** Detective investigations lets you investigate IAM users and IAM roles using indicators of compromise. An indicator of compromise (IOC) is an artifact observed in or on a network, system, or environment that can (with a high level of confidence) identify malicious activity or a security incident. StartInvestigation initiates an investigation on an entity in a behavior graph. */
    startInvestigation: bindOperation(startInvestigationOperation()),
    /** Sends a request to enable data ingest for a member account that has a status of ACCEPTED_BUT_DISABLED. Success means AWS accepted the request. */
    startMonitoringMember: bindOperation(startMonitoringMemberOperation()),
    /** Applies tag values to a behavior graph. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation()),
    /** Removes tags from a behavior graph. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation()),
    /** Starts a data source package for the Detective behavior graph. Success means AWS accepted the request. */
    updateDatasourcePackages: bindOperation(
      updateDatasourcePackagesOperation(),
    ),
    /** Updates the state of an investigation. Success means AWS accepted the request. */
    updateInvestigationState: bindOperation(
      updateInvestigationStateOperation(),
    ),
    /** Updates the configuration for the Organizations integration in the current Region. Can only be called by the Detective administrator account for the organization. Success means AWS accepted the request. */
    updateOrganizationConfiguration: bindOperation(
      updateOrganizationConfigurationOperation(),
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listDatasourcePackagesPages: bindOperationPages(
      listDatasourcePackagesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listGraphsPages: bindOperationPages(listGraphsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listInvitationsPages: bindOperationPages(
      listInvitationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listMembersPages: bindOperationPages(listMembersOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listOrganizationAdminAccountsPages: bindOperationPages(
      listOrganizationAdminAccountsOperationDefinition,
    ),
  };
});
