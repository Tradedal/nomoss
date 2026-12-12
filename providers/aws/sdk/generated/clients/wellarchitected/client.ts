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
  AccessDeniedException as Schemas_AccessDeniedException,
  AssociateLensesInput as Schemas_AssociateLensesInput,
  AssociateProfilesInput as Schemas_AssociateProfilesInput,
  ConflictException as Schemas_ConflictException,
  CreateAgentContextRequest as Schemas_CreateAgentContextRequest,
  CreateAgentContextResponseContent as Schemas_CreateAgentContextResponseContent,
  CreateAgentGoalRequest as Schemas_CreateAgentGoalRequest,
  CreateAgentGoalResponseContent as Schemas_CreateAgentGoalResponseContent,
  CreateAgentProfileRequest as Schemas_CreateAgentProfileRequest,
  CreateAgentProfileResponseContent as Schemas_CreateAgentProfileResponseContent,
  CreateLensShareInput as Schemas_CreateLensShareInput,
  CreateLensShareResponseContent as Schemas_CreateLensShareResponseContent,
  CreateLensVersionInput as Schemas_CreateLensVersionInput,
  CreateLensVersionResponseContent as Schemas_CreateLensVersionResponseContent,
  CreateMilestoneInput as Schemas_CreateMilestoneInput,
  CreateMilestoneResponseContent as Schemas_CreateMilestoneResponseContent,
  CreateProfileInput as Schemas_CreateProfileInput,
  CreateProfileResponseContent as Schemas_CreateProfileResponseContent,
  CreateProfileShareInput as Schemas_CreateProfileShareInput,
  CreateProfileShareResponseContent as Schemas_CreateProfileShareResponseContent,
  CreateReviewTemplateInput as Schemas_CreateReviewTemplateInput,
  CreateReviewTemplateResponseContent as Schemas_CreateReviewTemplateResponseContent,
  CreateTemplateShareInput as Schemas_CreateTemplateShareInput,
  CreateTemplateShareResponseContent as Schemas_CreateTemplateShareResponseContent,
  CreateWorkloadInput as Schemas_CreateWorkloadInput,
  CreateWorkloadResponseContent as Schemas_CreateWorkloadResponseContent,
  CreateWorkloadShareInput as Schemas_CreateWorkloadShareInput,
  CreateWorkloadShareResponseContent as Schemas_CreateWorkloadShareResponseContent,
  DeleteAgentContextRequest as Schemas_DeleteAgentContextRequest,
  DeleteAgentGoalRequest as Schemas_DeleteAgentGoalRequest,
  DeleteAgentProfileRequest as Schemas_DeleteAgentProfileRequest,
  DeleteLensInput as Schemas_DeleteLensInput,
  DeleteLensShareInput as Schemas_DeleteLensShareInput,
  DeleteProfileInput as Schemas_DeleteProfileInput,
  DeleteProfileShareInput as Schemas_DeleteProfileShareInput,
  DeleteReviewTemplateInput as Schemas_DeleteReviewTemplateInput,
  DeleteTemplateShareInput as Schemas_DeleteTemplateShareInput,
  DeleteWorkloadInput as Schemas_DeleteWorkloadInput,
  DeleteWorkloadShareInput as Schemas_DeleteWorkloadShareInput,
  DisassociateLensesInput as Schemas_DisassociateLensesInput,
  DisassociateProfilesInput as Schemas_DisassociateProfilesInput,
  ExportLensInput as Schemas_ExportLensInput,
  ExportLensResponseContent as Schemas_ExportLensResponseContent,
  GetAgentContextRequest as Schemas_GetAgentContextRequest,
  GetAgentContextResponseContent as Schemas_GetAgentContextResponseContent,
  GetAgentGoalRequest as Schemas_GetAgentGoalRequest,
  GetAgentGoalResponseContent as Schemas_GetAgentGoalResponseContent,
  GetAgentProfileRequest as Schemas_GetAgentProfileRequest,
  GetAgentProfileResponseContent as Schemas_GetAgentProfileResponseContent,
  GetAgentRecommendationGenerationRequest as Schemas_GetAgentRecommendationGenerationRequest,
  GetAgentRecommendationGenerationResponseContent as Schemas_GetAgentRecommendationGenerationResponseContent,
  GetAgentRecommendationRequest as Schemas_GetAgentRecommendationRequest,
  GetAgentRecommendationResponseContent as Schemas_GetAgentRecommendationResponseContent,
  GetAnswerInput as Schemas_GetAnswerInput,
  GetAnswerResponseContent as Schemas_GetAnswerResponseContent,
  GetConsolidatedReportInput as Schemas_GetConsolidatedReportInput,
  GetConsolidatedReportResponseContent as Schemas_GetConsolidatedReportResponseContent,
  GetGlobalSettingsResponseContent as Schemas_GetGlobalSettingsResponseContent,
  GetLensInput as Schemas_GetLensInput,
  GetLensResponseContent as Schemas_GetLensResponseContent,
  GetLensReviewInput as Schemas_GetLensReviewInput,
  GetLensReviewReportInput as Schemas_GetLensReviewReportInput,
  GetLensReviewReportResponseContent as Schemas_GetLensReviewReportResponseContent,
  GetLensReviewResponseContent as Schemas_GetLensReviewResponseContent,
  GetLensVersionDifferenceInput as Schemas_GetLensVersionDifferenceInput,
  GetLensVersionDifferenceResponseContent as Schemas_GetLensVersionDifferenceResponseContent,
  GetMilestoneInput as Schemas_GetMilestoneInput,
  GetMilestoneResponseContent as Schemas_GetMilestoneResponseContent,
  GetProfileInput as Schemas_GetProfileInput,
  GetProfileResponseContent as Schemas_GetProfileResponseContent,
  GetProfileTemplateInput as Schemas_GetProfileTemplateInput,
  GetProfileTemplateResponseContent as Schemas_GetProfileTemplateResponseContent,
  GetReviewTemplateAnswerInput as Schemas_GetReviewTemplateAnswerInput,
  GetReviewTemplateAnswerResponseContent as Schemas_GetReviewTemplateAnswerResponseContent,
  GetReviewTemplateInput as Schemas_GetReviewTemplateInput,
  GetReviewTemplateLensReviewInput as Schemas_GetReviewTemplateLensReviewInput,
  GetReviewTemplateLensReviewResponseContent as Schemas_GetReviewTemplateLensReviewResponseContent,
  GetReviewTemplateResponseContent as Schemas_GetReviewTemplateResponseContent,
  GetWorkloadInput as Schemas_GetWorkloadInput,
  GetWorkloadResponseContent as Schemas_GetWorkloadResponseContent,
  ImportLensInput as Schemas_ImportLensInput,
  ImportLensResponseContent as Schemas_ImportLensResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListAgentContextsRequest as Schemas_ListAgentContextsRequest,
  ListAgentContextsResponseContent as Schemas_ListAgentContextsResponseContent,
  ListAgentGoalsRequest as Schemas_ListAgentGoalsRequest,
  ListAgentGoalsResponseContent as Schemas_ListAgentGoalsResponseContent,
  ListAgentProfilesRequest as Schemas_ListAgentProfilesRequest,
  ListAgentProfilesResponseContent as Schemas_ListAgentProfilesResponseContent,
  ListAgentRecommendationGenerationsRequest as Schemas_ListAgentRecommendationGenerationsRequest,
  ListAgentRecommendationGenerationsResponseContent as Schemas_ListAgentRecommendationGenerationsResponseContent,
  ListAgentRecommendationItemsRequest as Schemas_ListAgentRecommendationItemsRequest,
  ListAgentRecommendationItemsResponseContent as Schemas_ListAgentRecommendationItemsResponseContent,
  ListAgentRecommendationsRequest as Schemas_ListAgentRecommendationsRequest,
  ListAgentRecommendationsResponseContent as Schemas_ListAgentRecommendationsResponseContent,
  ListAnswersInput as Schemas_ListAnswersInput,
  ListAnswersResponseContent as Schemas_ListAnswersResponseContent,
  ListCheckDetailsInput as Schemas_ListCheckDetailsInput,
  ListCheckDetailsResponseContent as Schemas_ListCheckDetailsResponseContent,
  ListCheckSummariesInput as Schemas_ListCheckSummariesInput,
  ListCheckSummariesResponseContent as Schemas_ListCheckSummariesResponseContent,
  ListLensesInput as Schemas_ListLensesInput,
  ListLensesResponseContent as Schemas_ListLensesResponseContent,
  ListLensReviewImprovementsInput as Schemas_ListLensReviewImprovementsInput,
  ListLensReviewImprovementsResponseContent as Schemas_ListLensReviewImprovementsResponseContent,
  ListLensReviewsInput as Schemas_ListLensReviewsInput,
  ListLensReviewsResponseContent as Schemas_ListLensReviewsResponseContent,
  ListLensSharesInput as Schemas_ListLensSharesInput,
  ListLensSharesResponseContent as Schemas_ListLensSharesResponseContent,
  ListMilestonesInput as Schemas_ListMilestonesInput,
  ListMilestonesResponseContent as Schemas_ListMilestonesResponseContent,
  ListNotificationsInput as Schemas_ListNotificationsInput,
  ListNotificationsResponseContent as Schemas_ListNotificationsResponseContent,
  ListProfileNotificationsInput as Schemas_ListProfileNotificationsInput,
  ListProfileNotificationsResponseContent as Schemas_ListProfileNotificationsResponseContent,
  ListProfileSharesInput as Schemas_ListProfileSharesInput,
  ListProfileSharesResponseContent as Schemas_ListProfileSharesResponseContent,
  ListProfilesInput as Schemas_ListProfilesInput,
  ListProfilesResponseContent as Schemas_ListProfilesResponseContent,
  ListReviewTemplateAnswersInput as Schemas_ListReviewTemplateAnswersInput,
  ListReviewTemplateAnswersResponseContent as Schemas_ListReviewTemplateAnswersResponseContent,
  ListReviewTemplatesInput as Schemas_ListReviewTemplatesInput,
  ListReviewTemplatesResponseContent as Schemas_ListReviewTemplatesResponseContent,
  ListShareInvitationsInput as Schemas_ListShareInvitationsInput,
  ListShareInvitationsResponseContent as Schemas_ListShareInvitationsResponseContent,
  ListTagsForResourceInput as Schemas_ListTagsForResourceInput,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ListTemplateSharesInput as Schemas_ListTemplateSharesInput,
  ListTemplateSharesResponseContent as Schemas_ListTemplateSharesResponseContent,
  ListWorkloadSharesInput as Schemas_ListWorkloadSharesInput,
  ListWorkloadSharesResponseContent as Schemas_ListWorkloadSharesResponseContent,
  ListWorkloadsInput as Schemas_ListWorkloadsInput,
  ListWorkloadsResponseContent as Schemas_ListWorkloadsResponseContent,
  PutAgentRecommendationFeedbackRequest as Schemas_PutAgentRecommendationFeedbackRequest,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  StartAgentRecommendationGenerationRequest as Schemas_StartAgentRecommendationGenerationRequest,
  StartAgentRecommendationGenerationResponseContent as Schemas_StartAgentRecommendationGenerationResponseContent,
  TagResourceInput as Schemas_TagResourceInput,
  ThrottlingException as Schemas_ThrottlingException,
  Unit as Schemas_Unit,
  UntagResourceInput as Schemas_UntagResourceInput,
  UpdateAgentContextRequest as Schemas_UpdateAgentContextRequest,
  UpdateAgentContextResponseContent as Schemas_UpdateAgentContextResponseContent,
  UpdateAgentGoalRequest as Schemas_UpdateAgentGoalRequest,
  UpdateAgentGoalResponseContent as Schemas_UpdateAgentGoalResponseContent,
  UpdateAgentProfileRequest as Schemas_UpdateAgentProfileRequest,
  UpdateAgentProfileResponseContent as Schemas_UpdateAgentProfileResponseContent,
  UpdateAgentRecommendationStatusRequest as Schemas_UpdateAgentRecommendationStatusRequest,
  UpdateAnswerInput as Schemas_UpdateAnswerInput,
  UpdateAnswerResponseContent as Schemas_UpdateAnswerResponseContent,
  UpdateGlobalSettingsInput as Schemas_UpdateGlobalSettingsInput,
  UpdateIntegrationInput as Schemas_UpdateIntegrationInput,
  UpdateLensReviewInput as Schemas_UpdateLensReviewInput,
  UpdateLensReviewResponseContent as Schemas_UpdateLensReviewResponseContent,
  UpdateProfileInput as Schemas_UpdateProfileInput,
  UpdateProfileResponseContent as Schemas_UpdateProfileResponseContent,
  UpdateReviewTemplateAnswerInput as Schemas_UpdateReviewTemplateAnswerInput,
  UpdateReviewTemplateAnswerResponseContent as Schemas_UpdateReviewTemplateAnswerResponseContent,
  UpdateReviewTemplateInput as Schemas_UpdateReviewTemplateInput,
  UpdateReviewTemplateLensReviewInput as Schemas_UpdateReviewTemplateLensReviewInput,
  UpdateReviewTemplateLensReviewResponseContent as Schemas_UpdateReviewTemplateLensReviewResponseContent,
  UpdateReviewTemplateResponseContent as Schemas_UpdateReviewTemplateResponseContent,
  UpdateShareInvitationInput as Schemas_UpdateShareInvitationInput,
  UpdateShareInvitationResponseContent as Schemas_UpdateShareInvitationResponseContent,
  UpdateWorkloadInput as Schemas_UpdateWorkloadInput,
  UpdateWorkloadResponseContent as Schemas_UpdateWorkloadResponseContent,
  UpdateWorkloadShareInput as Schemas_UpdateWorkloadShareInput,
  UpdateWorkloadShareResponseContent as Schemas_UpdateWorkloadShareResponseContent,
  UpgradeLensReviewInput as Schemas_UpgradeLensReviewInput,
  UpgradeProfileVersionInput as Schemas_UpgradeProfileVersionInput,
  UpgradeReviewTemplateLensReviewInput as Schemas_UpgradeReviewTemplateLensReviewInput,
  ValidationException as Schemas_ValidationException,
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
        "CreateAgentContext",
        "CreateAgentGoal",
        "CreateAgentProfile",
        "DeleteAgentContext",
        "DeleteAgentGoal",
        "DeleteAgentProfile",
        "GetAgentContext",
        "GetAgentGoal",
        "GetAgentProfile",
        "GetAgentRecommendation",
        "GetAgentRecommendationGeneration",
        "ListAgentContexts",
        "ListAgentGoals",
        "ListAgentProfiles",
        "ListAgentRecommendationGenerations",
        "ListAgentRecommendationItems",
        "ListAgentRecommendations",
        "PutAgentRecommendationFeedback",
        "StartAgentRecommendationGeneration",
        "UpdateAgentContext",
        "UpdateAgentGoal",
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
  schema: Schemas_AccessDeniedException,
};

const wellArchitectedErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const wellArchitectedErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const wellArchitectedErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const wellArchitectedErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const wellArchitectedErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const wellArchitectedErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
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
      params: Schemas_AssociateLensesInput.mapFields(
        FxStruct_pick(["WorkloadId"]),
      ),
      payload: Schemas_AssociateLensesInput.mapFields(
        FxStruct_pick(["LensAliases"]),
      ),
    },
    input: Schemas_AssociateLensesInput,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_AssociateProfilesInput.mapFields(
        FxStruct_pick(["WorkloadId"]),
      ),
      payload: Schemas_AssociateProfilesInput.mapFields(
        FxStruct_pick(["ProfileArns"]),
      ),
    },
    input: Schemas_AssociateProfilesInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorConflictException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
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
      params: Schemas_CreateAgentContextRequest.mapFields(
        FxStruct_pick(["profileArn"]),
      ),
      payload: Schemas_CreateAgentContextRequest.mapFields(
        FxStruct_pick(["clientToken", "contextType", "title", "content"]),
      ),
    },
    input: Schemas_CreateAgentContextRequest,
    output: Schemas_CreateAgentContextResponseContent,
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
      params: Schemas_CreateAgentGoalRequest.mapFields(
        FxStruct_pick(["profileArn"]),
      ),
      payload: Schemas_CreateAgentGoalRequest.mapFields(
        FxStruct_pick(["pillars", "clientToken", "description", "title"]),
      ),
    },
    input: Schemas_CreateAgentGoalRequest,
    output: Schemas_CreateAgentGoalResponseContent,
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
      payload: Schemas_CreateAgentProfileRequest.mapFields(
        FxStruct_pick([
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
    input: Schemas_CreateAgentProfileRequest,
    output: Schemas_CreateAgentProfileResponseContent,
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
      params: Schemas_CreateLensShareInput.mapFields(
        FxStruct_pick(["LensAlias"]),
      ),
      payload: Schemas_CreateLensShareInput.mapFields(
        FxStruct_pick(["ClientRequestToken", "SharedWith"]),
      ),
    },
    input: Schemas_CreateLensShareInput,
    output: Schemas_CreateLensShareResponseContent,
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
      params: Schemas_CreateLensVersionInput.mapFields(
        FxStruct_pick(["LensAlias"]),
      ),
      payload: Schemas_CreateLensVersionInput.mapFields(
        FxStruct_pick(["IsMajorVersion", "LensVersion", "ClientRequestToken"]),
      ),
    },
    input: Schemas_CreateLensVersionInput,
    output: Schemas_CreateLensVersionResponseContent,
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
      params: Schemas_CreateMilestoneInput.mapFields(
        FxStruct_pick(["WorkloadId"]),
      ),
      payload: Schemas_CreateMilestoneInput.mapFields(
        FxStruct_pick(["ClientRequestToken", "MilestoneName"]),
      ),
    },
    input: Schemas_CreateMilestoneInput,
    output: Schemas_CreateMilestoneResponseContent,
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
      payload: Schemas_CreateProfileInput.mapFields(
        FxStruct_pick([
          "ClientRequestToken",
          "ProfileQuestions",
          "ProfileDescription",
          "ProfileName",
          "Tags",
        ]),
      ),
    },
    input: Schemas_CreateProfileInput,
    output: Schemas_CreateProfileResponseContent,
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
      params: Schemas_CreateProfileShareInput.mapFields(
        FxStruct_pick(["ProfileArn"]),
      ),
      payload: Schemas_CreateProfileShareInput.mapFields(
        FxStruct_pick(["ClientRequestToken", "SharedWith"]),
      ),
    },
    input: Schemas_CreateProfileShareInput,
    output: Schemas_CreateProfileShareResponseContent,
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
      payload: Schemas_CreateReviewTemplateInput.mapFields(
        FxStruct_pick([
          "ClientRequestToken",
          "Description",
          "TemplateName",
          "Notes",
          "Tags",
          "Lenses",
        ]),
      ),
    },
    input: Schemas_CreateReviewTemplateInput,
    output: Schemas_CreateReviewTemplateResponseContent,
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
      params: Schemas_CreateTemplateShareInput.mapFields(
        FxStruct_pick(["TemplateArn"]),
      ),
      payload: Schemas_CreateTemplateShareInput.mapFields(
        FxStruct_pick(["ClientRequestToken", "SharedWith"]),
      ),
    },
    input: Schemas_CreateTemplateShareInput,
    output: Schemas_CreateTemplateShareResponseContent,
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
      payload: Schemas_CreateWorkloadInput.mapFields(
        FxStruct_pick([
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
    input: Schemas_CreateWorkloadInput,
    output: Schemas_CreateWorkloadResponseContent,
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
      params: Schemas_CreateWorkloadShareInput.mapFields(
        FxStruct_pick(["WorkloadId"]),
      ),
      payload: Schemas_CreateWorkloadShareInput.mapFields(
        FxStruct_pick(["ClientRequestToken", "SharedWith", "PermissionType"]),
      ),
    },
    input: Schemas_CreateWorkloadShareInput,
    output: Schemas_CreateWorkloadShareResponseContent,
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
      params: Schemas_DeleteAgentContextRequest.mapFields(
        FxStruct_pick(["profileArn", "id"]),
      ),
    },
    input: Schemas_DeleteAgentContextRequest,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_DeleteAgentGoalRequest.mapFields(
        FxStruct_pick(["profileArn", "id"]),
      ),
    },
    input: Schemas_DeleteAgentGoalRequest,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_DeleteAgentProfileRequest.mapFields(
        FxStruct_pick(["profileArn"]),
      ),
    },
    input: Schemas_DeleteAgentProfileRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorConflictException,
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
      params: Schemas_DeleteLensInput.mapFields(FxStruct_pick(["LensAlias"])),
      query: Schemas_DeleteLensInput.mapFields(
        FxStruct_pick(["ClientRequestToken", "LensStatus"]),
      ),
    },
    input: Schemas_DeleteLensInput,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_DeleteLensShareInput.mapFields(
        FxStruct_pick(["ShareId", "LensAlias"]),
      ),
      query: Schemas_DeleteLensShareInput.mapFields(
        FxStruct_pick(["ClientRequestToken"]),
      ),
    },
    input: Schemas_DeleteLensShareInput,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_DeleteProfileInput.mapFields(
        FxStruct_pick(["ProfileArn"]),
      ),
      query: Schemas_DeleteProfileInput.mapFields(
        FxStruct_pick(["ClientRequestToken"]),
      ),
    },
    input: Schemas_DeleteProfileInput,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_DeleteProfileShareInput.mapFields(
        FxStruct_pick(["ShareId", "ProfileArn"]),
      ),
      query: Schemas_DeleteProfileShareInput.mapFields(
        FxStruct_pick(["ClientRequestToken"]),
      ),
    },
    input: Schemas_DeleteProfileShareInput,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_DeleteReviewTemplateInput.mapFields(
        FxStruct_pick(["TemplateArn"]),
      ),
      query: Schemas_DeleteReviewTemplateInput.mapFields(
        FxStruct_pick(["ClientRequestToken"]),
      ),
    },
    input: Schemas_DeleteReviewTemplateInput,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_DeleteTemplateShareInput.mapFields(
        FxStruct_pick(["TemplateArn", "ShareId"]),
      ),
      query: Schemas_DeleteTemplateShareInput.mapFields(
        FxStruct_pick(["ClientRequestToken"]),
      ),
    },
    input: Schemas_DeleteTemplateShareInput,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_DeleteWorkloadInput.mapFields(
        FxStruct_pick(["WorkloadId"]),
      ),
      query: Schemas_DeleteWorkloadInput.mapFields(
        FxStruct_pick(["ClientRequestToken"]),
      ),
    },
    input: Schemas_DeleteWorkloadInput,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_DeleteWorkloadShareInput.mapFields(
        FxStruct_pick(["ShareId", "WorkloadId"]),
      ),
      query: Schemas_DeleteWorkloadShareInput.mapFields(
        FxStruct_pick(["ClientRequestToken"]),
      ),
    },
    input: Schemas_DeleteWorkloadShareInput,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_DisassociateLensesInput.mapFields(
        FxStruct_pick(["WorkloadId"]),
      ),
      payload: Schemas_DisassociateLensesInput.mapFields(
        FxStruct_pick(["LensAliases"]),
      ),
    },
    input: Schemas_DisassociateLensesInput,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_DisassociateProfilesInput.mapFields(
        FxStruct_pick(["WorkloadId"]),
      ),
      payload: Schemas_DisassociateProfilesInput.mapFields(
        FxStruct_pick(["ProfileArns"]),
      ),
    },
    input: Schemas_DisassociateProfilesInput,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_ExportLensInput.mapFields(FxStruct_pick(["LensAlias"])),
      query: Schemas_ExportLensInput.mapFields(FxStruct_pick(["LensVersion"])),
    },
    input: Schemas_ExportLensInput,
    output: Schemas_ExportLensResponseContent,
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
      params: Schemas_GetAgentContextRequest.mapFields(
        FxStruct_pick(["profileArn", "id"]),
      ),
    },
    input: Schemas_GetAgentContextRequest,
    output: Schemas_GetAgentContextResponseContent,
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
      params: Schemas_GetAgentGoalRequest.mapFields(
        FxStruct_pick(["profileArn", "id"]),
      ),
    },
    input: Schemas_GetAgentGoalRequest,
    output: Schemas_GetAgentGoalResponseContent,
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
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
      params: Schemas_GetAgentProfileRequest.mapFields(
        FxStruct_pick(["profileArn"]),
      ),
    },
    input: Schemas_GetAgentProfileRequest,
    output: Schemas_GetAgentProfileResponseContent,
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
      params: Schemas_GetAgentRecommendationRequest.mapFields(
        FxStruct_pick(["recommendationArn"]),
      ),
      query: Schemas_GetAgentRecommendationRequest.mapFields(
        FxStruct_pick(["remediationType"]),
      ),
    },
    input: Schemas_GetAgentRecommendationRequest,
    output: Schemas_GetAgentRecommendationResponseContent,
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
      params: Schemas_GetAgentRecommendationGenerationRequest.mapFields(
        FxStruct_pick(["generationId", "profileArn"]),
      ),
    },
    input: Schemas_GetAgentRecommendationGenerationRequest,
    output: Schemas_GetAgentRecommendationGenerationResponseContent,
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
      params: Schemas_GetAnswerInput.mapFields(
        FxStruct_pick(["WorkloadId", "QuestionId", "LensAlias"]),
      ),
      query: Schemas_GetAnswerInput.mapFields(
        FxStruct_pick(["MilestoneNumber"]),
      ),
    },
    input: Schemas_GetAnswerInput,
    output: Schemas_GetAnswerResponseContent,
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
      query: Schemas_GetConsolidatedReportInput.mapFields(
        FxStruct_pick([
          "Format",
          "NextToken",
          "IncludeSharedResources",
          "MaxResults",
        ]),
      ),
    },
    input: Schemas_GetConsolidatedReportInput,
    output: Schemas_GetConsolidatedReportResponseContent,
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
    input: Schemas_Unit,
    output: Schemas_GetGlobalSettingsResponseContent,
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
      params: Schemas_GetLensInput.mapFields(FxStruct_pick(["LensAlias"])),
      query: Schemas_GetLensInput.mapFields(FxStruct_pick(["LensVersion"])),
    },
    input: Schemas_GetLensInput,
    output: Schemas_GetLensResponseContent,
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
      params: Schemas_GetLensReviewInput.mapFields(
        FxStruct_pick(["WorkloadId", "LensAlias"]),
      ),
      query: Schemas_GetLensReviewInput.mapFields(
        FxStruct_pick(["MilestoneNumber"]),
      ),
    },
    input: Schemas_GetLensReviewInput,
    output: Schemas_GetLensReviewResponseContent,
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
      params: Schemas_GetLensReviewReportInput.mapFields(
        FxStruct_pick(["WorkloadId", "LensAlias"]),
      ),
      query: Schemas_GetLensReviewReportInput.mapFields(
        FxStruct_pick(["MilestoneNumber"]),
      ),
    },
    input: Schemas_GetLensReviewReportInput,
    output: Schemas_GetLensReviewReportResponseContent,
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
      params: Schemas_GetLensVersionDifferenceInput.mapFields(
        FxStruct_pick(["LensAlias"]),
      ),
      query: Schemas_GetLensVersionDifferenceInput.mapFields(
        FxStruct_pick(["BaseLensVersion", "TargetLensVersion"]),
      ),
    },
    input: Schemas_GetLensVersionDifferenceInput,
    output: Schemas_GetLensVersionDifferenceResponseContent,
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
      params: Schemas_GetMilestoneInput.mapFields(
        FxStruct_pick(["WorkloadId", "MilestoneNumber"]),
      ),
    },
    input: Schemas_GetMilestoneInput,
    output: Schemas_GetMilestoneResponseContent,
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
      params: Schemas_GetProfileInput.mapFields(FxStruct_pick(["ProfileArn"])),
      query: Schemas_GetProfileInput.mapFields(
        FxStruct_pick(["ProfileVersion"]),
      ),
    },
    input: Schemas_GetProfileInput,
    output: Schemas_GetProfileResponseContent,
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
    input: Schemas_GetProfileTemplateInput,
    output: Schemas_GetProfileTemplateResponseContent,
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
      params: Schemas_GetReviewTemplateInput.mapFields(
        FxStruct_pick(["TemplateArn"]),
      ),
    },
    input: Schemas_GetReviewTemplateInput,
    output: Schemas_GetReviewTemplateResponseContent,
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
      params: Schemas_GetReviewTemplateAnswerInput.mapFields(
        FxStruct_pick(["TemplateArn", "QuestionId", "LensAlias"]),
      ),
    },
    input: Schemas_GetReviewTemplateAnswerInput,
    output: Schemas_GetReviewTemplateAnswerResponseContent,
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
      params: Schemas_GetReviewTemplateLensReviewInput.mapFields(
        FxStruct_pick(["TemplateArn", "LensAlias"]),
      ),
    },
    input: Schemas_GetReviewTemplateLensReviewInput,
    output: Schemas_GetReviewTemplateLensReviewResponseContent,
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
      params: Schemas_GetWorkloadInput.mapFields(FxStruct_pick(["WorkloadId"])),
    },
    input: Schemas_GetWorkloadInput,
    output: Schemas_GetWorkloadResponseContent,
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
      payload: Schemas_ImportLensInput.mapFields(
        FxStruct_pick([
          "ClientRequestToken",
          "LensAlias",
          "JSONString",
          "Tags",
        ]),
      ),
    },
    input: Schemas_ImportLensInput,
    output: Schemas_ImportLensResponseContent,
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
      params: Schemas_ListAgentContextsRequest.mapFields(
        FxStruct_pick(["profileArn"]),
      ),
      query: Schemas_ListAgentContextsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListAgentContextsRequest,
    output: Schemas_ListAgentContextsResponseContent,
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
      params: Schemas_ListAgentGoalsRequest.mapFields(
        FxStruct_pick(["profileArn"]),
      ),
      query: Schemas_ListAgentGoalsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListAgentGoalsRequest,
    output: Schemas_ListAgentGoalsResponseContent,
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
      query: Schemas_ListAgentProfilesRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListAgentProfilesRequest,
    output: Schemas_ListAgentProfilesResponseContent,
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
      params: Schemas_ListAgentRecommendationGenerationsRequest.mapFields(
        FxStruct_pick(["profileArn"]),
      ),
      query: Schemas_ListAgentRecommendationGenerationsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "recommendationType"]),
      ).pipe(
        FxSchema_encodeKeys({
          maxResults: "MaxResults",
          nextToken: "NextToken",
          recommendationType: "RecommendationType",
        }),
      ),
    },
    input: Schemas_ListAgentRecommendationGenerationsRequest,
    output: Schemas_ListAgentRecommendationGenerationsResponseContent,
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
      params: Schemas_ListAgentRecommendationItemsRequest.mapFields(
        FxStruct_pick(["recommendationArn"]),
      ),
      query: Schemas_ListAgentRecommendationItemsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "type"]),
      ),
    },
    input: Schemas_ListAgentRecommendationItemsRequest,
    output: Schemas_ListAgentRecommendationItemsResponseContent,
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
      params: Schemas_ListAgentRecommendationsRequest.mapFields(
        FxStruct_pick(["profileArn"]),
      ),
      query: Schemas_ListAgentRecommendationsRequest.mapFields(
        FxStruct_pick(["pillar", "maxResults", "nextToken", "state"]),
      ),
    },
    input: Schemas_ListAgentRecommendationsRequest,
    output: Schemas_ListAgentRecommendationsResponseContent,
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
      params: Schemas_ListAnswersInput.mapFields(
        FxStruct_pick(["WorkloadId", "LensAlias"]),
      ),
      query: Schemas_ListAnswersInput.mapFields(
        FxStruct_pick([
          "QuestionPriority",
          "PillarId",
          "NextToken",
          "MaxResults",
          "MilestoneNumber",
        ]),
      ),
    },
    input: Schemas_ListAnswersInput,
    output: Schemas_ListAnswersResponseContent,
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
      params: Schemas_ListCheckDetailsInput.mapFields(
        FxStruct_pick(["WorkloadId"]),
      ),
      payload: Schemas_ListCheckDetailsInput.mapFields(
        FxStruct_pick([
          "PillarId",
          "NextToken",
          "QuestionId",
          "MaxResults",
          "LensArn",
          "ChoiceId",
        ]),
      ),
    },
    input: Schemas_ListCheckDetailsInput,
    output: Schemas_ListCheckDetailsResponseContent,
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
      params: Schemas_ListCheckSummariesInput.mapFields(
        FxStruct_pick(["WorkloadId"]),
      ),
      payload: Schemas_ListCheckSummariesInput.mapFields(
        FxStruct_pick([
          "PillarId",
          "NextToken",
          "QuestionId",
          "MaxResults",
          "LensArn",
          "ChoiceId",
        ]),
      ),
    },
    input: Schemas_ListCheckSummariesInput,
    output: Schemas_ListCheckSummariesResponseContent,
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
      params: Schemas_ListLensReviewImprovementsInput.mapFields(
        FxStruct_pick(["WorkloadId", "LensAlias"]),
      ),
      query: Schemas_ListLensReviewImprovementsInput.mapFields(
        FxStruct_pick([
          "QuestionPriority",
          "PillarId",
          "NextToken",
          "MaxResults",
          "MilestoneNumber",
        ]),
      ),
    },
    input: Schemas_ListLensReviewImprovementsInput,
    output: Schemas_ListLensReviewImprovementsResponseContent,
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
      params: Schemas_ListLensReviewsInput.mapFields(
        FxStruct_pick(["WorkloadId"]),
      ),
      query: Schemas_ListLensReviewsInput.mapFields(
        FxStruct_pick(["NextToken", "MaxResults", "MilestoneNumber"]),
      ),
    },
    input: Schemas_ListLensReviewsInput,
    output: Schemas_ListLensReviewsResponseContent,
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
      params: Schemas_ListLensSharesInput.mapFields(
        FxStruct_pick(["LensAlias"]),
      ),
      query: Schemas_ListLensSharesInput.mapFields(
        FxStruct_pick([
          "SharedWithPrefix",
          "Status",
          "NextToken",
          "MaxResults",
        ]),
      ),
    },
    input: Schemas_ListLensSharesInput,
    output: Schemas_ListLensSharesResponseContent,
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
      query: Schemas_ListLensesInput.mapFields(
        FxStruct_pick([
          "NextToken",
          "LensName",
          "MaxResults",
          "LensType",
          "LensStatus",
        ]),
      ),
    },
    input: Schemas_ListLensesInput,
    output: Schemas_ListLensesResponseContent,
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
      params: Schemas_ListMilestonesInput.mapFields(
        FxStruct_pick(["WorkloadId"]),
      ),
      payload: Schemas_ListMilestonesInput.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListMilestonesInput,
    output: Schemas_ListMilestonesResponseContent,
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
      payload: Schemas_ListNotificationsInput.mapFields(
        FxStruct_pick(["ResourceArn", "NextToken", "WorkloadId", "MaxResults"]),
      ),
    },
    input: Schemas_ListNotificationsInput,
    output: Schemas_ListNotificationsResponseContent,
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
      query: Schemas_ListProfileNotificationsInput.mapFields(
        FxStruct_pick(["NextToken", "WorkloadId", "MaxResults"]),
      ),
    },
    input: Schemas_ListProfileNotificationsInput,
    output: Schemas_ListProfileNotificationsResponseContent,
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
      params: Schemas_ListProfileSharesInput.mapFields(
        FxStruct_pick(["ProfileArn"]),
      ),
      query: Schemas_ListProfileSharesInput.mapFields(
        FxStruct_pick([
          "SharedWithPrefix",
          "Status",
          "NextToken",
          "MaxResults",
        ]),
      ),
    },
    input: Schemas_ListProfileSharesInput,
    output: Schemas_ListProfileSharesResponseContent,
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
      query: Schemas_ListProfilesInput.mapFields(
        FxStruct_pick([
          "NextToken",
          "ProfileNamePrefix",
          "MaxResults",
          "ProfileOwnerType",
        ]),
      ),
    },
    input: Schemas_ListProfilesInput,
    output: Schemas_ListProfilesResponseContent,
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
      params: Schemas_ListReviewTemplateAnswersInput.mapFields(
        FxStruct_pick(["TemplateArn", "LensAlias"]),
      ),
      query: Schemas_ListReviewTemplateAnswersInput.mapFields(
        FxStruct_pick(["PillarId", "NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListReviewTemplateAnswersInput,
    output: Schemas_ListReviewTemplateAnswersResponseContent,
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
      query: Schemas_ListReviewTemplatesInput.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListReviewTemplatesInput,
    output: Schemas_ListReviewTemplatesResponseContent,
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
      query: Schemas_ListShareInvitationsInput.mapFields(
        FxStruct_pick([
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
    input: Schemas_ListShareInvitationsInput,
    output: Schemas_ListShareInvitationsResponseContent,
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
      params: Schemas_ListTagsForResourceInput.mapFields(
        FxStruct_pick(["WorkloadArn"]),
      ),
    },
    input: Schemas_ListTagsForResourceInput,
    output: Schemas_ListTagsForResourceResponseContent,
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
      params: Schemas_ListTemplateSharesInput.mapFields(
        FxStruct_pick(["TemplateArn"]),
      ),
      query: Schemas_ListTemplateSharesInput.mapFields(
        FxStruct_pick([
          "SharedWithPrefix",
          "Status",
          "NextToken",
          "MaxResults",
        ]),
      ),
    },
    input: Schemas_ListTemplateSharesInput,
    output: Schemas_ListTemplateSharesResponseContent,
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
      params: Schemas_ListWorkloadSharesInput.mapFields(
        FxStruct_pick(["WorkloadId"]),
      ),
      query: Schemas_ListWorkloadSharesInput.mapFields(
        FxStruct_pick([
          "SharedWithPrefix",
          "Status",
          "NextToken",
          "MaxResults",
        ]),
      ),
    },
    input: Schemas_ListWorkloadSharesInput,
    output: Schemas_ListWorkloadSharesResponseContent,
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
      payload: Schemas_ListWorkloadsInput.mapFields(
        FxStruct_pick(["NextToken", "MaxResults", "WorkloadNamePrefix"]),
      ),
    },
    input: Schemas_ListWorkloadsInput,
    output: Schemas_ListWorkloadsResponseContent,
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorInternalServerException,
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
      params: Schemas_PutAgentRecommendationFeedbackRequest.mapFields(
        FxStruct_pick(["recommendationArn"]),
      ),
      payload: Schemas_PutAgentRecommendationFeedbackRequest.mapFields(
        FxStruct_pick(["comments", "feedbackCategory", "type"]),
      ),
    },
    input: Schemas_PutAgentRecommendationFeedbackRequest,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_StartAgentRecommendationGenerationRequest.mapFields(
        FxStruct_pick(["profileArn"]),
      ),
      payload: Schemas_StartAgentRecommendationGenerationRequest.mapFields(
        FxStruct_pick(["types", "scope", "name", "additionalContext"]),
      ),
    },
    input: Schemas_StartAgentRecommendationGenerationRequest,
    output: Schemas_StartAgentRecommendationGenerationResponseContent,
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
      params: Schemas_TagResourceInput.mapFields(
        FxStruct_pick(["WorkloadArn"]),
      ),
      payload: Schemas_TagResourceInput.mapFields(FxStruct_pick(["Tags"])),
    },
    input: Schemas_TagResourceInput,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_UntagResourceInput.mapFields(
        FxStruct_pick(["WorkloadArn"]),
      ),
      query: Schemas_UntagResourceInput.mapFields(
        FxStruct_pick(["TagKeys"]),
      ).pipe(
        FxSchema_encodeKeys({
          TagKeys: "tagKeys",
        }),
      ),
    },
    input: Schemas_UntagResourceInput,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_UpdateAgentContextRequest.mapFields(
        FxStruct_pick(["profileArn", "id"]),
      ),
      payload: Schemas_UpdateAgentContextRequest.mapFields(
        FxStruct_pick(["clientToken", "title", "content"]),
      ),
    },
    input: Schemas_UpdateAgentContextRequest,
    output: Schemas_UpdateAgentContextResponseContent,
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
      params: Schemas_UpdateAgentGoalRequest.mapFields(
        FxStruct_pick(["profileArn", "id"]),
      ),
      payload: Schemas_UpdateAgentGoalRequest.mapFields(
        FxStruct_pick(["pillars", "clientToken", "description", "title"]),
      ),
    },
    input: Schemas_UpdateAgentGoalRequest,
    output: Schemas_UpdateAgentGoalResponseContent,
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
      params: Schemas_UpdateAgentProfileRequest.mapFields(
        FxStruct_pick(["profileArn"]),
      ),
      payload: Schemas_UpdateAgentProfileRequest.mapFields(
        FxStruct_pick([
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
    input: Schemas_UpdateAgentProfileRequest,
    output: Schemas_UpdateAgentProfileResponseContent,
    errors: [
      wellArchitectedErrorAccessDeniedException,
      wellArchitectedErrorInternalServerException,
      wellArchitectedErrorResourceNotFoundException,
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
      params: Schemas_UpdateAgentRecommendationStatusRequest.mapFields(
        FxStruct_pick(["recommendationArn"]),
      ),
      payload: Schemas_UpdateAgentRecommendationStatusRequest.mapFields(
        FxStruct_pick(["updateReason", "status"]),
      ),
    },
    input: Schemas_UpdateAgentRecommendationStatusRequest,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_UpdateAnswerInput.mapFields(
        FxStruct_pick(["WorkloadId", "QuestionId", "LensAlias"]),
      ),
      payload: Schemas_UpdateAnswerInput.mapFields(
        FxStruct_pick([
          "SelectedChoices",
          "ChoiceUpdates",
          "IsApplicable",
          "Notes",
          "Reason",
        ]),
      ),
    },
    input: Schemas_UpdateAnswerInput,
    output: Schemas_UpdateAnswerResponseContent,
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
      payload: Schemas_UpdateGlobalSettingsInput.mapFields(
        FxStruct_pick([
          "DiscoveryIntegrationStatus",
          "JiraConfiguration",
          "OrganizationSharingStatus",
        ]),
      ),
    },
    input: Schemas_UpdateGlobalSettingsInput,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_UpdateIntegrationInput.mapFields(
        FxStruct_pick(["WorkloadId"]),
      ),
      payload: Schemas_UpdateIntegrationInput.mapFields(
        FxStruct_pick(["ClientRequestToken", "IntegratingService"]),
      ),
    },
    input: Schemas_UpdateIntegrationInput,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_UpdateLensReviewInput.mapFields(
        FxStruct_pick(["WorkloadId", "LensAlias"]),
      ),
      payload: Schemas_UpdateLensReviewInput.mapFields(
        FxStruct_pick(["LensNotes", "JiraConfiguration", "PillarNotes"]),
      ),
    },
    input: Schemas_UpdateLensReviewInput,
    output: Schemas_UpdateLensReviewResponseContent,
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
      params: Schemas_UpdateProfileInput.mapFields(
        FxStruct_pick(["ProfileArn"]),
      ),
      payload: Schemas_UpdateProfileInput.mapFields(
        FxStruct_pick(["ProfileQuestions", "ProfileDescription"]),
      ),
    },
    input: Schemas_UpdateProfileInput,
    output: Schemas_UpdateProfileResponseContent,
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
      params: Schemas_UpdateReviewTemplateInput.mapFields(
        FxStruct_pick(["TemplateArn"]),
      ),
      payload: Schemas_UpdateReviewTemplateInput.mapFields(
        FxStruct_pick([
          "LensesToAssociate",
          "Description",
          "LensesToDisassociate",
          "TemplateName",
          "Notes",
        ]),
      ),
    },
    input: Schemas_UpdateReviewTemplateInput,
    output: Schemas_UpdateReviewTemplateResponseContent,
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
      params: Schemas_UpdateReviewTemplateAnswerInput.mapFields(
        FxStruct_pick(["TemplateArn", "QuestionId", "LensAlias"]),
      ),
      payload: Schemas_UpdateReviewTemplateAnswerInput.mapFields(
        FxStruct_pick([
          "SelectedChoices",
          "ChoiceUpdates",
          "IsApplicable",
          "Notes",
          "Reason",
        ]),
      ),
    },
    input: Schemas_UpdateReviewTemplateAnswerInput,
    output: Schemas_UpdateReviewTemplateAnswerResponseContent,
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
      params: Schemas_UpdateReviewTemplateLensReviewInput.mapFields(
        FxStruct_pick(["TemplateArn", "LensAlias"]),
      ),
      payload: Schemas_UpdateReviewTemplateLensReviewInput.mapFields(
        FxStruct_pick(["LensNotes", "PillarNotes"]),
      ),
    },
    input: Schemas_UpdateReviewTemplateLensReviewInput,
    output: Schemas_UpdateReviewTemplateLensReviewResponseContent,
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
      params: Schemas_UpdateShareInvitationInput.mapFields(
        FxStruct_pick(["ShareInvitationId"]),
      ),
      payload: Schemas_UpdateShareInvitationInput.mapFields(
        FxStruct_pick(["ShareInvitationAction"]),
      ),
    },
    input: Schemas_UpdateShareInvitationInput,
    output: Schemas_UpdateShareInvitationResponseContent,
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
      params: Schemas_UpdateWorkloadInput.mapFields(
        FxStruct_pick(["WorkloadId"]),
      ),
      payload: Schemas_UpdateWorkloadInput.mapFields(
        FxStruct_pick([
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
    input: Schemas_UpdateWorkloadInput,
    output: Schemas_UpdateWorkloadResponseContent,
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
      params: Schemas_UpdateWorkloadShareInput.mapFields(
        FxStruct_pick(["ShareId", "WorkloadId"]),
      ),
      payload: Schemas_UpdateWorkloadShareInput.mapFields(
        FxStruct_pick(["PermissionType"]),
      ),
    },
    input: Schemas_UpdateWorkloadShareInput,
    output: Schemas_UpdateWorkloadShareResponseContent,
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
      params: Schemas_UpgradeLensReviewInput.mapFields(
        FxStruct_pick(["WorkloadId", "LensAlias"]),
      ),
      payload: Schemas_UpgradeLensReviewInput.mapFields(
        FxStruct_pick(["ClientRequestToken", "MilestoneName"]),
      ),
    },
    input: Schemas_UpgradeLensReviewInput,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_UpgradeProfileVersionInput.mapFields(
        FxStruct_pick(["WorkloadId", "ProfileArn"]),
      ),
      payload: Schemas_UpgradeProfileVersionInput.mapFields(
        FxStruct_pick(["ClientRequestToken", "MilestoneName"]),
      ),
    },
    input: Schemas_UpgradeProfileVersionInput,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_UpgradeReviewTemplateLensReviewInput.mapFields(
        FxStruct_pick(["TemplateArn", "LensAlias"]),
      ),
      payload: Schemas_UpgradeReviewTemplateLensReviewInput.mapFields(
        FxStruct_pick(["ClientRequestToken"]),
      ),
    },
    input: Schemas_UpgradeReviewTemplateLensReviewInput,
    output: HttpApiSchema_Empty(200),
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
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(associateLensesOperation()),
  );

