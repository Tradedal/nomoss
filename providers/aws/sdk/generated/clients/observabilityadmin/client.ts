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
  ConflictException,
  CreateCentralizationRuleForOrganizationInput,
  CreateCentralizationRuleForOrganizationResponseContent,
  CreateConnectorInput,
  CreateConnectorResponseContent,
  CreateDatasetIntegrationInput,
  CreateDatasetIntegrationResponseContent,
  CreateS3TableIntegrationInput,
  CreateS3TableIntegrationResponseContent,
  CreateTelemetryPipelineInput,
  CreateTelemetryPipelineResponseContent,
  CreateTelemetryRuleForOrganizationInput,
  CreateTelemetryRuleForOrganizationResponseContent,
  CreateTelemetryRuleInput,
  CreateTelemetryRuleResponseContent,
  DeleteCentralizationRuleForOrganizationInput,
  DeleteConnectorInput,
  DeleteDatasetIntegrationInput,
  DeleteS3TableIntegrationInput,
  DeleteTelemetryPipelineInput,
  DeleteTelemetryRuleForOrganizationInput,
  DeleteTelemetryRuleInput,
  GetCentralizationRuleForOrganizationInput,
  GetCentralizationRuleForOrganizationResponseContent,
  GetConnectorInput,
  GetConnectorResponseContent,
  GetConnectorTelemetryManifestInput,
  GetConnectorTelemetryManifestResponseContent,
  GetConnectorTelemetrySetupInput,
  GetConnectorTelemetrySetupResponseContent,
  GetDatasetIntegrationInput,
  GetDatasetIntegrationResponseContent,
  GetS3TableIntegrationInput,
  GetS3TableIntegrationResponseContent,
  GetTelemetryEnrichmentStatusResponseContent,
  GetTelemetryEvaluationStatusForOrganizationResponseContent,
  GetTelemetryEvaluationStatusResponseContent,
  GetTelemetryPipelineInput,
  GetTelemetryPipelineResponseContent,
  GetTelemetryRuleForOrganizationInput,
  GetTelemetryRuleForOrganizationResponseContent,
  GetTelemetryRuleInput,
  GetTelemetryRuleResponseContent,
  GetThirdPartyTelemetryEnrichmentInput,
  GetThirdPartyTelemetryEnrichmentResponseContent,
  InternalServerException,
  InvalidStateException,
  ListCentralizationRulesForOrganizationInput,
  ListCentralizationRulesForOrganizationResponseContent,
  ListConnectorsInput,
  ListConnectorsResponseContent,
  ListDatasetIntegrationsInput,
  ListDatasetIntegrationsResponseContent,
  ListResourcesByConnectorInput,
  ListResourcesByConnectorResponseContent,
  ListResourceTelemetryForOrganizationInput,
  ListResourceTelemetryForOrganizationResponseContent,
  ListResourceTelemetryInput,
  ListResourceTelemetryResponseContent,
  ListS3TableIntegrationsInput,
  ListS3TableIntegrationsResponseContent,
  ListTagsForResourceInput,
  ListTagsForResourceResponseContent,
  ListTelemetryPipelinesInput,
  ListTelemetryPipelinesResponseContent,
  ListTelemetryRulesForOrganizationInput,
  ListTelemetryRulesForOrganizationResponseContent,
  ListTelemetryRulesInput,
  ListTelemetryRulesResponseContent,
  ListThirdPartyTelemetryEnrichmentsInput,
  ListThirdPartyTelemetryEnrichmentsResponseContent,
  PutConnectorTelemetryManifestInput,
  PutConnectorTelemetryManifestResponseContent,
  ResourceNotFoundException,
  ServiceQuotaExceededException,
  StartTelemetryEnrichmentResponseContent,
  StartTelemetryEvaluationForOrganizationInput,
  StartTelemetryEvaluationInput,
  StartTelemetryPipelineRefreshInput,
  StartThirdPartyTelemetryEnrichmentInput,
  StartThirdPartyTelemetryEnrichmentResponseContent,
  StopTelemetryEnrichmentResponseContent,
  StopThirdPartyTelemetryEnrichmentInput,
  StopThirdPartyTelemetryEnrichmentResponseContent,
  TagResourceInput,
  TestTelemetryPipelineInput,
  TestTelemetryPipelineResponseContent,
  TooManyRequestsException,
  Unit,
  UntagResourceInput,
  UpdateCentralizationRuleForOrganizationInput,
  UpdateCentralizationRuleForOrganizationResponseContent,
  UpdateDatasetIntegrationInput,
  UpdateDatasetIntegrationResponseContent,
  UpdateTelemetryPipelineInput,
  UpdateTelemetryRuleForOrganizationInput,
  UpdateTelemetryRuleForOrganizationResponseContent,
  UpdateTelemetryRuleInput,
  UpdateTelemetryRuleResponseContent,
  ValidateTelemetryPipelineConfigurationInput,
  ValidateTelemetryPipelineConfigurationResponseContent,
  ValidationException,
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
  schema: AccessDeniedException,
};

const observabilityAdminErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const observabilityAdminErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: InternalServerException,
};

const observabilityAdminErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const observabilityAdminErrorTooManyRequestsException = {
  name: "TooManyRequestsException",
  retryable: null,
  schema: TooManyRequestsException,
};

const observabilityAdminErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const observabilityAdminErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const observabilityAdminErrorInvalidStateException = {
  name: "InvalidStateException",
  retryable: null,
  schema: InvalidStateException,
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
      payload: CreateCentralizationRuleForOrganizationInput.mapFields(
        pick(["Rule", "RuleName", "Tags"]),
      ),
    },
    input: CreateCentralizationRuleForOrganizationInput,
    output: CreateCentralizationRuleForOrganizationResponseContent,
    errors: [
      observabilityAdminErrorAccessDeniedException,
      observabilityAdminErrorConflictException,
      observabilityAdminErrorInternalServerException,
      observabilityAdminErrorServiceQuotaExceededException,
      observabilityAdminErrorTooManyRequestsException,
      observabilityAdminErrorValidationException,
    ],
  }) as const;

