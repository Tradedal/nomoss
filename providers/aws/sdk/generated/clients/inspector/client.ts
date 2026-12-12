import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  AddAttributesToFindingsRequest as Schemas_AddAttributesToFindingsRequest,
  AddAttributesToFindingsResponse as Schemas_AddAttributesToFindingsResponse,
  AgentsAlreadyRunningAssessmentException as Schemas_AgentsAlreadyRunningAssessmentException,
  AssessmentRunInProgressException as Schemas_AssessmentRunInProgressException,
  CreateAssessmentTargetRequest as Schemas_CreateAssessmentTargetRequest,
  CreateAssessmentTargetResponse as Schemas_CreateAssessmentTargetResponse,
  CreateAssessmentTemplateRequest as Schemas_CreateAssessmentTemplateRequest,
  CreateAssessmentTemplateResponse as Schemas_CreateAssessmentTemplateResponse,
  CreateExclusionsPreviewRequest as Schemas_CreateExclusionsPreviewRequest,
  CreateExclusionsPreviewResponse as Schemas_CreateExclusionsPreviewResponse,
  CreateResourceGroupRequest as Schemas_CreateResourceGroupRequest,
  CreateResourceGroupResponse as Schemas_CreateResourceGroupResponse,
  DeleteAssessmentRunRequest as Schemas_DeleteAssessmentRunRequest,
  DeleteAssessmentTargetRequest as Schemas_DeleteAssessmentTargetRequest,
  DeleteAssessmentTemplateRequest as Schemas_DeleteAssessmentTemplateRequest,
  DescribeAssessmentRunsRequest as Schemas_DescribeAssessmentRunsRequest,
  DescribeAssessmentRunsResponse as Schemas_DescribeAssessmentRunsResponse,
  DescribeAssessmentTargetsRequest as Schemas_DescribeAssessmentTargetsRequest,
  DescribeAssessmentTargetsResponse as Schemas_DescribeAssessmentTargetsResponse,
  DescribeAssessmentTemplatesRequest as Schemas_DescribeAssessmentTemplatesRequest,
  DescribeAssessmentTemplatesResponse as Schemas_DescribeAssessmentTemplatesResponse,
  DescribeCrossAccountAccessRoleResponse as Schemas_DescribeCrossAccountAccessRoleResponse,
  DescribeExclusionsRequest as Schemas_DescribeExclusionsRequest,
  DescribeExclusionsResponse as Schemas_DescribeExclusionsResponse,
  DescribeFindingsRequest as Schemas_DescribeFindingsRequest,
  DescribeFindingsResponse as Schemas_DescribeFindingsResponse,
  DescribeResourceGroupsRequest as Schemas_DescribeResourceGroupsRequest,
  DescribeResourceGroupsResponse as Schemas_DescribeResourceGroupsResponse,
  DescribeRulesPackagesRequest as Schemas_DescribeRulesPackagesRequest,
  DescribeRulesPackagesResponse as Schemas_DescribeRulesPackagesResponse,
  GetAssessmentReportRequest as Schemas_GetAssessmentReportRequest,
  GetAssessmentReportResponse as Schemas_GetAssessmentReportResponse,
  GetExclusionsPreviewRequest as Schemas_GetExclusionsPreviewRequest,
  GetExclusionsPreviewResponse as Schemas_GetExclusionsPreviewResponse,
  GetTelemetryMetadataRequest as Schemas_GetTelemetryMetadataRequest,
  GetTelemetryMetadataResponse as Schemas_GetTelemetryMetadataResponse,
  InternalException as Schemas_InternalException,
  InvalidCrossAccountRoleException as Schemas_InvalidCrossAccountRoleException,
  InvalidInputException as Schemas_InvalidInputException,
  LimitExceededException as Schemas_LimitExceededException,
  ListAssessmentRunAgentsRequest as Schemas_ListAssessmentRunAgentsRequest,
  ListAssessmentRunAgentsResponse as Schemas_ListAssessmentRunAgentsResponse,
  ListAssessmentRunsRequest as Schemas_ListAssessmentRunsRequest,
  ListAssessmentRunsResponse as Schemas_ListAssessmentRunsResponse,
  ListAssessmentTargetsRequest as Schemas_ListAssessmentTargetsRequest,
  ListAssessmentTargetsResponse as Schemas_ListAssessmentTargetsResponse,
  ListAssessmentTemplatesRequest as Schemas_ListAssessmentTemplatesRequest,
  ListAssessmentTemplatesResponse as Schemas_ListAssessmentTemplatesResponse,
  ListEventSubscriptionsRequest as Schemas_ListEventSubscriptionsRequest,
  ListEventSubscriptionsResponse as Schemas_ListEventSubscriptionsResponse,
  ListExclusionsRequest as Schemas_ListExclusionsRequest,
  ListExclusionsResponse as Schemas_ListExclusionsResponse,
  ListFindingsRequest as Schemas_ListFindingsRequest,
  ListFindingsResponse as Schemas_ListFindingsResponse,
  ListRulesPackagesRequest as Schemas_ListRulesPackagesRequest,
  ListRulesPackagesResponse as Schemas_ListRulesPackagesResponse,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponse as Schemas_ListTagsForResourceResponse,
  NoSuchEntityException as Schemas_NoSuchEntityException,
  PreviewAgentsRequest as Schemas_PreviewAgentsRequest,
  PreviewAgentsResponse as Schemas_PreviewAgentsResponse,
  PreviewGenerationInProgressException as Schemas_PreviewGenerationInProgressException,
  RegisterCrossAccountAccessRoleRequest as Schemas_RegisterCrossAccountAccessRoleRequest,
  RemoveAttributesFromFindingsRequest as Schemas_RemoveAttributesFromFindingsRequest,
  RemoveAttributesFromFindingsResponse as Schemas_RemoveAttributesFromFindingsResponse,
  ServiceTemporarilyUnavailableException as Schemas_ServiceTemporarilyUnavailableException,
  SetTagsForResourceRequest as Schemas_SetTagsForResourceRequest,
  StartAssessmentRunRequest as Schemas_StartAssessmentRunRequest,
  StartAssessmentRunResponse as Schemas_StartAssessmentRunResponse,
  StopAssessmentRunRequest as Schemas_StopAssessmentRunRequest,
  SubscribeToEventRequest as Schemas_SubscribeToEventRequest,
  Unit as Schemas_Unit,
  UnsubscribeFromEventRequest as Schemas_UnsubscribeFromEventRequest,
  UnsupportedFeatureException as Schemas_UnsupportedFeatureException,
  UpdateAssessmentTargetRequest as Schemas_UpdateAssessmentTargetRequest,
} from "./schemas.js";

