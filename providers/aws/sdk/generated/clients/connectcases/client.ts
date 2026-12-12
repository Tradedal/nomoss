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
  BatchGetCaseRuleRequest as Schemas_BatchGetCaseRuleRequest,
  BatchGetCaseRuleResponseContent as Schemas_BatchGetCaseRuleResponseContent,
  BatchGetFieldRequest as Schemas_BatchGetFieldRequest,
  BatchGetFieldResponseContent as Schemas_BatchGetFieldResponseContent,
  BatchPutFieldOptionsRequest as Schemas_BatchPutFieldOptionsRequest,
  BatchPutFieldOptionsResponseContent as Schemas_BatchPutFieldOptionsResponseContent,
  ConflictException as Schemas_ConflictException,
  CreateCaseRequest as Schemas_CreateCaseRequest,
  CreateCaseResponseContent as Schemas_CreateCaseResponseContent,
  CreateCaseRuleRequest as Schemas_CreateCaseRuleRequest,
  CreateCaseRuleResponseContent as Schemas_CreateCaseRuleResponseContent,
  CreateDomainRequest as Schemas_CreateDomainRequest,
  CreateDomainResponseContent as Schemas_CreateDomainResponseContent,
  CreateFieldRequest as Schemas_CreateFieldRequest,
  CreateFieldResponseContent as Schemas_CreateFieldResponseContent,
  CreateLayoutRequest as Schemas_CreateLayoutRequest,
  CreateLayoutResponseContent as Schemas_CreateLayoutResponseContent,
  CreateRelatedItemRequest as Schemas_CreateRelatedItemRequest,
  CreateRelatedItemResponseContent as Schemas_CreateRelatedItemResponseContent,
  CreateTemplateRequest as Schemas_CreateTemplateRequest,
  CreateTemplateResponseContent as Schemas_CreateTemplateResponseContent,
  DeleteCaseRequest as Schemas_DeleteCaseRequest,
  DeleteCaseRuleRequest as Schemas_DeleteCaseRuleRequest,
  DeleteDomainRequest as Schemas_DeleteDomainRequest,
  DeleteFieldRequest as Schemas_DeleteFieldRequest,
  DeleteLayoutRequest as Schemas_DeleteLayoutRequest,
  DeleteRelatedItemRequest as Schemas_DeleteRelatedItemRequest,
  DeleteTemplateRequest as Schemas_DeleteTemplateRequest,
  GetCaseAuditEventsRequest as Schemas_GetCaseAuditEventsRequest,
  GetCaseAuditEventsResponseContent as Schemas_GetCaseAuditEventsResponseContent,
  GetCaseEventConfigurationRequest as Schemas_GetCaseEventConfigurationRequest,
  GetCaseEventConfigurationResponseContent as Schemas_GetCaseEventConfigurationResponseContent,
  GetCaseRequest as Schemas_GetCaseRequest,
  GetCaseResponseContent as Schemas_GetCaseResponseContent,
  GetDomainRequest as Schemas_GetDomainRequest,
  GetDomainResponseContent as Schemas_GetDomainResponseContent,
  GetLayoutRequest as Schemas_GetLayoutRequest,
  GetLayoutResponseContent as Schemas_GetLayoutResponseContent,
  GetTemplateRequest as Schemas_GetTemplateRequest,
  GetTemplateResponseContent as Schemas_GetTemplateResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListCaseRulesRequest as Schemas_ListCaseRulesRequest,
  ListCaseRulesResponseContent as Schemas_ListCaseRulesResponseContent,
  ListCasesForContactRequest as Schemas_ListCasesForContactRequest,
  ListCasesForContactResponseContent as Schemas_ListCasesForContactResponseContent,
  ListDomainsRequest as Schemas_ListDomainsRequest,
  ListDomainsResponseContent as Schemas_ListDomainsResponseContent,
  ListFieldOptionsRequest as Schemas_ListFieldOptionsRequest,
  ListFieldOptionsResponseContent as Schemas_ListFieldOptionsResponseContent,
  ListFieldsRequest as Schemas_ListFieldsRequest,
  ListFieldsResponseContent as Schemas_ListFieldsResponseContent,
  ListLayoutsRequest as Schemas_ListLayoutsRequest,
  ListLayoutsResponseContent as Schemas_ListLayoutsResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ListTemplatesRequest as Schemas_ListTemplatesRequest,
  ListTemplatesResponseContent as Schemas_ListTemplatesResponseContent,
  PutCaseEventConfigurationRequest as Schemas_PutCaseEventConfigurationRequest,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  SearchAllRelatedItemsRequest as Schemas_SearchAllRelatedItemsRequest,
  SearchAllRelatedItemsResponseContent as Schemas_SearchAllRelatedItemsResponseContent,
  SearchCasesRequest as Schemas_SearchCasesRequest,
  SearchCasesResponseContent as Schemas_SearchCasesResponseContent,
  SearchRelatedItemsRequest as Schemas_SearchRelatedItemsRequest,
  SearchRelatedItemsResponseContent as Schemas_SearchRelatedItemsResponseContent,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateCaseRequest as Schemas_UpdateCaseRequest,
  UpdateCaseRuleRequest as Schemas_UpdateCaseRuleRequest,
  UpdateFieldRequest as Schemas_UpdateFieldRequest,
  UpdateLayoutRequest as Schemas_UpdateLayoutRequest,
  UpdateRelatedItemRequest as Schemas_UpdateRelatedItemRequest,
  UpdateRelatedItemResponseContent as Schemas_UpdateRelatedItemResponseContent,
  UpdateTemplateRequest as Schemas_UpdateTemplateRequest,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const connectCasesService: AwsServiceDefinition = {
  service: "com.amazonaws.connectcases#AmazonConnectCases",
  version: "2022-10-03",
  protocol: "restJson1",
  signingName: "cases",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://cases.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://cases.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cases.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cases.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cases.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cases.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://cases-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://cases-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cases-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cases-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cases-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cases-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://cases.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://cases.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cases.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cases.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cases.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cases.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://cases-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://cases-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cases-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cases-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cases-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cases-fips.{region}.api.amazonwebservices.eu",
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

const connectCasesErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const connectCasesErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: Schemas_InternalServerException,
};

const connectCasesErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const connectCasesErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {},
  schema: Schemas_ThrottlingException,
};

const connectCasesErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const connectCasesErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const connectCasesErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const batchGetCaseRuleOperation = () =>
  ({
    name: "BatchGetCaseRule",
    method: "POST",
    path: "/domains/:domainId/rules-batch",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_BatchGetCaseRuleRequest.mapFields(
        FxStruct_pick(["domainId"]),
      ),
      payload: Schemas_BatchGetCaseRuleRequest.mapFields(
        FxStruct_pick(["caseRules"]),
      ),
    },
    input: Schemas_BatchGetCaseRuleRequest,
    output: Schemas_BatchGetCaseRuleResponseContent,
    errors: [
      connectCasesErrorAccessDeniedException,
      connectCasesErrorInternalServerException,
      connectCasesErrorResourceNotFoundException,
      connectCasesErrorThrottlingException,
      connectCasesErrorValidationException,
    ],
  }) as const;

