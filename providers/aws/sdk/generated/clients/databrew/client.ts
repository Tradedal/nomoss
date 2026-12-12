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
  BatchDeleteRecipeVersionRequest as Schemas_BatchDeleteRecipeVersionRequest,
  BatchDeleteRecipeVersionResponseContent as Schemas_BatchDeleteRecipeVersionResponseContent,
  ConflictException as Schemas_ConflictException,
  CreateDatasetRequest as Schemas_CreateDatasetRequest,
  CreateDatasetResponseContent as Schemas_CreateDatasetResponseContent,
  CreateProfileJobRequest as Schemas_CreateProfileJobRequest,
  CreateProfileJobResponseContent as Schemas_CreateProfileJobResponseContent,
  CreateProjectRequest as Schemas_CreateProjectRequest,
  CreateProjectResponseContent as Schemas_CreateProjectResponseContent,
  CreateRecipeJobRequest as Schemas_CreateRecipeJobRequest,
  CreateRecipeJobResponseContent as Schemas_CreateRecipeJobResponseContent,
  CreateRecipeRequest as Schemas_CreateRecipeRequest,
  CreateRecipeResponseContent as Schemas_CreateRecipeResponseContent,
  CreateRulesetRequest as Schemas_CreateRulesetRequest,
  CreateRulesetResponseContent as Schemas_CreateRulesetResponseContent,
  CreateScheduleRequest as Schemas_CreateScheduleRequest,
  CreateScheduleResponseContent as Schemas_CreateScheduleResponseContent,
  DeleteDatasetRequest as Schemas_DeleteDatasetRequest,
  DeleteDatasetResponseContent as Schemas_DeleteDatasetResponseContent,
  DeleteJobRequest as Schemas_DeleteJobRequest,
  DeleteJobResponseContent as Schemas_DeleteJobResponseContent,
  DeleteProjectRequest as Schemas_DeleteProjectRequest,
  DeleteProjectResponseContent as Schemas_DeleteProjectResponseContent,
  DeleteRecipeVersionRequest as Schemas_DeleteRecipeVersionRequest,
  DeleteRecipeVersionResponseContent as Schemas_DeleteRecipeVersionResponseContent,
  DeleteRulesetRequest as Schemas_DeleteRulesetRequest,
  DeleteRulesetResponseContent as Schemas_DeleteRulesetResponseContent,
  DeleteScheduleRequest as Schemas_DeleteScheduleRequest,
  DeleteScheduleResponseContent as Schemas_DeleteScheduleResponseContent,
  DescribeDatasetRequest as Schemas_DescribeDatasetRequest,
  DescribeDatasetResponseContent as Schemas_DescribeDatasetResponseContent,
  DescribeJobRequest as Schemas_DescribeJobRequest,
  DescribeJobResponseContent as Schemas_DescribeJobResponseContent,
  DescribeJobRunRequest as Schemas_DescribeJobRunRequest,
  DescribeJobRunResponseContent as Schemas_DescribeJobRunResponseContent,
  DescribeProjectRequest as Schemas_DescribeProjectRequest,
  DescribeProjectResponseContent as Schemas_DescribeProjectResponseContent,
  DescribeRecipeRequest as Schemas_DescribeRecipeRequest,
  DescribeRecipeResponseContent as Schemas_DescribeRecipeResponseContent,
  DescribeRulesetRequest as Schemas_DescribeRulesetRequest,
  DescribeRulesetResponseContent as Schemas_DescribeRulesetResponseContent,
  DescribeScheduleRequest as Schemas_DescribeScheduleRequest,
  DescribeScheduleResponseContent as Schemas_DescribeScheduleResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListDatasetsRequest as Schemas_ListDatasetsRequest,
  ListDatasetsResponseContent as Schemas_ListDatasetsResponseContent,
  ListJobRunsRequest as Schemas_ListJobRunsRequest,
  ListJobRunsResponseContent as Schemas_ListJobRunsResponseContent,
  ListJobsRequest as Schemas_ListJobsRequest,
  ListJobsResponseContent as Schemas_ListJobsResponseContent,
  ListProjectsRequest as Schemas_ListProjectsRequest,
  ListProjectsResponseContent as Schemas_ListProjectsResponseContent,
  ListRecipesRequest as Schemas_ListRecipesRequest,
  ListRecipesResponseContent as Schemas_ListRecipesResponseContent,
  ListRecipeVersionsRequest as Schemas_ListRecipeVersionsRequest,
  ListRecipeVersionsResponseContent as Schemas_ListRecipeVersionsResponseContent,
  ListRulesetsRequest as Schemas_ListRulesetsRequest,
  ListRulesetsResponseContent as Schemas_ListRulesetsResponseContent,
  ListSchedulesRequest as Schemas_ListSchedulesRequest,
  ListSchedulesResponseContent as Schemas_ListSchedulesResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  PublishRecipeRequest as Schemas_PublishRecipeRequest,
  PublishRecipeResponseContent as Schemas_PublishRecipeResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  SendProjectSessionActionRequest as Schemas_SendProjectSessionActionRequest,
  SendProjectSessionActionResponseContent as Schemas_SendProjectSessionActionResponseContent,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  StartJobRunRequest as Schemas_StartJobRunRequest,
  StartJobRunResponseContent as Schemas_StartJobRunResponseContent,
  StartProjectSessionRequest as Schemas_StartProjectSessionRequest,
  StartProjectSessionResponseContent as Schemas_StartProjectSessionResponseContent,
  StopJobRunRequest as Schemas_StopJobRunRequest,
  StopJobRunResponseContent as Schemas_StopJobRunResponseContent,
  TagResourceRequest as Schemas_TagResourceRequest,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateDatasetRequest as Schemas_UpdateDatasetRequest,
  UpdateDatasetResponseContent as Schemas_UpdateDatasetResponseContent,
  UpdateProfileJobRequest as Schemas_UpdateProfileJobRequest,
  UpdateProfileJobResponseContent as Schemas_UpdateProfileJobResponseContent,
  UpdateProjectRequest as Schemas_UpdateProjectRequest,
  UpdateProjectResponseContent as Schemas_UpdateProjectResponseContent,
  UpdateRecipeJobRequest as Schemas_UpdateRecipeJobRequest,
  UpdateRecipeJobResponseContent as Schemas_UpdateRecipeJobResponseContent,
  UpdateRecipeRequest as Schemas_UpdateRecipeRequest,
  UpdateRecipeResponseContent as Schemas_UpdateRecipeResponseContent,
  UpdateRulesetRequest as Schemas_UpdateRulesetRequest,
  UpdateRulesetResponseContent as Schemas_UpdateRulesetResponseContent,
  UpdateScheduleRequest as Schemas_UpdateScheduleRequest,
  UpdateScheduleResponseContent as Schemas_UpdateScheduleResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const dataBrewService: AwsServiceDefinition = {
  service: "com.amazonaws.databrew#AWSGlueDataBrew",
  version: "2017-07-25",
  protocol: "restJson1",
  signingName: "databrew",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://databrew.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://databrew.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://databrew.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://databrew.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://databrew.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://databrew.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://databrew-fips.{region}.amazonaws.com",
      },
      {
        locations: ["us-gov-west-1"],
        url: "https://databrew.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://databrew-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://databrew-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://databrew-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://databrew-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://databrew-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://databrew.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://databrew.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://databrew.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://databrew.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://databrew.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://databrew.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://databrew-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://databrew-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://databrew-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://databrew-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://databrew-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://databrew-fips.{region}.api.amazonwebservices.eu",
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

const dataBrewErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const dataBrewErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const dataBrewErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const dataBrewErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const dataBrewErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const dataBrewErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const batchDeleteRecipeVersionOperation = () =>
  ({
    name: "BatchDeleteRecipeVersion",
    method: "POST",
    path: "/recipes/:Name/batchDeleteRecipeVersion",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_BatchDeleteRecipeVersionRequest.mapFields(
        FxStruct_pick(["Name"]),
      ),
      payload: Schemas_BatchDeleteRecipeVersionRequest.mapFields(
        FxStruct_pick(["RecipeVersions"]),
      ),
    },
    input: Schemas_BatchDeleteRecipeVersionRequest,
    output: Schemas_BatchDeleteRecipeVersionResponseContent,
    errors: [
      dataBrewErrorConflictException,
      dataBrewErrorResourceNotFoundException,
      dataBrewErrorValidationException,
    ],
  }) as const;

