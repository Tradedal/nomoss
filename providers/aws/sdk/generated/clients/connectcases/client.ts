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
  BatchCreateRelatedItemRequest,
  BatchCreateRelatedItemResponseContent,
  BatchGetCaseRuleRequest,
  BatchGetCaseRuleResponseContent,
  BatchGetFieldRequest,
  BatchGetFieldResponseContent,
  BatchPutFieldOptionsRequest,
  BatchPutFieldOptionsResponseContent,
  BatchUpdateCaseRequest,
  BatchUpdateCaseResponseContent,
  ConflictException,
  CreateCaseRequest,
  CreateCaseResponseContent,
  CreateCaseRuleRequest,
  CreateCaseRuleResponseContent,
  CreateDomainRequest,
  CreateDomainResponseContent,
  CreateFieldRequest,
  CreateFieldResponseContent,
  CreateLayoutRequest,
  CreateLayoutResponseContent,
  CreateRelatedItemRequest,
  CreateRelatedItemResponseContent,
  CreateTemplateRequest,
  CreateTemplateResponseContent,
  DeleteCaseRequest,
  DeleteCaseRuleRequest,
  DeleteDomainRequest,
  DeleteFieldRequest,
  DeleteLayoutRequest,
  DeleteRelatedItemRequest,
  DeleteTemplateRequest,
  GetCaseAuditEventsRequest,
  GetCaseAuditEventsResponseContent,
  GetCaseEventConfigurationRequest,
  GetCaseEventConfigurationResponseContent,
  GetCaseRequest,
  GetCaseResponseContent,
  GetDomainRequest,
  GetDomainResponseContent,
  GetLayoutRequest,
  GetLayoutResponseContent,
  GetMergeCasesStatusRequest,
  GetMergeCasesStatusResponseContent,
  GetTemplateRequest,
  GetTemplateResponseContent,
  InternalServerException,
  ListCaseRulesRequest,
  ListCaseRulesResponseContent,
  ListCasesForContactRequest,
  ListCasesForContactResponseContent,
  ListDomainsRequest,
  ListDomainsResponseContent,
  ListFieldOptionsRequest,
  ListFieldOptionsResponseContent,
  ListFieldsRequest,
  ListFieldsResponseContent,
  ListLayoutsRequest,
  ListLayoutsResponseContent,
  ListTagsForResourceRequest,
  ListTagsForResourceResponseContent,
  ListTemplatesRequest,
  ListTemplatesResponseContent,
  PutCaseEventConfigurationRequest,
  ResourceNotFoundException,
  SearchAllRelatedItemsRequest,
  SearchAllRelatedItemsResponseContent,
  SearchCasesRequest,
  SearchCasesResponseContent,
  SearchRelatedItemsRequest,
  SearchRelatedItemsResponseContent,
  ServiceQuotaExceededException,
  StartMergeCasesRequest,
  TagResourceRequest,
  ThrottlingException,
  UntagResourceRequest,
  UpdateCaseRequest,
  UpdateCaseRuleRequest,
  UpdateFieldRequest,
  UpdateLayoutRequest,
  UpdateRelatedItemRequest,
  UpdateRelatedItemResponseContent,
  UpdateTemplateRequest,
  ValidationException,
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
  schema: AccessDeniedException,
};

const connectCasesErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const connectCasesErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: InternalServerException,
};

const connectCasesErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const connectCasesErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const connectCasesErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {},
  schema: ThrottlingException,
};

const connectCasesErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const batchCreateRelatedItemOperation = () =>
  ({
    name: "BatchCreateRelatedItem",
    method: "POST",
    path: "/cases:batchCreateRelatedItem",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: BatchCreateRelatedItemRequest.mapFields(
        pick(["cases", "performedBy", "clientToken", "domainId", "content"]),
      ),
    },
    input: BatchCreateRelatedItemRequest,
    output: BatchCreateRelatedItemResponseContent,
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

const batchGetCaseRuleOperation = () =>
  ({
    name: "BatchGetCaseRule",
    method: "POST",
    path: "/domains/:domainId/rules-batch",
    rest: {
      status: 200,
    },
    requestFields: {
      params: BatchGetCaseRuleRequest.mapFields(pick(["domainId"])),
      payload: BatchGetCaseRuleRequest.mapFields(pick(["caseRules"])),
    },
    input: BatchGetCaseRuleRequest,
    output: BatchGetCaseRuleResponseContent,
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
      params: BatchGetFieldRequest.mapFields(pick(["domainId"])),
      payload: BatchGetFieldRequest.mapFields(pick(["fields"])),
    },
    input: BatchGetFieldRequest,
    output: BatchGetFieldResponseContent,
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
      params: BatchPutFieldOptionsRequest.mapFields(
        pick(["domainId", "fieldId"]),
      ),
      payload: BatchPutFieldOptionsRequest.mapFields(pick(["options"])),
    },
    input: BatchPutFieldOptionsRequest,
    output: BatchPutFieldOptionsResponseContent,
    errors: [
      connectCasesErrorAccessDeniedException,
      connectCasesErrorInternalServerException,
      connectCasesErrorResourceNotFoundException,
      connectCasesErrorServiceQuotaExceededException,
      connectCasesErrorThrottlingException,
      connectCasesErrorValidationException,
    ],
  }) as const;

const batchUpdateCaseOperation = () =>
  ({
    name: "BatchUpdateCase",
    method: "PUT",
    path: "/cases:batchUpdateCase",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: BatchUpdateCaseRequest.mapFields(
        pick([
          "cases",
          "performedBy",
          "clientToken",
          "customerId",
          "fields",
          "title",
          "domainId",
          "status",
        ]),
      ),
    },
    input: BatchUpdateCaseRequest,
    output: BatchUpdateCaseResponseContent,
    errors: [
      connectCasesErrorAccessDeniedException,
      connectCasesErrorConflictException,
      connectCasesErrorInternalServerException,
      connectCasesErrorResourceNotFoundException,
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
      params: CreateCaseRequest.mapFields(pick(["domainId"])),
      payload: CreateCaseRequest.mapFields(
        pick([
          "performedBy",
          "templateName",
          "clientToken",
          "customerId",
          "templateId",
          "fields",
          "title",
          "tags",
          "status",
        ]),
      ),
    },
    input: CreateCaseRequest,
    output: CreateCaseResponseContent,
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
      params: CreateCaseRuleRequest.mapFields(pick(["domainId"])),
      payload: CreateCaseRuleRequest.mapFields(
        pick(["name", "description", "rule"]),
      ),
    },
    input: CreateCaseRuleRequest,
    output: CreateCaseRuleResponseContent,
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
      payload: CreateDomainRequest.mapFields(pick(["name"])),
    },
    input: CreateDomainRequest,
    output: CreateDomainResponseContent,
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
      params: CreateFieldRequest.mapFields(pick(["domainId"])),
      payload: CreateFieldRequest.mapFields(
        pick(["name", "description", "attributes", "type"]),
      ),
    },
    input: CreateFieldRequest,
    output: CreateFieldResponseContent,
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
      params: CreateLayoutRequest.mapFields(pick(["domainId"])),
      payload: CreateLayoutRequest.mapFields(pick(["name", "content"])),
    },
    input: CreateLayoutRequest,
    output: CreateLayoutResponseContent,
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
      params: CreateRelatedItemRequest.mapFields(pick(["caseId", "domainId"])),
      query: CreateRelatedItemRequest.mapFields(pick(["identifierType"])),
      payload: CreateRelatedItemRequest.mapFields(
        pick(["performedBy", "type", "content"]),
      ),
    },
    input: CreateRelatedItemRequest,
    output: CreateRelatedItemResponseContent,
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