const batchGetFieldOperation = () =>
  ({
    name: "BatchGetField",
    method: "POST",
    path: "/domains/:domainId/fields-batch",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_BatchGetFieldRequest.mapFields(
        FxStruct_pick(["domainId"]),
      ),
      payload: Schemas_BatchGetFieldRequest.mapFields(
        FxStruct_pick(["fields"]),
      ),
    },
    input: Schemas_BatchGetFieldRequest,
    output: Schemas_BatchGetFieldResponseContent,
    errors: [
      connectCasesErrorAccessDeniedException,
      connectCasesErrorInternalServerException,
      connectCasesErrorResourceNotFoundException,
      connectCasesErrorThrottlingException,
      connectCasesErrorValidationException,
    ],
  }) as const;

const batchPutFieldOptionsOperation = () =>
  ({
    name: "BatchPutFieldOptions",
    method: "PUT",
    path: "/domains/:domainId/fields/:fieldId/options",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_BatchPutFieldOptionsRequest.mapFields(
        FxStruct_pick(["domainId", "fieldId"]),
      ),
      payload: Schemas_BatchPutFieldOptionsRequest.mapFields(
        FxStruct_pick(["options"]),
      ),
    },
    input: Schemas_BatchPutFieldOptionsRequest,
    output: Schemas_BatchPutFieldOptionsResponseContent,
    errors: [
      connectCasesErrorAccessDeniedException,
      connectCasesErrorInternalServerException,
      connectCasesErrorResourceNotFoundException,
      connectCasesErrorServiceQuotaExceededException,
      connectCasesErrorThrottlingException,
      connectCasesErrorValidationException,
    ],
  }) as const;

const createCaseOperation = () =>
  ({
    name: "CreateCase",
    method: "POST",
    path: "/domains/:domainId/cases",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateCaseRequest.mapFields(FxStruct_pick(["domainId"])),
      payload: Schemas_CreateCaseRequest.mapFields(
        FxStruct_pick([
          "performedBy",
          "clientToken",
          "templateId",
          "fields",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateCaseRequest,
    output: Schemas_CreateCaseResponseContent,
    errors: [
      connectCasesErrorAccessDeniedException,
      connectCasesErrorConflictException,
      connectCasesErrorInternalServerException,
      connectCasesErrorResourceNotFoundException,
      connectCasesErrorThrottlingException,
      connectCasesErrorValidationException,
    ],
  }) as const;

const createCaseRuleOperation = () =>
  ({
    name: "CreateCaseRule",
    method: "POST",
    path: "/domains/:domainId/case-rules",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateCaseRuleRequest.mapFields(
        FxStruct_pick(["domainId"]),
      ),
      payload: Schemas_CreateCaseRuleRequest.mapFields(
        FxStruct_pick(["name", "description", "rule"]),
      ),
    },
    input: Schemas_CreateCaseRuleRequest,
    output: Schemas_CreateCaseRuleResponseContent,
    errors: [
      connectCasesErrorAccessDeniedException,
      connectCasesErrorConflictException,
      connectCasesErrorInternalServerException,
      connectCasesErrorResourceNotFoundException,
      connectCasesErrorServiceQuotaExceededException,
      connectCasesErrorThrottlingException,
      connectCasesErrorValidationException,
    ],
  }) as const;

const createDomainOperation = () =>
  ({
    name: "CreateDomain",
    method: "POST",
    path: "/domains",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateDomainRequest.mapFields(FxStruct_pick(["name"])),
    },
    input: Schemas_CreateDomainRequest,
    output: Schemas_CreateDomainResponseContent,
    errors: [
      connectCasesErrorAccessDeniedException,
      connectCasesErrorConflictException,
      connectCasesErrorInternalServerException,
      connectCasesErrorServiceQuotaExceededException,
      connectCasesErrorThrottlingException,
      connectCasesErrorValidationException,
    ],
  }) as const;

const createFieldOperation = () =>
  ({
    name: "CreateField",
    method: "POST",
    path: "/domains/:domainId/fields",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateFieldRequest.mapFields(FxStruct_pick(["domainId"])),
      payload: Schemas_CreateFieldRequest.mapFields(
        FxStruct_pick(["name", "description", "attributes", "type"]),
      ),
    },
    input: Schemas_CreateFieldRequest,
    output: Schemas_CreateFieldResponseContent,
    errors: [
      connectCasesErrorAccessDeniedException,
      connectCasesErrorConflictException,
      connectCasesErrorInternalServerException,
      connectCasesErrorResourceNotFoundException,
      connectCasesErrorServiceQuotaExceededException,
      connectCasesErrorThrottlingException,
      connectCasesErrorValidationException,
    ],
  }) as const;

const createLayoutOperation = () =>
  ({
    name: "CreateLayout",
    method: "POST",
    path: "/domains/:domainId/layouts",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateLayoutRequest.mapFields(
        FxStruct_pick(["domainId"]),
      ),
      payload: Schemas_CreateLayoutRequest.mapFields(
        FxStruct_pick(["name", "content"]),
      ),
    },
    input: Schemas_CreateLayoutRequest,
    output: Schemas_CreateLayoutResponseContent,
    errors: [
      connectCasesErrorAccessDeniedException,
      connectCasesErrorConflictException,
      connectCasesErrorInternalServerException,
      connectCasesErrorResourceNotFoundException,
      connectCasesErrorServiceQuotaExceededException,
      connectCasesErrorThrottlingException,
      connectCasesErrorValidationException,
    ],
  }) as const;

const createRelatedItemOperation = () =>
  ({
    name: "CreateRelatedItem",
    method: "POST",
    path: "/domains/:domainId/cases/:caseId/related-items/",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateRelatedItemRequest.mapFields(
        FxStruct_pick(["caseId", "domainId"]),
      ),
      payload: Schemas_CreateRelatedItemRequest.mapFields(
        FxStruct_pick(["performedBy", "type", "content"]),
      ),
    },
    input: Schemas_CreateRelatedItemRequest,
    output: Schemas_CreateRelatedItemResponseContent,
    errors: [
      connectCasesErrorAccessDeniedException,
      connectCasesErrorInternalServerException,
      connectCasesErrorResourceNotFoundException,
      connectCasesErrorServiceQuotaExceededException,
      connectCasesErrorThrottlingException,
      connectCasesErrorValidationException,
    ],
  }) as const;