const createDatasetOperation = () =>
  ({
    name: "CreateDataset",
    method: "POST",
    path: "/datasets",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateDatasetRequest.mapFields(
        FxStruct_pick([
          "Input",
          "Format",
          "FormatOptions",
          "PathOptions",
          "Tags",
          "Name",
        ]),
      ),
    },
    input: Schemas_CreateDatasetRequest,
    output: Schemas_CreateDatasetResponseContent,
    errors: [
      dataBrewErrorAccessDeniedException,
      dataBrewErrorConflictException,
      dataBrewErrorServiceQuotaExceededException,
      dataBrewErrorValidationException,
    ],
  }) as const;

const createProfileJobOperation = () =>
  ({
    name: "CreateProfileJob",
    method: "POST",
    path: "/profileJobs",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateProfileJobRequest.mapFields(
        FxStruct_pick([
          "MaxRetries",
          "Configuration",
          "EncryptionKeyArn",
          "LogSubscription",
          "Timeout",
          "OutputLocation",
          "RoleArn",
          "Name",
          "DatasetName",
          "ValidationConfigurations",
          "Tags",
          "JobSample",
          "EncryptionMode",
          "MaxCapacity",
        ]),
      ),
    },
    input: Schemas_CreateProfileJobRequest,
    output: Schemas_CreateProfileJobResponseContent,
    errors: [
      dataBrewErrorAccessDeniedException,
      dataBrewErrorConflictException,
      dataBrewErrorResourceNotFoundException,
      dataBrewErrorServiceQuotaExceededException,
      dataBrewErrorValidationException,
    ],
  }) as const;

const createProjectOperation = () =>
  ({
    name: "CreateProject",
    method: "POST",
    path: "/projects",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateProjectRequest.mapFields(
        FxStruct_pick([
          "RecipeName",
          "DatasetName",
          "Sample",
          "RoleArn",
          "Tags",
          "Name",
        ]),
      ),
    },
    input: Schemas_CreateProjectRequest,
    output: Schemas_CreateProjectResponseContent,
    errors: [
      dataBrewErrorConflictException,
      dataBrewErrorInternalServerException,
      dataBrewErrorServiceQuotaExceededException,
      dataBrewErrorValidationException,
    ],
  }) as const;

const createRecipeOperation = () =>
  ({
    name: "CreateRecipe",
    method: "POST",
    path: "/recipes",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateRecipeRequest.mapFields(
        FxStruct_pick(["Steps", "Description", "Tags", "Name"]),
      ),
    },
    input: Schemas_CreateRecipeRequest,
    output: Schemas_CreateRecipeResponseContent,
    errors: [
      dataBrewErrorConflictException,
      dataBrewErrorServiceQuotaExceededException,
      dataBrewErrorValidationException,
    ],
  }) as const;

