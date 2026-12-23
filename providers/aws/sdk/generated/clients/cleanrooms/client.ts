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
  BatchGetCollaborationAnalysisTemplateInput,
  BatchGetCollaborationAnalysisTemplateResponseContent,
  BatchGetSchemaAnalysisRuleInput,
  BatchGetSchemaAnalysisRuleResponseContent,
  BatchGetSchemaInput,
  BatchGetSchemaResponseContent,
  ConflictException,
  CreateAnalysisTemplateInput,
  CreateAnalysisTemplateResponseContent,
  CreateCollaborationChangeRequestInput,
  CreateCollaborationChangeRequestResponseContent,
  CreateCollaborationInput,
  CreateCollaborationResponseContent,
  CreateConfiguredAudienceModelAssociationInput,
  CreateConfiguredAudienceModelAssociationResponseContent,
  CreateConfiguredTableAnalysisRuleInput,
  CreateConfiguredTableAnalysisRuleResponseContent,
  CreateConfiguredTableAssociationAnalysisRuleInput,
  CreateConfiguredTableAssociationAnalysisRuleResponseContent,
  CreateConfiguredTableAssociationInput,
  CreateConfiguredTableAssociationResponseContent,
  CreateConfiguredTableInput,
  CreateConfiguredTableResponseContent,
  CreateIdMappingTableInput,
  CreateIdMappingTableResponseContent,
  CreateIdNamespaceAssociationInput,
  CreateIdNamespaceAssociationResponseContent,
  CreateIntermediateTableAnalysisRuleInput,
  CreateIntermediateTableAnalysisRuleResponseContent,
  CreateIntermediateTableInput,
  CreateIntermediateTableResponseContent,
  CreateMembershipInput,
  CreateMembershipResponseContent,
  CreatePrivacyBudgetTemplateInput,
  CreatePrivacyBudgetTemplateResponseContent,
  DeleteAnalysisTemplateInput,
  DeleteCollaborationInput,
  DeleteConfiguredAudienceModelAssociationInput,
  DeleteConfiguredTableAnalysisRuleInput,
  DeleteConfiguredTableAssociationAnalysisRuleInput,
  DeleteConfiguredTableAssociationInput,
  DeleteConfiguredTableInput,
  DeleteIdMappingTableInput,
  DeleteIdNamespaceAssociationInput,
  DeleteIntermediateTableAnalysisRuleInput,
  DeleteIntermediateTableInput,
  DeleteMemberInput,
  DeleteMembershipInput,
  DeletePrivacyBudgetTemplateInput,
  DisallowIntermediateTableInput,
  GetAnalysisLogExportInput,
  GetAnalysisLogExportResponseContent,
  GetAnalysisTemplateInput,
  GetAnalysisTemplateResponseContent,
  GetCollaborationAnalysisTemplateInput,
  GetCollaborationAnalysisTemplateResponseContent,
  GetCollaborationChangeRequestInput,
  GetCollaborationChangeRequestResponseContent,
  GetCollaborationConfiguredAudienceModelAssociationInput,
  GetCollaborationConfiguredAudienceModelAssociationResponseContent,
  GetCollaborationIdNamespaceAssociationInput,
  GetCollaborationIdNamespaceAssociationResponseContent,
  GetCollaborationInput,
  GetCollaborationPrivacyBudgetTemplateInput,
  GetCollaborationPrivacyBudgetTemplateResponseContent,
  GetCollaborationResponseContent,
  GetConfiguredAudienceModelAssociationInput,
  GetConfiguredAudienceModelAssociationResponseContent,
  GetConfiguredTableAnalysisRuleInput,
  GetConfiguredTableAnalysisRuleResponseContent,
  GetConfiguredTableAssociationAnalysisRuleInput,
  GetConfiguredTableAssociationAnalysisRuleResponseContent,
  GetConfiguredTableAssociationInput,
  GetConfiguredTableAssociationResponseContent,
  GetConfiguredTableInput,
  GetConfiguredTableResponseContent,
  GetIdMappingTableInput,
  GetIdMappingTableResponseContent,
  GetIdNamespaceAssociationInput,
  GetIdNamespaceAssociationResponseContent,
  GetIntermediateTableAnalysisRuleInput,
  GetIntermediateTableAnalysisRuleResponseContent,
  GetIntermediateTableInput,
  GetIntermediateTableResponseContent,
  GetMembershipInput,
  GetMembershipResponseContent,
  GetPrivacyBudgetTemplateInput,
  GetPrivacyBudgetTemplateResponseContent,
  GetProtectedJobInput,
  GetProtectedJobResponseContent,
  GetProtectedQueryInput,
  GetProtectedQueryResponseContent,
  GetSchemaAnalysisRuleInput,
  GetSchemaAnalysisRuleResponseContent,
  GetSchemaInput,
  GetSchemaResponseContent,
  InternalServerException,
  ListAnalysisLogExportsInput,
  ListAnalysisLogExportsResponseContent,
  ListAnalysisTemplatesInput,
  ListAnalysisTemplatesResponseContent,
  ListCollaborationAnalysisTemplatesInput,
  ListCollaborationAnalysisTemplatesResponseContent,
  ListCollaborationChangeRequestsInput,
  ListCollaborationChangeRequestsResponseContent,
  ListCollaborationConfiguredAudienceModelAssociationsInput,
  ListCollaborationConfiguredAudienceModelAssociationsResponseContent,
  ListCollaborationIdNamespaceAssociationsInput,
  ListCollaborationIdNamespaceAssociationsResponseContent,
  ListCollaborationPrivacyBudgetsInput,
  ListCollaborationPrivacyBudgetsResponseContent,
  ListCollaborationPrivacyBudgetTemplatesInput,
  ListCollaborationPrivacyBudgetTemplatesResponseContent,
  ListCollaborationsInput,
  ListCollaborationsResponseContent,
  ListConfiguredAudienceModelAssociationsInput,
  ListConfiguredAudienceModelAssociationsResponseContent,
  ListConfiguredTableAssociationsInput,
  ListConfiguredTableAssociationsResponseContent,
  ListConfiguredTablesInput,
  ListConfiguredTablesResponseContent,
  ListIdMappingTablesInput,
  ListIdMappingTablesResponseContent,
  ListIdNamespaceAssociationsInput,
  ListIdNamespaceAssociationsResponseContent,
  ListIntermediateTablesInput,
  ListIntermediateTablesResponseContent,
  ListIntermediateTableVersionsInput,
  ListIntermediateTableVersionsResponseContent,
  ListMembershipsInput,
  ListMembershipsResponseContent,
  ListMembersInput,
  ListMembersResponseContent,
  ListPrivacyBudgetsInput,
  ListPrivacyBudgetsResponseContent,
  ListPrivacyBudgetTemplatesInput,
  ListPrivacyBudgetTemplatesResponseContent,
  ListProtectedJobsInput,
  ListProtectedJobsResponseContent,
  ListProtectedQueriesInput,
  ListProtectedQueriesResponseContent,
  ListSchemasInput,
  ListSchemasResponseContent,
  ListTagsForResourceInput,
  ListTagsForResourceResponseContent,
  PopulateIdMappingTableInput,
  PopulateIdMappingTableResponseContent,
  PopulateIntermediateTableInput,
  PopulateIntermediateTableResponseContent,
  PreviewPrivacyImpactInput,
  PreviewPrivacyImpactResponseContent,
  ResourceNotFoundException,
  ServiceQuotaExceededException,
  StartAnalysisLogExportInput,
  StartAnalysisLogExportResponseContent,
  StartProtectedJobInput,
  StartProtectedJobResponseContent,
  StartProtectedQueryInput,
  StartProtectedQueryResponseContent,
  TagResourceInput,
  ThrottlingException,
  UntagResourceInput,
  UpdateAnalysisTemplateInput,
  UpdateAnalysisTemplateResponseContent,
  UpdateCollaborationChangeRequestInput,
  UpdateCollaborationChangeRequestResponseContent,
  UpdateCollaborationInput,
  UpdateCollaborationResponseContent,
  UpdateConfiguredAudienceModelAssociationInput,
  UpdateConfiguredAudienceModelAssociationResponseContent,
  UpdateConfiguredTableAnalysisRuleInput,
  UpdateConfiguredTableAnalysisRuleResponseContent,
  UpdateConfiguredTableAssociationAnalysisRuleInput,
  UpdateConfiguredTableAssociationAnalysisRuleResponseContent,
  UpdateConfiguredTableAssociationInput,
  UpdateConfiguredTableAssociationResponseContent,
  UpdateConfiguredTableInput,
  UpdateConfiguredTableResponseContent,
  UpdateIdMappingTableInput,
  UpdateIdMappingTableResponseContent,
  UpdateIdNamespaceAssociationInput,
  UpdateIdNamespaceAssociationResponseContent,
  UpdateIntermediateTableAnalysisRuleInput,
  UpdateIntermediateTableAnalysisRuleResponseContent,
  UpdateIntermediateTableInput,
  UpdateIntermediateTableResponseContent,
  UpdateMembershipInput,
  UpdateMembershipResponseContent,
  UpdatePrivacyBudgetTemplateInput,
  UpdatePrivacyBudgetTemplateResponseContent,
  UpdateProtectedJobInput,
  UpdateProtectedJobResponseContent,
  UpdateProtectedQueryInput,
  UpdateProtectedQueryResponseContent,
  ValidationException,
} from "./schemas.js";

export const cleanRoomsService: AwsServiceDefinition = {
  service: "com.amazonaws.cleanrooms#AWSBastionControlPlaneServiceLambda",
  version: "2022-02-17",
  protocol: "restJson1",
  signingName: "cleanrooms",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://cleanrooms.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://cleanrooms.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cleanrooms.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cleanrooms.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cleanrooms.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cleanrooms.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://cleanrooms-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://cleanrooms-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cleanrooms-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cleanrooms-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cleanrooms-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cleanrooms-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://cleanrooms.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://cleanrooms.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cleanrooms.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cleanrooms.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cleanrooms.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cleanrooms.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://cleanrooms-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://cleanrooms-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cleanrooms-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cleanrooms-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cleanrooms-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cleanrooms-fips.{region}.api.amazonwebservices.eu",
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

const cleanRoomsErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const cleanRoomsErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: InternalServerException,
};

const cleanRoomsErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const cleanRoomsErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: ThrottlingException,
};

const cleanRoomsErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const cleanRoomsErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const cleanRoomsErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const batchGetCollaborationAnalysisTemplateOperation = () =>
  ({
    name: "BatchGetCollaborationAnalysisTemplate",
    method: "POST",
    path: "/collaborations/:collaborationIdentifier/batch-analysistemplates",
    rest: {
      status: 200,
    },
    requestFields: {
      params: BatchGetCollaborationAnalysisTemplateInput.mapFields(
        pick(["collaborationIdentifier"]),
      ),
      payload: BatchGetCollaborationAnalysisTemplateInput.mapFields(
        pick(["analysisTemplateArns"]),
      ),
    },
    input: BatchGetCollaborationAnalysisTemplateInput,
    output: BatchGetCollaborationAnalysisTemplateResponseContent,
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const batchGetSchemaOperation = () =>
  ({
    name: "BatchGetSchema",
    method: "POST",
    path: "/collaborations/:collaborationIdentifier/batch-schema",
    rest: {
      status: 200,
    },
    requestFields: {
      params: BatchGetSchemaInput.mapFields(pick(["collaborationIdentifier"])),
      payload: BatchGetSchemaInput.mapFields(pick(["names"])),
    },
    input: BatchGetSchemaInput,
    output: BatchGetSchemaResponseContent,
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const batchGetSchemaAnalysisRuleOperation = () =>
  ({
    name: "BatchGetSchemaAnalysisRule",
    method: "POST",
    path: "/collaborations/:collaborationIdentifier/batch-schema-analysis-rule",
    rest: {
      status: 200,
    },
    requestFields: {
      params: BatchGetSchemaAnalysisRuleInput.mapFields(
        pick(["collaborationIdentifier"]),
      ),
      payload: BatchGetSchemaAnalysisRuleInput.mapFields(
        pick(["schemaAnalysisRuleRequests"]),
      ),
    },
    input: BatchGetSchemaAnalysisRuleInput,
    output: BatchGetSchemaAnalysisRuleResponseContent,
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const createAnalysisTemplateOperation = () =>
  ({
    name: "CreateAnalysisTemplate",
    method: "POST",
    path: "/memberships/:membershipIdentifier/analysistemplates",
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateAnalysisTemplateInput.mapFields(
        pick(["membershipIdentifier"]),
      ),
      payload: CreateAnalysisTemplateInput.mapFields(
        pick([
          "schema",
          "name",
          "format",
          "description",
          "analysisParameters",
          "source",
          "errorMessageConfiguration",
          "syntheticDataParameters",
          "tags",
        ]),
      ),
    },
    input: CreateAnalysisTemplateInput,
    output: CreateAnalysisTemplateResponseContent,
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorConflictException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorServiceQuotaExceededException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const createCollaborationOperation = () =>
  ({
    name: "CreateCollaboration",
    method: "POST",
    path: "/collaborations",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateCollaborationInput.mapFields(
        pick([
          "isMetricsEnabled",
          "dataEncryptionMetadata",
          "jobLogStatus",
          "allowedResultRegions",
          "description",
          "tags",
          "autoApprovedChangeRequestTypes",
          "creatorPaymentConfiguration",
          "members",
          "name",
          "creatorMemberAbilities",
          "queryLogStatus",
          "creatorMLMemberAbilities",
          "creatorDisplayName",
          "analyticsEngine",
        ]),
      ),
    },
    input: CreateCollaborationInput,
    output: CreateCollaborationResponseContent,
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorServiceQuotaExceededException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const createCollaborationChangeRequestOperation = () =>
  ({
    name: "CreateCollaborationChangeRequest",
    method: "POST",
    path: "/collaborations/:collaborationIdentifier/changeRequests",
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateCollaborationChangeRequestInput.mapFields(
        pick(["collaborationIdentifier"]),
      ),
      payload: CreateCollaborationChangeRequestInput.mapFields(
        pick(["changes"]),
      ),
    },
    input: CreateCollaborationChangeRequestInput,
    output: CreateCollaborationChangeRequestResponseContent,
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorConflictException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorServiceQuotaExceededException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const createConfiguredAudienceModelAssociationOperation = () =>
  ({
    name: "CreateConfiguredAudienceModelAssociation",
    method: "POST",
    path: "/memberships/:membershipIdentifier/configuredaudiencemodelassociations",
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateConfiguredAudienceModelAssociationInput.mapFields(
        pick(["membershipIdentifier"]),
      ),
      payload: CreateConfiguredAudienceModelAssociationInput.mapFields(
        pick([
          "manageResourcePolicies",
          "configuredAudienceModelArn",
          "configuredAudienceModelAssociationName",
          "description",
          "tags",
        ]),
      ),
    },
    input: CreateConfiguredAudienceModelAssociationInput,
    output: CreateConfiguredAudienceModelAssociationResponseContent,
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorConflictException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorServiceQuotaExceededException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const createConfiguredTableOperation = () =>
  ({
    name: "CreateConfiguredTable",
    method: "POST",
    path: "/configuredTables",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateConfiguredTableInput.mapFields(
        pick([
          "tableReference",
          "analysisMethod",
          "selectedAnalysisMethods",
          "name",
          "description",
          "allowedColumns",
          "tags",
        ]),
      ),
    },
    input: CreateConfiguredTableInput,
    output: CreateConfiguredTableResponseContent,
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorConflictException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorServiceQuotaExceededException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const createConfiguredTableAnalysisRuleOperation = () =>
  ({
    name: "CreateConfiguredTableAnalysisRule",
    method: "POST",
    path: "/configuredTables/:configuredTableIdentifier/analysisRule",
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateConfiguredTableAnalysisRuleInput.mapFields(
        pick(["configuredTableIdentifier"]),
      ),
      payload: CreateConfiguredTableAnalysisRuleInput.mapFields(
        pick(["analysisRuleType", "analysisRulePolicy"]),
      ),
    },
    input: CreateConfiguredTableAnalysisRuleInput,
    output: CreateConfiguredTableAnalysisRuleResponseContent,
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorConflictException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorServiceQuotaExceededException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const createConfiguredTableAssociationOperation = () =>
  ({
    name: "CreateConfiguredTableAssociation",
    method: "POST",
    path: "/memberships/:membershipIdentifier/configuredTableAssociations",
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateConfiguredTableAssociationInput.mapFields(
        pick(["membershipIdentifier"]),
      ),
      payload: CreateConfiguredTableAssociationInput.mapFields(
        pick([
          "configuredTableIdentifier",
          "roleArn",
          "name",
          "description",
          "tags",
        ]),
      ),
    },
    input: CreateConfiguredTableAssociationInput,
    output: CreateConfiguredTableAssociationResponseContent,
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorConflictException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorServiceQuotaExceededException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const createConfiguredTableAssociationAnalysisRuleOperation = () =>
  ({
    name: "CreateConfiguredTableAssociationAnalysisRule",
    method: "POST",
    path: "/memberships/:membershipIdentifier/configuredTableAssociations/:configuredTableAssociationIdentifier/analysisRule",
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateConfiguredTableAssociationAnalysisRuleInput.mapFields(
        pick(["membershipIdentifier", "configuredTableAssociationIdentifier"]),
      ),
      payload: CreateConfiguredTableAssociationAnalysisRuleInput.mapFields(
        pick(["analysisRuleType", "analysisRulePolicy"]),
      ),
    },
    input: CreateConfiguredTableAssociationAnalysisRuleInput,
    output: CreateConfiguredTableAssociationAnalysisRuleResponseContent,
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorConflictException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const createIdMappingTableOperation = () =>
  ({
    name: "CreateIdMappingTable",
    method: "POST",
    path: "/memberships/:membershipIdentifier/idmappingtables",
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateIdMappingTableInput.mapFields(
        pick(["membershipIdentifier"]),
      ),
      payload: CreateIdMappingTableInput.mapFields(
        pick([
          "kmsKeyArn",
          "name",
          "description",
          "inputReferenceConfig",
          "tags",
        ]),
      ),
    },
    input: CreateIdMappingTableInput,
    output: CreateIdMappingTableResponseContent,
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorConflictException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorServiceQuotaExceededException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const createIdNamespaceAssociationOperation = () =>
  ({
    name: "CreateIdNamespaceAssociation",
    method: "POST",
    path: "/memberships/:membershipIdentifier/idnamespaceassociations",
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateIdNamespaceAssociationInput.mapFields(
        pick(["membershipIdentifier"]),
      ),
      payload: CreateIdNamespaceAssociationInput.mapFields(
        pick([
          "idMappingConfig",
          "name",
          "description",
          "inputReferenceConfig",
          "tags",
        ]),
      ),
    },
    input: CreateIdNamespaceAssociationInput,
    output: CreateIdNamespaceAssociationResponseContent,
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorConflictException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorServiceQuotaExceededException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const createIntermediateTableOperation = () =>
  ({
    name: "CreateIntermediateTable",
    method: "POST",
    path: "/memberships/:membershipIdentifier/intermediateTables",
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateIntermediateTableInput.mapFields(
        pick(["membershipIdentifier"]),
      ),
      payload: CreateIntermediateTableInput.mapFields(
        pick([
          "retentionInDays",
          "kmsKeyArn",
          "populationAnalysisConfiguration",
          "name",
          "description",
          "tags",
        ]),
      ),
    },
    input: CreateIntermediateTableInput,
    output: CreateIntermediateTableResponseContent,
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorConflictException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorServiceQuotaExceededException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const createIntermediateTableAnalysisRuleOperation = () =>
  ({
    name: "CreateIntermediateTableAnalysisRule",
    method: "POST",
    path: "/memberships/:membershipIdentifier/intermediateTables/:intermediateTableIdentifier/analysisRule",
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateIntermediateTableAnalysisRuleInput.mapFields(
        pick(["intermediateTableIdentifier", "membershipIdentifier"]),
      ),
      payload: CreateIntermediateTableAnalysisRuleInput.mapFields(
        pick(["analysisRuleType", "analysisRulePolicy"]),
      ),
    },
    input: CreateIntermediateTableAnalysisRuleInput,
    output: CreateIntermediateTableAnalysisRuleResponseContent,
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorConflictException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorServiceQuotaExceededException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const createMembershipOperation = () =>
  ({
    name: "CreateMembership",
    method: "POST",
    path: "/memberships",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateMembershipInput.mapFields(
        pick([
          "isMetricsEnabled",
          "jobLogStatus",
          "queryLogStatus",
          "paymentConfiguration",
          "collaborationIdentifier",
          "defaultResultConfiguration",
          "defaultJobResultConfiguration",
          "tags",
        ]),
      ),
    },
    input: CreateMembershipInput,
    output: CreateMembershipResponseContent,
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorConflictException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorServiceQuotaExceededException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const createPrivacyBudgetTemplateOperation = () =>
  ({
    name: "CreatePrivacyBudgetTemplate",
    method: "POST",
    path: "/memberships/:membershipIdentifier/privacybudgettemplates",
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreatePrivacyBudgetTemplateInput.mapFields(
        pick(["membershipIdentifier"]),
      ),
      payload: CreatePrivacyBudgetTemplateInput.mapFields(
        pick(["autoRefresh", "privacyBudgetType", "parameters", "tags"]),
      ),
    },
    input: CreatePrivacyBudgetTemplateInput,
    output: CreatePrivacyBudgetTemplateResponseContent,
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorConflictException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorServiceQuotaExceededException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const deleteAnalysisTemplateOperation = () =>
  ({
    name: "DeleteAnalysisTemplate",
    method: "DELETE",
    path: "/memberships/:membershipIdentifier/analysistemplates/:analysisTemplateIdentifier",
    rest: {
      status: 204,
    },
    requestFields: {
      params: DeleteAnalysisTemplateInput.mapFields(
        pick(["analysisTemplateIdentifier", "membershipIdentifier"]),
      ),
    },
    input: DeleteAnalysisTemplateInput,
    output: Empty(204),
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const deleteCollaborationOperation = () =>
  ({
    name: "DeleteCollaboration",
    method: "DELETE",
    path: "/collaborations/:collaborationIdentifier",
    rest: {
      status: 204,
    },
    requestFields: {
      params: DeleteCollaborationInput.mapFields(
        pick(["collaborationIdentifier"]),
      ),
    },
    input: DeleteCollaborationInput,
    output: Empty(204),
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const deleteConfiguredAudienceModelAssociationOperation = () =>
  ({
    name: "DeleteConfiguredAudienceModelAssociation",
    method: "DELETE",
    path: "/memberships/:membershipIdentifier/configuredaudiencemodelassociations/:configuredAudienceModelAssociationIdentifier",
    rest: {
      status: 204,
    },
    requestFields: {
      params: DeleteConfiguredAudienceModelAssociationInput.mapFields(
        pick([
          "membershipIdentifier",
          "configuredAudienceModelAssociationIdentifier",
        ]),
      ),
    },
    input: DeleteConfiguredAudienceModelAssociationInput,
    output: Empty(204),
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const deleteConfiguredTableOperation = () =>
  ({
    name: "DeleteConfiguredTable",
    method: "DELETE",
    path: "/configuredTables/:configuredTableIdentifier",
    rest: {
      status: 204,
    },
    requestFields: {
      params: DeleteConfiguredTableInput.mapFields(
        pick(["configuredTableIdentifier"]),
      ),
    },
    input: DeleteConfiguredTableInput,
    output: Empty(204),
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorConflictException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const deleteConfiguredTableAnalysisRuleOperation = () =>
  ({
    name: "DeleteConfiguredTableAnalysisRule",
    method: "DELETE",
    path: "/configuredTables/:configuredTableIdentifier/analysisRule/:analysisRuleType",
    rest: {
      status: 204,
    },
    requestFields: {
      params: DeleteConfiguredTableAnalysisRuleInput.mapFields(
        pick(["configuredTableIdentifier", "analysisRuleType"]),
      ),
    },
    input: DeleteConfiguredTableAnalysisRuleInput,
    output: Empty(204),
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorConflictException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const deleteConfiguredTableAssociationOperation = () =>
  ({
    name: "DeleteConfiguredTableAssociation",
    method: "DELETE",
    path: "/memberships/:membershipIdentifier/configuredTableAssociations/:configuredTableAssociationIdentifier",
    rest: {
      status: 204,
    },
    requestFields: {
      params: DeleteConfiguredTableAssociationInput.mapFields(
        pick(["membershipIdentifier", "configuredTableAssociationIdentifier"]),
      ),
    },
    input: DeleteConfiguredTableAssociationInput,
    output: Empty(204),
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorConflictException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const deleteConfiguredTableAssociationAnalysisRuleOperation = () =>
  ({
    name: "DeleteConfiguredTableAssociationAnalysisRule",
    method: "DELETE",
    path: "/memberships/:membershipIdentifier/configuredTableAssociations/:configuredTableAssociationIdentifier/analysisRule/:analysisRuleType",
    rest: {
      status: 204,
    },
    requestFields: {
      params: DeleteConfiguredTableAssociationAnalysisRuleInput.mapFields(
        pick([
          "membershipIdentifier",
          "configuredTableAssociationIdentifier",
          "analysisRuleType",
        ]),
      ),
    },
    input: DeleteConfiguredTableAssociationAnalysisRuleInput,
    output: Empty(204),
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorConflictException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const deleteIdMappingTableOperation = () =>
  ({
    name: "DeleteIdMappingTable",
    method: "DELETE",
    path: "/memberships/:membershipIdentifier/idmappingtables/:idMappingTableIdentifier",
    rest: {
      status: 204,
    },
    requestFields: {
      params: DeleteIdMappingTableInput.mapFields(
        pick(["idMappingTableIdentifier", "membershipIdentifier"]),
      ),
    },
    input: DeleteIdMappingTableInput,
    output: Empty(204),
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const deleteIdNamespaceAssociationOperation = () =>
  ({
    name: "DeleteIdNamespaceAssociation",
    method: "DELETE",
    path: "/memberships/:membershipIdentifier/idnamespaceassociations/:idNamespaceAssociationIdentifier",
    rest: {
      status: 204,
    },
    requestFields: {
      params: DeleteIdNamespaceAssociationInput.mapFields(
        pick(["idNamespaceAssociationIdentifier", "membershipIdentifier"]),
      ),
    },
    input: DeleteIdNamespaceAssociationInput,
    output: Empty(204),
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const deleteIntermediateTableOperation = () =>
  ({
    name: "DeleteIntermediateTable",
    method: "DELETE",
    path: "/memberships/:membershipIdentifier/intermediateTables/:intermediateTableIdentifier",
    rest: {
      status: 204,
    },
    requestFields: {
      params: DeleteIntermediateTableInput.mapFields(
        pick(["intermediateTableIdentifier", "membershipIdentifier"]),
      ),
    },
    input: DeleteIntermediateTableInput,
    output: Empty(204),
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorConflictException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const deleteIntermediateTableAnalysisRuleOperation = () =>
  ({
    name: "DeleteIntermediateTableAnalysisRule",
    method: "DELETE",
    path: "/memberships/:membershipIdentifier/intermediateTables/:intermediateTableIdentifier/analysisRule/:analysisRuleType",
    rest: {
      status: 204,
    },
    requestFields: {
      params: DeleteIntermediateTableAnalysisRuleInput.mapFields(
        pick([
          "intermediateTableIdentifier",
          "membershipIdentifier",
          "analysisRuleType",
        ]),
      ),
    },
    input: DeleteIntermediateTableAnalysisRuleInput,
    output: Empty(204),
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorConflictException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const deleteMemberOperation = () =>
  ({
    name: "DeleteMember",
    method: "DELETE",
    path: "/collaborations/:collaborationIdentifier/member/:accountId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: DeleteMemberInput.mapFields(
        pick(["accountId", "collaborationIdentifier"]),
      ),
    },
    input: DeleteMemberInput,
    output: Empty(204),
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorConflictException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const deleteMembershipOperation = () =>
  ({
    name: "DeleteMembership",
    method: "DELETE",
    path: "/memberships/:membershipIdentifier",
    rest: {
      status: 204,
    },
    requestFields: {
      params: DeleteMembershipInput.mapFields(pick(["membershipIdentifier"])),
    },
    input: DeleteMembershipInput,
    output: Empty(204),
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorConflictException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const deletePrivacyBudgetTemplateOperation = () =>
  ({
    name: "DeletePrivacyBudgetTemplate",
    method: "DELETE",
    path: "/memberships/:membershipIdentifier/privacybudgettemplates/:privacyBudgetTemplateIdentifier",
    rest: {
      status: 204,
    },
    requestFields: {
      params: DeletePrivacyBudgetTemplateInput.mapFields(
        pick(["membershipIdentifier", "privacyBudgetTemplateIdentifier"]),
      ),
    },
    input: DeletePrivacyBudgetTemplateInput,
    output: Empty(204),
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const disallowIntermediateTableOperation = () =>
  ({
    name: "DisallowIntermediateTable",
    method: "POST",
    path: "/memberships/:membershipIdentifier/disallowIntermediateTable",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DisallowIntermediateTableInput.mapFields(
        pick(["membershipIdentifier"]),
      ),
      payload: DisallowIntermediateTableInput.mapFields(
        pick(["intermediateTableName", "includeDescendants"]),
      ),
    },
    input: DisallowIntermediateTableInput,
    output: Empty(200),
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorConflictException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const getAnalysisLogExportOperation = () =>
  ({
    name: "GetAnalysisLogExport",
    method: "GET",
    path: "/memberships/:membershipIdentifier/analysislogexports/:analysisLogExportIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetAnalysisLogExportInput.mapFields(
        pick(["membershipIdentifier", "analysisLogExportIdentifier"]),
      ),
    },
    input: GetAnalysisLogExportInput,
    output: GetAnalysisLogExportResponseContent,
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const getAnalysisTemplateOperation = () =>
  ({
    name: "GetAnalysisTemplate",
    method: "GET",
    path: "/memberships/:membershipIdentifier/analysistemplates/:analysisTemplateIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetAnalysisTemplateInput.mapFields(
        pick(["analysisTemplateIdentifier", "membershipIdentifier"]),
      ),
    },
    input: GetAnalysisTemplateInput,
    output: GetAnalysisTemplateResponseContent,
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const getCollaborationOperation = () =>
  ({
    name: "GetCollaboration",
    method: "GET",
    path: "/collaborations/:collaborationIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetCollaborationInput.mapFields(
        pick(["collaborationIdentifier"]),
      ),
    },
    input: GetCollaborationInput,
    output: GetCollaborationResponseContent,
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const getCollaborationAnalysisTemplateOperation = () =>
  ({
    name: "GetCollaborationAnalysisTemplate",
    method: "GET",
    path: "/collaborations/:collaborationIdentifier/analysistemplates/:analysisTemplateArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetCollaborationAnalysisTemplateInput.mapFields(
        pick(["collaborationIdentifier", "analysisTemplateArn"]),
      ),
    },
    input: GetCollaborationAnalysisTemplateInput,
    output: GetCollaborationAnalysisTemplateResponseContent,
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const getCollaborationChangeRequestOperation = () =>
  ({
    name: "GetCollaborationChangeRequest",
    method: "GET",
    path: "/collaborations/:collaborationIdentifier/changeRequests/:changeRequestIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetCollaborationChangeRequestInput.mapFields(
        pick(["changeRequestIdentifier", "collaborationIdentifier"]),
      ),
    },
    input: GetCollaborationChangeRequestInput,
    output: GetCollaborationChangeRequestResponseContent,
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const getCollaborationConfiguredAudienceModelAssociationOperation = () =>
  ({
    name: "GetCollaborationConfiguredAudienceModelAssociation",
    method: "GET",
    path: "/collaborations/:collaborationIdentifier/configuredaudiencemodelassociations/:configuredAudienceModelAssociationIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetCollaborationConfiguredAudienceModelAssociationInput.mapFields(
        pick([
          "configuredAudienceModelAssociationIdentifier",
          "collaborationIdentifier",
        ]),
      ),
    },
    input: GetCollaborationConfiguredAudienceModelAssociationInput,
    output: GetCollaborationConfiguredAudienceModelAssociationResponseContent,
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const getCollaborationIdNamespaceAssociationOperation = () =>
  ({
    name: "GetCollaborationIdNamespaceAssociation",
    method: "GET",
    path: "/collaborations/:collaborationIdentifier/idnamespaceassociations/:idNamespaceAssociationIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetCollaborationIdNamespaceAssociationInput.mapFields(
        pick(["idNamespaceAssociationIdentifier", "collaborationIdentifier"]),
      ),
    },
    input: GetCollaborationIdNamespaceAssociationInput,
    output: GetCollaborationIdNamespaceAssociationResponseContent,
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const getCollaborationPrivacyBudgetTemplateOperation = () =>
  ({
    name: "GetCollaborationPrivacyBudgetTemplate",
    method: "GET",
    path: "/collaborations/:collaborationIdentifier/privacybudgettemplates/:privacyBudgetTemplateIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetCollaborationPrivacyBudgetTemplateInput.mapFields(
        pick(["collaborationIdentifier", "privacyBudgetTemplateIdentifier"]),
      ),
    },
    input: GetCollaborationPrivacyBudgetTemplateInput,
    output: GetCollaborationPrivacyBudgetTemplateResponseContent,
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const getConfiguredAudienceModelAssociationOperation = () =>
  ({
    name: "GetConfiguredAudienceModelAssociation",
    method: "GET",
    path: "/memberships/:membershipIdentifier/configuredaudiencemodelassociations/:configuredAudienceModelAssociationIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetConfiguredAudienceModelAssociationInput.mapFields(
        pick([
          "membershipIdentifier",
          "configuredAudienceModelAssociationIdentifier",
        ]),
      ),
    },
    input: GetConfiguredAudienceModelAssociationInput,
    output: GetConfiguredAudienceModelAssociationResponseContent,
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const getConfiguredTableOperation = () =>
  ({
    name: "GetConfiguredTable",
    method: "GET",
    path: "/configuredTables/:configuredTableIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetConfiguredTableInput.mapFields(
        pick(["configuredTableIdentifier"]),
      ),
    },
    input: GetConfiguredTableInput,
    output: GetConfiguredTableResponseContent,
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const getConfiguredTableAnalysisRuleOperation = () =>
  ({
    name: "GetConfiguredTableAnalysisRule",
    method: "GET",
    path: "/configuredTables/:configuredTableIdentifier/analysisRule/:analysisRuleType",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetConfiguredTableAnalysisRuleInput.mapFields(
        pick(["configuredTableIdentifier", "analysisRuleType"]),
      ),
    },
    input: GetConfiguredTableAnalysisRuleInput,
    output: GetConfiguredTableAnalysisRuleResponseContent,
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const getConfiguredTableAssociationOperation = () =>
  ({
    name: "GetConfiguredTableAssociation",
    method: "GET",
    path: "/memberships/:membershipIdentifier/configuredTableAssociations/:configuredTableAssociationIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetConfiguredTableAssociationInput.mapFields(
        pick(["membershipIdentifier", "configuredTableAssociationIdentifier"]),
      ),
    },
    input: GetConfiguredTableAssociationInput,
    output: GetConfiguredTableAssociationResponseContent,
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const getConfiguredTableAssociationAnalysisRuleOperation = () =>
  ({
    name: "GetConfiguredTableAssociationAnalysisRule",
    method: "GET",
    path: "/memberships/:membershipIdentifier/configuredTableAssociations/:configuredTableAssociationIdentifier/analysisRule/:analysisRuleType",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetConfiguredTableAssociationAnalysisRuleInput.mapFields(
        pick([
          "membershipIdentifier",
          "configuredTableAssociationIdentifier",
          "analysisRuleType",
        ]),
      ),
    },
    input: GetConfiguredTableAssociationAnalysisRuleInput,
    output: GetConfiguredTableAssociationAnalysisRuleResponseContent,
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const getIdMappingTableOperation = () =>
  ({
    name: "GetIdMappingTable",
    method: "GET",
    path: "/memberships/:membershipIdentifier/idmappingtables/:idMappingTableIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetIdMappingTableInput.mapFields(
        pick(["idMappingTableIdentifier", "membershipIdentifier"]),
      ),
    },
    input: GetIdMappingTableInput,
    output: GetIdMappingTableResponseContent,
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const getIdNamespaceAssociationOperation = () =>
  ({
    name: "GetIdNamespaceAssociation",
    method: "GET",
    path: "/memberships/:membershipIdentifier/idnamespaceassociations/:idNamespaceAssociationIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetIdNamespaceAssociationInput.mapFields(
        pick(["idNamespaceAssociationIdentifier", "membershipIdentifier"]),
      ),
    },
    input: GetIdNamespaceAssociationInput,
    output: GetIdNamespaceAssociationResponseContent,
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const getIntermediateTableOperation = () =>
  ({
    name: "GetIntermediateTable",
    method: "GET",
    path: "/memberships/:membershipIdentifier/intermediateTables/:intermediateTableIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetIntermediateTableInput.mapFields(
        pick(["intermediateTableIdentifier", "membershipIdentifier"]),
      ),
    },
    input: GetIntermediateTableInput,
    output: GetIntermediateTableResponseContent,
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const getIntermediateTableAnalysisRuleOperation = () =>
  ({
    name: "GetIntermediateTableAnalysisRule",
    method: "GET",
    path: "/memberships/:membershipIdentifier/intermediateTables/:intermediateTableIdentifier/analysisRule/:analysisRuleType",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetIntermediateTableAnalysisRuleInput.mapFields(
        pick([
          "intermediateTableIdentifier",
          "membershipIdentifier",
          "analysisRuleType",
        ]),
      ),
    },
    input: GetIntermediateTableAnalysisRuleInput,
    output: GetIntermediateTableAnalysisRuleResponseContent,
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const getMembershipOperation = () =>
  ({
    name: "GetMembership",
    method: "GET",
    path: "/memberships/:membershipIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetMembershipInput.mapFields(pick(["membershipIdentifier"])),
    },
    input: GetMembershipInput,
    output: GetMembershipResponseContent,
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const getPrivacyBudgetTemplateOperation = () =>
  ({
    name: "GetPrivacyBudgetTemplate",
    method: "GET",
    path: "/memberships/:membershipIdentifier/privacybudgettemplates/:privacyBudgetTemplateIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetPrivacyBudgetTemplateInput.mapFields(
        pick(["membershipIdentifier", "privacyBudgetTemplateIdentifier"]),
      ),
    },
    input: GetPrivacyBudgetTemplateInput,
    output: GetPrivacyBudgetTemplateResponseContent,
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const getProtectedJobOperation = () =>
  ({
    name: "GetProtectedJob",
    method: "GET",
    path: "/memberships/:membershipIdentifier/protectedJobs/:protectedJobIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetProtectedJobInput.mapFields(
        pick(["protectedJobIdentifier", "membershipIdentifier"]),
      ),
    },
    input: GetProtectedJobInput,
    output: GetProtectedJobResponseContent,
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const getProtectedQueryOperation = () =>
  ({
    name: "GetProtectedQuery",
    method: "GET",
    path: "/memberships/:membershipIdentifier/protectedQueries/:protectedQueryIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetProtectedQueryInput.mapFields(
        pick(["protectedQueryIdentifier", "membershipIdentifier"]),
      ),
    },
    input: GetProtectedQueryInput,
    output: GetProtectedQueryResponseContent,
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const getSchemaOperation = () =>
  ({
    name: "GetSchema",
    method: "GET",
    path: "/collaborations/:collaborationIdentifier/schemas/:name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetSchemaInput.mapFields(
        pick(["name", "collaborationIdentifier"]),
      ),
    },
    input: GetSchemaInput,
    output: GetSchemaResponseContent,
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const getSchemaAnalysisRuleOperation = () =>
  ({
    name: "GetSchemaAnalysisRule",
    method: "GET",
    path: "/collaborations/:collaborationIdentifier/schemas/:name/analysisRule/:type",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetSchemaAnalysisRuleInput.mapFields(
        pick(["name", "collaborationIdentifier", "type"]),
      ),
    },
    input: GetSchemaAnalysisRuleInput,
    output: GetSchemaAnalysisRuleResponseContent,
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const listAnalysisLogExportsOperation = () =>
  ({
    name: "ListAnalysisLogExports",
    method: "GET",
    path: "/memberships/:membershipIdentifier/analysislogexports",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListAnalysisLogExportsInput.mapFields(
        pick(["membershipIdentifier"]),
      ),
      query: ListAnalysisLogExportsInput.mapFields(
        pick(["nextToken", "maxResults", "analysisIdentifier", "status"]),
      ),
    },
    input: ListAnalysisLogExportsInput,
    output: ListAnalysisLogExportsResponseContent,
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const listAnalysisTemplatesOperation = () =>
  ({
    name: "ListAnalysisTemplates",
    method: "GET",
    path: "/memberships/:membershipIdentifier/analysistemplates",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListAnalysisTemplatesInput.mapFields(
        pick(["membershipIdentifier"]),
      ),
      query: ListAnalysisTemplatesInput.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: ListAnalysisTemplatesInput,
    output: ListAnalysisTemplatesResponseContent,
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const listCollaborationAnalysisTemplatesOperation = () =>
  ({
    name: "ListCollaborationAnalysisTemplates",
    method: "GET",
    path: "/collaborations/:collaborationIdentifier/analysistemplates",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListCollaborationAnalysisTemplatesInput.mapFields(
        pick(["collaborationIdentifier"]),
      ),
      query: ListCollaborationAnalysisTemplatesInput.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: ListCollaborationAnalysisTemplatesInput,
    output: ListCollaborationAnalysisTemplatesResponseContent,
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const listCollaborationChangeRequestsOperation = () =>
  ({
    name: "ListCollaborationChangeRequests",
    method: "GET",
    path: "/collaborations/:collaborationIdentifier/changeRequests",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListCollaborationChangeRequestsInput.mapFields(
        pick(["collaborationIdentifier"]),
      ),
      query: ListCollaborationChangeRequestsInput.mapFields(
        pick(["nextToken", "maxResults", "status"]),
      ),
    },
    input: ListCollaborationChangeRequestsInput,
    output: ListCollaborationChangeRequestsResponseContent,
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const listCollaborationConfiguredAudienceModelAssociationsOperation = () =>
  ({
    name: "ListCollaborationConfiguredAudienceModelAssociations",
    method: "GET",
    path: "/collaborations/:collaborationIdentifier/configuredaudiencemodelassociations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params:
        ListCollaborationConfiguredAudienceModelAssociationsInput.mapFields(
          pick(["collaborationIdentifier"]),
        ),
      query:
        ListCollaborationConfiguredAudienceModelAssociationsInput.mapFields(
          pick(["nextToken", "maxResults"]),
        ),
    },
    input: ListCollaborationConfiguredAudienceModelAssociationsInput,
    output: ListCollaborationConfiguredAudienceModelAssociationsResponseContent,
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const listCollaborationIdNamespaceAssociationsOperation = () =>
  ({
    name: "ListCollaborationIdNamespaceAssociations",
    method: "GET",
    path: "/collaborations/:collaborationIdentifier/idnamespaceassociations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListCollaborationIdNamespaceAssociationsInput.mapFields(
        pick(["collaborationIdentifier"]),
      ),
      query: ListCollaborationIdNamespaceAssociationsInput.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: ListCollaborationIdNamespaceAssociationsInput,
    output: ListCollaborationIdNamespaceAssociationsResponseContent,
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const listCollaborationPrivacyBudgetTemplatesOperation = () =>
  ({
    name: "ListCollaborationPrivacyBudgetTemplates",
    method: "GET",
    path: "/collaborations/:collaborationIdentifier/privacybudgettemplates",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListCollaborationPrivacyBudgetTemplatesInput.mapFields(
        pick(["collaborationIdentifier"]),
      ),
      query: ListCollaborationPrivacyBudgetTemplatesInput.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: ListCollaborationPrivacyBudgetTemplatesInput,
    output: ListCollaborationPrivacyBudgetTemplatesResponseContent,
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const listCollaborationPrivacyBudgetsOperation = () =>
  ({
    name: "ListCollaborationPrivacyBudgets",
    method: "GET",
    path: "/collaborations/:collaborationIdentifier/privacybudgets",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListCollaborationPrivacyBudgetsInput.mapFields(
        pick(["collaborationIdentifier"]),
      ),
      query: ListCollaborationPrivacyBudgetsInput.mapFields(
        pick([
          "privacyBudgetType",
          "maxResults",
          "nextToken",
          "accessBudgetResourceArn",
        ]),
      ),
    },
    input: ListCollaborationPrivacyBudgetsInput,
    output: ListCollaborationPrivacyBudgetsResponseContent,
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const listCollaborationsOperation = () =>
  ({
    name: "ListCollaborations",
    method: "GET",
    path: "/collaborations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListCollaborationsInput.mapFields(
        pick(["nextToken", "maxResults", "memberStatus"]),
      ),
    },
    input: ListCollaborationsInput,
    output: ListCollaborationsResponseContent,
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const listConfiguredAudienceModelAssociationsOperation = () =>
  ({
    name: "ListConfiguredAudienceModelAssociations",
    method: "GET",
    path: "/memberships/:membershipIdentifier/configuredaudiencemodelassociations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListConfiguredAudienceModelAssociationsInput.mapFields(
        pick(["membershipIdentifier"]),
      ),
      query: ListConfiguredAudienceModelAssociationsInput.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: ListConfiguredAudienceModelAssociationsInput,
    output: ListConfiguredAudienceModelAssociationsResponseContent,
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const listConfiguredTableAssociationsOperation = () =>
  ({
    name: "ListConfiguredTableAssociations",
    method: "GET",
    path: "/memberships/:membershipIdentifier/configuredTableAssociations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListConfiguredTableAssociationsInput.mapFields(
        pick(["membershipIdentifier"]),
      ),
      query: ListConfiguredTableAssociationsInput.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: ListConfiguredTableAssociationsInput,
    output: ListConfiguredTableAssociationsResponseContent,
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const listConfiguredTablesOperation = () =>
  ({
    name: "ListConfiguredTables",
    method: "GET",
    path: "/configuredTables",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListConfiguredTablesInput.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: ListConfiguredTablesInput,
    output: ListConfiguredTablesResponseContent,
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const listIdMappingTablesOperation = () =>
  ({
    name: "ListIdMappingTables",
    method: "GET",
    path: "/memberships/:membershipIdentifier/idmappingtables",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListIdMappingTablesInput.mapFields(
        pick(["membershipIdentifier"]),
      ),
      query: ListIdMappingTablesInput.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: ListIdMappingTablesInput,
    output: ListIdMappingTablesResponseContent,
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const listIdNamespaceAssociationsOperation = () =>
  ({
    name: "ListIdNamespaceAssociations",
    method: "GET",
    path: "/memberships/:membershipIdentifier/idnamespaceassociations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListIdNamespaceAssociationsInput.mapFields(
        pick(["membershipIdentifier"]),
      ),
      query: ListIdNamespaceAssociationsInput.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: ListIdNamespaceAssociationsInput,
    output: ListIdNamespaceAssociationsResponseContent,
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const listIntermediateTableVersionsOperation = () =>
  ({
    name: "ListIntermediateTableVersions",
    method: "GET",
    path: "/memberships/:membershipIdentifier/intermediateTables/:intermediateTableIdentifier/versions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListIntermediateTableVersionsInput.mapFields(
        pick(["intermediateTableIdentifier", "membershipIdentifier"]),
      ),
      query: ListIntermediateTableVersionsInput.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: ListIntermediateTableVersionsInput,
    output: ListIntermediateTableVersionsResponseContent,
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const listIntermediateTablesOperation = () =>
  ({
    name: "ListIntermediateTables",
    method: "GET",
    path: "/memberships/:membershipIdentifier/intermediateTables",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListIntermediateTablesInput.mapFields(
        pick(["membershipIdentifier"]),
      ),
      query: ListIntermediateTablesInput.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: ListIntermediateTablesInput,
    output: ListIntermediateTablesResponseContent,
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const listMembersOperation = () =>
  ({
    name: "ListMembers",
    method: "GET",
    path: "/collaborations/:collaborationIdentifier/members",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListMembersInput.mapFields(pick(["collaborationIdentifier"])),
      query: ListMembersInput.mapFields(pick(["nextToken", "maxResults"])),
    },
    input: ListMembersInput,
    output: ListMembersResponseContent,
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const listMembershipsOperation = () =>
  ({
    name: "ListMemberships",
    method: "GET",
    path: "/memberships",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListMembershipsInput.mapFields(
        pick(["nextToken", "maxResults", "status"]),
      ),
    },
    input: ListMembershipsInput,
    output: ListMembershipsResponseContent,
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const listPrivacyBudgetTemplatesOperation = () =>
  ({
    name: "ListPrivacyBudgetTemplates",
    method: "GET",
    path: "/memberships/:membershipIdentifier/privacybudgettemplates",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListPrivacyBudgetTemplatesInput.mapFields(
        pick(["membershipIdentifier"]),
      ),
      query: ListPrivacyBudgetTemplatesInput.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: ListPrivacyBudgetTemplatesInput,
    output: ListPrivacyBudgetTemplatesResponseContent,
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const listPrivacyBudgetsOperation = () =>
  ({
    name: "ListPrivacyBudgets",
    method: "GET",
    path: "/memberships/:membershipIdentifier/privacybudgets",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListPrivacyBudgetsInput.mapFields(pick(["membershipIdentifier"])),
      query: ListPrivacyBudgetsInput.mapFields(
        pick([
          "privacyBudgetType",
          "nextToken",
          "maxResults",
          "accessBudgetResourceArn",
        ]),
      ),
    },
    input: ListPrivacyBudgetsInput,
    output: ListPrivacyBudgetsResponseContent,
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const listProtectedJobsOperation = () =>
  ({
    name: "ListProtectedJobs",
    method: "GET",
    path: "/memberships/:membershipIdentifier/protectedJobs",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListProtectedJobsInput.mapFields(pick(["membershipIdentifier"])),
      query: ListProtectedJobsInput.mapFields(
        pick(["nextToken", "maxResults", "status"]),
      ),
    },
    input: ListProtectedJobsInput,
    output: ListProtectedJobsResponseContent,
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const listProtectedQueriesOperation = () =>
  ({
    name: "ListProtectedQueries",
    method: "GET",
    path: "/memberships/:membershipIdentifier/protectedQueries",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListProtectedQueriesInput.mapFields(
        pick(["membershipIdentifier"]),
      ),
      query: ListProtectedQueriesInput.mapFields(
        pick(["nextToken", "maxResults", "status"]),
      ),
    },
    input: ListProtectedQueriesInput,
    output: ListProtectedQueriesResponseContent,
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const listSchemasOperation = () =>
  ({
    name: "ListSchemas",
    method: "GET",
    path: "/collaborations/:collaborationIdentifier/schemas",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListSchemasInput.mapFields(pick(["collaborationIdentifier"])),
      query: ListSchemasInput.mapFields(
        pick(["nextToken", "maxResults", "schemaType"]),
      ),
    },
    input: ListSchemasInput,
    output: ListSchemasResponseContent,
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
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
      params: ListTagsForResourceInput.mapFields(pick(["resourceArn"])),
    },
    input: ListTagsForResourceInput,
    output: ListTagsForResourceResponseContent,
    errors: [
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const populateIdMappingTableOperation = () =>
  ({
    name: "PopulateIdMappingTable",
    method: "POST",
    path: "/memberships/:membershipIdentifier/idmappingtables/:idMappingTableIdentifier/populate",
    rest: {
      status: 200,
    },
    requestFields: {
      params: PopulateIdMappingTableInput.mapFields(
        pick(["idMappingTableIdentifier", "membershipIdentifier"]),
      ),
      payload: PopulateIdMappingTableInput.mapFields(pick(["jobType"])),
    },
    input: PopulateIdMappingTableInput,
    output: PopulateIdMappingTableResponseContent,
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorConflictException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorServiceQuotaExceededException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const populateIntermediateTableOperation = () =>
  ({
    name: "PopulateIntermediateTable",
    method: "POST",
    path: "/memberships/:membershipIdentifier/intermediateTables/:intermediateTableIdentifier/populate",
    rest: {
      status: 200,
    },
    requestFields: {
      params: PopulateIntermediateTableInput.mapFields(
        pick(["intermediateTableIdentifier", "membershipIdentifier"]),
      ),
      payload: PopulateIntermediateTableInput.mapFields(
        pick(["computeConfiguration", "analysisPayerAccountId", "parameters"]),
      ),
    },
    input: PopulateIntermediateTableInput,
    output: PopulateIntermediateTableResponseContent,
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorConflictException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorServiceQuotaExceededException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const previewPrivacyImpactOperation = () =>
  ({
    name: "PreviewPrivacyImpact",
    method: "POST",
    path: "/memberships/:membershipIdentifier/previewprivacyimpact",
    rest: {
      status: 200,
    },
    requestFields: {
      params: PreviewPrivacyImpactInput.mapFields(
        pick(["membershipIdentifier"]),
      ),
      payload: PreviewPrivacyImpactInput.mapFields(pick(["parameters"])),
    },
    input: PreviewPrivacyImpactInput,
    output: PreviewPrivacyImpactResponseContent,
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const startAnalysisLogExportOperation = () =>
  ({
    name: "StartAnalysisLogExport",
    method: "POST",
    path: "/memberships/:membershipIdentifier/analysislogexports",
    rest: {
      status: 200,
    },
    requestFields: {
      params: StartAnalysisLogExportInput.mapFields(
        pick(["membershipIdentifier"]),
      ),
      payload: StartAnalysisLogExportInput.mapFields(
        pick(["resultConfiguration", "analysisId", "analysisType"]),
      ),
    },
    input: StartAnalysisLogExportInput,
    output: StartAnalysisLogExportResponseContent,
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorServiceQuotaExceededException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const startProtectedJobOperation = () =>
  ({
    name: "StartProtectedJob",
    method: "POST",
    path: "/memberships/:membershipIdentifier/protectedJobs",
    rest: {
      status: 200,
    },
    requestFields: {
      params: StartProtectedJobInput.mapFields(pick(["membershipIdentifier"])),
      payload: StartProtectedJobInput.mapFields(
        pick([
          "resultConfiguration",
          "jobComputePayerAccountId",
          "computeConfiguration",
          "jobParameters",
          "type",
        ]),
      ),
    },
    input: StartProtectedJobInput,
    output: StartProtectedJobResponseContent,
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorServiceQuotaExceededException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const startProtectedQueryOperation = () =>
  ({
    name: "StartProtectedQuery",
    method: "POST",
    path: "/memberships/:membershipIdentifier/protectedQueries",
    rest: {
      status: 200,
    },
    requestFields: {
      params: StartProtectedQueryInput.mapFields(
        pick(["membershipIdentifier"]),
      ),
      payload: StartProtectedQueryInput.mapFields(
        pick([
          "resultConfiguration",
          "computeConfiguration",
          "sqlParameters",
          "type",
          "queryComputePayerAccountId",
        ]),
      ),
    },
    input: StartProtectedQueryInput,
    output: StartProtectedQueryResponseContent,
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorServiceQuotaExceededException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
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
      params: TagResourceInput.mapFields(pick(["resourceArn"])),
      payload: TagResourceInput.mapFields(pick(["tags"])),
    },
    input: TagResourceInput,
    output: Empty(200),
    errors: [
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorValidationException,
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
      params: UntagResourceInput.mapFields(pick(["resourceArn"])),
      query: UntagResourceInput.mapFields(pick(["tagKeys"])),
    },
    input: UntagResourceInput,
    output: Empty(200),
    errors: [
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const updateAnalysisTemplateOperation = () =>
  ({
    name: "UpdateAnalysisTemplate",
    method: "PATCH",
    path: "/memberships/:membershipIdentifier/analysistemplates/:analysisTemplateIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateAnalysisTemplateInput.mapFields(
        pick(["analysisTemplateIdentifier", "membershipIdentifier"]),
      ),
      payload: UpdateAnalysisTemplateInput.mapFields(pick(["description"])),
    },
    input: UpdateAnalysisTemplateInput,
    output: UpdateAnalysisTemplateResponseContent,
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const updateCollaborationOperation = () =>
  ({
    name: "UpdateCollaboration",
    method: "PATCH",
    path: "/collaborations/:collaborationIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateCollaborationInput.mapFields(
        pick(["collaborationIdentifier"]),
      ),
      payload: UpdateCollaborationInput.mapFields(
        pick(["name", "description", "analyticsEngine"]),
      ),
    },
    input: UpdateCollaborationInput,
    output: UpdateCollaborationResponseContent,
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const updateCollaborationChangeRequestOperation = () =>
  ({
    name: "UpdateCollaborationChangeRequest",
    method: "PATCH",
    path: "/collaborations/:collaborationIdentifier/changeRequests/:changeRequestIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateCollaborationChangeRequestInput.mapFields(
        pick(["changeRequestIdentifier", "collaborationIdentifier"]),
      ),
      payload: UpdateCollaborationChangeRequestInput.mapFields(
        pick(["action"]),
      ),
    },
    input: UpdateCollaborationChangeRequestInput,
    output: UpdateCollaborationChangeRequestResponseContent,
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorConflictException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const updateConfiguredAudienceModelAssociationOperation = () =>
  ({
    name: "UpdateConfiguredAudienceModelAssociation",
    method: "PATCH",
    path: "/memberships/:membershipIdentifier/configuredaudiencemodelassociations/:configuredAudienceModelAssociationIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateConfiguredAudienceModelAssociationInput.mapFields(
        pick([
          "membershipIdentifier",
          "configuredAudienceModelAssociationIdentifier",
        ]),
      ),
      payload: UpdateConfiguredAudienceModelAssociationInput.mapFields(
        pick(["name", "description"]),
      ),
    },
    input: UpdateConfiguredAudienceModelAssociationInput,
    output: UpdateConfiguredAudienceModelAssociationResponseContent,
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const updateConfiguredTableOperation = () =>
  ({
    name: "UpdateConfiguredTable",
    method: "PATCH",
    path: "/configuredTables/:configuredTableIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateConfiguredTableInput.mapFields(
        pick(["configuredTableIdentifier"]),
      ),
      payload: UpdateConfiguredTableInput.mapFields(
        pick([
          "tableReference",
          "analysisMethod",
          "selectedAnalysisMethods",
          "name",
          "description",
          "allowedColumns",
        ]),
      ),
    },
    input: UpdateConfiguredTableInput,
    output: UpdateConfiguredTableResponseContent,
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorConflictException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorServiceQuotaExceededException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const updateConfiguredTableAnalysisRuleOperation = () =>
  ({
    name: "UpdateConfiguredTableAnalysisRule",
    method: "PATCH",
    path: "/configuredTables/:configuredTableIdentifier/analysisRule/:analysisRuleType",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateConfiguredTableAnalysisRuleInput.mapFields(
        pick(["configuredTableIdentifier", "analysisRuleType"]),
      ),
      payload: UpdateConfiguredTableAnalysisRuleInput.mapFields(
        pick(["analysisRulePolicy"]),
      ),
    },
    input: UpdateConfiguredTableAnalysisRuleInput,
    output: UpdateConfiguredTableAnalysisRuleResponseContent,
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorConflictException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorServiceQuotaExceededException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const updateConfiguredTableAssociationOperation = () =>
  ({
    name: "UpdateConfiguredTableAssociation",
    method: "PATCH",
    path: "/memberships/:membershipIdentifier/configuredTableAssociations/:configuredTableAssociationIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateConfiguredTableAssociationInput.mapFields(
        pick(["membershipIdentifier", "configuredTableAssociationIdentifier"]),
      ),
      payload: UpdateConfiguredTableAssociationInput.mapFields(
        pick(["roleArn", "description"]),
      ),
    },
    input: UpdateConfiguredTableAssociationInput,
    output: UpdateConfiguredTableAssociationResponseContent,
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorConflictException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const updateConfiguredTableAssociationAnalysisRuleOperation = () =>
  ({
    name: "UpdateConfiguredTableAssociationAnalysisRule",
    method: "PATCH",
    path: "/memberships/:membershipIdentifier/configuredTableAssociations/:configuredTableAssociationIdentifier/analysisRule/:analysisRuleType",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateConfiguredTableAssociationAnalysisRuleInput.mapFields(
        pick([
          "membershipIdentifier",
          "configuredTableAssociationIdentifier",
          "analysisRuleType",
        ]),
      ),
      payload: UpdateConfiguredTableAssociationAnalysisRuleInput.mapFields(
        pick(["analysisRulePolicy"]),
      ),
    },
    input: UpdateConfiguredTableAssociationAnalysisRuleInput,
    output: UpdateConfiguredTableAssociationAnalysisRuleResponseContent,
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorConflictException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const updateIdMappingTableOperation = () =>
  ({
    name: "UpdateIdMappingTable",
    method: "PATCH",
    path: "/memberships/:membershipIdentifier/idmappingtables/:idMappingTableIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateIdMappingTableInput.mapFields(
        pick(["idMappingTableIdentifier", "membershipIdentifier"]),
      ),
      payload: UpdateIdMappingTableInput.mapFields(
        pick(["kmsKeyArn", "description"]),
      ),
    },
    input: UpdateIdMappingTableInput,
    output: UpdateIdMappingTableResponseContent,
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const updateIdNamespaceAssociationOperation = () =>
  ({
    name: "UpdateIdNamespaceAssociation",
    method: "PATCH",
    path: "/memberships/:membershipIdentifier/idnamespaceassociations/:idNamespaceAssociationIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateIdNamespaceAssociationInput.mapFields(
        pick(["idNamespaceAssociationIdentifier", "membershipIdentifier"]),
      ),
      payload: UpdateIdNamespaceAssociationInput.mapFields(
        pick(["idMappingConfig", "name", "description"]),
      ),
    },
    input: UpdateIdNamespaceAssociationInput,
    output: UpdateIdNamespaceAssociationResponseContent,
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const updateIntermediateTableOperation = () =>
  ({
    name: "UpdateIntermediateTable",
    method: "PATCH",
    path: "/memberships/:membershipIdentifier/intermediateTables/:intermediateTableIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateIntermediateTableInput.mapFields(
        pick(["intermediateTableIdentifier", "membershipIdentifier"]),
      ),
      payload: UpdateIntermediateTableInput.mapFields(
        pick(["kmsKeyArn", "columns", "description"]),
      ),
    },
    input: UpdateIntermediateTableInput,
    output: UpdateIntermediateTableResponseContent,
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const updateIntermediateTableAnalysisRuleOperation = () =>
  ({
    name: "UpdateIntermediateTableAnalysisRule",
    method: "PATCH",
    path: "/memberships/:membershipIdentifier/intermediateTables/:intermediateTableIdentifier/analysisRule/:analysisRuleType",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateIntermediateTableAnalysisRuleInput.mapFields(
        pick([
          "intermediateTableIdentifier",
          "membershipIdentifier",
          "analysisRuleType",
        ]),
      ),
      payload: UpdateIntermediateTableAnalysisRuleInput.mapFields(
        pick(["analysisRulePolicy"]),
      ),
    },
    input: UpdateIntermediateTableAnalysisRuleInput,
    output: UpdateIntermediateTableAnalysisRuleResponseContent,
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorConflictException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const updateMembershipOperation = () =>
  ({
    name: "UpdateMembership",
    method: "PATCH",
    path: "/memberships/:membershipIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateMembershipInput.mapFields(pick(["membershipIdentifier"])),
      payload: UpdateMembershipInput.mapFields(
        pick([
          "jobLogStatus",
          "membershipPaymentConfiguration",
          "queryLogStatus",
          "defaultResultConfiguration",
          "defaultJobResultConfiguration",
        ]),
      ),
    },
    input: UpdateMembershipInput,
    output: UpdateMembershipResponseContent,
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorConflictException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const updatePrivacyBudgetTemplateOperation = () =>
  ({
    name: "UpdatePrivacyBudgetTemplate",
    method: "PATCH",
    path: "/memberships/:membershipIdentifier/privacybudgettemplates/:privacyBudgetTemplateIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdatePrivacyBudgetTemplateInput.mapFields(
        pick(["membershipIdentifier", "privacyBudgetTemplateIdentifier"]),
      ),
      payload: UpdatePrivacyBudgetTemplateInput.mapFields(
        pick(["privacyBudgetType", "parameters"]),
      ),
    },
    input: UpdatePrivacyBudgetTemplateInput,
    output: UpdatePrivacyBudgetTemplateResponseContent,
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorConflictException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const updateProtectedJobOperation = () =>
  ({
    name: "UpdateProtectedJob",
    method: "PATCH",
    path: "/memberships/:membershipIdentifier/protectedJobs/:protectedJobIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateProtectedJobInput.mapFields(
        pick(["protectedJobIdentifier", "membershipIdentifier"]),
      ),
      payload: UpdateProtectedJobInput.mapFields(pick(["targetStatus"])),
    },
    input: UpdateProtectedJobInput,
    output: UpdateProtectedJobResponseContent,
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorConflictException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

const updateProtectedQueryOperation = () =>
  ({
    name: "UpdateProtectedQuery",
    method: "PATCH",
    path: "/memberships/:membershipIdentifier/protectedQueries/:protectedQueryIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateProtectedQueryInput.mapFields(
        pick(["protectedQueryIdentifier", "membershipIdentifier"]),
      ),
      payload: UpdateProtectedQueryInput.mapFields(pick(["targetStatus"])),
    },
    input: UpdateProtectedQueryInput,
    output: UpdateProtectedQueryResponseContent,
    errors: [
      cleanRoomsErrorAccessDeniedException,
      cleanRoomsErrorConflictException,
      cleanRoomsErrorInternalServerException,
      cleanRoomsErrorResourceNotFoundException,
      cleanRoomsErrorThrottlingException,
      cleanRoomsErrorValidationException,
    ],
  }) as const;

/** Retrieves multiple analysis templates within a collaboration by their Amazon Resource Names (ARNs). */
export const makeBatchGetCollaborationAnalysisTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      batchGetCollaborationAnalysisTemplateOperation(),
    ),
  );

/** Retrieves multiple schemas by their identifiers. */
export const makeBatchGetSchema = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(batchGetSchemaOperation()),
  );

/** Retrieves multiple analysis rule schemas. */
export const makeBatchGetSchemaAnalysisRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(batchGetSchemaAnalysisRuleOperation()),
  );

/** Creates a new analysis template. */
export const makeCreateAnalysisTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(createAnalysisTemplateOperation()),
  );

/** Creates a new collaboration. */
export const makeCreateCollaboration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(createCollaborationOperation()),
  );

/** Creates a new change request to modify an existing collaboration. This enables post-creation modifications to collaborations through a structured API-driven approach. */
export const makeCreateCollaborationChangeRequest = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      createCollaborationChangeRequestOperation(),
    ),
  );

/** Provides the details necessary to create a configured audience model association. */
export const makeCreateConfiguredAudienceModelAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      createConfiguredAudienceModelAssociationOperation(),
    ),
  );

/** Creates a new configured table resource. */
export const makeCreateConfiguredTable = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(createConfiguredTableOperation()),
  );

/** Creates a new analysis rule for a configured table. Currently, only one analysis rule can be created for a given configured table. */
export const makeCreateConfiguredTableAnalysisRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      createConfiguredTableAnalysisRuleOperation(),
    ),
  );

/** Creates a configured table association. A configured table association links a configured table with a collaboration. */
export const makeCreateConfiguredTableAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      createConfiguredTableAssociationOperation(),
    ),
  );

/** Creates a new analysis rule for an associated configured table. */
export const makeCreateConfiguredTableAssociationAnalysisRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      createConfiguredTableAssociationAnalysisRuleOperation(),
    ),
  );

/** Creates an ID mapping table. */
export const makeCreateIdMappingTable = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(createIdMappingTableOperation()),
  );

/** Creates an ID namespace association. */
export const makeCreateIdNamespaceAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      createIdNamespaceAssociationOperation(),
    ),
  );

/** Creates an intermediate table in a membership. The intermediate table is owned by the member with the CAN_QUERY ability. To populate the table with results, use PopulateIntermediateTable. */
export const makeCreateIntermediateTable = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(createIntermediateTableOperation()),
  );

/** Creates an analysis rule for an intermediate table. Only the CUSTOM analysis rule type is supported. Only the intermediate table owner can call this operation. */
export const makeCreateIntermediateTableAnalysisRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      createIntermediateTableAnalysisRuleOperation(),
    ),
  );

/** Creates a membership for a specific collaboration identifier and joins the collaboration. */
export const makeCreateMembership = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(createMembershipOperation()),
  );

/** Creates a privacy budget template for a specified collaboration. Each collaboration can have only one privacy budget template. If you need to change the privacy budget template, use the UpdatePrivacyBudgetTemplate operation. */
export const makeCreatePrivacyBudgetTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      createPrivacyBudgetTemplateOperation(),
    ),
  );

/** Deletes an analysis template. Success means AWS accepted the request. */
export const makeDeleteAnalysisTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(deleteAnalysisTemplateOperation()),
  );

/** Deletes a collaboration. It can only be called by the collaboration owner. Success means AWS accepted the request. */
export const makeDeleteCollaboration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(deleteCollaborationOperation()),
  );

/** Provides the information necessary to delete a configured audience model association. Success means AWS accepted the request. */
export const makeDeleteConfiguredAudienceModelAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      deleteConfiguredAudienceModelAssociationOperation(),
    ),
  );

/** Deletes a configured table. Success means AWS accepted the request. */
export const makeDeleteConfiguredTable = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(deleteConfiguredTableOperation()),
  );

/** Deletes a configured table analysis rule. Success means AWS accepted the request. */
export const makeDeleteConfiguredTableAnalysisRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      deleteConfiguredTableAnalysisRuleOperation(),
    ),
  );

/** Deletes a configured table association. Success means AWS accepted the request. */
export const makeDeleteConfiguredTableAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      deleteConfiguredTableAssociationOperation(),
    ),
  );

/** Deletes an analysis rule for a configured table association. Success means AWS accepted the request. */
export const makeDeleteConfiguredTableAssociationAnalysisRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      deleteConfiguredTableAssociationAnalysisRuleOperation(),
    ),
  );

/** Deletes an ID mapping table. Success means AWS accepted the request. */
export const makeDeleteIdMappingTable = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(deleteIdMappingTableOperation()),
  );

/** Deletes an ID namespace association. Success means AWS accepted the request. */
export const makeDeleteIdNamespaceAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      deleteIdNamespaceAssociationOperation(),
    ),
  );

/** Deletes an intermediate table. The delete is idempotent. Only the intermediate table owner can call this operation. Success means AWS accepted the request. */
export const makeDeleteIntermediateTable = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(deleteIntermediateTableOperation()),
  );

/** Deletes an analysis rule from an intermediate table. After the analysis rule is deleted, the intermediate table becomes unqueryable until a new analysis rule is attached. Only the intermediate table owner can call this operation. Success means AWS accepted the request. */
export const makeDeleteIntermediateTableAnalysisRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      deleteIntermediateTableAnalysisRuleOperation(),
    ),
  );

/** Removes the specified member from a collaboration. The removed member is placed in the Removed status and can't interact with the collaboration. The removed member's data is inaccessible to active members of the collaboration. Success means AWS accepted the request. */
export const makeDeleteMember = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(deleteMemberOperation()),
  );

/** Deletes a specified membership. All resources under a membership must be deleted. Success means AWS accepted the request. */
export const makeDeleteMembership = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(deleteMembershipOperation()),
  );

/** Deletes a privacy budget template for a specified collaboration. Success means AWS accepted the request. */
export const makeDeletePrivacyBudgetTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      deletePrivacyBudgetTemplateOperation(),
    ),
  );

/** Marks an intermediate table as invalid when it references the caller's base table. The data provider (base table owner) calls this operation, not the intermediate table owner. By default, the operation also marks all descendant intermediate tables as invalid. Success means AWS accepted the request. */
export const makeDisallowIntermediateTable = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(disallowIntermediateTableOperation()),
  );

/** Returns information about an analysis log export, including its current status and, if the export failed, the reason for the failure. */
export const makeGetAnalysisLogExport = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(getAnalysisLogExportOperation()),
  );

/** Retrieves an analysis template. */
export const makeGetAnalysisTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(getAnalysisTemplateOperation()),
  );

/** Returns metadata about a collaboration. */
export const makeGetCollaboration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(getCollaborationOperation()),
  );

/** Retrieves an analysis template within a collaboration. */
export const makeGetCollaborationAnalysisTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      getCollaborationAnalysisTemplateOperation(),
    ),
  );

/** Retrieves detailed information about a specific collaboration change request. */
export const makeGetCollaborationChangeRequest = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      getCollaborationChangeRequestOperation(),
    ),
  );

/** Retrieves a configured audience model association within a collaboration. */
export const makeGetCollaborationConfiguredAudienceModelAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      getCollaborationConfiguredAudienceModelAssociationOperation(),
    ),
  );

/** Retrieves an ID namespace association from a specific collaboration. */
export const makeGetCollaborationIdNamespaceAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      getCollaborationIdNamespaceAssociationOperation(),
    ),
  );

/** Returns details about a specified privacy budget template. */
export const makeGetCollaborationPrivacyBudgetTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      getCollaborationPrivacyBudgetTemplateOperation(),
    ),
  );

/** Returns information about a configured audience model association. */
export const makeGetConfiguredAudienceModelAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      getConfiguredAudienceModelAssociationOperation(),
    ),
  );

/** Retrieves a configured table. */
export const makeGetConfiguredTable = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(getConfiguredTableOperation()),
  );

/** Retrieves a configured table analysis rule. */
export const makeGetConfiguredTableAnalysisRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      getConfiguredTableAnalysisRuleOperation(),
    ),
  );

/** Retrieves a configured table association. */
export const makeGetConfiguredTableAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      getConfiguredTableAssociationOperation(),
    ),
  );

/** Retrieves the analysis rule for a configured table association. */
export const makeGetConfiguredTableAssociationAnalysisRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      getConfiguredTableAssociationAnalysisRuleOperation(),
    ),
  );

/** Retrieves an ID mapping table. */
export const makeGetIdMappingTable = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(getIdMappingTableOperation()),
  );

/** Retrieves an ID namespace association. */
export const makeGetIdNamespaceAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(getIdNamespaceAssociationOperation()),
  );

/** Retrieves an intermediate table. Returns the full details of the intermediate table, including schema, table dependencies, inherited constraints, child resources, and status. Only the intermediate table owner can call this operation. */
export const makeGetIntermediateTable = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(getIntermediateTableOperation()),
  );

/** Retrieves the analysis rule for an intermediate table. */
export const makeGetIntermediateTableAnalysisRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      getIntermediateTableAnalysisRuleOperation(),
    ),
  );

/** Retrieves a specified membership for an identifier. */
export const makeGetMembership = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(getMembershipOperation()),
  );

/** Returns details for a specified privacy budget template. */
export const makeGetPrivacyBudgetTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(getPrivacyBudgetTemplateOperation()),
  );

/** Returns job processing metadata. */
export const makeGetProtectedJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(getProtectedJobOperation()),
  );

/** Returns query processing metadata. */
export const makeGetProtectedQuery = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(getProtectedQueryOperation()),
  );

/** Retrieves the schema for a relation within a collaboration. */
export const makeGetSchema = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(getSchemaOperation()),
  );

/** Retrieves a schema analysis rule. */
export const makeGetSchemaAnalysisRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(getSchemaAnalysisRuleOperation()),
  );

/** Lists analysis log exports, sorted by the most recent export. Results are paginated. Use the nextToken parameter to retrieve additional results. This call returns one page. Use listAnalysisLogExportsPages to read subsequent pages. */
export const makeListAnalysisLogExports = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(listAnalysisLogExportsOperation()),
  );

/** Lists analysis templates that the caller owns. This call returns one page. Use listAnalysisTemplatesPages to read subsequent pages. */
export const makeListAnalysisTemplates = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(listAnalysisTemplatesOperation()),
  );

/** Lists analysis templates within a collaboration. This call returns one page. Use listCollaborationAnalysisTemplatesPages to read subsequent pages. */
export const makeListCollaborationAnalysisTemplates = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      listCollaborationAnalysisTemplatesOperation(),
    ),
  );

/** Lists all change requests for a collaboration with pagination support. Returns change requests sorted by creation time. This call returns one page. Use listCollaborationChangeRequestsPages to read subsequent pages. */
export const makeListCollaborationChangeRequests = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      listCollaborationChangeRequestsOperation(),
    ),
  );

/** Lists configured audience model associations within a collaboration. This call returns one page. Use listCollaborationConfiguredAudienceModelAssociationsPages to read subsequent pages. */
export const makeListCollaborationConfiguredAudienceModelAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      listCollaborationConfiguredAudienceModelAssociationsOperation(),
    ),
  );

/** Returns a list of the ID namespace associations in a collaboration. This call returns one page. Use listCollaborationIdNamespaceAssociationsPages to read subsequent pages. */
export const makeListCollaborationIdNamespaceAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      listCollaborationIdNamespaceAssociationsOperation(),
    ),
  );

/** Returns an array that summarizes each privacy budget template in a specified collaboration. This call returns one page. Use listCollaborationPrivacyBudgetTemplatesPages to read subsequent pages. */
export const makeListCollaborationPrivacyBudgetTemplates = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      listCollaborationPrivacyBudgetTemplatesOperation(),
    ),
  );

/** Returns an array that summarizes each privacy budget in a specified collaboration. The summary includes the collaboration ARN, creation time, creating account, and privacy budget details. This call returns one page. Use listCollaborationPrivacyBudgetsPages to read subsequent pages. */
export const makeListCollaborationPrivacyBudgets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      listCollaborationPrivacyBudgetsOperation(),
    ),
  );