const createTemplateOperation = () =>
  ({
    name: "CreateTemplate",
    method: "POST",
    path: "/domains/:domainId/templates",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateTemplateRequest.mapFields(
        FxStruct_pick(["domainId"]),
      ),
      payload: Schemas_CreateTemplateRequest.mapFields(
        FxStruct_pick([
          "tagPropagationConfigurations",
          "layoutConfiguration",
          "requiredFields",
          "name",
          "description",
          "rules",
          "status",
        ]),
      ),
    },
    input: Schemas_CreateTemplateRequest,
    output: Schemas_CreateTemplateResponseContent,
    errors: [
      connectCasesErrorAccessDeniedException,
      connectCasesErrorConflictException,
      connectCasesErrorInternalServerException,
      connectCasesErrorResourceNotFoundException,
      connectCasesErrorServiceQuotaExceededException,
      connectCasesErrorThrottlingException,
      connectCasesErrorValidationException,
    ],
  }) as const;

const deleteCaseOperation = () =>
  ({
    name: "DeleteCase",
    method: "DELETE",
    path: "/domains/:domainId/cases/:caseId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteCaseRequest.mapFields(
        FxStruct_pick(["caseId", "domainId"]),
      ),
    },
    input: Schemas_DeleteCaseRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      connectCasesErrorAccessDeniedException,
      connectCasesErrorInternalServerException,
      connectCasesErrorResourceNotFoundException,
      connectCasesErrorThrottlingException,
      connectCasesErrorValidationException,
    ],
  }) as const;

const deleteCaseRuleOperation = () =>
  ({
    name: "DeleteCaseRule",
    method: "DELETE",
    path: "/domains/:domainId/case-rules/:caseRuleId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteCaseRuleRequest.mapFields(
        FxStruct_pick(["caseRuleId", "domainId"]),
      ),
    },
    input: Schemas_DeleteCaseRuleRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      connectCasesErrorAccessDeniedException,
      connectCasesErrorConflictException,
      connectCasesErrorInternalServerException,
      connectCasesErrorResourceNotFoundException,
      connectCasesErrorThrottlingException,
    ],
  }) as const;

const deleteDomainOperation = () =>
  ({
    name: "DeleteDomain",
    method: "DELETE",
    path: "/domains/:domainId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteDomainRequest.mapFields(
        FxStruct_pick(["domainId"]),
      ),
    },
    input: Schemas_DeleteDomainRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      connectCasesErrorAccessDeniedException,
      connectCasesErrorConflictException,
      connectCasesErrorInternalServerException,
      connectCasesErrorResourceNotFoundException,
      connectCasesErrorThrottlingException,
      connectCasesErrorValidationException,
    ],
  }) as const;

const deleteFieldOperation = () =>
  ({
    name: "DeleteField",
    method: "DELETE",
    path: "/domains/:domainId/fields/:fieldId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteFieldRequest.mapFields(
        FxStruct_pick(["domainId", "fieldId"]),
      ),
    },
    input: Schemas_DeleteFieldRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      connectCasesErrorAccessDeniedException,
      connectCasesErrorConflictException,
      connectCasesErrorInternalServerException,
      connectCasesErrorResourceNotFoundException,
      connectCasesErrorServiceQuotaExceededException,
      connectCasesErrorThrottlingException,
      connectCasesErrorValidationException,
    ],
  }) as const;

const deleteLayoutOperation = () =>
  ({
    name: "DeleteLayout",
    method: "DELETE",
    path: "/domains/:domainId/layouts/:layoutId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteLayoutRequest.mapFields(
        FxStruct_pick(["layoutId", "domainId"]),
      ),
    },
    input: Schemas_DeleteLayoutRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      connectCasesErrorAccessDeniedException,
      connectCasesErrorConflictException,
      connectCasesErrorInternalServerException,
      connectCasesErrorResourceNotFoundException,
      connectCasesErrorThrottlingException,
      connectCasesErrorValidationException,
    ],
  }) as const;

const deleteRelatedItemOperation = () =>
  ({
    name: "DeleteRelatedItem",
    method: "DELETE",
    path: "/domains/:domainId/cases/:caseId/related-items/:relatedItemId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteRelatedItemRequest.mapFields(
        FxStruct_pick(["relatedItemId", "caseId", "domainId"]),
      ),
    },
    input: Schemas_DeleteRelatedItemRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      connectCasesErrorAccessDeniedException,
      connectCasesErrorInternalServerException,
      connectCasesErrorResourceNotFoundException,
      connectCasesErrorThrottlingException,
      connectCasesErrorValidationException,
    ],
  }) as const;

const deleteTemplateOperation = () =>
  ({
    name: "DeleteTemplate",
    method: "DELETE",
    path: "/domains/:domainId/templates/:templateId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteTemplateRequest.mapFields(
        FxStruct_pick(["templateId", "domainId"]),
      ),
    },
    input: Schemas_DeleteTemplateRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      connectCasesErrorAccessDeniedException,
      connectCasesErrorConflictException,
      connectCasesErrorInternalServerException,
      connectCasesErrorResourceNotFoundException,
      connectCasesErrorThrottlingException,
      connectCasesErrorValidationException,
    ],
  }) as const;

const getCaseOperation = () =>
  ({
    name: "GetCase",
    method: "POST",
    path: "/domains/:domainId/cases/:caseId",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetCaseRequest.mapFields(
        FxStruct_pick(["caseId", "domainId"]),
      ),
      payload: Schemas_GetCaseRequest.mapFields(
        FxStruct_pick(["nextToken", "fields"]),
      ),
    },
    input: Schemas_GetCaseRequest,
    output: Schemas_GetCaseResponseContent,
    errors: [
      connectCasesErrorAccessDeniedException,
      connectCasesErrorInternalServerException,
      connectCasesErrorResourceNotFoundException,
      connectCasesErrorThrottlingException,
      connectCasesErrorValidationException,
    ],
  }) as const;

const getCaseAuditEventsOperation = () =>
  ({
    name: "GetCaseAuditEvents",
    method: "POST",
    path: "/domains/:domainId/cases/:caseId/audit-history",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetCaseAuditEventsRequest.mapFields(
        FxStruct_pick(["caseId", "domainId"]),
      ),
      payload: Schemas_GetCaseAuditEventsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_GetCaseAuditEventsRequest,
    output: Schemas_GetCaseAuditEventsResponseContent,
    errors: [
      connectCasesErrorAccessDeniedException,
      connectCasesErrorInternalServerException,
      connectCasesErrorResourceNotFoundException,
      connectCasesErrorThrottlingException,
      connectCasesErrorValidationException,
    ],
  }) as const;

