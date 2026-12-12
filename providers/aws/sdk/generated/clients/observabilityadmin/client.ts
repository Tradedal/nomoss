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
  CreateCentralizationRuleForOrganizationInput as Schemas_CreateCentralizationRuleForOrganizationInput,
  CreateCentralizationRuleForOrganizationResponseContent as Schemas_CreateCentralizationRuleForOrganizationResponseContent,
  CreateDatasetIntegrationInput as Schemas_CreateDatasetIntegrationInput,
  CreateDatasetIntegrationResponseContent as Schemas_CreateDatasetIntegrationResponseContent,
  CreateS3TableIntegrationInput as Schemas_CreateS3TableIntegrationInput,
  CreateS3TableIntegrationResponseContent as Schemas_CreateS3TableIntegrationResponseContent,
  CreateTelemetryPipelineInput as Schemas_CreateTelemetryPipelineInput,
  CreateTelemetryPipelineResponseContent as Schemas_CreateTelemetryPipelineResponseContent,
  CreateTelemetryRuleForOrganizationInput as Schemas_CreateTelemetryRuleForOrganizationInput,
  CreateTelemetryRuleForOrganizationResponseContent as Schemas_CreateTelemetryRuleForOrganizationResponseContent,
  CreateTelemetryRuleInput as Schemas_CreateTelemetryRuleInput,
  CreateTelemetryRuleResponseContent as Schemas_CreateTelemetryRuleResponseContent,
  DeleteCentralizationRuleForOrganizationInput as Schemas_DeleteCentralizationRuleForOrganizationInput,
  DeleteDatasetIntegrationInput as Schemas_DeleteDatasetIntegrationInput,
  DeleteS3TableIntegrationInput as Schemas_DeleteS3TableIntegrationInput,
  DeleteTelemetryPipelineInput as Schemas_DeleteTelemetryPipelineInput,
  DeleteTelemetryRuleForOrganizationInput as Schemas_DeleteTelemetryRuleForOrganizationInput,
  DeleteTelemetryRuleInput as Schemas_DeleteTelemetryRuleInput,
  GetCentralizationRuleForOrganizationInput as Schemas_GetCentralizationRuleForOrganizationInput,
  GetCentralizationRuleForOrganizationResponseContent as Schemas_GetCentralizationRuleForOrganizationResponseContent,
  GetDatasetIntegrationInput as Schemas_GetDatasetIntegrationInput,
  GetDatasetIntegrationResponseContent as Schemas_GetDatasetIntegrationResponseContent,
  GetS3TableIntegrationInput as Schemas_GetS3TableIntegrationInput,
  GetS3TableIntegrationResponseContent as Schemas_GetS3TableIntegrationResponseContent,
  GetTelemetryEnrichmentStatusResponseContent as Schemas_GetTelemetryEnrichmentStatusResponseContent,
  GetTelemetryEvaluationStatusForOrganizationResponseContent as Schemas_GetTelemetryEvaluationStatusForOrganizationResponseContent,
  GetTelemetryEvaluationStatusResponseContent as Schemas_GetTelemetryEvaluationStatusResponseContent,
  GetTelemetryPipelineInput as Schemas_GetTelemetryPipelineInput,
  GetTelemetryPipelineResponseContent as Schemas_GetTelemetryPipelineResponseContent,
  GetTelemetryRuleForOrganizationInput as Schemas_GetTelemetryRuleForOrganizationInput,
  GetTelemetryRuleForOrganizationResponseContent as Schemas_GetTelemetryRuleForOrganizationResponseContent,
  GetTelemetryRuleInput as Schemas_GetTelemetryRuleInput,
  GetTelemetryRuleResponseContent as Schemas_GetTelemetryRuleResponseContent,
  InternalServerException as Schemas_InternalServerException,
  InvalidStateException as Schemas_InvalidStateException,
  ListCentralizationRulesForOrganizationInput as Schemas_ListCentralizationRulesForOrganizationInput,
  ListCentralizationRulesForOrganizationResponseContent as Schemas_ListCentralizationRulesForOrganizationResponseContent,
  ListDatasetIntegrationsInput as Schemas_ListDatasetIntegrationsInput,
  ListDatasetIntegrationsResponseContent as Schemas_ListDatasetIntegrationsResponseContent,
  ListResourceTelemetryForOrganizationInput as Schemas_ListResourceTelemetryForOrganizationInput,
  ListResourceTelemetryForOrganizationResponseContent as Schemas_ListResourceTelemetryForOrganizationResponseContent,
  ListResourceTelemetryInput as Schemas_ListResourceTelemetryInput,
  ListResourceTelemetryResponseContent as Schemas_ListResourceTelemetryResponseContent,
  ListS3TableIntegrationsInput as Schemas_ListS3TableIntegrationsInput,
  ListS3TableIntegrationsResponseContent as Schemas_ListS3TableIntegrationsResponseContent,
  ListTagsForResourceInput as Schemas_ListTagsForResourceInput,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ListTelemetryPipelinesInput as Schemas_ListTelemetryPipelinesInput,
  ListTelemetryPipelinesResponseContent as Schemas_ListTelemetryPipelinesResponseContent,
  ListTelemetryRulesForOrganizationInput as Schemas_ListTelemetryRulesForOrganizationInput,
  ListTelemetryRulesForOrganizationResponseContent as Schemas_ListTelemetryRulesForOrganizationResponseContent,
  ListTelemetryRulesInput as Schemas_ListTelemetryRulesInput,
  ListTelemetryRulesResponseContent as Schemas_ListTelemetryRulesResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  StartTelemetryEnrichmentResponseContent as Schemas_StartTelemetryEnrichmentResponseContent,
  StartTelemetryEvaluationForOrganizationInput as Schemas_StartTelemetryEvaluationForOrganizationInput,
  StartTelemetryEvaluationInput as Schemas_StartTelemetryEvaluationInput,
  StopTelemetryEnrichmentResponseContent as Schemas_StopTelemetryEnrichmentResponseContent,
  TagResourceInput as Schemas_TagResourceInput,
  TestTelemetryPipelineInput as Schemas_TestTelemetryPipelineInput,
  TestTelemetryPipelineResponseContent as Schemas_TestTelemetryPipelineResponseContent,
  TooManyRequestsException as Schemas_TooManyRequestsException,
  Unit as Schemas_Unit,
  UntagResourceInput as Schemas_UntagResourceInput,
  UpdateCentralizationRuleForOrganizationInput as Schemas_UpdateCentralizationRuleForOrganizationInput,
  UpdateCentralizationRuleForOrganizationResponseContent as Schemas_UpdateCentralizationRuleForOrganizationResponseContent,
  UpdateDatasetIntegrationInput as Schemas_UpdateDatasetIntegrationInput,
  UpdateDatasetIntegrationResponseContent as Schemas_UpdateDatasetIntegrationResponseContent,
  UpdateTelemetryPipelineInput as Schemas_UpdateTelemetryPipelineInput,
  UpdateTelemetryRuleForOrganizationInput as Schemas_UpdateTelemetryRuleForOrganizationInput,
  UpdateTelemetryRuleForOrganizationResponseContent as Schemas_UpdateTelemetryRuleForOrganizationResponseContent,
  UpdateTelemetryRuleInput as Schemas_UpdateTelemetryRuleInput,
  UpdateTelemetryRuleResponseContent as Schemas_UpdateTelemetryRuleResponseContent,
  ValidateTelemetryPipelineConfigurationInput as Schemas_ValidateTelemetryPipelineConfigurationInput,
  ValidateTelemetryPipelineConfigurationResponseContent as Schemas_ValidateTelemetryPipelineConfigurationResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const observabilityAdminService: AwsServiceDefinition = {
  service: "com.amazonaws.observabilityadmin#ObservabilityAdmin",
  version: "2018-05-10",
  protocol: "restJson1",
  signingName: "observabilityadmin",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://observabilityadmin.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://observabilityadmin.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://observabilityadmin.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://observabilityadmin.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://observabilityadmin.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://observabilityadmin.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://observabilityadmin-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://observabilityadmin-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://observabilityadmin-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://observabilityadmin-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://observabilityadmin-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://observabilityadmin-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://observabilityadmin.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://observabilityadmin.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://observabilityadmin.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://observabilityadmin.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://observabilityadmin.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://observabilityadmin.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://observabilityadmin-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://observabilityadmin-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://observabilityadmin-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://observabilityadmin-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://observabilityadmin-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://observabilityadmin-fips.{region}.api.amazonwebservices.eu",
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

const observabilityAdminErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const observabilityAdminErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const observabilityAdminErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const observabilityAdminErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const observabilityAdminErrorTooManyRequestsException = {
  name: "TooManyRequestsException",
  retryable: null,
  schema: Schemas_TooManyRequestsException,
};

const observabilityAdminErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const observabilityAdminErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const observabilityAdminErrorInvalidStateException = {
  name: "InvalidStateException",
  retryable: null,
  schema: Schemas_InvalidStateException,
};

const createCentralizationRuleForOrganizationOperation = () =>
  ({
    name: "CreateCentralizationRuleForOrganization",
    method: "POST",
    path: "/CreateCentralizationRuleForOrganization",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateCentralizationRuleForOrganizationInput.mapFields(
        FxStruct_pick(["Rule", "RuleName", "Tags"]),
      ),
    },
    input: Schemas_CreateCentralizationRuleForOrganizationInput,
    output: Schemas_CreateCentralizationRuleForOrganizationResponseContent,
    errors: [
      observabilityAdminErrorAccessDeniedException,
      observabilityAdminErrorConflictException,
      observabilityAdminErrorInternalServerException,
      observabilityAdminErrorServiceQuotaExceededException,
      observabilityAdminErrorTooManyRequestsException,
      observabilityAdminErrorValidationException,
    ],
  }) as const;