const createRecipeJobOperation = () =>
  ({
    name: "CreateRecipeJob",
    method: "POST",
    path: "/recipeJobs",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateRecipeJobRequest.mapFields(
        FxStruct_pick([
          "MaxRetries",
          "ProjectName",
          "EncryptionKeyArn",
          "LogSubscription",
          "Timeout",
          "DatabaseOutputs",
          "RoleArn",
          "Name",
          "DatasetName",
          "Outputs",
          "RecipeReference",
          "Tags",
          "EncryptionMode",
          "MaxCapacity",
          "DataCatalogOutputs",
        ]),
      ),
    },
    input: Schemas_CreateRecipeJobRequest,
    output: Schemas_CreateRecipeJobResponseContent,
    errors: [
      dataBrewErrorAccessDeniedException,
      dataBrewErrorConflictException,
      dataBrewErrorResourceNotFoundException,
      dataBrewErrorServiceQuotaExceededException,
      dataBrewErrorValidationException,
    ],
  }) as const;

const createRulesetOperation = () =>
  ({
    name: "CreateRuleset",
    method: "POST",
    path: "/rulesets",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateRulesetRequest.mapFields(
        FxStruct_pick(["Description", "TargetArn", "Rules", "Tags", "Name"]),
      ),
    },
    input: Schemas_CreateRulesetRequest,
    output: Schemas_CreateRulesetResponseContent,
    errors: [
      dataBrewErrorConflictException,
      dataBrewErrorServiceQuotaExceededException,
      dataBrewErrorValidationException,
    ],
  }) as const;

const createScheduleOperation = () =>
  ({
    name: "CreateSchedule",
    method: "POST",
    path: "/schedules",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateScheduleRequest.mapFields(
        FxStruct_pick(["JobNames", "CronExpression", "Tags", "Name"]),
      ),
    },
    input: Schemas_CreateScheduleRequest,
    output: Schemas_CreateScheduleResponseContent,
    errors: [
      dataBrewErrorConflictException,
      dataBrewErrorServiceQuotaExceededException,
      dataBrewErrorValidationException,
    ],
  }) as const;

const deleteDatasetOperation = () =>
  ({
    name: "DeleteDataset",
    method: "DELETE",
    path: "/datasets/:Name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteDatasetRequest.mapFields(FxStruct_pick(["Name"])),
    },
    input: Schemas_DeleteDatasetRequest,
    output: Schemas_DeleteDatasetResponseContent,
    errors: [
      dataBrewErrorConflictException,
      dataBrewErrorResourceNotFoundException,
      dataBrewErrorValidationException,
    ],
  }) as const;

const deleteJobOperation = () =>
  ({
    name: "DeleteJob",
    method: "DELETE",
    path: "/jobs/:Name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteJobRequest.mapFields(FxStruct_pick(["Name"])),
    },
    input: Schemas_DeleteJobRequest,
    output: Schemas_DeleteJobResponseContent,
    errors: [
      dataBrewErrorConflictException,
      dataBrewErrorResourceNotFoundException,
      dataBrewErrorValidationException,
    ],
  }) as const;

const deleteProjectOperation = () =>
  ({
    name: "DeleteProject",
    method: "DELETE",
    path: "/projects/:Name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteProjectRequest.mapFields(FxStruct_pick(["Name"])),
    },
    input: Schemas_DeleteProjectRequest,
    output: Schemas_DeleteProjectResponseContent,
    errors: [
      dataBrewErrorConflictException,
      dataBrewErrorResourceNotFoundException,
      dataBrewErrorValidationException,
    ],
  }) as const;

const deleteRecipeVersionOperation = () =>
  ({
    name: "DeleteRecipeVersion",
    method: "DELETE",
    path: "/recipes/:Name/recipeVersion/:RecipeVersion",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteRecipeVersionRequest.mapFields(
        FxStruct_pick(["RecipeVersion", "Name"]),
      ),
    },
    input: Schemas_DeleteRecipeVersionRequest,
    output: Schemas_DeleteRecipeVersionResponseContent,
    errors: [
      dataBrewErrorConflictException,
      dataBrewErrorResourceNotFoundException,
      dataBrewErrorValidationException,
    ],
  }) as const;

const deleteRulesetOperation = () =>
  ({
    name: "DeleteRuleset",
    method: "DELETE",
    path: "/rulesets/:Name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteRulesetRequest.mapFields(FxStruct_pick(["Name"])),
    },
    input: Schemas_DeleteRulesetRequest,
    output: Schemas_DeleteRulesetResponseContent,
    errors: [
      dataBrewErrorConflictException,
      dataBrewErrorResourceNotFoundException,
      dataBrewErrorValidationException,
    ],
  }) as const;

const deleteScheduleOperation = () =>
  ({
    name: "DeleteSchedule",
    method: "DELETE",
    path: "/schedules/:Name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteScheduleRequest.mapFields(FxStruct_pick(["Name"])),
    },
    input: Schemas_DeleteScheduleRequest,
    output: Schemas_DeleteScheduleResponseContent,
    errors: [
      dataBrewErrorResourceNotFoundException,
      dataBrewErrorValidationException,
    ],
  }) as const;

const describeDatasetOperation = () =>
  ({
    name: "DescribeDataset",
    method: "GET",
    path: "/datasets/:Name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeDatasetRequest.mapFields(FxStruct_pick(["Name"])),
    },
    input: Schemas_DescribeDatasetRequest,
    output: Schemas_DescribeDatasetResponseContent,
    errors: [
      dataBrewErrorResourceNotFoundException,
      dataBrewErrorValidationException,
    ],
  }) as const;

const describeJobOperation = () =>
  ({
    name: "DescribeJob",
    method: "GET",
    path: "/jobs/:Name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeJobRequest.mapFields(FxStruct_pick(["Name"])),
    },
    input: Schemas_DescribeJobRequest,
    output: Schemas_DescribeJobResponseContent,
    errors: [
      dataBrewErrorResourceNotFoundException,
      dataBrewErrorValidationException,
    ],
  }) as const;