const getCaseEventConfigurationOperation = () =>
  ({
    name: "GetCaseEventConfiguration",
    method: "POST",
    path: "/domains/:domainId/case-event-configuration",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetCaseEventConfigurationRequest.mapFields(
        FxStruct_pick(["domainId"]),
      ),
    },
    input: Schemas_GetCaseEventConfigurationRequest,
    output: Schemas_GetCaseEventConfigurationResponseContent,
    errors: [
      connectCasesErrorAccessDeniedException,
      connectCasesErrorInternalServerException,
      connectCasesErrorResourceNotFoundException,
      connectCasesErrorThrottlingException,
      connectCasesErrorValidationException,
    ],
  }) as const;

const getDomainOperation = () =>
  ({
    name: "GetDomain",
    method: "POST",
    path: "/domains/:domainId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetDomainRequest.mapFields(FxStruct_pick(["domainId"])),
    },
    input: Schemas_GetDomainRequest,
    output: Schemas_GetDomainResponseContent,
    errors: [
      connectCasesErrorAccessDeniedException,
      connectCasesErrorInternalServerException,
      connectCasesErrorResourceNotFoundException,
      connectCasesErrorThrottlingException,
      connectCasesErrorValidationException,
    ],
  }) as const;

const getLayoutOperation = () =>
  ({
    name: "GetLayout",
    method: "POST",
    path: "/domains/:domainId/layouts/:layoutId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetLayoutRequest.mapFields(
        FxStruct_pick(["layoutId", "domainId"]),
      ),
    },
    input: Schemas_GetLayoutRequest,
    output: Schemas_GetLayoutResponseContent,
    errors: [
      connectCasesErrorAccessDeniedException,
      connectCasesErrorInternalServerException,
      connectCasesErrorResourceNotFoundException,
      connectCasesErrorThrottlingException,
      connectCasesErrorValidationException,
    ],
  }) as const;

const getTemplateOperation = () =>
  ({
    name: "GetTemplate",
    method: "POST",
    path: "/domains/:domainId/templates/:templateId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetTemplateRequest.mapFields(
        FxStruct_pick(["templateId", "domainId"]),
      ),
    },
    input: Schemas_GetTemplateRequest,
    output: Schemas_GetTemplateResponseContent,
    errors: [
      connectCasesErrorAccessDeniedException,
      connectCasesErrorInternalServerException,
      connectCasesErrorResourceNotFoundException,
      connectCasesErrorThrottlingException,
      connectCasesErrorValidationException,
    ],
  }) as const;

const listCaseRulesOperation = () =>
  ({
    name: "ListCaseRules",
    method: "POST",
    path: "/domains/:domainId/rules-list/",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListCaseRulesRequest.mapFields(
        FxStruct_pick(["domainId"]),
      ),
      query: Schemas_ListCaseRulesRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListCaseRulesRequest,
    output: Schemas_ListCaseRulesResponseContent,
    errors: [
      connectCasesErrorAccessDeniedException,
      connectCasesErrorInternalServerException,
      connectCasesErrorResourceNotFoundException,
      connectCasesErrorThrottlingException,
      connectCasesErrorValidationException,
    ],
  }) as const;

const listCasesForContactOperation = () =>
  ({
    name: "ListCasesForContact",
    method: "POST",
    path: "/domains/:domainId/list-cases-for-contact",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListCasesForContactRequest.mapFields(
        FxStruct_pick(["domainId"]),
      ),
      payload: Schemas_ListCasesForContactRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "contactArn"]),
      ),
    },
    input: Schemas_ListCasesForContactRequest,
    output: Schemas_ListCasesForContactResponseContent,
    errors: [
      connectCasesErrorAccessDeniedException,
      connectCasesErrorInternalServerException,
      connectCasesErrorResourceNotFoundException,
      connectCasesErrorThrottlingException,
      connectCasesErrorValidationException,
    ],
  }) as const;

const listDomainsOperation = () =>
  ({
    name: "ListDomains",
    method: "POST",
    path: "/domains-list",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListDomainsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListDomainsRequest,
    output: Schemas_ListDomainsResponseContent,
    errors: [
      connectCasesErrorAccessDeniedException,
      connectCasesErrorInternalServerException,
      connectCasesErrorThrottlingException,
      connectCasesErrorValidationException,
    ],
  }) as const;

const listFieldOptionsOperation = () =>
  ({
    name: "ListFieldOptions",
    method: "POST",
    path: "/domains/:domainId/fields/:fieldId/options-list",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListFieldOptionsRequest.mapFields(
        FxStruct_pick(["domainId", "fieldId"]),
      ),
      query: Schemas_ListFieldOptionsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "values"]),
      ),
    },
    input: Schemas_ListFieldOptionsRequest,
    output: Schemas_ListFieldOptionsResponseContent,
    errors: [
      connectCasesErrorAccessDeniedException,
      connectCasesErrorInternalServerException,
      connectCasesErrorResourceNotFoundException,
      connectCasesErrorThrottlingException,
      connectCasesErrorValidationException,
    ],
  }) as const;

const listFieldsOperation = () =>
  ({
    name: "ListFields",
    method: "POST",
    path: "/domains/:domainId/fields-list",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListFieldsRequest.mapFields(FxStruct_pick(["domainId"])),
      query: Schemas_ListFieldsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListFieldsRequest,
    output: Schemas_ListFieldsResponseContent,
    errors: [
      connectCasesErrorAccessDeniedException,
      connectCasesErrorInternalServerException,
      connectCasesErrorResourceNotFoundException,
      connectCasesErrorThrottlingException,
      connectCasesErrorValidationException,
    ],
  }) as const;

const listLayoutsOperation = () =>
  ({
    name: "ListLayouts",
    method: "POST",
    path: "/domains/:domainId/layouts-list",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListLayoutsRequest.mapFields(FxStruct_pick(["domainId"])),
      query: Schemas_ListLayoutsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListLayoutsRequest,
    output: Schemas_ListLayoutsResponseContent,
    errors: [
      connectCasesErrorAccessDeniedException,
      connectCasesErrorInternalServerException,
      connectCasesErrorResourceNotFoundException,
      connectCasesErrorThrottlingException,
      connectCasesErrorValidationException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/tags/:arn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListTagsForResourceRequest.mapFields(
        FxStruct_pick(["arn"]),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponseContent,
    errors: [
      connectCasesErrorAccessDeniedException,
      connectCasesErrorInternalServerException,
      connectCasesErrorResourceNotFoundException,
      connectCasesErrorThrottlingException,
      connectCasesErrorValidationException,
    ],
  }) as const;

const listTemplatesOperation = () =>
  ({
    name: "ListTemplates",
    method: "POST",
    path: "/domains/:domainId/templates-list",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListTemplatesRequest.mapFields(
        FxStruct_pick(["domainId"]),
      ),
      query: Schemas_ListTemplatesRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "status"]),
      ),
    },
    input: Schemas_ListTemplatesRequest,
    output: Schemas_ListTemplatesResponseContent,
    errors: [
      connectCasesErrorAccessDeniedException,
      connectCasesErrorInternalServerException,
      connectCasesErrorResourceNotFoundException,
      connectCasesErrorThrottlingException,
      connectCasesErrorValidationException,
    ],
  }) as const;

