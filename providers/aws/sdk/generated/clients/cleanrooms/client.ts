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
  BatchGetCollaborationAnalysisTemplateInput as Schemas_BatchGetCollaborationAnalysisTemplateInput,
  BatchGetCollaborationAnalysisTemplateResponseContent as Schemas_BatchGetCollaborationAnalysisTemplateResponseContent,
  BatchGetSchemaAnalysisRuleInput as Schemas_BatchGetSchemaAnalysisRuleInput,
  BatchGetSchemaAnalysisRuleResponseContent as Schemas_BatchGetSchemaAnalysisRuleResponseContent,
  BatchGetSchemaInput as Schemas_BatchGetSchemaInput,
  BatchGetSchemaResponseContent as Schemas_BatchGetSchemaResponseContent,
  ConflictException as Schemas_ConflictException,
  CreateAnalysisTemplateInput as Schemas_CreateAnalysisTemplateInput,
  CreateAnalysisTemplateResponseContent as Schemas_CreateAnalysisTemplateResponseContent,
  CreateCollaborationChangeRequestInput as Schemas_CreateCollaborationChangeRequestInput,
  CreateCollaborationChangeRequestResponseContent as Schemas_CreateCollaborationChangeRequestResponseContent,
  CreateCollaborationInput as Schemas_CreateCollaborationInput,
  CreateCollaborationResponseContent as Schemas_CreateCollaborationResponseContent,
  CreateConfiguredAudienceModelAssociationInput as Schemas_CreateConfiguredAudienceModelAssociationInput,
  CreateConfiguredAudienceModelAssociationResponseContent as Schemas_CreateConfiguredAudienceModelAssociationResponseContent,
  CreateConfiguredTableAnalysisRuleInput as Schemas_CreateConfiguredTableAnalysisRuleInput,
  CreateConfiguredTableAnalysisRuleResponseContent as Schemas_CreateConfiguredTableAnalysisRuleResponseContent,
  CreateConfiguredTableAssociationAnalysisRuleInput as Schemas_CreateConfiguredTableAssociationAnalysisRuleInput,
  CreateConfiguredTableAssociationAnalysisRuleResponseContent as Schemas_CreateConfiguredTableAssociationAnalysisRuleResponseContent,
  CreateConfiguredTableAssociationInput as Schemas_CreateConfiguredTableAssociationInput,
  CreateConfiguredTableAssociationResponseContent as Schemas_CreateConfiguredTableAssociationResponseContent,
  CreateConfiguredTableInput as Schemas_CreateConfiguredTableInput,
  CreateConfiguredTableResponseContent as Schemas_CreateConfiguredTableResponseContent,
  CreateIdMappingTableInput as Schemas_CreateIdMappingTableInput,
  CreateIdMappingTableResponseContent as Schemas_CreateIdMappingTableResponseContent,
  CreateIdNamespaceAssociationInput as Schemas_CreateIdNamespaceAssociationInput,
  CreateIdNamespaceAssociationResponseContent as Schemas_CreateIdNamespaceAssociationResponseContent,
  CreateIntermediateTableAnalysisRuleInput as Schemas_CreateIntermediateTableAnalysisRuleInput,
  CreateIntermediateTableAnalysisRuleResponseContent as Schemas_CreateIntermediateTableAnalysisRuleResponseContent,
  CreateIntermediateTableInput as Schemas_CreateIntermediateTableInput,
  CreateIntermediateTableResponseContent as Schemas_CreateIntermediateTableResponseContent,
  CreateMembershipInput as Schemas_CreateMembershipInput,
  CreateMembershipResponseContent as Schemas_CreateMembershipResponseContent,
  CreatePrivacyBudgetTemplateInput as Schemas_CreatePrivacyBudgetTemplateInput,
  CreatePrivacyBudgetTemplateResponseContent as Schemas_CreatePrivacyBudgetTemplateResponseContent,
  DeleteAnalysisTemplateInput as Schemas_DeleteAnalysisTemplateInput,
  DeleteCollaborationInput as Schemas_DeleteCollaborationInput,
  DeleteConfiguredAudienceModelAssociationInput as Schemas_DeleteConfiguredAudienceModelAssociationInput,
  DeleteConfiguredTableAnalysisRuleInput as Schemas_DeleteConfiguredTableAnalysisRuleInput,
  DeleteConfiguredTableAssociationAnalysisRuleInput as Schemas_DeleteConfiguredTableAssociationAnalysisRuleInput,
  DeleteConfiguredTableAssociationInput as Schemas_DeleteConfiguredTableAssociationInput,
  DeleteConfiguredTableInput as Schemas_DeleteConfiguredTableInput,
  DeleteIdMappingTableInput as Schemas_DeleteIdMappingTableInput,
  DeleteIdNamespaceAssociationInput as Schemas_DeleteIdNamespaceAssociationInput,
  DeleteIntermediateTableAnalysisRuleInput as Schemas_DeleteIntermediateTableAnalysisRuleInput,
  DeleteIntermediateTableInput as Schemas_DeleteIntermediateTableInput,
  DeleteMemberInput as Schemas_DeleteMemberInput,
  DeleteMembershipInput as Schemas_DeleteMembershipInput,
  DeletePrivacyBudgetTemplateInput as Schemas_DeletePrivacyBudgetTemplateInput,
  DisallowIntermediateTableInput as Schemas_DisallowIntermediateTableInput,
  GetAnalysisLogExportInput as Schemas_GetAnalysisLogExportInput,
  GetAnalysisLogExportResponseContent as Schemas_GetAnalysisLogExportResponseContent,
  GetAnalysisTemplateInput as Schemas_GetAnalysisTemplateInput,
  GetAnalysisTemplateResponseContent as Schemas_GetAnalysisTemplateResponseContent,
  GetCollaborationAnalysisTemplateInput as Schemas_GetCollaborationAnalysisTemplateInput,
  GetCollaborationAnalysisTemplateResponseContent as Schemas_GetCollaborationAnalysisTemplateResponseContent,
  GetCollaborationChangeRequestInput as Schemas_GetCollaborationChangeRequestInput,
  GetCollaborationChangeRequestResponseContent as Schemas_GetCollaborationChangeRequestResponseContent,
  GetCollaborationConfiguredAudienceModelAssociationInput as Schemas_GetCollaborationConfiguredAudienceModelAssociationInput,
  GetCollaborationConfiguredAudienceModelAssociationResponseContent as Schemas_GetCollaborationConfiguredAudienceModelAssociationResponseContent,
  GetCollaborationIdNamespaceAssociationInput as Schemas_GetCollaborationIdNamespaceAssociationInput,
  GetCollaborationIdNamespaceAssociationResponseContent as Schemas_GetCollaborationIdNamespaceAssociationResponseContent,
  GetCollaborationInput as Schemas_GetCollaborationInput,
  GetCollaborationPrivacyBudgetTemplateInput as Schemas_GetCollaborationPrivacyBudgetTemplateInput,
  GetCollaborationPrivacyBudgetTemplateResponseContent as Schemas_GetCollaborationPrivacyBudgetTemplateResponseContent,
  GetCollaborationResponseContent as Schemas_GetCollaborationResponseContent,
  GetConfiguredAudienceModelAssociationInput as Schemas_GetConfiguredAudienceModelAssociationInput,
  GetConfiguredAudienceModelAssociationResponseContent as Schemas_GetConfiguredAudienceModelAssociationResponseContent,
  GetConfiguredTableAnalysisRuleInput as Schemas_GetConfiguredTableAnalysisRuleInput,
  GetConfiguredTableAnalysisRuleResponseContent as Schemas_GetConfiguredTableAnalysisRuleResponseContent,
  GetConfiguredTableAssociationAnalysisRuleInput as Schemas_GetConfiguredTableAssociationAnalysisRuleInput,
  GetConfiguredTableAssociationAnalysisRuleResponseContent as Schemas_GetConfiguredTableAssociationAnalysisRuleResponseContent,
  GetConfiguredTableAssociationInput as Schemas_GetConfiguredTableAssociationInput,
  GetConfiguredTableAssociationResponseContent as Schemas_GetConfiguredTableAssociationResponseContent,
  GetConfiguredTableInput as Schemas_GetConfiguredTableInput,
  GetConfiguredTableResponseContent as Schemas_GetConfiguredTableResponseContent,
  GetIdMappingTableInput as Schemas_GetIdMappingTableInput,
  GetIdMappingTableResponseContent as Schemas_GetIdMappingTableResponseContent,
  GetIdNamespaceAssociationInput as Schemas_GetIdNamespaceAssociationInput,
  GetIdNamespaceAssociationResponseContent as Schemas_GetIdNamespaceAssociationResponseContent,
  GetIntermediateTableAnalysisRuleInput as Schemas_GetIntermediateTableAnalysisRuleInput,
  GetIntermediateTableAnalysisRuleResponseContent as Schemas_GetIntermediateTableAnalysisRuleResponseContent,
  GetIntermediateTableInput as Schemas_GetIntermediateTableInput,
  GetIntermediateTableResponseContent as Schemas_GetIntermediateTableResponseContent,
  GetMembershipInput as Schemas_GetMembershipInput,
  GetMembershipResponseContent as Schemas_GetMembershipResponseContent,
  GetPrivacyBudgetTemplateInput as Schemas_GetPrivacyBudgetTemplateInput,
  GetPrivacyBudgetTemplateResponseContent as Schemas_GetPrivacyBudgetTemplateResponseContent,
  GetProtectedJobInput as Schemas_GetProtectedJobInput,
  GetProtectedJobResponseContent as Schemas_GetProtectedJobResponseContent,
  GetProtectedQueryInput as Schemas_GetProtectedQueryInput,
  GetProtectedQueryResponseContent as Schemas_GetProtectedQueryResponseContent,
  GetSchemaAnalysisRuleInput as Schemas_GetSchemaAnalysisRuleInput,
  GetSchemaAnalysisRuleResponseContent as Schemas_GetSchemaAnalysisRuleResponseContent,
  GetSchemaInput as Schemas_GetSchemaInput,
  GetSchemaResponseContent as Schemas_GetSchemaResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListAnalysisLogExportsInput as Schemas_ListAnalysisLogExportsInput,
  ListAnalysisLogExportsResponseContent as Schemas_ListAnalysisLogExportsResponseContent,
  ListAnalysisTemplatesInput as Schemas_ListAnalysisTemplatesInput,
  ListAnalysisTemplatesResponseContent as Schemas_ListAnalysisTemplatesResponseContent,
  ListCollaborationAnalysisTemplatesInput as Schemas_ListCollaborationAnalysisTemplatesInput,
  ListCollaborationAnalysisTemplatesResponseContent as Schemas_ListCollaborationAnalysisTemplatesResponseContent,
  ListCollaborationChangeRequestsInput as Schemas_ListCollaborationChangeRequestsInput,
  ListCollaborationChangeRequestsResponseContent as Schemas_ListCollaborationChangeRequestsResponseContent,
  ListCollaborationConfiguredAudienceModelAssociationsInput as Schemas_ListCollaborationConfiguredAudienceModelAssociationsInput,
  ListCollaborationConfiguredAudienceModelAssociationsResponseContent as Schemas_ListCollaborationConfiguredAudienceModelAssociationsResponseContent,
  ListCollaborationIdNamespaceAssociationsInput as Schemas_ListCollaborationIdNamespaceAssociationsInput,
  ListCollaborationIdNamespaceAssociationsResponseContent as Schemas_ListCollaborationIdNamespaceAssociationsResponseContent,
  ListCollaborationPrivacyBudgetsInput as Schemas_ListCollaborationPrivacyBudgetsInput,
  ListCollaborationPrivacyBudgetsResponseContent as Schemas_ListCollaborationPrivacyBudgetsResponseContent,
  ListCollaborationPrivacyBudgetTemplatesInput as Schemas_ListCollaborationPrivacyBudgetTemplatesInput,
  ListCollaborationPrivacyBudgetTemplatesResponseContent as Schemas_ListCollaborationPrivacyBudgetTemplatesResponseContent,
  ListCollaborationsInput as Schemas_ListCollaborationsInput,
  ListCollaborationsResponseContent as Schemas_ListCollaborationsResponseContent,
  ListConfiguredAudienceModelAssociationsInput as Schemas_ListConfiguredAudienceModelAssociationsInput,
  ListConfiguredAudienceModelAssociationsResponseContent as Schemas_ListConfiguredAudienceModelAssociationsResponseContent,
  ListConfiguredTableAssociationsInput as Schemas_ListConfiguredTableAssociationsInput,
  ListConfiguredTableAssociationsResponseContent as Schemas_ListConfiguredTableAssociationsResponseContent,
  ListConfiguredTablesInput as Schemas_ListConfiguredTablesInput,
  ListConfiguredTablesResponseContent as Schemas_ListConfiguredTablesResponseContent,
  ListIdMappingTablesInput as Schemas_ListIdMappingTablesInput,
  ListIdMappingTablesResponseContent as Schemas_ListIdMappingTablesResponseContent,
  ListIdNamespaceAssociationsInput as Schemas_ListIdNamespaceAssociationsInput,
  ListIdNamespaceAssociationsResponseContent as Schemas_ListIdNamespaceAssociationsResponseContent,
  ListIntermediateTablesInput as Schemas_ListIntermediateTablesInput,
  ListIntermediateTablesResponseContent as Schemas_ListIntermediateTablesResponseContent,
  ListIntermediateTableVersionsInput as Schemas_ListIntermediateTableVersionsInput,
  ListIntermediateTableVersionsResponseContent as Schemas_ListIntermediateTableVersionsResponseContent,
  ListMembershipsInput as Schemas_ListMembershipsInput,
  ListMembershipsResponseContent as Schemas_ListMembershipsResponseContent,
  ListMembersInput as Schemas_ListMembersInput,
  ListMembersResponseContent as Schemas_ListMembersResponseContent,
  ListPrivacyBudgetsInput as Schemas_ListPrivacyBudgetsInput,
  ListPrivacyBudgetsResponseContent as Schemas_ListPrivacyBudgetsResponseContent,
  ListPrivacyBudgetTemplatesInput as Schemas_ListPrivacyBudgetTemplatesInput,
  ListPrivacyBudgetTemplatesResponseContent as Schemas_ListPrivacyBudgetTemplatesResponseContent,
  ListProtectedJobsInput as Schemas_ListProtectedJobsInput,
  ListProtectedJobsResponseContent as Schemas_ListProtectedJobsResponseContent,
  ListProtectedQueriesInput as Schemas_ListProtectedQueriesInput,
  ListProtectedQueriesResponseContent as Schemas_ListProtectedQueriesResponseContent,
  ListSchemasInput as Schemas_ListSchemasInput,
  ListSchemasResponseContent as Schemas_ListSchemasResponseContent,
  ListTagsForResourceInput as Schemas_ListTagsForResourceInput,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  PopulateIdMappingTableInput as Schemas_PopulateIdMappingTableInput,
  PopulateIdMappingTableResponseContent as Schemas_PopulateIdMappingTableResponseContent,
  PopulateIntermediateTableInput as Schemas_PopulateIntermediateTableInput,
  PopulateIntermediateTableResponseContent as Schemas_PopulateIntermediateTableResponseContent,
  PreviewPrivacyImpactInput as Schemas_PreviewPrivacyImpactInput,
  PreviewPrivacyImpactResponseContent as Schemas_PreviewPrivacyImpactResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  StartAnalysisLogExportInput as Schemas_StartAnalysisLogExportInput,
  StartAnalysisLogExportResponseContent as Schemas_StartAnalysisLogExportResponseContent,
  StartProtectedJobInput as Schemas_StartProtectedJobInput,
  StartProtectedJobResponseContent as Schemas_StartProtectedJobResponseContent,
  StartProtectedQueryInput as Schemas_StartProtectedQueryInput,
  StartProtectedQueryResponseContent as Schemas_StartProtectedQueryResponseContent,
  TagResourceInput as Schemas_TagResourceInput,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceInput as Schemas_UntagResourceInput,
  UpdateAnalysisTemplateInput as Schemas_UpdateAnalysisTemplateInput,
  UpdateAnalysisTemplateResponseContent as Schemas_UpdateAnalysisTemplateResponseContent,
  UpdateCollaborationChangeRequestInput as Schemas_UpdateCollaborationChangeRequestInput,
  UpdateCollaborationChangeRequestResponseContent as Schemas_UpdateCollaborationChangeRequestResponseContent,
  UpdateCollaborationInput as Schemas_UpdateCollaborationInput,
  UpdateCollaborationResponseContent as Schemas_UpdateCollaborationResponseContent,
  UpdateConfiguredAudienceModelAssociationInput as Schemas_UpdateConfiguredAudienceModelAssociationInput,
  UpdateConfiguredAudienceModelAssociationResponseContent as Schemas_UpdateConfiguredAudienceModelAssociationResponseContent,
  UpdateConfiguredTableAnalysisRuleInput as Schemas_UpdateConfiguredTableAnalysisRuleInput,
  UpdateConfiguredTableAnalysisRuleResponseContent as Schemas_UpdateConfiguredTableAnalysisRuleResponseContent,
  UpdateConfiguredTableAssociationAnalysisRuleInput as Schemas_UpdateConfiguredTableAssociationAnalysisRuleInput,
  UpdateConfiguredTableAssociationAnalysisRuleResponseContent as Schemas_UpdateConfiguredTableAssociationAnalysisRuleResponseContent,
  UpdateConfiguredTableAssociationInput as Schemas_UpdateConfiguredTableAssociationInput,
  UpdateConfiguredTableAssociationResponseContent as Schemas_UpdateConfiguredTableAssociationResponseContent,
  UpdateConfiguredTableInput as Schemas_UpdateConfiguredTableInput,
  UpdateConfiguredTableResponseContent as Schemas_UpdateConfiguredTableResponseContent,
  UpdateIdMappingTableInput as Schemas_UpdateIdMappingTableInput,
  UpdateIdMappingTableResponseContent as Schemas_UpdateIdMappingTableResponseContent,
  UpdateIdNamespaceAssociationInput as Schemas_UpdateIdNamespaceAssociationInput,
  UpdateIdNamespaceAssociationResponseContent as Schemas_UpdateIdNamespaceAssociationResponseContent,
  UpdateIntermediateTableAnalysisRuleInput as Schemas_UpdateIntermediateTableAnalysisRuleInput,
  UpdateIntermediateTableAnalysisRuleResponseContent as Schemas_UpdateIntermediateTableAnalysisRuleResponseContent,
  UpdateIntermediateTableInput as Schemas_UpdateIntermediateTableInput,
  UpdateIntermediateTableResponseContent as Schemas_UpdateIntermediateTableResponseContent,
  UpdateMembershipInput as Schemas_UpdateMembershipInput,
  UpdateMembershipResponseContent as Schemas_UpdateMembershipResponseContent,
  UpdatePrivacyBudgetTemplateInput as Schemas_UpdatePrivacyBudgetTemplateInput,
  UpdatePrivacyBudgetTemplateResponseContent as Schemas_UpdatePrivacyBudgetTemplateResponseContent,
  UpdateProtectedJobInput as Schemas_UpdateProtectedJobInput,
  UpdateProtectedJobResponseContent as Schemas_UpdateProtectedJobResponseContent,
  UpdateProtectedQueryInput as Schemas_UpdateProtectedQueryInput,
  UpdateProtectedQueryResponseContent as Schemas_UpdateProtectedQueryResponseContent,
  ValidationException as Schemas_ValidationException,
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
  schema: Schemas_AccessDeniedException,
};

const cleanRoomsErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const cleanRoomsErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const cleanRoomsErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const cleanRoomsErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const cleanRoomsErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const cleanRoomsErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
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
      params: Schemas_BatchGetCollaborationAnalysisTemplateInput.mapFields(
        FxStruct_pick(["collaborationIdentifier"]),
      ),
      payload: Schemas_BatchGetCollaborationAnalysisTemplateInput.mapFields(
        FxStruct_pick(["analysisTemplateArns"]),
      ),
    },
    input: Schemas_BatchGetCollaborationAnalysisTemplateInput,
    output: Schemas_BatchGetCollaborationAnalysisTemplateResponseContent,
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
      params: Schemas_BatchGetSchemaInput.mapFields(
        FxStruct_pick(["collaborationIdentifier"]),
      ),
      payload: Schemas_BatchGetSchemaInput.mapFields(FxStruct_pick(["names"])),
    },
    input: Schemas_BatchGetSchemaInput,
    output: Schemas_BatchGetSchemaResponseContent,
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
      params: Schemas_BatchGetSchemaAnalysisRuleInput.mapFields(
        FxStruct_pick(["collaborationIdentifier"]),
      ),
      payload: Schemas_BatchGetSchemaAnalysisRuleInput.mapFields(
        FxStruct_pick(["schemaAnalysisRuleRequests"]),
      ),
    },
    input: Schemas_BatchGetSchemaAnalysisRuleInput,
    output: Schemas_BatchGetSchemaAnalysisRuleResponseContent,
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
      params: Schemas_CreateAnalysisTemplateInput.mapFields(
        FxStruct_pick(["membershipIdentifier"]),
      ),
      payload: Schemas_CreateAnalysisTemplateInput.mapFields(
        FxStruct_pick([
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
    input: Schemas_CreateAnalysisTemplateInput,
    output: Schemas_CreateAnalysisTemplateResponseContent,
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
      payload: Schemas_CreateCollaborationInput.mapFields(
        FxStruct_pick([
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
    input: Schemas_CreateCollaborationInput,
    output: Schemas_CreateCollaborationResponseContent,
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
      params: Schemas_CreateCollaborationChangeRequestInput.mapFields(
        FxStruct_pick(["collaborationIdentifier"]),
      ),
      payload: Schemas_CreateCollaborationChangeRequestInput.mapFields(
        FxStruct_pick(["changes"]),
      ),
    },
    input: Schemas_CreateCollaborationChangeRequestInput,
    output: Schemas_CreateCollaborationChangeRequestResponseContent,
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
      params: Schemas_CreateConfiguredAudienceModelAssociationInput.mapFields(
        FxStruct_pick(["membershipIdentifier"]),
      ),
      payload: Schemas_CreateConfiguredAudienceModelAssociationInput.mapFields(
        FxStruct_pick([
          "manageResourcePolicies",
          "configuredAudienceModelArn",
          "configuredAudienceModelAssociationName",
          "description",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateConfiguredAudienceModelAssociationInput,
    output: Schemas_CreateConfiguredAudienceModelAssociationResponseContent,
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
      payload: Schemas_CreateConfiguredTableInput.mapFields(
        FxStruct_pick([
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
    input: Schemas_CreateConfiguredTableInput,
    output: Schemas_CreateConfiguredTableResponseContent,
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
      params: Schemas_CreateConfiguredTableAnalysisRuleInput.mapFields(
        FxStruct_pick(["configuredTableIdentifier"]),
      ),
      payload: Schemas_CreateConfiguredTableAnalysisRuleInput.mapFields(
        FxStruct_pick(["analysisRuleType", "analysisRulePolicy"]),
      ),
    },
    input: Schemas_CreateConfiguredTableAnalysisRuleInput,
    output: Schemas_CreateConfiguredTableAnalysisRuleResponseContent,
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
      params: Schemas_CreateConfiguredTableAssociationInput.mapFields(
        FxStruct_pick(["membershipIdentifier"]),
      ),
      payload: Schemas_CreateConfiguredTableAssociationInput.mapFields(
        FxStruct_pick([
          "configuredTableIdentifier",
          "roleArn",
          "name",
          "description",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateConfiguredTableAssociationInput,
    output: Schemas_CreateConfiguredTableAssociationResponseContent,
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
      params:
        Schemas_CreateConfiguredTableAssociationAnalysisRuleInput.mapFields(
          FxStruct_pick([
            "membershipIdentifier",
            "configuredTableAssociationIdentifier",
          ]),
        ),
      payload:
        Schemas_CreateConfiguredTableAssociationAnalysisRuleInput.mapFields(
          FxStruct_pick(["analysisRuleType", "analysisRulePolicy"]),
        ),
    },
    input: Schemas_CreateConfiguredTableAssociationAnalysisRuleInput,
    output: Schemas_CreateConfiguredTableAssociationAnalysisRuleResponseContent,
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
      params: Schemas_CreateIdMappingTableInput.mapFields(
        FxStruct_pick(["membershipIdentifier"]),
      ),
      payload: Schemas_CreateIdMappingTableInput.mapFields(
        FxStruct_pick([
          "kmsKeyArn",
          "name",
          "description",
          "inputReferenceConfig",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateIdMappingTableInput,
    output: Schemas_CreateIdMappingTableResponseContent,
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
      params: Schemas_CreateIdNamespaceAssociationInput.mapFields(
        FxStruct_pick(["membershipIdentifier"]),
      ),
      payload: Schemas_CreateIdNamespaceAssociationInput.mapFields(
        FxStruct_pick([
          "idMappingConfig",
          "name",
          "description",
          "inputReferenceConfig",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateIdNamespaceAssociationInput,
    output: Schemas_CreateIdNamespaceAssociationResponseContent,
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
      params: Schemas_CreateIntermediateTableInput.mapFields(
        FxStruct_pick(["membershipIdentifier"]),
      ),
      payload: Schemas_CreateIntermediateTableInput.mapFields(
        FxStruct_pick([
          "retentionInDays",
          "kmsKeyArn",
          "populationAnalysisConfiguration",
          "name",
          "description",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateIntermediateTableInput,
    output: Schemas_CreateIntermediateTableResponseContent,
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
      params: Schemas_CreateIntermediateTableAnalysisRuleInput.mapFields(
        FxStruct_pick(["intermediateTableIdentifier", "membershipIdentifier"]),
      ),
      payload: Schemas_CreateIntermediateTableAnalysisRuleInput.mapFields(
        FxStruct_pick(["analysisRuleType", "analysisRulePolicy"]),
      ),
    },
    input: Schemas_CreateIntermediateTableAnalysisRuleInput,
    output: Schemas_CreateIntermediateTableAnalysisRuleResponseContent,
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
      payload: Schemas_CreateMembershipInput.mapFields(
        FxStruct_pick([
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
    input: Schemas_CreateMembershipInput,
    output: Schemas_CreateMembershipResponseContent,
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
      params: Schemas_CreatePrivacyBudgetTemplateInput.mapFields(
        FxStruct_pick(["membershipIdentifier"]),
      ),
      payload: Schemas_CreatePrivacyBudgetTemplateInput.mapFields(
        FxStruct_pick([
          "autoRefresh",
          "privacyBudgetType",
          "parameters",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreatePrivacyBudgetTemplateInput,
    output: Schemas_CreatePrivacyBudgetTemplateResponseContent,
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
      params: Schemas_DeleteAnalysisTemplateInput.mapFields(
        FxStruct_pick(["analysisTemplateIdentifier", "membershipIdentifier"]),
      ),
    },
    input: Schemas_DeleteAnalysisTemplateInput,
    output: HttpApiSchema_Empty(204),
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
      params: Schemas_DeleteCollaborationInput.mapFields(
        FxStruct_pick(["collaborationIdentifier"]),
      ),
    },
    input: Schemas_DeleteCollaborationInput,
    output: HttpApiSchema_Empty(204),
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
      params: Schemas_DeleteConfiguredAudienceModelAssociationInput.mapFields(
        FxStruct_pick([
          "membershipIdentifier",
          "configuredAudienceModelAssociationIdentifier",
        ]),
      ),
    },
    input: Schemas_DeleteConfiguredAudienceModelAssociationInput,
    output: HttpApiSchema_Empty(204),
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
      params: Schemas_DeleteConfiguredTableInput.mapFields(
        FxStruct_pick(["configuredTableIdentifier"]),
      ),
    },
    input: Schemas_DeleteConfiguredTableInput,
    output: HttpApiSchema_Empty(204),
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
      params: Schemas_DeleteConfiguredTableAnalysisRuleInput.mapFields(
        FxStruct_pick(["configuredTableIdentifier", "analysisRuleType"]),
      ),
    },
    input: Schemas_DeleteConfiguredTableAnalysisRuleInput,
    output: HttpApiSchema_Empty(204),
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
      params: Schemas_DeleteConfiguredTableAssociationInput.mapFields(
        FxStruct_pick([
          "membershipIdentifier",
          "configuredTableAssociationIdentifier",
        ]),
      ),
    },
    input: Schemas_DeleteConfiguredTableAssociationInput,
    output: HttpApiSchema_Empty(204),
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
      params:
        Schemas_DeleteConfiguredTableAssociationAnalysisRuleInput.mapFields(
          FxStruct_pick([
            "membershipIdentifier",
            "configuredTableAssociationIdentifier",
            "analysisRuleType",
          ]),
        ),
    },
    input: Schemas_DeleteConfiguredTableAssociationAnalysisRuleInput,
    output: HttpApiSchema_Empty(204),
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
      params: Schemas_DeleteIdMappingTableInput.mapFields(
        FxStruct_pick(["idMappingTableIdentifier", "membershipIdentifier"]),
      ),
    },
    input: Schemas_DeleteIdMappingTableInput,
    output: HttpApiSchema_Empty(204),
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
      params: Schemas_DeleteIdNamespaceAssociationInput.mapFields(
        FxStruct_pick([
          "idNamespaceAssociationIdentifier",
          "membershipIdentifier",
        ]),
      ),
    },
    input: Schemas_DeleteIdNamespaceAssociationInput,
    output: HttpApiSchema_Empty(204),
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
      params: Schemas_DeleteIntermediateTableInput.mapFields(
        FxStruct_pick(["intermediateTableIdentifier", "membershipIdentifier"]),
      ),
    },
    input: Schemas_DeleteIntermediateTableInput,
    output: HttpApiSchema_Empty(204),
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
      params: Schemas_DeleteIntermediateTableAnalysisRuleInput.mapFields(
        FxStruct_pick([
          "intermediateTableIdentifier",
          "membershipIdentifier",
          "analysisRuleType",
        ]),
      ),
    },
    input: Schemas_DeleteIntermediateTableAnalysisRuleInput,
    output: HttpApiSchema_Empty(204),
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
      params: Schemas_DeleteMemberInput.mapFields(
        FxStruct_pick(["accountId", "collaborationIdentifier"]),
      ),
    },
    input: Schemas_DeleteMemberInput,
    output: HttpApiSchema_Empty(204),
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
      params: Schemas_DeleteMembershipInput.mapFields(
        FxStruct_pick(["membershipIdentifier"]),
      ),
    },
    input: Schemas_DeleteMembershipInput,
    output: HttpApiSchema_Empty(204),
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
      params: Schemas_DeletePrivacyBudgetTemplateInput.mapFields(
        FxStruct_pick([
          "membershipIdentifier",
          "privacyBudgetTemplateIdentifier",
        ]),
      ),
    },
    input: Schemas_DeletePrivacyBudgetTemplateInput,
    output: HttpApiSchema_Empty(204),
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
      params: Schemas_DisallowIntermediateTableInput.mapFields(
        FxStruct_pick(["membershipIdentifier"]),
      ),
      payload: Schemas_DisallowIntermediateTableInput.mapFields(
        FxStruct_pick(["intermediateTableName", "includeDescendants"]),
      ),
    },
    input: Schemas_DisallowIntermediateTableInput,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_GetAnalysisLogExportInput.mapFields(
        FxStruct_pick(["membershipIdentifier", "analysisLogExportIdentifier"]),
      ),
    },
    input: Schemas_GetAnalysisLogExportInput,
    output: Schemas_GetAnalysisLogExportResponseContent,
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
      params: Schemas_GetAnalysisTemplateInput.mapFields(
        FxStruct_pick(["analysisTemplateIdentifier", "membershipIdentifier"]),
      ),
    },
    input: Schemas_GetAnalysisTemplateInput,
    output: Schemas_GetAnalysisTemplateResponseContent,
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
      params: Schemas_GetCollaborationInput.mapFields(
        FxStruct_pick(["collaborationIdentifier"]),
      ),
    },
    input: Schemas_GetCollaborationInput,
    output: Schemas_GetCollaborationResponseContent,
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
      params: Schemas_GetCollaborationAnalysisTemplateInput.mapFields(
        FxStruct_pick(["collaborationIdentifier", "analysisTemplateArn"]),
      ),
    },
    input: Schemas_GetCollaborationAnalysisTemplateInput,
    output: Schemas_GetCollaborationAnalysisTemplateResponseContent,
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
      params: Schemas_GetCollaborationChangeRequestInput.mapFields(
        FxStruct_pick(["changeRequestIdentifier", "collaborationIdentifier"]),
      ),
    },
    input: Schemas_GetCollaborationChangeRequestInput,
    output: Schemas_GetCollaborationChangeRequestResponseContent,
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
      params:
        Schemas_GetCollaborationConfiguredAudienceModelAssociationInput.mapFields(
          FxStruct_pick([
            "configuredAudienceModelAssociationIdentifier",
            "collaborationIdentifier",
          ]),
        ),
    },
    input: Schemas_GetCollaborationConfiguredAudienceModelAssociationInput,
    output:
      Schemas_GetCollaborationConfiguredAudienceModelAssociationResponseContent,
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
      params: Schemas_GetCollaborationIdNamespaceAssociationInput.mapFields(
        FxStruct_pick([
          "idNamespaceAssociationIdentifier",
          "collaborationIdentifier",
        ]),
      ),
    },
    input: Schemas_GetCollaborationIdNamespaceAssociationInput,
    output: Schemas_GetCollaborationIdNamespaceAssociationResponseContent,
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
      params: Schemas_GetCollaborationPrivacyBudgetTemplateInput.mapFields(
        FxStruct_pick([
          "collaborationIdentifier",
          "privacyBudgetTemplateIdentifier",
        ]),
      ),
    },
    input: Schemas_GetCollaborationPrivacyBudgetTemplateInput,
    output: Schemas_GetCollaborationPrivacyBudgetTemplateResponseContent,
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
      params: Schemas_GetConfiguredAudienceModelAssociationInput.mapFields(
        FxStruct_pick([
          "membershipIdentifier",
          "configuredAudienceModelAssociationIdentifier",
        ]),
      ),
    },
    input: Schemas_GetConfiguredAudienceModelAssociationInput,
    output: Schemas_GetConfiguredAudienceModelAssociationResponseContent,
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
      params: Schemas_GetConfiguredTableInput.mapFields(
        FxStruct_pick(["configuredTableIdentifier"]),
      ),
    },
    input: Schemas_GetConfiguredTableInput,
    output: Schemas_GetConfiguredTableResponseContent,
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
      params: Schemas_GetConfiguredTableAnalysisRuleInput.mapFields(
        FxStruct_pick(["configuredTableIdentifier", "analysisRuleType"]),
      ),
    },
    input: Schemas_GetConfiguredTableAnalysisRuleInput,
    output: Schemas_GetConfiguredTableAnalysisRuleResponseContent,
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
      params: Schemas_GetConfiguredTableAssociationInput.mapFields(
        FxStruct_pick([
          "membershipIdentifier",
          "configuredTableAssociationIdentifier",
        ]),
      ),
    },
    input: Schemas_GetConfiguredTableAssociationInput,
    output: Schemas_GetConfiguredTableAssociationResponseContent,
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
      params: Schemas_GetConfiguredTableAssociationAnalysisRuleInput.mapFields(
        FxStruct_pick([
          "membershipIdentifier",
          "configuredTableAssociationIdentifier",
          "analysisRuleType",
        ]),
      ),
    },
    input: Schemas_GetConfiguredTableAssociationAnalysisRuleInput,
    output: Schemas_GetConfiguredTableAssociationAnalysisRuleResponseContent,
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
      params: Schemas_GetIdMappingTableInput.mapFields(
        FxStruct_pick(["idMappingTableIdentifier", "membershipIdentifier"]),
      ),
    },
    input: Schemas_GetIdMappingTableInput,
    output: Schemas_GetIdMappingTableResponseContent,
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
      params: Schemas_GetIdNamespaceAssociationInput.mapFields(
        FxStruct_pick([
          "idNamespaceAssociationIdentifier",
          "membershipIdentifier",
        ]),
      ),
    },
    input: Schemas_GetIdNamespaceAssociationInput,
    output: Schemas_GetIdNamespaceAssociationResponseContent,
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
      params: Schemas_GetIntermediateTableInput.mapFields(
        FxStruct_pick(["intermediateTableIdentifier", "membershipIdentifier"]),
      ),
    },
    input: Schemas_GetIntermediateTableInput,
    output: Schemas_GetIntermediateTableResponseContent,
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
      params: Schemas_GetIntermediateTableAnalysisRuleInput.mapFields(
        FxStruct_pick([
          "intermediateTableIdentifier",
          "membershipIdentifier",
          "analysisRuleType",
        ]),
      ),
    },
    input: Schemas_GetIntermediateTableAnalysisRuleInput,
    output: Schemas_GetIntermediateTableAnalysisRuleResponseContent,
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
      params: Schemas_GetMembershipInput.mapFields(
        FxStruct_pick(["membershipIdentifier"]),
      ),
    },
    input: Schemas_GetMembershipInput,
    output: Schemas_GetMembershipResponseContent,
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
      params: Schemas_GetPrivacyBudgetTemplateInput.mapFields(
        FxStruct_pick([
          "membershipIdentifier",
          "privacyBudgetTemplateIdentifier",
        ]),
      ),
    },
    input: Schemas_GetPrivacyBudgetTemplateInput,
    output: Schemas_GetPrivacyBudgetTemplateResponseContent,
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
      params: Schemas_GetProtectedJobInput.mapFields(
        FxStruct_pick(["protectedJobIdentifier", "membershipIdentifier"]),
      ),
    },
    input: Schemas_GetProtectedJobInput,
    output: Schemas_GetProtectedJobResponseContent,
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
      params: Schemas_GetProtectedQueryInput.mapFields(
        FxStruct_pick(["protectedQueryIdentifier", "membershipIdentifier"]),
      ),
    },
    input: Schemas_GetProtectedQueryInput,
    output: Schemas_GetProtectedQueryResponseContent,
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
      params: Schemas_GetSchemaInput.mapFields(
        FxStruct_pick(["name", "collaborationIdentifier"]),
      ),
    },
    input: Schemas_GetSchemaInput,
    output: Schemas_GetSchemaResponseContent,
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
      params: Schemas_GetSchemaAnalysisRuleInput.mapFields(
        FxStruct_pick(["name", "collaborationIdentifier", "type"]),
      ),
    },
    input: Schemas_GetSchemaAnalysisRuleInput,
    output: Schemas_GetSchemaAnalysisRuleResponseContent,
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
      params: Schemas_ListAnalysisLogExportsInput.mapFields(
        FxStruct_pick(["membershipIdentifier"]),
      ),
      query: Schemas_ListAnalysisLogExportsInput.mapFields(
        FxStruct_pick([
          "nextToken",
          "maxResults",
          "analysisIdentifier",
          "status",
        ]),
      ),
    },
    input: Schemas_ListAnalysisLogExportsInput,
    output: Schemas_ListAnalysisLogExportsResponseContent,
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
      params: Schemas_ListAnalysisTemplatesInput.mapFields(
        FxStruct_pick(["membershipIdentifier"]),
      ),
      query: Schemas_ListAnalysisTemplatesInput.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListAnalysisTemplatesInput,
    output: Schemas_ListAnalysisTemplatesResponseContent,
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
      params: Schemas_ListCollaborationAnalysisTemplatesInput.mapFields(
        FxStruct_pick(["collaborationIdentifier"]),
      ),
      query: Schemas_ListCollaborationAnalysisTemplatesInput.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListCollaborationAnalysisTemplatesInput,
    output: Schemas_ListCollaborationAnalysisTemplatesResponseContent,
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
      params: Schemas_ListCollaborationChangeRequestsInput.mapFields(
        FxStruct_pick(["collaborationIdentifier"]),
      ),
      query: Schemas_ListCollaborationChangeRequestsInput.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "status"]),
      ),
    },
    input: Schemas_ListCollaborationChangeRequestsInput,
    output: Schemas_ListCollaborationChangeRequestsResponseContent,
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
        Schemas_ListCollaborationConfiguredAudienceModelAssociationsInput.mapFields(
          FxStruct_pick(["collaborationIdentifier"]),
        ),
      query:
        Schemas_ListCollaborationConfiguredAudienceModelAssociationsInput.mapFields(
          FxStruct_pick(["nextToken", "maxResults"]),
        ),
    },
    input: Schemas_ListCollaborationConfiguredAudienceModelAssociationsInput,
    output:
      Schemas_ListCollaborationConfiguredAudienceModelAssociationsResponseContent,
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
      params: Schemas_ListCollaborationIdNamespaceAssociationsInput.mapFields(
        FxStruct_pick(["collaborationIdentifier"]),
      ),
      query: Schemas_ListCollaborationIdNamespaceAssociationsInput.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListCollaborationIdNamespaceAssociationsInput,
    output: Schemas_ListCollaborationIdNamespaceAssociationsResponseContent,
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
      params: Schemas_ListCollaborationPrivacyBudgetTemplatesInput.mapFields(
        FxStruct_pick(["collaborationIdentifier"]),
      ),
      query: Schemas_ListCollaborationPrivacyBudgetTemplatesInput.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListCollaborationPrivacyBudgetTemplatesInput,
    output: Schemas_ListCollaborationPrivacyBudgetTemplatesResponseContent,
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
      params: Schemas_ListCollaborationPrivacyBudgetsInput.mapFields(
        FxStruct_pick(["collaborationIdentifier"]),
      ),
      query: Schemas_ListCollaborationPrivacyBudgetsInput.mapFields(
        FxStruct_pick([
          "privacyBudgetType",
          "maxResults",
          "nextToken",
          "accessBudgetResourceArn",
        ]),
      ),
    },
    input: Schemas_ListCollaborationPrivacyBudgetsInput,
    output: Schemas_ListCollaborationPrivacyBudgetsResponseContent,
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
      query: Schemas_ListCollaborationsInput.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "memberStatus"]),
      ),
    },
    input: Schemas_ListCollaborationsInput,
    output: Schemas_ListCollaborationsResponseContent,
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
      params: Schemas_ListConfiguredAudienceModelAssociationsInput.mapFields(
        FxStruct_pick(["membershipIdentifier"]),
      ),
      query: Schemas_ListConfiguredAudienceModelAssociationsInput.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListConfiguredAudienceModelAssociationsInput,
    output: Schemas_ListConfiguredAudienceModelAssociationsResponseContent,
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
      params: Schemas_ListConfiguredTableAssociationsInput.mapFields(
        FxStruct_pick(["membershipIdentifier"]),
      ),
      query: Schemas_ListConfiguredTableAssociationsInput.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListConfiguredTableAssociationsInput,
    output: Schemas_ListConfiguredTableAssociationsResponseContent,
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
      query: Schemas_ListConfiguredTablesInput.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListConfiguredTablesInput,
    output: Schemas_ListConfiguredTablesResponseContent,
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
      params: Schemas_ListIdMappingTablesInput.mapFields(
        FxStruct_pick(["membershipIdentifier"]),
      ),
      query: Schemas_ListIdMappingTablesInput.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListIdMappingTablesInput,
    output: Schemas_ListIdMappingTablesResponseContent,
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
      params: Schemas_ListIdNamespaceAssociationsInput.mapFields(
        FxStruct_pick(["membershipIdentifier"]),
      ),
      query: Schemas_ListIdNamespaceAssociationsInput.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListIdNamespaceAssociationsInput,
    output: Schemas_ListIdNamespaceAssociationsResponseContent,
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
      params: Schemas_ListIntermediateTableVersionsInput.mapFields(
        FxStruct_pick(["intermediateTableIdentifier", "membershipIdentifier"]),
      ),
      query: Schemas_ListIntermediateTableVersionsInput.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListIntermediateTableVersionsInput,
    output: Schemas_ListIntermediateTableVersionsResponseContent,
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
      params: Schemas_ListIntermediateTablesInput.mapFields(
        FxStruct_pick(["membershipIdentifier"]),
      ),
      query: Schemas_ListIntermediateTablesInput.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListIntermediateTablesInput,
    output: Schemas_ListIntermediateTablesResponseContent,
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
      params: Schemas_ListMembersInput.mapFields(
        FxStruct_pick(["collaborationIdentifier"]),
      ),
      query: Schemas_ListMembersInput.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListMembersInput,
    output: Schemas_ListMembersResponseContent,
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
      query: Schemas_ListMembershipsInput.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "status"]),
      ),
    },
    input: Schemas_ListMembershipsInput,
    output: Schemas_ListMembershipsResponseContent,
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
      params: Schemas_ListPrivacyBudgetTemplatesInput.mapFields(
        FxStruct_pick(["membershipIdentifier"]),
      ),
      query: Schemas_ListPrivacyBudgetTemplatesInput.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListPrivacyBudgetTemplatesInput,
    output: Schemas_ListPrivacyBudgetTemplatesResponseContent,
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
      params: Schemas_ListPrivacyBudgetsInput.mapFields(
        FxStruct_pick(["membershipIdentifier"]),
      ),
      query: Schemas_ListPrivacyBudgetsInput.mapFields(
        FxStruct_pick([
          "privacyBudgetType",
          "nextToken",
          "maxResults",
          "accessBudgetResourceArn",
        ]),
      ),
    },
    input: Schemas_ListPrivacyBudgetsInput,
    output: Schemas_ListPrivacyBudgetsResponseContent,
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
      params: Schemas_ListProtectedJobsInput.mapFields(
        FxStruct_pick(["membershipIdentifier"]),
      ),
      query: Schemas_ListProtectedJobsInput.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "status"]),
      ),
    },
    input: Schemas_ListProtectedJobsInput,
    output: Schemas_ListProtectedJobsResponseContent,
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
      params: Schemas_ListProtectedQueriesInput.mapFields(
        FxStruct_pick(["membershipIdentifier"]),
      ),
      query: Schemas_ListProtectedQueriesInput.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "status"]),
      ),
    },
    input: Schemas_ListProtectedQueriesInput,
    output: Schemas_ListProtectedQueriesResponseContent,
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
      params: Schemas_ListSchemasInput.mapFields(
        FxStruct_pick(["collaborationIdentifier"]),
      ),
      query: Schemas_ListSchemasInput.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "schemaType"]),
      ),
    },
    input: Schemas_ListSchemasInput,
    output: Schemas_ListSchemasResponseContent,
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
      params: Schemas_ListTagsForResourceInput.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
    },
    input: Schemas_ListTagsForResourceInput,
    output: Schemas_ListTagsForResourceResponseContent,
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
      params: Schemas_PopulateIdMappingTableInput.mapFields(
        FxStruct_pick(["idMappingTableIdentifier", "membershipIdentifier"]),
      ),
      payload: Schemas_PopulateIdMappingTableInput.mapFields(
        FxStruct_pick(["jobType"]),
      ),
    },
    input: Schemas_PopulateIdMappingTableInput,
    output: Schemas_PopulateIdMappingTableResponseContent,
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
      params: Schemas_PopulateIntermediateTableInput.mapFields(
        FxStruct_pick(["intermediateTableIdentifier", "membershipIdentifier"]),
      ),
      payload: Schemas_PopulateIntermediateTableInput.mapFields(
        FxStruct_pick([
          "computeConfiguration",
          "analysisPayerAccountId",
          "parameters",
        ]),
      ),
    },
    input: Schemas_PopulateIntermediateTableInput,
    output: Schemas_PopulateIntermediateTableResponseContent,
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
      params: Schemas_PreviewPrivacyImpactInput.mapFields(
        FxStruct_pick(["membershipIdentifier"]),
      ),
      payload: Schemas_PreviewPrivacyImpactInput.mapFields(
        FxStruct_pick(["parameters"]),
      ),
    },
    input: Schemas_PreviewPrivacyImpactInput,
    output: Schemas_PreviewPrivacyImpactResponseContent,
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
      params: Schemas_StartAnalysisLogExportInput.mapFields(
        FxStruct_pick(["membershipIdentifier"]),
      ),
      payload: Schemas_StartAnalysisLogExportInput.mapFields(
        FxStruct_pick(["resultConfiguration", "analysisId", "analysisType"]),
      ),
    },
    input: Schemas_StartAnalysisLogExportInput,
    output: Schemas_StartAnalysisLogExportResponseContent,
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
      params: Schemas_StartProtectedJobInput.mapFields(
        FxStruct_pick(["membershipIdentifier"]),
      ),
      payload: Schemas_StartProtectedJobInput.mapFields(
        FxStruct_pick([
          "resultConfiguration",
          "jobComputePayerAccountId",
          "computeConfiguration",
          "jobParameters",
          "type",
        ]),
      ),
    },
    input: Schemas_StartProtectedJobInput,
    output: Schemas_StartProtectedJobResponseContent,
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
      params: Schemas_StartProtectedQueryInput.mapFields(
        FxStruct_pick(["membershipIdentifier"]),
      ),
      payload: Schemas_StartProtectedQueryInput.mapFields(
        FxStruct_pick([
          "resultConfiguration",
          "computeConfiguration",
          "sqlParameters",
          "type",
          "queryComputePayerAccountId",
        ]),
      ),
    },
    input: Schemas_StartProtectedQueryInput,
    output: Schemas_StartProtectedQueryResponseContent,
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
      params: Schemas_TagResourceInput.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      payload: Schemas_TagResourceInput.mapFields(FxStruct_pick(["tags"])),
    },
    input: Schemas_TagResourceInput,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_UntagResourceInput.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      query: Schemas_UntagResourceInput.mapFields(FxStruct_pick(["tagKeys"])),
    },
    input: Schemas_UntagResourceInput,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_UpdateAnalysisTemplateInput.mapFields(
        FxStruct_pick(["analysisTemplateIdentifier", "membershipIdentifier"]),
      ),
      payload: Schemas_UpdateAnalysisTemplateInput.mapFields(
        FxStruct_pick(["description"]),
      ),
    },
    input: Schemas_UpdateAnalysisTemplateInput,
    output: Schemas_UpdateAnalysisTemplateResponseContent,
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
      params: Schemas_UpdateCollaborationInput.mapFields(
        FxStruct_pick(["collaborationIdentifier"]),
      ),
      payload: Schemas_UpdateCollaborationInput.mapFields(
        FxStruct_pick(["name", "description", "analyticsEngine"]),
      ),
    },
    input: Schemas_UpdateCollaborationInput,
    output: Schemas_UpdateCollaborationResponseContent,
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
      params: Schemas_UpdateCollaborationChangeRequestInput.mapFields(
        FxStruct_pick(["changeRequestIdentifier", "collaborationIdentifier"]),
      ),
      payload: Schemas_UpdateCollaborationChangeRequestInput.mapFields(
        FxStruct_pick(["action"]),
      ),
    },
    input: Schemas_UpdateCollaborationChangeRequestInput,
    output: Schemas_UpdateCollaborationChangeRequestResponseContent,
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
      params: Schemas_UpdateConfiguredAudienceModelAssociationInput.mapFields(
        FxStruct_pick([
          "membershipIdentifier",
          "configuredAudienceModelAssociationIdentifier",
        ]),
      ),
      payload: Schemas_UpdateConfiguredAudienceModelAssociationInput.mapFields(
        FxStruct_pick(["name", "description"]),
      ),
    },
    input: Schemas_UpdateConfiguredAudienceModelAssociationInput,
    output: Schemas_UpdateConfiguredAudienceModelAssociationResponseContent,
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
      params: Schemas_UpdateConfiguredTableInput.mapFields(
        FxStruct_pick(["configuredTableIdentifier"]),
      ),
      payload: Schemas_UpdateConfiguredTableInput.mapFields(
        FxStruct_pick([
          "tableReference",
          "analysisMethod",
          "selectedAnalysisMethods",
          "name",
          "description",
          "allowedColumns",
        ]),
      ),
    },
    input: Schemas_UpdateConfiguredTableInput,
    output: Schemas_UpdateConfiguredTableResponseContent,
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
      params: Schemas_UpdateConfiguredTableAnalysisRuleInput.mapFields(
        FxStruct_pick(["configuredTableIdentifier", "analysisRuleType"]),
      ),
      payload: Schemas_UpdateConfiguredTableAnalysisRuleInput.mapFields(
        FxStruct_pick(["analysisRulePolicy"]),
      ),
    },
    input: Schemas_UpdateConfiguredTableAnalysisRuleInput,
    output: Schemas_UpdateConfiguredTableAnalysisRuleResponseContent,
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
      params: Schemas_UpdateConfiguredTableAssociationInput.mapFields(
        FxStruct_pick([
          "membershipIdentifier",
          "configuredTableAssociationIdentifier",
        ]),
      ),
      payload: Schemas_UpdateConfiguredTableAssociationInput.mapFields(
        FxStruct_pick(["roleArn", "description"]),
      ),
    },
    input: Schemas_UpdateConfiguredTableAssociationInput,
    output: Schemas_UpdateConfiguredTableAssociationResponseContent,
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
      params:
        Schemas_UpdateConfiguredTableAssociationAnalysisRuleInput.mapFields(
          FxStruct_pick([
            "membershipIdentifier",
            "configuredTableAssociationIdentifier",
            "analysisRuleType",
          ]),
        ),
      payload:
        Schemas_UpdateConfiguredTableAssociationAnalysisRuleInput.mapFields(
          FxStruct_pick(["analysisRulePolicy"]),
        ),
    },
    input: Schemas_UpdateConfiguredTableAssociationAnalysisRuleInput,
    output: Schemas_UpdateConfiguredTableAssociationAnalysisRuleResponseContent,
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
      params: Schemas_UpdateIdMappingTableInput.mapFields(
        FxStruct_pick(["idMappingTableIdentifier", "membershipIdentifier"]),
      ),
      payload: Schemas_UpdateIdMappingTableInput.mapFields(
        FxStruct_pick(["kmsKeyArn", "description"]),
      ),
    },
    input: Schemas_UpdateIdMappingTableInput,
    output: Schemas_UpdateIdMappingTableResponseContent,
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
      params: Schemas_UpdateIdNamespaceAssociationInput.mapFields(
        FxStruct_pick([
          "idNamespaceAssociationIdentifier",
          "membershipIdentifier",
        ]),
      ),
      payload: Schemas_UpdateIdNamespaceAssociationInput.mapFields(
        FxStruct_pick(["idMappingConfig", "name", "description"]),
      ),
    },
    input: Schemas_UpdateIdNamespaceAssociationInput,
    output: Schemas_UpdateIdNamespaceAssociationResponseContent,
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
      params: Schemas_UpdateIntermediateTableInput.mapFields(
        FxStruct_pick(["intermediateTableIdentifier", "membershipIdentifier"]),
      ),
      payload: Schemas_UpdateIntermediateTableInput.mapFields(
        FxStruct_pick(["kmsKeyArn", "columns", "description"]),
      ),
    },
    input: Schemas_UpdateIntermediateTableInput,
    output: Schemas_UpdateIntermediateTableResponseContent,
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
      params: Schemas_UpdateIntermediateTableAnalysisRuleInput.mapFields(
        FxStruct_pick([
          "intermediateTableIdentifier",
          "membershipIdentifier",
          "analysisRuleType",
        ]),
      ),
      payload: Schemas_UpdateIntermediateTableAnalysisRuleInput.mapFields(
        FxStruct_pick(["analysisRulePolicy"]),
      ),
    },
    input: Schemas_UpdateIntermediateTableAnalysisRuleInput,
    output: Schemas_UpdateIntermediateTableAnalysisRuleResponseContent,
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
      params: Schemas_UpdateMembershipInput.mapFields(
        FxStruct_pick(["membershipIdentifier"]),
      ),
      payload: Schemas_UpdateMembershipInput.mapFields(
        FxStruct_pick([
          "jobLogStatus",
          "membershipPaymentConfiguration",
          "queryLogStatus",
          "defaultResultConfiguration",
          "defaultJobResultConfiguration",
        ]),
      ),
    },
    input: Schemas_UpdateMembershipInput,
    output: Schemas_UpdateMembershipResponseContent,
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
      params: Schemas_UpdatePrivacyBudgetTemplateInput.mapFields(
        FxStruct_pick([
          "membershipIdentifier",
          "privacyBudgetTemplateIdentifier",
        ]),
      ),
      payload: Schemas_UpdatePrivacyBudgetTemplateInput.mapFields(
        FxStruct_pick(["privacyBudgetType", "parameters"]),
      ),
    },
    input: Schemas_UpdatePrivacyBudgetTemplateInput,
    output: Schemas_UpdatePrivacyBudgetTemplateResponseContent,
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
      params: Schemas_UpdateProtectedJobInput.mapFields(
        FxStruct_pick(["protectedJobIdentifier", "membershipIdentifier"]),
      ),
      payload: Schemas_UpdateProtectedJobInput.mapFields(
        FxStruct_pick(["targetStatus"]),
      ),
    },
    input: Schemas_UpdateProtectedJobInput,
    output: Schemas_UpdateProtectedJobResponseContent,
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
      params: Schemas_UpdateProtectedQueryInput.mapFields(
        FxStruct_pick(["protectedQueryIdentifier", "membershipIdentifier"]),
      ),
      payload: Schemas_UpdateProtectedQueryInput.mapFields(
        FxStruct_pick(["targetStatus"]),
      ),
    },
    input: Schemas_UpdateProtectedQueryInput,
    output: Schemas_UpdateProtectedQueryResponseContent,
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
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      batchGetCollaborationAnalysisTemplateOperation(),
    ),
  );