const createTemplateOperation = () =>
  ({
    name: "CreateTemplate",
    method: "POST",
    path: "/domains/:domainId/templates",
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateTemplateRequest.mapFields(pick(["domainId"])),
      payload: CreateTemplateRequest.mapFields(
        pick([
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
    input: CreateTemplateRequest,
    output: CreateTemplateResponseContent,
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
      params: DeleteCaseRequest.mapFields(pick(["caseId", "domainId"])),
      query: DeleteCaseRequest.mapFields(pick(["identifierType"])),
    },
    input: DeleteCaseRequest,
    output: Empty(200),
    errors: [
      connectCasesErrorAccessDeniedException,
      connectCasesErrorConflictException,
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
      params: DeleteCaseRuleRequest.mapFields(pick(["caseRuleId", "domainId"])),
      query: DeleteCaseRuleRequest.mapFields(pick(["identifierType"])),
    },
    input: DeleteCaseRuleRequest,
    output: Empty(200),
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
      params: DeleteDomainRequest.mapFields(pick(["domainId"])),
    },
    input: DeleteDomainRequest,
    output: Empty(200),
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
      params: DeleteFieldRequest.mapFields(pick(["domainId", "fieldId"])),
      query: DeleteFieldRequest.mapFields(pick(["identifierType"])),
    },
    input: DeleteFieldRequest,
    output: Empty(200),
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
      params: DeleteLayoutRequest.mapFields(pick(["layoutId", "domainId"])),
      query: DeleteLayoutRequest.mapFields(pick(["identifierType"])),
    },
    input: DeleteLayoutRequest,
    output: Empty(200),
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
      params: DeleteRelatedItemRequest.mapFields(
        pick(["relatedItemId", "caseId", "domainId"]),
      ),
      query: DeleteRelatedItemRequest.mapFields(pick(["identifierType"])),
    },
    input: DeleteRelatedItemRequest,
    output: Empty(200),
    errors: [
      connectCasesErrorAccessDeniedException,
      connectCasesErrorConflictException,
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
      params: DeleteTemplateRequest.mapFields(pick(["templateId", "domainId"])),
      query: DeleteTemplateRequest.mapFields(pick(["identifierType"])),
    },
    input: DeleteTemplateRequest,
    output: Empty(200),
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
      params: GetCaseRequest.mapFields(pick(["caseId", "domainId"])),
      query: GetCaseRequest.mapFields(pick(["identifierType"])),
      payload: GetCaseRequest.mapFields(pick(["nextToken", "fields"])),
    },
    input: GetCaseRequest,
    output: GetCaseResponseContent,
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
      params: GetCaseAuditEventsRequest.mapFields(pick(["caseId", "domainId"])),
      payload: GetCaseAuditEventsRequest.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: GetCaseAuditEventsRequest,
    output: GetCaseAuditEventsResponseContent,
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
      params: GetCaseEventConfigurationRequest.mapFields(pick(["domainId"])),
    },
    input: GetCaseEventConfigurationRequest,
    output: GetCaseEventConfigurationResponseContent,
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
      params: GetDomainRequest.mapFields(pick(["domainId"])),
    },
    input: GetDomainRequest,
    output: GetDomainResponseContent,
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
      params: GetLayoutRequest.mapFields(pick(["layoutId", "domainId"])),
      query: GetLayoutRequest.mapFields(pick(["identifierType"])),
    },
    input: GetLayoutRequest,
    output: GetLayoutResponseContent,
    errors: [
      connectCasesErrorAccessDeniedException,
      connectCasesErrorInternalServerException,
      connectCasesErrorResourceNotFoundException,
      connectCasesErrorThrottlingException,
      connectCasesErrorValidationException,
    ],
  }) as const;