/** Associate a profile with a workload. Success means AWS accepted the request. */
export const makeAssociateProfiles = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(associateProfilesOperation()),
  );

/** Creates a context associated with an optimization profile. Contexts provide application and environment information used during recommendation generation. */
export const makeCreateAgentContext = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(createAgentContextOperation()),
  );

/** Creates an optimization goal associated with a profile. Goals define specific targets and objectives for the optimization process. */
export const makeCreateAgentGoal = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(createAgentGoalOperation()),
  );

/** Creates an optimization profile that defines the scope and configuration for generating recommendations. A profile specifies the execution role, target pillars, and aggregation settings for analyzing your Amazon Web Services resources. */
export const makeCreateAgentProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(createAgentProfileOperation()),
  );

/** Create a lens share. */
export const makeCreateLensShare = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(createLensShareOperation()),
  );

/** Create a new lens version. */
export const makeCreateLensVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(createLensVersionOperation()),
  );

/** Create a milestone for an existing workload. */
export const makeCreateMilestone = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(createMilestoneOperation()),
  );

/** Create a profile. */
export const makeCreateProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(createProfileOperation()),
  );

/** Create a profile share. */
export const makeCreateProfileShare = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(createProfileShareOperation()),
  );

/** Create a review template. */
export const makeCreateReviewTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(createReviewTemplateOperation()),
  );