/** Lists collaborations the caller owns, is active in, or has been invited to. This call returns one page. Use listCollaborationsPages to read subsequent pages. */
export const makeListCollaborations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(listCollaborationsOperation()),
  );

/** Lists information about requested configured audience model associations. This call returns one page. Use listConfiguredAudienceModelAssociationsPages to read subsequent pages. */
export const makeListConfiguredAudienceModelAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      listConfiguredAudienceModelAssociationsOperation(),
    ),
  );

/** Lists configured table associations for a membership. This call returns one page. Use listConfiguredTableAssociationsPages to read subsequent pages. */
export const makeListConfiguredTableAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      listConfiguredTableAssociationsOperation(),
    ),
  );

/** Lists configured tables. This call returns one page. Use listConfiguredTablesPages to read subsequent pages. */
export const makeListConfiguredTables = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(listConfiguredTablesOperation()),
  );

/** Returns a list of ID mapping tables. This call returns one page. Use listIdMappingTablesPages to read subsequent pages. */
export const makeListIdMappingTables = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(listIdMappingTablesOperation()),
  );

/** Returns a list of ID namespace associations. This call returns one page. Use listIdNamespaceAssociationsPages to read subsequent pages. */
export const makeListIdNamespaceAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      listIdNamespaceAssociationsOperation(),
    ),
  );