const getMergeCasesStatusOperation = () =>
  ({
    name: "GetMergeCasesStatus",
    method: "POST",
    path: "/domains/:domainId/cases/:caseId/merge-status",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetMergeCasesStatusRequest.mapFields(
        pick(["caseId", "domainId"]),
      ),
    },
    input: GetMergeCasesStatusRequest,
    output: GetMergeCasesStatusResponseContent,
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
      params: GetTemplateRequest.mapFields(pick(["templateId", "domainId"])),
      query: GetTemplateRequest.mapFields(pick(["identifierType"])),
    },
    input: GetTemplateRequest,
    output: GetTemplateResponseContent,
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
      params: ListCaseRulesRequest.mapFields(pick(["domainId"])),
      query: ListCaseRulesRequest.mapFields(pick(["maxResults", "nextToken"])),
    },
    input: ListCaseRulesRequest,
    output: ListCaseRulesResponseContent,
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
      params: ListCasesForContactRequest.mapFields(pick(["domainId"])),
      payload: ListCasesForContactRequest.mapFields(
        pick(["maxResults", "nextToken", "contactArn"]),
      ),
    },
    input: ListCasesForContactRequest,
    output: ListCasesForContactResponseContent,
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
      query: ListDomainsRequest.mapFields(pick(["maxResults", "nextToken"])),
    },
    input: ListDomainsRequest,
    output: ListDomainsResponseContent,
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
      params: ListFieldOptionsRequest.mapFields(pick(["domainId", "fieldId"])),
      query: ListFieldOptionsRequest.mapFields(
        pick(["maxResults", "nextToken", "values"]),
      ),
    },
    input: ListFieldOptionsRequest,
    output: ListFieldOptionsResponseContent,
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
      params: ListFieldsRequest.mapFields(pick(["domainId"])),
      query: ListFieldsRequest.mapFields(pick(["maxResults", "nextToken"])),
    },
    input: ListFieldsRequest,
    output: ListFieldsResponseContent,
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
      params: ListLayoutsRequest.mapFields(pick(["domainId"])),
      query: ListLayoutsRequest.mapFields(pick(["maxResults", "nextToken"])),
    },
    input: ListLayoutsRequest,
    output: ListLayoutsResponseContent,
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
      params: ListTagsForResourceRequest.mapFields(pick(["arn"])),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponseContent,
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
      params: ListTemplatesRequest.mapFields(pick(["domainId"])),
      query: ListTemplatesRequest.mapFields(
        pick(["maxResults", "nextToken", "status"]),
      ),
    },
    input: ListTemplatesRequest,
    output: ListTemplatesResponseContent,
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
      params: PutCaseEventConfigurationRequest.mapFields(pick(["domainId"])),
      payload: PutCaseEventConfigurationRequest.mapFields(
        pick(["eventBridge"]),
      ),
    },
    input: PutCaseEventConfigurationRequest,
    output: Empty(200),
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
      params: SearchAllRelatedItemsRequest.mapFields(pick(["domainId"])),
      payload: SearchAllRelatedItemsRequest.mapFields(
        pick(["maxResults", "nextToken", "filters", "sorts"]),
      ),
    },
    input: SearchAllRelatedItemsRequest,
    output: SearchAllRelatedItemsResponseContent,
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
      params: SearchCasesRequest.mapFields(pick(["domainId"])),
      payload: SearchCasesRequest.mapFields(
        pick([
          "filter",
          "searchTerm",
          "maxResults",
          "nextToken",
          "fields",
          "sorts",
        ]),
      ),
    },
    input: SearchCasesRequest,
    output: SearchCasesResponseContent,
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
      params: SearchRelatedItemsRequest.mapFields(pick(["caseId", "domainId"])),
      query: SearchRelatedItemsRequest.mapFields(pick(["identifierType"])),
      payload: SearchRelatedItemsRequest.mapFields(
        pick(["maxResults", "nextToken", "filters"]),
      ),
    },
    input: SearchRelatedItemsRequest,
    output: SearchRelatedItemsResponseContent,
    errors: [
      connectCasesErrorAccessDeniedException,
      connectCasesErrorInternalServerException,
      connectCasesErrorResourceNotFoundException,
      connectCasesErrorThrottlingException,
      connectCasesErrorValidationException,
    ],
  }) as const;