/** Create a review template share. */
export const makeCreateTemplateShare = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(createTemplateShareOperation()),
  );

/** Create a new workload. */
export const makeCreateWorkload = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(createWorkloadOperation()),
  );

/** Create a workload share. */
export const makeCreateWorkloadShare = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(createWorkloadShareOperation()),
  );

/** Deletes a context associated with a profile. Success means AWS accepted the request. */
export const makeDeleteAgentContext = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(deleteAgentContextOperation()),
  );

/** Deletes an optimization goal from a profile. Success means AWS accepted the request. */
export const makeDeleteAgentGoal = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(deleteAgentGoalOperation()),
  );

/** Deletes an optimization profile and its associated configuration. This action cannot be undone. Success means AWS accepted the request. */
export const makeDeleteAgentProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(deleteAgentProfileOperation()),
  );

/** Delete an existing lens. Success means AWS accepted the request. */
export const makeDeleteLens = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(deleteLensOperation()),
  );

/** Delete a lens share. Success means AWS accepted the request. */
export const makeDeleteLensShare = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(deleteLensShareOperation()),
  );

/** Delete a profile. Success means AWS accepted the request. */
export const makeDeleteProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(deleteProfileOperation()),
  );

/** Delete a profile share. Success means AWS accepted the request. */
export const makeDeleteProfileShare = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(deleteProfileShareOperation()),
  );