const createDatasetIntegrationOperation = () =>
  ({
    name: "CreateDatasetIntegration",
    method: "POST",
    path: "/CreateDatasetIntegration",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateDatasetIntegrationInput.mapFields(
        FxStruct_pick(["RoleArn", "Tags"]),
      ),
    },
    input: Schemas_CreateDatasetIntegrationInput,
    output: Schemas_CreateDatasetIntegrationResponseContent,
    errors: [
      observabilityAdminErrorAccessDeniedException,
      observabilityAdminErrorConflictException,
      observabilityAdminErrorInternalServerException,
      observabilityAdminErrorTooManyRequestsException,
      observabilityAdminErrorValidationException,
    ],
  }) as const;

const createS3TableIntegrationOperation = () =>
  ({
    name: "CreateS3TableIntegration",
    method: "POST",
    path: "/CreateS3TableIntegration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateS3TableIntegrationInput.mapFields(
        FxStruct_pick(["Encryption", "RoleArn", "Tags"]),
      ),
    },
    input: Schemas_CreateS3TableIntegrationInput,
    output: Schemas_CreateS3TableIntegrationResponseContent,
    errors: [
      observabilityAdminErrorAccessDeniedException,
      observabilityAdminErrorConflictException,
      observabilityAdminErrorInternalServerException,
      observabilityAdminErrorServiceQuotaExceededException,
      observabilityAdminErrorTooManyRequestsException,
      observabilityAdminErrorValidationException,
    ],
  }) as const;

const createTelemetryPipelineOperation = () =>
  ({
    name: "CreateTelemetryPipeline",
    method: "POST",
    path: "/CreateTelemetryPipeline",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateTelemetryPipelineInput.mapFields(
        FxStruct_pick(["Configuration", "Tags", "Name"]),
      ),
    },
    input: Schemas_CreateTelemetryPipelineInput,
    output: Schemas_CreateTelemetryPipelineResponseContent,
    errors: [
      observabilityAdminErrorAccessDeniedException,
      observabilityAdminErrorConflictException,
      observabilityAdminErrorInternalServerException,
      observabilityAdminErrorServiceQuotaExceededException,
      observabilityAdminErrorTooManyRequestsException,
      observabilityAdminErrorValidationException,
    ],
  }) as const;

const createTelemetryRuleOperation = () =>
  ({
    name: "CreateTelemetryRule",
    method: "POST",
    path: "/CreateTelemetryRule",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateTelemetryRuleInput.mapFields(
        FxStruct_pick(["Rule", "RuleName", "Tags"]),
      ),
    },
    input: Schemas_CreateTelemetryRuleInput,
    output: Schemas_CreateTelemetryRuleResponseContent,
    errors: [
      observabilityAdminErrorAccessDeniedException,
      observabilityAdminErrorConflictException,
      observabilityAdminErrorInternalServerException,
      observabilityAdminErrorServiceQuotaExceededException,
      observabilityAdminErrorTooManyRequestsException,
      observabilityAdminErrorValidationException,
    ],
  }) as const;

const createTelemetryRuleForOrganizationOperation = () =>
  ({
    name: "CreateTelemetryRuleForOrganization",
    method: "POST",
    path: "/CreateTelemetryRuleForOrganization",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateTelemetryRuleForOrganizationInput.mapFields(
        FxStruct_pick(["Rule", "RuleName", "Tags"]),
      ),
    },
    input: Schemas_CreateTelemetryRuleForOrganizationInput,
    output: Schemas_CreateTelemetryRuleForOrganizationResponseContent,
    errors: [
      observabilityAdminErrorAccessDeniedException,
      observabilityAdminErrorConflictException,
      observabilityAdminErrorInternalServerException,
      observabilityAdminErrorServiceQuotaExceededException,
      observabilityAdminErrorTooManyRequestsException,
      observabilityAdminErrorValidationException,
    ],
  }) as const;

const deleteCentralizationRuleForOrganizationOperation = () =>
  ({
    name: "DeleteCentralizationRuleForOrganization",
    method: "POST",
    path: "/DeleteCentralizationRuleForOrganization",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DeleteCentralizationRuleForOrganizationInput.mapFields(
        FxStruct_pick(["RuleIdentifier"]),
      ),
    },
    input: Schemas_DeleteCentralizationRuleForOrganizationInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      observabilityAdminErrorAccessDeniedException,
      observabilityAdminErrorInternalServerException,
      observabilityAdminErrorResourceNotFoundException,
      observabilityAdminErrorTooManyRequestsException,
      observabilityAdminErrorValidationException,
    ],
  }) as const;

const deleteDatasetIntegrationOperation = () =>
  ({
    name: "DeleteDatasetIntegration",
    method: "POST",
    path: "/DeleteDatasetIntegration",
    rest: {
      status: 204,
    },
    requestFields: {
      payload: Schemas_DeleteDatasetIntegrationInput.mapFields(
        FxStruct_pick(["Arn"]),
      ),
    },
    input: Schemas_DeleteDatasetIntegrationInput,
    output: HttpApiSchema_Empty(204),
    errors: [
      observabilityAdminErrorAccessDeniedException,
      observabilityAdminErrorInternalServerException,
      observabilityAdminErrorResourceNotFoundException,
      observabilityAdminErrorTooManyRequestsException,
      observabilityAdminErrorValidationException,
    ],
  }) as const;

const deleteS3TableIntegrationOperation = () =>
  ({
    name: "DeleteS3TableIntegration",
    method: "POST",
    path: "/DeleteS3TableIntegration",
    rest: {
      status: 204,
    },
    requestFields: {
      payload: Schemas_DeleteS3TableIntegrationInput.mapFields(
        FxStruct_pick(["Arn"]),
      ),
    },
    input: Schemas_DeleteS3TableIntegrationInput,
    output: HttpApiSchema_Empty(204),
    errors: [
      observabilityAdminErrorAccessDeniedException,
      observabilityAdminErrorInternalServerException,
      observabilityAdminErrorInvalidStateException,
      observabilityAdminErrorServiceQuotaExceededException,
      observabilityAdminErrorTooManyRequestsException,
      observabilityAdminErrorValidationException,
    ],
  }) as const;