const putCaseEventConfigurationOperation = () =>
  ({
    name: "PutCaseEventConfiguration",
    method: "PUT",
    path: "/domains/:domainId/case-event-configuration",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PutCaseEventConfigurationRequest.mapFields(
        FxStruct_pick(["domainId"]),
      ),
      payload: Schemas_PutCaseEventConfigurationRequest.mapFields(
        FxStruct_pick(["eventBridge"]),
      ),
    },
    input: Schemas_PutCaseEventConfigurationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      connectCasesErrorAccessDeniedException,
      connectCasesErrorConflictException,
      connectCasesErrorInternalServerException,
      connectCasesErrorResourceNotFoundException,
      connectCasesErrorThrottlingException,
      connectCasesErrorValidationException,
    ],
  }) as const;

const searchAllRelatedItemsOperation = () =>
  ({
    name: "SearchAllRelatedItems",
    method: "POST",
    path: "/domains/:domainId/related-items-search",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_SearchAllRelatedItemsRequest.mapFields(
        FxStruct_pick(["domainId"]),
      ),
      payload: Schemas_SearchAllRelatedItemsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "filters", "sorts"]),
      ),
    },
    input: Schemas_SearchAllRelatedItemsRequest,
    output: Schemas_SearchAllRelatedItemsResponseContent,
    errors: [
      connectCasesErrorAccessDeniedException,
      connectCasesErrorInternalServerException,
      connectCasesErrorResourceNotFoundException,
      connectCasesErrorThrottlingException,
      connectCasesErrorValidationException,
    ],
  }) as const;

const searchCasesOperation = () =>
  ({
    name: "SearchCases",
    method: "POST",
    path: "/domains/:domainId/cases-search",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_SearchCasesRequest.mapFields(FxStruct_pick(["domainId"])),
      payload: Schemas_SearchCasesRequest.mapFields(
        FxStruct_pick([
          "filter",
          "searchTerm",
          "maxResults",
          "nextToken",
          "fields",
          "sorts",
        ]),
      ),
    },
    input: Schemas_SearchCasesRequest,
    output: Schemas_SearchCasesResponseContent,
    errors: [
      connectCasesErrorAccessDeniedException,
      connectCasesErrorInternalServerException,
      connectCasesErrorResourceNotFoundException,
      connectCasesErrorThrottlingException,
      connectCasesErrorValidationException,
    ],
  }) as const;

const searchRelatedItemsOperation = () =>
  ({
    name: "SearchRelatedItems",
    method: "POST",
    path: "/domains/:domainId/cases/:caseId/related-items-search",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_SearchRelatedItemsRequest.mapFields(
        FxStruct_pick(["caseId", "domainId"]),
      ),
      payload: Schemas_SearchRelatedItemsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "filters"]),
      ),
    },
    input: Schemas_SearchRelatedItemsRequest,
    output: Schemas_SearchRelatedItemsResponseContent,
    errors: [
      connectCasesErrorAccessDeniedException,
      connectCasesErrorInternalServerException,
      connectCasesErrorResourceNotFoundException,
      connectCasesErrorThrottlingException,
      connectCasesErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tags/:arn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_TagResourceRequest.mapFields(FxStruct_pick(["arn"])),
      payload: Schemas_TagResourceRequest.mapFields(FxStruct_pick(["tags"])),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      connectCasesErrorAccessDeniedException,
      connectCasesErrorInternalServerException,
      connectCasesErrorResourceNotFoundException,
      connectCasesErrorThrottlingException,
      connectCasesErrorValidationException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/tags/:arn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UntagResourceRequest.mapFields(FxStruct_pick(["arn"])),
      query: Schemas_UntagResourceRequest.mapFields(FxStruct_pick(["tagKeys"])),
    },
    input: Schemas_UntagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      connectCasesErrorAccessDeniedException,
      connectCasesErrorInternalServerException,
      connectCasesErrorResourceNotFoundException,
      connectCasesErrorThrottlingException,
      connectCasesErrorValidationException,
    ],
  }) as const;

const updateCaseOperation = () =>
  ({
    name: "UpdateCase",
    method: "PUT",
    path: "/domains/:domainId/cases/:caseId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateCaseRequest.mapFields(
        FxStruct_pick(["caseId", "domainId"]),
      ),
      payload: Schemas_UpdateCaseRequest.mapFields(
        FxStruct_pick(["performedBy", "fields"]),
      ),
    },
    input: Schemas_UpdateCaseRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      connectCasesErrorAccessDeniedException,
      connectCasesErrorInternalServerException,
      connectCasesErrorResourceNotFoundException,
      connectCasesErrorThrottlingException,
      connectCasesErrorValidationException,
    ],
  }) as const;

const updateCaseRuleOperation = () =>
  ({
    name: "UpdateCaseRule",
    method: "PUT",
    path: "/domains/:domainId/case-rules/:caseRuleId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateCaseRuleRequest.mapFields(
        FxStruct_pick(["caseRuleId", "domainId"]),
      ),
      payload: Schemas_UpdateCaseRuleRequest.mapFields(
        FxStruct_pick(["name", "description", "rule"]),
      ),
    },
    input: Schemas_UpdateCaseRuleRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      connectCasesErrorAccessDeniedException,
      connectCasesErrorConflictException,
      connectCasesErrorInternalServerException,
      connectCasesErrorResourceNotFoundException,
      connectCasesErrorServiceQuotaExceededException,
      connectCasesErrorThrottlingException,
      connectCasesErrorValidationException,
    ],
  }) as const;

const updateFieldOperation = () =>
  ({
    name: "UpdateField",
    method: "PUT",
    path: "/domains/:domainId/fields/:fieldId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateFieldRequest.mapFields(
        FxStruct_pick(["domainId", "fieldId"]),
      ),
      payload: Schemas_UpdateFieldRequest.mapFields(
        FxStruct_pick(["name", "description", "attributes"]),
      ),
    },
    input: Schemas_UpdateFieldRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      connectCasesErrorAccessDeniedException,
      connectCasesErrorConflictException,
      connectCasesErrorInternalServerException,
      connectCasesErrorResourceNotFoundException,
      connectCasesErrorThrottlingException,
      connectCasesErrorValidationException,
    ],
  }) as const;

