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
  BatchGetIncidentFindingsInput as Schemas_BatchGetIncidentFindingsInput,
  BatchGetIncidentFindingsResponseContent as Schemas_BatchGetIncidentFindingsResponseContent,
  ConflictException as Schemas_ConflictException,
  CreateReplicationSetInput as Schemas_CreateReplicationSetInput,
  CreateReplicationSetResponseContent as Schemas_CreateReplicationSetResponseContent,
  CreateResponsePlanInput as Schemas_CreateResponsePlanInput,
  CreateResponsePlanResponseContent as Schemas_CreateResponsePlanResponseContent,
  CreateTimelineEventInput as Schemas_CreateTimelineEventInput,
  CreateTimelineEventResponseContent as Schemas_CreateTimelineEventResponseContent,
  DeleteIncidentRecordInput as Schemas_DeleteIncidentRecordInput,
  DeleteReplicationSetInput as Schemas_DeleteReplicationSetInput,
  DeleteResourcePolicyInput as Schemas_DeleteResourcePolicyInput,
  DeleteResponsePlanInput as Schemas_DeleteResponsePlanInput,
  DeleteTimelineEventInput as Schemas_DeleteTimelineEventInput,
  GetIncidentRecordInput as Schemas_GetIncidentRecordInput,
  GetIncidentRecordResponseContent as Schemas_GetIncidentRecordResponseContent,
  GetReplicationSetInput as Schemas_GetReplicationSetInput,
  GetReplicationSetResponseContent as Schemas_GetReplicationSetResponseContent,
  GetResourcePoliciesInput as Schemas_GetResourcePoliciesInput,
  GetResourcePoliciesResponseContent as Schemas_GetResourcePoliciesResponseContent,
  GetResponsePlanInput as Schemas_GetResponsePlanInput,
  GetResponsePlanResponseContent as Schemas_GetResponsePlanResponseContent,
  GetTimelineEventInput as Schemas_GetTimelineEventInput,
  GetTimelineEventResponseContent as Schemas_GetTimelineEventResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListIncidentFindingsInput as Schemas_ListIncidentFindingsInput,
  ListIncidentFindingsResponseContent as Schemas_ListIncidentFindingsResponseContent,
  ListIncidentRecordsInput as Schemas_ListIncidentRecordsInput,
  ListIncidentRecordsResponseContent as Schemas_ListIncidentRecordsResponseContent,
  ListRelatedItemsInput as Schemas_ListRelatedItemsInput,
  ListRelatedItemsResponseContent as Schemas_ListRelatedItemsResponseContent,
  ListReplicationSetsInput as Schemas_ListReplicationSetsInput,
  ListReplicationSetsResponseContent as Schemas_ListReplicationSetsResponseContent,
  ListResponsePlansInput as Schemas_ListResponsePlansInput,
  ListResponsePlansResponseContent as Schemas_ListResponsePlansResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ListTimelineEventsInput as Schemas_ListTimelineEventsInput,
  ListTimelineEventsResponseContent as Schemas_ListTimelineEventsResponseContent,
  PutResourcePolicyInput as Schemas_PutResourcePolicyInput,
  PutResourcePolicyResponseContent as Schemas_PutResourcePolicyResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  StartIncidentInput as Schemas_StartIncidentInput,
  StartIncidentResponseContent as Schemas_StartIncidentResponseContent,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateDeletionProtectionInput as Schemas_UpdateDeletionProtectionInput,
  UpdateIncidentRecordInput as Schemas_UpdateIncidentRecordInput,
  UpdateRelatedItemsInput as Schemas_UpdateRelatedItemsInput,
  UpdateReplicationSetInput as Schemas_UpdateReplicationSetInput,
  UpdateResponsePlanInput as Schemas_UpdateResponsePlanInput,
  UpdateTimelineEventInput as Schemas_UpdateTimelineEventInput,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const ssmIncidentsService: AwsServiceDefinition = {
  service: "com.amazonaws.ssmincidents#SSMIncidents",
  version: "2018-05-10",
  protocol: "restJson1",
  signingName: "ssm-incidents",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://ssm-incidents.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://ssm-incidents.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://ssm-incidents.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ssm-incidents.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ssm-incidents.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ssm-incidents.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://ssm-incidents-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://ssm-incidents-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://ssm-incidents-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ssm-incidents-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ssm-incidents-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ssm-incidents-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://ssm-incidents.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://ssm-incidents.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://ssm-incidents.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ssm-incidents.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ssm-incidents.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ssm-incidents.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://ssm-incidents-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://ssm-incidents-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://ssm-incidents-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ssm-incidents-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ssm-incidents-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ssm-incidents-fips.{region}.api.amazonwebservices.eu",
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

const ssmIncidentsErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const ssmIncidentsErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const ssmIncidentsErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const ssmIncidentsErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const ssmIncidentsErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const ssmIncidentsErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const ssmIncidentsErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const batchGetIncidentFindingsOperation = () =>
  ({
    name: "BatchGetIncidentFindings",
    method: "POST",
    path: "/batchGetIncidentFindings",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_BatchGetIncidentFindingsInput.mapFields(
        FxStruct_pick(["findingIds", "incidentRecordArn"]),
      ),
    },
    input: Schemas_BatchGetIncidentFindingsInput,
    output: Schemas_BatchGetIncidentFindingsResponseContent,
    errors: [
      ssmIncidentsErrorAccessDeniedException,
      ssmIncidentsErrorInternalServerException,
      ssmIncidentsErrorResourceNotFoundException,
      ssmIncidentsErrorThrottlingException,
      ssmIncidentsErrorValidationException,
    ],
  }) as const;