const describeJobRunOperation = () =>
  ({
    name: "DescribeJobRun",
    method: "GET",
    path: "/jobs/:Name/jobRun/:RunId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeJobRunRequest.mapFields(
        FxStruct_pick(["RunId", "Name"]),
      ),
    },
    input: Schemas_DescribeJobRunRequest,
    output: Schemas_DescribeJobRunResponseContent,
    errors: [
      dataBrewErrorResourceNotFoundException,
      dataBrewErrorValidationException,
    ],
  }) as const;

const describeProjectOperation = () =>
  ({
    name: "DescribeProject",
    method: "GET",
    path: "/projects/:Name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeProjectRequest.mapFields(FxStruct_pick(["Name"])),
    },
    input: Schemas_DescribeProjectRequest,
    output: Schemas_DescribeProjectResponseContent,
    errors: [
      dataBrewErrorResourceNotFoundException,
      dataBrewErrorValidationException,
    ],
  }) as const;

const describeRecipeOperation = () =>
  ({
    name: "DescribeRecipe",
    method: "GET",
    path: "/recipes/:Name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeRecipeRequest.mapFields(FxStruct_pick(["Name"])),
      query: Schemas_DescribeRecipeRequest.mapFields(
        FxStruct_pick(["RecipeVersion"]),
      ).pipe(
        FxSchema_encodeKeys({
          RecipeVersion: "recipeVersion",
        }),
      ),
    },
    input: Schemas_DescribeRecipeRequest,
    output: Schemas_DescribeRecipeResponseContent,
    errors: [
      dataBrewErrorResourceNotFoundException,
      dataBrewErrorValidationException,
    ],
  }) as const;

const describeRulesetOperation = () =>
  ({
    name: "DescribeRuleset",
    method: "GET",
    path: "/rulesets/:Name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeRulesetRequest.mapFields(FxStruct_pick(["Name"])),
    },
    input: Schemas_DescribeRulesetRequest,
    output: Schemas_DescribeRulesetResponseContent,
    errors: [
      dataBrewErrorResourceNotFoundException,
      dataBrewErrorValidationException,
    ],
  }) as const;

const describeScheduleOperation = () =>
  ({
    name: "DescribeSchedule",
    method: "GET",
    path: "/schedules/:Name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeScheduleRequest.mapFields(
        FxStruct_pick(["Name"]),
      ),
    },
    input: Schemas_DescribeScheduleRequest,
    output: Schemas_DescribeScheduleResponseContent,
    errors: [
      dataBrewErrorResourceNotFoundException,
      dataBrewErrorValidationException,
    ],
  }) as const;

const listDatasetsOperation = () =>
  ({
    name: "ListDatasets",
    method: "GET",
    path: "/datasets",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListDatasetsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListDatasetsRequest,
    output: Schemas_ListDatasetsResponseContent,
    errors: [dataBrewErrorValidationException],
  }) as const;

const listJobRunsOperation = () =>
  ({
    name: "ListJobRuns",
    method: "GET",
    path: "/jobs/:Name/jobRuns",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListJobRunsRequest.mapFields(FxStruct_pick(["Name"])),
      query: Schemas_ListJobRunsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListJobRunsRequest,
    output: Schemas_ListJobRunsResponseContent,
    errors: [
      dataBrewErrorResourceNotFoundException,
      dataBrewErrorValidationException,
    ],
  }) as const;

const listJobsOperation = () =>
  ({
    name: "ListJobs",
    method: "GET",
    path: "/jobs",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListJobsRequest.mapFields(
        FxStruct_pick([
          "NextToken",
          "ProjectName",
          "DatasetName",
          "MaxResults",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          ProjectName: "projectName",
          DatasetName: "datasetName",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListJobsRequest,
    output: Schemas_ListJobsResponseContent,
    errors: [dataBrewErrorValidationException],
  }) as const;

const listProjectsOperation = () =>
  ({
    name: "ListProjects",
    method: "GET",
    path: "/projects",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListProjectsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListProjectsRequest,
    output: Schemas_ListProjectsResponseContent,
    errors: [dataBrewErrorValidationException],
  }) as const;

const listRecipeVersionsOperation = () =>
  ({
    name: "ListRecipeVersions",
    method: "GET",
    path: "/recipeVersions",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListRecipeVersionsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults", "Name"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
          Name: "name",
        }),
      ),
    },
    input: Schemas_ListRecipeVersionsRequest,
    output: Schemas_ListRecipeVersionsResponseContent,
    errors: [dataBrewErrorValidationException],
  }) as const;

const listRecipesOperation = () =>
  ({
    name: "ListRecipes",
    method: "GET",
    path: "/recipes",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListRecipesRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults", "RecipeVersion"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
          RecipeVersion: "recipeVersion",
        }),
      ),
    },
    input: Schemas_ListRecipesRequest,
    output: Schemas_ListRecipesResponseContent,
    errors: [dataBrewErrorValidationException],
  }) as const;

const listRulesetsOperation = () =>
  ({
    name: "ListRulesets",
    method: "GET",
    path: "/rulesets",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListRulesetsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults", "TargetArn"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
          TargetArn: "targetArn",
        }),
      ),
    },
    input: Schemas_ListRulesetsRequest,
    output: Schemas_ListRulesetsResponseContent,
    errors: [
      dataBrewErrorResourceNotFoundException,
      dataBrewErrorValidationException,
    ],
  }) as const;