const createConnectorOperation = () =>
  ({
    name: "CreateConnector",
    method: "POST",
    path: "/CreateConnector",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: CreateConnectorInput.mapFields(
        pick([
          "ConnectorConfiguration",
          "ClientToken",
          "RoleArn",
          "Tags",
          "Name",
        ]),
      ),
    },
    input: CreateConnectorInput,
    output: CreateConnectorResponseContent,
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
      payload: CreateDatasetIntegrationInput.mapFields(
        pick(["RoleArn", "Tags"]),
      ),
    },
    input: CreateDatasetIntegrationInput,
    output: CreateDatasetIntegrationResponseContent,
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
      payload: CreateS3TableIntegrationInput.mapFields(
        pick(["Encryption", "RoleArn", "Tags"]),
      ),
    },
    input: CreateS3TableIntegrationInput,
    output: CreateS3TableIntegrationResponseContent,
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
      payload: CreateTelemetryPipelineInput.mapFields(
        pick(["Configuration", "Tags", "Name"]),
      ),
    },
    input: CreateTelemetryPipelineInput,
    output: CreateTelemetryPipelineResponseContent,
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
      payload: CreateTelemetryRuleInput.mapFields(
        pick(["Rule", "RuleName", "Tags"]),
      ),
    },
    input: CreateTelemetryRuleInput,
    output: CreateTelemetryRuleResponseContent,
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
      payload: CreateTelemetryRuleForOrganizationInput.mapFields(
        pick(["Rule", "RuleName", "Tags"]),
      ),
    },
    input: CreateTelemetryRuleForOrganizationInput,
    output: CreateTelemetryRuleForOrganizationResponseContent,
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
      payload: DeleteCentralizationRuleForOrganizationInput.mapFields(
        pick(["RuleIdentifier"]),
      ),
    },
    input: DeleteCentralizationRuleForOrganizationInput,
    output: Empty(200),
    errors: [
      observabilityAdminErrorAccessDeniedException,
      observabilityAdminErrorInternalServerException,
      observabilityAdminErrorResourceNotFoundException,
      observabilityAdminErrorTooManyRequestsException,
      observabilityAdminErrorValidationException,
    ],
  }) as const;

const deleteConnectorOperation = () =>
  ({
    name: "DeleteConnector",
    method: "POST",
    path: "/DeleteConnector",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: DeleteConnectorInput.mapFields(pick(["ConnectorIdentifier"])),
    },
    input: DeleteConnectorInput,
    output: Empty(200),
    errors: [
      observabilityAdminErrorAccessDeniedException,
      observabilityAdminErrorInternalServerException,
      observabilityAdminErrorInvalidStateException,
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
      payload: DeleteDatasetIntegrationInput.mapFields(pick(["Arn"])),
    },
    input: DeleteDatasetIntegrationInput,
    output: Empty(204),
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
      payload: DeleteS3TableIntegrationInput.mapFields(pick(["Arn"])),
    },
    input: DeleteS3TableIntegrationInput,
    output: Empty(204),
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
      payload: DeleteTelemetryPipelineInput.mapFields(
        pick(["PipelineIdentifier"]),
      ),
    },
    input: DeleteTelemetryPipelineInput,
    output: Empty(200),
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
      payload: DeleteTelemetryRuleInput.mapFields(pick(["RuleIdentifier"])),
    },
    input: DeleteTelemetryRuleInput,
    output: Empty(200),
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
      payload: DeleteTelemetryRuleForOrganizationInput.mapFields(
        pick(["RuleIdentifier"]),
      ),
    },
    input: DeleteTelemetryRuleForOrganizationInput,
    output: Empty(200),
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
      payload: GetCentralizationRuleForOrganizationInput.mapFields(
        pick(["RuleIdentifier"]),
      ),
    },
    input: GetCentralizationRuleForOrganizationInput,
    output: GetCentralizationRuleForOrganizationResponseContent,
    errors: [
      observabilityAdminErrorAccessDeniedException,
      observabilityAdminErrorInternalServerException,
      observabilityAdminErrorResourceNotFoundException,
      observabilityAdminErrorTooManyRequestsException,
      observabilityAdminErrorValidationException,
    ],
  }) as const;

const getConnectorOperation = () =>
  ({
    name: "GetConnector",
    method: "POST",
    path: "/GetConnector",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: GetConnectorInput.mapFields(pick(["ConnectorIdentifier"])),
    },
    input: GetConnectorInput,
    output: GetConnectorResponseContent,
    errors: [
      observabilityAdminErrorAccessDeniedException,
      observabilityAdminErrorInternalServerException,
      observabilityAdminErrorResourceNotFoundException,
      observabilityAdminErrorTooManyRequestsException,
      observabilityAdminErrorValidationException,
    ],
  }) as const;

const getConnectorTelemetryManifestOperation = () =>
  ({
    name: "GetConnectorTelemetryManifest",
    method: "POST",
    path: "/GetConnectorTelemetryManifest",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: GetConnectorTelemetryManifestInput.mapFields(
        pick(["ConnectorIdentifier"]),
      ),
    },
    input: GetConnectorTelemetryManifestInput,
    output: GetConnectorTelemetryManifestResponseContent,
    errors: [
      observabilityAdminErrorAccessDeniedException,
      observabilityAdminErrorInternalServerException,
      observabilityAdminErrorResourceNotFoundException,
      observabilityAdminErrorTooManyRequestsException,
      observabilityAdminErrorValidationException,
    ],
  }) as const;