const deleteTelemetryPipelineOperation = () =>
  ({
    name: "DeleteTelemetryPipeline",
    method: "POST",
    path: "/DeleteTelemetryPipeline",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DeleteTelemetryPipelineInput.mapFields(
        FxStruct_pick(["PipelineIdentifier"]),
      ),
    },
    input: Schemas_DeleteTelemetryPipelineInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      observabilityAdminErrorAccessDeniedException,
      observabilityAdminErrorConflictException,
      observabilityAdminErrorInternalServerException,
      observabilityAdminErrorResourceNotFoundException,
      observabilityAdminErrorTooManyRequestsException,
      observabilityAdminErrorValidationException,
    ],
  }) as const;

const deleteTelemetryRuleOperation = () =>
  ({
    name: "DeleteTelemetryRule",
    method: "POST",
    path: "/DeleteTelemetryRule",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DeleteTelemetryRuleInput.mapFields(
        FxStruct_pick(["RuleIdentifier"]),
      ),
    },
    input: Schemas_DeleteTelemetryRuleInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      observabilityAdminErrorAccessDeniedException,
      observabilityAdminErrorInternalServerException,
      observabilityAdminErrorResourceNotFoundException,
      observabilityAdminErrorTooManyRequestsException,
      observabilityAdminErrorValidationException,
    ],
  }) as const;

const deleteTelemetryRuleForOrganizationOperation = () =>
  ({
    name: "DeleteTelemetryRuleForOrganization",
    method: "POST",
    path: "/DeleteTelemetryRuleForOrganization",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DeleteTelemetryRuleForOrganizationInput.mapFields(
        FxStruct_pick(["RuleIdentifier"]),
      ),
    },
    input: Schemas_DeleteTelemetryRuleForOrganizationInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      observabilityAdminErrorAccessDeniedException,
      observabilityAdminErrorInternalServerException,
      observabilityAdminErrorResourceNotFoundException,
      observabilityAdminErrorTooManyRequestsException,
      observabilityAdminErrorValidationException,
    ],
  }) as const;

const getCentralizationRuleForOrganizationOperation = () =>
  ({
    name: "GetCentralizationRuleForOrganization",
    method: "POST",
    path: "/GetCentralizationRuleForOrganization",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetCentralizationRuleForOrganizationInput.mapFields(
        FxStruct_pick(["RuleIdentifier"]),
      ),
    },
    input: Schemas_GetCentralizationRuleForOrganizationInput,
    output: Schemas_GetCentralizationRuleForOrganizationResponseContent,
    errors: [
      observabilityAdminErrorAccessDeniedException,
      observabilityAdminErrorInternalServerException,
      observabilityAdminErrorResourceNotFoundException,
      observabilityAdminErrorTooManyRequestsException,
      observabilityAdminErrorValidationException,
    ],
  }) as const;

const getDatasetIntegrationOperation = () =>
  ({
    name: "GetDatasetIntegration",
    method: "POST",
    path: "/GetDatasetIntegration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetDatasetIntegrationInput.mapFields(
        FxStruct_pick(["Arn"]),
      ),
    },
    input: Schemas_GetDatasetIntegrationInput,
    output: Schemas_GetDatasetIntegrationResponseContent,
    errors: [
      observabilityAdminErrorAccessDeniedException,
      observabilityAdminErrorInternalServerException,
      observabilityAdminErrorResourceNotFoundException,
      observabilityAdminErrorTooManyRequestsException,
      observabilityAdminErrorValidationException,
    ],
  }) as const;

const getS3TableIntegrationOperation = () =>
  ({
    name: "GetS3TableIntegration",
    method: "POST",
    path: "/GetS3TableIntegration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetS3TableIntegrationInput.mapFields(
        FxStruct_pick(["Arn"]),
      ),
    },
    input: Schemas_GetS3TableIntegrationInput,
    output: Schemas_GetS3TableIntegrationResponseContent,
    errors: [
      observabilityAdminErrorAccessDeniedException,
      observabilityAdminErrorInternalServerException,
      observabilityAdminErrorResourceNotFoundException,
      observabilityAdminErrorTooManyRequestsException,
      observabilityAdminErrorValidationException,
    ],
  }) as const;

const getTelemetryEnrichmentStatusOperation = () =>
  ({
    name: "GetTelemetryEnrichmentStatus",
    method: "POST",
    path: "/GetTelemetryEnrichmentStatus",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_Unit,
    output: Schemas_GetTelemetryEnrichmentStatusResponseContent,
    errors: [
      observabilityAdminErrorAccessDeniedException,
      observabilityAdminErrorInternalServerException,
      observabilityAdminErrorResourceNotFoundException,
      observabilityAdminErrorTooManyRequestsException,
    ],
  }) as const;

const getTelemetryEvaluationStatusOperation = () =>
  ({
    name: "GetTelemetryEvaluationStatus",
    method: "POST",
    path: "/GetTelemetryEvaluationStatus",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_Unit,
    output: Schemas_GetTelemetryEvaluationStatusResponseContent,
    errors: [
      observabilityAdminErrorAccessDeniedException,
      observabilityAdminErrorInternalServerException,
      observabilityAdminErrorTooManyRequestsException,
    ],
  }) as const;

const getTelemetryEvaluationStatusForOrganizationOperation = () =>
  ({
    name: "GetTelemetryEvaluationStatusForOrganization",
    method: "POST",
    path: "/GetTelemetryEvaluationStatusForOrganization",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_Unit,
    output: Schemas_GetTelemetryEvaluationStatusForOrganizationResponseContent,
    errors: [
      observabilityAdminErrorAccessDeniedException,
      observabilityAdminErrorInternalServerException,
      observabilityAdminErrorTooManyRequestsException,
      observabilityAdminErrorValidationException,
    ],
  }) as const;

const getTelemetryPipelineOperation = () =>
  ({
    name: "GetTelemetryPipeline",
    method: "POST",
    path: "/GetTelemetryPipeline",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetTelemetryPipelineInput.mapFields(
        FxStruct_pick(["PipelineIdentifier"]),
      ),
    },
    input: Schemas_GetTelemetryPipelineInput,
    output: Schemas_GetTelemetryPipelineResponseContent,
    errors: [
      observabilityAdminErrorAccessDeniedException,
      observabilityAdminErrorInternalServerException,
      observabilityAdminErrorResourceNotFoundException,
      observabilityAdminErrorTooManyRequestsException,
      observabilityAdminErrorValidationException,
    ],
  }) as const;

const getTelemetryRuleOperation = () =>
  ({
    name: "GetTelemetryRule",
    method: "POST",
    path: "/GetTelemetryRule",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetTelemetryRuleInput.mapFields(
        FxStruct_pick(["RuleIdentifier"]),
      ),
    },
    input: Schemas_GetTelemetryRuleInput,
    output: Schemas_GetTelemetryRuleResponseContent,
    errors: [
      observabilityAdminErrorAccessDeniedException,
      observabilityAdminErrorInternalServerException,
      observabilityAdminErrorResourceNotFoundException,
      observabilityAdminErrorTooManyRequestsException,
      observabilityAdminErrorValidationException,
    ],
  }) as const;

const getTelemetryRuleForOrganizationOperation = () =>
  ({
    name: "GetTelemetryRuleForOrganization",
    method: "POST",
    path: "/GetTelemetryRuleForOrganization",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetTelemetryRuleForOrganizationInput.mapFields(
        FxStruct_pick(["RuleIdentifier"]),
      ),
    },
    input: Schemas_GetTelemetryRuleForOrganizationInput,
    output: Schemas_GetTelemetryRuleForOrganizationResponseContent,
    errors: [
      observabilityAdminErrorAccessDeniedException,
      observabilityAdminErrorInternalServerException,
      observabilityAdminErrorResourceNotFoundException,
      observabilityAdminErrorTooManyRequestsException,
      observabilityAdminErrorValidationException,
    ],
  }) as const;