const createReplicationSetOperation = () =>
  ({
    name: "CreateReplicationSet",
    method: "POST",
    path: "/createReplicationSet",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateReplicationSetInput.mapFields(
        FxStruct_pick(["regions", "clientToken", "tags"]),
      ),
    },
    input: Schemas_CreateReplicationSetInput,
    output: Schemas_CreateReplicationSetResponseContent,
    errors: [
      ssmIncidentsErrorAccessDeniedException,
      ssmIncidentsErrorConflictException,
      ssmIncidentsErrorInternalServerException,
      ssmIncidentsErrorServiceQuotaExceededException,
      ssmIncidentsErrorThrottlingException,
      ssmIncidentsErrorValidationException,
    ],
  }) as const;

const createResponsePlanOperation = () =>
  ({
    name: "CreateResponsePlan",
    method: "POST",
    path: "/createResponsePlan",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateResponsePlanInput.mapFields(
        FxStruct_pick([
          "clientToken",
          "displayName",
          "name",
          "chatChannel",
          "engagements",
          "actions",
          "integrations",
          "incidentTemplate",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateResponsePlanInput,
    output: Schemas_CreateResponsePlanResponseContent,
    errors: [
      ssmIncidentsErrorAccessDeniedException,
      ssmIncidentsErrorConflictException,
      ssmIncidentsErrorInternalServerException,
      ssmIncidentsErrorResourceNotFoundException,
      ssmIncidentsErrorThrottlingException,
      ssmIncidentsErrorValidationException,
    ],
  }) as const;

const createTimelineEventOperation = () =>
  ({
    name: "CreateTimelineEvent",
    method: "POST",
    path: "/createTimelineEvent",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateTimelineEventInput.mapFields(
        FxStruct_pick([
          "eventReferences",
          "eventData",
          "clientToken",
          "eventTime",
          "eventType",
          "incidentRecordArn",
        ]),
      ),
    },
    input: Schemas_CreateTimelineEventInput,
    output: Schemas_CreateTimelineEventResponseContent,
    errors: [
      ssmIncidentsErrorAccessDeniedException,
      ssmIncidentsErrorConflictException,
      ssmIncidentsErrorInternalServerException,
      ssmIncidentsErrorResourceNotFoundException,
      ssmIncidentsErrorThrottlingException,
      ssmIncidentsErrorValidationException,
    ],
  }) as const;

const deleteIncidentRecordOperation = () =>
  ({
    name: "DeleteIncidentRecord",
    method: "POST",
    path: "/deleteIncidentRecord",
    rest: {
      status: 204,
    },
    requestFields: {
      payload: Schemas_DeleteIncidentRecordInput.mapFields(
        FxStruct_pick(["arn"]),
      ),
    },
    input: Schemas_DeleteIncidentRecordInput,
    output: HttpApiSchema_Empty(204),
    errors: [
      ssmIncidentsErrorAccessDeniedException,
      ssmIncidentsErrorInternalServerException,
      ssmIncidentsErrorThrottlingException,
      ssmIncidentsErrorValidationException,
    ],
  }) as const;

const deleteReplicationSetOperation = () =>
  ({
    name: "DeleteReplicationSet",
    method: "POST",
    path: "/deleteReplicationSet",
    rest: {
      status: 204,
    },
    requestFields: {
      query: Schemas_DeleteReplicationSetInput.mapFields(
        FxStruct_pick(["arn"]),
      ),
    },
    input: Schemas_DeleteReplicationSetInput,
    output: HttpApiSchema_Empty(204),
    errors: [
      ssmIncidentsErrorAccessDeniedException,
      ssmIncidentsErrorInternalServerException,
      ssmIncidentsErrorResourceNotFoundException,
      ssmIncidentsErrorThrottlingException,
      ssmIncidentsErrorValidationException,
    ],
  }) as const;

const deleteResourcePolicyOperation = () =>
  ({
    name: "DeleteResourcePolicy",
    method: "POST",
    path: "/deleteResourcePolicy",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DeleteResourcePolicyInput.mapFields(
        FxStruct_pick(["policyId", "resourceArn"]),
      ),
    },
    input: Schemas_DeleteResourcePolicyInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      ssmIncidentsErrorAccessDeniedException,
      ssmIncidentsErrorInternalServerException,
      ssmIncidentsErrorResourceNotFoundException,
      ssmIncidentsErrorThrottlingException,
      ssmIncidentsErrorValidationException,
    ],
  }) as const;