const getConnectorTelemetrySetupOperation = () =>
  ({
    name: "GetConnectorTelemetrySetup",
    method: "POST",
    path: "/GetConnectorTelemetrySetup",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: GetConnectorTelemetrySetupInput.mapFields(
        pick(["Format", "ConnectorIdentifier"]),
      ),
    },
    input: GetConnectorTelemetrySetupInput,
    output: GetConnectorTelemetrySetupResponseContent,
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
      payload: GetDatasetIntegrationInput.mapFields(pick(["Arn"])),
    },
    input: GetDatasetIntegrationInput,
    output: GetDatasetIntegrationResponseContent,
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
      payload: GetS3TableIntegrationInput.mapFields(pick(["Arn"])),
    },
    input: GetS3TableIntegrationInput,
    output: GetS3TableIntegrationResponseContent,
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
    input: Unit,
    output: GetTelemetryEnrichmentStatusResponseContent,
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
    input: Unit,
    output: GetTelemetryEvaluationStatusResponseContent,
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
    input: Unit,
    output: GetTelemetryEvaluationStatusForOrganizationResponseContent,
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
      payload: GetTelemetryPipelineInput.mapFields(
        pick(["PipelineIdentifier"]),
      ),
    },
    input: GetTelemetryPipelineInput,
    output: GetTelemetryPipelineResponseContent,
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
      payload: GetTelemetryRuleInput.mapFields(pick(["RuleIdentifier"])),
    },
    input: GetTelemetryRuleInput,
    output: GetTelemetryRuleResponseContent,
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
      payload: GetTelemetryRuleForOrganizationInput.mapFields(
        pick(["RuleIdentifier"]),
      ),
    },
    input: GetTelemetryRuleForOrganizationInput,
    output: GetTelemetryRuleForOrganizationResponseContent,
    errors: [
      observabilityAdminErrorAccessDeniedException,
      observabilityAdminErrorInternalServerException,
      observabilityAdminErrorResourceNotFoundException,
      observabilityAdminErrorTooManyRequestsException,
      observabilityAdminErrorValidationException,
    ],
  }) as const;

const getThirdPartyTelemetryEnrichmentOperation = () =>
  ({
    name: "GetThirdPartyTelemetryEnrichment",
    method: "POST",
    path: "/GetThirdPartyTelemetryEnrichment",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: GetThirdPartyTelemetryEnrichmentInput.mapFields(
        pick(["TelemetryEnrichmentIdentifier"]),
      ),
    },
    input: GetThirdPartyTelemetryEnrichmentInput,
    output: GetThirdPartyTelemetryEnrichmentResponseContent,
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
      payload: ListCentralizationRulesForOrganizationInput.mapFields(
        pick(["NextToken", "AllRegions", "MaxResults", "RuleNamePrefix"]),
      ),
    },
    input: ListCentralizationRulesForOrganizationInput,
    output: ListCentralizationRulesForOrganizationResponseContent,
    errors: [
      observabilityAdminErrorAccessDeniedException,
      observabilityAdminErrorInternalServerException,
      observabilityAdminErrorTooManyRequestsException,
      observabilityAdminErrorValidationException,
    ],
  }) as const;

const listConnectorsOperation = () =>
  ({
    name: "ListConnectors",
    method: "POST",
    path: "/ListConnectors",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListConnectorsInput.mapFields(pick(["NextToken", "MaxResults"])),
    },
    input: ListConnectorsInput,
    output: ListConnectorsResponseContent,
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
      payload: ListDatasetIntegrationsInput.mapFields(
        pick(["NextToken", "MaxResults"]),
      ),
    },
    input: ListDatasetIntegrationsInput,
    output: ListDatasetIntegrationsResponseContent,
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
      payload: ListResourceTelemetryInput.mapFields(
        pick([
          "ResourceTypes",
          "TelemetryConfigurationState",
          "NextToken",
          "ResourceTags",
          "ResourceIdentifierPrefix",
          "MaxResults",
        ]),
      ),
    },
    input: ListResourceTelemetryInput,
    output: ListResourceTelemetryResponseContent,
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
      payload: ListResourceTelemetryForOrganizationInput.mapFields(
        pick([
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
    input: ListResourceTelemetryForOrganizationInput,
    output: ListResourceTelemetryForOrganizationResponseContent,
    errors: [
      observabilityAdminErrorAccessDeniedException,
      observabilityAdminErrorInternalServerException,
      observabilityAdminErrorTooManyRequestsException,
      observabilityAdminErrorValidationException,
    ],
  }) as const;

const listResourcesByConnectorOperation = () =>
  ({
    name: "ListResourcesByConnector",
    method: "POST",
    path: "/ListResourcesByConnector",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListResourcesByConnectorInput.mapFields(
        pick(["NextToken", "ConnectorIdentifier", "MaxResults", "Selector"]),
      ),
    },
    input: ListResourcesByConnectorInput,
    output: ListResourcesByConnectorResponseContent,
    errors: [
      observabilityAdminErrorAccessDeniedException,
      observabilityAdminErrorInternalServerException,
      observabilityAdminErrorResourceNotFoundException,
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
      payload: ListS3TableIntegrationsInput.mapFields(
        pick(["NextToken", "MaxResults"]),
      ),
    },
    input: ListS3TableIntegrationsInput,
    output: ListS3TableIntegrationsResponseContent,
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
      payload: ListTagsForResourceInput.mapFields(pick(["ResourceARN"])),
    },
    input: ListTagsForResourceInput,
    output: ListTagsForResourceResponseContent,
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
      payload: ListTelemetryPipelinesInput.mapFields(
        pick(["NextToken", "MaxResults"]),
      ),
    },
    input: ListTelemetryPipelinesInput,
    output: ListTelemetryPipelinesResponseContent,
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
      payload: ListTelemetryRulesInput.mapFields(
        pick(["NextToken", "MaxResults", "RuleNamePrefix"]),
      ),
    },
    input: ListTelemetryRulesInput,
    output: ListTelemetryRulesResponseContent,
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
      payload: ListTelemetryRulesForOrganizationInput.mapFields(
        pick([
          "NextToken",
          "SourceAccountIds",
          "MaxResults",
          "SourceOrganizationUnitIds",
          "RuleNamePrefix",
        ]),
      ),
    },
    input: ListTelemetryRulesForOrganizationInput,
    output: ListTelemetryRulesForOrganizationResponseContent,
    errors: [
      observabilityAdminErrorAccessDeniedException,
      observabilityAdminErrorInternalServerException,
      observabilityAdminErrorTooManyRequestsException,
      observabilityAdminErrorValidationException,
    ],
  }) as const;