const listCentralizationRulesForOrganizationOperation = () =>
  ({
    name: "ListCentralizationRulesForOrganization",
    method: "POST",
    path: "/ListCentralizationRulesForOrganization",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListCentralizationRulesForOrganizationInput.mapFields(
        FxStruct_pick([
          "NextToken",
          "AllRegions",
          "MaxResults",
          "RuleNamePrefix",
        ]),
      ),
    },
    input: Schemas_ListCentralizationRulesForOrganizationInput,
    output: Schemas_ListCentralizationRulesForOrganizationResponseContent,
    errors: [
      observabilityAdminErrorAccessDeniedException,
      observabilityAdminErrorInternalServerException,
      observabilityAdminErrorTooManyRequestsException,
      observabilityAdminErrorValidationException,
    ],
  }) as const;

const listDatasetIntegrationsOperation = () =>
  ({
    name: "ListDatasetIntegrations",
    method: "POST",
    path: "/ListDatasetIntegrations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListDatasetIntegrationsInput.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListDatasetIntegrationsInput,
    output: Schemas_ListDatasetIntegrationsResponseContent,
    errors: [
      observabilityAdminErrorAccessDeniedException,
      observabilityAdminErrorInternalServerException,
      observabilityAdminErrorTooManyRequestsException,
      observabilityAdminErrorValidationException,
    ],
  }) as const;

const listResourceTelemetryOperation = () =>
  ({
    name: "ListResourceTelemetry",
    method: "POST",
    path: "/ListResourceTelemetry",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListResourceTelemetryInput.mapFields(
        FxStruct_pick([
          "ResourceTypes",
          "TelemetryConfigurationState",
          "NextToken",
          "ResourceTags",
          "ResourceIdentifierPrefix",
          "MaxResults",
        ]),
      ),
    },
    input: Schemas_ListResourceTelemetryInput,
    output: Schemas_ListResourceTelemetryResponseContent,
    errors: [
      observabilityAdminErrorAccessDeniedException,
      observabilityAdminErrorInternalServerException,
      observabilityAdminErrorTooManyRequestsException,
      observabilityAdminErrorValidationException,
    ],
  }) as const;

const listResourceTelemetryForOrganizationOperation = () =>
  ({
    name: "ListResourceTelemetryForOrganization",
    method: "POST",
    path: "/ListResourceTelemetryForOrganization",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListResourceTelemetryForOrganizationInput.mapFields(
        FxStruct_pick([
          "ResourceTypes",
          "TelemetryConfigurationState",
          "NextToken",
          "ResourceTags",
          "ResourceIdentifierPrefix",
          "MaxResults",
          "AccountIdentifiers",
        ]),
      ),
    },
    input: Schemas_ListResourceTelemetryForOrganizationInput,
    output: Schemas_ListResourceTelemetryForOrganizationResponseContent,
    errors: [
      observabilityAdminErrorAccessDeniedException,
      observabilityAdminErrorInternalServerException,
      observabilityAdminErrorTooManyRequestsException,
      observabilityAdminErrorValidationException,
    ],
  }) as const;

const listS3TableIntegrationsOperation = () =>
  ({
    name: "ListS3TableIntegrations",
    method: "POST",
    path: "/ListS3TableIntegrations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListS3TableIntegrationsInput.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListS3TableIntegrationsInput,
    output: Schemas_ListS3TableIntegrationsResponseContent,
    errors: [
      observabilityAdminErrorAccessDeniedException,
      observabilityAdminErrorInternalServerException,
      observabilityAdminErrorTooManyRequestsException,
      observabilityAdminErrorValidationException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/ListTagsForResource",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListTagsForResourceInput.mapFields(
        FxStruct_pick(["ResourceARN"]),
      ),
    },
    input: Schemas_ListTagsForResourceInput,
    output: Schemas_ListTagsForResourceResponseContent,
    errors: [
      observabilityAdminErrorAccessDeniedException,
      observabilityAdminErrorInternalServerException,
      observabilityAdminErrorResourceNotFoundException,
      observabilityAdminErrorTooManyRequestsException,
      observabilityAdminErrorValidationException,
    ],
  }) as const;

const listTelemetryPipelinesOperation = () =>
  ({
    name: "ListTelemetryPipelines",
    method: "POST",
    path: "/ListTelemetryPipelines",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListTelemetryPipelinesInput.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListTelemetryPipelinesInput,
    output: Schemas_ListTelemetryPipelinesResponseContent,
    errors: [
      observabilityAdminErrorAccessDeniedException,
      observabilityAdminErrorInternalServerException,
      observabilityAdminErrorTooManyRequestsException,
      observabilityAdminErrorValidationException,
    ],
  }) as const;

const listTelemetryRulesOperation = () =>
  ({
    name: "ListTelemetryRules",
    method: "POST",
    path: "/ListTelemetryRules",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListTelemetryRulesInput.mapFields(
        FxStruct_pick(["NextToken", "MaxResults", "RuleNamePrefix"]),
      ),
    },
    input: Schemas_ListTelemetryRulesInput,
    output: Schemas_ListTelemetryRulesResponseContent,
    errors: [
      observabilityAdminErrorAccessDeniedException,
      observabilityAdminErrorInternalServerException,
      observabilityAdminErrorTooManyRequestsException,
      observabilityAdminErrorValidationException,
    ],
  }) as const;

const listTelemetryRulesForOrganizationOperation = () =>
  ({
    name: "ListTelemetryRulesForOrganization",
    method: "POST",
    path: "/ListTelemetryRulesForOrganization",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListTelemetryRulesForOrganizationInput.mapFields(
        FxStruct_pick([
          "NextToken",
          "SourceAccountIds",
          "MaxResults",
          "SourceOrganizationUnitIds",
          "RuleNamePrefix",
        ]),
      ),
    },
    input: Schemas_ListTelemetryRulesForOrganizationInput,
    output: Schemas_ListTelemetryRulesForOrganizationResponseContent,
    errors: [
      observabilityAdminErrorAccessDeniedException,
      observabilityAdminErrorInternalServerException,
      observabilityAdminErrorTooManyRequestsException,
      observabilityAdminErrorValidationException,
    ],
  }) as const;

const startTelemetryEnrichmentOperation = () =>
  ({
    name: "StartTelemetryEnrichment",
    method: "POST",
    path: "/StartTelemetryEnrichment",
    rest: {
      status: 202,
    },
    requestFields: {},
    input: Schemas_Unit,
    output: Schemas_StartTelemetryEnrichmentResponseContent,
    errors: [
      observabilityAdminErrorAccessDeniedException,
      observabilityAdminErrorConflictException,
      observabilityAdminErrorInternalServerException,
      observabilityAdminErrorTooManyRequestsException,
    ],
  }) as const;

const startTelemetryEvaluationOperation = () =>
  ({
    name: "StartTelemetryEvaluation",
    method: "POST",
    path: "/StartTelemetryEvaluation",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_StartTelemetryEvaluationInput.mapFields(
        FxStruct_pick(["AllRegions", "Regions"]),
      ),
    },
    input: Schemas_StartTelemetryEvaluationInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      observabilityAdminErrorAccessDeniedException,
      observabilityAdminErrorInternalServerException,
      observabilityAdminErrorTooManyRequestsException,
      observabilityAdminErrorValidationException,
    ],
  }) as const;

const startTelemetryEvaluationForOrganizationOperation = () =>
  ({
    name: "StartTelemetryEvaluationForOrganization",
    method: "POST",
    path: "/StartTelemetryEvaluationForOrganization",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_StartTelemetryEvaluationForOrganizationInput.mapFields(
        FxStruct_pick(["AllRegions", "Regions"]),
      ),
    },
    input: Schemas_StartTelemetryEvaluationForOrganizationInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      observabilityAdminErrorAccessDeniedException,
      observabilityAdminErrorInternalServerException,
      observabilityAdminErrorTooManyRequestsException,
      observabilityAdminErrorValidationException,
    ],
  }) as const;