const deleteResponsePlanOperation = () =>
  ({
    name: "DeleteResponsePlan",
    method: "POST",
    path: "/deleteResponsePlan",
    rest: {
      status: 204,
    },
    requestFields: {
      payload: Schemas_DeleteResponsePlanInput.mapFields(
        FxStruct_pick(["arn"]),
      ),
    },
    input: Schemas_DeleteResponsePlanInput,
    output: HttpApiSchema_Empty(204),
    errors: [
      ssmIncidentsErrorAccessDeniedException,
      ssmIncidentsErrorInternalServerException,
      ssmIncidentsErrorThrottlingException,
      ssmIncidentsErrorValidationException,
    ],
  }) as const;

const deleteTimelineEventOperation = () =>
  ({
    name: "DeleteTimelineEvent",
    method: "POST",
    path: "/deleteTimelineEvent",
    rest: {
      status: 204,
    },
    requestFields: {
      payload: Schemas_DeleteTimelineEventInput.mapFields(
        FxStruct_pick(["eventId", "incidentRecordArn"]),
      ),
    },
    input: Schemas_DeleteTimelineEventInput,
    output: HttpApiSchema_Empty(204),
    errors: [
      ssmIncidentsErrorAccessDeniedException,
      ssmIncidentsErrorInternalServerException,
      ssmIncidentsErrorThrottlingException,
      ssmIncidentsErrorValidationException,
    ],
  }) as const;

const getIncidentRecordOperation = () =>
  ({
    name: "GetIncidentRecord",
    method: "GET",
    path: "/getIncidentRecord",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_GetIncidentRecordInput.mapFields(FxStruct_pick(["arn"])),
    },
    input: Schemas_GetIncidentRecordInput,
    output: Schemas_GetIncidentRecordResponseContent,
    errors: [
      ssmIncidentsErrorAccessDeniedException,
      ssmIncidentsErrorInternalServerException,
      ssmIncidentsErrorResourceNotFoundException,
      ssmIncidentsErrorThrottlingException,
      ssmIncidentsErrorValidationException,
    ],
  }) as const;

const getReplicationSetOperation = () =>
  ({
    name: "GetReplicationSet",
    method: "GET",
    path: "/getReplicationSet",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_GetReplicationSetInput.mapFields(FxStruct_pick(["arn"])),
    },
    input: Schemas_GetReplicationSetInput,
    output: Schemas_GetReplicationSetResponseContent,
    errors: [
      ssmIncidentsErrorAccessDeniedException,
      ssmIncidentsErrorInternalServerException,
      ssmIncidentsErrorResourceNotFoundException,
      ssmIncidentsErrorThrottlingException,
      ssmIncidentsErrorValidationException,
    ],
  }) as const;

const getResourcePoliciesOperation = () =>
  ({
    name: "GetResourcePolicies",
    method: "POST",
    path: "/getResourcePolicies",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_GetResourcePoliciesInput.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      payload: Schemas_GetResourcePoliciesInput.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_GetResourcePoliciesInput,
    output: Schemas_GetResourcePoliciesResponseContent,
    errors: [
      ssmIncidentsErrorAccessDeniedException,
      ssmIncidentsErrorInternalServerException,
      ssmIncidentsErrorResourceNotFoundException,
      ssmIncidentsErrorThrottlingException,
      ssmIncidentsErrorValidationException,
    ],
  }) as const;

const getResponsePlanOperation = () =>
  ({
    name: "GetResponsePlan",
    method: "GET",
    path: "/getResponsePlan",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_GetResponsePlanInput.mapFields(FxStruct_pick(["arn"])),
    },
    input: Schemas_GetResponsePlanInput,
    output: Schemas_GetResponsePlanResponseContent,
    errors: [
      ssmIncidentsErrorAccessDeniedException,
      ssmIncidentsErrorInternalServerException,
      ssmIncidentsErrorResourceNotFoundException,
      ssmIncidentsErrorThrottlingException,
      ssmIncidentsErrorValidationException,
    ],
  }) as const;

const getTimelineEventOperation = () =>
  ({
    name: "GetTimelineEvent",
    method: "GET",
    path: "/getTimelineEvent",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_GetTimelineEventInput.mapFields(
        FxStruct_pick(["eventId", "incidentRecordArn"]),
      ),
    },
    input: Schemas_GetTimelineEventInput,
    output: Schemas_GetTimelineEventResponseContent,
    errors: [
      ssmIncidentsErrorAccessDeniedException,
      ssmIncidentsErrorInternalServerException,
      ssmIncidentsErrorResourceNotFoundException,
      ssmIncidentsErrorThrottlingException,
      ssmIncidentsErrorValidationException,
    ],
  }) as const;