export const inspectorService: AwsServiceDefinition = {
  service: "com.amazonaws.inspector#InspectorService",
  version: "2016-02-16",
  protocol: "awsJson1_1",
  signingName: "inspector",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://inspector.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://inspector.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://inspector.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://inspector.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://inspector.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://inspector.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://inspector-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://inspector-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://inspector-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://inspector-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://inspector-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://inspector-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://inspector.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://inspector.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://inspector.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://inspector.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://inspector.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://inspector.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://inspector-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://inspector-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://inspector-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://inspector-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://inspector-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://inspector-fips.{region}.api.amazonwebservices.eu",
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

const inspectorErrorInvalidInputException = {
  name: "InvalidInputException",
  retryable: null,
  schema: Schemas_InvalidInputException,
};

const inspectorErrorNoSuchEntityException = {
  name: "NoSuchEntityException",
  retryable: null,
  schema: Schemas_NoSuchEntityException,
};

const inspectorErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const inspectorErrorInternalException = {
  name: "InternalException",
  retryable: null,
  schema: Schemas_InternalException,
};

const inspectorErrorServiceTemporarilyUnavailableException = {
  name: "ServiceTemporarilyUnavailableException",
  retryable: null,
  schema: Schemas_ServiceTemporarilyUnavailableException,
};

const inspectorErrorInvalidCrossAccountRoleException = {
  name: "InvalidCrossAccountRoleException",
  retryable: null,
  schema: Schemas_InvalidCrossAccountRoleException,
};

const inspectorErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: Schemas_LimitExceededException,
};

const inspectorErrorPreviewGenerationInProgressException = {
  name: "PreviewGenerationInProgressException",
  retryable: null,
  schema: Schemas_PreviewGenerationInProgressException,
};

const inspectorErrorAssessmentRunInProgressException = {
  name: "AssessmentRunInProgressException",
  retryable: null,
  schema: Schemas_AssessmentRunInProgressException,
};

const inspectorErrorUnsupportedFeatureException = {
  name: "UnsupportedFeatureException",
  retryable: null,
  schema: Schemas_UnsupportedFeatureException,
};

const inspectorErrorAgentsAlreadyRunningAssessmentException = {
  name: "AgentsAlreadyRunningAssessmentException",
  retryable: null,
  schema: Schemas_AgentsAlreadyRunningAssessmentException,
};

const addAttributesToFindingsOperation = () =>
  ({
    name: "AddAttributesToFindings",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "InspectorService.AddAttributesToFindings",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_AddAttributesToFindingsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_AddAttributesToFindingsRequest,
    output: Schemas_AddAttributesToFindingsResponse,
    errors: [
      inspectorErrorInvalidInputException,
      inspectorErrorNoSuchEntityException,
      inspectorErrorAccessDeniedException,
      inspectorErrorInternalException,
      inspectorErrorServiceTemporarilyUnavailableException,
    ],
  }) as const;

const createAssessmentTargetOperation = () =>
  ({
    name: "CreateAssessmentTarget",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "InspectorService.CreateAssessmentTarget",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateAssessmentTargetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateAssessmentTargetRequest,
    output: Schemas_CreateAssessmentTargetResponse,
    errors: [
      inspectorErrorInvalidCrossAccountRoleException,
      inspectorErrorInvalidInputException,
      inspectorErrorLimitExceededException,
      inspectorErrorNoSuchEntityException,
      inspectorErrorAccessDeniedException,
      inspectorErrorInternalException,
      inspectorErrorServiceTemporarilyUnavailableException,
    ],
  }) as const;

const createAssessmentTemplateOperation = () =>
  ({
    name: "CreateAssessmentTemplate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "InspectorService.CreateAssessmentTemplate",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateAssessmentTemplateRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateAssessmentTemplateRequest,
    output: Schemas_CreateAssessmentTemplateResponse,
    errors: [
      inspectorErrorInvalidInputException,
      inspectorErrorLimitExceededException,
      inspectorErrorNoSuchEntityException,
      inspectorErrorAccessDeniedException,
      inspectorErrorInternalException,
      inspectorErrorServiceTemporarilyUnavailableException,
    ],
  }) as const;

const createExclusionsPreviewOperation = () =>
  ({
    name: "CreateExclusionsPreview",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "InspectorService.CreateExclusionsPreview",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateExclusionsPreviewRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateExclusionsPreviewRequest,
    output: Schemas_CreateExclusionsPreviewResponse,
    errors: [
      inspectorErrorInvalidInputException,
      inspectorErrorNoSuchEntityException,
      inspectorErrorPreviewGenerationInProgressException,
      inspectorErrorAccessDeniedException,
      inspectorErrorInternalException,
      inspectorErrorServiceTemporarilyUnavailableException,
    ],
  }) as const;

