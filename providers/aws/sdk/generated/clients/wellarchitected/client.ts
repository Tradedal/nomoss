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
  AccessDeniedException,
  AssociateLensesInput,
  AssociateProfilesInput,
  ConflictException,
  CreateAgentBasicProfileRequest,
  CreateAgentBasicProfileResponseContent,
  CreateAgentContextRequest,
  CreateAgentContextResponseContent,
  CreateAgentGoalRequest,
  CreateAgentGoalResponseContent,
  CreateAgentOrganizationalProfileRequest,
  CreateAgentOrganizationalProfileResponseContent,
  CreateAgentOrganizationalReportRequest,
  CreateAgentOrganizationalReportResponseContent,
  CreateAgentProfileRequest,
  CreateAgentProfileResponseContent,
  CreateLensShareInput,
  CreateLensShareResponseContent,
  CreateLensVersionInput,
  CreateLensVersionResponseContent,
  CreateMilestoneInput,
  CreateMilestoneResponseContent,
  CreateProfileInput,
  CreateProfileResponseContent,
  CreateProfileShareInput,
  CreateProfileShareResponseContent,
  CreateReviewTemplateInput,
  CreateReviewTemplateResponseContent,
  CreateTemplateShareInput,
  CreateTemplateShareResponseContent,
  CreateWorkloadInput,
  CreateWorkloadResponseContent,
  CreateWorkloadShareInput,
  CreateWorkloadShareResponseContent,
  DeleteAgentContextRequest,
  DeleteAgentGoalRequest,
  DeleteAgentOrganizationalReportRequest,
  DeleteAgentProfilePolicyRequest,
  DeleteAgentProfileRequest,
  DeleteAgentRecommendationPolicyRequest,
  DeleteLensInput,
  DeleteLensShareInput,
  DeleteProfileInput,
  DeleteProfileShareInput,
  DeleteReviewTemplateInput,
  DeleteTemplateShareInput,
  DeleteWorkloadInput,
  DeleteWorkloadShareInput,
  DisassociateLensesInput,
  DisassociateProfilesInput,
  ExportLensInput,
  ExportLensResponseContent,
  GetAgentContextRequest,
  GetAgentContextResponseContent,
  GetAgentGoalRequest,
  GetAgentGoalResponseContent,
  GetAgentOrganizationalReportDataRequest,
  GetAgentOrganizationalReportDataResponseContent,
  GetAgentOrganizationalReportRequest,
  GetAgentOrganizationalReportResponseContent,
  GetAgentPreferencesRequest,
  GetAgentPreferencesResponseContent,
  GetAgentProfilePolicyRequest,
  GetAgentProfilePolicyResponseContent,
  GetAgentProfileRequest,
  GetAgentProfileResponseContent,
  GetAgentRecommendationGenerationRequest,
  GetAgentRecommendationGenerationResponseContent,
  GetAgentRecommendationPolicyRequest,
  GetAgentRecommendationPolicyResponseContent,
  GetAgentRecommendationRequest,
  GetAgentRecommendationResponseContent,
  GetAnswerInput,
  GetAnswerResponseContent,
  GetConsolidatedReportInput,
  GetConsolidatedReportResponseContent,
  GetGlobalSettingsResponseContent,
  GetLensInput,
  GetLensResponseContent,
  GetLensReviewInput,
  GetLensReviewReportInput,
  GetLensReviewReportResponseContent,
  GetLensReviewResponseContent,
  GetLensVersionDifferenceInput,
  GetLensVersionDifferenceResponseContent,
  GetMilestoneInput,
  GetMilestoneResponseContent,
  GetProfileInput,
  GetProfileResponseContent,
  GetProfileTemplateInput,
  GetProfileTemplateResponseContent,
  GetReviewTemplateAnswerInput,
  GetReviewTemplateAnswerResponseContent,
  GetReviewTemplateInput,
  GetReviewTemplateLensReviewInput,
  GetReviewTemplateLensReviewResponseContent,
  GetReviewTemplateResponseContent,
  GetWorkloadInput,
  GetWorkloadResponseContent,
  ImportLensInput,
  ImportLensResponseContent,
  InternalServerException,
  ListAgentContextsRequest,
  ListAgentContextsResponseContent,
  ListAgentGoalsRequest,
  ListAgentGoalsResponseContent,
  ListAgentOrganizationalReportsRequest,
  ListAgentOrganizationalReportsResponseContent,
  ListAgentProfilesRequest,
  ListAgentProfilesResponseContent,
  ListAgentRecommendationGenerationsRequest,
  ListAgentRecommendationGenerationsResponseContent,
  ListAgentRecommendationItemsRequest,
  ListAgentRecommendationItemsResponseContent,
  ListAgentRecommendationsRequest,
  ListAgentRecommendationsResponseContent,
  ListAnswersInput,
  ListAnswersResponseContent,
  ListCheckDetailsInput,
  ListCheckDetailsResponseContent,
  ListCheckSummariesInput,
  ListCheckSummariesResponseContent,
  ListLensesInput,
  ListLensesResponseContent,
  ListLensReviewImprovementsInput,
  ListLensReviewImprovementsResponseContent,
  ListLensReviewsInput,
  ListLensReviewsResponseContent,
  ListLensSharesInput,
  ListLensSharesResponseContent,
  ListMilestonesInput,
  ListMilestonesResponseContent,
  ListNotificationsInput,
  ListNotificationsResponseContent,
  ListProfileNotificationsInput,
  ListProfileNotificationsResponseContent,
  ListProfileSharesInput,
  ListProfileSharesResponseContent,
  ListProfilesInput,
  ListProfilesResponseContent,
  ListReviewTemplateAnswersInput,
  ListReviewTemplateAnswersResponseContent,
  ListReviewTemplatesInput,
  ListReviewTemplatesResponseContent,
  ListShareInvitationsInput,
  ListShareInvitationsResponseContent,
  ListTagsForResourceInput,
  ListTagsForResourceResponseContent,
  ListTemplateSharesInput,
  ListTemplateSharesResponseContent,
  ListWorkloadSharesInput,
  ListWorkloadSharesResponseContent,
  ListWorkloadsInput,
  ListWorkloadsResponseContent,
  PutAgentPreferencesRequest,
  PutAgentProfilePolicyRequest,
  PutAgentRecommendationFeedbackRequest,
  PutAgentRecommendationPolicyRequest,
  ResourceNotFoundException,
  SendAgentOrganizationalReportDataToS3Request,
  SendAgentOrganizationalReportDataToS3ResponseContent,
  ServiceQuotaExceededException,
  StartAgentRecommendationGenerationRequest,
  StartAgentRecommendationGenerationResponseContent,
  TagResourceInput,
  ThrottlingException,
  Unit,
  UntagResourceInput,
  UpdateAgentContextRequest,
  UpdateAgentContextResponseContent,
  UpdateAgentGoalRequest,
  UpdateAgentGoalResponseContent,
  UpdateAgentOrganizationalProfileRequest,
  UpdateAgentOrganizationalProfileResponseContent,
  UpdateAgentProfileRequest,
  UpdateAgentProfileResponseContent,
  UpdateAgentRecommendationStatusRequest,
  UpdateAnswerInput,
  UpdateAnswerResponseContent,
  UpdateGlobalSettingsInput,
  UpdateIntegrationInput,
  UpdateLensReviewInput,
  UpdateLensReviewResponseContent,
  UpdateProfileInput,
  UpdateProfileResponseContent,
  UpdateReviewTemplateAnswerInput,
  UpdateReviewTemplateAnswerResponseContent,
  UpdateReviewTemplateInput,
  UpdateReviewTemplateLensReviewInput,
  UpdateReviewTemplateLensReviewResponseContent,
  UpdateReviewTemplateResponseContent,
  UpdateShareInvitationInput,
  UpdateShareInvitationResponseContent,
  UpdateWorkloadInput,
  UpdateWorkloadResponseContent,
  UpdateWorkloadShareInput,
  UpdateWorkloadShareResponseContent,
  UpgradeLensReviewInput,
  UpgradeProfileVersionInput,
  UpgradeReviewTemplateLensReviewInput,
  ValidationException,
} from "./schemas.js";