const listIncidentFindingsOperation = () =>
  ({
    name: "ListIncidentFindings",
    method: "POST",
    path: "/listIncidentFindings",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListIncidentFindingsInput.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "incidentRecordArn"]),
      ),
    },
    input: Schemas_ListIncidentFindingsInput,
    output: Schemas_ListIncidentFindingsResponseContent,
    errors: [
      ssmIncidentsErrorAccessDeniedException,
      ssmIncidentsErrorInternalServerException,
      ssmIncidentsErrorResourceNotFoundException,
      ssmIncidentsErrorThrottlingException,
      ssmIncidentsErrorValidationException,
    ],
  }) as const;

const listIncidentRecordsOperation = () =>
  ({
    name: "ListIncidentRecords",
    method: "POST",
    path: "/listIncidentRecords",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListIncidentRecordsInput.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "filters"]),
      ),
    },
    input: Schemas_ListIncidentRecordsInput,
    output: Schemas_ListIncidentRecordsResponseContent,
    errors: [
      ssmIncidentsErrorAccessDeniedException,
      ssmIncidentsErrorInternalServerException,
      ssmIncidentsErrorThrottlingException,
      ssmIncidentsErrorValidationException,
    ],
  }) as const;

const listRelatedItemsOperation = () =>
  ({
    name: "ListRelatedItems",
    method: "POST",
    path: "/listRelatedItems",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListRelatedItemsInput.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "incidentRecordArn"]),
      ),
    },
    input: Schemas_ListRelatedItemsInput,
    output: Schemas_ListRelatedItemsResponseContent,
    errors: [
      ssmIncidentsErrorAccessDeniedException,
      ssmIncidentsErrorInternalServerException,
      ssmIncidentsErrorThrottlingException,
      ssmIncidentsErrorValidationException,
    ],
  }) as const;

const listReplicationSetsOperation = () =>
  ({
    name: "ListReplicationSets",
    method: "POST",
    path: "/listReplicationSets",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListReplicationSetsInput.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListReplicationSetsInput,
    output: Schemas_ListReplicationSetsResponseContent,
    errors: [
      ssmIncidentsErrorAccessDeniedException,
      ssmIncidentsErrorInternalServerException,
      ssmIncidentsErrorThrottlingException,
      ssmIncidentsErrorValidationException,
    ],
  }) as const;

const listResponsePlansOperation = () =>
  ({
    name: "ListResponsePlans",
    method: "POST",
    path: "/listResponsePlans",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListResponsePlansInput.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListResponsePlansInput,
    output: Schemas_ListResponsePlansResponseContent,
    errors: [
      ssmIncidentsErrorAccessDeniedException,
      ssmIncidentsErrorInternalServerException,
      ssmIncidentsErrorThrottlingException,
      ssmIncidentsErrorValidationException,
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
      params: Schemas_ListTagsForResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponseContent,
    errors: [
      ssmIncidentsErrorAccessDeniedException,
      ssmIncidentsErrorInternalServerException,
      ssmIncidentsErrorResourceNotFoundException,
      ssmIncidentsErrorThrottlingException,
      ssmIncidentsErrorValidationException,
    ],
  }) as const;

const listTimelineEventsOperation = () =>
  ({
    name: "ListTimelineEvents",
    method: "POST",
    path: "/listTimelineEvents",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListTimelineEventsInput.mapFields(
        FxStruct_pick([
          "maxResults",
          "nextToken",
          "sortOrder",
          "sortBy",
          "filters",
          "incidentRecordArn",
        ]),
      ),
    },
    input: Schemas_ListTimelineEventsInput,
    output: Schemas_ListTimelineEventsResponseContent,
    errors: [
      ssmIncidentsErrorAccessDeniedException,
      ssmIncidentsErrorInternalServerException,
      ssmIncidentsErrorThrottlingException,
      ssmIncidentsErrorValidationException,
    ],
  }) as const;

const putResourcePolicyOperation = () =>
  ({
    name: "PutResourcePolicy",
    method: "POST",
    path: "/putResourcePolicy",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_PutResourcePolicyInput.mapFields(
        FxStruct_pick(["resourceArn", "policy"]),
      ),
    },
    input: Schemas_PutResourcePolicyInput,
    output: Schemas_PutResourcePolicyResponseContent,
    errors: [
      ssmIncidentsErrorAccessDeniedException,
      ssmIncidentsErrorInternalServerException,
      ssmIncidentsErrorResourceNotFoundException,
      ssmIncidentsErrorThrottlingException,
      ssmIncidentsErrorValidationException,
    ],
  }) as const;