const stopTelemetryEnrichmentOperation = () =>
  ({
    name: "StopTelemetryEnrichment",
    method: "POST",
    path: "/StopTelemetryEnrichment",
    rest: {
      status: 202,
    },
    requestFields: {},
    input: Schemas_Unit,
    output: Schemas_StopTelemetryEnrichmentResponseContent,
    errors: [
      observabilityAdminErrorAccessDeniedException,
      observabilityAdminErrorConflictException,
      observabilityAdminErrorInternalServerException,
      observabilityAdminErrorTooManyRequestsException,
    ],
  }) as const;

const stopTelemetryEvaluationOperation = () =>
  ({
    name: "StopTelemetryEvaluation",
    method: "POST",
    path: "/StopTelemetryEvaluation",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_Unit,
    output: HttpApiSchema_Empty(200),
    errors: [
      observabilityAdminErrorAccessDeniedException,
      observabilityAdminErrorInternalServerException,
      observabilityAdminErrorTooManyRequestsException,
      observabilityAdminErrorValidationException,
    ],
  }) as const;

const stopTelemetryEvaluationForOrganizationOperation = () =>
  ({
    name: "StopTelemetryEvaluationForOrganization",
    method: "POST",
    path: "/StopTelemetryEvaluationForOrganization",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_Unit,
    output: HttpApiSchema_Empty(200),
    errors: [
      observabilityAdminErrorAccessDeniedException,
      observabilityAdminErrorInternalServerException,
      observabilityAdminErrorTooManyRequestsException,
      observabilityAdminErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/TagResource",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_TagResourceInput.mapFields(
        FxStruct_pick(["ResourceARN", "Tags"]),
      ),
    },
    input: Schemas_TagResourceInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      observabilityAdminErrorAccessDeniedException,
      observabilityAdminErrorInternalServerException,
      observabilityAdminErrorResourceNotFoundException,
      observabilityAdminErrorServiceQuotaExceededException,
      observabilityAdminErrorTooManyRequestsException,
      observabilityAdminErrorValidationException,
    ],
  }) as const;

const testTelemetryPipelineOperation = () =>
  ({
    name: "TestTelemetryPipeline",
    method: "POST",
    path: "/TestTelemetryPipeline",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_TestTelemetryPipelineInput.mapFields(
        FxStruct_pick(["Configuration", "SignalType", "Records"]),
      ),
    },
    input: Schemas_TestTelemetryPipelineInput,
    output: Schemas_TestTelemetryPipelineResponseContent,
    errors: [
      observabilityAdminErrorAccessDeniedException,
      observabilityAdminErrorInternalServerException,
      observabilityAdminErrorTooManyRequestsException,
      observabilityAdminErrorValidationException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/UntagResource",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UntagResourceInput.mapFields(
        FxStruct_pick(["ResourceARN", "TagKeys"]),
      ),
    },
    input: Schemas_UntagResourceInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      observabilityAdminErrorAccessDeniedException,
      observabilityAdminErrorInternalServerException,
      observabilityAdminErrorResourceNotFoundException,
      observabilityAdminErrorTooManyRequestsException,
      observabilityAdminErrorValidationException,
    ],
  }) as const;

const updateCentralizationRuleForOrganizationOperation = () =>
  ({
    name: "UpdateCentralizationRuleForOrganization",
    method: "POST",
    path: "/UpdateCentralizationRuleForOrganization",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateCentralizationRuleForOrganizationInput.mapFields(
        FxStruct_pick(["RuleIdentifier", "Rule"]),
      ),
    },
    input: Schemas_UpdateCentralizationRuleForOrganizationInput,
    output: Schemas_UpdateCentralizationRuleForOrganizationResponseContent,
    errors: [
      observabilityAdminErrorAccessDeniedException,
      observabilityAdminErrorInternalServerException,
      observabilityAdminErrorResourceNotFoundException,
      observabilityAdminErrorServiceQuotaExceededException,
      observabilityAdminErrorTooManyRequestsException,
      observabilityAdminErrorValidationException,
    ],
  }) as const;

const updateDatasetIntegrationOperation = () =>
  ({
    name: "UpdateDatasetIntegration",
    method: "POST",
    path: "/UpdateDatasetIntegration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateDatasetIntegrationInput.mapFields(
        FxStruct_pick(["Arn", "RoleArn"]),
      ),
    },
    input: Schemas_UpdateDatasetIntegrationInput,
    output: Schemas_UpdateDatasetIntegrationResponseContent,
    errors: [
      observabilityAdminErrorAccessDeniedException,
      observabilityAdminErrorInternalServerException,
      observabilityAdminErrorResourceNotFoundException,
      observabilityAdminErrorTooManyRequestsException,
      observabilityAdminErrorValidationException,
    ],
  }) as const;

const updateTelemetryPipelineOperation = () =>
  ({
    name: "UpdateTelemetryPipeline",
    method: "POST",
    path: "/UpdateTelemetryPipeline",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateTelemetryPipelineInput.mapFields(
        FxStruct_pick(["Configuration", "PipelineIdentifier"]),
      ),
    },
    input: Schemas_UpdateTelemetryPipelineInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      observabilityAdminErrorAccessDeniedException,
      observabilityAdminErrorInternalServerException,
      observabilityAdminErrorResourceNotFoundException,
      observabilityAdminErrorTooManyRequestsException,
      observabilityAdminErrorValidationException,
    ],
  }) as const;

const updateTelemetryRuleOperation = () =>
  ({
    name: "UpdateTelemetryRule",
    method: "POST",
    path: "/UpdateTelemetryRule",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateTelemetryRuleInput.mapFields(
        FxStruct_pick(["RuleIdentifier", "Rule"]),
      ),
    },
    input: Schemas_UpdateTelemetryRuleInput,
    output: Schemas_UpdateTelemetryRuleResponseContent,
    errors: [
      observabilityAdminErrorAccessDeniedException,
      observabilityAdminErrorConflictException,
      observabilityAdminErrorInternalServerException,
      observabilityAdminErrorResourceNotFoundException,
      observabilityAdminErrorServiceQuotaExceededException,
      observabilityAdminErrorTooManyRequestsException,
      observabilityAdminErrorValidationException,
    ],
  }) as const;

const updateTelemetryRuleForOrganizationOperation = () =>
  ({
    name: "UpdateTelemetryRuleForOrganization",
    method: "POST",
    path: "/UpdateTelemetryRuleForOrganization",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateTelemetryRuleForOrganizationInput.mapFields(
        FxStruct_pick(["RuleIdentifier", "Rule"]),
      ),
    },
    input: Schemas_UpdateTelemetryRuleForOrganizationInput,
    output: Schemas_UpdateTelemetryRuleForOrganizationResponseContent,
    errors: [
      observabilityAdminErrorAccessDeniedException,
      observabilityAdminErrorInternalServerException,
      observabilityAdminErrorResourceNotFoundException,
      observabilityAdminErrorServiceQuotaExceededException,
      observabilityAdminErrorTooManyRequestsException,
      observabilityAdminErrorValidationException,
    ],
  }) as const;

const validateTelemetryPipelineConfigurationOperation = () =>
  ({
    name: "ValidateTelemetryPipelineConfiguration",
    method: "POST",
    path: "/ValidateTelemetryPipelineConfiguration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ValidateTelemetryPipelineConfigurationInput.mapFields(
        FxStruct_pick(["Configuration"]),
      ),
    },
    input: Schemas_ValidateTelemetryPipelineConfigurationInput,
    output: Schemas_ValidateTelemetryPipelineConfigurationResponseContent,
    errors: [
      observabilityAdminErrorAccessDeniedException,
      observabilityAdminErrorInternalServerException,
      observabilityAdminErrorTooManyRequestsException,
      observabilityAdminErrorValidationException,
    ],
  }) as const;