const listThirdPartyTelemetryEnrichmentsOperation = () =>
  ({
    name: "ListThirdPartyTelemetryEnrichments",
    method: "POST",
    path: "/ListThirdPartyTelemetryEnrichments",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListThirdPartyTelemetryEnrichmentsInput.mapFields(
        pick(["Status", "TelemetrySource", "NextToken", "MaxResults"]),
      ),
    },
    input: ListThirdPartyTelemetryEnrichmentsInput,
    output: ListThirdPartyTelemetryEnrichmentsResponseContent,
    errors: [
      observabilityAdminErrorAccessDeniedException,
      observabilityAdminErrorInternalServerException,
      observabilityAdminErrorTooManyRequestsException,
      observabilityAdminErrorValidationException,
    ],
  }) as const;

const putConnectorTelemetryManifestOperation = () =>
  ({
    name: "PutConnectorTelemetryManifest",
    method: "POST",
    path: "/PutConnectorTelemetryManifest",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: PutConnectorTelemetryManifestInput.mapFields(
        pick([
          "ConnectorIdentifier",
          "Manifest",
          "ClientToken",
          "ExpectedVersion",
        ]),
      ),
    },
    input: PutConnectorTelemetryManifestInput,
    output: PutConnectorTelemetryManifestResponseContent,
    errors: [
      observabilityAdminErrorAccessDeniedException,
      observabilityAdminErrorConflictException,
      observabilityAdminErrorInternalServerException,
      observabilityAdminErrorResourceNotFoundException,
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
    input: Unit,
    output: StartTelemetryEnrichmentResponseContent,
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
      payload: StartTelemetryEvaluationInput.mapFields(
        pick(["AllRegions", "Regions"]),
      ),
    },
    input: StartTelemetryEvaluationInput,
    output: Empty(200),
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
      payload: StartTelemetryEvaluationForOrganizationInput.mapFields(
        pick(["AllRegions", "Regions"]),
      ),
    },
    input: StartTelemetryEvaluationForOrganizationInput,
    output: Empty(200),
    errors: [
      observabilityAdminErrorAccessDeniedException,
      observabilityAdminErrorInternalServerException,
      observabilityAdminErrorTooManyRequestsException,
      observabilityAdminErrorValidationException,
    ],
  }) as const;

const startTelemetryPipelineRefreshOperation = () =>
  ({
    name: "StartTelemetryPipelineRefresh",
    method: "POST",
    path: "/StartTelemetryPipelineRefresh",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: StartTelemetryPipelineRefreshInput.mapFields(
        pick(["PipelineIdentifier"]),
      ),
    },
    input: StartTelemetryPipelineRefreshInput,
    output: Empty(200),
    errors: [
      observabilityAdminErrorAccessDeniedException,
      observabilityAdminErrorConflictException,
      observabilityAdminErrorInternalServerException,
      observabilityAdminErrorResourceNotFoundException,
      observabilityAdminErrorTooManyRequestsException,
      observabilityAdminErrorValidationException,
    ],
  }) as const;