/** Retrieves multiple schemas by their identifiers. */
export const makeBatchGetSchema = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(batchGetSchemaOperation()),
  );

/** Retrieves multiple analysis rule schemas. */
export const makeBatchGetSchemaAnalysisRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(batchGetSchemaAnalysisRuleOperation()),
  );

/** Creates a new analysis template. */
export const makeCreateAnalysisTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(createAnalysisTemplateOperation()),
  );

/** Creates a new collaboration. */
export const makeCreateCollaboration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(createCollaborationOperation()),
  );

/** Creates a new change request to modify an existing collaboration. This enables post-creation modifications to collaborations through a structured API-driven approach. */
export const makeCreateCollaborationChangeRequest = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      createCollaborationChangeRequestOperation(),
    ),
  );

/** Provides the details necessary to create a configured audience model association. */
export const makeCreateConfiguredAudienceModelAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      createConfiguredAudienceModelAssociationOperation(),
    ),
  );

/** Creates a new configured table resource. */
export const makeCreateConfiguredTable = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(createConfiguredTableOperation()),
  );

/** Creates a new analysis rule for a configured table. Currently, only one analysis rule can be created for a given configured table. */
export const makeCreateConfiguredTableAnalysisRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      createConfiguredTableAnalysisRuleOperation(),
    ),
  );