const createResourceGroupOperation = () =>
  ({
    name: "CreateResourceGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "InspectorService.CreateResourceGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateResourceGroupRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateResourceGroupRequest,
    output: Schemas_CreateResourceGroupResponse,
    errors: [
      inspectorErrorInvalidInputException,
      inspectorErrorLimitExceededException,
      inspectorErrorAccessDeniedException,
      inspectorErrorInternalException,
      inspectorErrorServiceTemporarilyUnavailableException,
    ],
  }) as const;

const deleteAssessmentRunOperation = () =>
  ({
    name: "DeleteAssessmentRun",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "InspectorService.DeleteAssessmentRun",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteAssessmentRunRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteAssessmentRunRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      inspectorErrorAssessmentRunInProgressException,
      inspectorErrorInvalidInputException,
      inspectorErrorNoSuchEntityException,
      inspectorErrorAccessDeniedException,
      inspectorErrorInternalException,
      inspectorErrorServiceTemporarilyUnavailableException,
    ],
  }) as const;

const deleteAssessmentTargetOperation = () =>
  ({
    name: "DeleteAssessmentTarget",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "InspectorService.DeleteAssessmentTarget",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteAssessmentTargetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteAssessmentTargetRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      inspectorErrorAssessmentRunInProgressException,
      inspectorErrorInvalidInputException,
      inspectorErrorNoSuchEntityException,
      inspectorErrorAccessDeniedException,
      inspectorErrorInternalException,
      inspectorErrorServiceTemporarilyUnavailableException,
    ],
  }) as const;

const deleteAssessmentTemplateOperation = () =>
  ({
    name: "DeleteAssessmentTemplate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "InspectorService.DeleteAssessmentTemplate",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteAssessmentTemplateRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteAssessmentTemplateRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      inspectorErrorAssessmentRunInProgressException,
      inspectorErrorInvalidInputException,
      inspectorErrorNoSuchEntityException,
      inspectorErrorAccessDeniedException,
      inspectorErrorInternalException,
      inspectorErrorServiceTemporarilyUnavailableException,
    ],
  }) as const;

const describeAssessmentRunsOperation = () =>
  ({
    name: "DescribeAssessmentRuns",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "InspectorService.DescribeAssessmentRuns",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeAssessmentRunsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeAssessmentRunsRequest,
    output: Schemas_DescribeAssessmentRunsResponse,
    errors: [
      inspectorErrorInvalidInputException,
      inspectorErrorInternalException,
    ],
  }) as const;

const describeAssessmentTargetsOperation = () =>
  ({
    name: "DescribeAssessmentTargets",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "InspectorService.DescribeAssessmentTargets",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeAssessmentTargetsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeAssessmentTargetsRequest,
    output: Schemas_DescribeAssessmentTargetsResponse,
    errors: [
      inspectorErrorInvalidInputException,
      inspectorErrorInternalException,
    ],
  }) as const;

const describeAssessmentTemplatesOperation = () =>
  ({
    name: "DescribeAssessmentTemplates",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "InspectorService.DescribeAssessmentTemplates",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeAssessmentTemplatesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeAssessmentTemplatesRequest,
    output: Schemas_DescribeAssessmentTemplatesResponse,
    errors: [
      inspectorErrorInvalidInputException,
      inspectorErrorInternalException,
    ],
  }) as const;

const describeCrossAccountAccessRoleOperation = () =>
  ({
    name: "DescribeCrossAccountAccessRole",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "InspectorService.DescribeCrossAccountAccessRole",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_Unit.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_Unit,
    output: Schemas_DescribeCrossAccountAccessRoleResponse,
    errors: [inspectorErrorInternalException],
  }) as const;

const describeExclusionsOperation = () =>
  ({
    name: "DescribeExclusions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "InspectorService.DescribeExclusions",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeExclusionsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeExclusionsRequest,
    output: Schemas_DescribeExclusionsResponse,
    errors: [
      inspectorErrorInvalidInputException,
      inspectorErrorInternalException,
    ],
  }) as const;

const describeFindingsOperation = () =>
  ({
    name: "DescribeFindings",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "InspectorService.DescribeFindings",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeFindingsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeFindingsRequest,
    output: Schemas_DescribeFindingsResponse,
    errors: [
      inspectorErrorInvalidInputException,
      inspectorErrorInternalException,
    ],
  }) as const;

const describeResourceGroupsOperation = () =>
  ({
    name: "DescribeResourceGroups",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "InspectorService.DescribeResourceGroups",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeResourceGroupsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeResourceGroupsRequest,
    output: Schemas_DescribeResourceGroupsResponse,
    errors: [
      inspectorErrorInvalidInputException,
      inspectorErrorInternalException,
    ],
  }) as const;

const describeRulesPackagesOperation = () =>
  ({
    name: "DescribeRulesPackages",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "InspectorService.DescribeRulesPackages",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeRulesPackagesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeRulesPackagesRequest,
    output: Schemas_DescribeRulesPackagesResponse,
    errors: [
      inspectorErrorInvalidInputException,
      inspectorErrorInternalException,
    ],
  }) as const;

const getAssessmentReportOperation = () =>
  ({
    name: "GetAssessmentReport",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "InspectorService.GetAssessmentReport",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetAssessmentReportRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetAssessmentReportRequest,
    output: Schemas_GetAssessmentReportResponse,
    errors: [
      inspectorErrorAssessmentRunInProgressException,
      inspectorErrorInvalidInputException,
      inspectorErrorNoSuchEntityException,
      inspectorErrorUnsupportedFeatureException,
      inspectorErrorAccessDeniedException,
      inspectorErrorInternalException,
      inspectorErrorServiceTemporarilyUnavailableException,
    ],
  }) as const;