/** Lists the version history of an intermediate table. Each call to PopulateIntermediateTable creates a new version. We recommend using pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listIntermediateTableVersionsPages to read subsequent pages. */
export const makeListIntermediateTableVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      listIntermediateTableVersionsOperation(),
    ),
  );

/** Lists intermediate tables owned by the caller in a membership. We recommend using pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listIntermediateTablesPages to read subsequent pages. */
export const makeListIntermediateTables = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(listIntermediateTablesOperation()),
  );

/** Lists all members within a collaboration. This call returns one page. Use listMembersPages to read subsequent pages. */
export const makeListMembers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(listMembersOperation()),
  );

/** Lists all memberships resources within the caller's account. This call returns one page. Use listMembershipsPages to read subsequent pages. */
export const makeListMemberships = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(listMembershipsOperation()),
  );

/** Returns detailed information about the privacy budget templates in a specified membership. This call returns one page. Use listPrivacyBudgetTemplatesPages to read subsequent pages. */
export const makeListPrivacyBudgetTemplates = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(listPrivacyBudgetTemplatesOperation()),
  );

/** Returns detailed information about the privacy budgets in a specified membership. This call returns one page. Use listPrivacyBudgetsPages to read subsequent pages. */
export const makeListPrivacyBudgets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(listPrivacyBudgetsOperation()),
  );