/** Delete a review template. Success means AWS accepted the request. */
export const makeDeleteReviewTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(deleteReviewTemplateOperation()),
  );

/** Delete a review template share. Success means AWS accepted the request. */
export const makeDeleteTemplateShare = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(deleteTemplateShareOperation()),
  );

/** Delete an existing workload. Success means AWS accepted the request. */
export const makeDeleteWorkload = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(deleteWorkloadOperation()),
  );

/** Delete a workload share. Success means AWS accepted the request. */
export const makeDeleteWorkloadShare = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(deleteWorkloadShareOperation()),
  );

/** Disassociate a lens from a workload. Success means AWS accepted the request. */
export const makeDisassociateLenses = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(disassociateLensesOperation()),
  );

/** Disassociate a profile from a workload. Success means AWS accepted the request. */
export const makeDisassociateProfiles = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(disassociateProfilesOperation()),
  );

/** Export an existing lens. */
export const makeExportLens = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(exportLensOperation()),
  );

/** Retrieves detailed information about a specific context associated with a profile. */
export const makeGetAgentContext = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(getAgentContextOperation()),
  );

/** Retrieves detailed information about a specific optimization goal. */
export const makeGetAgentGoal = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(getAgentGoalOperation()),
  );

/** Retrieves detailed information about an optimization profile, including its configuration and metadata. */
export const makeGetAgentProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(getAgentProfileOperation()),
  );