const getExclusionsPreviewOperation = () =>
  ({
    name: "GetExclusionsPreview",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "InspectorService.GetExclusionsPreview",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_GetExclusionsPreviewRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetExclusionsPreviewRequest,
    output: Schemas_GetExclusionsPreviewResponse,
    errors: [
      inspectorErrorInvalidInputException,
      inspectorErrorNoSuchEntityException,
      inspectorErrorAccessDeniedException,
      inspectorErrorInternalException,
    ],
  }) as const;

const getTelemetryMetadataOperation = () =>
  ({
    name: "GetTelemetryMetadata",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "InspectorService.GetTelemetryMetadata",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetTelemetryMetadataRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetTelemetryMetadataRequest,
    output: Schemas_GetTelemetryMetadataResponse,
    errors: [
      inspectorErrorInvalidInputException,
      inspectorErrorNoSuchEntityException,
      inspectorErrorAccessDeniedException,
      inspectorErrorInternalException,
    ],
  }) as const;

const listAssessmentRunAgentsOperation = () =>
  ({
    name: "ListAssessmentRunAgents",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "InspectorService.ListAssessmentRunAgents",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListAssessmentRunAgentsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListAssessmentRunAgentsRequest,
    output: Schemas_ListAssessmentRunAgentsResponse,
    errors: [
      inspectorErrorInvalidInputException,
      inspectorErrorNoSuchEntityException,
      inspectorErrorAccessDeniedException,
      inspectorErrorInternalException,
    ],
  }) as const;

const listAssessmentRunsOperation = () =>
  ({
    name: "ListAssessmentRuns",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "InspectorService.ListAssessmentRuns",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListAssessmentRunsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListAssessmentRunsRequest,
    output: Schemas_ListAssessmentRunsResponse,
    errors: [
      inspectorErrorInvalidInputException,
      inspectorErrorNoSuchEntityException,
      inspectorErrorAccessDeniedException,
      inspectorErrorInternalException,
    ],
  }) as const;

const listAssessmentTargetsOperation = () =>
  ({
    name: "ListAssessmentTargets",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "InspectorService.ListAssessmentTargets",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListAssessmentTargetsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListAssessmentTargetsRequest,
    output: Schemas_ListAssessmentTargetsResponse,
    errors: [
      inspectorErrorInvalidInputException,
      inspectorErrorAccessDeniedException,
      inspectorErrorInternalException,
    ],
  }) as const;

const listAssessmentTemplatesOperation = () =>
  ({
    name: "ListAssessmentTemplates",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "InspectorService.ListAssessmentTemplates",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListAssessmentTemplatesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListAssessmentTemplatesRequest,
    output: Schemas_ListAssessmentTemplatesResponse,
    errors: [
      inspectorErrorInvalidInputException,
      inspectorErrorNoSuchEntityException,
      inspectorErrorAccessDeniedException,
      inspectorErrorInternalException,
    ],
  }) as const;

const listEventSubscriptionsOperation = () =>
  ({
    name: "ListEventSubscriptions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "InspectorService.ListEventSubscriptions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListEventSubscriptionsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListEventSubscriptionsRequest,
    output: Schemas_ListEventSubscriptionsResponse,
    errors: [
      inspectorErrorInvalidInputException,
      inspectorErrorNoSuchEntityException,
      inspectorErrorAccessDeniedException,
      inspectorErrorInternalException,
    ],
  }) as const;

const listExclusionsOperation = () =>
  ({
    name: "ListExclusions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "InspectorService.ListExclusions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListExclusionsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListExclusionsRequest,
    output: Schemas_ListExclusionsResponse,
    errors: [
      inspectorErrorInvalidInputException,
      inspectorErrorNoSuchEntityException,
      inspectorErrorAccessDeniedException,
      inspectorErrorInternalException,
    ],
  }) as const;

const listFindingsOperation = () =>
  ({
    name: "ListFindings",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "InspectorService.ListFindings",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListFindingsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListFindingsRequest,
    output: Schemas_ListFindingsResponse,
    errors: [
      inspectorErrorInvalidInputException,
      inspectorErrorNoSuchEntityException,
      inspectorErrorAccessDeniedException,
      inspectorErrorInternalException,
    ],
  }) as const;

const listRulesPackagesOperation = () =>
  ({
    name: "ListRulesPackages",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "InspectorService.ListRulesPackages",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListRulesPackagesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListRulesPackagesRequest,
    output: Schemas_ListRulesPackagesResponse,
    errors: [
      inspectorErrorInvalidInputException,
      inspectorErrorAccessDeniedException,
      inspectorErrorInternalException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "InspectorService.ListTagsForResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ListTagsForResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponse,
    errors: [
      inspectorErrorInvalidInputException,
      inspectorErrorNoSuchEntityException,
      inspectorErrorAccessDeniedException,
      inspectorErrorInternalException,
    ],
  }) as const;

const previewAgentsOperation = () =>
  ({
    name: "PreviewAgents",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "InspectorService.PreviewAgents",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_PreviewAgentsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_PreviewAgentsRequest,
    output: Schemas_PreviewAgentsResponse,
    errors: [
      inspectorErrorInvalidCrossAccountRoleException,
      inspectorErrorInvalidInputException,
      inspectorErrorNoSuchEntityException,
      inspectorErrorAccessDeniedException,
      inspectorErrorInternalException,
    ],
  }) as const;

const registerCrossAccountAccessRoleOperation = () =>
  ({
    name: "RegisterCrossAccountAccessRole",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "InspectorService.RegisterCrossAccountAccessRole",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_RegisterCrossAccountAccessRoleRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_RegisterCrossAccountAccessRoleRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      inspectorErrorInvalidCrossAccountRoleException,
      inspectorErrorInvalidInputException,
      inspectorErrorAccessDeniedException,
      inspectorErrorInternalException,
      inspectorErrorServiceTemporarilyUnavailableException,
    ],
  }) as const;