const startMergeCasesOperation = () =>
  ({
    name: "StartMergeCases",
    method: "POST",
    path: "/domains/:domainId/cases/:caseId/merge",
    rest: {
      status: 200,
    },
    requestFields: {
      params: StartMergeCasesRequest.mapFields(pick(["caseId", "domainId"])),
      payload: StartMergeCasesRequest.mapFields(
        pick([
          "performedBy",
          "secondaryCaseIds",
          "fieldsConfiguration",
          "relatedItemsConfiguration",
        ]),
      ),
    },
    input: StartMergeCasesRequest,
    output: Empty(200),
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

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tags/:arn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: TagResourceRequest.mapFields(pick(["arn"])),
      payload: TagResourceRequest.mapFields(pick(["tags"])),
    },
    input: TagResourceRequest,
    output: Empty(200),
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
      params: UntagResourceRequest.mapFields(pick(["arn"])),
      query: UntagResourceRequest.mapFields(pick(["tagKeys"])),
    },
    input: UntagResourceRequest,
    output: Empty(200),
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
      params: UpdateCaseRequest.mapFields(pick(["caseId", "domainId"])),
      query: UpdateCaseRequest.mapFields(pick(["identifierType"])),
      payload: UpdateCaseRequest.mapFields(
        pick(["performedBy", "customerId", "fields", "title", "status"]),
      ),
    },
    input: UpdateCaseRequest,
    output: Empty(200),
    errors: [
      connectCasesErrorAccessDeniedException,
      connectCasesErrorConflictException,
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
      params: UpdateCaseRuleRequest.mapFields(pick(["caseRuleId", "domainId"])),
      query: UpdateCaseRuleRequest.mapFields(pick(["identifierType"])),
      payload: UpdateCaseRuleRequest.mapFields(
        pick(["name", "description", "rule"]),
      ),
    },
    input: UpdateCaseRuleRequest,
    output: Empty(200),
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
      params: UpdateFieldRequest.mapFields(pick(["domainId", "fieldId"])),
      query: UpdateFieldRequest.mapFields(pick(["identifierType"])),
      payload: UpdateFieldRequest.mapFields(
        pick(["name", "description", "attributes"]),
      ),
    },
    input: UpdateFieldRequest,
    output: Empty(200),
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
      params: UpdateLayoutRequest.mapFields(pick(["layoutId", "domainId"])),
      query: UpdateLayoutRequest.mapFields(pick(["identifierType"])),
      payload: UpdateLayoutRequest.mapFields(pick(["name", "content"])),
    },
    input: UpdateLayoutRequest,
    output: Empty(200),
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
      params: UpdateRelatedItemRequest.mapFields(
        pick(["relatedItemId", "caseId", "domainId"]),
      ),
      query: UpdateRelatedItemRequest.mapFields(pick(["identifierType"])),
      payload: UpdateRelatedItemRequest.mapFields(
        pick(["performedBy", "content"]),
      ),
    },
    input: UpdateRelatedItemRequest,
    output: UpdateRelatedItemResponseContent,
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

const updateTemplateOperation = () =>
  ({
    name: "UpdateTemplate",
    method: "PUT",
    path: "/domains/:domainId/templates/:templateId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateTemplateRequest.mapFields(pick(["templateId", "domainId"])),
      query: UpdateTemplateRequest.mapFields(pick(["identifierType"])),
      payload: UpdateTemplateRequest.mapFields(
        pick([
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
    input: UpdateTemplateRequest,
    output: Empty(200),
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

/** Creates a comment and associates it with multiple cases in a single request. All cases must belong to the same domain. This operation supports only the Comment related item type. */
export const makeBatchCreateRelatedItem = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(batchCreateRelatedItemOperation()),
  );

/** Gets a batch of case rules. In the Connect Customer admin website, case rules are known as case field conditions. For more information about case field conditions, see Add case field conditions to a case template. */
export const makeBatchGetCaseRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(batchGetCaseRuleOperation()),
  );

/** Returns the description for the list of fields in the request parameters. */
export const makeBatchGetField = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(batchGetFieldOperation()),
  );

/** Creates and updates a set of field options for a single select field in a Cases domain. */
export const makeBatchPutFieldOptions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(batchPutFieldOptionsOperation()),
  );

/** Updates fields on multiple cases in a single request. All cases must belong to the same domain. Set the title, status, and customer ID through the top-level title, status, and customerId parameters, and set other fields through the fields array. */
export const makeBatchUpdateCase = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(batchUpdateCaseOperation()),
  );

/** If you provide a value for PerformedBy.UserArn, you must also have the connect:DescribeUser permission on the user ARN that you provide. */
export const makeCreateCase = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(createCaseOperation()),
  );

/** Creates a new case rule. In the Connect Customer admin website, case rules are known as case field conditions. For more information about case field conditions, see Add case field conditions to a case template. */
export const makeCreateCaseRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(createCaseRuleOperation()),
  );