const listSchedulesOperation = () =>
  ({
    name: "ListSchedules",
    method: "GET",
    path: "/schedules",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListSchedulesRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults", "JobName"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
          JobName: "jobName",
        }),
      ),
    },
    input: Schemas_ListSchedulesRequest,
    output: Schemas_ListSchedulesResponseContent,
    errors: [dataBrewErrorValidationException],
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
      dataBrewErrorInternalServerException,
      dataBrewErrorResourceNotFoundException,
      dataBrewErrorValidationException,
    ],
  }) as const;

const publishRecipeOperation = () =>
  ({
    name: "PublishRecipe",
    method: "POST",
    path: "/recipes/:Name/publishRecipe",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PublishRecipeRequest.mapFields(FxStruct_pick(["Name"])),
      payload: Schemas_PublishRecipeRequest.mapFields(
        FxStruct_pick(["Description"]),
      ),
    },
    input: Schemas_PublishRecipeRequest,
    output: Schemas_PublishRecipeResponseContent,
    errors: [
      dataBrewErrorResourceNotFoundException,
      dataBrewErrorServiceQuotaExceededException,
      dataBrewErrorValidationException,
    ],
  }) as const;

const sendProjectSessionActionOperation = () =>
  ({
    name: "SendProjectSessionAction",
    method: "PUT",
    path: "/projects/:Name/sendProjectSessionAction",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_SendProjectSessionActionRequest.mapFields(
        FxStruct_pick(["Name"]),
      ),
      payload: Schemas_SendProjectSessionActionRequest.mapFields(
        FxStruct_pick([
          "StepIndex",
          "RecipeStep",
          "ViewFrame",
          "Preview",
          "ClientSessionId",
        ]),
      ),
    },
    input: Schemas_SendProjectSessionActionRequest,
    output: Schemas_SendProjectSessionActionResponseContent,
    errors: [
      dataBrewErrorConflictException,
      dataBrewErrorResourceNotFoundException,
      dataBrewErrorValidationException,
    ],
  }) as const;

const startJobRunOperation = () =>
  ({
    name: "StartJobRun",
    method: "POST",
    path: "/jobs/:Name/startJobRun",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StartJobRunRequest.mapFields(FxStruct_pick(["Name"])),
    },
    input: Schemas_StartJobRunRequest,
    output: Schemas_StartJobRunResponseContent,
    errors: [
      dataBrewErrorConflictException,
      dataBrewErrorResourceNotFoundException,
      dataBrewErrorServiceQuotaExceededException,
      dataBrewErrorValidationException,
    ],
  }) as const;

const startProjectSessionOperation = () =>
  ({
    name: "StartProjectSession",
    method: "PUT",
    path: "/projects/:Name/startProjectSession",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StartProjectSessionRequest.mapFields(
        FxStruct_pick(["Name"]),
      ),
      payload: Schemas_StartProjectSessionRequest.mapFields(
        FxStruct_pick(["AssumeControl"]),
      ),
    },
    input: Schemas_StartProjectSessionRequest,
    output: Schemas_StartProjectSessionResponseContent,
    errors: [
      dataBrewErrorConflictException,
      dataBrewErrorResourceNotFoundException,
      dataBrewErrorServiceQuotaExceededException,
      dataBrewErrorValidationException,
    ],
  }) as const;

const stopJobRunOperation = () =>
  ({
    name: "StopJobRun",
    method: "POST",
    path: "/jobs/:Name/jobRun/:RunId/stopJobRun",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StopJobRunRequest.mapFields(
        FxStruct_pick(["RunId", "Name"]),
      ),
    },
    input: Schemas_StopJobRunRequest,
    output: Schemas_StopJobRunResponseContent,
    errors: [
      dataBrewErrorResourceNotFoundException,
      dataBrewErrorValidationException,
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
      dataBrewErrorInternalServerException,
      dataBrewErrorResourceNotFoundException,
      dataBrewErrorValidationException,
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
      dataBrewErrorInternalServerException,
      dataBrewErrorResourceNotFoundException,
      dataBrewErrorValidationException,
    ],
  }) as const;

const updateDatasetOperation = () =>
  ({
    name: "UpdateDataset",
    method: "PUT",
    path: "/datasets/:Name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateDatasetRequest.mapFields(FxStruct_pick(["Name"])),
      payload: Schemas_UpdateDatasetRequest.mapFields(
        FxStruct_pick(["Input", "Format", "FormatOptions", "PathOptions"]),
      ),
    },
    input: Schemas_UpdateDatasetRequest,
    output: Schemas_UpdateDatasetResponseContent,
    errors: [
      dataBrewErrorAccessDeniedException,
      dataBrewErrorResourceNotFoundException,
      dataBrewErrorValidationException,
    ],
  }) as const;

const updateProfileJobOperation = () =>
  ({
    name: "UpdateProfileJob",
    method: "PUT",
    path: "/profileJobs/:Name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateProfileJobRequest.mapFields(
        FxStruct_pick(["Name"]),
      ),
      payload: Schemas_UpdateProfileJobRequest.mapFields(
        FxStruct_pick([
          "MaxRetries",
          "Configuration",
          "EncryptionKeyArn",
          "LogSubscription",
          "Timeout",
          "ValidationConfigurations",
          "OutputLocation",
          "RoleArn",
          "JobSample",
          "EncryptionMode",
          "MaxCapacity",
        ]),
      ),
    },
    input: Schemas_UpdateProfileJobRequest,
    output: Schemas_UpdateProfileJobResponseContent,
    errors: [
      dataBrewErrorAccessDeniedException,
      dataBrewErrorResourceNotFoundException,
      dataBrewErrorValidationException,
    ],
  }) as const;