const startIncidentOperation = () =>
  ({
    name: "StartIncident",
    method: "POST",
    path: "/startIncident",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_StartIncidentInput.mapFields(
        FxStruct_pick([
          "clientToken",
          "triggerDetails",
          "impact",
          "relatedItems",
          "title",
          "responsePlanArn",
        ]),
      ),
    },
    input: Schemas_StartIncidentInput,
    output: Schemas_StartIncidentResponseContent,
    errors: [
      ssmIncidentsErrorAccessDeniedException,
      ssmIncidentsErrorConflictException,
      ssmIncidentsErrorInternalServerException,
      ssmIncidentsErrorResourceNotFoundException,
      ssmIncidentsErrorThrottlingException,
      ssmIncidentsErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tags/:resourceArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      payload: Schemas_TagResourceRequest.mapFields(FxStruct_pick(["tags"])),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      ssmIncidentsErrorAccessDeniedException,
      ssmIncidentsErrorConflictException,
      ssmIncidentsErrorInternalServerException,
      ssmIncidentsErrorResourceNotFoundException,
      ssmIncidentsErrorServiceQuotaExceededException,
      ssmIncidentsErrorThrottlingException,
      ssmIncidentsErrorValidationException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/tags/:resourceArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      query: Schemas_UntagResourceRequest.mapFields(FxStruct_pick(["tagKeys"])),
    },
    input: Schemas_UntagResourceRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      ssmIncidentsErrorAccessDeniedException,
      ssmIncidentsErrorConflictException,
      ssmIncidentsErrorInternalServerException,
      ssmIncidentsErrorResourceNotFoundException,
      ssmIncidentsErrorThrottlingException,
      ssmIncidentsErrorValidationException,
    ],
  }) as const;

const updateDeletionProtectionOperation = () =>
  ({
    name: "UpdateDeletionProtection",
    method: "POST",
    path: "/updateDeletionProtection",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 204,
    },
    requestFields: {
      payload: Schemas_UpdateDeletionProtectionInput.mapFields(
        FxStruct_pick(["clientToken", "deletionProtected", "arn"]),
      ),
    },
    input: Schemas_UpdateDeletionProtectionInput,
    output: HttpApiSchema_Empty(204),
    errors: [
      ssmIncidentsErrorAccessDeniedException,
      ssmIncidentsErrorInternalServerException,
      ssmIncidentsErrorResourceNotFoundException,
      ssmIncidentsErrorThrottlingException,
      ssmIncidentsErrorValidationException,
    ],
  }) as const;

const updateIncidentRecordOperation = () =>
  ({
    name: "UpdateIncidentRecord",
    method: "POST",
    path: "/updateIncidentRecord",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 204,
    },
    requestFields: {
      payload: Schemas_UpdateIncidentRecordInput.mapFields(
        FxStruct_pick([
          "summary",
          "clientToken",
          "impact",
          "chatChannel",
          "arn",
          "title",
          "notificationTargets",
          "status",
        ]),
      ),
    },
    input: Schemas_UpdateIncidentRecordInput,
    output: HttpApiSchema_Empty(204),
    errors: [
      ssmIncidentsErrorAccessDeniedException,
      ssmIncidentsErrorConflictException,
      ssmIncidentsErrorInternalServerException,
      ssmIncidentsErrorResourceNotFoundException,
      ssmIncidentsErrorThrottlingException,
      ssmIncidentsErrorValidationException,
    ],
  }) as const;

const updateRelatedItemsOperation = () =>
  ({
    name: "UpdateRelatedItems",
    method: "POST",
    path: "/updateRelatedItems",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 204,
    },
    requestFields: {
      payload: Schemas_UpdateRelatedItemsInput.mapFields(
        FxStruct_pick([
          "relatedItemsUpdate",
          "clientToken",
          "incidentRecordArn",
        ]),
      ),
    },
    input: Schemas_UpdateRelatedItemsInput,
    output: HttpApiSchema_Empty(204),
    errors: [
      ssmIncidentsErrorAccessDeniedException,
      ssmIncidentsErrorConflictException,
      ssmIncidentsErrorInternalServerException,
      ssmIncidentsErrorResourceNotFoundException,
      ssmIncidentsErrorThrottlingException,
      ssmIncidentsErrorValidationException,
    ],
  }) as const;

const updateReplicationSetOperation = () =>
  ({
    name: "UpdateReplicationSet",
    method: "POST",
    path: "/updateReplicationSet",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 204,
    },
    requestFields: {
      payload: Schemas_UpdateReplicationSetInput.mapFields(
        FxStruct_pick(["clientToken", "arn", "actions"]),
      ),
    },
    input: Schemas_UpdateReplicationSetInput,
    output: HttpApiSchema_Empty(204),
    errors: [
      ssmIncidentsErrorAccessDeniedException,
      ssmIncidentsErrorConflictException,
      ssmIncidentsErrorInternalServerException,
      ssmIncidentsErrorResourceNotFoundException,
      ssmIncidentsErrorThrottlingException,
      ssmIncidentsErrorValidationException,
    ],
  }) as const;

const updateResponsePlanOperation = () =>
  ({
    name: "UpdateResponsePlan",
    method: "POST",
    path: "/updateResponsePlan",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 204,
    },
    requestFields: {
      payload: Schemas_UpdateResponsePlanInput.mapFields(
        FxStruct_pick([
          "clientToken",
          "displayName",
          "incidentTemplateTags",
          "incidentTemplateNotificationTargets",
          "chatChannel",
          "incidentTemplateSummary",
          "incidentTemplateImpact",
          "incidentTemplateDedupeString",
          "engagements",
          "arn",
          "actions",
          "integrations",
          "incidentTemplateTitle",
        ]),
      ),
    },
    input: Schemas_UpdateResponsePlanInput,
    output: HttpApiSchema_Empty(204),
    errors: [
      ssmIncidentsErrorAccessDeniedException,
      ssmIncidentsErrorConflictException,
      ssmIncidentsErrorInternalServerException,
      ssmIncidentsErrorResourceNotFoundException,
      ssmIncidentsErrorThrottlingException,
      ssmIncidentsErrorValidationException,
    ],
  }) as const;