/** Retrieves detailed information about a specific optimization recommendation, including its impact analysis, content, and implementation guidance. */
export const makeGetAgentRecommendation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(
      getAgentRecommendationOperation(),
    ),
  );

/** Retrieves information about a recommendation generation process, including its status, progress, and results. Recommendation generation is asynchronous: poll this operation until status reaches a terminal value of COMPLETED (results are ready) or ERROR (see errorDetails). Intermediate values are QUEUED and IN_PROGRESS. */
export const makeGetAgentRecommendationGeneration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(
      getAgentRecommendationGenerationOperation(),
    ),
  );

/** Get the answer to a specific question in a workload review. */
export const makeGetAnswer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(getAnswerOperation()),
  );

/** Get a consolidated report of your workloads. This call returns one page. Use getConsolidatedReportPages to read subsequent pages. */
export const makeGetConsolidatedReport = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(getConsolidatedReportOperation()),
  );

/** Global settings for all workloads. */
export const makeGetGlobalSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(getGlobalSettingsOperation()),
  );

/** Get an existing lens. */
export const makeGetLens = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(getLensOperation()),
  );

/** Get lens review. */
export const makeGetLensReview = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(getLensReviewOperation()),
  );

/** Get lens review report. */
export const makeGetLensReviewReport = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(getLensReviewReportOperation()),
  );