const updateProjectOperation = () =>
  ({
    name: "UpdateProject",
    method: "PUT",
    path: "/projects/:Name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateProjectRequest.mapFields(FxStruct_pick(["Name"])),
      payload: Schemas_UpdateProjectRequest.mapFields(
        FxStruct_pick(["Sample", "RoleArn"]),
      ),
    },
    input: Schemas_UpdateProjectRequest,
    output: Schemas_UpdateProjectResponseContent,
    errors: [
      dataBrewErrorResourceNotFoundException,
      dataBrewErrorValidationException,
    ],
  }) as const;

const updateRecipeOperation = () =>
  ({
    name: "UpdateRecipe",
    method: "PUT",
    path: "/recipes/:Name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateRecipeRequest.mapFields(FxStruct_pick(["Name"])),
      payload: Schemas_UpdateRecipeRequest.mapFields(
        FxStruct_pick(["Steps", "Description"]),
      ),
    },
    input: Schemas_UpdateRecipeRequest,
    output: Schemas_UpdateRecipeResponseContent,
    errors: [
      dataBrewErrorResourceNotFoundException,
      dataBrewErrorValidationException,
    ],
  }) as const;

const updateRecipeJobOperation = () =>
  ({
    name: "UpdateRecipeJob",
    method: "PUT",
    path: "/recipeJobs/:Name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateRecipeJobRequest.mapFields(FxStruct_pick(["Name"])),
      payload: Schemas_UpdateRecipeJobRequest.mapFields(
        FxStruct_pick([
          "MaxRetries",
          "EncryptionKeyArn",
          "LogSubscription",
          "Timeout",
          "Outputs",
          "DatabaseOutputs",
          "RoleArn",
          "EncryptionMode",
          "MaxCapacity",
          "DataCatalogOutputs",
        ]),
      ),
    },
    input: Schemas_UpdateRecipeJobRequest,
    output: Schemas_UpdateRecipeJobResponseContent,
    errors: [
      dataBrewErrorAccessDeniedException,
      dataBrewErrorResourceNotFoundException,
      dataBrewErrorValidationException,
    ],
  }) as const;

const updateRulesetOperation = () =>
  ({
    name: "UpdateRuleset",
    method: "PUT",
    path: "/rulesets/:Name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateRulesetRequest.mapFields(FxStruct_pick(["Name"])),
      payload: Schemas_UpdateRulesetRequest.mapFields(
        FxStruct_pick(["Description", "Rules"]),
      ),
    },
    input: Schemas_UpdateRulesetRequest,
    output: Schemas_UpdateRulesetResponseContent,
    errors: [
      dataBrewErrorResourceNotFoundException,
      dataBrewErrorValidationException,
    ],
  }) as const;

const updateScheduleOperation = () =>
  ({
    name: "UpdateSchedule",
    method: "PUT",
    path: "/schedules/:Name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateScheduleRequest.mapFields(FxStruct_pick(["Name"])),
      payload: Schemas_UpdateScheduleRequest.mapFields(
        FxStruct_pick(["JobNames", "CronExpression"]),
      ),
    },
    input: Schemas_UpdateScheduleRequest,
    output: Schemas_UpdateScheduleResponseContent,
    errors: [
      dataBrewErrorResourceNotFoundException,
      dataBrewErrorServiceQuotaExceededException,
      dataBrewErrorValidationException,
    ],
  }) as const;

/** Deletes one or more versions of a recipe at a time. */
export const makeBatchDeleteRecipeVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataBrewService)(batchDeleteRecipeVersionOperation()),
  );

/** Creates a new DataBrew dataset. */
export const makeCreateDataset = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataBrewService)(createDatasetOperation()),
  );

/** Creates a new job to analyze a dataset and create its data profile. */
export const makeCreateProfileJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataBrewService)(createProfileJobOperation()),
  );

/** Creates a new DataBrew project. */
export const makeCreateProject = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataBrewService)(createProjectOperation()),
  );

/** Creates a new DataBrew recipe. */
export const makeCreateRecipe = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataBrewService)(createRecipeOperation()),
  );

/** Creates a new job to transform input data, using steps defined in an existing Glue DataBrew recipe */
export const makeCreateRecipeJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataBrewService)(createRecipeJobOperation()),
  );

/** Creates a new ruleset that can be used in a profile job to validate the data quality of a dataset. */
export const makeCreateRuleset = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataBrewService)(createRulesetOperation()),
  );

/** Creates a new schedule for one or more DataBrew jobs. Jobs can be run at a specific date and time, or at regular intervals. */
export const makeCreateSchedule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataBrewService)(createScheduleOperation()),
  );

/** Deletes a dataset from DataBrew. */
export const makeDeleteDataset = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataBrewService)(deleteDatasetOperation()),
  );

/** Deletes the specified DataBrew job. */
export const makeDeleteJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataBrewService)(deleteJobOperation()),
  );

/** Deletes an existing DataBrew project. */
export const makeDeleteProject = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataBrewService)(deleteProjectOperation()),
  );

/** Deletes a single version of a DataBrew recipe. */
export const makeDeleteRecipeVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataBrewService)(deleteRecipeVersionOperation()),
  );

/** Deletes a ruleset. */
export const makeDeleteRuleset = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataBrewService)(deleteRulesetOperation()),
  );

/** Deletes the specified DataBrew schedule. */
export const makeDeleteSchedule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataBrewService)(deleteScheduleOperation()),
  );

/** Returns the definition of a specific DataBrew dataset. */
export const makeDescribeDataset = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataBrewService)(describeDatasetOperation()),
  );

/** Returns the definition of a specific DataBrew job. */
export const makeDescribeJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataBrewService)(describeJobOperation()),
  );

/** Represents one run of a DataBrew job. */
export const makeDescribeJobRun = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataBrewService)(describeJobRunOperation()),
  );

/** Returns the definition of a specific DataBrew project. */
export const makeDescribeProject = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataBrewService)(describeProjectOperation()),
  );