/** Creates a configured table association. A configured table association links a configured table with a collaboration. */
export const makeCreateConfiguredTableAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      createConfiguredTableAssociationOperation(),
    ),
  );

/** Creates a new analysis rule for an associated configured table. */
export const makeCreateConfiguredTableAssociationAnalysisRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      createConfiguredTableAssociationAnalysisRuleOperation(),
    ),
  );

/** Creates an ID mapping table. */
export const makeCreateIdMappingTable = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(createIdMappingTableOperation()),
  );

/** Creates an ID namespace association. */
export const makeCreateIdNamespaceAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      createIdNamespaceAssociationOperation(),
    ),
  );

/** Creates an intermediate table in a membership. The intermediate table is owned by the member with the CAN_QUERY ability. To populate the table with results, use PopulateIntermediateTable. */
export const makeCreateIntermediateTable = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(createIntermediateTableOperation()),
  );

/** Creates an analysis rule for an intermediate table. Only the CUSTOM analysis rule type is supported. Only the intermediate table owner can call this operation. */
export const makeCreateIntermediateTableAnalysisRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      createIntermediateTableAnalysisRuleOperation(),
    ),
  );

/** Creates a membership for a specific collaboration identifier and joins the collaboration. */
export const makeCreateMembership = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(createMembershipOperation()),
  );