const startThirdPartyTelemetryEnrichmentOperation = () =>
  ({
    name: "StartThirdPartyTelemetryEnrichment",
    method: "POST",
    path: "/StartThirdPartyTelemetryEnrichment",
    rest: {
      status: 202,
    },
    requestFields: {
      payload: StartThirdPartyTelemetryEnrichmentInput.mapFields(
        pick(["TelemetrySourceConfiguration", "Tags", "Name"]),
      ),
    },
    input: StartThirdPartyTelemetryEnrichmentInput,
    output: StartThirdPartyTelemetryEnrichmentResponseContent,
    errors: [
      observabilityAdminErrorAccessDeniedException,
      observabilityAdminErrorConflictException,
      observabilityAdminErrorInternalServerException,
      observabilityAdminErrorServiceQuotaExceededException,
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
    input: Unit,
    output: StopTelemetryEnrichmentResponseContent,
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
    input: Unit,
    output: Empty(200),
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
    input: Unit,
    output: Empty(200),
    errors: [
      observabilityAdminErrorAccessDeniedException,
      observabilityAdminErrorInternalServerException,
      observabilityAdminErrorTooManyRequestsException,
      observabilityAdminErrorValidationException,
    ],
  }) as const;

const stopThirdPartyTelemetryEnrichmentOperation = () =>
  ({
    name: "StopThirdPartyTelemetryEnrichment",
    method: "POST",
    path: "/StopThirdPartyTelemetryEnrichment",
    rest: {
      status: 202,
    },
    requestFields: {
      payload: StopThirdPartyTelemetryEnrichmentInput.mapFields(
        pick(["TelemetryEnrichmentIdentifier"]),
      ),
    },
    input: StopThirdPartyTelemetryEnrichmentInput,
    output: StopThirdPartyTelemetryEnrichmentResponseContent,
    errors: [
      observabilityAdminErrorAccessDeniedException,
      observabilityAdminErrorConflictException,
      observabilityAdminErrorInternalServerException,
      observabilityAdminErrorResourceNotFoundException,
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
      payload: TagResourceInput.mapFields(pick(["ResourceARN", "Tags"])),
    },
    input: TagResourceInput,
    output: Empty(200),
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
      payload: TestTelemetryPipelineInput.mapFields(
        pick(["Configuration", "SignalType", "Records"]),
      ),
    },
    input: TestTelemetryPipelineInput,
    output: TestTelemetryPipelineResponseContent,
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
      payload: UntagResourceInput.mapFields(pick(["ResourceARN", "TagKeys"])),
    },
    input: UntagResourceInput,
    output: Empty(200),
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
      payload: UpdateCentralizationRuleForOrganizationInput.mapFields(
        pick(["RuleIdentifier", "Rule"]),
      ),
    },
    input: UpdateCentralizationRuleForOrganizationInput,
    output: UpdateCentralizationRuleForOrganizationResponseContent,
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
      payload: UpdateDatasetIntegrationInput.mapFields(
        pick(["Arn", "RoleArn"]),
      ),
    },
    input: UpdateDatasetIntegrationInput,
    output: UpdateDatasetIntegrationResponseContent,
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
      payload: UpdateTelemetryPipelineInput.mapFields(
        pick(["Configuration", "PipelineIdentifier"]),
      ),
    },
    input: UpdateTelemetryPipelineInput,
    output: Empty(200),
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
      payload: UpdateTelemetryRuleInput.mapFields(
        pick(["RuleIdentifier", "Rule"]),
      ),
    },
    input: UpdateTelemetryRuleInput,
    output: UpdateTelemetryRuleResponseContent,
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
      payload: UpdateTelemetryRuleForOrganizationInput.mapFields(
        pick(["RuleIdentifier", "Rule"]),
      ),
    },
    input: UpdateTelemetryRuleForOrganizationInput,
    output: UpdateTelemetryRuleForOrganizationResponseContent,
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
      payload: ValidateTelemetryPipelineConfigurationInput.mapFields(
        pick(["Configuration"]),
      ),
    },
    input: ValidateTelemetryPipelineConfigurationInput,
    output: ValidateTelemetryPipelineConfigurationResponseContent,
    errors: [
      observabilityAdminErrorAccessDeniedException,
      observabilityAdminErrorInternalServerException,
      observabilityAdminErrorTooManyRequestsException,
      observabilityAdminErrorValidationException,
    ],
  }) as const;

/** Creates a centralization rule that applies across an Amazon Web Services Organization. This operation can only be called by the organization's management account or a delegated administrator account. */
export const makeCreateCentralizationRuleForOrganization = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      createCentralizationRuleForOrganizationOperation(),
    ),
  );

/** Creates a connector to a third-party cloud provider. With a connector, you can discover resources in the provider and collect their telemetry. Currently, Microsoft Azure is the only supported provider. */
export const makeCreateConnector = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(createConnectorOperation()),
  );

/** Creates a dataset integration for the caller's account in the current region and returns its ARN. */
export const makeCreateDatasetIntegration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      createDatasetIntegrationOperation(),
    ),
  );

/** Creates an integration between CloudWatch and S3 Tables for analytics. This integration enables querying CloudWatch telemetry data using analytics engines like Amazon Athena, Amazon Redshift, and Apache Spark. */
export const makeCreateS3TableIntegration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      createS3TableIntegrationOperation(),
    ),
  );

/** Creates a telemetry pipeline for processing and transforming telemetry data. The pipeline defines how data flows from sources through processors to destinations, enabling data transformation and delivering capabilities. */
export const makeCreateTelemetryPipeline = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      createTelemetryPipelineOperation(),
    ),
  );

/** Creates a telemetry rule that defines how telemetry should be configured for Amazon Web Services resources in your account. The rule specifies which resources should have telemetry enabled and how that telemetry data should be collected based on resource type, telemetry type, and selection criteria. */
export const makeCreateTelemetryRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      createTelemetryRuleOperation(),
    ),
  );

/** Creates a telemetry rule that applies across an Amazon Web Services Organization. This operation can only be called by the organization's management account or a delegated administrator account. */
export const makeCreateTelemetryRuleForOrganization = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      createTelemetryRuleForOrganizationOperation(),
    ),
  );

/** Deletes an organization-wide centralization rule. This operation can only be called by the organization's management account or a delegated administrator account. Success means AWS accepted the request. */
export const makeDeleteCentralizationRuleForOrganization = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      deleteCentralizationRuleForOrganizationOperation(),
    ),
  );

/** Deletes a connector and its telemetry manifest. Success means AWS accepted the request. */
export const makeDeleteConnector = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(deleteConnectorOperation()),
  );

/** Deletes a dataset integration for the caller's account in the current region. This operation is idempotent; if you submit the same delete more than once, each call succeeds. Success means AWS accepted the request. */
export const makeDeleteDatasetIntegration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      deleteDatasetIntegrationOperation(),
    ),
  );

/** Deletes an S3 Table integration and its associated data. This operation removes the connection between CloudWatch Observability Admin and S3 Tables. Success means AWS accepted the request. */
export const makeDeleteS3TableIntegration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      deleteS3TableIntegrationOperation(),
    ),
  );

/** Deletes a telemetry pipeline and its associated resources. This operation stops data processing and removes the pipeline configuration. Success means AWS accepted the request. */
export const makeDeleteTelemetryPipeline = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      deleteTelemetryPipelineOperation(),
    ),
  );

/** Deletes a telemetry rule from your account. Any telemetry configurations previously created by the rule will remain but no new resources will be configured by this rule. Success means AWS accepted the request. */
export const makeDeleteTelemetryRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      deleteTelemetryRuleOperation(),
    ),
  );