const updateTimelineEventOperation = () =>
  ({
    name: "UpdateTimelineEvent",
    method: "POST",
    path: "/updateTimelineEvent",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 204,
    },
    requestFields: {
      payload: Schemas_UpdateTimelineEventInput.mapFields(
        FxStruct_pick([
          "eventReferences",
          "eventId",
          "eventData",
          "clientToken",
          "eventTime",
          "eventType",
          "incidentRecordArn",
        ]),
      ),
    },
    input: Schemas_UpdateTimelineEventInput,
    output: HttpApiSchema_Empty(204),
    errors: [
      ssmIncidentsErrorAccessDeniedException,
      ssmIncidentsErrorConflictException,
      ssmIncidentsErrorInternalServerException,
      ssmIncidentsErrorResourceNotFoundException,
      ssmIncidentsErrorThrottlingException,
      ssmIncidentsErrorValidationException,
    ],
  }) as const;

/** Retrieves details about all specified findings for an incident, including descriptive details about each finding. A finding represents a recent application environment change made by an CodeDeploy deployment or an CloudFormation stack creation or update that can be investigated as a potential cause of the incident. */
export const makeBatchGetIncidentFindings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmIncidentsService)(batchGetIncidentFindingsOperation()),
  );

/** A replication set replicates and encrypts your data to the provided Regions with the provided KMS key. */
export const makeCreateReplicationSet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmIncidentsService)(createReplicationSetOperation()),
  );

/** Creates a response plan that automates the initial response to incidents. A response plan engages contacts, starts chat channel collaboration, and initiates runbooks at the beginning of an incident. */
export const makeCreateResponsePlan = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmIncidentsService)(createResponsePlanOperation()),
  );

/** Creates a custom timeline event on the incident details page of an incident record. Incident Manager automatically creates timeline events that mark key moments during an incident. You can create custom timeline events to mark important events that Incident Manager can detect automatically. */
export const makeCreateTimelineEvent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmIncidentsService)(createTimelineEventOperation()),
  );

/** Delete an incident record from Incident Manager. Success means AWS accepted the request. */
export const makeDeleteIncidentRecord = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmIncidentsService)(deleteIncidentRecordOperation()),
  );

/** Deletes all Regions in your replication set. Deleting the replication set deletes all Incident Manager data. Success means AWS accepted the request. */
export const makeDeleteReplicationSet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmIncidentsService)(deleteReplicationSetOperation()),
  );

/** Deletes the resource policy that Resource Access Manager uses to share your Incident Manager resource. Success means AWS accepted the request. */
export const makeDeleteResourcePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmIncidentsService)(deleteResourcePolicyOperation()),
  );

/** Deletes the specified response plan. Deleting a response plan stops all linked CloudWatch alarms and EventBridge events from creating an incident with this response plan. Success means AWS accepted the request. */
export const makeDeleteResponsePlan = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmIncidentsService)(deleteResponsePlanOperation()),
  );

/** Deletes a timeline event from an incident. Success means AWS accepted the request. */
export const makeDeleteTimelineEvent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmIncidentsService)(deleteTimelineEventOperation()),
  );

/** Returns the details for the specified incident record. */
export const makeGetIncidentRecord = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmIncidentsService)(getIncidentRecordOperation()),
  );

/** Retrieve your Incident Manager replication set. */
export const makeGetReplicationSet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmIncidentsService)(getReplicationSetOperation()),
  );

/** Retrieves the resource policies attached to the specified response plan. This call returns one page. Use getResourcePoliciesPages to read subsequent pages. */
export const makeGetResourcePolicies = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmIncidentsService)(getResourcePoliciesOperation()),
  );

/** Retrieves the details of the specified response plan. */
export const makeGetResponsePlan = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmIncidentsService)(getResponsePlanOperation()),
  );

/** Retrieves a timeline event based on its ID and incident record. */
export const makeGetTimelineEvent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmIncidentsService)(getTimelineEventOperation()),
  );

/** Retrieves a list of the IDs of findings, plus their last modified times, that have been identified for a specified incident. A finding represents a recent application environment change made by an CloudFormation stack creation or update or an CodeDeploy deployment that can be investigated as a potential cause of the incident. This call returns one page. Use listIncidentFindingsPages to read subsequent pages. */
export const makeListIncidentFindings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmIncidentsService)(listIncidentFindingsOperation()),
  );

/** Lists all incident records in your account. Use this command to retrieve the Amazon Resource Name (ARN) of the incident record you want to update. This call returns one page. Use listIncidentRecordsPages to read subsequent pages. */
export const makeListIncidentRecords = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmIncidentsService)(listIncidentRecordsOperation()),
  );