const removeAttributesFromFindingsOperation = () =>
  ({
    name: "RemoveAttributesFromFindings",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "InspectorService.RemoveAttributesFromFindings",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_RemoveAttributesFromFindingsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_RemoveAttributesFromFindingsRequest,
    output: Schemas_RemoveAttributesFromFindingsResponse,
    errors: [
      inspectorErrorInvalidInputException,
      inspectorErrorNoSuchEntityException,
      inspectorErrorAccessDeniedException,
      inspectorErrorInternalException,
      inspectorErrorServiceTemporarilyUnavailableException,
    ],
  }) as const;

const setTagsForResourceOperation = () =>
  ({
    name: "SetTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "InspectorService.SetTagsForResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_SetTagsForResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_SetTagsForResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      inspectorErrorInvalidInputException,
      inspectorErrorNoSuchEntityException,
      inspectorErrorAccessDeniedException,
      inspectorErrorInternalException,
      inspectorErrorServiceTemporarilyUnavailableException,
    ],
  }) as const;

const startAssessmentRunOperation = () =>
  ({
    name: "StartAssessmentRun",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "InspectorService.StartAssessmentRun",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StartAssessmentRunRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartAssessmentRunRequest,
    output: Schemas_StartAssessmentRunResponse,
    errors: [
      inspectorErrorAgentsAlreadyRunningAssessmentException,
      inspectorErrorInvalidCrossAccountRoleException,
      inspectorErrorInvalidInputException,
      inspectorErrorLimitExceededException,
      inspectorErrorNoSuchEntityException,
      inspectorErrorAccessDeniedException,
      inspectorErrorInternalException,
      inspectorErrorServiceTemporarilyUnavailableException,
    ],
  }) as const;

const stopAssessmentRunOperation = () =>
  ({
    name: "StopAssessmentRun",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "InspectorService.StopAssessmentRun",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StopAssessmentRunRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StopAssessmentRunRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      inspectorErrorInvalidInputException,
      inspectorErrorNoSuchEntityException,
      inspectorErrorAccessDeniedException,
      inspectorErrorInternalException,
      inspectorErrorServiceTemporarilyUnavailableException,
    ],
  }) as const;

const subscribeToEventOperation = () =>
  ({
    name: "SubscribeToEvent",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "InspectorService.SubscribeToEvent",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_SubscribeToEventRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_SubscribeToEventRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      inspectorErrorInvalidInputException,
      inspectorErrorLimitExceededException,
      inspectorErrorNoSuchEntityException,
      inspectorErrorAccessDeniedException,
      inspectorErrorInternalException,
      inspectorErrorServiceTemporarilyUnavailableException,
    ],
  }) as const;

const unsubscribeFromEventOperation = () =>
  ({
    name: "UnsubscribeFromEvent",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "InspectorService.UnsubscribeFromEvent",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UnsubscribeFromEventRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UnsubscribeFromEventRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      inspectorErrorInvalidInputException,
      inspectorErrorNoSuchEntityException,
      inspectorErrorAccessDeniedException,
      inspectorErrorInternalException,
      inspectorErrorServiceTemporarilyUnavailableException,
    ],
  }) as const;

const updateAssessmentTargetOperation = () =>
  ({
    name: "UpdateAssessmentTarget",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "InspectorService.UpdateAssessmentTarget",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateAssessmentTargetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateAssessmentTargetRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      inspectorErrorInvalidInputException,
      inspectorErrorNoSuchEntityException,
      inspectorErrorAccessDeniedException,
      inspectorErrorInternalException,
      inspectorErrorServiceTemporarilyUnavailableException,
    ],
  }) as const;

/** Assigns attributes (key and value pairs) to the findings that are specified by the ARNs of the findings. */
export const makeAddAttributesToFindings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspectorService)(addAttributesToFindingsOperation()),
  );

/** Creates a new assessment target using the ARN of the resource group that is generated by CreateResourceGroup. If resourceGroupArn is not specified, all EC2 instances in the current AWS account and region are included in the assessment target. If the service-linked role isn’t already registered, this action also creates and registers a service-linked role to grant Amazon Inspector access to AWS Services needed to perform security assessments. You can create up to 50 assessment targets per AWS account. You can run up to 500 concurrent agents per AWS account. For more information, see Amazon Inspector Assessment Targets. */
export const makeCreateAssessmentTarget = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspectorService)(createAssessmentTargetOperation()),
  );

/** Creates an assessment template for the assessment target that is specified by the ARN of the assessment target. If the service-linked role isn’t already registered, this action also creates and registers a service-linked role to grant Amazon Inspector access to AWS Services needed to perform security assessments. */
export const makeCreateAssessmentTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspectorService)(createAssessmentTemplateOperation()),
  );

/** Starts the generation of an exclusions preview for the specified assessment template. The exclusions preview lists the potential exclusions (ExclusionPreview) that Inspector can detect before it runs the assessment. */
export const makeCreateExclusionsPreview = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspectorService)(createExclusionsPreviewOperation()),
  );

/** Creates a resource group using the specified set of tags (key and value pairs) that are used to select the EC2 instances to be included in an Amazon Inspector assessment target. The created resource group is then used to create an Amazon Inspector assessment target. For more information, see CreateAssessmentTarget. */
export const makeCreateResourceGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspectorService)(createResourceGroupOperation()),
  );