/** Creates a centralization rule that applies across an Amazon Web Services Organization. This operation can only be called by the organization's management account or a delegated administrator account. */
export const makeCreateCentralizationRuleForOrganization = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      createCentralizationRuleForOrganizationOperation(),
    ),
  );

/** Creates a dataset integration for the caller's account in the current region and returns its ARN. */
export const makeCreateDatasetIntegration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      createDatasetIntegrationOperation(),
    ),
  );

/** Creates an integration between CloudWatch and S3 Tables for analytics. This integration enables querying CloudWatch telemetry data using analytics engines like Amazon Athena, Amazon Redshift, and Apache Spark. */
export const makeCreateS3TableIntegration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      createS3TableIntegrationOperation(),
    ),
  );

/** Creates a telemetry pipeline for processing and transforming telemetry data. The pipeline defines how data flows from sources through processors to destinations, enabling data transformation and delivering capabilities. */
export const makeCreateTelemetryPipeline = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      createTelemetryPipelineOperation(),
    ),
  );

/** Creates a telemetry rule that defines how telemetry should be configured for Amazon Web Services resources in your account. The rule specifies which resources should have telemetry enabled and how that telemetry data should be collected based on resource type, telemetry type, and selection criteria. */
export const makeCreateTelemetryRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      createTelemetryRuleOperation(),
    ),
  );

/** Creates a telemetry rule that applies across an Amazon Web Services Organization. This operation can only be called by the organization's management account or a delegated administrator account. */
export const makeCreateTelemetryRuleForOrganization = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      createTelemetryRuleForOrganizationOperation(),
    ),
  );

/** Deletes an organization-wide centralization rule. This operation can only be called by the organization's management account or a delegated administrator account. Success means AWS accepted the request. */
export const makeDeleteCentralizationRuleForOrganization = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      deleteCentralizationRuleForOrganizationOperation(),
    ),
  );

/** Deletes a dataset integration for the caller's account in the current region. This operation is idempotent; if you submit the same delete more than once, each call succeeds. Success means AWS accepted the request. */
export const makeDeleteDatasetIntegration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      deleteDatasetIntegrationOperation(),
    ),
  );

/** Deletes an S3 Table integration and its associated data. This operation removes the connection between CloudWatch Observability Admin and S3 Tables. Success means AWS accepted the request. */
export const makeDeleteS3TableIntegration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      deleteS3TableIntegrationOperation(),
    ),
  );

/** Deletes a telemetry pipeline and its associated resources. This operation stops data processing and removes the pipeline configuration. Success means AWS accepted the request. */
export const makeDeleteTelemetryPipeline = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      deleteTelemetryPipelineOperation(),
    ),
  );

/** Deletes a telemetry rule from your account. Any telemetry configurations previously created by the rule will remain but no new resources will be configured by this rule. Success means AWS accepted the request. */
export const makeDeleteTelemetryRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      deleteTelemetryRuleOperation(),
    ),
  );

/** Deletes an organization-wide telemetry rule. This operation can only be called by the organization's management account or a delegated administrator account. Success means AWS accepted the request. */
export const makeDeleteTelemetryRuleForOrganization = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      deleteTelemetryRuleForOrganizationOperation(),
    ),
  );

/** Retrieves the details of a specific organization centralization rule. This operation can only be called by the organization's management account or a delegated administrator account. */
export const makeGetCentralizationRuleForOrganization = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      getCentralizationRuleForOrganizationOperation(),
    ),
  );

/** Returns the dataset integration for the caller's account in the current region. */
export const makeGetDatasetIntegration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      getDatasetIntegrationOperation(),
    ),
  );

/** Retrieves information about a specific S3 Table integration, including its configuration, status, and metadata. */
export const makeGetS3TableIntegration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      getS3TableIntegrationOperation(),
    ),
  );

/** Returns the current status of the resource tags for telemetry feature, which enhances telemetry data with additional resource metadata from Resource Explorer. */
export const makeGetTelemetryEnrichmentStatus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      getTelemetryEnrichmentStatusOperation(),
    ),
  );

/** Returns the current onboarding status of the telemetry config feature, including the status of the feature and reason the feature failed to start or stop. */
export const makeGetTelemetryEvaluationStatus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      getTelemetryEvaluationStatusOperation(),
    ),
  );

/** This returns the onboarding status of the telemetry configuration feature for the organization. It can only be called by a Management Account of an Amazon Web Services Organization or an assigned Delegated Admin Account of Amazon CloudWatch telemetry config. */
export const makeGetTelemetryEvaluationStatusForOrganization = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      getTelemetryEvaluationStatusForOrganizationOperation(),
    ),
  );

/** Retrieves information about a specific telemetry pipeline, including its configuration, status, and metadata. */
export const makeGetTelemetryPipeline = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      getTelemetryPipelineOperation(),
    ),
  );

/** Retrieves the details of a specific telemetry rule in your account. */
export const makeGetTelemetryRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(getTelemetryRuleOperation()),
  );

/** Retrieves the details of a specific organization telemetry rule. This operation can only be called by the organization's management account or a delegated administrator account. */
export const makeGetTelemetryRuleForOrganization = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      getTelemetryRuleForOrganizationOperation(),
    ),
  );

/** Lists all centralization rules in your organization. This operation can only be called by the organization's management account or a delegated administrator account. This call returns one page. Use listCentralizationRulesForOrganizationPages to read subsequent pages. */
export const makeListCentralizationRulesForOrganization = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      listCentralizationRulesForOrganizationOperation(),
    ),
  );

/** Returns the dataset integrations in your account. This call returns one page. Use listDatasetIntegrationsPages to read subsequent pages. */
export const makeListDatasetIntegrations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      listDatasetIntegrationsOperation(),
    ),
  );

/** Returns a list of telemetry configurations for Amazon Web Services resources supported by telemetry config. For more information, see Auditing CloudWatch telemetry configurations. This call returns one page. Use listResourceTelemetryPages to read subsequent pages. */
export const makeListResourceTelemetry = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      listResourceTelemetryOperation(),
    ),
  );

/** Returns a list of telemetry configurations for Amazon Web Services resources supported by telemetry config in the organization. This call returns one page. Use listResourceTelemetryForOrganizationPages to read subsequent pages. */
export const makeListResourceTelemetryForOrganization = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      listResourceTelemetryForOrganizationOperation(),
    ),
  );

/** Lists all S3 Table integrations in your account. We recommend using pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listS3TableIntegrationsPages to read subsequent pages. */
export const makeListS3TableIntegrations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      listS3TableIntegrationsOperation(),
    ),
  );

/** Lists all tags attached to the specified resource. Supports telemetry rule resources and telemetry pipeline resources. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      listTagsForResourceOperation(),
    ),
  );

/** Returns a list of telemetry pipelines in your account. Returns up to 100 results. If more than 100 telemetry pipelines exist, include the NextToken value from the response to retrieve the next set of results. This call returns one page. Use listTelemetryPipelinesPages to read subsequent pages. */
export const makeListTelemetryPipelines = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      listTelemetryPipelinesOperation(),
    ),
  );

/** Lists all telemetry rules in your account. You can filter the results by specifying a rule name prefix. This call returns one page. Use listTelemetryRulesPages to read subsequent pages. */
export const makeListTelemetryRules = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(listTelemetryRulesOperation()),
  );

/** Lists all telemetry rules in your organization. This operation can only be called by the organization's management account or a delegated administrator account. This call returns one page. Use listTelemetryRulesForOrganizationPages to read subsequent pages. */
export const makeListTelemetryRulesForOrganization = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      listTelemetryRulesForOrganizationOperation(),
    ),
  );

/** Enables the resource tags for telemetry feature for your account, which enhances telemetry data with additional resource metadata from Resource Explorer to provide richer context for monitoring and observability. */
export const makeStartTelemetryEnrichment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      startTelemetryEnrichmentOperation(),
    ),
  );