const updateLayoutOperation = () =>
  ({
    name: "UpdateLayout",
    method: "PUT",
    path: "/domains/:domainId/layouts/:layoutId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateLayoutRequest.mapFields(
        FxStruct_pick(["layoutId", "domainId"]),
      ),
      payload: Schemas_UpdateLayoutRequest.mapFields(
        FxStruct_pick(["name", "content"]),
      ),
    },
    input: Schemas_UpdateLayoutRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      connectCasesErrorAccessDeniedException,
      connectCasesErrorConflictException,
      connectCasesErrorInternalServerException,
      connectCasesErrorResourceNotFoundException,
      connectCasesErrorServiceQuotaExceededException,
      connectCasesErrorThrottlingException,
      connectCasesErrorValidationException,
    ],
  }) as const;

const updateRelatedItemOperation = () =>
  ({
    name: "UpdateRelatedItem",
    method: "PUT",
    path: "/domains/:domainId/cases/:caseId/related-items/:relatedItemId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateRelatedItemRequest.mapFields(
        FxStruct_pick(["relatedItemId", "caseId", "domainId"]),
      ),
      payload: Schemas_UpdateRelatedItemRequest.mapFields(
        FxStruct_pick(["performedBy", "content"]),
      ),
    },
    input: Schemas_UpdateRelatedItemRequest,
    output: Schemas_UpdateRelatedItemResponseContent,
    errors: [
      connectCasesErrorAccessDeniedException,
      connectCasesErrorInternalServerException,
      connectCasesErrorResourceNotFoundException,
      connectCasesErrorServiceQuotaExceededException,
      connectCasesErrorThrottlingException,
      connectCasesErrorValidationException,
    ],
  }) as const;

const updateTemplateOperation = () =>
  ({
    name: "UpdateTemplate",
    method: "PUT",
    path: "/domains/:domainId/templates/:templateId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateTemplateRequest.mapFields(
        FxStruct_pick(["templateId", "domainId"]),
      ),
      payload: Schemas_UpdateTemplateRequest.mapFields(
        FxStruct_pick([
          "tagPropagationConfigurations",
          "layoutConfiguration",
          "requiredFields",
          "name",
          "description",
          "rules",
          "status",
        ]),
      ),
    },
    input: Schemas_UpdateTemplateRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      connectCasesErrorAccessDeniedException,
      connectCasesErrorConflictException,
      connectCasesErrorInternalServerException,
      connectCasesErrorResourceNotFoundException,
      connectCasesErrorServiceQuotaExceededException,
      connectCasesErrorThrottlingException,
      connectCasesErrorValidationException,
    ],
  }) as const;

/** Gets a batch of case rules. In the Amazon Connect admin website, case rules are known as case field conditions. For more information about case field conditions, see Add case field conditions to a case template. */
export const makeBatchGetCaseRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(batchGetCaseRuleOperation()),
  );

/** Returns the description for the list of fields in the request parameters. */
export const makeBatchGetField = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(batchGetFieldOperation()),
  );

/** Creates and updates a set of field options for a single select field in a Cases domain. */
export const makeBatchPutFieldOptions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(batchPutFieldOptionsOperation()),
  );

/** If you provide a value for PerformedBy.UserArn you must also have connect:DescribeUser permission on the User ARN resource that you provide */
export const makeCreateCase = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(createCaseOperation()),
  );

/** Creates a new case rule. In the Amazon Connect admin website, case rules are known as case field conditions. For more information about case field conditions, see Add case field conditions to a case template. */
export const makeCreateCaseRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(createCaseRuleOperation()),
  );

/** Creates a domain, which is a container for all case data, such as cases, fields, templates and layouts. Each Amazon Connect instance can be associated with only one Cases domain. */
export const makeCreateDomain = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(createDomainOperation()),
  );

/** Creates a field in the Cases domain. This field is used to define the case object model (that is, defines what data can be captured on cases) in a Cases domain. */
export const makeCreateField = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(createFieldOperation()),
  );

/** Creates a layout in the Cases domain. Layouts define the following configuration in the top section and More Info tab of the Cases user interface: */
export const makeCreateLayout = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(createLayoutOperation()),
  );

/** Creates a related item (comments, tasks, and contacts) and associates it with a case. */
export const makeCreateRelatedItem = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(createRelatedItemOperation()),
  );

/** Creates a template in the Cases domain. This template is used to define the case object model (that is, to define what data can be captured on cases) in a Cases domain. A template must have a unique name within a domain, and it must reference existing field IDs and layout IDs. Additionally, multiple fields with same IDs are not allowed within the same Template. A template can be either Active or Inactive, as indicated by its status. Inactive templates cannot be used to create cases. */
export const makeCreateTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(createTemplateOperation()),
  );

/** The DeleteCase API permanently deletes a case and all its associated resources from the cases data store. After a successful deletion, you cannot: Success means AWS accepted the request. */
export const makeDeleteCase = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(deleteCaseOperation()),
  );

/** Deletes a case rule. In the Amazon Connect admin website, case rules are known as case field conditions. For more information about case field conditions, see Add case field conditions to a case template. Success means AWS accepted the request. */
export const makeDeleteCaseRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(deleteCaseRuleOperation()),
  );

/** Deletes a Cases domain. Success means AWS accepted the request. */
export const makeDeleteDomain = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(deleteDomainOperation()),
  );

/** Deletes a field from a cases template. Success means AWS accepted the request. */
export const makeDeleteField = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(deleteFieldOperation()),
  );

/** Deletes a layout from a cases template. You can delete up to 100 layouts per domain. Success means AWS accepted the request. */
export const makeDeleteLayout = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(deleteLayoutOperation()),
  );

/** Deletes the related item resource under a case. Success means AWS accepted the request. */
export const makeDeleteRelatedItem = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(deleteRelatedItemOperation()),
  );

/** Deletes a cases template. You can delete up to 100 templates per domain. Success means AWS accepted the request. */
export const makeDeleteTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(deleteTemplateOperation()),
  );

/** Returns information about a specific case if it exists. This call returns one page. Use getCasePages to read subsequent pages. */
export const makeGetCase = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(getCaseOperation()),
  );

/** Returns the audit history about a specific case if it exists. This call returns one page. Use getCaseAuditEventsPages to read subsequent pages. */
export const makeGetCaseAuditEvents = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(getCaseAuditEventsOperation()),
  );

/** Returns the case event publishing configuration. */
export const makeGetCaseEventConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(
      getCaseEventConfigurationOperation(),
    ),
  );

/** Returns information about a specific domain if it exists. */
export const makeGetDomain = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(getDomainOperation()),
  );

/** Returns the details for the requested layout. */
export const makeGetLayout = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(getLayoutOperation()),
  );

/** Returns the details for the requested template. Other template APIs are: */
export const makeGetTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(getTemplateOperation()),
  );

/** Lists all case rules in a Cases domain. In the Amazon Connect admin website, case rules are known as case field conditions. For more information about case field conditions, see Add case field conditions to a case template. This call returns one page. Use listCaseRulesPages to read subsequent pages. */
export const makeListCaseRules = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(listCaseRulesOperation()),
  );