/** Creates a domain, which is a container for all case data, such as cases, fields, templates and layouts. Each Connect Customer instance can be associated with only one Cases domain. */
export const makeCreateDomain = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(createDomainOperation()),
  );

/** Creates a field in the Cases domain. This field is used to define the case object model (that is, defines what data can be captured on cases) in a Cases domain. */
export const makeCreateField = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(createFieldOperation()),
  );

/** Creates a layout in the Cases domain. Layouts define the following configuration in the top section and More Info tab of the Cases user interface: */
export const makeCreateLayout = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(createLayoutOperation()),
  );

/** Creates a related item (comments, tasks, and contacts) and associates it with a case. */
export const makeCreateRelatedItem = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(createRelatedItemOperation()),
  );

/** Creates a template in the Cases domain. This template is used to define the case object model (that is, to define what data can be captured on cases) in a Cases domain. A template must have a unique name within a domain, and it must reference existing field IDs and layout IDs. Additionally, multiple fields with same IDs are not allowed within the same Template. A template can be either Active or Inactive, as indicated by its status. Inactive templates cannot be used to create cases. */
export const makeCreateTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(createTemplateOperation()),
  );

/** The DeleteCase API permanently deletes a case and all its associated resources from the cases data store. After a successful deletion, you cannot: Success means AWS accepted the request. */
export const makeDeleteCase = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(deleteCaseOperation()),
  );

/** Deletes a case rule. In the Connect Customer admin website, case rules are known as case field conditions. For more information about case field conditions, see Add case field conditions to a case template. Success means AWS accepted the request. */
export const makeDeleteCaseRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(deleteCaseRuleOperation()),
  );

/** Deletes a Cases domain. Success means AWS accepted the request. */
export const makeDeleteDomain = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(deleteDomainOperation()),
  );

/** Deletes a field from a Cases template. Success means AWS accepted the request. */
export const makeDeleteField = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(deleteFieldOperation()),
  );

/** Deletes a layout from a Cases template. You can delete up to 100 layouts per domain. Success means AWS accepted the request. */
export const makeDeleteLayout = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(deleteLayoutOperation()),
  );

/** Deletes the related item resource under a case. Success means AWS accepted the request. */
export const makeDeleteRelatedItem = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(deleteRelatedItemOperation()),
  );

/** Deletes a Cases template. You can delete up to 100 templates per domain. Success means AWS accepted the request. */
export const makeDeleteTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(deleteTemplateOperation()),
  );

/** Returns information about a specific case if it exists. This call returns one page. Use getCasePages to read subsequent pages. */
export const makeGetCase = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(getCaseOperation()),
  );

/** Returns the audit history about a specific case if it exists. This call returns one page. Use getCaseAuditEventsPages to read subsequent pages. */
export const makeGetCaseAuditEvents = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(getCaseAuditEventsOperation()),
  );

/** Returns the case event publishing configuration. */
export const makeGetCaseEventConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(
      getCaseEventConfigurationOperation(),
    ),
  );

/** Returns information about a specific domain if it exists. */
export const makeGetDomain = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(getDomainOperation()),
  );

/** Returns the details for the requested layout. */
export const makeGetLayout = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(getLayoutOperation()),
  );

/** Returns the merge status of a case. Use this operation to track a merge that you started with StartMergeCases, or to check whether a case is part of a merge before you modify it. */
export const makeGetMergeCasesStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(getMergeCasesStatusOperation()),
  );

/** Returns the details for the requested template. Other template APIs are: */
export const makeGetTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(getTemplateOperation()),
  );

/** Lists all case rules in a Cases domain. In the Connect Customer admin website, case rules are known as case field conditions. For more information about case field conditions, see Add case field conditions to a case template. This call returns one page. Use listCaseRulesPages to read subsequent pages. */
export const makeListCaseRules = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(listCaseRulesOperation()),
  );

/** Lists cases for a given contact. This call returns one page. Use listCasesForContactPages to read subsequent pages. */
export const makeListCasesForContact = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(listCasesForContactOperation()),
  );

/** Lists all cases domains in the Amazon Web Services account. Each list item is a condensed summary object of the domain. This call returns one page. Use listDomainsPages to read subsequent pages. */
export const makeListDomains = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(listDomainsOperation()),
  );