/** Returns the definition of a specific DataBrew recipe corresponding to a particular version. */
export const makeDescribeRecipe = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataBrewService)(describeRecipeOperation()),
  );

/** Retrieves detailed information about the ruleset. */
export const makeDescribeRuleset = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataBrewService)(describeRulesetOperation()),
  );

/** Returns the definition of a specific DataBrew schedule. */
export const makeDescribeSchedule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataBrewService)(describeScheduleOperation()),
  );

/** Lists all of the DataBrew datasets. This call returns one page. Use listDatasetsPages to read subsequent pages. */
export const makeListDatasets = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataBrewService)(listDatasetsOperation()),
  );

/** Lists all of the previous runs of a particular DataBrew job. This call returns one page. Use listJobRunsPages to read subsequent pages. */
export const makeListJobRuns = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataBrewService)(listJobRunsOperation()),
  );

/** Lists all of the DataBrew jobs that are defined. This call returns one page. Use listJobsPages to read subsequent pages. */
export const makeListJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataBrewService)(listJobsOperation()),
  );

/** Lists all of the DataBrew projects that are defined. This call returns one page. Use listProjectsPages to read subsequent pages. */
export const makeListProjects = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataBrewService)(listProjectsOperation()),
  );

/** Lists the versions of a particular DataBrew recipe, except for LATEST_WORKING. This call returns one page. Use listRecipeVersionsPages to read subsequent pages. */
export const makeListRecipeVersions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataBrewService)(listRecipeVersionsOperation()),
  );

/** Lists all of the DataBrew recipes that are defined. This call returns one page. Use listRecipesPages to read subsequent pages. */
export const makeListRecipes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataBrewService)(listRecipesOperation()),
  );

/** List all rulesets available in the current account or rulesets associated with a specific resource (dataset). This call returns one page. Use listRulesetsPages to read subsequent pages. */
export const makeListRulesets = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataBrewService)(listRulesetsOperation()),
  );

/** Lists the DataBrew schedules that are defined. This call returns one page. Use listSchedulesPages to read subsequent pages. */
export const makeListSchedules = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataBrewService)(listSchedulesOperation()),
  );

/** Lists all the tags for a DataBrew resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataBrewService)(listTagsForResourceOperation()),
  );

/** Publishes a new version of a DataBrew recipe. */
export const makePublishRecipe = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataBrewService)(publishRecipeOperation()),
  );

/** Performs a recipe step within an interactive DataBrew session that's currently open. */
export const makeSendProjectSessionAction = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataBrewService)(sendProjectSessionActionOperation()),
  );

/** Runs a DataBrew job. */
export const makeStartJobRun = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataBrewService)(startJobRunOperation()),
  );

/** Creates an interactive session, enabling you to manipulate data in a DataBrew project. */
export const makeStartProjectSession = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataBrewService)(startProjectSessionOperation()),
  );

/** Stops a particular run of a job. */
export const makeStopJobRun = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataBrewService)(stopJobRunOperation()),
  );

/** Adds metadata tags to a DataBrew resource, such as a dataset, project, recipe, job, or schedule. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataBrewService)(tagResourceOperation()),
  );

/** Removes metadata tags from a DataBrew resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataBrewService)(untagResourceOperation()),
  );

/** Modifies the definition of an existing DataBrew dataset. */
export const makeUpdateDataset = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataBrewService)(updateDatasetOperation()),
  );

/** Modifies the definition of an existing profile job. */
export const makeUpdateProfileJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataBrewService)(updateProfileJobOperation()),
  );

/** Modifies the definition of an existing DataBrew project. */
export const makeUpdateProject = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataBrewService)(updateProjectOperation()),
  );

/** Modifies the definition of the LATEST_WORKING version of a DataBrew recipe. */
export const makeUpdateRecipe = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataBrewService)(updateRecipeOperation()),
  );

/** Modifies the definition of an existing DataBrew recipe job. */
export const makeUpdateRecipeJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataBrewService)(updateRecipeJobOperation()),
  );

/** Updates specified ruleset. */
export const makeUpdateRuleset = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataBrewService)(updateRulesetOperation()),
  );

/** Modifies the definition of an existing DataBrew schedule. */
export const makeUpdateSchedule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataBrewService)(updateScheduleOperation()),
  );