/** Deletes the assessment run that is specified by the ARN of the assessment run. Success means AWS accepted the request. */
export const makeDeleteAssessmentRun = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspectorService)(deleteAssessmentRunOperation()),
  );

/** Deletes the assessment target that is specified by the ARN of the assessment target. Success means AWS accepted the request. */
export const makeDeleteAssessmentTarget = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspectorService)(deleteAssessmentTargetOperation()),
  );

/** Deletes the assessment template that is specified by the ARN of the assessment template. Success means AWS accepted the request. */
export const makeDeleteAssessmentTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspectorService)(deleteAssessmentTemplateOperation()),
  );

/** Describes the assessment runs that are specified by the ARNs of the assessment runs. */
export const makeDescribeAssessmentRuns = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspectorService)(describeAssessmentRunsOperation()),
  );

/** Describes the assessment targets that are specified by the ARNs of the assessment targets. */
export const makeDescribeAssessmentTargets = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspectorService)(describeAssessmentTargetsOperation()),
  );

/** Describes the assessment templates that are specified by the ARNs of the assessment templates. */
export const makeDescribeAssessmentTemplates = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspectorService)(describeAssessmentTemplatesOperation()),
  );

/** Describes the IAM role that enables Amazon Inspector to access your AWS account. */
export const makeDescribeCrossAccountAccessRole = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspectorService)(
      describeCrossAccountAccessRoleOperation(),
    ),
  );

/** Describes the exclusions that are specified by the exclusions' ARNs. */
export const makeDescribeExclusions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspectorService)(describeExclusionsOperation()),
  );

/** Describes the findings that are specified by the ARNs of the findings. */
export const makeDescribeFindings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspectorService)(describeFindingsOperation()),
  );

/** Describes the resource groups that are specified by the ARNs of the resource groups. */
export const makeDescribeResourceGroups = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspectorService)(describeResourceGroupsOperation()),
  );

/** Describes the rules packages that are specified by the ARNs of the rules packages. */
export const makeDescribeRulesPackages = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspectorService)(describeRulesPackagesOperation()),
  );

/** Produces an assessment report that includes detailed and comprehensive results of a specified assessment run. */
export const makeGetAssessmentReport = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspectorService)(getAssessmentReportOperation()),
  );

/** Retrieves the exclusions preview (a list of ExclusionPreview objects) specified by the preview token. You can obtain the preview token by running the CreateExclusionsPreview API. This call returns one page. Use getExclusionsPreviewPages to read subsequent pages. */
export const makeGetExclusionsPreview = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspectorService)(getExclusionsPreviewOperation()),
  );

/** Information about the data that is collected for the specified assessment run. */
export const makeGetTelemetryMetadata = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspectorService)(getTelemetryMetadataOperation()),
  );

/** Lists the agents of the assessment runs that are specified by the ARNs of the assessment runs. This call returns one page. Use listAssessmentRunAgentsPages to read subsequent pages. */
export const makeListAssessmentRunAgents = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspectorService)(listAssessmentRunAgentsOperation()),
  );

/** Lists the assessment runs that correspond to the assessment templates that are specified by the ARNs of the assessment templates. This call returns one page. Use listAssessmentRunsPages to read subsequent pages. */
export const makeListAssessmentRuns = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspectorService)(listAssessmentRunsOperation()),
  );

/** Lists the ARNs of the assessment targets within this AWS account. For more information about assessment targets, see Amazon Inspector Assessment Targets. This call returns one page. Use listAssessmentTargetsPages to read subsequent pages. */
export const makeListAssessmentTargets = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspectorService)(listAssessmentTargetsOperation()),
  );

/** Lists the assessment templates that correspond to the assessment targets that are specified by the ARNs of the assessment targets. This call returns one page. Use listAssessmentTemplatesPages to read subsequent pages. */
export const makeListAssessmentTemplates = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspectorService)(listAssessmentTemplatesOperation()),
  );

/** Lists all the event subscriptions for the assessment template that is specified by the ARN of the assessment template. For more information, see SubscribeToEvent and UnsubscribeFromEvent. This call returns one page. Use listEventSubscriptionsPages to read subsequent pages. */
export const makeListEventSubscriptions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspectorService)(listEventSubscriptionsOperation()),
  );

/** List exclusions that are generated by the assessment run. This call returns one page. Use listExclusionsPages to read subsequent pages. */
export const makeListExclusions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspectorService)(listExclusionsOperation()),
  );

/** Lists findings that are generated by the assessment runs that are specified by the ARNs of the assessment runs. This call returns one page. Use listFindingsPages to read subsequent pages. */
export const makeListFindings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspectorService)(listFindingsOperation()),
  );

/** Lists all available Amazon Inspector rules packages. This call returns one page. Use listRulesPackagesPages to read subsequent pages. */
export const makeListRulesPackages = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspectorService)(listRulesPackagesOperation()),
  );

/** Lists all tags associated with an assessment template. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspectorService)(listTagsForResourceOperation()),
  );

/** Previews the agents installed on the EC2 instances that are part of the specified assessment target. This call returns one page. Use previewAgentsPages to read subsequent pages. */
export const makePreviewAgents = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspectorService)(previewAgentsOperation()),
  );

/** Registers the IAM role that grants Amazon Inspector access to AWS Services needed to perform security assessments. Success means AWS accepted the request. */
export const makeRegisterCrossAccountAccessRole = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspectorService)(
      registerCrossAccountAccessRoleOperation(),
    ),
  );

/** Removes entire attributes (key and value pairs) from the findings that are specified by the ARNs of the findings where an attribute with the specified key exists. */
export const makeRemoveAttributesFromFindings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspectorService)(
      removeAttributesFromFindingsOperation(),
    ),
  );