/** Lists protected jobs, sorted by most recent job. This call returns one page. Use listProtectedJobsPages to read subsequent pages. */
export const makeListProtectedJobs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(listProtectedJobsOperation()),
  );

/** Lists protected queries, sorted by the most recent query. This call returns one page. Use listProtectedQueriesPages to read subsequent pages. */
export const makeListProtectedQueries = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(listProtectedQueriesOperation()),
  );

/** Lists the schemas for relations within a collaboration. This call returns one page. Use listSchemasPages to read subsequent pages. */
export const makeListSchemas = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(listSchemasOperation()),
  );

/** Lists all of the tags that have been added to a resource. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(listTagsForResourceOperation()),
  );

/** Defines the information that's necessary to populate an ID mapping table. */
export const makePopulateIdMappingTable = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(populateIdMappingTableOperation()),
  );

/** Runs the stored query of an intermediate table and makes the results available for querying. Each call creates a new version. Use GetProtectedQuery with the returned analysis ID to track progress. Only the intermediate table owner can call this operation. */
export const makePopulateIntermediateTable = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(populateIntermediateTableOperation()),
  );

/** An estimate of the number of aggregation functions that the member who can query can run given epsilon and noise parameters. */
export const makePreviewPrivacyImpact = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(previewPrivacyImpactOperation()),
  );