/** Creates a privacy budget template for a specified collaboration. Each collaboration can have only one privacy budget template. If you need to change the privacy budget template, use the UpdatePrivacyBudgetTemplate operation. */
export const makeCreatePrivacyBudgetTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      createPrivacyBudgetTemplateOperation(),
    ),
  );

/** Deletes an analysis template. Success means AWS accepted the request. */
export const makeDeleteAnalysisTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(deleteAnalysisTemplateOperation()),
  );

/** Deletes a collaboration. It can only be called by the collaboration owner. Success means AWS accepted the request. */
export const makeDeleteCollaboration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(deleteCollaborationOperation()),
  );

/** Provides the information necessary to delete a configured audience model association. Success means AWS accepted the request. */
export const makeDeleteConfiguredAudienceModelAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      deleteConfiguredAudienceModelAssociationOperation(),
    ),
  );

/** Deletes a configured table. Success means AWS accepted the request. */
export const makeDeleteConfiguredTable = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(deleteConfiguredTableOperation()),
  );

/** Deletes a configured table analysis rule. Success means AWS accepted the request. */
export const makeDeleteConfiguredTableAnalysisRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      deleteConfiguredTableAnalysisRuleOperation(),
    ),
  );

/** Deletes a configured table association. Success means AWS accepted the request. */
export const makeDeleteConfiguredTableAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      deleteConfiguredTableAssociationOperation(),
    ),
  );