/** Lists all of the field options for a field identifier in the domain. This call returns one page. Use listFieldOptionsPages to read subsequent pages. */
export const makeListFieldOptions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(listFieldOptionsOperation()),
  );

/** Lists all fields in a Cases domain. This call returns one page. Use listFieldsPages to read subsequent pages. */
export const makeListFields = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(listFieldsOperation()),
  );

/** Lists all layouts in the given cases domain. Each list item is a condensed summary object of the layout. This call returns one page. Use listLayoutsPages to read subsequent pages. */
export const makeListLayouts = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(listLayoutsOperation()),
  );

/** Lists tags for a resource. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(listTagsForResourceOperation()),
  );

/** Lists all of the templates in a Cases domain. Each list item is a condensed summary object of the template. This call returns one page. Use listTemplatesPages to read subsequent pages. */
export const makeListTemplates = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(listTemplatesOperation()),
  );

/** Adds case event publishing configuration. For a complete list of fields you can add to the event message, see Create case fields in the Connect Customer Administrator Guide. Success means AWS accepted the request. */
export const makePutCaseEventConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(
      putCaseEventConfigurationOperation(),
    ),
  );

/** Searches for related items across all cases within a domain. This is a global search operation that returns related items from multiple cases, unlike the case-specific SearchRelatedItems API. This call returns one page. Use searchAllRelatedItemsPages to read subsequent pages. */
export const makeSearchAllRelatedItems = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(searchAllRelatedItemsOperation()),
  );

/** Searches for cases within their associated Cases domain. Search results are returned as a paginated list of abridged case documents. This call returns one page. Use searchCasesPages to read subsequent pages. */
export const makeSearchCases = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(searchCasesOperation()),
  );

/** Searches for related items that are associated with a case. This call returns one page. Use searchRelatedItemsPages to read subsequent pages. */
export const makeSearchRelatedItems = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(searchRelatedItemsOperation()),
  );

/** Merges a secondary case into a primary case. The primary case, which you specify in the request URI, remains active. Both cases must belong to the same domain. Success means AWS accepted the request. */
export const makeStartMergeCases = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(startMergeCasesOperation()),
  );

/** Adds tags to a resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(tagResourceOperation()),
  );

/** Untags a resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(untagResourceOperation()),
  );

/** If you provide a value for PerformedBy.UserArn, you must also have the connect:DescribeUser permission on the user ARN that you provide. Success means AWS accepted the request. */
export const makeUpdateCase = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(updateCaseOperation()),
  );

/** Updates a case rule. In the Connect Customer admin website, case rules are known as case field conditions. For more information about case field conditions, see Add case field conditions to a case template. Success means AWS accepted the request. */
export const makeUpdateCaseRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(updateCaseRuleOperation()),
  );

/** Updates the properties of an existing field. Success means AWS accepted the request. */
export const makeUpdateField = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(updateFieldOperation()),
  );

/** Updates the attributes of an existing layout. Success means AWS accepted the request. */
export const makeUpdateLayout = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(updateLayoutOperation()),
  );

/** Updates the content of a related item associated with a case. The following related item types are supported: */
export const makeUpdateRelatedItem = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(updateRelatedItemOperation()),
  );

/** Updates the attributes of an existing template. The template attributes that can be modified include name, description, layoutConfiguration, requiredFields, and status. At least one of these attributes must not be null. If a null value is provided for a given attribute, that attribute is ignored and its current value is preserved. Success means AWS accepted the request. */
export const makeUpdateTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectCasesService)(updateTemplateOperation()),
  );