/** Get lens version differences. */
export const makeGetLensVersionDifference = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(
      getLensVersionDifferenceOperation(),
    ),
  );

/** Get a milestone for an existing workload. */
export const makeGetMilestone = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(getMilestoneOperation()),
  );

/** Get profile information. */
export const makeGetProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(getProfileOperation()),
  );

/** Get profile template. */
export const makeGetProfileTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(getProfileTemplateOperation()),
  );

/** Get review template. */
export const makeGetReviewTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(getReviewTemplateOperation()),
  );

/** Get review template answer. */
export const makeGetReviewTemplateAnswer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(
      getReviewTemplateAnswerOperation(),
    ),
  );

/** Get a lens review associated with a review template. */
export const makeGetReviewTemplateLensReview = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(
      getReviewTemplateLensReviewOperation(),
    ),
  );

/** Get an existing workload. */
export const makeGetWorkload = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(getWorkloadOperation()),
  );

/** Import a new custom lens or update an existing custom lens. */
export const makeImportLens = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(importLensOperation()),
  );

/** Lists contexts associated with a profile. This call returns one page. Use listAgentContextsPages to read subsequent pages. */
export const makeListAgentContexts = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(listAgentContextsOperation()),
  );

/** Lists optimization goals associated with a specified profile. Goals define specific targets and objectives for the optimization process. This call returns one page. Use listAgentGoalsPages to read subsequent pages. */
export const makeListAgentGoals = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(listAgentGoalsOperation()),
  );

/** Lists optimization profiles in your account. Profiles define the scope and configuration for generating optimization recommendations. This call returns one page. Use listAgentProfilesPages to read subsequent pages. */
export const makeListAgentProfiles = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(listAgentProfilesOperation()),
  );

/** Lists recommendation generation processes for a specified profile. This call returns one page. Use listAgentRecommendationGenerationsPages to read subsequent pages. */
export const makeListAgentRecommendationGenerations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(
      listAgentRecommendationGenerationsOperation(),
    ),
  );

/** Lists recommendation items for a specific recommendation. Recommendation items provide detailed information about individual optimization opportunities. This call returns one page. Use listAgentRecommendationItemsPages to read subsequent pages. */
export const makeListAgentRecommendationItems = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(
      listAgentRecommendationItemsOperation(),
    ),
  );

/** Lists active optimization recommendations for a specified profile with optional filtering by state. This call returns one page. Use listAgentRecommendationsPages to read subsequent pages. */
export const makeListAgentRecommendations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(
      listAgentRecommendationsOperation(),
    ),
  );

/** List of answers for a particular workload and lens. This call returns one page. Use listAnswersPages to read subsequent pages. */
export const makeListAnswers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(listAnswersOperation()),
  );

/** List of Trusted Advisor check details by account related to the workload. This call returns one page. Use listCheckDetailsPages to read subsequent pages. */
export const makeListCheckDetails = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(listCheckDetailsOperation()),
  );

/** List of Trusted Advisor checks summarized for all accounts related to the workload. This call returns one page. Use listCheckSummariesPages to read subsequent pages. */
export const makeListCheckSummaries = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(listCheckSummariesOperation()),
  );

/** List the improvements of a particular lens review. This call returns one page. Use listLensReviewImprovementsPages to read subsequent pages. */
export const makeListLensReviewImprovements = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(
      listLensReviewImprovementsOperation(),
    ),
  );

/** List lens reviews for a particular workload. This call returns one page. Use listLensReviewsPages to read subsequent pages. */
export const makeListLensReviews = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(listLensReviewsOperation()),
  );

/** List the lens shares associated with the lens. This call returns one page. Use listLensSharesPages to read subsequent pages. */
export const makeListLensShares = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(listLensSharesOperation()),
  );

/** List the available lenses. This call returns one page. Use listLensesPages to read subsequent pages. */
export const makeListLenses = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(listLensesOperation()),
  );

/** List all milestones for an existing workload. This call returns one page. Use listMilestonesPages to read subsequent pages. */
export const makeListMilestones = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(listMilestonesOperation()),
  );

/** List lens notifications. This call returns one page. Use listNotificationsPages to read subsequent pages. */
export const makeListNotifications = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(listNotificationsOperation()),
  );