/** Deletes an analysis rule for a configured table association. Success means AWS accepted the request. */
export const makeDeleteConfiguredTableAssociationAnalysisRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      deleteConfiguredTableAssociationAnalysisRuleOperation(),
    ),
  );

/** Deletes an ID mapping table. Success means AWS accepted the request. */
export const makeDeleteIdMappingTable = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(deleteIdMappingTableOperation()),
  );

/** Deletes an ID namespace association. Success means AWS accepted the request. */
export const makeDeleteIdNamespaceAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      deleteIdNamespaceAssociationOperation(),
    ),
  );

/** Deletes an intermediate table. The delete is idempotent. Only the intermediate table owner can call this operation. Success means AWS accepted the request. */
export const makeDeleteIntermediateTable = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(deleteIntermediateTableOperation()),
  );

/** Deletes an analysis rule from an intermediate table. After the analysis rule is deleted, the intermediate table becomes unqueryable until a new analysis rule is attached. Only the intermediate table owner can call this operation. Success means AWS accepted the request. */
export const makeDeleteIntermediateTableAnalysisRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      deleteIntermediateTableAnalysisRuleOperation(),
    ),
  );

/** Removes the specified member from a collaboration. The removed member is placed in the Removed status and can't interact with the collaboration. The removed member's data is inaccessible to active members of the collaboration. Success means AWS accepted the request. */
export const makeDeleteMember = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(deleteMemberOperation()),
  );