/** Deletes an organization-wide telemetry rule. This operation can only be called by the organization's management account or a delegated administrator account. Success means AWS accepted the request. */
export const makeDeleteTelemetryRuleForOrganization = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      deleteTelemetryRuleForOrganizationOperation(),
    ),
  );

/** Retrieves the details of a specific organization centralization rule. This operation can only be called by the organization's management account or a delegated administrator account. */
export const makeGetCentralizationRuleForOrganization = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      getCentralizationRuleForOrganizationOperation(),
    ),
  );

/** Retrieves the details of a connector. */
export const makeGetConnector = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(getConnectorOperation()),
  );

/** Retrieves the telemetry manifest of a connector and its current version. If the connector has no telemetry manifest, this operation returns a ResourceNotFoundException. */
export const makeGetConnectorTelemetryManifest = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      getConnectorTelemetryManifestOperation(),
    ),
  );

/** Generates the artifacts that you use to create the infrastructure in your cloud provider that delivers the telemetry declared in the connector's telemetry manifest. This operation doesn't change any resources in your cloud provider or in Amazon Web Services. */
export const makeGetConnectorTelemetrySetup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      getConnectorTelemetrySetupOperation(),
    ),
  );

/** Returns the dataset integration for the caller's account in the current region. */
export const makeGetDatasetIntegration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      getDatasetIntegrationOperation(),
    ),
  );

/** Retrieves information about a specific S3 Table integration, including its configuration, status, and metadata. */
export const makeGetS3TableIntegration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      getS3TableIntegrationOperation(),
    ),
  );

/** Returns the current status of the resource tags for telemetry feature, which enhances telemetry data with additional resource metadata from Resource Explorer. */
export const makeGetTelemetryEnrichmentStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      getTelemetryEnrichmentStatusOperation(),
    ),
  );

/** Returns the current onboarding status of the telemetry config feature, including the status of the feature and reason the feature failed to start or stop. */
export const makeGetTelemetryEvaluationStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      getTelemetryEvaluationStatusOperation(),
    ),
  );

/** This returns the onboarding status of the telemetry configuration feature for the organization. It can only be called by a Management Account of an Amazon Web Services Organization or an assigned Delegated Admin Account of Amazon CloudWatch telemetry config. */
export const makeGetTelemetryEvaluationStatusForOrganization = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      getTelemetryEvaluationStatusForOrganizationOperation(),
    ),
  );

/** Retrieves information about a specific telemetry pipeline, including its configuration, status, and metadata. */
export const makeGetTelemetryPipeline = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      getTelemetryPipelineOperation(),
    ),
  );

/** Retrieves the details of a specific telemetry rule in your account. */
export const makeGetTelemetryRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(getTelemetryRuleOperation()),
  );

/** Retrieves the details of a specific organization telemetry rule. This operation can only be called by the organization's management account or a delegated administrator account. */
export const makeGetTelemetryRuleForOrganization = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      getTelemetryRuleForOrganizationOperation(),
    ),
  );

/** Returns the details of a third-party telemetry enrichment, including its status and source configuration. */
export const makeGetThirdPartyTelemetryEnrichment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      getThirdPartyTelemetryEnrichmentOperation(),
    ),
  );

/** Lists all centralization rules in your organization. This operation can only be called by the organization's management account or a delegated administrator account. This call returns one page. Use listCentralizationRulesForOrganizationPages to read subsequent pages. */
export const makeListCentralizationRulesForOrganization = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      listCentralizationRulesForOrganizationOperation(),
    ),
  );

/** Lists the connectors in the account and Region. This operation returns results in pages. To get the next page, pass the returned NextToken in the next call. We recommend that you use pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listConnectorsPages to read subsequent pages. */
export const makeListConnectors = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(listConnectorsOperation()),
  );

/** Returns the dataset integrations in your account. This call returns one page. Use listDatasetIntegrationsPages to read subsequent pages. */
export const makeListDatasetIntegrations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      listDatasetIntegrationsOperation(),
    ),
  );

/** Returns a list of telemetry configurations for Amazon Web Services resources supported by telemetry config. For more information, see Auditing CloudWatch telemetry configurations. This call returns one page. Use listResourceTelemetryPages to read subsequent pages. */
export const makeListResourceTelemetry = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      listResourceTelemetryOperation(),
    ),
  );

/** Returns a list of telemetry configurations for Amazon Web Services resources supported by telemetry config in the organization. This call returns one page. Use listResourceTelemetryForOrganizationPages to read subsequent pages. */
export const makeListResourceTelemetryForOrganization = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      listResourceTelemetryForOrganizationOperation(),
    ),
  );

/** Lists resources in your cloud provider that the connector can access, such as management groups, subscriptions, resource types, Regions, resources, and Event Hubs. Use the results to build a telemetry manifest. This operation returns results in pages. To get the next page, pass the returned NextToken in the next call. We recommend that you use pagination to ensure that the operation returns quickly and successfully. */
export const makeListResourcesByConnector = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      listResourcesByConnectorOperation(),
    ),
  );

/** Lists all S3 Table integrations in your account. We recommend using pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listS3TableIntegrationsPages to read subsequent pages. */
export const makeListS3TableIntegrations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      listS3TableIntegrationsOperation(),
    ),
  );

/** Lists all tags attached to the specified resource. Supports telemetry rule resources, telemetry pipeline resources, and third-party telemetry enrichment resources. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      listTagsForResourceOperation(),
    ),
  );

/** Returns a list of telemetry pipelines in your account. Returns up to 100 results. If more than 100 telemetry pipelines exist, include the NextToken value from the response to retrieve the next set of results. This call returns one page. Use listTelemetryPipelinesPages to read subsequent pages. */
export const makeListTelemetryPipelines = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      listTelemetryPipelinesOperation(),
    ),
  );

/** Lists all telemetry rules in your account. You can filter the results by specifying a rule name prefix. This call returns one page. Use listTelemetryRulesPages to read subsequent pages. */
export const makeListTelemetryRules = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(listTelemetryRulesOperation()),
  );