/** List profile notifications. This call returns one page. Use listProfileNotificationsPages to read subsequent pages. */
export const makeListProfileNotifications = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(
      listProfileNotificationsOperation(),
    ),
  );

/** List profile shares. This call returns one page. Use listProfileSharesPages to read subsequent pages. */
export const makeListProfileShares = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(listProfileSharesOperation()),
  );

/** List profiles. This call returns one page. Use listProfilesPages to read subsequent pages. */
export const makeListProfiles = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(listProfilesOperation()),
  );

/** List the answers of a review template. This call returns one page. Use listReviewTemplateAnswersPages to read subsequent pages. */
export const makeListReviewTemplateAnswers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(
      listReviewTemplateAnswersOperation(),
    ),
  );

/** List review templates. This call returns one page. Use listReviewTemplatesPages to read subsequent pages. */
export const makeListReviewTemplates = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(listReviewTemplatesOperation()),
  );

/** List the share invitations. This call returns one page. Use listShareInvitationsPages to read subsequent pages. */
export const makeListShareInvitations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(listShareInvitationsOperation()),
  );

/** List the tags for a resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(listTagsForResourceOperation()),
  );

/** List review template shares. This call returns one page. Use listTemplateSharesPages to read subsequent pages. */
export const makeListTemplateShares = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(listTemplateSharesOperation()),
  );

/** List the workload shares associated with the workload. This call returns one page. Use listWorkloadSharesPages to read subsequent pages. */
export const makeListWorkloadShares = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(listWorkloadSharesOperation()),
  );

/** Paginated list of workloads. This call returns one page. Use listWorkloadsPages to read subsequent pages. */
export const makeListWorkloads = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(listWorkloadsOperation()),
  );

/** Submits user feedback on a recommendation to help improve future optimization suggestions and track implementation outcomes. Success means AWS accepted the request. */
export const makePutAgentRecommendationFeedback = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(
      putAgentRecommendationFeedbackOperation(),
    ),
  );

/** Initiates a new recommendation generation process for the specified optimization profile. This asynchronous operation analyzes your Amazon Web Services resources and generates optimization recommendations based on the configured pillars and scope. Use GetAgentRecommendationGeneration to check status. */
export const makeStartAgentRecommendationGeneration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(
      startAgentRecommendationGenerationOperation(),
    ),
  );

/** Adds one or more tags to the specified resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(tagResourceOperation()),
  );

/** Deletes specified tags from a resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(untagResourceOperation()),
  );

/** Updates an existing context associated with a profile. */
export const makeUpdateAgentContext = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(updateAgentContextOperation()),
  );

/** Updates the pillars and title of an existing goal associated with a profile. */
export const makeUpdateAgentGoal = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(updateAgentGoalOperation()),
  );

/** Updates an existing optimization profile's configuration, including its pillars, execution role, and aggregation settings. */
export const makeUpdateAgentProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(updateAgentProfileOperation()),
  );

/** Updates the status of a recommendation to track its progress through the implementation lifecycle. Success means AWS accepted the request. */
export const makeUpdateAgentRecommendationStatus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(
      updateAgentRecommendationStatusOperation(),
    ),
  );

/** Update the answer to a specific question in a workload review. */
export const makeUpdateAnswer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(updateAnswerOperation()),
  );

/** Update whether the Amazon Web Services account is opted into organization sharing and discovery integration features. Success means AWS accepted the request. */
export const makeUpdateGlobalSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(updateGlobalSettingsOperation()),
  );

/** Update integration features. Success means AWS accepted the request. */
export const makeUpdateIntegration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(updateIntegrationOperation()),
  );

/** Update lens review for a particular workload. */
export const makeUpdateLensReview = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(updateLensReviewOperation()),
  );

/** Update a profile. */
export const makeUpdateProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(updateProfileOperation()),
  );

/** Update a review template. */
export const makeUpdateReviewTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(updateReviewTemplateOperation()),
  );

/** Update a review template answer. */
export const makeUpdateReviewTemplateAnswer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(
      updateReviewTemplateAnswerOperation(),
    ),
  );

/** Update a lens review associated with a review template. */
export const makeUpdateReviewTemplateLensReview = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(
      updateReviewTemplateLensReviewOperation(),
    ),
  );

/** Update a workload or custom lens share invitation. */
export const makeUpdateShareInvitation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(updateShareInvitationOperation()),
  );

/** Update an existing workload. */
export const makeUpdateWorkload = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(updateWorkloadOperation()),
  );

/** Update a workload share. */
export const makeUpdateWorkloadShare = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(updateWorkloadShareOperation()),
  );

/** Upgrade lens review for a particular workload. Success means AWS accepted the request. */
export const makeUpgradeLensReview = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(upgradeLensReviewOperation()),
  );

/** Upgrade a profile. Success means AWS accepted the request. */
export const makeUpgradeProfileVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(upgradeProfileVersionOperation()),
  );

/** Upgrade the lens review of a review template. Success means AWS accepted the request. */
export const makeUpgradeReviewTemplateLensReview = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(wellArchitectedService)(
      upgradeReviewTemplateLensReviewOperation(),
    ),
  );

/** The makeWellArchitectedClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeWellArchitectedClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(wellArchitectedService);
    const bindOperationPages = aws.bindOperationPages(wellArchitectedService);
    const getConsolidatedReportOperationDefinition =
      getConsolidatedReportOperation();
    const listAgentContextsOperationDefinition = listAgentContextsOperation();
    const listAgentGoalsOperationDefinition = listAgentGoalsOperation();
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
      /** Creates a context associated with an optimization profile. Contexts provide application and environment information used during recommendation generation. */
      createAgentContext: bindOperation(createAgentContextOperation()),
      /** Creates an optimization goal associated with a profile. Goals define specific targets and objectives for the optimization process. */
      createAgentGoal: bindOperation(createAgentGoalOperation()),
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
      /** Deletes an optimization profile and its associated configuration. This action cannot be undone. Success means AWS accepted the request. */
      deleteAgentProfile: bindOperation(deleteAgentProfileOperation()),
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
      /** Retrieves detailed information about an optimization profile, including its configuration and metadata. */
      getAgentProfile: bindOperation(getAgentProfileOperation()),
      /** Retrieves detailed information about a specific optimization recommendation, including its impact analysis, content, and implementation guidance. */
      getAgentRecommendation: bindOperation(getAgentRecommendationOperation()),
      /** Retrieves information about a recommendation generation process, including its status, progress, and results. Recommendation generation is asynchronous: poll this operation until status reaches a terminal value of COMPLETED (results are ready) or ERROR (see errorDetails). Intermediate values are QUEUED and IN_PROGRESS. */
      getAgentRecommendationGeneration: bindOperation(
        getAgentRecommendationGenerationOperation(),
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
      /** Lists optimization profiles in your account. Profiles define the scope and configuration for generating optimization recommendations. This call returns one page. Use listAgentProfilesPages to read subsequent pages. */
      listAgentProfiles: bindOperation(listAgentProfilesOperationDefinition),
      /** Lists recommendation generation processes for a specified profile. This call returns one page. Use listAgentRecommendationGenerationsPages to read subsequent pages. */
      listAgentRecommendationGenerations: bindOperation(
        listAgentRecommendationGenerationsOperationDefinition,
      ),
      /** Lists recommendation items for a specific recommendation. Recommendation items provide detailed information about individual optimization opportunities. This call returns one page. Use listAgentRecommendationItemsPages to read subsequent pages. */
      listAgentRecommendationItems: bindOperation(
        listAgentRecommendationItemsOperationDefinition,
      ),
      /** Lists active optimization recommendations for a specified profile with optional filtering by state. This call returns one page. Use listAgentRecommendationsPages to read subsequent pages. */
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
      /** Submits user feedback on a recommendation to help improve future optimization suggestions and track implementation outcomes. Success means AWS accepted the request. */
      putAgentRecommendationFeedback: bindOperation(
        putAgentRecommendationFeedbackOperation(),
      ),
      /** Initiates a new recommendation generation process for the specified optimization profile. This asynchronous operation analyzes your Amazon Web Services resources and generates optimization recommendations based on the configured pillars and scope. Use GetAgentRecommendationGeneration to check status. */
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
      /** Updates an existing optimization profile's configuration, including its pillars, execution role, and aggregation settings. */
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