export const wellArchitectedService: AwsServiceDefinition = {
  service: "com.amazonaws.wellarchitected#WellArchitectedApiServiceLambda",
  version: "2020-03-31",
  protocol: "restJson1",
  signingName: "wellarchitected",
  routes: [
    {
      operations: [
        "AssociateLenses",
        "AssociateProfiles",
        "CreateLensShare",
        "CreateLensVersion",
        "CreateMilestone",
        "CreateProfile",
        "CreateProfileShare",
        "CreateReviewTemplate",
        "CreateTemplateShare",
        "CreateWorkload",
        "CreateWorkloadShare",
        "DeleteLens",
        "DeleteLensShare",
        "DeleteProfile",
        "DeleteProfileShare",
        "DeleteReviewTemplate",
        "DeleteTemplateShare",
        "DeleteWorkload",
        "DeleteWorkloadShare",
        "DisassociateLenses",
        "DisassociateProfiles",
        "ExportLens",
        "GetAnswer",
        "GetConsolidatedReport",
        "GetGlobalSettings",
        "GetLens",
        "GetLensReview",
        "GetLensReviewReport",
        "GetLensVersionDifference",
        "GetMilestone",
        "GetProfile",
        "GetProfileTemplate",
        "GetReviewTemplate",
        "GetReviewTemplateAnswer",
        "GetReviewTemplateLensReview",
        "GetWorkload",
        "ImportLens",
        "ListAnswers",
        "ListCheckDetails",
        "ListCheckSummaries",
        "ListLenses",
        "ListLensReviewImprovements",
        "ListLensReviews",
        "ListLensShares",
        "ListMilestones",
        "ListNotifications",
        "ListProfileNotifications",
        "ListProfiles",
        "ListProfileShares",
        "ListReviewTemplateAnswers",
        "ListReviewTemplates",
        "ListShareInvitations",
        "ListTagsForResource",
        "ListTemplateShares",
        "ListWorkloads",
        "ListWorkloadShares",
        "TagResource",
        "UntagResource",
        "UpdateAnswer",
        "UpdateGlobalSettings",
        "UpdateIntegration",
        "UpdateLensReview",
        "UpdateProfile",
        "UpdateReviewTemplate",
        "UpdateReviewTemplateAnswer",
        "UpdateReviewTemplateLensReview",
        "UpdateShareInvitation",
        "UpdateWorkload",
        "UpdateWorkloadShare",
        "UpgradeLensReview",
        "UpgradeProfileVersion",
        "UpgradeReviewTemplateLensReview",
      ],
      routes: {
        standard: [
          {
            locations: ["aws", "aws-us-gov"],
            url: "https://wellarchitected.{region}.amazonaws.com",
          },
          {
            locations: ["aws-cn"],
            url: "https://wellarchitected.{region}.amazonaws.com.cn",
          },
          {
            locations: ["aws-iso"],
            url: "https://wellarchitected.{region}.c2s.ic.gov",
          },
          {
            locations: ["aws-iso-b"],
            url: "https://wellarchitected.{region}.sc2s.sgov.gov",
          },
          {
            locations: ["aws-iso-f"],
            url: "https://wellarchitected.{region}.csp.hci.ic.gov",
          },
          {
            locations: ["aws-eusc"],
            url: "https://wellarchitected.{region}.amazonaws.eu",
          },
        ],
        fips: [
          {
            locations: ["aws", "aws-us-gov"],
            url: "https://wellarchitected-fips.{region}.amazonaws.com",
          },
          {
            locations: ["aws-cn"],
            url: "https://wellarchitected-fips.{region}.amazonaws.com.cn",
          },
          {
            locations: ["aws-iso"],
            url: "https://wellarchitected-fips.{region}.c2s.ic.gov",
          },
          {
            locations: ["aws-iso-b"],
            url: "https://wellarchitected-fips.{region}.sc2s.sgov.gov",
          },
          {
            locations: ["aws-iso-f"],
            url: "https://wellarchitected-fips.{region}.csp.hci.ic.gov",
          },
          {
            locations: ["aws-eusc"],
            url: "https://wellarchitected-fips.{region}.amazonaws.eu",
          },
        ],
        dualStack: [
          {
            locations: ["aws", "aws-us-gov"],
            url: "https://wellarchitected.{region}.api.aws",
          },
          {
            locations: ["aws-cn"],
            url: "https://wellarchitected.{region}.api.amazonwebservices.com.cn",
          },
          {
            locations: ["aws-iso"],
            url: "https://wellarchitected.{region}.api.aws.ic.gov",
          },
          {
            locations: ["aws-iso-b"],
            url: "https://wellarchitected.{region}.api.aws.scloud",
          },
          {
            locations: ["aws-iso-f"],
            url: "https://wellarchitected.{region}.api.aws.hci.ic.gov",
          },
          {
            locations: ["aws-eusc"],
            url: "https://wellarchitected.{region}.api.amazonwebservices.eu",
          },
        ],
        fipsDualStack: [
          {
            locations: ["aws", "aws-us-gov"],
            url: "https://wellarchitected-fips.{region}.api.aws",
          },
          {
            locations: ["aws-cn"],
            url: "https://wellarchitected-fips.{region}.api.amazonwebservices.com.cn",
          },
          {
            locations: ["aws-iso"],
            url: "https://wellarchitected-fips.{region}.api.aws.ic.gov",
          },
          {
            locations: ["aws-iso-b"],
            url: "https://wellarchitected-fips.{region}.api.aws.scloud",
          },
          {
            locations: ["aws-iso-f"],
            url: "https://wellarchitected-fips.{region}.api.aws.hci.ic.gov",
          },
          {
            locations: ["aws-eusc"],
            url: "https://wellarchitected-fips.{region}.api.amazonwebservices.eu",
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
    },
    {
      operations: [
        "CreateAgentBasicProfile",
        "CreateAgentContext",
        "CreateAgentGoal",
        "CreateAgentOrganizationalProfile",
        "CreateAgentOrganizationalReport",
        "CreateAgentProfile",
        "DeleteAgentContext",
        "DeleteAgentGoal",
        "DeleteAgentOrganizationalReport",
        "DeleteAgentProfile",
        "DeleteAgentProfilePolicy",
        "DeleteAgentRecommendationPolicy",
        "GetAgentContext",
        "GetAgentGoal",
        "GetAgentOrganizationalReport",
        "GetAgentOrganizationalReportData",
        "GetAgentPreferences",
        "GetAgentProfile",
        "GetAgentProfilePolicy",
        "GetAgentRecommendation",
        "GetAgentRecommendationGeneration",
        "GetAgentRecommendationPolicy",
        "ListAgentContexts",
        "ListAgentGoals",
        "ListAgentOrganizationalReports",
        "ListAgentProfiles",
        "ListAgentRecommendationGenerations",
        "ListAgentRecommendationItems",
        "ListAgentRecommendations",
        "PutAgentPreferences",
        "PutAgentProfilePolicy",
        "PutAgentRecommendationFeedback",
        "PutAgentRecommendationPolicy",
        "SendAgentOrganizationalReportDataToS3",
        "StartAgentRecommendationGeneration",
        "UpdateAgentContext",
        "UpdateAgentGoal",
        "UpdateAgentOrganizationalProfile",
        "UpdateAgentProfile",
        "UpdateAgentRecommendationStatus",
      ],
      routes: {
        standard: [
          {
            locations: ["aws", "aws-us-gov"],
            url: "https://wellarchitected-agent.{region}.amazonaws.com",
          },
          {
            locations: ["aws-cn"],
            url: "https://wellarchitected-agent.{region}.amazonaws.com.cn",
          },
          {
            locations: ["aws-iso"],
            url: "https://wellarchitected-agent.{region}.c2s.ic.gov",
          },
          {
            locations: ["aws-iso-b"],
            url: "https://wellarchitected-agent.{region}.sc2s.sgov.gov",
          },
          {
            locations: ["aws-iso-f"],
            url: "https://wellarchitected-agent.{region}.csp.hci.ic.gov",
          },
          {
            locations: ["aws-eusc"],
            url: "https://wellarchitected-agent.{region}.amazonaws.eu",
          },
        ],
        fips: [
          {
            locations: ["aws", "aws-us-gov"],
            url: "https://wellarchitected-agent-fips.{region}.amazonaws.com",
          },
          {
            locations: ["aws-cn"],
            url: "https://wellarchitected-agent-fips.{region}.amazonaws.com.cn",
          },
          {
            locations: ["aws-iso"],
            url: "https://wellarchitected-agent-fips.{region}.c2s.ic.gov",
          },
          {
            locations: ["aws-iso-b"],
            url: "https://wellarchitected-agent-fips.{region}.sc2s.sgov.gov",
          },
          {
            locations: ["aws-iso-f"],
            url: "https://wellarchitected-agent-fips.{region}.csp.hci.ic.gov",
          },
          {
            locations: ["aws-eusc"],
            url: "https://wellarchitected-agent-fips.{region}.amazonaws.eu",
          },
        ],
        dualStack: [
          {
            locations: ["aws", "aws-us-gov"],
            url: "https://wellarchitected-agent.{region}.api.aws",
          },
          {
            locations: ["aws-cn"],
            url: "https://wellarchitected-agent.{region}.api.amazonwebservices.com.cn",
          },
          {
            locations: ["aws-iso"],
            url: "https://wellarchitected-agent.{region}.api.aws.ic.gov",
          },
          {
            locations: ["aws-iso-b"],
            url: "https://wellarchitected-agent.{region}.api.aws.scloud",
          },
          {
            locations: ["aws-iso-f"],
            url: "https://wellarchitected-agent.{region}.api.aws.hci.ic.gov",
          },
          {
            locations: ["aws-eusc"],
            url: "https://wellarchitected-agent.{region}.api.amazonwebservices.eu",
          },
        ],
        fipsDualStack: [
          {
            locations: ["aws", "aws-us-gov"],
            url: "https://wellarchitected-agent-fips.{region}.api.aws",
          },
          {
            locations: ["aws-cn"],
            url: "https://wellarchitected-agent-fips.{region}.api.amazonwebservices.com.cn",
          },
          {
            locations: ["aws-iso"],
            url: "https://wellarchitected-agent-fips.{region}.api.aws.ic.gov",
          },
          {
            locations: ["aws-iso-b"],
            url: "https://wellarchitected-agent-fips.{region}.api.aws.scloud",
          },
          {
            locations: ["aws-iso-f"],
            url: "https://wellarchitected-agent-fips.{region}.api.aws.hci.ic.gov",
          },
          {
            locations: ["aws-eusc"],
            url: "https://wellarchitected-agent-fips.{region}.api.amazonwebservices.eu",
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
    },
  ],
};

const wellArchitectedErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const wellArchitectedErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const wellArchitectedErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: InternalServerException,
};

const wellArchitectedErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const wellArchitectedErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: ThrottlingException,
};

const wellArchitectedErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const wellArchitectedErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const associateLensesOperation = () =>
  ({
    name: "AssociateLenses",
    method: "PATCH",
    path: "/workloads/:WorkloadId/associateLenses",
    rest: {
      status: 200,
    },
    requestFields: {
      params: AssociateLensesInput.mapFields(pick(["WorkloadId"])),
      payload: AssociateLensesInput.mapFields(pick(["LensAliases"])),
    },
    input: AssociateLensesInput,
    output: Empty(200),
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorConflictException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const associateProfilesOperation = () =>
  ({
    name: "AssociateProfiles",
    method: "PATCH",
    path: "/workloads/:WorkloadId/associateProfiles",
    rest: {
      status: 200,
    },
    requestFields: {
      params: AssociateProfilesInput.mapFields(pick(["WorkloadId"])),
      payload: AssociateProfilesInput.mapFields(pick(["ProfileArns"])),
    },
    input: AssociateProfilesInput,
    output: Empty(200),
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorConflictException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const createAgentBasicProfileOperation = () =>
  ({
    name: "CreateAgentBasicProfile",
    method: "POST",
    path: "/api/v1/agent-basic-profile",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: CreateAgentBasicProfileRequest.mapFields(pick(["tags"])),
    },
    input: CreateAgentBasicProfileRequest,
    output: CreateAgentBasicProfileResponseContent,
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorConflictException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorServiceQuotaExceededException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const createAgentContextOperation = () =>
  ({
    name: "CreateAgentContext",
    method: "POST",
    path: "/api/v1/agent-profiles/:profileArn/contexts",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateAgentContextRequest.mapFields(pick(["profileArn"])),
      payload: CreateAgentContextRequest.mapFields(
        pick(["clientToken", "contextType", "title", "content"]),
      ),
    },
    input: CreateAgentContextRequest,
    output: CreateAgentContextResponseContent,
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorConflictException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorServiceQuotaExceededException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const createAgentGoalOperation = () =>
  ({
    name: "CreateAgentGoal",
    method: "POST",
    path: "/api/v1/agent-profiles/:profileArn/goals",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateAgentGoalRequest.mapFields(pick(["profileArn"])),
      payload: CreateAgentGoalRequest.mapFields(
        pick(["pillars", "clientToken", "description", "title"]),
      ),
    },
    input: CreateAgentGoalRequest,
    output: CreateAgentGoalResponseContent,
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorConflictException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorServiceQuotaExceededException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const createAgentOrganizationalProfileOperation = () =>
  ({
    name: "CreateAgentOrganizationalProfile",
    method: "POST",
    path: "/api/v1/agent-organizational-profiles",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateAgentOrganizationalProfileRequest.mapFields(
        pick([
          "pillars",
          "businessOverview",
          "organizationalAggregationConfiguration",
          "displayName",
          "clientToken",
          "name",
          "description",
          "deletionProtection",
          "tags",
        ]),
      ),
    },
    input: CreateAgentOrganizationalProfileRequest,
    output: CreateAgentOrganizationalProfileResponseContent,
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorConflictException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorServiceQuotaExceededException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const createAgentOrganizationalReportOperation = () =>
  ({
    name: "CreateAgentOrganizationalReport",
    method: "POST",
    path: "/api/v1/agent-organizational-reports",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      payload: CreateAgentOrganizationalReportRequest.mapFields(
        pick(["clientToken", "label", "filters"]),
      ),
    },
    input: CreateAgentOrganizationalReportRequest,
    output: CreateAgentOrganizationalReportResponseContent,
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorConflictException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorServiceQuotaExceededException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const createAgentProfileOperation = () =>
  ({
    name: "CreateAgentProfile",
    method: "POST",
    path: "/api/v1/agent-profiles",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateAgentProfileRequest.mapFields(
        pick([
          "pillars",
          "businessOverview",
          "executionRoleArn",
          "displayName",
          "clientToken",
          "aggregationConfiguration",
          "name",
          "description",
          "deletionProtection",
          "tags",
        ]),
      ),
    },
    input: CreateAgentProfileRequest,
    output: CreateAgentProfileResponseContent,
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorConflictException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorServiceQuotaExceededException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const createLensShareOperation = () =>
  ({
    name: "CreateLensShare",
    method: "POST",
    path: "/lenses/:LensAlias/shares",
    idempotencyTokens: ["ClientRequestToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateLensShareInput.mapFields(pick(["LensAlias"])),
      payload: CreateLensShareInput.mapFields(
        pick(["ClientRequestToken", "SharedWith"]),
      ),
    },
    input: CreateLensShareInput,
    output: CreateLensShareResponseContent,
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorConflictException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorServiceQuotaExceededException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const createLensVersionOperation = () =>
  ({
    name: "CreateLensVersion",
    method: "POST",
    path: "/lenses/:LensAlias/versions",
    idempotencyTokens: ["ClientRequestToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateLensVersionInput.mapFields(pick(["LensAlias"])),
      payload: CreateLensVersionInput.mapFields(
        pick(["IsMajorVersion", "LensVersion", "ClientRequestToken"]),
      ),
    },
    input: CreateLensVersionInput,
    output: CreateLensVersionResponseContent,
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorConflictException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorServiceQuotaExceededException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const createMilestoneOperation = () =>
  ({
    name: "CreateMilestone",
    method: "POST",
    path: "/workloads/:WorkloadId/milestones",
    idempotencyTokens: ["ClientRequestToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateMilestoneInput.mapFields(pick(["WorkloadId"])),
      payload: CreateMilestoneInput.mapFields(
        pick(["ClientRequestToken", "MilestoneName"]),
      ),
    },
    input: CreateMilestoneInput,
    output: CreateMilestoneResponseContent,
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorConflictException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorServiceQuotaExceededException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const createProfileOperation = () =>
  ({
    name: "CreateProfile",
    method: "POST",
    path: "/profiles",
    idempotencyTokens: ["ClientRequestToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateProfileInput.mapFields(
        pick([
          "ClientRequestToken",
          "ProfileQuestions",
          "ProfileDescription",
          "ProfileName",
          "Tags",
        ]),
      ),
    },
    input: CreateProfileInput,
    output: CreateProfileResponseContent,
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorConflictException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorServiceQuotaExceededException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const createProfileShareOperation = () =>
  ({
    name: "CreateProfileShare",
    method: "POST",
    path: "/profiles/:ProfileArn/shares",
    idempotencyTokens: ["ClientRequestToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateProfileShareInput.mapFields(pick(["ProfileArn"])),
      payload: CreateProfileShareInput.mapFields(
        pick(["ClientRequestToken", "SharedWith"]),
      ),
    },
    input: CreateProfileShareInput,
    output: CreateProfileShareResponseContent,
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorConflictException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorServiceQuotaExceededException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const createReviewTemplateOperation = () =>
  ({
    name: "CreateReviewTemplate",
    method: "POST",
    path: "/reviewTemplates",
    idempotencyTokens: ["ClientRequestToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateReviewTemplateInput.mapFields(
        pick([
          "ClientRequestToken",
          "Description",
          "TemplateName",
          "Notes",
          "Tags",
          "Lenses",
        ]),
      ),
    },
    input: CreateReviewTemplateInput,
    output: CreateReviewTemplateResponseContent,
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorConflictException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorServiceQuotaExceededException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const createTemplateShareOperation = () =>
  ({
    name: "CreateTemplateShare",
    method: "POST",
    path: "/templates/shares/:TemplateArn",
    idempotencyTokens: ["ClientRequestToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateTemplateShareInput.mapFields(pick(["TemplateArn"])),
      payload: CreateTemplateShareInput.mapFields(
        pick(["ClientRequestToken", "SharedWith"]),
      ),
    },
    input: CreateTemplateShareInput,
    output: CreateTemplateShareResponseContent,
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorConflictException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorServiceQuotaExceededException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const createWorkloadOperation = () =>
  ({
    name: "CreateWorkload",
    method: "POST",
    path: "/workloads",
    idempotencyTokens: ["ClientRequestToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateWorkloadInput.mapFields(
        pick([
          "ArchitecturalDesign",
          "Description",
          "ReviewOwner",
          "AccountIds",
          "Applications",
          "NonAwsRegions",
          "ProfileArns",
          "IndustryType",
          "Industry",
          "ClientRequestToken",
          "ReviewTemplateArns",
          "AwsRegions",
          "WorkloadName",
          "JiraConfiguration",
          "Environment",
          "PillarPriorities",
          "DiscoveryConfig",
          "Notes",
          "Tags",
          "Lenses",
        ]),
      ),
    },
    input: CreateWorkloadInput,
    output: CreateWorkloadResponseContent,
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorConflictException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorServiceQuotaExceededException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const createWorkloadShareOperation = () =>
  ({
    name: "CreateWorkloadShare",
    method: "POST",
    path: "/workloads/:WorkloadId/shares",
    idempotencyTokens: ["ClientRequestToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateWorkloadShareInput.mapFields(pick(["WorkloadId"])),
      payload: CreateWorkloadShareInput.mapFields(
        pick(["ClientRequestToken", "SharedWith", "PermissionType"]),
      ),
    },
    input: CreateWorkloadShareInput,
    output: CreateWorkloadShareResponseContent,
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorConflictException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorServiceQuotaExceededException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const deleteAgentContextOperation = () =>
  ({
    name: "DeleteAgentContext",
    method: "DELETE",
    path: "/api/v1/agent-profiles/:profileArn/contexts/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteAgentContextRequest.mapFields(pick(["profileArn", "id"])),
    },
    input: DeleteAgentContextRequest,
    output: Empty(200),
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const deleteAgentGoalOperation = () =>
  ({
    name: "DeleteAgentGoal",
    method: "DELETE",
    path: "/api/v1/agent-profiles/:profileArn/goals/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteAgentGoalRequest.mapFields(pick(["profileArn", "id"])),
    },
    input: DeleteAgentGoalRequest,
    output: Empty(200),
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const deleteAgentOrganizationalReportOperation = () =>
  ({
    name: "DeleteAgentOrganizationalReport",
    method: "DELETE",
    path: "/api/v1/agent-organizational-reports/:reportId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: DeleteAgentOrganizationalReportRequest.mapFields(
        pick(["reportId"]),
      ),
    },
    input: DeleteAgentOrganizationalReportRequest,
    output: Empty(204),
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const deleteAgentProfileOperation = () =>
  ({
    name: "DeleteAgentProfile",
    method: "DELETE",
    path: "/api/v1/agent-profiles/:profileArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteAgentProfileRequest.mapFields(pick(["profileArn"])),
    },
    input: DeleteAgentProfileRequest,
    output: Empty(200),
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorConflictException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const deleteAgentProfilePolicyOperation = () =>
  ({
    name: "DeleteAgentProfilePolicy",
    method: "DELETE",
    path: "/api/v1/agent-profiles/:profileArn/policy",
    rest: {
      status: 204,
    },
    requestFields: {
      params: DeleteAgentProfilePolicyRequest.mapFields(pick(["profileArn"])),
    },
    input: DeleteAgentProfilePolicyRequest,
    output: Empty(204),
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const deleteAgentRecommendationPolicyOperation = () =>
  ({
    name: "DeleteAgentRecommendationPolicy",
    method: "DELETE",
    path: "/api/v1/agent-recommendations/:recommendationArn/policy",
    rest: {
      status: 204,
    },
    requestFields: {
      params: DeleteAgentRecommendationPolicyRequest.mapFields(
        pick(["recommendationArn"]),
      ),
    },
    input: DeleteAgentRecommendationPolicyRequest,
    output: Empty(204),
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const deleteLensOperation = () =>
  ({
    name: "DeleteLens",
    method: "DELETE",
    path: "/lenses/:LensAlias",
    idempotencyTokens: ["ClientRequestToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteLensInput.mapFields(pick(["LensAlias"])),
      query: DeleteLensInput.mapFields(
        pick(["ClientRequestToken", "LensStatus"]),
      ),
    },
    input: DeleteLensInput,
    output: Empty(200),
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorConflictException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const deleteLensShareOperation = () =>
  ({
    name: "DeleteLensShare",
    method: "DELETE",
    path: "/lenses/:LensAlias/shares/:ShareId",
    idempotencyTokens: ["ClientRequestToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteLensShareInput.mapFields(pick(["ShareId", "LensAlias"])),
      query: DeleteLensShareInput.mapFields(pick(["ClientRequestToken"])),
    },
    input: DeleteLensShareInput,
    output: Empty(200),
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorConflictException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const deleteProfileOperation = () =>
  ({
    name: "DeleteProfile",
    method: "DELETE",
    path: "/profiles/:ProfileArn",
    idempotencyTokens: ["ClientRequestToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteProfileInput.mapFields(pick(["ProfileArn"])),
      query: DeleteProfileInput.mapFields(pick(["ClientRequestToken"])),
    },
    input: DeleteProfileInput,
    output: Empty(200),
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorConflictException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const deleteProfileShareOperation = () =>
  ({
    name: "DeleteProfileShare",
    method: "DELETE",
    path: "/profiles/:ProfileArn/shares/:ShareId",
    idempotencyTokens: ["ClientRequestToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteProfileShareInput.mapFields(
        pick(["ShareId", "ProfileArn"]),
      ),
      query: DeleteProfileShareInput.mapFields(pick(["ClientRequestToken"])),
    },
    input: DeleteProfileShareInput,
    output: Empty(200),
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorConflictException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const deleteReviewTemplateOperation = () =>
  ({
    name: "DeleteReviewTemplate",
    method: "DELETE",
    path: "/reviewTemplates/:TemplateArn",
    idempotencyTokens: ["ClientRequestToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteReviewTemplateInput.mapFields(pick(["TemplateArn"])),
      query: DeleteReviewTemplateInput.mapFields(pick(["ClientRequestToken"])),
    },
    input: DeleteReviewTemplateInput,
    output: Empty(200),
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorConflictException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const deleteTemplateShareOperation = () =>
  ({
    name: "DeleteTemplateShare",
    method: "DELETE",
    path: "/templates/shares/:TemplateArn/:ShareId",
    idempotencyTokens: ["ClientRequestToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteTemplateShareInput.mapFields(
        pick(["TemplateArn", "ShareId"]),
      ),
      query: DeleteTemplateShareInput.mapFields(pick(["ClientRequestToken"])),
    },
    input: DeleteTemplateShareInput,
    output: Empty(200),
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorConflictException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const deleteWorkloadOperation = () =>
  ({
    name: "DeleteWorkload",
    method: "DELETE",
    path: "/workloads/:WorkloadId",
    idempotencyTokens: ["ClientRequestToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteWorkloadInput.mapFields(pick(["WorkloadId"])),
      query: DeleteWorkloadInput.mapFields(pick(["ClientRequestToken"])),
    },
    input: DeleteWorkloadInput,
    output: Empty(200),
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorConflictException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const deleteWorkloadShareOperation = () =>
  ({
    name: "DeleteWorkloadShare",
    method: "DELETE",
    path: "/workloads/:WorkloadId/shares/:ShareId",
    idempotencyTokens: ["ClientRequestToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteWorkloadShareInput.mapFields(
        pick(["ShareId", "WorkloadId"]),
      ),
      query: DeleteWorkloadShareInput.mapFields(pick(["ClientRequestToken"])),
    },
    input: DeleteWorkloadShareInput,
    output: Empty(200),
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorConflictException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const disassociateLensesOperation = () =>
  ({
    name: "DisassociateLenses",
    method: "PATCH",
    path: "/workloads/:WorkloadId/disassociateLenses",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DisassociateLensesInput.mapFields(pick(["WorkloadId"])),
      payload: DisassociateLensesInput.mapFields(pick(["LensAliases"])),
    },
    input: DisassociateLensesInput,
    output: Empty(200),
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorConflictException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const disassociateProfilesOperation = () =>
  ({
    name: "DisassociateProfiles",
    method: "PATCH",
    path: "/workloads/:WorkloadId/disassociateProfiles",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DisassociateProfilesInput.mapFields(pick(["WorkloadId"])),
      payload: DisassociateProfilesInput.mapFields(pick(["ProfileArns"])),
    },
    input: DisassociateProfilesInput,
    output: Empty(200),
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorConflictException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const exportLensOperation = () =>
  ({
    name: "ExportLens",
    method: "GET",
    path: "/lenses/:LensAlias/export",
    rest: {
      status: 200,
    },
    requestFields: {
      params: ExportLensInput.mapFields(pick(["LensAlias"])),
      query: ExportLensInput.mapFields(pick(["LensVersion"])),
    },
    input: ExportLensInput,
    output: ExportLensResponseContent,
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const getAgentContextOperation = () =>
  ({
    name: "GetAgentContext",
    method: "GET",
    path: "/api/v1/agent-profiles/:profileArn/contexts/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetAgentContextRequest.mapFields(pick(["profileArn", "id"])),
    },
    input: GetAgentContextRequest,
    output: GetAgentContextResponseContent,
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const getAgentGoalOperation = () =>
  ({
    name: "GetAgentGoal",
    method: "GET",
    path: "/api/v1/agent-profiles/:profileArn/goals/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetAgentGoalRequest.mapFields(pick(["profileArn", "id"])),
    },
    input: GetAgentGoalRequest,
    output: GetAgentGoalResponseContent,
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const getAgentOrganizationalReportOperation = () =>
  ({
    name: "GetAgentOrganizationalReport",
    method: "GET",
    path: "/api/v1/agent-organizational-reports/:reportId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetAgentOrganizationalReportRequest.mapFields(pick(["reportId"])),
    },
    input: GetAgentOrganizationalReportRequest,
    output: GetAgentOrganizationalReportResponseContent,
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const getAgentOrganizationalReportDataOperation = () =>
  ({
    name: "GetAgentOrganizationalReportData",
    method: "GET",
    path: "/api/v1/agent-organizational-reports/:reportId/data",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetAgentOrganizationalReportDataRequest.mapFields(
        pick(["reportId"]),
      ),
      query: GetAgentOrganizationalReportDataRequest.mapFields(
        pick(["format"]),
      ),
    },
    input: GetAgentOrganizationalReportDataRequest,
    output: GetAgentOrganizationalReportDataResponseContent,
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const getAgentPreferencesOperation = () =>
  ({
    name: "GetAgentPreferences",
    method: "GET",
    path: "/api/v1/agent-preferences",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: GetAgentPreferencesRequest,
    output: GetAgentPreferencesResponseContent,
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const getAgentProfileOperation = () =>
  ({
    name: "GetAgentProfile",
    method: "GET",
    path: "/api/v1/agent-profiles/:profileArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetAgentProfileRequest.mapFields(pick(["profileArn"])),
    },
    input: GetAgentProfileRequest,
    output: GetAgentProfileResponseContent,
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const getAgentProfilePolicyOperation = () =>
  ({
    name: "GetAgentProfilePolicy",
    method: "GET",
    path: "/api/v1/agent-profiles/:profileArn/policy",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetAgentProfilePolicyRequest.mapFields(pick(["profileArn"])),
    },
    input: GetAgentProfilePolicyRequest,
    output: GetAgentProfilePolicyResponseContent,
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const getAgentRecommendationOperation = () =>
  ({
    name: "GetAgentRecommendation",
    method: "GET",
    path: "/api/v1/agent-recommendations/:recommendationArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetAgentRecommendationRequest.mapFields(
        pick(["recommendationArn"]),
      ),
      query: GetAgentRecommendationRequest.mapFields(pick(["remediationType"])),
    },
    input: GetAgentRecommendationRequest,
    output: GetAgentRecommendationResponseContent,
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const getAgentRecommendationGenerationOperation = () =>
  ({
    name: "GetAgentRecommendationGeneration",
    method: "GET",
    path: "/api/v1/agent-profiles/:profileArn/generations/:generationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetAgentRecommendationGenerationRequest.mapFields(
        pick(["generationId", "profileArn"]),
      ),
    },
    input: GetAgentRecommendationGenerationRequest,
    output: GetAgentRecommendationGenerationResponseContent,
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const getAgentRecommendationPolicyOperation = () =>
  ({
    name: "GetAgentRecommendationPolicy",
    method: "GET",
    path: "/api/v1/agent-recommendations/:recommendationArn/policy",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetAgentRecommendationPolicyRequest.mapFields(
        pick(["recommendationArn"]),
      ),
    },
    input: GetAgentRecommendationPolicyRequest,
    output: GetAgentRecommendationPolicyResponseContent,
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const getAnswerOperation = () =>
  ({
    name: "GetAnswer",
    method: "GET",
    path: "/workloads/:WorkloadId/lensReviews/:LensAlias/answers/:QuestionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetAnswerInput.mapFields(
        pick(["WorkloadId", "QuestionId", "LensAlias"]),
      ),
      query: GetAnswerInput.mapFields(pick(["MilestoneNumber"])),
    },
    input: GetAnswerInput,
    output: GetAnswerResponseContent,
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const getConsolidatedReportOperation = () =>
  ({
    name: "GetConsolidatedReport",
    method: "GET",
    path: "/consolidatedReport",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: GetConsolidatedReportInput.mapFields(
        pick(["Format", "NextToken", "IncludeSharedResources", "MaxResults"]),
      ),
    },
    input: GetConsolidatedReportInput,
    output: GetConsolidatedReportResponseContent,
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorConflictException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const getGlobalSettingsOperation = () =>
  ({
    name: "GetGlobalSettings",
    method: "GET",
    path: "/global-settings",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Unit,
    output: GetGlobalSettingsResponseContent,
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const getLensOperation = () =>
  ({
    name: "GetLens",
    method: "GET",
    path: "/lenses/:LensAlias",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetLensInput.mapFields(pick(["LensAlias"])),
      query: GetLensInput.mapFields(pick(["LensVersion"])),
    },
    input: GetLensInput,
    output: GetLensResponseContent,
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const getLensReviewOperation = () =>
  ({
    name: "GetLensReview",
    method: "GET",
    path: "/workloads/:WorkloadId/lensReviews/:LensAlias",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetLensReviewInput.mapFields(pick(["WorkloadId", "LensAlias"])),
      query: GetLensReviewInput.mapFields(pick(["MilestoneNumber"])),
    },
    input: GetLensReviewInput,
    output: GetLensReviewResponseContent,
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const getLensReviewReportOperation = () =>
  ({
    name: "GetLensReviewReport",
    method: "GET",
    path: "/workloads/:WorkloadId/lensReviews/:LensAlias/report",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetLensReviewReportInput.mapFields(
        pick(["WorkloadId", "LensAlias"]),
      ),
      query: GetLensReviewReportInput.mapFields(pick(["MilestoneNumber"])),
    },
    input: GetLensReviewReportInput,
    output: GetLensReviewReportResponseContent,
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const getLensVersionDifferenceOperation = () =>
  ({
    name: "GetLensVersionDifference",
    method: "GET",
    path: "/lenses/:LensAlias/versionDifference",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetLensVersionDifferenceInput.mapFields(pick(["LensAlias"])),
      query: GetLensVersionDifferenceInput.mapFields(
        pick(["BaseLensVersion", "TargetLensVersion"]),
      ),
    },
    input: GetLensVersionDifferenceInput,
    output: GetLensVersionDifferenceResponseContent,
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const getMilestoneOperation = () =>
  ({
    name: "GetMilestone",
    method: "GET",
    path: "/workloads/:WorkloadId/milestones/:MilestoneNumber",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetMilestoneInput.mapFields(
        pick(["WorkloadId", "MilestoneNumber"]),
      ),
    },
    input: GetMilestoneInput,
    output: GetMilestoneResponseContent,
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const getProfileOperation = () =>
  ({
    name: "GetProfile",
    method: "GET",
    path: "/profiles/:ProfileArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetProfileInput.mapFields(pick(["ProfileArn"])),
      query: GetProfileInput.mapFields(pick(["ProfileVersion"])),
    },
    input: GetProfileInput,
    output: GetProfileResponseContent,
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const getProfileTemplateOperation = () =>
  ({
    name: "GetProfileTemplate",
    method: "GET",
    path: "/profileTemplate",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: GetProfileTemplateInput,
    output: GetProfileTemplateResponseContent,
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const getReviewTemplateOperation = () =>
  ({
    name: "GetReviewTemplate",
    method: "GET",
    path: "/reviewTemplates/:TemplateArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetReviewTemplateInput.mapFields(pick(["TemplateArn"])),
    },
    input: GetReviewTemplateInput,
    output: GetReviewTemplateResponseContent,
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const getReviewTemplateAnswerOperation = () =>
  ({
    name: "GetReviewTemplateAnswer",
    method: "GET",
    path: "/reviewTemplates/:TemplateArn/lensReviews/:LensAlias/answers/:QuestionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetReviewTemplateAnswerInput.mapFields(
        pick(["TemplateArn", "QuestionId", "LensAlias"]),
      ),
    },
    input: GetReviewTemplateAnswerInput,
    output: GetReviewTemplateAnswerResponseContent,
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const getReviewTemplateLensReviewOperation = () =>
  ({
    name: "GetReviewTemplateLensReview",
    method: "GET",
    path: "/reviewTemplates/:TemplateArn/lensReviews/:LensAlias",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetReviewTemplateLensReviewInput.mapFields(
        pick(["TemplateArn", "LensAlias"]),
      ),
    },
    input: GetReviewTemplateLensReviewInput,
    output: GetReviewTemplateLensReviewResponseContent,
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const getWorkloadOperation = () =>
  ({
    name: "GetWorkload",
    method: "GET",
    path: "/workloads/:WorkloadId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetWorkloadInput.mapFields(pick(["WorkloadId"])),
    },
    input: GetWorkloadInput,
    output: GetWorkloadResponseContent,
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const importLensOperation = () =>
  ({
    name: "ImportLens",
    method: "PUT",
    path: "/importLens",
    idempotencyTokens: ["ClientRequestToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ImportLensInput.mapFields(
        pick(["ClientRequestToken", "LensAlias", "JSONString", "Tags"]),
      ),
    },
    input: ImportLensInput,
    output: ImportLensResponseContent,
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorConflictException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorServiceQuotaExceededException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const listAgentContextsOperation = () =>
  ({
    name: "ListAgentContexts",
    method: "GET",
    path: "/api/v1/agent-profiles/:profileArn/contexts",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListAgentContextsRequest.mapFields(pick(["profileArn"])),
      query: ListAgentContextsRequest.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: ListAgentContextsRequest,
    output: ListAgentContextsResponseContent,
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const listAgentGoalsOperation = () =>
  ({
    name: "ListAgentGoals",
    method: "GET",
    path: "/api/v1/agent-profiles/:profileArn/goals",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListAgentGoalsRequest.mapFields(pick(["profileArn"])),
      query: ListAgentGoalsRequest.mapFields(pick(["maxResults", "nextToken"])),
    },
    input: ListAgentGoalsRequest,
    output: ListAgentGoalsResponseContent,
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const listAgentOrganizationalReportsOperation = () =>
  ({
    name: "ListAgentOrganizationalReports",
    method: "GET",
    path: "/api/v1/agent-organizational-reports",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListAgentOrganizationalReportsRequest.mapFields(
        pick(["maxResults", "nextToken", "state"]),
      ),
    },
    input: ListAgentOrganizationalReportsRequest,
    output: ListAgentOrganizationalReportsResponseContent,
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const listAgentProfilesOperation = () =>
  ({
    name: "ListAgentProfiles",
    method: "GET",
    path: "/api/v1/agent-profiles",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListAgentProfilesRequest.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: ListAgentProfilesRequest,
    output: ListAgentProfilesResponseContent,
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const listAgentRecommendationGenerationsOperation = () =>
  ({
    name: "ListAgentRecommendationGenerations",
    method: "GET",
    path: "/api/v1/agent-profiles/:profileArn/generations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListAgentRecommendationGenerationsRequest.mapFields(
        pick(["profileArn"]),
      ),
      query: ListAgentRecommendationGenerationsRequest.mapFields(
        pick(["maxResults", "nextToken", "recommendationType"]),
      ).pipe(
        encodeKeys({
          maxResults: "MaxResults",
          nextToken: "NextToken",
          recommendationType: "RecommendationType",
        }),
      ),
    },
    input: ListAgentRecommendationGenerationsRequest,
    output: ListAgentRecommendationGenerationsResponseContent,
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const listAgentRecommendationItemsOperation = () =>
  ({
    name: "ListAgentRecommendationItems",
    method: "GET",
    path: "/api/v1/agent-recommendations/:recommendationArn/items",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListAgentRecommendationItemsRequest.mapFields(
        pick(["recommendationArn"]),
      ),
      query: ListAgentRecommendationItemsRequest.mapFields(
        pick(["maxResults", "nextToken", "type"]),
      ),
    },
    input: ListAgentRecommendationItemsRequest,
    output: ListAgentRecommendationItemsResponseContent,
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const listAgentRecommendationsOperation = () =>
  ({
    name: "ListAgentRecommendations",
    method: "GET",
    path: "/api/v1/agent-profiles/:profileArn/recommendations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListAgentRecommendationsRequest.mapFields(pick(["profileArn"])),
      query: ListAgentRecommendationsRequest.mapFields(
        pick(["pillar", "maxResults", "nextToken", "state"]),
      ),
    },
    input: ListAgentRecommendationsRequest,
    output: ListAgentRecommendationsResponseContent,
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const listAnswersOperation = () =>
  ({
    name: "ListAnswers",
    method: "GET",
    path: "/workloads/:WorkloadId/lensReviews/:LensAlias/answers",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListAnswersInput.mapFields(pick(["WorkloadId", "LensAlias"])),
      query: ListAnswersInput.mapFields(
        pick([
          "QuestionPriority",
          "PillarId",
          "NextToken",
          "MaxResults",
          "MilestoneNumber",
        ]),
      ),
    },
    input: ListAnswersInput,
    output: ListAnswersResponseContent,
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const listCheckDetailsOperation = () =>
  ({
    name: "ListCheckDetails",
    method: "POST",
    path: "/workloads/:WorkloadId/checks",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListCheckDetailsInput.mapFields(pick(["WorkloadId"])),
      payload: ListCheckDetailsInput.mapFields(
        pick([
          "PillarId",
          "NextToken",
          "QuestionId",
          "MaxResults",
          "LensArn",
          "ChoiceId",
        ]),
      ),
    },
    input: ListCheckDetailsInput,
    output: ListCheckDetailsResponseContent,
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const listCheckSummariesOperation = () =>
  ({
    name: "ListCheckSummaries",
    method: "POST",
    path: "/workloads/:WorkloadId/checkSummaries",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListCheckSummariesInput.mapFields(pick(["WorkloadId"])),
      payload: ListCheckSummariesInput.mapFields(
        pick([
          "PillarId",
          "NextToken",
          "QuestionId",
          "MaxResults",
          "LensArn",
          "ChoiceId",
        ]),
      ),
    },
    input: ListCheckSummariesInput,
    output: ListCheckSummariesResponseContent,
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const listLensReviewImprovementsOperation = () =>
  ({
    name: "ListLensReviewImprovements",
    method: "GET",
    path: "/workloads/:WorkloadId/lensReviews/:LensAlias/improvements",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListLensReviewImprovementsInput.mapFields(
        pick(["WorkloadId", "LensAlias"]),
      ),
      query: ListLensReviewImprovementsInput.mapFields(
        pick([
          "QuestionPriority",
          "PillarId",
          "NextToken",
          "MaxResults",
          "MilestoneNumber",
        ]),
      ),
    },
    input: ListLensReviewImprovementsInput,
    output: ListLensReviewImprovementsResponseContent,
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const listLensReviewsOperation = () =>
  ({
    name: "ListLensReviews",
    method: "GET",
    path: "/workloads/:WorkloadId/lensReviews",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListLensReviewsInput.mapFields(pick(["WorkloadId"])),
      query: ListLensReviewsInput.mapFields(
        pick(["NextToken", "MaxResults", "MilestoneNumber"]),
      ),
    },
    input: ListLensReviewsInput,
    output: ListLensReviewsResponseContent,
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const listLensSharesOperation = () =>
  ({
    name: "ListLensShares",
    method: "GET",
    path: "/lenses/:LensAlias/shares",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListLensSharesInput.mapFields(pick(["LensAlias"])),
      query: ListLensSharesInput.mapFields(
        pick(["SharedWithPrefix", "Status", "NextToken", "MaxResults"]),
      ),
    },
    input: ListLensSharesInput,
    output: ListLensSharesResponseContent,
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const listLensesOperation = () =>
  ({
    name: "ListLenses",
    method: "GET",
    path: "/lenses",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListLensesInput.mapFields(
        pick(["NextToken", "LensName", "MaxResults", "LensType", "LensStatus"]),
      ),
    },
    input: ListLensesInput,
    output: ListLensesResponseContent,
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const listMilestonesOperation = () =>
  ({
    name: "ListMilestones",
    method: "POST",
    path: "/workloads/:WorkloadId/milestonesSummaries",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListMilestonesInput.mapFields(pick(["WorkloadId"])),
      payload: ListMilestonesInput.mapFields(pick(["NextToken", "MaxResults"])),
    },
    input: ListMilestonesInput,
    output: ListMilestonesResponseContent,
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const listNotificationsOperation = () =>
  ({
    name: "ListNotifications",
    method: "POST",
    path: "/notifications",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListNotificationsInput.mapFields(
        pick(["ResourceArn", "NextToken", "WorkloadId", "MaxResults"]),
      ),
    },
    input: ListNotificationsInput,
    output: ListNotificationsResponseContent,
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const listProfileNotificationsOperation = () =>
  ({
    name: "ListProfileNotifications",
    method: "GET",
    path: "/profileNotifications",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListProfileNotificationsInput.mapFields(
        pick(["NextToken", "WorkloadId", "MaxResults"]),
      ),
    },
    input: ListProfileNotificationsInput,
    output: ListProfileNotificationsResponseContent,
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const listProfileSharesOperation = () =>
  ({
    name: "ListProfileShares",
    method: "GET",
    path: "/profiles/:ProfileArn/shares",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListProfileSharesInput.mapFields(pick(["ProfileArn"])),
      query: ListProfileSharesInput.mapFields(
        pick(["SharedWithPrefix", "Status", "NextToken", "MaxResults"]),
      ),
    },
    input: ListProfileSharesInput,
    output: ListProfileSharesResponseContent,
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const listProfilesOperation = () =>
  ({
    name: "ListProfiles",
    method: "GET",
    path: "/profileSummaries",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListProfilesInput.mapFields(
        pick([
          "NextToken",
          "ProfileNamePrefix",
          "MaxResults",
          "ProfileOwnerType",
        ]),
      ),
    },
    input: ListProfilesInput,
    output: ListProfilesResponseContent,
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const listReviewTemplateAnswersOperation = () =>
  ({
    name: "ListReviewTemplateAnswers",
    method: "GET",
    path: "/reviewTemplates/:TemplateArn/lensReviews/:LensAlias/answers",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListReviewTemplateAnswersInput.mapFields(
        pick(["TemplateArn", "LensAlias"]),
      ),
      query: ListReviewTemplateAnswersInput.mapFields(
        pick(["PillarId", "NextToken", "MaxResults"]),
      ),
    },
    input: ListReviewTemplateAnswersInput,
    output: ListReviewTemplateAnswersResponseContent,
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const listReviewTemplatesOperation = () =>
  ({
    name: "ListReviewTemplates",
    method: "GET",
    path: "/reviewTemplates",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListReviewTemplatesInput.mapFields(
        pick(["NextToken", "MaxResults"]),
      ),
    },
    input: ListReviewTemplatesInput,
    output: ListReviewTemplatesResponseContent,
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const listShareInvitationsOperation = () =>
  ({
    name: "ListShareInvitations",
    method: "GET",
    path: "/shareInvitations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListShareInvitationsInput.mapFields(
        pick([
          "LensNamePrefix",
          "NextToken",
          "ProfileNamePrefix",
          "ShareResourceType",
          "MaxResults",
          "WorkloadNamePrefix",
          "TemplateNamePrefix",
        ]),
      ),
    },
    input: ListShareInvitationsInput,
    output: ListShareInvitationsResponseContent,
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/tags/:WorkloadArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListTagsForResourceInput.mapFields(pick(["WorkloadArn"])),
    },
    input: ListTagsForResourceInput,
    output: ListTagsForResourceResponseContent,
    errors: [
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
    ],
  }) as const;

const listTemplateSharesOperation = () =>
  ({
    name: "ListTemplateShares",
    method: "GET",
    path: "/templates/shares/:TemplateArn",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListTemplateSharesInput.mapFields(pick(["TemplateArn"])),
      query: ListTemplateSharesInput.mapFields(
        pick(["SharedWithPrefix", "Status", "NextToken", "MaxResults"]),
      ),
    },
    input: ListTemplateSharesInput,
    output: ListTemplateSharesResponseContent,
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const listWorkloadSharesOperation = () =>
  ({
    name: "ListWorkloadShares",
    method: "GET",
    path: "/workloads/:WorkloadId/shares",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListWorkloadSharesInput.mapFields(pick(["WorkloadId"])),
      query: ListWorkloadSharesInput.mapFields(
        pick(["SharedWithPrefix", "Status", "NextToken", "MaxResults"]),
      ),
    },
    input: ListWorkloadSharesInput,
    output: ListWorkloadSharesResponseContent,
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const listWorkloadsOperation = () =>
  ({
    name: "ListWorkloads",
    method: "POST",
    path: "/workloadsSummaries",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListWorkloadsInput.mapFields(
        pick(["NextToken", "MaxResults", "WorkloadNamePrefix"]),
      ),
    },
    input: ListWorkloadsInput,
    output: ListWorkloadsResponseContent,
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const putAgentPreferencesOperation = () =>
  ({
    name: "PutAgentPreferences",
    method: "PUT",
    path: "/api/v1/agent-preferences",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: PutAgentPreferencesRequest.mapFields(pick(["preferences"])),
    },
    input: PutAgentPreferencesRequest,
    output: Empty(200),
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorConflictException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const putAgentProfilePolicyOperation = () =>
  ({
    name: "PutAgentProfilePolicy",
    method: "PUT",
    path: "/api/v1/agent-profiles/:profileArn/policy",
    rest: {
      status: 200,
    },
    requestFields: {
      params: PutAgentProfilePolicyRequest.mapFields(pick(["profileArn"])),
      payload: PutAgentProfilePolicyRequest.mapFields(pick(["policy"])),
    },
    input: PutAgentProfilePolicyRequest,
    output: Empty(200),
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const putAgentRecommendationFeedbackOperation = () =>
  ({
    name: "PutAgentRecommendationFeedback",
    method: "PUT",
    path: "/api/v1/agent-recommendations/:recommendationArn/feedback",
    rest: {
      status: 200,
    },
    requestFields: {
      params: PutAgentRecommendationFeedbackRequest.mapFields(
        pick(["recommendationArn"]),
      ),
      payload: PutAgentRecommendationFeedbackRequest.mapFields(
        pick(["comments", "feedbackCategory", "type"]),
      ),
    },
    input: PutAgentRecommendationFeedbackRequest,
    output: Empty(200),
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const putAgentRecommendationPolicyOperation = () =>
  ({
    name: "PutAgentRecommendationPolicy",
    method: "PUT",
    path: "/api/v1/agent-recommendations/:recommendationArn/policy",
    rest: {
      status: 200,
    },
    requestFields: {
      params: PutAgentRecommendationPolicyRequest.mapFields(
        pick(["recommendationArn"]),
      ),
      payload: PutAgentRecommendationPolicyRequest.mapFields(pick(["policy"])),
    },
    input: PutAgentRecommendationPolicyRequest,
    output: Empty(200),
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const sendAgentOrganizationalReportDataToS3Operation = () =>
  ({
    name: "SendAgentOrganizationalReportDataToS3",
    method: "POST",
    path: "/api/v1/agent-organizational-reports/:reportId/send-to-s3",
    rest: {
      status: 200,
    },
    requestFields: {
      params: SendAgentOrganizationalReportDataToS3Request.mapFields(
        pick(["reportId"]),
      ),
      payload: SendAgentOrganizationalReportDataToS3Request.mapFields(
        pick(["bucketArn", "objectKey", "format"]),
      ),
    },
    input: SendAgentOrganizationalReportDataToS3Request,
    output: SendAgentOrganizationalReportDataToS3ResponseContent,
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const startAgentRecommendationGenerationOperation = () =>
  ({
    name: "StartAgentRecommendationGeneration",
    method: "POST",
    path: "/api/v1/agent-profiles/:profileArn/generations",
    rest: {
      status: 200,
    },
    requestFields: {
      params: StartAgentRecommendationGenerationRequest.mapFields(
        pick(["profileArn"]),
      ),
      payload: StartAgentRecommendationGenerationRequest.mapFields(
        pick(["types", "scope", "name", "additionalContext"]),
      ),
    },
    input: StartAgentRecommendationGenerationRequest,
    output: StartAgentRecommendationGenerationResponseContent,
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorConflictException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorServiceQuotaExceededException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tags/:WorkloadArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: TagResourceInput.mapFields(pick(["WorkloadArn"])),
      payload: TagResourceInput.mapFields(pick(["Tags"])),
    },
    input: TagResourceInput,
    output: Empty(200),
    errors: [
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/tags/:WorkloadArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UntagResourceInput.mapFields(pick(["WorkloadArn"])),
      query: UntagResourceInput.mapFields(pick(["TagKeys"])).pipe(
        encodeKeys({
          TagKeys: "tagKeys",
        }),
      ),
    },
    input: UntagResourceInput,
    output: Empty(200),
    errors: [
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
    ],
  }) as const;

const updateAgentContextOperation = () =>
  ({
    name: "UpdateAgentContext",
    method: "PUT",
    path: "/api/v1/agent-profiles/:profileArn/contexts/:id",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateAgentContextRequest.mapFields(pick(["profileArn", "id"])),
      payload: UpdateAgentContextRequest.mapFields(
        pick(["clientToken", "title", "content"]),
      ),
    },
    input: UpdateAgentContextRequest,
    output: UpdateAgentContextResponseContent,
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const updateAgentGoalOperation = () =>
  ({
    name: "UpdateAgentGoal",
    method: "PUT",
    path: "/api/v1/agent-profiles/:profileArn/goals/:id",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateAgentGoalRequest.mapFields(pick(["profileArn", "id"])),
      payload: UpdateAgentGoalRequest.mapFields(
        pick(["pillars", "clientToken", "description", "title"]),
      ),
    },
    input: UpdateAgentGoalRequest,
    output: UpdateAgentGoalResponseContent,
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const updateAgentOrganizationalProfileOperation = () =>
  ({
    name: "UpdateAgentOrganizationalProfile",
    method: "PUT",
    path: "/api/v1/agent-organizational-profiles/:profileArn",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateAgentOrganizationalProfileRequest.mapFields(
        pick(["profileArn"]),
      ),
      payload: UpdateAgentOrganizationalProfileRequest.mapFields(
        pick([
          "pillars",
          "businessOverview",
          "organizationalAggregationConfiguration",
          "clientToken",
          "displayName",
          "description",
          "deletionProtection",
        ]),
      ),
    },
    input: UpdateAgentOrganizationalProfileRequest,
    output: UpdateAgentOrganizationalProfileResponseContent,
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const updateAgentProfileOperation = () =>
  ({
    name: "UpdateAgentProfile",
    method: "PUT",
    path: "/api/v1/agent-profiles/:profileArn",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateAgentProfileRequest.mapFields(pick(["profileArn"])),
      payload: UpdateAgentProfileRequest.mapFields(
        pick([
          "pillars",
          "executionRoleArn",
          "businessOverview",
          "clientToken",
          "displayName",
          "aggregationConfiguration",
          "description",
          "deletionProtection",
        ]),
      ),
    },
    input: UpdateAgentProfileRequest,
    output: UpdateAgentProfileResponseContent,
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorServiceQuotaExceededException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const updateAgentRecommendationStatusOperation = () =>
  ({
    name: "UpdateAgentRecommendationStatus",
    method: "PATCH",
    path: "/api/v1/agent-recommendations/:recommendationArn/status",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateAgentRecommendationStatusRequest.mapFields(
        pick(["recommendationArn"]),
      ),
      payload: UpdateAgentRecommendationStatusRequest.mapFields(
        pick(["updateReason", "status"]),
      ),
    },
    input: UpdateAgentRecommendationStatusRequest,
    output: Empty(200),
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const updateAnswerOperation = () =>
  ({
    name: "UpdateAnswer",
    method: "PATCH",
    path: "/workloads/:WorkloadId/lensReviews/:LensAlias/answers/:QuestionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateAnswerInput.mapFields(
        pick(["WorkloadId", "QuestionId", "LensAlias"]),
      ),
      payload: UpdateAnswerInput.mapFields(
        pick([
          "SelectedChoices",
          "ChoiceUpdates",
          "IsApplicable",
          "Notes",
          "Reason",
        ]),
      ),
    },
    input: UpdateAnswerInput,
    output: UpdateAnswerResponseContent,
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorConflictException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const updateGlobalSettingsOperation = () =>
  ({
    name: "UpdateGlobalSettings",
    method: "PATCH",
    path: "/global-settings",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: UpdateGlobalSettingsInput.mapFields(
        pick([
          "DiscoveryIntegrationStatus",
          "JiraConfiguration",
          "OrganizationSharingStatus",
        ]),
      ),
    },
    input: UpdateGlobalSettingsInput,
    output: Empty(200),
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorConflictException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const updateIntegrationOperation = () =>
  ({
    name: "UpdateIntegration",
    method: "POST",
    path: "/workloads/:WorkloadId/updateIntegration",
    idempotencyTokens: ["ClientRequestToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateIntegrationInput.mapFields(pick(["WorkloadId"])),
      payload: UpdateIntegrationInput.mapFields(
        pick(["ClientRequestToken", "IntegratingService"]),
      ),
    },
    input: UpdateIntegrationInput,
    output: Empty(200),
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorConflictException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const updateLensReviewOperation = () =>
  ({
    name: "UpdateLensReview",
    method: "PATCH",
    path: "/workloads/:WorkloadId/lensReviews/:LensAlias",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateLensReviewInput.mapFields(
        pick(["WorkloadId", "LensAlias"]),
      ),
      payload: UpdateLensReviewInput.mapFields(
        pick(["LensNotes", "JiraConfiguration", "PillarNotes"]),
      ),
    },
    input: UpdateLensReviewInput,
    output: UpdateLensReviewResponseContent,
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorConflictException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const updateProfileOperation = () =>
  ({
    name: "UpdateProfile",
    method: "PATCH",
    path: "/profiles/:ProfileArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateProfileInput.mapFields(pick(["ProfileArn"])),
      payload: UpdateProfileInput.mapFields(
        pick(["ProfileQuestions", "ProfileDescription"]),
      ),
    },
    input: UpdateProfileInput,
    output: UpdateProfileResponseContent,
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorConflictException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const updateReviewTemplateOperation = () =>
  ({
    name: "UpdateReviewTemplate",
    method: "PATCH",
    path: "/reviewTemplates/:TemplateArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateReviewTemplateInput.mapFields(pick(["TemplateArn"])),
      payload: UpdateReviewTemplateInput.mapFields(
        pick([
          "LensesToAssociate",
          "Description",
          "LensesToDisassociate",
          "TemplateName",
          "Notes",
        ]),
      ),
    },
    input: UpdateReviewTemplateInput,
    output: UpdateReviewTemplateResponseContent,
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorConflictException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const updateReviewTemplateAnswerOperation = () =>
  ({
    name: "UpdateReviewTemplateAnswer",
    method: "PATCH",
    path: "/reviewTemplates/:TemplateArn/lensReviews/:LensAlias/answers/:QuestionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateReviewTemplateAnswerInput.mapFields(
        pick(["TemplateArn", "QuestionId", "LensAlias"]),
      ),
      payload: UpdateReviewTemplateAnswerInput.mapFields(
        pick([
          "SelectedChoices",
          "ChoiceUpdates",
          "IsApplicable",
          "Notes",
          "Reason",
        ]),
      ),
    },
    input: UpdateReviewTemplateAnswerInput,
    output: UpdateReviewTemplateAnswerResponseContent,
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorConflictException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const updateReviewTemplateLensReviewOperation = () =>
  ({
    name: "UpdateReviewTemplateLensReview",
    method: "PATCH",
    path: "/reviewTemplates/:TemplateArn/lensReviews/:LensAlias",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateReviewTemplateLensReviewInput.mapFields(
        pick(["TemplateArn", "LensAlias"]),
      ),
      payload: UpdateReviewTemplateLensReviewInput.mapFields(
        pick(["LensNotes", "PillarNotes"]),
      ),
    },
    input: UpdateReviewTemplateLensReviewInput,
    output: UpdateReviewTemplateLensReviewResponseContent,
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorConflictException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const updateShareInvitationOperation = () =>
  ({
    name: "UpdateShareInvitation",
    method: "PATCH",
    path: "/shareInvitations/:ShareInvitationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateShareInvitationInput.mapFields(pick(["ShareInvitationId"])),
      payload: UpdateShareInvitationInput.mapFields(
        pick(["ShareInvitationAction"]),
      ),
    },
    input: UpdateShareInvitationInput,
    output: UpdateShareInvitationResponseContent,
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorConflictException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const updateWorkloadOperation = () =>
  ({
    name: "UpdateWorkload",
    method: "PATCH",
    path: "/workloads/:WorkloadId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateWorkloadInput.mapFields(pick(["WorkloadId"])),
      payload: UpdateWorkloadInput.mapFields(
        pick([
          "ArchitecturalDesign",
          "Description",
          "ReviewOwner",
          "AccountIds",
          "Applications",
          "NonAwsRegions",
          "ImprovementStatus",
          "IndustryType",
          "Industry",
          "AwsRegions",
          "WorkloadName",
          "JiraConfiguration",
          "Environment",
          "PillarPriorities",
          "DiscoveryConfig",
          "IsReviewOwnerUpdateAcknowledged",
          "Notes",
        ]),
      ),
    },
    input: UpdateWorkloadInput,
    output: UpdateWorkloadResponseContent,
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorConflictException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const updateWorkloadShareOperation = () =>
  ({
    name: "UpdateWorkloadShare",
    method: "PATCH",
    path: "/workloads/:WorkloadId/shares/:ShareId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateWorkloadShareInput.mapFields(
        pick(["ShareId", "WorkloadId"]),
      ),
      payload: UpdateWorkloadShareInput.mapFields(pick(["PermissionType"])),
    },
    input: UpdateWorkloadShareInput,
    output: UpdateWorkloadShareResponseContent,
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorConflictException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const upgradeLensReviewOperation = () =>
  ({
    name: "UpgradeLensReview",
    method: "PUT",
    path: "/workloads/:WorkloadId/lensReviews/:LensAlias/upgrade",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpgradeLensReviewInput.mapFields(
        pick(["WorkloadId", "LensAlias"]),
      ),
      payload: UpgradeLensReviewInput.mapFields(
        pick(["ClientRequestToken", "MilestoneName"]),
      ),
    },
    input: UpgradeLensReviewInput,
    output: Empty(200),
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorConflictException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorServiceQuotaExceededException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const upgradeProfileVersionOperation = () =>
  ({
    name: "UpgradeProfileVersion",
    method: "PUT",
    path: "/workloads/:WorkloadId/profiles/:ProfileArn/upgrade",
    idempotencyTokens: ["ClientRequestToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpgradeProfileVersionInput.mapFields(
        pick(["WorkloadId", "ProfileArn"]),
      ),
      payload: UpgradeProfileVersionInput.mapFields(
        pick(["ClientRequestToken", "MilestoneName"]),
      ),
    },
    input: UpgradeProfileVersionInput,
    output: Empty(200),
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorConflictException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorServiceQuotaExceededException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

const upgradeReviewTemplateLensReviewOperation = () =>
  ({
    name: "UpgradeReviewTemplateLensReview",
    method: "PUT",
    path: "/reviewTemplates/:TemplateArn/lensReviews/:LensAlias/upgrade",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpgradeReviewTemplateLensReviewInput.mapFields(
        pick(["TemplateArn", "LensAlias"]),
      ),
      payload: UpgradeReviewTemplateLensReviewInput.mapFields(
        pick(["ClientRequestToken"]),
      ),
    },
    input: UpgradeReviewTemplateLensReviewInput,
    output: Empty(200),
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorConflictException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
      wellArchitectedErrorThrottlingException,
      wellArchitectedErrorValidationException,
    ],
  }) as const;

/** Associate a lens to a workload. Success means AWS accepted the request. */
export const makeAssociateLenses = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(associateLensesOperation()),
  );

/** Associate a profile with a workload. Success means AWS accepted the request. */
export const makeAssociateProfiles = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(associateProfilesOperation()),
  );

/** Creates a Basic profile for the calling account. No configuration input is required because the account and region are inferred from the caller. The profile uses the reserved name basic. This operation is idempotent. Calling it twice returns the same ARN. Each account can have at most one Basic profile. */
export const makeCreateAgentBasicProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(
      createAgentBasicProfileOperation(),
    ),
  );

/** Creates a context associated with an optimization profile. Contexts provide application and environment information used during recommendation generation. */
export const makeCreateAgentContext = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(createAgentContextOperation()),
  );

/** Creates an optimization goal associated with a profile. Goals define specific targets and objectives for the optimization process. */
export const makeCreateAgentGoal = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(createAgentGoalOperation()),
  );

/** Creates an Organizational Profile for use with AWS Organizations integration. Organizational Profiles are scoped to an AWS Organization and do not require an execution role or aggregation configuration. The organization is inferred from the caller's identity. */
export const makeCreateAgentOrganizationalProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(
      createAgentOrganizationalProfileOperation(),
    ),
  );

/** Creates an Organizational Report, which is an asynchronously-materialized, point-in-time snapshot of recommendations across all Agent Profiles within the caller's AWS Organization. You can optionally narrow the scope with filters. The operation is idempotent on the caller-supplied clientToken. The AWS Organization the report belongs to is inferred from the caller's authorization context. Reports are retained for 90 days from creation, after which they are automatically deleted. Use DeleteAgentOrganizationalReport to delete a report earlier. */
export const makeCreateAgentOrganizationalReport = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(
      createAgentOrganizationalReportOperation(),
    ),
  );

/** Creates an optimization profile that defines the scope and configuration for generating recommendations. A profile specifies the execution role, target pillars, and aggregation settings for analyzing your Amazon Web Services resources. */
export const makeCreateAgentProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(createAgentProfileOperation()),
  );

/** Create a lens share. */
export const makeCreateLensShare = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(createLensShareOperation()),
  );

/** Create a new lens version. */
export const makeCreateLensVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(createLensVersionOperation()),
  );

/** Create a milestone for an existing workload. */
export const makeCreateMilestone = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(createMilestoneOperation()),
  );

/** Create a profile. */
export const makeCreateProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(createProfileOperation()),
  );

/** Create a profile share. */
export const makeCreateProfileShare = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(createProfileShareOperation()),
  );

/** Create a review template. */
export const makeCreateReviewTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(createReviewTemplateOperation()),
  );

/** Create a review template share. */
export const makeCreateTemplateShare = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(createTemplateShareOperation()),
  );

/** Create a new workload. */
export const makeCreateWorkload = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(createWorkloadOperation()),
  );

/** Create a workload share. */
export const makeCreateWorkloadShare = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(createWorkloadShareOperation()),
  );

/** Deletes a context associated with a profile. Success means AWS accepted the request. */
export const makeDeleteAgentContext = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(deleteAgentContextOperation()),
  );

/** Deletes an optimization goal from a profile. Success means AWS accepted the request. */
export const makeDeleteAgentGoal = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(deleteAgentGoalOperation()),
  );

/** Deletes an Organizational Report and its associated artifacts. The operation is idempotent, so repeated calls for a report that has already been deleted return success. Success means AWS accepted the request. */
export const makeDeleteAgentOrganizationalReport = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(
      deleteAgentOrganizationalReportOperation(),
    ),
  );

/** Deletes an optimization profile and its associated configuration. This action cannot be undone. Success means AWS accepted the request. */
export const makeDeleteAgentProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(deleteAgentProfileOperation()),
  );

/** Removes the resource-based policy from an Agent Profile. This revokes all cross-account access previously granted by the policy. Only the profile owner can call this operation. Success means AWS accepted the request. */
export const makeDeleteAgentProfilePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(
      deleteAgentProfilePolicyOperation(),
    ),
  );

/** Removes the resource-based policy from an individual Agent Recommendation. This revokes all cross-account access previously granted by the policy. The recommendation owner or any principal with profile write access on the parent profile can call this operation. Success means AWS accepted the request. */
export const makeDeleteAgentRecommendationPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(
      deleteAgentRecommendationPolicyOperation(),
    ),
  );

/** Delete an existing lens. Success means AWS accepted the request. */
export const makeDeleteLens = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(deleteLensOperation()),
  );

/** Delete a lens share. Success means AWS accepted the request. */
export const makeDeleteLensShare = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(deleteLensShareOperation()),
  );

/** Delete a profile. Success means AWS accepted the request. */
export const makeDeleteProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(deleteProfileOperation()),
  );

/** Delete a profile share. Success means AWS accepted the request. */
export const makeDeleteProfileShare = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(deleteProfileShareOperation()),
  );

/** Delete a review template. Success means AWS accepted the request. */
export const makeDeleteReviewTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(deleteReviewTemplateOperation()),
  );

/** Delete a review template share. Success means AWS accepted the request. */
export const makeDeleteTemplateShare = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(deleteTemplateShareOperation()),
  );

/** Delete an existing workload. Success means AWS accepted the request. */
export const makeDeleteWorkload = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(deleteWorkloadOperation()),
  );

/** Delete a workload share. Success means AWS accepted the request. */
export const makeDeleteWorkloadShare = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(deleteWorkloadShareOperation()),
  );

/** Disassociate a lens from a workload. Success means AWS accepted the request. */
export const makeDisassociateLenses = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(disassociateLensesOperation()),
  );

/** Disassociate a profile from a workload. Success means AWS accepted the request. */
export const makeDisassociateProfiles = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(disassociateProfilesOperation()),
  );

/** Export an existing lens. */
export const makeExportLens = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(exportLensOperation()),
  );

/** Retrieves detailed information about a specific context associated with a profile. */
export const makeGetAgentContext = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(getAgentContextOperation()),
  );

/** Retrieves detailed information about a specific optimization goal. */
export const makeGetAgentGoal = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(getAgentGoalOperation()),
  );

/** Retrieves metadata and current state for a single Organizational Report. The coverageSummary is populated once the report reaches COMPLETED and is absent for reports still in progress or in a failed state. */
export const makeGetAgentOrganizationalReport = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(
      getAgentOrganizationalReportOperation(),
    ),
  );

/** Retrieves the data artifact for a completed Organizational Report as a short-lived presigned S3 URL. The response contains the URL in downloadUrl and its expiration in expiresAt. To have the service write the artifact directly into a caller-owned bucket instead, use SendAgentOrganizationalReportDataToS3. */
export const makeGetAgentOrganizationalReportData = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(
      getAgentOrganizationalReportDataOperation(),
    ),
  );

/** Returns the caller's complete set of Well-Architected Agent preferences with their current states. */
export const makeGetAgentPreferences = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(getAgentPreferencesOperation()),
  );

/** Retrieves detailed information about an optimization profile, including its configuration and metadata. */
export const makeGetAgentProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(getAgentProfileOperation()),
  );

/** Retrieves the resource-based policy attached to an Agent Profile. Only the profile owner can call this operation. */
export const makeGetAgentProfilePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(getAgentProfilePolicyOperation()),
  );

/** Application-level recommendations are a new recommendation format currently in beta. We are actively seeking customer feedback to improve their quality and relevance. As with any AI-generated content, please thoroughly review each recommendation before taking any action based on it. */
export const makeGetAgentRecommendation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(
      getAgentRecommendationOperation(),
    ),
  );

/** Application-level recommendations are a new recommendation format currently in beta. We are actively seeking customer feedback to improve their quality and relevance. As with any AI-generated content, please thoroughly review each recommendation before taking any action based on it. */
export const makeGetAgentRecommendationGeneration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(
      getAgentRecommendationGenerationOperation(),
    ),
  );

/** Retrieves the resource-based policy attached to an individual Agent Recommendation. The recommendation owner or any principal with profile write access on the parent profile can call this operation. */
export const makeGetAgentRecommendationPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(
      getAgentRecommendationPolicyOperation(),
    ),
  );

/** Get the answer to a specific question in a workload review. */
export const makeGetAnswer = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(getAnswerOperation()),
  );

/** Get a consolidated report of your workloads. This call returns one page. Use getConsolidatedReportPages to read subsequent pages. */
export const makeGetConsolidatedReport = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(getConsolidatedReportOperation()),
  );

/** Global settings for all workloads. */
export const makeGetGlobalSettings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(getGlobalSettingsOperation()),
  );

/** Get an existing lens. */
export const makeGetLens = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(getLensOperation()),
  );

/** Get lens review. */
export const makeGetLensReview = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(getLensReviewOperation()),
  );

/** Get lens review report. */
export const makeGetLensReviewReport = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(getLensReviewReportOperation()),
  );

/** Get lens version differences. */
export const makeGetLensVersionDifference = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(
      getLensVersionDifferenceOperation(),
    ),
  );

/** Get a milestone for an existing workload. */
export const makeGetMilestone = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(getMilestoneOperation()),
  );

/** Get profile information. */
export const makeGetProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(getProfileOperation()),
  );

/** Get profile template. */
export const makeGetProfileTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(getProfileTemplateOperation()),
  );

/** Get review template. */
export const makeGetReviewTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(getReviewTemplateOperation()),
  );

/** Get review template answer. */
export const makeGetReviewTemplateAnswer = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(
      getReviewTemplateAnswerOperation(),
    ),
  );

/** Get a lens review associated with a review template. */
export const makeGetReviewTemplateLensReview = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(
      getReviewTemplateLensReviewOperation(),
    ),
  );

/** Get an existing workload. */
export const makeGetWorkload = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(getWorkloadOperation()),
  );

/** Import a new custom lens or update an existing custom lens. */
export const makeImportLens = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(importLensOperation()),
  );

/** Lists contexts associated with a profile. This call returns one page. Use listAgentContextsPages to read subsequent pages. */
export const makeListAgentContexts = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(listAgentContextsOperation()),
  );

/** Lists optimization goals associated with a specified profile. Goals define specific targets and objectives for the optimization process. This call returns one page. Use listAgentGoalsPages to read subsequent pages. */
export const makeListAgentGoals = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(listAgentGoalsOperation()),
  );

/** Lists Organizational Reports owned by the caller's account within the caller's AWS Organization, ordered by most recently created first. Supports pagination and an optional state filter. This call returns one page. Use listAgentOrganizationalReportsPages to read subsequent pages. */
export const makeListAgentOrganizationalReports = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(
      listAgentOrganizationalReportsOperation(),
    ),
  );

/** Lists optimization profiles in your account. Profiles define the scope and configuration for generating optimization recommendations. This call returns one page. Use listAgentProfilesPages to read subsequent pages. */
export const makeListAgentProfiles = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(listAgentProfilesOperation()),
  );

/** Application-level recommendations are a new recommendation format currently in beta. We are actively seeking customer feedback to improve their quality and relevance. As with any AI-generated content, please thoroughly review each recommendation before taking any action based on it. This call returns one page. Use listAgentRecommendationGenerationsPages to read subsequent pages. */
export const makeListAgentRecommendationGenerations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(
      listAgentRecommendationGenerationsOperation(),
    ),
  );

/** Application-level recommendations are a new recommendation format currently in beta. We are actively seeking customer feedback to improve their quality and relevance. As with any AI-generated content, please thoroughly review each recommendation before taking any action based on it. This call returns one page. Use listAgentRecommendationItemsPages to read subsequent pages. */
export const makeListAgentRecommendationItems = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(
      listAgentRecommendationItemsOperation(),
    ),
  );

/** Application-level recommendations are a new recommendation format currently in beta. We are actively seeking customer feedback to improve their quality and relevance. As with any AI-generated content, please thoroughly review each recommendation before taking any action based on it. This call returns one page. Use listAgentRecommendationsPages to read subsequent pages. */
export const makeListAgentRecommendations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(
      listAgentRecommendationsOperation(),
    ),
  );

/** List of answers for a particular workload and lens. This call returns one page. Use listAnswersPages to read subsequent pages. */
export const makeListAnswers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(listAnswersOperation()),
  );

/** List of Trusted Advisor check details by account related to the workload. This call returns one page. Use listCheckDetailsPages to read subsequent pages. */
export const makeListCheckDetails = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(listCheckDetailsOperation()),
  );

/** List of Trusted Advisor checks summarized for all accounts related to the workload. This call returns one page. Use listCheckSummariesPages to read subsequent pages. */
export const makeListCheckSummaries = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(listCheckSummariesOperation()),
  );

/** List the improvements of a particular lens review. This call returns one page. Use listLensReviewImprovementsPages to read subsequent pages. */
export const makeListLensReviewImprovements = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(
      listLensReviewImprovementsOperation(),
    ),
  );

/** List lens reviews for a particular workload. This call returns one page. Use listLensReviewsPages to read subsequent pages. */
export const makeListLensReviews = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(listLensReviewsOperation()),
  );

/** List the lens shares associated with the lens. This call returns one page. Use listLensSharesPages to read subsequent pages. */
export const makeListLensShares = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(listLensSharesOperation()),
  );

/** List the available lenses. This call returns one page. Use listLensesPages to read subsequent pages. */
export const makeListLenses = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(listLensesOperation()),
  );

/** List all milestones for an existing workload. This call returns one page. Use listMilestonesPages to read subsequent pages. */
export const makeListMilestones = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(listMilestonesOperation()),
  );

/** List lens notifications. This call returns one page. Use listNotificationsPages to read subsequent pages. */
export const makeListNotifications = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(listNotificationsOperation()),
  );

/** List profile notifications. This call returns one page. Use listProfileNotificationsPages to read subsequent pages. */
export const makeListProfileNotifications = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(
      listProfileNotificationsOperation(),
    ),
  );

/** List profile shares. This call returns one page. Use listProfileSharesPages to read subsequent pages. */
export const makeListProfileShares = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(listProfileSharesOperation()),
  );

/** List profiles. This call returns one page. Use listProfilesPages to read subsequent pages. */
export const makeListProfiles = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(listProfilesOperation()),
  );

/** List the answers of a review template. This call returns one page. Use listReviewTemplateAnswersPages to read subsequent pages. */
export const makeListReviewTemplateAnswers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(
      listReviewTemplateAnswersOperation(),
    ),
  );

/** List review templates. This call returns one page. Use listReviewTemplatesPages to read subsequent pages. */
export const makeListReviewTemplates = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(listReviewTemplatesOperation()),
  );

/** List the share invitations. This call returns one page. Use listShareInvitationsPages to read subsequent pages. */
export const makeListShareInvitations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(listShareInvitationsOperation()),
  );

/** List the tags for a resource. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(listTagsForResourceOperation()),
  );

/** List review template shares. This call returns one page. Use listTemplateSharesPages to read subsequent pages. */
export const makeListTemplateShares = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(listTemplateSharesOperation()),
  );

/** List the workload shares associated with the workload. This call returns one page. Use listWorkloadSharesPages to read subsequent pages. */
export const makeListWorkloadShares = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(listWorkloadSharesOperation()),
  );

/** Paginated list of workloads. This call returns one page. Use listWorkloadsPages to read subsequent pages. */
export const makeListWorkloads = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(listWorkloadsOperation()),
  );

/** Creates or replaces the caller's Well-Architected Agent preferences. Each supplied update sets the desired state of one preference. Preferences not named in the request are left unchanged. Enabling or disabling is performed synchronously, so a failure to reach the requested state is returned as a modeled exception rather than a FAILED status. On success the operation returns an empty response. Call GetAgentPreferences to read the resulting state. The account the preferences belong to is inferred from the caller's authorization context. Success means AWS accepted the request. */
export const makePutAgentPreferences = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(putAgentPreferencesOperation()),
  );

/** Attaches or replaces a resource-based policy on an Agent Profile. The policy controls cross-account access to the profile and its child resources such as recommendations, goals, and contexts. Only the profile owner can call this operation. The policy must be valid IAM JSON with Allow-only statements and no negation condition operators. Success means AWS accepted the request. */
export const makePutAgentProfilePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(putAgentProfilePolicyOperation()),
  );

/** Submits user feedback on a recommendation to help improve future optimization suggestions and track implementation outcomes. Success means AWS accepted the request. */
export const makePutAgentRecommendationFeedback = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(
      putAgentRecommendationFeedbackOperation(),
    ),
  );

/** Attaches or replaces a resource-based policy on an individual Agent Recommendation. The policy controls cross-account access to the recommendation and its child resources such as items and remediations. The recommendation owner or any principal with profile write access on the parent profile can call this operation. The policy must be valid IAM JSON with Allow-only statements and no negation condition operators. Success means AWS accepted the request. */
export const makePutAgentRecommendationPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(
      putAgentRecommendationPolicyOperation(),
    ),
  );

/** Writes the data artifact for a completed Organizational Report directly into a caller-owned S3 bucket. The artifact is written in the requested format to the supplied bucketArn and objectKey, and the resulting S3 location is returned in deliveredTo. This operation creates an S3 object and should not be retried indiscriminately. To download the artifact through a short-lived presigned URL instead, use GetAgentOrganizationalReportData. */
export const makeSendAgentOrganizationalReportDataToS3 = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(
      sendAgentOrganizationalReportDataToS3Operation(),
    ),
  );

/** Starts a recommendation generation process for the specified agent profile. This asynchronous operation returns immediately. Use GetAgentRecommendationGeneration to check the status of the generation. */
export const makeStartAgentRecommendationGeneration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(
      startAgentRecommendationGenerationOperation(),
    ),
  );

/** Adds one or more tags to the specified resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(tagResourceOperation()),
  );

/** Deletes specified tags from a resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(untagResourceOperation()),
  );

/** Updates an existing context associated with a profile. */
export const makeUpdateAgentContext = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(updateAgentContextOperation()),
  );

/** Updates the pillars and title of an existing goal associated with a profile. */
export const makeUpdateAgentGoal = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(updateAgentGoalOperation()),
  );

/** Updates an Organizational Profile. Organizational Profiles are specific to Profiles created using AWS Organizations integration. Include only the fields you want to change; any field you omit from the request keeps its current value. */
export const makeUpdateAgentOrganizationalProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(
      updateAgentOrganizationalProfileOperation(),
    ),
  );

/** Updates an existing optimization profile's configuration, including its pillars, execution role, and aggregation settings. Include only the fields you want to change. Any field you omit from the request keeps its current value, so you do not need to retrieve the profile first and resend the fields you are not changing. */
export const makeUpdateAgentProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(updateAgentProfileOperation()),
  );

/** Updates the status of a recommendation to track its progress through the implementation lifecycle. Success means AWS accepted the request. */
export const makeUpdateAgentRecommendationStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(
      updateAgentRecommendationStatusOperation(),
    ),
  );

/** Update the answer to a specific question in a workload review. */
export const makeUpdateAnswer = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(updateAnswerOperation()),
  );

/** Update whether the Amazon Web Services account is opted into organization sharing and discovery integration features. Success means AWS accepted the request. */
export const makeUpdateGlobalSettings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(updateGlobalSettingsOperation()),
  );

/** Update integration features. Success means AWS accepted the request. */
export const makeUpdateIntegration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(updateIntegrationOperation()),
  );

/** Update lens review for a particular workload. */
export const makeUpdateLensReview = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(updateLensReviewOperation()),
  );

/** Update a profile. */
export const makeUpdateProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(updateProfileOperation()),
  );

/** Update a review template. */
export const makeUpdateReviewTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(updateReviewTemplateOperation()),
  );

/** Update a review template answer. */
export const makeUpdateReviewTemplateAnswer = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(
      updateReviewTemplateAnswerOperation(),
    ),
  );

/** Update a lens review associated with a review template. */
export const makeUpdateReviewTemplateLensReview = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(
      updateReviewTemplateLensReviewOperation(),
    ),
  );

/** Update a workload or custom lens share invitation. */
export const makeUpdateShareInvitation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(updateShareInvitationOperation()),
  );

/** Update an existing workload. */
export const makeUpdateWorkload = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(updateWorkloadOperation()),
  );

/** Update a workload share. */
export const makeUpdateWorkloadShare = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(updateWorkloadShareOperation()),
  );

/** Upgrade lens review for a particular workload. Success means AWS accepted the request. */
export const makeUpgradeLensReview = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(upgradeLensReviewOperation()),
  );

/** Upgrade a profile. Success means AWS accepted the request. */
export const makeUpgradeProfileVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(upgradeProfileVersionOperation()),
  );

/** Upgrade the lens review of a review template. Success means AWS accepted the request. */
export const makeUpgradeReviewTemplateLensReview = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(
      upgradeReviewTemplateLensReviewOperation(),
    ),
  );

/** The makeWellArchitectedClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeWellArchitectedClient = /* @__PURE__ */ map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(wellArchitectedService);
    const bindOperationPages = aws.bindOperationPages(wellArchitectedService);
    const getConsolidatedReportOperationDefinition =
      getConsolidatedReportOperation();
    const listAgentContextsOperationDefinition = listAgentContextsOperation();
    const listAgentGoalsOperationDefinition = listAgentGoalsOperation();
    const listAgentOrganizationalReportsOperationDefinition =
      listAgentOrganizationalReportsOperation();
    const listAgentProfilesOperationDefinition = listAgentProfilesOperation();
    const listAgentRecommendationGenerationsOperationDefinition =
      listAgentRecommendationGenerationsOperation();
    const listAgentRecommendationItemsOperationDefinition =
      listAgentRecommendationItemsOperation();
    const listAgentRecommendationsOperationDefinition =
      listAgentRecommendationsOperation();
    const listAnswersOperationDefinition = listAnswersOperation();
    const listCheckDetailsOperationDefinition = listCheckDetailsOperation();
    const listCheckSummariesOperationDefinition = listCheckSummariesOperation();
    const listLensReviewImprovementsOperationDefinition =
      listLensReviewImprovementsOperation();
    const listLensReviewsOperationDefinition = listLensReviewsOperation();
    const listLensSharesOperationDefinition = listLensSharesOperation();
    const listLensesOperationDefinition = listLensesOperation();
    const listMilestonesOperationDefinition = listMilestonesOperation();
    const listNotificationsOperationDefinition = listNotificationsOperation();
    const listProfileNotificationsOperationDefinition =
      listProfileNotificationsOperation();
    const listProfileSharesOperationDefinition = listProfileSharesOperation();
    const listProfilesOperationDefinition = listProfilesOperation();
    const listReviewTemplateAnswersOperationDefinition =
      listReviewTemplateAnswersOperation();
    const listReviewTemplatesOperationDefinition =
      listReviewTemplatesOperation();
    const listShareInvitationsOperationDefinition =
      listShareInvitationsOperation();
    const listTemplateSharesOperationDefinition = listTemplateSharesOperation();
    const listWorkloadSharesOperationDefinition = listWorkloadSharesOperation();
    const listWorkloadsOperationDefinition = listWorkloadsOperation();
    return {
      /** Associate a lens to a workload. Success means AWS accepted the request. */
      associateLenses: bindOperation(associateLensesOperation()),
      /** Associate a profile with a workload. Success means AWS accepted the request. */
      associateProfiles: bindOperation(associateProfilesOperation()),
      /** Creates a Basic profile for the calling account. No configuration input is required because the account and region are inferred from the caller. The profile uses the reserved name basic. This operation is idempotent. Calling it twice returns the same ARN. Each account can have at most one Basic profile. */
      createAgentBasicProfile: bindOperation(
        createAgentBasicProfileOperation(),
      ),
      /** Creates a context associated with an optimization profile. Contexts provide application and environment information used during recommendation generation. */
      createAgentContext: bindOperation(createAgentContextOperation()),
      /** Creates an optimization goal associated with a profile. Goals define specific targets and objectives for the optimization process. */
      createAgentGoal: bindOperation(createAgentGoalOperation()),
      /** Creates an Organizational Profile for use with AWS Organizations integration. Organizational Profiles are scoped to an AWS Organization and do not require an execution role or aggregation configuration. The organization is inferred from the caller's identity. */
      createAgentOrganizationalProfile: bindOperation(
        createAgentOrganizationalProfileOperation(),
      ),
      /** Creates an Organizational Report, which is an asynchronously-materialized, point-in-time snapshot of recommendations across all Agent Profiles within the caller's AWS Organization. You can optionally narrow the scope with filters. The operation is idempotent on the caller-supplied clientToken. The AWS Organization the report belongs to is inferred from the caller's authorization context. Reports are retained for 90 days from creation, after which they are automatically deleted. Use DeleteAgentOrganizationalReport to delete a report earlier. */
      createAgentOrganizationalReport: bindOperation(
        createAgentOrganizationalReportOperation(),
      ),
      /** Creates an optimization profile that defines the scope and configuration for generating recommendations. A profile specifies the execution role, target pillars, and aggregation settings for analyzing your Amazon Web Services resources. */
      createAgentProfile: bindOperation(createAgentProfileOperation()),
      /** Create a lens share. */
      createLensShare: bindOperation(createLensShareOperation()),
      /** Create a new lens version. */
      createLensVersion: bindOperation(createLensVersionOperation()),
      /** Create a milestone for an existing workload. */
      createMilestone: bindOperation(createMilestoneOperation()),
      /** Create a profile. */
      createProfile: bindOperation(createProfileOperation()),
      /** Create a profile share. */
      createProfileShare: bindOperation(createProfileShareOperation()),
      /** Create a review template. */
      createReviewTemplate: bindOperation(createReviewTemplateOperation()),
      /** Create a review template share. */
      createTemplateShare: bindOperation(createTemplateShareOperation()),
      /** Create a new workload. */
      createWorkload: bindOperation(createWorkloadOperation()),
      /** Create a workload share. */
      createWorkloadShare: bindOperation(createWorkloadShareOperation()),
      /** Deletes a context associated with a profile. Success means AWS accepted the request. */
      deleteAgentContext: bindOperation(deleteAgentContextOperation()),
      /** Deletes an optimization goal from a profile. Success means AWS accepted the request. */
      deleteAgentGoal: bindOperation(deleteAgentGoalOperation()),
      /** Deletes an Organizational Report and its associated artifacts. The operation is idempotent, so repeated calls for a report that has already been deleted return success. Success means AWS accepted the request. */
      deleteAgentOrganizationalReport: bindOperation(
        deleteAgentOrganizationalReportOperation(),
      ),
      /** Deletes an optimization profile and its associated configuration. This action cannot be undone. Success means AWS accepted the request. */
      deleteAgentProfile: bindOperation(deleteAgentProfileOperation()),
      /** Removes the resource-based policy from an Agent Profile. This revokes all cross-account access previously granted by the policy. Only the profile owner can call this operation. Success means AWS accepted the request. */
      deleteAgentProfilePolicy: bindOperation(
        deleteAgentProfilePolicyOperation(),
      ),
      /** Removes the resource-based policy from an individual Agent Recommendation. This revokes all cross-account access previously granted by the policy. The recommendation owner or any principal with profile write access on the parent profile can call this operation. Success means AWS accepted the request. */
      deleteAgentRecommendationPolicy: bindOperation(
        deleteAgentRecommendationPolicyOperation(),
      ),
      /** Delete an existing lens. Success means AWS accepted the request. */
      deleteLens: bindOperation(deleteLensOperation()),
      /** Delete a lens share. Success means AWS accepted the request. */
      deleteLensShare: bindOperation(deleteLensShareOperation()),
      /** Delete a profile. Success means AWS accepted the request. */
      deleteProfile: bindOperation(deleteProfileOperation()),
      /** Delete a profile share. Success means AWS accepted the request. */
      deleteProfileShare: bindOperation(deleteProfileShareOperation()),
      /** Delete a review template. Success means AWS accepted the request. */
      deleteReviewTemplate: bindOperation(deleteReviewTemplateOperation()),
      /** Delete a review template share. Success means AWS accepted the request. */
      deleteTemplateShare: bindOperation(deleteTemplateShareOperation()),
      /** Delete an existing workload. Success means AWS accepted the request. */
      deleteWorkload: bindOperation(deleteWorkloadOperation()),
      /** Delete a workload share. Success means AWS accepted the request. */
      deleteWorkloadShare: bindOperation(deleteWorkloadShareOperation()),
      /** Disassociate a lens from a workload. Success means AWS accepted the request. */
      disassociateLenses: bindOperation(disassociateLensesOperation()),
      /** Disassociate a profile from a workload. Success means AWS accepted the request. */
      disassociateProfiles: bindOperation(disassociateProfilesOperation()),
      /** Export an existing lens. */
      exportLens: bindOperation(exportLensOperation()),
      /** Retrieves detailed information about a specific context associated with a profile. */
      getAgentContext: bindOperation(getAgentContextOperation()),
      /** Retrieves detailed information about a specific optimization goal. */
      getAgentGoal: bindOperation(getAgentGoalOperation()),
      /** Retrieves metadata and current state for a single Organizational Report. The coverageSummary is populated once the report reaches COMPLETED and is absent for reports still in progress or in a failed state. */
      getAgentOrganizationalReport: bindOperation(
        getAgentOrganizationalReportOperation(),
      ),
      /** Retrieves the data artifact for a completed Organizational Report as a short-lived presigned S3 URL. The response contains the URL in downloadUrl and its expiration in expiresAt. To have the service write the artifact directly into a caller-owned bucket instead, use SendAgentOrganizationalReportDataToS3. */
      getAgentOrganizationalReportData: bindOperation(
        getAgentOrganizationalReportDataOperation(),
      ),
      /** Returns the caller's complete set of Well-Architected Agent preferences with their current states. */
      getAgentPreferences: bindOperation(getAgentPreferencesOperation()),
      /** Retrieves detailed information about an optimization profile, including its configuration and metadata. */
      getAgentProfile: bindOperation(getAgentProfileOperation()),
      /** Retrieves the resource-based policy attached to an Agent Profile. Only the profile owner can call this operation. */
      getAgentProfilePolicy: bindOperation(getAgentProfilePolicyOperation()),
      /** Application-level recommendations are a new recommendation format currently in beta. We are actively seeking customer feedback to improve their quality and relevance. As with any AI-generated content, please thoroughly review each recommendation before taking any action based on it. */
      getAgentRecommendation: bindOperation(getAgentRecommendationOperation()),
      /** Application-level recommendations are a new recommendation format currently in beta. We are actively seeking customer feedback to improve their quality and relevance. As with any AI-generated content, please thoroughly review each recommendation before taking any action based on it. */
      getAgentRecommendationGeneration: bindOperation(
        getAgentRecommendationGenerationOperation(),
      ),
      /** Retrieves the resource-based policy attached to an individual Agent Recommendation. The recommendation owner or any principal with profile write access on the parent profile can call this operation. */
      getAgentRecommendationPolicy: bindOperation(
        getAgentRecommendationPolicyOperation(),
      ),
      /** Get the answer to a specific question in a workload review. */
      getAnswer: bindOperation(getAnswerOperation()),
      /** Get a consolidated report of your workloads. This call returns one page. Use getConsolidatedReportPages to read subsequent pages. */
      getConsolidatedReport: bindOperation(
        getConsolidatedReportOperationDefinition,
      ),
      /** Global settings for all workloads. */
      getGlobalSettings: bindOperation(getGlobalSettingsOperation()),
      /** Get an existing lens. */
      getLens: bindOperation(getLensOperation()),
      /** Get lens review. */
      getLensReview: bindOperation(getLensReviewOperation()),
      /** Get lens review report. */
      getLensReviewReport: bindOperation(getLensReviewReportOperation()),
      /** Get lens version differences. */
      getLensVersionDifference: bindOperation(
        getLensVersionDifferenceOperation(),
      ),
      /** Get a milestone for an existing workload. */
      getMilestone: bindOperation(getMilestoneOperation()),
      /** Get profile information. */
      getProfile: bindOperation(getProfileOperation()),
      /** Get profile template. */
      getProfileTemplate: bindOperation(getProfileTemplateOperation()),
      /** Get review template. */
      getReviewTemplate: bindOperation(getReviewTemplateOperation()),
      /** Get review template answer. */
      getReviewTemplateAnswer: bindOperation(
        getReviewTemplateAnswerOperation(),
      ),
      /** Get a lens review associated with a review template. */
      getReviewTemplateLensReview: bindOperation(
        getReviewTemplateLensReviewOperation(),
      ),
      /** Get an existing workload. */
      getWorkload: bindOperation(getWorkloadOperation()),
      /** Import a new custom lens or update an existing custom lens. */
      importLens: bindOperation(importLensOperation()),
      /** Lists contexts associated with a profile. This call returns one page. Use listAgentContextsPages to read subsequent pages. */
      listAgentContexts: bindOperation(listAgentContextsOperationDefinition),
      /** Lists optimization goals associated with a specified profile. Goals define specific targets and objectives for the optimization process. This call returns one page. Use listAgentGoalsPages to read subsequent pages. */
      listAgentGoals: bindOperation(listAgentGoalsOperationDefinition),
      /** Lists Organizational Reports owned by the caller's account within the caller's AWS Organization, ordered by most recently created first. Supports pagination and an optional state filter. This call returns one page. Use listAgentOrganizationalReportsPages to read subsequent pages. */
      listAgentOrganizationalReports: bindOperation(
        listAgentOrganizationalReportsOperationDefinition,
      ),
      /** Lists optimization profiles in your account. Profiles define the scope and configuration for generating optimization recommendations. This call returns one page. Use listAgentProfilesPages to read subsequent pages. */
      listAgentProfiles: bindOperation(listAgentProfilesOperationDefinition),
      /** Application-level recommendations are a new recommendation format currently in beta. We are actively seeking customer feedback to improve their quality and relevance. As with any AI-generated content, please thoroughly review each recommendation before taking any action based on it. This call returns one page. Use listAgentRecommendationGenerationsPages to read subsequent pages. */
      listAgentRecommendationGenerations: bindOperation(
        listAgentRecommendationGenerationsOperationDefinition,
      ),
      /** Application-level recommendations are a new recommendation format currently in beta. We are actively seeking customer feedback to improve their quality and relevance. As with any AI-generated content, please thoroughly review each recommendation before taking any action based on it. This call returns one page. Use listAgentRecommendationItemsPages to read subsequent pages. */
      listAgentRecommendationItems: bindOperation(
        listAgentRecommendationItemsOperationDefinition,
      ),
      /** Application-level recommendations are a new recommendation format currently in beta. We are actively seeking customer feedback to improve their quality and relevance. As with any AI-generated content, please thoroughly review each recommendation before taking any action based on it. This call returns one page. Use listAgentRecommendationsPages to read subsequent pages. */
      listAgentRecommendations: bindOperation(
        listAgentRecommendationsOperationDefinition,
      ),
      /** List of answers for a particular workload and lens. This call returns one page. Use listAnswersPages to read subsequent pages. */
      listAnswers: bindOperation(listAnswersOperationDefinition),
      /** List of Trusted Advisor check details by account related to the workload. This call returns one page. Use listCheckDetailsPages to read subsequent pages. */
      listCheckDetails: bindOperation(listCheckDetailsOperationDefinition),
      /** List of Trusted Advisor checks summarized for all accounts related to the workload. This call returns one page. Use listCheckSummariesPages to read subsequent pages. */
      listCheckSummaries: bindOperation(listCheckSummariesOperationDefinition),
      /** List the improvements of a particular lens review. This call returns one page. Use listLensReviewImprovementsPages to read subsequent pages. */
      listLensReviewImprovements: bindOperation(
        listLensReviewImprovementsOperationDefinition,
      ),
      /** List lens reviews for a particular workload. This call returns one page. Use listLensReviewsPages to read subsequent pages. */
      listLensReviews: bindOperation(listLensReviewsOperationDefinition),
      /** List the lens shares associated with the lens. This call returns one page. Use listLensSharesPages to read subsequent pages. */
      listLensShares: bindOperation(listLensSharesOperationDefinition),
      /** List the available lenses. This call returns one page. Use listLensesPages to read subsequent pages. */
      listLenses: bindOperation(listLensesOperationDefinition),
      /** List all milestones for an existing workload. This call returns one page. Use listMilestonesPages to read subsequent pages. */
      listMilestones: bindOperation(listMilestonesOperationDefinition),
      /** List lens notifications. This call returns one page. Use listNotificationsPages to read subsequent pages. */
      listNotifications: bindOperation(listNotificationsOperationDefinition),
      /** List profile notifications. This call returns one page. Use listProfileNotificationsPages to read subsequent pages. */
      listProfileNotifications: bindOperation(
        listProfileNotificationsOperationDefinition,
      ),
      /** List profile shares. This call returns one page. Use listProfileSharesPages to read subsequent pages. */
      listProfileShares: bindOperation(listProfileSharesOperationDefinition),
      /** List profiles. This call returns one page. Use listProfilesPages to read subsequent pages. */
      listProfiles: bindOperation(listProfilesOperationDefinition),
      /** List the answers of a review template. This call returns one page. Use listReviewTemplateAnswersPages to read subsequent pages. */
      listReviewTemplateAnswers: bindOperation(
        listReviewTemplateAnswersOperationDefinition,
      ),
      /** List review templates. This call returns one page. Use listReviewTemplatesPages to read subsequent pages. */
      listReviewTemplates: bindOperation(
        listReviewTemplatesOperationDefinition,
      ),
      /** List the share invitations. This call returns one page. Use listShareInvitationsPages to read subsequent pages. */
      listShareInvitations: bindOperation(
        listShareInvitationsOperationDefinition,
      ),
      /** List the tags for a resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** List review template shares. This call returns one page. Use listTemplateSharesPages to read subsequent pages. */
      listTemplateShares: bindOperation(listTemplateSharesOperationDefinition),
      /** List the workload shares associated with the workload. This call returns one page. Use listWorkloadSharesPages to read subsequent pages. */
      listWorkloadShares: bindOperation(listWorkloadSharesOperationDefinition),
      /** Paginated list of workloads. This call returns one page. Use listWorkloadsPages to read subsequent pages. */
      listWorkloads: bindOperation(listWorkloadsOperationDefinition),
      /** Creates or replaces the caller's Well-Architected Agent preferences. Each supplied update sets the desired state of one preference. Preferences not named in the request are left unchanged. Enabling or disabling is performed synchronously, so a failure to reach the requested state is returned as a modeled exception rather than a FAILED status. On success the operation returns an empty response. Call GetAgentPreferences to read the resulting state. The account the preferences belong to is inferred from the caller's authorization context. Success means AWS accepted the request. */
      putAgentPreferences: bindOperation(putAgentPreferencesOperation()),
      /** Attaches or replaces a resource-based policy on an Agent Profile. The policy controls cross-account access to the profile and its child resources such as recommendations, goals, and contexts. Only the profile owner can call this operation. The policy must be valid IAM JSON with Allow-only statements and no negation condition operators. Success means AWS accepted the request. */
      putAgentProfilePolicy: bindOperation(putAgentProfilePolicyOperation()),
      /** Submits user feedback on a recommendation to help improve future optimization suggestions and track implementation outcomes. Success means AWS accepted the request. */
      putAgentRecommendationFeedback: bindOperation(
        putAgentRecommendationFeedbackOperation(),
      ),
      /** Attaches or replaces a resource-based policy on an individual Agent Recommendation. The policy controls cross-account access to the recommendation and its child resources such as items and remediations. The recommendation owner or any principal with profile write access on the parent profile can call this operation. The policy must be valid IAM JSON with Allow-only statements and no negation condition operators. Success means AWS accepted the request. */
      putAgentRecommendationPolicy: bindOperation(
        putAgentRecommendationPolicyOperation(),
      ),
      /** Writes the data artifact for a completed Organizational Report directly into a caller-owned S3 bucket. The artifact is written in the requested format to the supplied bucketArn and objectKey, and the resulting S3 location is returned in deliveredTo. This operation creates an S3 object and should not be retried indiscriminately. To download the artifact through a short-lived presigned URL instead, use GetAgentOrganizationalReportData. */
      sendAgentOrganizationalReportDataToS3: bindOperation(
        sendAgentOrganizationalReportDataToS3Operation(),
      ),
      /** Starts a recommendation generation process for the specified agent profile. This asynchronous operation returns immediately. Use GetAgentRecommendationGeneration to check the status of the generation. */
      startAgentRecommendationGeneration: bindOperation(
        startAgentRecommendationGenerationOperation(),
      ),
      /** Adds one or more tags to the specified resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Deletes specified tags from a resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates an existing context associated with a profile. */
      updateAgentContext: bindOperation(updateAgentContextOperation()),
      /** Updates the pillars and title of an existing goal associated with a profile. */
      updateAgentGoal: bindOperation(updateAgentGoalOperation()),
      /** Updates an Organizational Profile. Organizational Profiles are specific to Profiles created using AWS Organizations integration. Include only the fields you want to change; any field you omit from the request keeps its current value. */
      updateAgentOrganizationalProfile: bindOperation(
        updateAgentOrganizationalProfileOperation(),
      ),
      /** Updates an existing optimization profile's configuration, including its pillars, execution role, and aggregation settings. Include only the fields you want to change. Any field you omit from the request keeps its current value, so you do not need to retrieve the profile first and resend the fields you are not changing. */
      updateAgentProfile: bindOperation(updateAgentProfileOperation()),
      /** Updates the status of a recommendation to track its progress through the implementation lifecycle. Success means AWS accepted the request. */
      updateAgentRecommendationStatus: bindOperation(
        updateAgentRecommendationStatusOperation(),
      ),
      /** Update the answer to a specific question in a workload review. */
      updateAnswer: bindOperation(updateAnswerOperation()),
      /** Update whether the Amazon Web Services account is opted into organization sharing and discovery integration features. Success means AWS accepted the request. */
      updateGlobalSettings: bindOperation(updateGlobalSettingsOperation()),
      /** Update integration features. Success means AWS accepted the request. */
      updateIntegration: bindOperation(updateIntegrationOperation()),
      /** Update lens review for a particular workload. */
      updateLensReview: bindOperation(updateLensReviewOperation()),
      /** Update a profile. */
      updateProfile: bindOperation(updateProfileOperation()),
      /** Update a review template. */
      updateReviewTemplate: bindOperation(updateReviewTemplateOperation()),
      /** Update a review template answer. */
      updateReviewTemplateAnswer: bindOperation(
        updateReviewTemplateAnswerOperation(),
      ),
      /** Update a lens review associated with a review template. */
      updateReviewTemplateLensReview: bindOperation(
        updateReviewTemplateLensReviewOperation(),
      ),
      /** Update a workload or custom lens share invitation. */
      updateShareInvitation: bindOperation(updateShareInvitationOperation()),
      /** Update an existing workload. */
      updateWorkload: bindOperation(updateWorkloadOperation()),
      /** Update a workload share. */
      updateWorkloadShare: bindOperation(updateWorkloadShareOperation()),
      /** Upgrade lens review for a particular workload. Success means AWS accepted the request. */
      upgradeLensReview: bindOperation(upgradeLensReviewOperation()),
      /** Upgrade a profile. Success means AWS accepted the request. */
      upgradeProfileVersion: bindOperation(upgradeProfileVersionOperation()),
      /** Upgrade the lens review of a review template. Success means AWS accepted the request. */
      upgradeReviewTemplateLensReview: bindOperation(
        upgradeReviewTemplateLensReviewOperation(),
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getConsolidatedReportPages: bindOperationPages(
        getConsolidatedReportOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAgentContextsPages: bindOperationPages(
        listAgentContextsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAgentGoalsPages: bindOperationPages(
        listAgentGoalsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAgentOrganizationalReportsPages: bindOperationPages(
        listAgentOrganizationalReportsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAgentProfilesPages: bindOperationPages(
        listAgentProfilesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAgentRecommendationGenerationsPages: bindOperationPages(
        listAgentRecommendationGenerationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAgentRecommendationItemsPages: bindOperationPages(
        listAgentRecommendationItemsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAgentRecommendationsPages: bindOperationPages(
        listAgentRecommendationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAnswersPages: bindOperationPages(listAnswersOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCheckDetailsPages: bindOperationPages(
        listCheckDetailsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCheckSummariesPages: bindOperationPages(
        listCheckSummariesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listLensReviewImprovementsPages: bindOperationPages(
        listLensReviewImprovementsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listLensReviewsPages: bindOperationPages(
        listLensReviewsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listLensSharesPages: bindOperationPages(
        listLensSharesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listLensesPages: bindOperationPages(listLensesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listMilestonesPages: bindOperationPages(
        listMilestonesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listNotificationsPages: bindOperationPages(
        listNotificationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listProfileNotificationsPages: bindOperationPages(
        listProfileNotificationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listProfileSharesPages: bindOperationPages(
        listProfileSharesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listProfilesPages: bindOperationPages(listProfilesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listReviewTemplateAnswersPages: bindOperationPages(
        listReviewTemplateAnswersOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listReviewTemplatesPages: bindOperationPages(
        listReviewTemplatesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listShareInvitationsPages: bindOperationPages(
        listShareInvitationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTemplateSharesPages: bindOperationPages(
        listTemplateSharesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listWorkloadSharesPages: bindOperationPages(
        listWorkloadSharesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listWorkloadsPages: bindOperationPages(listWorkloadsOperationDefinition),
    };
  },
);