/** Deletes a specified membership. All resources under a membership must be deleted. Success means AWS accepted the request. */
export const makeDeleteMembership = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(deleteMembershipOperation()),
  );

/** Deletes a privacy budget template for a specified collaboration. Success means AWS accepted the request. */
export const makeDeletePrivacyBudgetTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      deletePrivacyBudgetTemplateOperation(),
    ),
  );

/** Marks an intermediate table as invalid when it references the caller's base table. The data provider (base table owner) calls this operation, not the intermediate table owner. By default, the operation also marks all descendant intermediate tables as invalid. Success means AWS accepted the request. */
export const makeDisallowIntermediateTable = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(disallowIntermediateTableOperation()),
  );

/** Returns information about an analysis log export, including its current status and, if the export failed, the reason for the failure. */
export const makeGetAnalysisLogExport = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(getAnalysisLogExportOperation()),
  );

/** Retrieves an analysis template. */
export const makeGetAnalysisTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(getAnalysisTemplateOperation()),
  );

/** Returns metadata about a collaboration. */
export const makeGetCollaboration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(getCollaborationOperation()),
  );

/** Retrieves an analysis template within a collaboration. */
export const makeGetCollaborationAnalysisTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      getCollaborationAnalysisTemplateOperation(),
    ),
  );

/** Retrieves detailed information about a specific collaboration change request. */
export const makeGetCollaborationChangeRequest = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      getCollaborationChangeRequestOperation(),
    ),
  );

/** Retrieves a configured audience model association within a collaboration. */
export const makeGetCollaborationConfiguredAudienceModelAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      getCollaborationConfiguredAudienceModelAssociationOperation(),
    ),
  );

/** Retrieves an ID namespace association from a specific collaboration. */
export const makeGetCollaborationIdNamespaceAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      getCollaborationIdNamespaceAssociationOperation(),
    ),
  );

/** Returns details about a specified privacy budget template. */
export const makeGetCollaborationPrivacyBudgetTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      getCollaborationPrivacyBudgetTemplateOperation(),
    ),
  );

/** Returns information about a configured audience model association. */
export const makeGetConfiguredAudienceModelAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      getConfiguredAudienceModelAssociationOperation(),
    ),
  );

/** Retrieves a configured table. */
export const makeGetConfiguredTable = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(getConfiguredTableOperation()),
  );

/** Retrieves a configured table analysis rule. */
export const makeGetConfiguredTableAnalysisRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      getConfiguredTableAnalysisRuleOperation(),
    ),
  );

/** Retrieves a configured table association. */
export const makeGetConfiguredTableAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      getConfiguredTableAssociationOperation(),
    ),
  );

/** Retrieves the analysis rule for a configured table association. */
export const makeGetConfiguredTableAssociationAnalysisRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      getConfiguredTableAssociationAnalysisRuleOperation(),
    ),
  );

/** Retrieves an ID mapping table. */
export const makeGetIdMappingTable = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(getIdMappingTableOperation()),
  );

/** Retrieves an ID namespace association. */
export const makeGetIdNamespaceAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(getIdNamespaceAssociationOperation()),
  );

/** Retrieves an intermediate table. Returns the full details of the intermediate table, including schema, table dependencies, inherited constraints, child resources, and status. Only the intermediate table owner can call this operation. */
export const makeGetIntermediateTable = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(getIntermediateTableOperation()),
  );

/** Retrieves the analysis rule for an intermediate table. */
export const makeGetIntermediateTableAnalysisRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      getIntermediateTableAnalysisRuleOperation(),
    ),
  );

/** Retrieves a specified membership for an identifier. */
export const makeGetMembership = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(getMembershipOperation()),
  );

/** Returns details for a specified privacy budget template. */
export const makeGetPrivacyBudgetTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(getPrivacyBudgetTemplateOperation()),
  );

/** Returns job processing metadata. */
export const makeGetProtectedJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(getProtectedJobOperation()),
  );

/** Returns query processing metadata. */
export const makeGetProtectedQuery = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(getProtectedQueryOperation()),
  );

/** Retrieves the schema for a relation within a collaboration. */
export const makeGetSchema = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(getSchemaOperation()),
  );

/** Retrieves a schema analysis rule. */
export const makeGetSchemaAnalysisRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(getSchemaAnalysisRuleOperation()),
  );

/** Lists analysis log exports, sorted by the most recent export. Results are paginated. Use the nextToken parameter to retrieve additional results. This call returns one page. Use listAnalysisLogExportsPages to read subsequent pages. */
export const makeListAnalysisLogExports = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(listAnalysisLogExportsOperation()),
  );