/** Sets tags (key and value pairs) to the assessment template that is specified by the ARN of the assessment template. Success means AWS accepted the request. */
export const makeSetTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspectorService)(setTagsForResourceOperation()),
  );

/** Starts the assessment run specified by the ARN of the assessment template. For this API to function properly, you must not exceed the limit of running up to 500 concurrent agents per AWS account. */
export const makeStartAssessmentRun = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspectorService)(startAssessmentRunOperation()),
  );

/** Stops the assessment run that is specified by the ARN of the assessment run. Success means AWS accepted the request. */
export const makeStopAssessmentRun = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspectorService)(stopAssessmentRunOperation()),
  );

/** Enables the process of sending Amazon Simple Notification Service (SNS) notifications about a specified event to a specified SNS topic. Success means AWS accepted the request. */
export const makeSubscribeToEvent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspectorService)(subscribeToEventOperation()),
  );

/** Disables the process of sending Amazon Simple Notification Service (SNS) notifications about a specified event to a specified SNS topic. Success means AWS accepted the request. */
export const makeUnsubscribeFromEvent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspectorService)(unsubscribeFromEventOperation()),
  );

/** Updates the assessment target that is specified by the ARN of the assessment target. Success means AWS accepted the request. */
export const makeUpdateAssessmentTarget = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspectorService)(updateAssessmentTargetOperation()),
  );