/** Starts an export of the Apache Spark logs for a protected query to an Amazon S3 bucket that you own. Use the exported logs to diagnose a query that failed or that ran more slowly than you expected. */
export const makeStartAnalysisLogExport = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(startAnalysisLogExportOperation()),
  );

/** Creates a protected job that is started by Clean Rooms. */
export const makeStartProtectedJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(startProtectedJobOperation()),
  );

/** Creates a protected query that is started by Clean Rooms. */
export const makeStartProtectedQuery = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(startProtectedQueryOperation()),
  );

/** Tags a resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(tagResourceOperation()),
  );

/** Removes a tag or list of tags from a resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(untagResourceOperation()),
  );

/** Updates the analysis template metadata. */
export const makeUpdateAnalysisTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(updateAnalysisTemplateOperation()),
  );

/** Updates collaboration metadata and can only be called by the collaboration owner. */
export const makeUpdateCollaboration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(updateCollaborationOperation()),
  );

/** Updates an existing collaboration change request. This operation allows approval actions for pending change requests in collaborations (APPROVE, DENY, CANCEL, COMMIT). */
export const makeUpdateCollaborationChangeRequest = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      updateCollaborationChangeRequestOperation(),
    ),
  );

/** Provides the details necessary to update a configured audience model association. */
export const makeUpdateConfiguredAudienceModelAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      updateConfiguredAudienceModelAssociationOperation(),
    ),
  );