/** This action begins onboarding the caller Amazon Web Services account to the telemetry config feature. Success means AWS accepted the request. */
export const makeStartTelemetryEvaluation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      startTelemetryEvaluationOperation(),
    ),
  );

/** This actions begins onboarding the organization and all member accounts to the telemetry config feature. Success means AWS accepted the request. */
export const makeStartTelemetryEvaluationForOrganization = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      startTelemetryEvaluationForOrganizationOperation(),
    ),
  );

/** Disables the resource tags for telemetry feature for your account, stopping the enhancement of telemetry data with additional resource metadata. */
export const makeStopTelemetryEnrichment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      stopTelemetryEnrichmentOperation(),
    ),
  );

/** This action begins offboarding the caller Amazon Web Services account from the telemetry config feature. Success means AWS accepted the request. */
export const makeStopTelemetryEvaluation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      stopTelemetryEvaluationOperation(),
    ),
  );

/** This action offboards the Organization of the caller Amazon Web Services account from the telemetry config feature. Success means AWS accepted the request. */
export const makeStopTelemetryEvaluationForOrganization = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      stopTelemetryEvaluationForOrganizationOperation(),
    ),
  );

/** Adds or updates tags for a resource. Supports telemetry rule resources and telemetry pipeline resources. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(tagResourceOperation()),
  );

/** Tests a pipeline configuration with sample records to validate data processing before deployment. This operation helps ensure your pipeline configuration works as expected. */
export const makeTestTelemetryPipeline = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      testTelemetryPipelineOperation(),
    ),
  );

/** Removes tags from a resource. Supports telemetry rule resources and telemetry pipeline resources. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(untagResourceOperation()),
  );

/** Updates an existing centralization rule that applies across an Amazon Web Services Organization. This operation can only be called by the organization's management account or a delegated administrator account. */
export const makeUpdateCentralizationRuleForOrganization = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      updateCentralizationRuleForOrganizationOperation(),
    ),
  );

/** Updates a dataset integration for the caller's account in the current region. This operation is idempotent; if you submit the same update more than once, each call succeeds. */
export const makeUpdateDatasetIntegration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      updateDatasetIntegrationOperation(),
    ),
  );

/** Updates the configuration of an existing telemetry pipeline. Success means AWS accepted the request. */
export const makeUpdateTelemetryPipeline = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      updateTelemetryPipelineOperation(),
    ),
  );

/** Updates an existing telemetry rule in your account. If multiple users attempt to modify the same telemetry rule simultaneously, a ConflictException is returned to provide specific error information for concurrent modification scenarios. */
export const makeUpdateTelemetryRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      updateTelemetryRuleOperation(),
    ),
  );

/** Updates an existing telemetry rule that applies across an Amazon Web Services Organization. This operation can only be called by the organization's management account or a delegated administrator account. */
export const makeUpdateTelemetryRuleForOrganization = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      updateTelemetryRuleForOrganizationOperation(),
    ),
  );

/** Validates a pipeline configuration without creating the pipeline. This operation checks the configuration for syntax errors and compatibility issues. */
export const makeValidateTelemetryPipelineConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      validateTelemetryPipelineConfigurationOperation(),
    ),
  );