/** The makeInspectorClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeInspectorClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(inspectorService);
    const bindOperationPages = aws.bindOperationPages(inspectorService);
    const getExclusionsPreviewOperationDefinition =
      getExclusionsPreviewOperation();
    const listAssessmentRunAgentsOperationDefinition =
      listAssessmentRunAgentsOperation();
    const listAssessmentRunsOperationDefinition = listAssessmentRunsOperation();
    const listAssessmentTargetsOperationDefinition =
      listAssessmentTargetsOperation();
    const listAssessmentTemplatesOperationDefinition =
      listAssessmentTemplatesOperation();
    const listEventSubscriptionsOperationDefinition =
      listEventSubscriptionsOperation();
    const listExclusionsOperationDefinition = listExclusionsOperation();
    const listFindingsOperationDefinition = listFindingsOperation();
    const listRulesPackagesOperationDefinition = listRulesPackagesOperation();
    const previewAgentsOperationDefinition = previewAgentsOperation();
    return {
      /** Assigns attributes (key and value pairs) to the findings that are specified by the ARNs of the findings. */
      addAttributesToFindings: bindOperation(
        addAttributesToFindingsOperation(),
      ),
      /** Creates a new assessment target using the ARN of the resource group that is generated by CreateResourceGroup. If resourceGroupArn is not specified, all EC2 instances in the current AWS account and region are included in the assessment target. If the service-linked role isn’t already registered, this action also creates and registers a service-linked role to grant Amazon Inspector access to AWS Services needed to perform security assessments. You can create up to 50 assessment targets per AWS account. You can run up to 500 concurrent agents per AWS account. For more information, see Amazon Inspector Assessment Targets. */
      createAssessmentTarget: bindOperation(createAssessmentTargetOperation()),
      /** Creates an assessment template for the assessment target that is specified by the ARN of the assessment target. If the service-linked role isn’t already registered, this action also creates and registers a service-linked role to grant Amazon Inspector access to AWS Services needed to perform security assessments. */
      createAssessmentTemplate: bindOperation(
        createAssessmentTemplateOperation(),
      ),
      /** Starts the generation of an exclusions preview for the specified assessment template. The exclusions preview lists the potential exclusions (ExclusionPreview) that Inspector can detect before it runs the assessment. */
      createExclusionsPreview: bindOperation(
        createExclusionsPreviewOperation(),
      ),
      /** Creates a resource group using the specified set of tags (key and value pairs) that are used to select the EC2 instances to be included in an Amazon Inspector assessment target. The created resource group is then used to create an Amazon Inspector assessment target. For more information, see CreateAssessmentTarget. */
      createResourceGroup: bindOperation(createResourceGroupOperation()),
      /** Deletes the assessment run that is specified by the ARN of the assessment run. Success means AWS accepted the request. */
      deleteAssessmentRun: bindOperation(deleteAssessmentRunOperation()),
      /** Deletes the assessment target that is specified by the ARN of the assessment target. Success means AWS accepted the request. */
      deleteAssessmentTarget: bindOperation(deleteAssessmentTargetOperation()),
      /** Deletes the assessment template that is specified by the ARN of the assessment template. Success means AWS accepted the request. */
      deleteAssessmentTemplate: bindOperation(
        deleteAssessmentTemplateOperation(),
      ),
      /** Describes the assessment runs that are specified by the ARNs of the assessment runs. */
      describeAssessmentRuns: bindOperation(describeAssessmentRunsOperation()),
      /** Describes the assessment targets that are specified by the ARNs of the assessment targets. */
      describeAssessmentTargets: bindOperation(
        describeAssessmentTargetsOperation(),
      ),
      /** Describes the assessment templates that are specified by the ARNs of the assessment templates. */
      describeAssessmentTemplates: bindOperation(
        describeAssessmentTemplatesOperation(),
      ),
      /** Describes the IAM role that enables Amazon Inspector to access your AWS account. */
      describeCrossAccountAccessRole: bindOperation(
        describeCrossAccountAccessRoleOperation(),
      ),
      /** Describes the exclusions that are specified by the exclusions' ARNs. */
      describeExclusions: bindOperation(describeExclusionsOperation()),
      /** Describes the findings that are specified by the ARNs of the findings. */
      describeFindings: bindOperation(describeFindingsOperation()),
      /** Describes the resource groups that are specified by the ARNs of the resource groups. */
      describeResourceGroups: bindOperation(describeResourceGroupsOperation()),
      /** Describes the rules packages that are specified by the ARNs of the rules packages. */
      describeRulesPackages: bindOperation(describeRulesPackagesOperation()),
      /** Produces an assessment report that includes detailed and comprehensive results of a specified assessment run. */
      getAssessmentReport: bindOperation(getAssessmentReportOperation()),
      /** Retrieves the exclusions preview (a list of ExclusionPreview objects) specified by the preview token. You can obtain the preview token by running the CreateExclusionsPreview API. This call returns one page. Use getExclusionsPreviewPages to read subsequent pages. */
      getExclusionsPreview: bindOperation(
        getExclusionsPreviewOperationDefinition,
      ),
      /** Information about the data that is collected for the specified assessment run. */
      getTelemetryMetadata: bindOperation(getTelemetryMetadataOperation()),
      /** Lists the agents of the assessment runs that are specified by the ARNs of the assessment runs. This call returns one page. Use listAssessmentRunAgentsPages to read subsequent pages. */
      listAssessmentRunAgents: bindOperation(
        listAssessmentRunAgentsOperationDefinition,
      ),
      /** Lists the assessment runs that correspond to the assessment templates that are specified by the ARNs of the assessment templates. This call returns one page. Use listAssessmentRunsPages to read subsequent pages. */
      listAssessmentRuns: bindOperation(listAssessmentRunsOperationDefinition),
      /** Lists the ARNs of the assessment targets within this AWS account. For more information about assessment targets, see Amazon Inspector Assessment Targets. This call returns one page. Use listAssessmentTargetsPages to read subsequent pages. */
      listAssessmentTargets: bindOperation(
        listAssessmentTargetsOperationDefinition,
      ),
      /** Lists the assessment templates that correspond to the assessment targets that are specified by the ARNs of the assessment targets. This call returns one page. Use listAssessmentTemplatesPages to read subsequent pages. */
      listAssessmentTemplates: bindOperation(
        listAssessmentTemplatesOperationDefinition,
      ),
      /** Lists all the event subscriptions for the assessment template that is specified by the ARN of the assessment template. For more information, see SubscribeToEvent and UnsubscribeFromEvent. This call returns one page. Use listEventSubscriptionsPages to read subsequent pages. */
      listEventSubscriptions: bindOperation(
        listEventSubscriptionsOperationDefinition,
      ),
      /** List exclusions that are generated by the assessment run. This call returns one page. Use listExclusionsPages to read subsequent pages. */
      listExclusions: bindOperation(listExclusionsOperationDefinition),
      /** Lists findings that are generated by the assessment runs that are specified by the ARNs of the assessment runs. This call returns one page. Use listFindingsPages to read subsequent pages. */
      listFindings: bindOperation(listFindingsOperationDefinition),
      /** Lists all available Amazon Inspector rules packages. This call returns one page. Use listRulesPackagesPages to read subsequent pages. */
      listRulesPackages: bindOperation(listRulesPackagesOperationDefinition),
      /** Lists all tags associated with an assessment template. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Previews the agents installed on the EC2 instances that are part of the specified assessment target. This call returns one page. Use previewAgentsPages to read subsequent pages. */
      previewAgents: bindOperation(previewAgentsOperationDefinition),
      /** Registers the IAM role that grants Amazon Inspector access to AWS Services needed to perform security assessments. Success means AWS accepted the request. */
      registerCrossAccountAccessRole: bindOperation(
        registerCrossAccountAccessRoleOperation(),
      ),
      /** Removes entire attributes (key and value pairs) from the findings that are specified by the ARNs of the findings where an attribute with the specified key exists. */
      removeAttributesFromFindings: bindOperation(
        removeAttributesFromFindingsOperation(),
      ),
      /** Sets tags (key and value pairs) to the assessment template that is specified by the ARN of the assessment template. Success means AWS accepted the request. */
      setTagsForResource: bindOperation(setTagsForResourceOperation()),
      /** Starts the assessment run specified by the ARN of the assessment template. For this API to function properly, you must not exceed the limit of running up to 500 concurrent agents per AWS account. */
      startAssessmentRun: bindOperation(startAssessmentRunOperation()),
      /** Stops the assessment run that is specified by the ARN of the assessment run. Success means AWS accepted the request. */
      stopAssessmentRun: bindOperation(stopAssessmentRunOperation()),
      /** Enables the process of sending Amazon Simple Notification Service (SNS) notifications about a specified event to a specified SNS topic. Success means AWS accepted the request. */
      subscribeToEvent: bindOperation(subscribeToEventOperation()),
      /** Disables the process of sending Amazon Simple Notification Service (SNS) notifications about a specified event to a specified SNS topic. Success means AWS accepted the request. */
      unsubscribeFromEvent: bindOperation(unsubscribeFromEventOperation()),
      /** Updates the assessment target that is specified by the ARN of the assessment target. Success means AWS accepted the request. */
      updateAssessmentTarget: bindOperation(updateAssessmentTargetOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getExclusionsPreviewPages: bindOperationPages(
        getExclusionsPreviewOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAssessmentRunAgentsPages: bindOperationPages(
        listAssessmentRunAgentsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAssessmentRunsPages: bindOperationPages(
        listAssessmentRunsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAssessmentTargetsPages: bindOperationPages(
        listAssessmentTargetsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAssessmentTemplatesPages: bindOperationPages(
        listAssessmentTemplatesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listEventSubscriptionsPages: bindOperationPages(
        listEventSubscriptionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listExclusionsPages: bindOperationPages(
        listExclusionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listFindingsPages: bindOperationPages(listFindingsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRulesPackagesPages: bindOperationPages(
        listRulesPackagesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      previewAgentsPages: bindOperationPages(previewAgentsOperationDefinition),
    };
  },
);