/** The makeDataBrewClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeDataBrewClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(dataBrewService);
    const bindOperationPages = aws.bindOperationPages(dataBrewService);
    const listDatasetsOperationDefinition = listDatasetsOperation();
    const listJobRunsOperationDefinition = listJobRunsOperation();
    const listJobsOperationDefinition = listJobsOperation();
    const listProjectsOperationDefinition = listProjectsOperation();
    const listRecipeVersionsOperationDefinition = listRecipeVersionsOperation();
    const listRecipesOperationDefinition = listRecipesOperation();
    const listRulesetsOperationDefinition = listRulesetsOperation();
    const listSchedulesOperationDefinition = listSchedulesOperation();
    return {
      /** Deletes one or more versions of a recipe at a time. */
      batchDeleteRecipeVersion: bindOperation(
        batchDeleteRecipeVersionOperation(),
      ),
      /** Creates a new DataBrew dataset. */
      createDataset: bindOperation(createDatasetOperation()),
      /** Creates a new job to analyze a dataset and create its data profile. */
      createProfileJob: bindOperation(createProfileJobOperation()),
      /** Creates a new DataBrew project. */
      createProject: bindOperation(createProjectOperation()),
      /** Creates a new DataBrew recipe. */
      createRecipe: bindOperation(createRecipeOperation()),
      /** Creates a new job to transform input data, using steps defined in an existing Glue DataBrew recipe */
      createRecipeJob: bindOperation(createRecipeJobOperation()),
      /** Creates a new ruleset that can be used in a profile job to validate the data quality of a dataset. */
      createRuleset: bindOperation(createRulesetOperation()),
      /** Creates a new schedule for one or more DataBrew jobs. Jobs can be run at a specific date and time, or at regular intervals. */
      createSchedule: bindOperation(createScheduleOperation()),
      /** Deletes a dataset from DataBrew. */
      deleteDataset: bindOperation(deleteDatasetOperation()),
      /** Deletes the specified DataBrew job. */
      deleteJob: bindOperation(deleteJobOperation()),
      /** Deletes an existing DataBrew project. */
      deleteProject: bindOperation(deleteProjectOperation()),
      /** Deletes a single version of a DataBrew recipe. */
      deleteRecipeVersion: bindOperation(deleteRecipeVersionOperation()),
      /** Deletes a ruleset. */
      deleteRuleset: bindOperation(deleteRulesetOperation()),
      /** Deletes the specified DataBrew schedule. */
      deleteSchedule: bindOperation(deleteScheduleOperation()),
      /** Returns the definition of a specific DataBrew dataset. */
      describeDataset: bindOperation(describeDatasetOperation()),
      /** Returns the definition of a specific DataBrew job. */
      describeJob: bindOperation(describeJobOperation()),
      /** Represents one run of a DataBrew job. */
      describeJobRun: bindOperation(describeJobRunOperation()),
      /** Returns the definition of a specific DataBrew project. */
      describeProject: bindOperation(describeProjectOperation()),
      /** Returns the definition of a specific DataBrew recipe corresponding to a particular version. */
      describeRecipe: bindOperation(describeRecipeOperation()),
      /** Retrieves detailed information about the ruleset. */
      describeRuleset: bindOperation(describeRulesetOperation()),
      /** Returns the definition of a specific DataBrew schedule. */
      describeSchedule: bindOperation(describeScheduleOperation()),
      /** Lists all of the DataBrew datasets. This call returns one page. Use listDatasetsPages to read subsequent pages. */
      listDatasets: bindOperation(listDatasetsOperationDefinition),
      /** Lists all of the previous runs of a particular DataBrew job. This call returns one page. Use listJobRunsPages to read subsequent pages. */
      listJobRuns: bindOperation(listJobRunsOperationDefinition),
      /** Lists all of the DataBrew jobs that are defined. This call returns one page. Use listJobsPages to read subsequent pages. */
      listJobs: bindOperation(listJobsOperationDefinition),
      /** Lists all of the DataBrew projects that are defined. This call returns one page. Use listProjectsPages to read subsequent pages. */
      listProjects: bindOperation(listProjectsOperationDefinition),
      /** Lists the versions of a particular DataBrew recipe, except for LATEST_WORKING. This call returns one page. Use listRecipeVersionsPages to read subsequent pages. */
      listRecipeVersions: bindOperation(listRecipeVersionsOperationDefinition),
      /** Lists all of the DataBrew recipes that are defined. This call returns one page. Use listRecipesPages to read subsequent pages. */
      listRecipes: bindOperation(listRecipesOperationDefinition),
      /** List all rulesets available in the current account or rulesets associated with a specific resource (dataset). This call returns one page. Use listRulesetsPages to read subsequent pages. */
      listRulesets: bindOperation(listRulesetsOperationDefinition),
      /** Lists the DataBrew schedules that are defined. This call returns one page. Use listSchedulesPages to read subsequent pages. */
      listSchedules: bindOperation(listSchedulesOperationDefinition),
      /** Lists all the tags for a DataBrew resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Publishes a new version of a DataBrew recipe. */
      publishRecipe: bindOperation(publishRecipeOperation()),
      /** Performs a recipe step within an interactive DataBrew session that's currently open. */
      sendProjectSessionAction: bindOperation(
        sendProjectSessionActionOperation(),
      ),
      /** Runs a DataBrew job. */
      startJobRun: bindOperation(startJobRunOperation()),
      /** Creates an interactive session, enabling you to manipulate data in a DataBrew project. */
      startProjectSession: bindOperation(startProjectSessionOperation()),
      /** Stops a particular run of a job. */
      stopJobRun: bindOperation(stopJobRunOperation()),
      /** Adds metadata tags to a DataBrew resource, such as a dataset, project, recipe, job, or schedule. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes metadata tags from a DataBrew resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Modifies the definition of an existing DataBrew dataset. */
      updateDataset: bindOperation(updateDatasetOperation()),
      /** Modifies the definition of an existing profile job. */
      updateProfileJob: bindOperation(updateProfileJobOperation()),
      /** Modifies the definition of an existing DataBrew project. */
      updateProject: bindOperation(updateProjectOperation()),
      /** Modifies the definition of the LATEST_WORKING version of a DataBrew recipe. */
      updateRecipe: bindOperation(updateRecipeOperation()),
      /** Modifies the definition of an existing DataBrew recipe job. */
      updateRecipeJob: bindOperation(updateRecipeJobOperation()),
      /** Updates specified ruleset. */
      updateRuleset: bindOperation(updateRulesetOperation()),
      /** Modifies the definition of an existing DataBrew schedule. */
      updateSchedule: bindOperation(updateScheduleOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDatasetsPages: bindOperationPages(listDatasetsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listJobRunsPages: bindOperationPages(listJobRunsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listJobsPages: bindOperationPages(listJobsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listProjectsPages: bindOperationPages(listProjectsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRecipeVersionsPages: bindOperationPages(
        listRecipeVersionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRecipesPages: bindOperationPages(listRecipesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRulesetsPages: bindOperationPages(listRulesetsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSchedulesPages: bindOperationPages(listSchedulesOperationDefinition),
    };
  },
);