/** Lists analysis templates that the caller owns. This call returns one page. Use listAnalysisTemplatesPages to read subsequent pages. */
export const makeListAnalysisTemplates = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(listAnalysisTemplatesOperation()),
  );

/** Lists analysis templates within a collaboration. This call returns one page. Use listCollaborationAnalysisTemplatesPages to read subsequent pages. */
export const makeListCollaborationAnalysisTemplates = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      listCollaborationAnalysisTemplatesOperation(),
    ),
  );

/** Lists all change requests for a collaboration with pagination support. Returns change requests sorted by creation time. This call returns one page. Use listCollaborationChangeRequestsPages to read subsequent pages. */
export const makeListCollaborationChangeRequests = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      listCollaborationChangeRequestsOperation(),
    ),
  );

/** Lists configured audience model associations within a collaboration. This call returns one page. Use listCollaborationConfiguredAudienceModelAssociationsPages to read subsequent pages. */
export const makeListCollaborationConfiguredAudienceModelAssociations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      listCollaborationConfiguredAudienceModelAssociationsOperation(),
    ),
  );

/** Returns a list of the ID namespace associations in a collaboration. This call returns one page. Use listCollaborationIdNamespaceAssociationsPages to read subsequent pages. */
export const makeListCollaborationIdNamespaceAssociations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      listCollaborationIdNamespaceAssociationsOperation(),
    ),
  );

/** Returns an array that summarizes each privacy budget template in a specified collaboration. This call returns one page. Use listCollaborationPrivacyBudgetTemplatesPages to read subsequent pages. */
export const makeListCollaborationPrivacyBudgetTemplates = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      listCollaborationPrivacyBudgetTemplatesOperation(),
    ),
  );

/** Returns an array that summarizes each privacy budget in a specified collaboration. The summary includes the collaboration ARN, creation time, creating account, and privacy budget details. This call returns one page. Use listCollaborationPrivacyBudgetsPages to read subsequent pages. */
export const makeListCollaborationPrivacyBudgets = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      listCollaborationPrivacyBudgetsOperation(),
    ),
  );

/** Lists collaborations the caller owns, is active in, or has been invited to. This call returns one page. Use listCollaborationsPages to read subsequent pages. */
export const makeListCollaborations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(listCollaborationsOperation()),
  );

/** Lists information about requested configured audience model associations. This call returns one page. Use listConfiguredAudienceModelAssociationsPages to read subsequent pages. */
export const makeListConfiguredAudienceModelAssociations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      listConfiguredAudienceModelAssociationsOperation(),
    ),
  );

/** Lists configured table associations for a membership. This call returns one page. Use listConfiguredTableAssociationsPages to read subsequent pages. */
export const makeListConfiguredTableAssociations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      listConfiguredTableAssociationsOperation(),
    ),
  );

/** Lists configured tables. This call returns one page. Use listConfiguredTablesPages to read subsequent pages. */
export const makeListConfiguredTables = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(listConfiguredTablesOperation()),
  );

/** Returns a list of ID mapping tables. This call returns one page. Use listIdMappingTablesPages to read subsequent pages. */
export const makeListIdMappingTables = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(listIdMappingTablesOperation()),
  );

/** Returns a list of ID namespace associations. This call returns one page. Use listIdNamespaceAssociationsPages to read subsequent pages. */
export const makeListIdNamespaceAssociations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      listIdNamespaceAssociationsOperation(),
    ),
  );

/** Lists the version history of an intermediate table. Each call to PopulateIntermediateTable creates a new version. We recommend using pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listIntermediateTableVersionsPages to read subsequent pages. */
export const makeListIntermediateTableVersions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      listIntermediateTableVersionsOperation(),
    ),
  );

/** Lists intermediate tables owned by the caller in a membership. We recommend using pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listIntermediateTablesPages to read subsequent pages. */
export const makeListIntermediateTables = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(listIntermediateTablesOperation()),
  );

/** Lists all members within a collaboration. This call returns one page. Use listMembersPages to read subsequent pages. */
export const makeListMembers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(listMembersOperation()),
  );

/** Lists all memberships resources within the caller's account. This call returns one page. Use listMembershipsPages to read subsequent pages. */
export const makeListMemberships = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(listMembershipsOperation()),
  );

/** Returns detailed information about the privacy budget templates in a specified membership. This call returns one page. Use listPrivacyBudgetTemplatesPages to read subsequent pages. */
export const makeListPrivacyBudgetTemplates = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(listPrivacyBudgetTemplatesOperation()),
  );

/** Returns detailed information about the privacy budgets in a specified membership. This call returns one page. Use listPrivacyBudgetsPages to read subsequent pages. */
export const makeListPrivacyBudgets = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(listPrivacyBudgetsOperation()),
  );

/** Lists protected jobs, sorted by most recent job. This call returns one page. Use listProtectedJobsPages to read subsequent pages. */
export const makeListProtectedJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(listProtectedJobsOperation()),
  );

/** Lists protected queries, sorted by the most recent query. This call returns one page. Use listProtectedQueriesPages to read subsequent pages. */
export const makeListProtectedQueries = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(listProtectedQueriesOperation()),
  );

/** Lists the schemas for relations within a collaboration. This call returns one page. Use listSchemasPages to read subsequent pages. */
export const makeListSchemas = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(listSchemasOperation()),
  );

/** Lists all of the tags that have been added to a resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(listTagsForResourceOperation()),
  );

/** Defines the information that's necessary to populate an ID mapping table. */
export const makePopulateIdMappingTable = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(populateIdMappingTableOperation()),
  );

/** Runs the stored query of an intermediate table and makes the results available for querying. Each call creates a new version. Use GetProtectedQuery with the returned analysis ID to track progress. Only the intermediate table owner can call this operation. */
export const makePopulateIntermediateTable = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(populateIntermediateTableOperation()),
  );

/** An estimate of the number of aggregation functions that the member who can query can run given epsilon and noise parameters. */
export const makePreviewPrivacyImpact = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(previewPrivacyImpactOperation()),
  );

/** Starts an export of the Apache Spark logs for a protected query to an Amazon S3 bucket that you own. Use the exported logs to diagnose a query that failed or that ran more slowly than you expected. */
export const makeStartAnalysisLogExport = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(startAnalysisLogExportOperation()),
  );

/** Creates a protected job that is started by Clean Rooms. */
export const makeStartProtectedJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(startProtectedJobOperation()),
  );

/** Creates a protected query that is started by Clean Rooms. */
export const makeStartProtectedQuery = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(startProtectedQueryOperation()),
  );

/** Tags a resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(tagResourceOperation()),
  );

/** Removes a tag or list of tags from a resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(untagResourceOperation()),
  );

/** Updates the analysis template metadata. */
export const makeUpdateAnalysisTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(updateAnalysisTemplateOperation()),
  );

/** Updates collaboration metadata and can only be called by the collaboration owner. */
export const makeUpdateCollaboration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(updateCollaborationOperation()),
  );

/** Updates an existing collaboration change request. This operation allows approval actions for pending change requests in collaborations (APPROVE, DENY, CANCEL, COMMIT). */
export const makeUpdateCollaborationChangeRequest = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      updateCollaborationChangeRequestOperation(),
    ),
  );

/** Provides the details necessary to update a configured audience model association. */
export const makeUpdateConfiguredAudienceModelAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      updateConfiguredAudienceModelAssociationOperation(),
    ),
  );

/** Updates a configured table. */
export const makeUpdateConfiguredTable = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(updateConfiguredTableOperation()),
  );

/** Updates a configured table analysis rule. */
export const makeUpdateConfiguredTableAnalysisRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      updateConfiguredTableAnalysisRuleOperation(),
    ),
  );

/** Updates a configured table association. */
export const makeUpdateConfiguredTableAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      updateConfiguredTableAssociationOperation(),
    ),
  );

/** Updates the analysis rule for a configured table association. */
export const makeUpdateConfiguredTableAssociationAnalysisRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      updateConfiguredTableAssociationAnalysisRuleOperation(),
    ),
  );

/** Provides the details that are necessary to update an ID mapping table. */
export const makeUpdateIdMappingTable = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(updateIdMappingTableOperation()),
  );

/** Provides the details that are necessary to update an ID namespace association. */
export const makeUpdateIdNamespaceAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      updateIdNamespaceAssociationOperation(),
    ),
  );

/** Updates an intermediate table. You can update the description, KMS key ARN, and column types of existing columns. Only the intermediate table owner can call this operation. */
export const makeUpdateIntermediateTable = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(updateIntermediateTableOperation()),
  );

/** Updates the analysis rule policy for an intermediate table. Only the intermediate table owner can call this operation. */
export const makeUpdateIntermediateTableAnalysisRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      updateIntermediateTableAnalysisRuleOperation(),
    ),
  );

/** Updates a membership. */
export const makeUpdateMembership = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(updateMembershipOperation()),
  );

/** Updates the privacy budget template for the specified collaboration. */
export const makeUpdatePrivacyBudgetTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(
      updatePrivacyBudgetTemplateOperation(),
    ),
  );

/** Updates the processing of a currently running job. */
export const makeUpdateProtectedJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(updateProtectedJobOperation()),
  );

/** Updates the processing of a currently running query. */
export const makeUpdateProtectedQuery = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(cleanRoomsService)(updateProtectedQueryOperation()),
  );

/** The makeCleanRoomsClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeCleanRoomsClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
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
    const listIdMappingTablesOperationDefinition =
      listIdMappingTablesOperation();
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
      createIntermediateTable: bindOperation(
        createIntermediateTableOperation(),
      ),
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
      deleteIntermediateTable: bindOperation(
        deleteIntermediateTableOperation(),
      ),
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
      listIdMappingTables: bindOperation(
        listIdMappingTablesOperationDefinition,
      ),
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
      updateIntermediateTable: bindOperation(
        updateIntermediateTableOperation(),
      ),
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
  },
);