/** The makeObservabilityAdminClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeObservabilityAdminClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(observabilityAdminService);
    const bindOperationPages = aws.bindOperationPages(
      observabilityAdminService,
    );
    const listCentralizationRulesForOrganizationOperationDefinition =
      listCentralizationRulesForOrganizationOperation();
    const listDatasetIntegrationsOperationDefinition =
      listDatasetIntegrationsOperation();
    const listResourceTelemetryOperationDefinition =
      listResourceTelemetryOperation();
    const listResourceTelemetryForOrganizationOperationDefinition =
      listResourceTelemetryForOrganizationOperation();
    const listS3TableIntegrationsOperationDefinition =
      listS3TableIntegrationsOperation();
    const listTelemetryPipelinesOperationDefinition =
      listTelemetryPipelinesOperation();
    const listTelemetryRulesOperationDefinition = listTelemetryRulesOperation();
    const listTelemetryRulesForOrganizationOperationDefinition =
      listTelemetryRulesForOrganizationOperation();
    return {
      /** Creates a centralization rule that applies across an Amazon Web Services Organization. This operation can only be called by the organization's management account or a delegated administrator account. */
      createCentralizationRuleForOrganization: bindOperation(
        createCentralizationRuleForOrganizationOperation(),
      ),
      /** Creates a dataset integration for the caller's account in the current region and returns its ARN. */
      createDatasetIntegration: bindOperation(
        createDatasetIntegrationOperation(),
      ),
      /** Creates an integration between CloudWatch and S3 Tables for analytics. This integration enables querying CloudWatch telemetry data using analytics engines like Amazon Athena, Amazon Redshift, and Apache Spark. */
      createS3TableIntegration: bindOperation(
        createS3TableIntegrationOperation(),
      ),
      /** Creates a telemetry pipeline for processing and transforming telemetry data. The pipeline defines how data flows from sources through processors to destinations, enabling data transformation and delivering capabilities. */
      createTelemetryPipeline: bindOperation(
        createTelemetryPipelineOperation(),
      ),
      /** Creates a telemetry rule that defines how telemetry should be configured for Amazon Web Services resources in your account. The rule specifies which resources should have telemetry enabled and how that telemetry data should be collected based on resource type, telemetry type, and selection criteria. */
      createTelemetryRule: bindOperation(createTelemetryRuleOperation()),
      /** Creates a telemetry rule that applies across an Amazon Web Services Organization. This operation can only be called by the organization's management account or a delegated administrator account. */
      createTelemetryRuleForOrganization: bindOperation(
        createTelemetryRuleForOrganizationOperation(),
      ),
      /** Deletes an organization-wide centralization rule. This operation can only be called by the organization's management account or a delegated administrator account. Success means AWS accepted the request. */
      deleteCentralizationRuleForOrganization: bindOperation(
        deleteCentralizationRuleForOrganizationOperation(),
      ),
      /** Deletes a dataset integration for the caller's account in the current region. This operation is idempotent; if you submit the same delete more than once, each call succeeds. Success means AWS accepted the request. */
      deleteDatasetIntegration: bindOperation(
        deleteDatasetIntegrationOperation(),
      ),
      /** Deletes an S3 Table integration and its associated data. This operation removes the connection between CloudWatch Observability Admin and S3 Tables. Success means AWS accepted the request. */
      deleteS3TableIntegration: bindOperation(
        deleteS3TableIntegrationOperation(),
      ),
      /** Deletes a telemetry pipeline and its associated resources. This operation stops data processing and removes the pipeline configuration. Success means AWS accepted the request. */
      deleteTelemetryPipeline: bindOperation(
        deleteTelemetryPipelineOperation(),
      ),
      /** Deletes a telemetry rule from your account. Any telemetry configurations previously created by the rule will remain but no new resources will be configured by this rule. Success means AWS accepted the request. */
      deleteTelemetryRule: bindOperation(deleteTelemetryRuleOperation()),
      /** Deletes an organization-wide telemetry rule. This operation can only be called by the organization's management account or a delegated administrator account. Success means AWS accepted the request. */
      deleteTelemetryRuleForOrganization: bindOperation(
        deleteTelemetryRuleForOrganizationOperation(),
      ),
      /** Retrieves the details of a specific organization centralization rule. This operation can only be called by the organization's management account or a delegated administrator account. */
      getCentralizationRuleForOrganization: bindOperation(
        getCentralizationRuleForOrganizationOperation(),
      ),
      /** Returns the dataset integration for the caller's account in the current region. */
      getDatasetIntegration: bindOperation(getDatasetIntegrationOperation()),
      /** Retrieves information about a specific S3 Table integration, including its configuration, status, and metadata. */
      getS3TableIntegration: bindOperation(getS3TableIntegrationOperation()),
      /** Returns the current status of the resource tags for telemetry feature, which enhances telemetry data with additional resource metadata from Resource Explorer. */
      getTelemetryEnrichmentStatus: bindOperation(
        getTelemetryEnrichmentStatusOperation(),
      ),
      /** Returns the current onboarding status of the telemetry config feature, including the status of the feature and reason the feature failed to start or stop. */
      getTelemetryEvaluationStatus: bindOperation(
        getTelemetryEvaluationStatusOperation(),
      ),
      /** This returns the onboarding status of the telemetry configuration feature for the organization. It can only be called by a Management Account of an Amazon Web Services Organization or an assigned Delegated Admin Account of Amazon CloudWatch telemetry config. */
      getTelemetryEvaluationStatusForOrganization: bindOperation(
        getTelemetryEvaluationStatusForOrganizationOperation(),
      ),
      /** Retrieves information about a specific telemetry pipeline, including its configuration, status, and metadata. */
      getTelemetryPipeline: bindOperation(getTelemetryPipelineOperation()),
      /** Retrieves the details of a specific telemetry rule in your account. */
      getTelemetryRule: bindOperation(getTelemetryRuleOperation()),
      /** Retrieves the details of a specific organization telemetry rule. This operation can only be called by the organization's management account or a delegated administrator account. */
      getTelemetryRuleForOrganization: bindOperation(
        getTelemetryRuleForOrganizationOperation(),
      ),
      /** Lists all centralization rules in your organization. This operation can only be called by the organization's management account or a delegated administrator account. This call returns one page. Use listCentralizationRulesForOrganizationPages to read subsequent pages. */
      listCentralizationRulesForOrganization: bindOperation(
        listCentralizationRulesForOrganizationOperationDefinition,
      ),
      /** Returns the dataset integrations in your account. This call returns one page. Use listDatasetIntegrationsPages to read subsequent pages. */
      listDatasetIntegrations: bindOperation(
        listDatasetIntegrationsOperationDefinition,
      ),
      /** Returns a list of telemetry configurations for Amazon Web Services resources supported by telemetry config. For more information, see Auditing CloudWatch telemetry configurations. This call returns one page. Use listResourceTelemetryPages to read subsequent pages. */
      listResourceTelemetry: bindOperation(
        listResourceTelemetryOperationDefinition,
      ),
      /** Returns a list of telemetry configurations for Amazon Web Services resources supported by telemetry config in the organization. This call returns one page. Use listResourceTelemetryForOrganizationPages to read subsequent pages. */
      listResourceTelemetryForOrganization: bindOperation(
        listResourceTelemetryForOrganizationOperationDefinition,
      ),
      /** Lists all S3 Table integrations in your account. We recommend using pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listS3TableIntegrationsPages to read subsequent pages. */
      listS3TableIntegrations: bindOperation(
        listS3TableIntegrationsOperationDefinition,
      ),
      /** Lists all tags attached to the specified resource. Supports telemetry rule resources and telemetry pipeline resources. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Returns a list of telemetry pipelines in your account. Returns up to 100 results. If more than 100 telemetry pipelines exist, include the NextToken value from the response to retrieve the next set of results. This call returns one page. Use listTelemetryPipelinesPages to read subsequent pages. */
      listTelemetryPipelines: bindOperation(
        listTelemetryPipelinesOperationDefinition,
      ),
      /** Lists all telemetry rules in your account. You can filter the results by specifying a rule name prefix. This call returns one page. Use listTelemetryRulesPages to read subsequent pages. */
      listTelemetryRules: bindOperation(listTelemetryRulesOperationDefinition),
      /** Lists all telemetry rules in your organization. This operation can only be called by the organization's management account or a delegated administrator account. This call returns one page. Use listTelemetryRulesForOrganizationPages to read subsequent pages. */
      listTelemetryRulesForOrganization: bindOperation(
        listTelemetryRulesForOrganizationOperationDefinition,
      ),
      /** Enables the resource tags for telemetry feature for your account, which enhances telemetry data with additional resource metadata from Resource Explorer to provide richer context for monitoring and observability. */
      startTelemetryEnrichment: bindOperation(
        startTelemetryEnrichmentOperation(),
      ),
      /** This action begins onboarding the caller Amazon Web Services account to the telemetry config feature. Success means AWS accepted the request. */
      startTelemetryEvaluation: bindOperation(
        startTelemetryEvaluationOperation(),
      ),
      /** This actions begins onboarding the organization and all member accounts to the telemetry config feature. Success means AWS accepted the request. */
      startTelemetryEvaluationForOrganization: bindOperation(
        startTelemetryEvaluationForOrganizationOperation(),
      ),
      /** Disables the resource tags for telemetry feature for your account, stopping the enhancement of telemetry data with additional resource metadata. */
      stopTelemetryEnrichment: bindOperation(
        stopTelemetryEnrichmentOperation(),
      ),
      /** This action begins offboarding the caller Amazon Web Services account from the telemetry config feature. Success means AWS accepted the request. */
      stopTelemetryEvaluation: bindOperation(
        stopTelemetryEvaluationOperation(),
      ),
      /** This action offboards the Organization of the caller Amazon Web Services account from the telemetry config feature. Success means AWS accepted the request. */
      stopTelemetryEvaluationForOrganization: bindOperation(
        stopTelemetryEvaluationForOrganizationOperation(),
      ),
      /** Adds or updates tags for a resource. Supports telemetry rule resources and telemetry pipeline resources. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Tests a pipeline configuration with sample records to validate data processing before deployment. This operation helps ensure your pipeline configuration works as expected. */
      testTelemetryPipeline: bindOperation(testTelemetryPipelineOperation()),
      /** Removes tags from a resource. Supports telemetry rule resources and telemetry pipeline resources. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates an existing centralization rule that applies across an Amazon Web Services Organization. This operation can only be called by the organization's management account or a delegated administrator account. */
      updateCentralizationRuleForOrganization: bindOperation(
        updateCentralizationRuleForOrganizationOperation(),
      ),
      /** Updates a dataset integration for the caller's account in the current region. This operation is idempotent; if you submit the same update more than once, each call succeeds. */
      updateDatasetIntegration: bindOperation(
        updateDatasetIntegrationOperation(),
      ),
      /** Updates the configuration of an existing telemetry pipeline. Success means AWS accepted the request. */
      updateTelemetryPipeline: bindOperation(
        updateTelemetryPipelineOperation(),
      ),
      /** Updates an existing telemetry rule in your account. If multiple users attempt to modify the same telemetry rule simultaneously, a ConflictException is returned to provide specific error information for concurrent modification scenarios. */
      updateTelemetryRule: bindOperation(updateTelemetryRuleOperation()),
      /** Updates an existing telemetry rule that applies across an Amazon Web Services Organization. This operation can only be called by the organization's management account or a delegated administrator account. */
      updateTelemetryRuleForOrganization: bindOperation(
        updateTelemetryRuleForOrganizationOperation(),
      ),
      /** Validates a pipeline configuration without creating the pipeline. This operation checks the configuration for syntax errors and compatibility issues. */
      validateTelemetryPipelineConfiguration: bindOperation(
        validateTelemetryPipelineConfigurationOperation(),
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCentralizationRulesForOrganizationPages: bindOperationPages(
        listCentralizationRulesForOrganizationOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDatasetIntegrationsPages: bindOperationPages(
        listDatasetIntegrationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listResourceTelemetryPages: bindOperationPages(
        listResourceTelemetryOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listResourceTelemetryForOrganizationPages: bindOperationPages(
        listResourceTelemetryForOrganizationOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listS3TableIntegrationsPages: bindOperationPages(
        listS3TableIntegrationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTelemetryPipelinesPages: bindOperationPages(
        listTelemetryPipelinesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTelemetryRulesPages: bindOperationPages(
        listTelemetryRulesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTelemetryRulesForOrganizationPages: bindOperationPages(
        listTelemetryRulesForOrganizationOperationDefinition,
      ),
    };
  },
);