/** Updates a configured table. */
export const makeUpdateConfiguredTable = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(updateConfiguredTableOperation()),
  );

/** Updates a configured table analysis rule. */
export const makeUpdateConfiguredTableAnalysisRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      updateConfiguredTableAnalysisRuleOperation(),
    ),
  );

/** Updates a configured table association. */
export const makeUpdateConfiguredTableAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      updateConfiguredTableAssociationOperation(),
    ),
  );

/** Updates the analysis rule for a configured table association. */
export const makeUpdateConfiguredTableAssociationAnalysisRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      updateConfiguredTableAssociationAnalysisRuleOperation(),
    ),
  );

/** Provides the details that are necessary to update an ID mapping table. */
export const makeUpdateIdMappingTable = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(updateIdMappingTableOperation()),
  );

/** Provides the details that are necessary to update an ID namespace association. */
export const makeUpdateIdNamespaceAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      updateIdNamespaceAssociationOperation(),
    ),
  );

/** Updates an intermediate table. You can update the description, KMS key ARN, and column types of existing columns. Only the intermediate table owner can call this operation. */
export const makeUpdateIntermediateTable = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(updateIntermediateTableOperation()),
  );

/** Updates the analysis rule policy for an intermediate table. Only the intermediate table owner can call this operation. */
export const makeUpdateIntermediateTableAnalysisRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      updateIntermediateTableAnalysisRuleOperation(),
    ),
  );

/** Updates a membership. */
export const makeUpdateMembership = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(updateMembershipOperation()),
  );

/** Updates the privacy budget template for the specified collaboration. */
export const makeUpdatePrivacyBudgetTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      updatePrivacyBudgetTemplateOperation(),
    ),
  );

/** Updates the processing of a currently running job. */
export const makeUpdateProtectedJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(updateProtectedJobOperation()),
  );

/** Updates the processing of a currently running query. */
export const makeUpdateProtectedQuery = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(updateProtectedQueryOperation()),
  );