/** Lists cases for a given contact. This call returns one page. Use listCasesForContactPages to read subsequent pages. */
export const makeListCasesForContact = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(listCasesForContactOperation()),
  );

/** Lists all cases domains in the Amazon Web Services account. Each list item is a condensed summary object of the domain. This call returns one page. Use listDomainsPages to read subsequent pages. */
export const makeListDomains = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(listDomainsOperation()),
  );

/** Lists all of the field options for a field identifier in the domain. This call returns one page. Use listFieldOptionsPages to read subsequent pages. */
export const makeListFieldOptions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(listFieldOptionsOperation()),
  );

/** Lists all fields in a Cases domain. This call returns one page. Use listFieldsPages to read subsequent pages. */
export const makeListFields = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(listFieldsOperation()),
  );

/** Lists all layouts in the given cases domain. Each list item is a condensed summary object of the layout. This call returns one page. Use listLayoutsPages to read subsequent pages. */
export const makeListLayouts = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(listLayoutsOperation()),
  );

/** Lists tags for a resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(listTagsForResourceOperation()),
  );

/** Lists all of the templates in a Cases domain. Each list item is a condensed summary object of the template. This call returns one page. Use listTemplatesPages to read subsequent pages. */
export const makeListTemplates = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(listTemplatesOperation()),
  );

/** Adds case event publishing configuration. For a complete list of fields you can add to the event message, see Create case fields in the Amazon Connect Administrator Guide Success means AWS accepted the request. */
export const makePutCaseEventConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(
      putCaseEventConfigurationOperation(),
    ),
  );

/** Searches for related items across all cases within a domain. This is a global search operation that returns related items from multiple cases, unlike the case-specific SearchRelatedItems API. This call returns one page. Use searchAllRelatedItemsPages to read subsequent pages. */
export const makeSearchAllRelatedItems = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(searchAllRelatedItemsOperation()),
  );

/** Searches for cases within their associated Cases domain. Search results are returned as a paginated list of abridged case documents. This call returns one page. Use searchCasesPages to read subsequent pages. */
export const makeSearchCases = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(searchCasesOperation()),
  );

/** Searches for related items that are associated with a case. This call returns one page. Use searchRelatedItemsPages to read subsequent pages. */
export const makeSearchRelatedItems = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(searchRelatedItemsOperation()),
  );

/** Adds tags to a resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(tagResourceOperation()),
  );

/** Untags a resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(untagResourceOperation()),
  );

/** If you provide a value for PerformedBy.UserArn you must also have connect:DescribeUser permission on the User ARN resource that you provide Success means AWS accepted the request. */
export const makeUpdateCase = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(updateCaseOperation()),
  );

/** Updates a case rule. In the Amazon Connect admin website, case rules are known as case field conditions. For more information about case field conditions, see Add case field conditions to a case template. Success means AWS accepted the request. */
export const makeUpdateCaseRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(updateCaseRuleOperation()),
  );

/** Updates the properties of an existing field. Success means AWS accepted the request. */
export const makeUpdateField = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(updateFieldOperation()),
  );

/** Updates the attributes of an existing layout. Success means AWS accepted the request. */
export const makeUpdateLayout = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(updateLayoutOperation()),
  );

/** Updates the content of a related item associated with a case. The following related item types are supported: */
export const makeUpdateRelatedItem = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(updateRelatedItemOperation()),
  );

/** Updates the attributes of an existing template. The template attributes that can be modified include name, description, layoutConfiguration, requiredFields, and status. At least one of these attributes must not be null. If a null value is provided for a given attribute, that attribute is ignored and its current value is preserved. Success means AWS accepted the request. */
export const makeUpdateTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(updateTemplateOperation()),
  );