/** List all related items for an incident record. This call returns one page. Use listRelatedItemsPages to read subsequent pages. */
export const makeListRelatedItems = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmIncidentsService)(listRelatedItemsOperation()),
  );

/** Lists details about the replication set configured in your account. This call returns one page. Use listReplicationSetsPages to read subsequent pages. */
export const makeListReplicationSets = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmIncidentsService)(listReplicationSetsOperation()),
  );

/** Lists all response plans in your account. This call returns one page. Use listResponsePlansPages to read subsequent pages. */
export const makeListResponsePlans = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmIncidentsService)(listResponsePlansOperation()),
  );

/** Lists the tags that are attached to the specified response plan or incident. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmIncidentsService)(listTagsForResourceOperation()),
  );

/** Lists timeline events for the specified incident record. This call returns one page. Use listTimelineEventsPages to read subsequent pages. */
export const makeListTimelineEvents = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmIncidentsService)(listTimelineEventsOperation()),
  );

/** Adds a resource policy to the specified response plan. The resource policy is used to share the response plan using Resource Access Manager (RAM). For more information about cross-account sharing, see Cross-Region and cross-account incident management. */
export const makePutResourcePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmIncidentsService)(putResourcePolicyOperation()),
  );

/** Used to start an incident from CloudWatch alarms, EventBridge events, or manually. */
export const makeStartIncident = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmIncidentsService)(startIncidentOperation()),
  );

/** Adds a tag to a response plan. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmIncidentsService)(tagResourceOperation()),
  );

/** Removes a tag from a resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmIncidentsService)(untagResourceOperation()),
  );

/** Update deletion protection to either allow or deny deletion of the final Region in a replication set. Success means AWS accepted the request. */
export const makeUpdateDeletionProtection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmIncidentsService)(updateDeletionProtectionOperation()),
  );

/** Update the details of an incident record. You can use this operation to update an incident record from the defined chat channel. For more information about using actions in chat channels, see Interacting through chat. Success means AWS accepted the request. */
export const makeUpdateIncidentRecord = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmIncidentsService)(updateIncidentRecordOperation()),
  );

/** Add or remove related items from the related items tab of an incident record. Success means AWS accepted the request. */
export const makeUpdateRelatedItems = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmIncidentsService)(updateRelatedItemsOperation()),
  );

/** Add or delete Regions from your replication set. Success means AWS accepted the request. */
export const makeUpdateReplicationSet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmIncidentsService)(updateReplicationSetOperation()),
  );

/** Updates the specified response plan. Success means AWS accepted the request. */
export const makeUpdateResponsePlan = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmIncidentsService)(updateResponsePlanOperation()),
  );

/** Updates a timeline event. You can update events of type Custom Event. Success means AWS accepted the request. */
export const makeUpdateTimelineEvent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmIncidentsService)(updateTimelineEventOperation()),
  );