/** The makeCleanRoomsClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeCleanRoomsClient = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(cleanRoomsService);
  const bindOperationPages = aws.bindOperationPages(cleanRoomsService);
  const listAnalysisLogExportsOperationDefinition =
    listAnalysisLogExportsOperation();
  const listAnalysisTemplatesOperationDefinition =
    listAnalysisTemplatesOperation();
  const listCollaborationAnalysisTemplatesOperationDefinition =
    listCollaborationAnalysisTemplatesOperation();
  const listCollaborationChangeRequestsOperationDefinition =
    listCollaborationChangeRequestsOperation();
  const listCollaborationConfiguredAudienceModelAssociationsOperationDefinition =
    listCollaborationConfiguredAudienceModelAssociationsOperation();
  const listCollaborationIdNamespaceAssociationsOperationDefinition =
    listCollaborationIdNamespaceAssociationsOperation();
  const listCollaborationPrivacyBudgetTemplatesOperationDefinition =
    listCollaborationPrivacyBudgetTemplatesOperation();
  const listCollaborationPrivacyBudgetsOperationDefinition =
    listCollaborationPrivacyBudgetsOperation();
  const listCollaborationsOperationDefinition = listCollaborationsOperation();
  const listConfiguredAudienceModelAssociationsOperationDefinition =
    listConfiguredAudienceModelAssociationsOperation();
  const listConfiguredTableAssociationsOperationDefinition =
    listConfiguredTableAssociationsOperation();
  const listConfiguredTablesOperationDefinition =
    listConfiguredTablesOperation();
  const listIdMappingTablesOperationDefinition = listIdMappingTablesOperation();
  const listIdNamespaceAssociationsOperationDefinition =
    listIdNamespaceAssociationsOperation();
  const listIntermediateTableVersionsOperationDefinition =
    listIntermediateTableVersionsOperation();
  const listIntermediateTablesOperationDefinition =
    listIntermediateTablesOperation();
  const listMembersOperationDefinition = listMembersOperation();
  const listMembershipsOperationDefinition = listMembershipsOperation();
  const listPrivacyBudgetTemplatesOperationDefinition =
    listPrivacyBudgetTemplatesOperation();
  const listPrivacyBudgetsOperationDefinition = listPrivacyBudgetsOperation();
  const listProtectedJobsOperationDefinition = listProtectedJobsOperation();
  const listProtectedQueriesOperationDefinition =
    listProtectedQueriesOperation();
  const listSchemasOperationDefinition = listSchemasOperation();
  return {
    /** Retrieves multiple analysis templates within a collaboration by their Amazon Resource Names (ARNs). */
    batchGetCollaborationAnalysisTemplate: bindOperation(
      batchGetCollaborationAnalysisTemplateOperation(),
    ),
    /** Retrieves multiple schemas by their identifiers. */
    batchGetSchema: bindOperation(batchGetSchemaOperation()),
    /** Retrieves multiple analysis rule schemas. */
    batchGetSchemaAnalysisRule: bindOperation(
      batchGetSchemaAnalysisRuleOperation(),
    ),
    /** Creates a new analysis template. */
    createAnalysisTemplate: bindOperation(createAnalysisTemplateOperation()),
    /** Creates a new collaboration. */
    createCollaboration: bindOperation(createCollaborationOperation()),
    /** Creates a new change request to modify an existing collaboration. This enables post-creation modifications to collaborations through a structured API-driven approach. */
    createCollaborationChangeRequest: bindOperation(
      createCollaborationChangeRequestOperation(),
    ),
    /** Provides the details necessary to create a configured audience model association. */
    createConfiguredAudienceModelAssociation: bindOperation(
      createConfiguredAudienceModelAssociationOperation(),
    ),
    /** Creates a new configured table resource. */
    createConfiguredTable: bindOperation(createConfiguredTableOperation()),
    /** Creates a new analysis rule for a configured table. Currently, only one analysis rule can be created for a given configured table. */
    createConfiguredTableAnalysisRule: bindOperation(
      createConfiguredTableAnalysisRuleOperation(),
    ),
    /** Creates a configured table association. A configured table association links a configured table with a collaboration. */
    createConfiguredTableAssociation: bindOperation(
      createConfiguredTableAssociationOperation(),
    ),
    /** Creates a new analysis rule for an associated configured table. */
    createConfiguredTableAssociationAnalysisRule: bindOperation(
      createConfiguredTableAssociationAnalysisRuleOperation(),
    ),
    /** Creates an ID mapping table. */
    createIdMappingTable: bindOperation(createIdMappingTableOperation()),
    /** Creates an ID namespace association. */
    createIdNamespaceAssociation: bindOperation(
      createIdNamespaceAssociationOperation(),
    ),
    /** Creates an intermediate table in a membership. The intermediate table is owned by the member with the CAN_QUERY ability. To populate the table with results, use PopulateIntermediateTable. */
    createIntermediateTable: bindOperation(createIntermediateTableOperation()),
    /** Creates an analysis rule for an intermediate table. Only the CUSTOM analysis rule type is supported. Only the intermediate table owner can call this operation. */
    createIntermediateTableAnalysisRule: bindOperation(
      createIntermediateTableAnalysisRuleOperation(),
    ),
    /** Creates a membership for a specific collaboration identifier and joins the collaboration. */
    createMembership: bindOperation(createMembershipOperation()),
    /** Creates a privacy budget template for a specified collaboration. Each collaboration can have only one privacy budget template. If you need to change the privacy budget template, use the UpdatePrivacyBudgetTemplate operation. */
    createPrivacyBudgetTemplate: bindOperation(
      createPrivacyBudgetTemplateOperation(),
    ),
    /** Deletes an analysis template. Success means AWS accepted the request. */
    deleteAnalysisTemplate: bindOperation(deleteAnalysisTemplateOperation()),
    /** Deletes a collaboration. It can only be called by the collaboration owner. Success means AWS accepted the request. */
    deleteCollaboration: bindOperation(deleteCollaborationOperation()),
    /** Provides the information necessary to delete a configured audience model association. Success means AWS accepted the request. */
    deleteConfiguredAudienceModelAssociation: bindOperation(
      deleteConfiguredAudienceModelAssociationOperation(),
    ),
    /** Deletes a configured table. Success means AWS accepted the request. */
    deleteConfiguredTable: bindOperation(deleteConfiguredTableOperation()),
    /** Deletes a configured table analysis rule. Success means AWS accepted the request. */
    deleteConfiguredTableAnalysisRule: bindOperation(
      deleteConfiguredTableAnalysisRuleOperation(),
    ),
    /** Deletes a configured table association. Success means AWS accepted the request. */
    deleteConfiguredTableAssociation: bindOperation(
      deleteConfiguredTableAssociationOperation(),
    ),
    /** Deletes an analysis rule for a configured table association. Success means AWS accepted the request. */
    deleteConfiguredTableAssociationAnalysisRule: bindOperation(
      deleteConfiguredTableAssociationAnalysisRuleOperation(),
    ),
    /** Deletes an ID mapping table. Success means AWS accepted the request. */
    deleteIdMappingTable: bindOperation(deleteIdMappingTableOperation()),
    /** Deletes an ID namespace association. Success means AWS accepted the request. */
    deleteIdNamespaceAssociation: bindOperation(
      deleteIdNamespaceAssociationOperation(),
    ),
    /** Deletes an intermediate table. The delete is idempotent. Only the intermediate table owner can call this operation. Success means AWS accepted the request. */
    deleteIntermediateTable: bindOperation(deleteIntermediateTableOperation()),
    /** Deletes an analysis rule from an intermediate table. After the analysis rule is deleted, the intermediate table becomes unqueryable until a new analysis rule is attached. Only the intermediate table owner can call this operation. Success means AWS accepted the request. */
    deleteIntermediateTableAnalysisRule: bindOperation(
      deleteIntermediateTableAnalysisRuleOperation(),
    ),
    /** Removes the specified member from a collaboration. The removed member is placed in the Removed status and can't interact with the collaboration. The removed member's data is inaccessible to active members of the collaboration. Success means AWS accepted the request. */
    deleteMember: bindOperation(deleteMemberOperation()),
    /** Deletes a specified membership. All resources under a membership must be deleted. Success means AWS accepted the request. */
    deleteMembership: bindOperation(deleteMembershipOperation()),
    /** Deletes a privacy budget template for a specified collaboration. Success means AWS accepted the request. */
    deletePrivacyBudgetTemplate: bindOperation(
      deletePrivacyBudgetTemplateOperation(),
    ),
    /** Marks an intermediate table as invalid when it references the caller's base table. The data provider (base table owner) calls this operation, not the intermediate table owner. By default, the operation also marks all descendant intermediate tables as invalid. Success means AWS accepted the request. */
    disallowIntermediateTable: bindOperation(
      disallowIntermediateTableOperation(),
    ),
    /** Returns information about an analysis log export, including its current status and, if the export failed, the reason for the failure. */
    getAnalysisLogExport: bindOperation(getAnalysisLogExportOperation()),
    /** Retrieves an analysis template. */
    getAnalysisTemplate: bindOperation(getAnalysisTemplateOperation()),
    /** Returns metadata about a collaboration. */
    getCollaboration: bindOperation(getCollaborationOperation()),
    /** Retrieves an analysis template within a collaboration. */
    getCollaborationAnalysisTemplate: bindOperation(
      getCollaborationAnalysisTemplateOperation(),
    ),
    /** Retrieves detailed information about a specific collaboration change request. */
    getCollaborationChangeRequest: bindOperation(
      getCollaborationChangeRequestOperation(),
    ),
    /** Retrieves a configured audience model association within a collaboration. */
    getCollaborationConfiguredAudienceModelAssociation: bindOperation(
      getCollaborationConfiguredAudienceModelAssociationOperation(),
    ),
    /** Retrieves an ID namespace association from a specific collaboration. */
    getCollaborationIdNamespaceAssociation: bindOperation(
      getCollaborationIdNamespaceAssociationOperation(),
    ),
    /** Returns details about a specified privacy budget template. */
    getCollaborationPrivacyBudgetTemplate: bindOperation(
      getCollaborationPrivacyBudgetTemplateOperation(),
    ),
    /** Returns information about a configured audience model association. */
    getConfiguredAudienceModelAssociation: bindOperation(
      getConfiguredAudienceModelAssociationOperation(),
    ),
    /** Retrieves a configured table. */
    getConfiguredTable: bindOperation(getConfiguredTableOperation()),
    /** Retrieves a configured table analysis rule. */
    getConfiguredTableAnalysisRule: bindOperation(
      getConfiguredTableAnalysisRuleOperation(),
    ),
    /** Retrieves a configured table association. */
    getConfiguredTableAssociation: bindOperation(
      getConfiguredTableAssociationOperation(),
    ),
    /** Retrieves the analysis rule for a configured table association. */
    getConfiguredTableAssociationAnalysisRule: bindOperation(
      getConfiguredTableAssociationAnalysisRuleOperation(),
    ),
    /** Retrieves an ID mapping table. */
    getIdMappingTable: bindOperation(getIdMappingTableOperation()),
    /** Retrieves an ID namespace association. */
    getIdNamespaceAssociation: bindOperation(
      getIdNamespaceAssociationOperation(),
    ),
    /** Retrieves an intermediate table. Returns the full details of the intermediate table, including schema, table dependencies, inherited constraints, child resources, and status. Only the intermediate table owner can call this operation. */
    getIntermediateTable: bindOperation(getIntermediateTableOperation()),
    /** Retrieves the analysis rule for an intermediate table. */
    getIntermediateTableAnalysisRule: bindOperation(
      getIntermediateTableAnalysisRuleOperation(),
    ),
    /** Retrieves a specified membership for an identifier. */
    getMembership: bindOperation(getMembershipOperation()),
    /** Returns details for a specified privacy budget template. */
    getPrivacyBudgetTemplate: bindOperation(
      getPrivacyBudgetTemplateOperation(),
    ),
    /** Returns job processing metadata. */
    getProtectedJob: bindOperation(getProtectedJobOperation()),
    /** Returns query processing metadata. */
    getProtectedQuery: bindOperation(getProtectedQueryOperation()),
    /** Retrieves the schema for a relation within a collaboration. */
    getSchema: bindOperation(getSchemaOperation()),
    /** Retrieves a schema analysis rule. */
    getSchemaAnalysisRule: bindOperation(getSchemaAnalysisRuleOperation()),
    /** Lists analysis log exports, sorted by the most recent export. Results are paginated. Use the nextToken parameter to retrieve additional results. This call returns one page. Use listAnalysisLogExportsPages to read subsequent pages. */
    listAnalysisLogExports: bindOperation(
      listAnalysisLogExportsOperationDefinition,
    ),
    /** Lists analysis templates that the caller owns. This call returns one page. Use listAnalysisTemplatesPages to read subsequent pages. */
    listAnalysisTemplates: bindOperation(
      listAnalysisTemplatesOperationDefinition,
    ),
    /** Lists analysis templates within a collaboration. This call returns one page. Use listCollaborationAnalysisTemplatesPages to read subsequent pages. */
    listCollaborationAnalysisTemplates: bindOperation(
      listCollaborationAnalysisTemplatesOperationDefinition,
    ),
    /** Lists all change requests for a collaboration with pagination support. Returns change requests sorted by creation time. This call returns one page. Use listCollaborationChangeRequestsPages to read subsequent pages. */
    listCollaborationChangeRequests: bindOperation(
      listCollaborationChangeRequestsOperationDefinition,
    ),
    /** Lists configured audience model associations within a collaboration. This call returns one page. Use listCollaborationConfiguredAudienceModelAssociationsPages to read subsequent pages. */
    listCollaborationConfiguredAudienceModelAssociations: bindOperation(
      listCollaborationConfiguredAudienceModelAssociationsOperationDefinition,
    ),
    /** Returns a list of the ID namespace associations in a collaboration. This call returns one page. Use listCollaborationIdNamespaceAssociationsPages to read subsequent pages. */
    listCollaborationIdNamespaceAssociations: bindOperation(
      listCollaborationIdNamespaceAssociationsOperationDefinition,
    ),
    /** Returns an array that summarizes each privacy budget template in a specified collaboration. This call returns one page. Use listCollaborationPrivacyBudgetTemplatesPages to read subsequent pages. */
    listCollaborationPrivacyBudgetTemplates: bindOperation(
      listCollaborationPrivacyBudgetTemplatesOperationDefinition,
    ),
    /** Returns an array that summarizes each privacy budget in a specified collaboration. The summary includes the collaboration ARN, creation time, creating account, and privacy budget details. This call returns one page. Use listCollaborationPrivacyBudgetsPages to read subsequent pages. */
    listCollaborationPrivacyBudgets: bindOperation(
      listCollaborationPrivacyBudgetsOperationDefinition,
    ),
    /** Lists collaborations the caller owns, is active in, or has been invited to. This call returns one page. Use listCollaborationsPages to read subsequent pages. */
    listCollaborations: bindOperation(listCollaborationsOperationDefinition),
    /** Lists information about requested configured audience model associations. This call returns one page. Use listConfiguredAudienceModelAssociationsPages to read subsequent pages. */
    listConfiguredAudienceModelAssociations: bindOperation(
      listConfiguredAudienceModelAssociationsOperationDefinition,
    ),
    /** Lists configured table associations for a membership. This call returns one page. Use listConfiguredTableAssociationsPages to read subsequent pages. */
    listConfiguredTableAssociations: bindOperation(
      listConfiguredTableAssociationsOperationDefinition,
    ),
    /** Lists configured tables. This call returns one page. Use listConfiguredTablesPages to read subsequent pages. */
    listConfiguredTables: bindOperation(
      listConfiguredTablesOperationDefinition,
    ),
    /** Returns a list of ID mapping tables. This call returns one page. Use listIdMappingTablesPages to read subsequent pages. */
    listIdMappingTables: bindOperation(listIdMappingTablesOperationDefinition),
    /** Returns a list of ID namespace associations. This call returns one page. Use listIdNamespaceAssociationsPages to read subsequent pages. */
    listIdNamespaceAssociations: bindOperation(
      listIdNamespaceAssociationsOperationDefinition,
    ),
    /** Lists the version history of an intermediate table. Each call to PopulateIntermediateTable creates a new version. We recommend using pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listIntermediateTableVersionsPages to read subsequent pages. */
    listIntermediateTableVersions: bindOperation(
      listIntermediateTableVersionsOperationDefinition,
    ),
    /** Lists intermediate tables owned by the caller in a membership. We recommend using pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listIntermediateTablesPages to read subsequent pages. */
    listIntermediateTables: bindOperation(
      listIntermediateTablesOperationDefinition,
    ),
    /** Lists all members within a collaboration. This call returns one page. Use listMembersPages to read subsequent pages. */
    listMembers: bindOperation(listMembersOperationDefinition),
    /** Lists all memberships resources within the caller's account. This call returns one page. Use listMembershipsPages to read subsequent pages. */
    listMemberships: bindOperation(listMembershipsOperationDefinition),
    /** Returns detailed information about the privacy budget templates in a specified membership. This call returns one page. Use listPrivacyBudgetTemplatesPages to read subsequent pages. */
    listPrivacyBudgetTemplates: bindOperation(
      listPrivacyBudgetTemplatesOperationDefinition,
    ),
    /** Returns detailed information about the privacy budgets in a specified membership. This call returns one page. Use listPrivacyBudgetsPages to read subsequent pages. */
    listPrivacyBudgets: bindOperation(listPrivacyBudgetsOperationDefinition),
    /** Lists protected jobs, sorted by most recent job. This call returns one page. Use listProtectedJobsPages to read subsequent pages. */
    listProtectedJobs: bindOperation(listProtectedJobsOperationDefinition),
    /** Lists protected queries, sorted by the most recent query. This call returns one page. Use listProtectedQueriesPages to read subsequent pages. */
    listProtectedQueries: bindOperation(
      listProtectedQueriesOperationDefinition,
    ),
    /** Lists the schemas for relations within a collaboration. This call returns one page. Use listSchemasPages to read subsequent pages. */
    listSchemas: bindOperation(listSchemasOperationDefinition),
    /** Lists all of the tags that have been added to a resource. */
    listTagsForResource: bindOperation(listTagsForResourceOperation()),
    /** Defines the information that's necessary to populate an ID mapping table. */
    populateIdMappingTable: bindOperation(populateIdMappingTableOperation()),
    /** Runs the stored query of an intermediate table and makes the results available for querying. Each call creates a new version. Use GetProtectedQuery with the returned analysis ID to track progress. Only the intermediate table owner can call this operation. */
    populateIntermediateTable: bindOperation(
      populateIntermediateTableOperation(),
    ),
    /** An estimate of the number of aggregation functions that the member who can query can run given epsilon and noise parameters. */
    previewPrivacyImpact: bindOperation(previewPrivacyImpactOperation()),
    /** Starts an export of the Apache Spark logs for a protected query to an Amazon S3 bucket that you own. Use the exported logs to diagnose a query that failed or that ran more slowly than you expected. */
    startAnalysisLogExport: bindOperation(startAnalysisLogExportOperation()),
    /** Creates a protected job that is started by Clean Rooms. */
    startProtectedJob: bindOperation(startProtectedJobOperation()),
    /** Creates a protected query that is started by Clean Rooms. */
    startProtectedQuery: bindOperation(startProtectedQueryOperation()),
    /** Tags a resource. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation()),
    /** Removes a tag or list of tags from a resource. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation()),
    /** Updates the analysis template metadata. */
    updateAnalysisTemplate: bindOperation(updateAnalysisTemplateOperation()),
    /** Updates collaboration metadata and can only be called by the collaboration owner. */
    updateCollaboration: bindOperation(updateCollaborationOperation()),
    /** Updates an existing collaboration change request. This operation allows approval actions for pending change requests in collaborations (APPROVE, DENY, CANCEL, COMMIT). */
    updateCollaborationChangeRequest: bindOperation(
      updateCollaborationChangeRequestOperation(),
    ),
    /** Provides the details necessary to update a configured audience model association. */
    updateConfiguredAudienceModelAssociation: bindOperation(
      updateConfiguredAudienceModelAssociationOperation(),
    ),
    /** Updates a configured table. */
    updateConfiguredTable: bindOperation(updateConfiguredTableOperation()),
    /** Updates a configured table analysis rule. */
    updateConfiguredTableAnalysisRule: bindOperation(
      updateConfiguredTableAnalysisRuleOperation(),
    ),
    /** Updates a configured table association. */
    updateConfiguredTableAssociation: bindOperation(
      updateConfiguredTableAssociationOperation(),
    ),
    /** Updates the analysis rule for a configured table association. */
    updateConfiguredTableAssociationAnalysisRule: bindOperation(
      updateConfiguredTableAssociationAnalysisRuleOperation(),
    ),
    /** Provides the details that are necessary to update an ID mapping table. */
    updateIdMappingTable: bindOperation(updateIdMappingTableOperation()),
    /** Provides the details that are necessary to update an ID namespace association. */
    updateIdNamespaceAssociation: bindOperation(
      updateIdNamespaceAssociationOperation(),
    ),
    /** Updates an intermediate table. You can update the description, KMS key ARN, and column types of existing columns. Only the intermediate table owner can call this operation. */
    updateIntermediateTable: bindOperation(updateIntermediateTableOperation()),
    /** Updates the analysis rule policy for an intermediate table. Only the intermediate table owner can call this operation. */
    updateIntermediateTableAnalysisRule: bindOperation(
      updateIntermediateTableAnalysisRuleOperation(),
    ),
    /** Updates a membership. */
    updateMembership: bindOperation(updateMembershipOperation()),
    /** Updates the privacy budget template for the specified collaboration. */
    updatePrivacyBudgetTemplate: bindOperation(
      updatePrivacyBudgetTemplateOperation(),
    ),
    /** Updates the processing of a currently running job. */
    updateProtectedJob: bindOperation(updateProtectedJobOperation()),
    /** Updates the processing of a currently running query. */
    updateProtectedQuery: bindOperation(updateProtectedQueryOperation()),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAnalysisLogExportsPages: bindOperationPages(
      listAnalysisLogExportsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAnalysisTemplatesPages: bindOperationPages(
      listAnalysisTemplatesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listCollaborationAnalysisTemplatesPages: bindOperationPages(
      listCollaborationAnalysisTemplatesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listCollaborationChangeRequestsPages: bindOperationPages(
      listCollaborationChangeRequestsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listCollaborationConfiguredAudienceModelAssociationsPages:
      bindOperationPages(
        listCollaborationConfiguredAudienceModelAssociationsOperationDefinition,
      ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listCollaborationIdNamespaceAssociationsPages: bindOperationPages(
      listCollaborationIdNamespaceAssociationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listCollaborationPrivacyBudgetTemplatesPages: bindOperationPages(
      listCollaborationPrivacyBudgetTemplatesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listCollaborationPrivacyBudgetsPages: bindOperationPages(
      listCollaborationPrivacyBudgetsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listCollaborationsPages: bindOperationPages(
      listCollaborationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listConfiguredAudienceModelAssociationsPages: bindOperationPages(
      listConfiguredAudienceModelAssociationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listConfiguredTableAssociationsPages: bindOperationPages(
      listConfiguredTableAssociationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listConfiguredTablesPages: bindOperationPages(
      listConfiguredTablesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listIdMappingTablesPages: bindOperationPages(
      listIdMappingTablesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listIdNamespaceAssociationsPages: bindOperationPages(
      listIdNamespaceAssociationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listIntermediateTableVersionsPages: bindOperationPages(
      listIntermediateTableVersionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listIntermediateTablesPages: bindOperationPages(
      listIntermediateTablesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listMembersPages: bindOperationPages(listMembersOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listMembershipsPages: bindOperationPages(
      listMembershipsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPrivacyBudgetTemplatesPages: bindOperationPages(
      listPrivacyBudgetTemplatesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPrivacyBudgetsPages: bindOperationPages(
      listPrivacyBudgetsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listProtectedJobsPages: bindOperationPages(
      listProtectedJobsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listProtectedQueriesPages: bindOperationPages(
      listProtectedQueriesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listSchemasPages: bindOperationPages(listSchemasOperationDefinition),
  };
});