/** The makeConnectCasesClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeConnectCasesClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(connectCasesService);
    const bindOperationPages = aws.bindOperationPages(connectCasesService);
    const getCaseOperationDefinition = getCaseOperation();
    const getCaseAuditEventsOperationDefinition = getCaseAuditEventsOperation();
    const listCaseRulesOperationDefinition = listCaseRulesOperation();
    const listCasesForContactOperationDefinition =
      listCasesForContactOperation();
    const listDomainsOperationDefinition = listDomainsOperation();
    const listFieldOptionsOperationDefinition = listFieldOptionsOperation();
    const listFieldsOperationDefinition = listFieldsOperation();
    const listLayoutsOperationDefinition = listLayoutsOperation();
    const listTemplatesOperationDefinition = listTemplatesOperation();
    const searchAllRelatedItemsOperationDefinition =
      searchAllRelatedItemsOperation();
    const searchCasesOperationDefinition = searchCasesOperation();
    const searchRelatedItemsOperationDefinition = searchRelatedItemsOperation();
    return {
      /** Gets a batch of case rules. In the Amazon Connect admin website, case rules are known as case field conditions. For more information about case field conditions, see Add case field conditions to a case template. */
      batchGetCaseRule: bindOperation(batchGetCaseRuleOperation()),
      /** Returns the description for the list of fields in the request parameters. */
      batchGetField: bindOperation(batchGetFieldOperation()),
      /** Creates and updates a set of field options for a single select field in a Cases domain. */
      batchPutFieldOptions: bindOperation(batchPutFieldOptionsOperation()),
      /** If you provide a value for PerformedBy.UserArn you must also have connect:DescribeUser permission on the User ARN resource that you provide */
      createCase: bindOperation(createCaseOperation()),
      /** Creates a new case rule. In the Amazon Connect admin website, case rules are known as case field conditions. For more information about case field conditions, see Add case field conditions to a case template. */
      createCaseRule: bindOperation(createCaseRuleOperation()),
      /** Creates a domain, which is a container for all case data, such as cases, fields, templates and layouts. Each Amazon Connect instance can be associated with only one Cases domain. */
      createDomain: bindOperation(createDomainOperation()),
      /** Creates a field in the Cases domain. This field is used to define the case object model (that is, defines what data can be captured on cases) in a Cases domain. */
      createField: bindOperation(createFieldOperation()),
      /** Creates a layout in the Cases domain. Layouts define the following configuration in the top section and More Info tab of the Cases user interface: */
      createLayout: bindOperation(createLayoutOperation()),
      /** Creates a related item (comments, tasks, and contacts) and associates it with a case. */
      createRelatedItem: bindOperation(createRelatedItemOperation()),
      /** Creates a template in the Cases domain. This template is used to define the case object model (that is, to define what data can be captured on cases) in a Cases domain. A template must have a unique name within a domain, and it must reference existing field IDs and layout IDs. Additionally, multiple fields with same IDs are not allowed within the same Template. A template can be either Active or Inactive, as indicated by its status. Inactive templates cannot be used to create cases. */
      createTemplate: bindOperation(createTemplateOperation()),
      /** The DeleteCase API permanently deletes a case and all its associated resources from the cases data store. After a successful deletion, you cannot: Success means AWS accepted the request. */
      deleteCase: bindOperation(deleteCaseOperation()),
      /** Deletes a case rule. In the Amazon Connect admin website, case rules are known as case field conditions. For more information about case field conditions, see Add case field conditions to a case template. Success means AWS accepted the request. */
      deleteCaseRule: bindOperation(deleteCaseRuleOperation()),
      /** Deletes a Cases domain. Success means AWS accepted the request. */
      deleteDomain: bindOperation(deleteDomainOperation()),
      /** Deletes a field from a cases template. Success means AWS accepted the request. */
      deleteField: bindOperation(deleteFieldOperation()),
      /** Deletes a layout from a cases template. You can delete up to 100 layouts per domain. Success means AWS accepted the request. */
      deleteLayout: bindOperation(deleteLayoutOperation()),
      /** Deletes the related item resource under a case. Success means AWS accepted the request. */
      deleteRelatedItem: bindOperation(deleteRelatedItemOperation()),
      /** Deletes a cases template. You can delete up to 100 templates per domain. Success means AWS accepted the request. */
      deleteTemplate: bindOperation(deleteTemplateOperation()),
      /** Returns information about a specific case if it exists. This call returns one page. Use getCasePages to read subsequent pages. */
      getCase: bindOperation(getCaseOperationDefinition),
      /** Returns the audit history about a specific case if it exists. This call returns one page. Use getCaseAuditEventsPages to read subsequent pages. */
      getCaseAuditEvents: bindOperation(getCaseAuditEventsOperationDefinition),
      /** Returns the case event publishing configuration. */
      getCaseEventConfiguration: bindOperation(
        getCaseEventConfigurationOperation(),
      ),
      /** Returns information about a specific domain if it exists. */
      getDomain: bindOperation(getDomainOperation()),
      /** Returns the details for the requested layout. */
      getLayout: bindOperation(getLayoutOperation()),
      /** Returns the details for the requested template. Other template APIs are: */
      getTemplate: bindOperation(getTemplateOperation()),
      /** Lists all case rules in a Cases domain. In the Amazon Connect admin website, case rules are known as case field conditions. For more information about case field conditions, see Add case field conditions to a case template. This call returns one page. Use listCaseRulesPages to read subsequent pages. */
      listCaseRules: bindOperation(listCaseRulesOperationDefinition),
      /** Lists cases for a given contact. This call returns one page. Use listCasesForContactPages to read subsequent pages. */
      listCasesForContact: bindOperation(
        listCasesForContactOperationDefinition,
      ),
      /** Lists all cases domains in the Amazon Web Services account. Each list item is a condensed summary object of the domain. This call returns one page. Use listDomainsPages to read subsequent pages. */
      listDomains: bindOperation(listDomainsOperationDefinition),
      /** Lists all of the field options for a field identifier in the domain. This call returns one page. Use listFieldOptionsPages to read subsequent pages. */
      listFieldOptions: bindOperation(listFieldOptionsOperationDefinition),
      /** Lists all fields in a Cases domain. This call returns one page. Use listFieldsPages to read subsequent pages. */
      listFields: bindOperation(listFieldsOperationDefinition),
      /** Lists all layouts in the given cases domain. Each list item is a condensed summary object of the layout. This call returns one page. Use listLayoutsPages to read subsequent pages. */
      listLayouts: bindOperation(listLayoutsOperationDefinition),
      /** Lists tags for a resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Lists all of the templates in a Cases domain. Each list item is a condensed summary object of the template. This call returns one page. Use listTemplatesPages to read subsequent pages. */
      listTemplates: bindOperation(listTemplatesOperationDefinition),
      /** Adds case event publishing configuration. For a complete list of fields you can add to the event message, see Create case fields in the Amazon Connect Administrator Guide Success means AWS accepted the request. */
      putCaseEventConfiguration: bindOperation(
        putCaseEventConfigurationOperation(),
      ),
      /** Searches for related items across all cases within a domain. This is a global search operation that returns related items from multiple cases, unlike the case-specific SearchRelatedItems API. This call returns one page. Use searchAllRelatedItemsPages to read subsequent pages. */
      searchAllRelatedItems: bindOperation(
        searchAllRelatedItemsOperationDefinition,
      ),
      /** Searches for cases within their associated Cases domain. Search results are returned as a paginated list of abridged case documents. This call returns one page. Use searchCasesPages to read subsequent pages. */
      searchCases: bindOperation(searchCasesOperationDefinition),
      /** Searches for related items that are associated with a case. This call returns one page. Use searchRelatedItemsPages to read subsequent pages. */
      searchRelatedItems: bindOperation(searchRelatedItemsOperationDefinition),
      /** Adds tags to a resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Untags a resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** If you provide a value for PerformedBy.UserArn you must also have connect:DescribeUser permission on the User ARN resource that you provide Success means AWS accepted the request. */
      updateCase: bindOperation(updateCaseOperation()),
      /** Updates a case rule. In the Amazon Connect admin website, case rules are known as case field conditions. For more information about case field conditions, see Add case field conditions to a case template. Success means AWS accepted the request. */
      updateCaseRule: bindOperation(updateCaseRuleOperation()),
      /** Updates the properties of an existing field. Success means AWS accepted the request. */
      updateField: bindOperation(updateFieldOperation()),
      /** Updates the attributes of an existing layout. Success means AWS accepted the request. */
      updateLayout: bindOperation(updateLayoutOperation()),
      /** Updates the content of a related item associated with a case. The following related item types are supported: */
      updateRelatedItem: bindOperation(updateRelatedItemOperation()),
      /** Updates the attributes of an existing template. The template attributes that can be modified include name, description, layoutConfiguration, requiredFields, and status. At least one of these attributes must not be null. If a null value is provided for a given attribute, that attribute is ignored and its current value is preserved. Success means AWS accepted the request. */
      updateTemplate: bindOperation(updateTemplateOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getCasePages: bindOperationPages(getCaseOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getCaseAuditEventsPages: bindOperationPages(
        getCaseAuditEventsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCaseRulesPages: bindOperationPages(listCaseRulesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCasesForContactPages: bindOperationPages(
        listCasesForContactOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDomainsPages: bindOperationPages(listDomainsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listFieldOptionsPages: bindOperationPages(
        listFieldOptionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listFieldsPages: bindOperationPages(listFieldsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listLayoutsPages: bindOperationPages(listLayoutsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTemplatesPages: bindOperationPages(listTemplatesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      searchAllRelatedItemsPages: bindOperationPages(
        searchAllRelatedItemsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      searchCasesPages: bindOperationPages(searchCasesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      searchRelatedItemsPages: bindOperationPages(
        searchRelatedItemsOperationDefinition,
      ),
    };
  },
);