/** Lists all telemetry rules in your organization. This operation can only be called by the organization's management account or a delegated administrator account. This call returns one page. Use listTelemetryRulesForOrganizationPages to read subsequent pages. */
export const makeListTelemetryRulesForOrganization = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      listTelemetryRulesForOrganizationOperation(),
    ),
  );

/** Returns a summary of each third-party telemetry enrichment in your account and Region. To get the full configuration of an enrichment, use GetThirdPartyTelemetryEnrichment. The results are paginated. To get the next page of results, use NextToken. This call returns one page. Use listThirdPartyTelemetryEnrichmentsPages to read subsequent pages. */
export const makeListThirdPartyTelemetryEnrichments = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      listThirdPartyTelemetryEnrichmentsOperation(),
    ),
  );

/** Creates or replaces the telemetry manifest of a connector. The telemetry manifest declares which resources in your cloud provider to collect telemetry from and which telemetry types to collect. To avoid overwriting changes made by another caller, specify ExpectedVersion. */
export const makePutConnectorTelemetryManifest = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      putConnectorTelemetryManifestOperation(),
    ),
  );

/** Enables the resource tags for telemetry feature for your account, which enhances telemetry data with additional resource metadata from Resource Explorer to provide richer context for monitoring and observability. */
export const makeStartTelemetryEnrichment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      startTelemetryEnrichmentOperation(),
    ),
  );

/** This action begins onboarding the caller Amazon Web Services account to the telemetry config feature. Success means AWS accepted the request. */
export const makeStartTelemetryEvaluation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      startTelemetryEvaluationOperation(),
    ),
  );

/** This actions begins onboarding the organization and all member accounts to the telemetry config feature. Success means AWS accepted the request. */
export const makeStartTelemetryEvaluationForOrganization = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      startTelemetryEvaluationForOrganizationOperation(),
    ),
  );

/** Starts a refresh of an external-cloud telemetry pipeline. The refresh re-reads the connector's telemetry manifest and re-discovers the sources in scope. Success means AWS accepted the request. */
export const makeStartTelemetryPipelineRefresh = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      startTelemetryPipelineRefreshOperation(),
    ),
  );

/** Starts a third-party telemetry enrichment. An enrichment adds resource metadata, such as tags, from a third-party telemetry source to the telemetry that CloudWatch receives from the resources of that source. */
export const makeStartThirdPartyTelemetryEnrichment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      startThirdPartyTelemetryEnrichmentOperation(),
    ),
  );

/** Disables the resource tags for telemetry feature for your account, stopping the enhancement of telemetry data with additional resource metadata. */
export const makeStopTelemetryEnrichment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      stopTelemetryEnrichmentOperation(),
    ),
  );

/** This action begins offboarding the caller Amazon Web Services account from the telemetry config feature. Success means AWS accepted the request. */
export const makeStopTelemetryEvaluation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      stopTelemetryEvaluationOperation(),
    ),
  );

/** This action offboards the Organization of the caller Amazon Web Services account from the telemetry config feature. Success means AWS accepted the request. */
export const makeStopTelemetryEvaluationForOrganization = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      stopTelemetryEvaluationForOrganizationOperation(),
    ),
  );

/** Stops a third-party telemetry enrichment. CloudWatch stops adding resource metadata from the third-party telemetry source to your telemetry. */
export const makeStopThirdPartyTelemetryEnrichment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      stopThirdPartyTelemetryEnrichmentOperation(),
    ),
  );

/** Adds or updates tags for a resource. Supports telemetry rule resources, telemetry pipeline resources, and third-party telemetry enrichment resources. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(tagResourceOperation()),
  );

/** Tests a pipeline configuration with sample records to validate data processing before deployment. This operation helps ensure your pipeline configuration works as expected. */
export const makeTestTelemetryPipeline = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      testTelemetryPipelineOperation(),
    ),
  );

/** Removes tags from a resource. Supports telemetry rule resources, telemetry pipeline resources, and third-party telemetry enrichment resources. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(untagResourceOperation()),
  );

/** Updates an existing centralization rule that applies across an Amazon Web Services Organization. This operation can only be called by the organization's management account or a delegated administrator account. */
export const makeUpdateCentralizationRuleForOrganization = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      updateCentralizationRuleForOrganizationOperation(),
    ),
  );

/** Updates a dataset integration for the caller's account in the current region. This operation is idempotent; if you submit the same update more than once, each call succeeds. */
export const makeUpdateDatasetIntegration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      updateDatasetIntegrationOperation(),
    ),
  );

/** Updates the configuration of an existing telemetry pipeline. Success means AWS accepted the request. */
export const makeUpdateTelemetryPipeline = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      updateTelemetryPipelineOperation(),
    ),
  );

/** Updates an existing telemetry rule in your account. If multiple users attempt to modify the same telemetry rule simultaneously, a ConflictException is returned to provide specific error information for concurrent modification scenarios. */
export const makeUpdateTelemetryRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      updateTelemetryRuleOperation(),
    ),
  );

/** Updates an existing telemetry rule that applies across an Amazon Web Services Organization. This operation can only be called by the organization's management account or a delegated administrator account. */
export const makeUpdateTelemetryRuleForOrganization = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      updateTelemetryRuleForOrganizationOperation(),
    ),
  );

/** Validates a pipeline configuration without creating the pipeline. This operation checks the configuration for syntax errors and compatibility issues. */
export const makeValidateTelemetryPipelineConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(observabilityAdminService)(
      validateTelemetryPipelineConfigurationOperation(),
    ),
  );