/** The makeConnectCasesClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeConnectCasesClient = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(connectCasesService);
  const bindOperationPages = aws.bindOperationPages(connectCasesService);
  const getCaseOperationDefinition = getCaseOperation();
  const getCaseAuditEventsOperationDefinition = getCaseAuditEventsOperation();
  const listCaseRulesOperationDefinition = listCaseRulesOperation();
  const listCasesForContactOperationDefinition = listCasesForContactOperation();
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
    /** Creates a comment and associates it with multiple cases in a single request. All cases must belong to the same domain. This operation supports only the Comment related item type. */
    batchCreateRelatedItem: bindOperation(batchCreateRelatedItemOperation()),
    /** Gets a batch of case rules. In the Connect Customer admin website, case rules are known as case field conditions. For more information about case field conditions, see Add case field conditions to a case template. */
    batchGetCaseRule: bindOperation(batchGetCaseRuleOperation()),
    /** Returns the description for the list of fields in the request parameters. */
    batchGetField: bindOperation(batchGetFieldOperation()),
    /** Creates and updates a set of field options for a single select field in a Cases domain. */
    batchPutFieldOptions: bindOperation(batchPutFieldOptionsOperation()),
    /** Updates fields on multiple cases in a single request. All cases must belong to the same domain. Set the title, status, and customer ID through the top-level title, status, and customerId parameters, and set other fields through the fields array. */
    batchUpdateCase: bindOperation(batchUpdateCaseOperation()),
    /** If you provide a value for PerformedBy.UserArn, you must also have the connect:DescribeUser permission on the user ARN that you provide. */
    createCase: bindOperation(createCaseOperation()),
    /** Creates a new case rule. In the Connect Customer admin website, case rules are known as case field conditions. For more information about case field conditions, see Add case field conditions to a case template. */
    createCaseRule: bindOperation(createCaseRuleOperation()),
    /** Creates a domain, which is a container for all case data, such as cases, fields, templates and layouts. Each Connect Customer instance can be associated with only one Cases domain. */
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
    /** Deletes a case rule. In the Connect Customer admin website, case rules are known as case field conditions. For more information about case field conditions, see Add case field conditions to a case template. Success means AWS accepted the request. */
    deleteCaseRule: bindOperation(deleteCaseRuleOperation()),
    /** Deletes a Cases domain. Success means AWS accepted the request. */
    deleteDomain: bindOperation(deleteDomainOperation()),
    /** Deletes a field from a Cases template. Success means AWS accepted the request. */
    deleteField: bindOperation(deleteFieldOperation()),
    /** Deletes a layout from a Cases template. You can delete up to 100 layouts per domain. Success means AWS accepted the request. */
    deleteLayout: bindOperation(deleteLayoutOperation()),
    /** Deletes the related item resource under a case. Success means AWS accepted the request. */
    deleteRelatedItem: bindOperation(deleteRelatedItemOperation()),
    /** Deletes a Cases template. You can delete up to 100 templates per domain. Success means AWS accepted the request. */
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
    /** Returns the merge status of a case. Use this operation to track a merge that you started with StartMergeCases, or to check whether a case is part of a merge before you modify it. */
    getMergeCasesStatus: bindOperation(getMergeCasesStatusOperation()),
    /** Returns the details for the requested template. Other template APIs are: */
    getTemplate: bindOperation(getTemplateOperation()),
    /** Lists all case rules in a Cases domain. In the Connect Customer admin website, case rules are known as case field conditions. For more information about case field conditions, see Add case field conditions to a case template. This call returns one page. Use listCaseRulesPages to read subsequent pages. */
    listCaseRules: bindOperation(listCaseRulesOperationDefinition),
    /** Lists cases for a given contact. This call returns one page. Use listCasesForContactPages to read subsequent pages. */
    listCasesForContact: bindOperation(listCasesForContactOperationDefinition),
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
    /** Adds case event publishing configuration. For a complete list of fields you can add to the event message, see Create case fields in the Connect Customer Administrator Guide. Success means AWS accepted the request. */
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
    /** Merges a secondary case into a primary case. The primary case, which you specify in the request URI, remains active. Both cases must belong to the same domain. Success means AWS accepted the request. */
    startMergeCases: bindOperation(startMergeCasesOperation()),
    /** Adds tags to a resource. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation()),
    /** Untags a resource. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation()),
    /** If you provide a value for PerformedBy.UserArn, you must also have the connect:DescribeUser permission on the user ARN that you provide. Success means AWS accepted the request. */
    updateCase: bindOperation(updateCaseOperation()),
    /** Updates a case rule. In the Connect Customer admin website, case rules are known as case field conditions. For more information about case field conditions, see Add case field conditions to a case template. Success means AWS accepted the request. */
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
});