/** The makeSSMIncidentsClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeSSMIncidentsClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(ssmIncidentsService);
    const bindOperationPages = aws.bindOperationPages(ssmIncidentsService);
    const getResourcePoliciesOperationDefinition =
      getResourcePoliciesOperation();
    const listIncidentFindingsOperationDefinition =
      listIncidentFindingsOperation();
    const listIncidentRecordsOperationDefinition =
      listIncidentRecordsOperation();
    const listRelatedItemsOperationDefinition = listRelatedItemsOperation();
    const listReplicationSetsOperationDefinition =
      listReplicationSetsOperation();
    const listResponsePlansOperationDefinition = listResponsePlansOperation();
    const listTimelineEventsOperationDefinition = listTimelineEventsOperation();
    return {
      /** Retrieves details about all specified findings for an incident, including descriptive details about each finding. A finding represents a recent application environment change made by an CodeDeploy deployment or an CloudFormation stack creation or update that can be investigated as a potential cause of the incident. */
      batchGetIncidentFindings: bindOperation(
        batchGetIncidentFindingsOperation(),
      ),
      /** A replication set replicates and encrypts your data to the provided Regions with the provided KMS key. */
      createReplicationSet: bindOperation(createReplicationSetOperation()),
      /** Creates a response plan that automates the initial response to incidents. A response plan engages contacts, starts chat channel collaboration, and initiates runbooks at the beginning of an incident. */
      createResponsePlan: bindOperation(createResponsePlanOperation()),
      /** Creates a custom timeline event on the incident details page of an incident record. Incident Manager automatically creates timeline events that mark key moments during an incident. You can create custom timeline events to mark important events that Incident Manager can detect automatically. */
      createTimelineEvent: bindOperation(createTimelineEventOperation()),
      /** Delete an incident record from Incident Manager. Success means AWS accepted the request. */
      deleteIncidentRecord: bindOperation(deleteIncidentRecordOperation()),
      /** Deletes all Regions in your replication set. Deleting the replication set deletes all Incident Manager data. Success means AWS accepted the request. */
      deleteReplicationSet: bindOperation(deleteReplicationSetOperation()),
      /** Deletes the resource policy that Resource Access Manager uses to share your Incident Manager resource. Success means AWS accepted the request. */
      deleteResourcePolicy: bindOperation(deleteResourcePolicyOperation()),
      /** Deletes the specified response plan. Deleting a response plan stops all linked CloudWatch alarms and EventBridge events from creating an incident with this response plan. Success means AWS accepted the request. */
      deleteResponsePlan: bindOperation(deleteResponsePlanOperation()),
      /** Deletes a timeline event from an incident. Success means AWS accepted the request. */
      deleteTimelineEvent: bindOperation(deleteTimelineEventOperation()),
      /** Returns the details for the specified incident record. */
      getIncidentRecord: bindOperation(getIncidentRecordOperation()),
      /** Retrieve your Incident Manager replication set. */
      getReplicationSet: bindOperation(getReplicationSetOperation()),
      /** Retrieves the resource policies attached to the specified response plan. This call returns one page. Use getResourcePoliciesPages to read subsequent pages. */
      getResourcePolicies: bindOperation(
        getResourcePoliciesOperationDefinition,
      ),
      /** Retrieves the details of the specified response plan. */
      getResponsePlan: bindOperation(getResponsePlanOperation()),
      /** Retrieves a timeline event based on its ID and incident record. */
      getTimelineEvent: bindOperation(getTimelineEventOperation()),
      /** Retrieves a list of the IDs of findings, plus their last modified times, that have been identified for a specified incident. A finding represents a recent application environment change made by an CloudFormation stack creation or update or an CodeDeploy deployment that can be investigated as a potential cause of the incident. This call returns one page. Use listIncidentFindingsPages to read subsequent pages. */
      listIncidentFindings: bindOperation(
        listIncidentFindingsOperationDefinition,
      ),
      /** Lists all incident records in your account. Use this command to retrieve the Amazon Resource Name (ARN) of the incident record you want to update. This call returns one page. Use listIncidentRecordsPages to read subsequent pages. */
      listIncidentRecords: bindOperation(
        listIncidentRecordsOperationDefinition,
      ),
      /** List all related items for an incident record. This call returns one page. Use listRelatedItemsPages to read subsequent pages. */
      listRelatedItems: bindOperation(listRelatedItemsOperationDefinition),
      /** Lists details about the replication set configured in your account. This call returns one page. Use listReplicationSetsPages to read subsequent pages. */
      listReplicationSets: bindOperation(
        listReplicationSetsOperationDefinition,
      ),
      /** Lists all response plans in your account. This call returns one page. Use listResponsePlansPages to read subsequent pages. */
      listResponsePlans: bindOperation(listResponsePlansOperationDefinition),
      /** Lists the tags that are attached to the specified response plan or incident. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Lists timeline events for the specified incident record. This call returns one page. Use listTimelineEventsPages to read subsequent pages. */
      listTimelineEvents: bindOperation(listTimelineEventsOperationDefinition),
      /** Adds a resource policy to the specified response plan. The resource policy is used to share the response plan using Resource Access Manager (RAM). For more information about cross-account sharing, see Cross-Region and cross-account incident management. */
      putResourcePolicy: bindOperation(putResourcePolicyOperation()),
      /** Used to start an incident from CloudWatch alarms, EventBridge events, or manually. */
      startIncident: bindOperation(startIncidentOperation()),
      /** Adds a tag to a response plan. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes a tag from a resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Update deletion protection to either allow or deny deletion of the final Region in a replication set. Success means AWS accepted the request. */
      updateDeletionProtection: bindOperation(
        updateDeletionProtectionOperation(),
      ),
      /** Update the details of an incident record. You can use this operation to update an incident record from the defined chat channel. For more information about using actions in chat channels, see Interacting through chat. Success means AWS accepted the request. */
      updateIncidentRecord: bindOperation(updateIncidentRecordOperation()),
      /** Add or remove related items from the related items tab of an incident record. Success means AWS accepted the request. */
      updateRelatedItems: bindOperation(updateRelatedItemsOperation()),
      /** Add or delete Regions from your replication set. Success means AWS accepted the request. */
      updateReplicationSet: bindOperation(updateReplicationSetOperation()),
      /** Updates the specified response plan. Success means AWS accepted the request. */
      updateResponsePlan: bindOperation(updateResponsePlanOperation()),
      /** Updates a timeline event. You can update events of type Custom Event. Success means AWS accepted the request. */
      updateTimelineEvent: bindOperation(updateTimelineEventOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getResourcePoliciesPages: bindOperationPages(
        getResourcePoliciesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listIncidentFindingsPages: bindOperationPages(
        listIncidentFindingsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listIncidentRecordsPages: bindOperationPages(
        listIncidentRecordsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRelatedItemsPages: bindOperationPages(
        listRelatedItemsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listReplicationSetsPages: bindOperationPages(
        listReplicationSetsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listResponsePlansPages: bindOperationPages(
        listResponsePlansOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTimelineEventsPages: bindOperationPages(
        listTimelineEventsOperationDefinition,
      ),
    };
  },
);