/** The makeObservabilityAdminClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeObservabilityAdminClient = /* @__PURE__ */ map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(observabilityAdminService);
    const bindOperationPages = aws.bindOperationPages(
      observabilityAdminService,
    );
    const listCentralizationRulesForOrganizationOperationDefinition =
      listCentralizationRulesForOrganizationOperation();
    const listConnectorsOperationDefinition = listConnectorsOperation();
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
    const listThirdPartyTelemetryEnrichmentsOperationDefinition =
      listThirdPartyTelemetryEnrichmentsOperation();
    return {
      /** Creates a centralization rule that applies across an Amazon Web Services Organization. This operation can only be called by the organization's management account or a delegated administrator account. */
      createCentralizationRuleForOrganization: bindOperation(
        createCentralizationRuleForOrganizationOperation(),
      ),
      /** Creates a connector to a third-party cloud provider. With a connector, you can discover resources in the provider and collect their telemetry. Currently, Microsoft Azure is the only supported provider. */
      createConnector: bindOperation(createConnectorOperation()),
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
      /** Deletes a connector and its telemetry manifest. Success means AWS accepted the request. */
      deleteConnector: bindOperation(deleteConnectorOperation()),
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
      /** Retrieves the details of a connector. */
      getConnector: bindOperation(getConnectorOperation()),
      /** Retrieves the telemetry manifest of a connector and its current version. If the connector has no telemetry manifest, this operation returns a ResourceNotFoundException. */
      getConnectorTelemetryManifest: bindOperation(
        getConnectorTelemetryManifestOperation(),
      ),
      /** Generates the artifacts that you use to create the infrastructure in your cloud provider that delivers the telemetry declared in the connector's telemetry manifest. This operation doesn't change any resources in your cloud provider or in Amazon Web Services. */
      getConnectorTelemetrySetup: bindOperation(
        getConnectorTelemetrySetupOperation(),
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
      /** Returns the details of a third-party telemetry enrichment, including its status and source configuration. */
      getThirdPartyTelemetryEnrichment: bindOperation(
        getThirdPartyTelemetryEnrichmentOperation(),
      ),
      /** Lists all centralization rules in your organization. This operation can only be called by the organization's management account or a delegated administrator account. This call returns one page. Use listCentralizationRulesForOrganizationPages to read subsequent pages. */
      listCentralizationRulesForOrganization: bindOperation(
        listCentralizationRulesForOrganizationOperationDefinition,
      ),
      /** Lists the connectors in the account and Region. This operation returns results in pages. To get the next page, pass the returned NextToken in the next call. We recommend that you use pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listConnectorsPages to read subsequent pages. */
      listConnectors: bindOperation(listConnectorsOperationDefinition),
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
      /** Lists resources in your cloud provider that the connector can access, such as management groups, subscriptions, resource types, Regions, resources, and Event Hubs. Use the results to build a telemetry manifest. This operation returns results in pages. To get the next page, pass the returned NextToken in the next call. We recommend that you use pagination to ensure that the operation returns quickly and successfully. */
      listResourcesByConnector: bindOperation(
        listResourcesByConnectorOperation(),
      ),
      /** Lists all S3 Table integrations in your account. We recommend using pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listS3TableIntegrationsPages to read subsequent pages. */
      listS3TableIntegrations: bindOperation(
        listS3TableIntegrationsOperationDefinition,
      ),
      /** Lists all tags attached to the specified resource. Supports telemetry rule resources, telemetry pipeline resources, and third-party telemetry enrichment resources. */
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
      /** Returns a summary of each third-party telemetry enrichment in your account and Region. To get the full configuration of an enrichment, use GetThirdPartyTelemetryEnrichment. The results are paginated. To get the next page of results, use NextToken. This call returns one page. Use listThirdPartyTelemetryEnrichmentsPages to read subsequent pages. */
      listThirdPartyTelemetryEnrichments: bindOperation(
        listThirdPartyTelemetryEnrichmentsOperationDefinition,
      ),
      /** Creates or replaces the telemetry manifest of a connector. The telemetry manifest declares which resources in your cloud provider to collect telemetry from and which telemetry types to collect. To avoid overwriting changes made by another caller, specify ExpectedVersion. */
      putConnectorTelemetryManifest: bindOperation(
        putConnectorTelemetryManifestOperation(),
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
      /** Starts a refresh of an external-cloud telemetry pipeline. The refresh re-reads the connector's telemetry manifest and re-discovers the sources in scope. Success means AWS accepted the request. */
      startTelemetryPipelineRefresh: bindOperation(
        startTelemetryPipelineRefreshOperation(),
      ),
      /** Starts a third-party telemetry enrichment. An enrichment adds resource metadata, such as tags, from a third-party telemetry source to the telemetry that CloudWatch receives from the resources of that source. */
      startThirdPartyTelemetryEnrichment: bindOperation(
        startThirdPartyTelemetryEnrichmentOperation(),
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
      /** Stops a third-party telemetry enrichment. CloudWatch stops adding resource metadata from the third-party telemetry source to your telemetry. */
      stopThirdPartyTelemetryEnrichment: bindOperation(
        stopThirdPartyTelemetryEnrichmentOperation(),
      ),
      /** Adds or updates tags for a resource. Supports telemetry rule resources, telemetry pipeline resources, and third-party telemetry enrichment resources. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Tests a pipeline configuration with sample records to validate data processing before deployment. This operation helps ensure your pipeline configuration works as expected. */
      testTelemetryPipeline: bindOperation(testTelemetryPipelineOperation()),
      /** Removes tags from a resource. Supports telemetry rule resources, telemetry pipeline resources, and third-party telemetry enrichment resources. Success means AWS accepted the request. */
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
      listConnectorsPages: bindOperationPages(
        listConnectorsOperationDefinition,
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
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listThirdPartyTelemetryEnrichmentsPages: bindOperationPages(
        listThirdPartyTelemetryEnrichmentsOperationDefinition,
      ),
    };
  },
);
