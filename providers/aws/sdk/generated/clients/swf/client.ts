import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  ActivityTask as Schemas_ActivityTask,
  ActivityTaskStatus as Schemas_ActivityTaskStatus,
  ActivityTypeDetail as Schemas_ActivityTypeDetail,
  ActivityTypeInfos as Schemas_ActivityTypeInfos,
  CountClosedWorkflowExecutionsInput as Schemas_CountClosedWorkflowExecutionsInput,
  CountOpenWorkflowExecutionsInput as Schemas_CountOpenWorkflowExecutionsInput,
  CountPendingActivityTasksInput as Schemas_CountPendingActivityTasksInput,
  CountPendingDecisionTasksInput as Schemas_CountPendingDecisionTasksInput,
  DecisionTask as Schemas_DecisionTask,
  DefaultUndefinedFault as Schemas_DefaultUndefinedFault,
  DeleteActivityTypeInput as Schemas_DeleteActivityTypeInput,
  DeleteWorkflowTypeInput as Schemas_DeleteWorkflowTypeInput,
  DeprecateActivityTypeInput as Schemas_DeprecateActivityTypeInput,
  DeprecateDomainInput as Schemas_DeprecateDomainInput,
  DeprecateWorkflowTypeInput as Schemas_DeprecateWorkflowTypeInput,
  DescribeActivityTypeInput as Schemas_DescribeActivityTypeInput,
  DescribeDomainInput as Schemas_DescribeDomainInput,
  DescribeWorkflowExecutionInput as Schemas_DescribeWorkflowExecutionInput,
  DescribeWorkflowTypeInput as Schemas_DescribeWorkflowTypeInput,
  DomainAlreadyExistsFault as Schemas_DomainAlreadyExistsFault,
  DomainDeprecatedFault as Schemas_DomainDeprecatedFault,
  DomainDetail as Schemas_DomainDetail,
  DomainInfos as Schemas_DomainInfos,
  GetWorkflowExecutionHistoryInput as Schemas_GetWorkflowExecutionHistoryInput,
  History as Schemas_History,
  LimitExceededFault as Schemas_LimitExceededFault,
  ListActivityTypesInput as Schemas_ListActivityTypesInput,
  ListClosedWorkflowExecutionsInput as Schemas_ListClosedWorkflowExecutionsInput,
  ListDomainsInput as Schemas_ListDomainsInput,
  ListOpenWorkflowExecutionsInput as Schemas_ListOpenWorkflowExecutionsInput,
  ListTagsForResourceInput as Schemas_ListTagsForResourceInput,
  ListTagsForResourceOutput as Schemas_ListTagsForResourceOutput,
  ListWorkflowTypesInput as Schemas_ListWorkflowTypesInput,
  OperationNotPermittedFault as Schemas_OperationNotPermittedFault,
  PendingTaskCount as Schemas_PendingTaskCount,
  PollForActivityTaskInput as Schemas_PollForActivityTaskInput,
  PollForDecisionTaskInput as Schemas_PollForDecisionTaskInput,
  RecordActivityTaskHeartbeatInput as Schemas_RecordActivityTaskHeartbeatInput,
  RegisterActivityTypeInput as Schemas_RegisterActivityTypeInput,
  RegisterDomainInput as Schemas_RegisterDomainInput,
  RegisterWorkflowTypeInput as Schemas_RegisterWorkflowTypeInput,
  RequestCancelWorkflowExecutionInput as Schemas_RequestCancelWorkflowExecutionInput,
  RespondActivityTaskCanceledInput as Schemas_RespondActivityTaskCanceledInput,
  RespondActivityTaskCompletedInput as Schemas_RespondActivityTaskCompletedInput,
  RespondActivityTaskFailedInput as Schemas_RespondActivityTaskFailedInput,
  RespondDecisionTaskCompletedInput as Schemas_RespondDecisionTaskCompletedInput,
  Run as Schemas_Run,
  SignalWorkflowExecutionInput as Schemas_SignalWorkflowExecutionInput,
  StartWorkflowExecutionInput as Schemas_StartWorkflowExecutionInput,
  TagResourceInput as Schemas_TagResourceInput,
  TerminateWorkflowExecutionInput as Schemas_TerminateWorkflowExecutionInput,
  TooManyTagsFault as Schemas_TooManyTagsFault,
  TypeAlreadyExistsFault as Schemas_TypeAlreadyExistsFault,
  TypeDeprecatedFault as Schemas_TypeDeprecatedFault,
  TypeNotDeprecatedFault as Schemas_TypeNotDeprecatedFault,
  UndeprecateActivityTypeInput as Schemas_UndeprecateActivityTypeInput,
  UndeprecateDomainInput as Schemas_UndeprecateDomainInput,
  UndeprecateWorkflowTypeInput as Schemas_UndeprecateWorkflowTypeInput,
  UnknownResourceFault as Schemas_UnknownResourceFault,
  UntagResourceInput as Schemas_UntagResourceInput,
  WorkflowExecutionAlreadyStartedFault as Schemas_WorkflowExecutionAlreadyStartedFault,
  WorkflowExecutionCount as Schemas_WorkflowExecutionCount,
  WorkflowExecutionDetail as Schemas_WorkflowExecutionDetail,
  WorkflowExecutionInfos as Schemas_WorkflowExecutionInfos,
  WorkflowTypeDetail as Schemas_WorkflowTypeDetail,
  WorkflowTypeInfos as Schemas_WorkflowTypeInfos,
} from "./schemas.js";

export const swfService: AwsServiceDefinition = {
  service: "com.amazonaws.swf#SimpleWorkflowService",
  version: "2012-01-25",
  protocol: "awsJson1_0",
  signingName: "swf",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://swf.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://swf.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://swf.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://swf.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://swf.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://swf.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://swf-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://swf.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://swf-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://swf-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://swf-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://swf-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://swf-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws"],
        url: "https://swf.{region}.api.aws",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://swf-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://swf.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://swf.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://swf.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://swf.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://swf.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://swf-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://swf-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://swf-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://swf-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://swf-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://swf-fips.{region}.api.amazonwebservices.eu",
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

const swfErrorOperationNotPermittedFault = {
  name: "OperationNotPermittedFault",
  retryable: null,
  schema: Schemas_OperationNotPermittedFault,
};

const swfErrorUnknownResourceFault = {
  name: "UnknownResourceFault",
  retryable: null,
  schema: Schemas_UnknownResourceFault,
};

const swfErrorTypeNotDeprecatedFault = {
  name: "TypeNotDeprecatedFault",
  retryable: null,
  schema: Schemas_TypeNotDeprecatedFault,
};

const swfErrorTypeDeprecatedFault = {
  name: "TypeDeprecatedFault",
  retryable: null,
  schema: Schemas_TypeDeprecatedFault,
};

const swfErrorDomainDeprecatedFault = {
  name: "DomainDeprecatedFault",
  retryable: null,
  schema: Schemas_DomainDeprecatedFault,
};

const swfErrorLimitExceededFault = {
  name: "LimitExceededFault",
  retryable: null,
  schema: Schemas_LimitExceededFault,
};

const swfErrorTypeAlreadyExistsFault = {
  name: "TypeAlreadyExistsFault",
  retryable: null,
  schema: Schemas_TypeAlreadyExistsFault,
};

const swfErrorDomainAlreadyExistsFault = {
  name: "DomainAlreadyExistsFault",
  retryable: null,
  schema: Schemas_DomainAlreadyExistsFault,
};

const swfErrorTooManyTagsFault = {
  name: "TooManyTagsFault",
  retryable: null,
  schema: Schemas_TooManyTagsFault,
};

const swfErrorDefaultUndefinedFault = {
  name: "DefaultUndefinedFault",
  retryable: null,
  schema: Schemas_DefaultUndefinedFault,
};

const swfErrorWorkflowExecutionAlreadyStartedFault = {
  name: "WorkflowExecutionAlreadyStartedFault",
  retryable: null,
  schema: Schemas_WorkflowExecutionAlreadyStartedFault,
};

const countClosedWorkflowExecutionsOperation = () =>
  ({
    name: "CountClosedWorkflowExecutions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SimpleWorkflowService.CountClosedWorkflowExecutions",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_CountClosedWorkflowExecutionsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CountClosedWorkflowExecutionsInput,
    output: Schemas_WorkflowExecutionCount,
    errors: [swfErrorOperationNotPermittedFault, swfErrorUnknownResourceFault],
  }) as const;

const countOpenWorkflowExecutionsOperation = () =>
  ({
    name: "CountOpenWorkflowExecutions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SimpleWorkflowService.CountOpenWorkflowExecutions",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_CountOpenWorkflowExecutionsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CountOpenWorkflowExecutionsInput,
    output: Schemas_WorkflowExecutionCount,
    errors: [swfErrorOperationNotPermittedFault, swfErrorUnknownResourceFault],
  }) as const;

const countPendingActivityTasksOperation = () =>
  ({
    name: "CountPendingActivityTasks",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SimpleWorkflowService.CountPendingActivityTasks",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_CountPendingActivityTasksInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CountPendingActivityTasksInput,
    output: Schemas_PendingTaskCount,
    errors: [swfErrorOperationNotPermittedFault, swfErrorUnknownResourceFault],
  }) as const;

const countPendingDecisionTasksOperation = () =>
  ({
    name: "CountPendingDecisionTasks",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SimpleWorkflowService.CountPendingDecisionTasks",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_CountPendingDecisionTasksInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CountPendingDecisionTasksInput,
    output: Schemas_PendingTaskCount,
    errors: [swfErrorOperationNotPermittedFault, swfErrorUnknownResourceFault],
  }) as const;

const deleteActivityTypeOperation = () =>
  ({
    name: "DeleteActivityType",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SimpleWorkflowService.DeleteActivityType",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteActivityTypeInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteActivityTypeInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      swfErrorOperationNotPermittedFault,
      swfErrorTypeNotDeprecatedFault,
      swfErrorUnknownResourceFault,
    ],
  }) as const;

const deleteWorkflowTypeOperation = () =>
  ({
    name: "DeleteWorkflowType",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SimpleWorkflowService.DeleteWorkflowType",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteWorkflowTypeInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteWorkflowTypeInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      swfErrorOperationNotPermittedFault,
      swfErrorTypeNotDeprecatedFault,
      swfErrorUnknownResourceFault,
    ],
  }) as const;

const deprecateActivityTypeOperation = () =>
  ({
    name: "DeprecateActivityType",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SimpleWorkflowService.DeprecateActivityType",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeprecateActivityTypeInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeprecateActivityTypeInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      swfErrorOperationNotPermittedFault,
      swfErrorTypeDeprecatedFault,
      swfErrorUnknownResourceFault,
    ],
  }) as const;

const deprecateDomainOperation = () =>
  ({
    name: "DeprecateDomain",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SimpleWorkflowService.DeprecateDomain",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeprecateDomainInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeprecateDomainInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      swfErrorDomainDeprecatedFault,
      swfErrorOperationNotPermittedFault,
      swfErrorUnknownResourceFault,
    ],
  }) as const;

const deprecateWorkflowTypeOperation = () =>
  ({
    name: "DeprecateWorkflowType",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SimpleWorkflowService.DeprecateWorkflowType",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeprecateWorkflowTypeInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeprecateWorkflowTypeInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      swfErrorOperationNotPermittedFault,
      swfErrorTypeDeprecatedFault,
      swfErrorUnknownResourceFault,
    ],
  }) as const;

const describeActivityTypeOperation = () =>
  ({
    name: "DescribeActivityType",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SimpleWorkflowService.DescribeActivityType",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DescribeActivityTypeInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DescribeActivityTypeInput,
    output: Schemas_ActivityTypeDetail,
    errors: [swfErrorOperationNotPermittedFault, swfErrorUnknownResourceFault],
  }) as const;

const describeDomainOperation = () =>
  ({
    name: "DescribeDomain",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SimpleWorkflowService.DescribeDomain",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DescribeDomainInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DescribeDomainInput,
    output: Schemas_DomainDetail,
    errors: [swfErrorOperationNotPermittedFault, swfErrorUnknownResourceFault],
  }) as const;

const describeWorkflowExecutionOperation = () =>
  ({
    name: "DescribeWorkflowExecution",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SimpleWorkflowService.DescribeWorkflowExecution",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DescribeWorkflowExecutionInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DescribeWorkflowExecutionInput,
    output: Schemas_WorkflowExecutionDetail,
    errors: [swfErrorOperationNotPermittedFault, swfErrorUnknownResourceFault],
  }) as const;

const describeWorkflowTypeOperation = () =>
  ({
    name: "DescribeWorkflowType",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SimpleWorkflowService.DescribeWorkflowType",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DescribeWorkflowTypeInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DescribeWorkflowTypeInput,
    output: Schemas_WorkflowTypeDetail,
    errors: [swfErrorOperationNotPermittedFault, swfErrorUnknownResourceFault],
  }) as const;

const getWorkflowExecutionHistoryOperation = () =>
  ({
    name: "GetWorkflowExecutionHistory",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SimpleWorkflowService.GetWorkflowExecutionHistory",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextPageToken",
      outputToken: "nextPageToken",
    },
    requestFields: {
      payload: Schemas_GetWorkflowExecutionHistoryInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetWorkflowExecutionHistoryInput,
    output: Schemas_History,
    errors: [swfErrorOperationNotPermittedFault, swfErrorUnknownResourceFault],
  }) as const;

const listActivityTypesOperation = () =>
  ({
    name: "ListActivityTypes",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SimpleWorkflowService.ListActivityTypes",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextPageToken",
      outputToken: "nextPageToken",
    },
    requestFields: {
      payload: Schemas_ListActivityTypesInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListActivityTypesInput,
    output: Schemas_ActivityTypeInfos,
    errors: [swfErrorOperationNotPermittedFault, swfErrorUnknownResourceFault],
  }) as const;

const listClosedWorkflowExecutionsOperation = () =>
  ({
    name: "ListClosedWorkflowExecutions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SimpleWorkflowService.ListClosedWorkflowExecutions",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextPageToken",
      outputToken: "nextPageToken",
    },
    requestFields: {
      payload: Schemas_ListClosedWorkflowExecutionsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListClosedWorkflowExecutionsInput,
    output: Schemas_WorkflowExecutionInfos,
    errors: [swfErrorOperationNotPermittedFault, swfErrorUnknownResourceFault],
  }) as const;

const listDomainsOperation = () =>
  ({
    name: "ListDomains",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SimpleWorkflowService.ListDomains",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextPageToken",
      outputToken: "nextPageToken",
    },
    requestFields: {
      payload: Schemas_ListDomainsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListDomainsInput,
    output: Schemas_DomainInfos,
    errors: [swfErrorOperationNotPermittedFault],
  }) as const;

const listOpenWorkflowExecutionsOperation = () =>
  ({
    name: "ListOpenWorkflowExecutions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SimpleWorkflowService.ListOpenWorkflowExecutions",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextPageToken",
      outputToken: "nextPageToken",
    },
    requestFields: {
      payload: Schemas_ListOpenWorkflowExecutionsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListOpenWorkflowExecutionsInput,
    output: Schemas_WorkflowExecutionInfos,
    errors: [swfErrorOperationNotPermittedFault, swfErrorUnknownResourceFault],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SimpleWorkflowService.ListTagsForResource",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_ListTagsForResourceInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListTagsForResourceInput,
    output: Schemas_ListTagsForResourceOutput,
    errors: [
      swfErrorLimitExceededFault,
      swfErrorOperationNotPermittedFault,
      swfErrorUnknownResourceFault,
    ],
  }) as const;

const listWorkflowTypesOperation = () =>
  ({
    name: "ListWorkflowTypes",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SimpleWorkflowService.ListWorkflowTypes",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextPageToken",
      outputToken: "nextPageToken",
    },
    requestFields: {
      payload: Schemas_ListWorkflowTypesInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListWorkflowTypesInput,
    output: Schemas_WorkflowTypeInfos,
    errors: [swfErrorOperationNotPermittedFault, swfErrorUnknownResourceFault],
  }) as const;

const pollForActivityTaskOperation = () =>
  ({
    name: "PollForActivityTask",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SimpleWorkflowService.PollForActivityTask",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_PollForActivityTaskInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_PollForActivityTaskInput,
    output: Schemas_ActivityTask,
    errors: [
      swfErrorLimitExceededFault,
      swfErrorOperationNotPermittedFault,
      swfErrorUnknownResourceFault,
    ],
  }) as const;

const pollForDecisionTaskOperation = () =>
  ({
    name: "PollForDecisionTask",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SimpleWorkflowService.PollForDecisionTask",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextPageToken",
      outputToken: "nextPageToken",
    },
    requestFields: {
      payload: Schemas_PollForDecisionTaskInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_PollForDecisionTaskInput,
    output: Schemas_DecisionTask,
    errors: [
      swfErrorLimitExceededFault,
      swfErrorOperationNotPermittedFault,
      swfErrorUnknownResourceFault,
    ],
  }) as const;

const recordActivityTaskHeartbeatOperation = () =>
  ({
    name: "RecordActivityTaskHeartbeat",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SimpleWorkflowService.RecordActivityTaskHeartbeat",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_RecordActivityTaskHeartbeatInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_RecordActivityTaskHeartbeatInput,
    output: Schemas_ActivityTaskStatus,
    errors: [swfErrorOperationNotPermittedFault, swfErrorUnknownResourceFault],
  }) as const;

const registerActivityTypeOperation = () =>
  ({
    name: "RegisterActivityType",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SimpleWorkflowService.RegisterActivityType",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_RegisterActivityTypeInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_RegisterActivityTypeInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      swfErrorLimitExceededFault,
      swfErrorOperationNotPermittedFault,
      swfErrorTypeAlreadyExistsFault,
      swfErrorUnknownResourceFault,
    ],
  }) as const;

const registerDomainOperation = () =>
  ({
    name: "RegisterDomain",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SimpleWorkflowService.RegisterDomain",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_RegisterDomainInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_RegisterDomainInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      swfErrorDomainAlreadyExistsFault,
      swfErrorLimitExceededFault,
      swfErrorOperationNotPermittedFault,
      swfErrorTooManyTagsFault,
    ],
  }) as const;

const registerWorkflowTypeOperation = () =>
  ({
    name: "RegisterWorkflowType",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SimpleWorkflowService.RegisterWorkflowType",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_RegisterWorkflowTypeInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_RegisterWorkflowTypeInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      swfErrorLimitExceededFault,
      swfErrorOperationNotPermittedFault,
      swfErrorTypeAlreadyExistsFault,
      swfErrorUnknownResourceFault,
    ],
  }) as const;

const requestCancelWorkflowExecutionOperation = () =>
  ({
    name: "RequestCancelWorkflowExecution",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SimpleWorkflowService.RequestCancelWorkflowExecution",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_RequestCancelWorkflowExecutionInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_RequestCancelWorkflowExecutionInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [swfErrorOperationNotPermittedFault, swfErrorUnknownResourceFault],
  }) as const;

const respondActivityTaskCanceledOperation = () =>
  ({
    name: "RespondActivityTaskCanceled",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SimpleWorkflowService.RespondActivityTaskCanceled",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_RespondActivityTaskCanceledInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_RespondActivityTaskCanceledInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [swfErrorOperationNotPermittedFault, swfErrorUnknownResourceFault],
  }) as const;

const respondActivityTaskCompletedOperation = () =>
  ({
    name: "RespondActivityTaskCompleted",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SimpleWorkflowService.RespondActivityTaskCompleted",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_RespondActivityTaskCompletedInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_RespondActivityTaskCompletedInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [swfErrorOperationNotPermittedFault, swfErrorUnknownResourceFault],
  }) as const;

const respondActivityTaskFailedOperation = () =>
  ({
    name: "RespondActivityTaskFailed",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SimpleWorkflowService.RespondActivityTaskFailed",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_RespondActivityTaskFailedInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_RespondActivityTaskFailedInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [swfErrorOperationNotPermittedFault, swfErrorUnknownResourceFault],
  }) as const;

const respondDecisionTaskCompletedOperation = () =>
  ({
    name: "RespondDecisionTaskCompleted",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SimpleWorkflowService.RespondDecisionTaskCompleted",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_RespondDecisionTaskCompletedInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_RespondDecisionTaskCompletedInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [swfErrorOperationNotPermittedFault, swfErrorUnknownResourceFault],
  }) as const;

const signalWorkflowExecutionOperation = () =>
  ({
    name: "SignalWorkflowExecution",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SimpleWorkflowService.SignalWorkflowExecution",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_SignalWorkflowExecutionInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_SignalWorkflowExecutionInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [swfErrorOperationNotPermittedFault, swfErrorUnknownResourceFault],
  }) as const;

const startWorkflowExecutionOperation = () =>
  ({
    name: "StartWorkflowExecution",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SimpleWorkflowService.StartWorkflowExecution",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_StartWorkflowExecutionInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_StartWorkflowExecutionInput,
    output: Schemas_Run,
    errors: [
      swfErrorDefaultUndefinedFault,
      swfErrorLimitExceededFault,
      swfErrorOperationNotPermittedFault,
      swfErrorTypeDeprecatedFault,
      swfErrorUnknownResourceFault,
      swfErrorWorkflowExecutionAlreadyStartedFault,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SimpleWorkflowService.TagResource",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_TagResourceInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_TagResourceInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      swfErrorLimitExceededFault,
      swfErrorOperationNotPermittedFault,
      swfErrorTooManyTagsFault,
      swfErrorUnknownResourceFault,
    ],
  }) as const;

const terminateWorkflowExecutionOperation = () =>
  ({
    name: "TerminateWorkflowExecution",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SimpleWorkflowService.TerminateWorkflowExecution",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_TerminateWorkflowExecutionInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_TerminateWorkflowExecutionInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [swfErrorOperationNotPermittedFault, swfErrorUnknownResourceFault],
  }) as const;

const undeprecateActivityTypeOperation = () =>
  ({
    name: "UndeprecateActivityType",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SimpleWorkflowService.UndeprecateActivityType",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UndeprecateActivityTypeInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UndeprecateActivityTypeInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      swfErrorOperationNotPermittedFault,
      swfErrorTypeAlreadyExistsFault,
      swfErrorUnknownResourceFault,
    ],
  }) as const;

const undeprecateDomainOperation = () =>
  ({
    name: "UndeprecateDomain",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SimpleWorkflowService.UndeprecateDomain",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UndeprecateDomainInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UndeprecateDomainInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      swfErrorDomainAlreadyExistsFault,
      swfErrorOperationNotPermittedFault,
      swfErrorUnknownResourceFault,
    ],
  }) as const;

const undeprecateWorkflowTypeOperation = () =>
  ({
    name: "UndeprecateWorkflowType",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SimpleWorkflowService.UndeprecateWorkflowType",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UndeprecateWorkflowTypeInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UndeprecateWorkflowTypeInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      swfErrorOperationNotPermittedFault,
      swfErrorTypeAlreadyExistsFault,
      swfErrorUnknownResourceFault,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SimpleWorkflowService.UntagResource",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UntagResourceInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UntagResourceInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      swfErrorLimitExceededFault,
      swfErrorOperationNotPermittedFault,
      swfErrorUnknownResourceFault,
    ],
  }) as const;

/** Returns the number of closed workflow executions within the given domain that meet the specified filtering criteria. */
export const makeCountClosedWorkflowExecutions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(swfService)(countClosedWorkflowExecutionsOperation()),
  );

/** Returns the number of open workflow executions within the given domain that meet the specified filtering criteria. */
export const makeCountOpenWorkflowExecutions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(swfService)(countOpenWorkflowExecutionsOperation()),
  );

/** Returns the estimated number of activity tasks in the specified task list. The count returned is an approximation and isn't guaranteed to be exact. If you specify a task list that no activity task was ever scheduled in then 0 is returned. */
export const makeCountPendingActivityTasks = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(swfService)(countPendingActivityTasksOperation()),
  );

/** Returns the estimated number of decision tasks in the specified task list. The count returned is an approximation and isn't guaranteed to be exact. If you specify a task list that no decision task was ever scheduled in then 0 is returned. */
export const makeCountPendingDecisionTasks = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(swfService)(countPendingDecisionTasksOperation()),
  );

/** Deletes the specified activity type. Success means AWS accepted the request. */
export const makeDeleteActivityType = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(swfService)(deleteActivityTypeOperation()),
  );

/** Deletes the specified workflow type. Success means AWS accepted the request. */
export const makeDeleteWorkflowType = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(swfService)(deleteWorkflowTypeOperation()),
  );

/** Deprecates the specified activity type. After an activity type has been deprecated, you cannot create new tasks of that activity type. Tasks of this type that were scheduled before the type was deprecated continue to run. Success means AWS accepted the request. */
export const makeDeprecateActivityType = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(swfService)(deprecateActivityTypeOperation()),
  );

/** Deprecates the specified domain. After a domain has been deprecated it cannot be used to create new workflow executions or register new types. However, you can still use visibility actions on this domain. Deprecating a domain also deprecates all activity and workflow types registered in the domain. Executions that were started before the domain was deprecated continues to run. Success means AWS accepted the request. */
export const makeDeprecateDomain = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(swfService)(deprecateDomainOperation()),
  );

/** Deprecates the specified workflow type. After a workflow type has been deprecated, you cannot create new executions of that type. Executions that were started before the type was deprecated continues to run. A deprecated workflow type may still be used when calling visibility actions. Success means AWS accepted the request. */
export const makeDeprecateWorkflowType = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(swfService)(deprecateWorkflowTypeOperation()),
  );

/** Returns information about the specified activity type. This includes configuration settings provided when the type was registered and other general information about the type. */
export const makeDescribeActivityType = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(swfService)(describeActivityTypeOperation()),
  );

/** Returns information about the specified domain, including description and status. */
export const makeDescribeDomain = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(swfService)(describeDomainOperation()),
  );

/** Returns information about the specified workflow execution including its type and some statistics. */
export const makeDescribeWorkflowExecution = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(swfService)(describeWorkflowExecutionOperation()),
  );

/** Returns information about the specified workflow type. This includes configuration settings specified when the type was registered and other information such as creation date, current status, etc. */
export const makeDescribeWorkflowType = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(swfService)(describeWorkflowTypeOperation()),
  );

/** Returns the history of the specified workflow execution. The results may be split into multiple pages. To retrieve subsequent pages, make the call again using the nextPageToken returned by the initial call. This call returns one page. Use getWorkflowExecutionHistoryPages to read subsequent pages. */
export const makeGetWorkflowExecutionHistory = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(swfService)(getWorkflowExecutionHistoryOperation()),
  );

/** Returns information about all activities registered in the specified domain that match the specified name and registration status. The result includes information like creation date, current status of the activity, etc. The results may be split into multiple pages. To retrieve subsequent pages, make the call again using the nextPageToken returned by the initial call. This call returns one page. Use listActivityTypesPages to read subsequent pages. */
export const makeListActivityTypes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(swfService)(listActivityTypesOperation()),
  );

/** Returns a list of closed workflow executions in the specified domain that meet the filtering criteria. The results may be split into multiple pages. To retrieve subsequent pages, make the call again using the nextPageToken returned by the initial call. This call returns one page. Use listClosedWorkflowExecutionsPages to read subsequent pages. */
export const makeListClosedWorkflowExecutions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(swfService)(listClosedWorkflowExecutionsOperation()),
  );

/** Returns the list of domains registered in the account. The results may be split into multiple pages. To retrieve subsequent pages, make the call again using the nextPageToken returned by the initial call. This call returns one page. Use listDomainsPages to read subsequent pages. */
export const makeListDomains = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(swfService)(listDomainsOperation()),
  );

/** Returns a list of open workflow executions in the specified domain that meet the filtering criteria. The results may be split into multiple pages. To retrieve subsequent pages, make the call again using the nextPageToken returned by the initial call. This call returns one page. Use listOpenWorkflowExecutionsPages to read subsequent pages. */
export const makeListOpenWorkflowExecutions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(swfService)(listOpenWorkflowExecutionsOperation()),
  );

/** List tags for a given domain. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(swfService)(listTagsForResourceOperation()),
  );

/** Returns information about workflow types in the specified domain. The results may be split into multiple pages that can be retrieved by making the call repeatedly. This call returns one page. Use listWorkflowTypesPages to read subsequent pages. */
export const makeListWorkflowTypes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(swfService)(listWorkflowTypesOperation()),
  );

/** Used by workers to get an ActivityTask from the specified activity taskList. This initiates a long poll, where the service holds the HTTP connection open and responds as soon as a task becomes available. The maximum time the service holds on to the request before responding is 60 seconds. If no task is available within 60 seconds, the poll returns an empty result. An empty result, in this context, means that an ActivityTask is returned, but that the value of taskToken is an empty string. If a task is returned, the worker should use its type to identify and process it correctly. */
export const makePollForActivityTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(swfService)(pollForActivityTaskOperation()),
  );

/** Used by deciders to get a DecisionTask from the specified decision taskList. A decision task may be returned for any open workflow execution that is using the specified task list. The task includes a paginated view of the history of the workflow execution. The decider should use the workflow type and the history to determine how to properly handle the task. This call returns one page. Use pollForDecisionTaskPages to read subsequent pages. */
export const makePollForDecisionTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(swfService)(pollForDecisionTaskOperation()),
  );

/** Used by activity workers to report to the service that the ActivityTask represented by the specified taskToken is still making progress. The worker can also specify details of the progress, for example percent complete, using the details parameter. This action can also be used by the worker as a mechanism to check if cancellation is being requested for the activity task. If a cancellation is being attempted for the specified task, then the boolean cancelRequested flag returned by the service is set to true. */
export const makeRecordActivityTaskHeartbeat = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(swfService)(recordActivityTaskHeartbeatOperation()),
  );

/** Registers a new activity type along with its configuration settings in the specified domain. Success means AWS accepted the request. */
export const makeRegisterActivityType = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(swfService)(registerActivityTypeOperation()),
  );

/** Registers a new domain. Success means AWS accepted the request. */
export const makeRegisterDomain = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(swfService)(registerDomainOperation()),
  );

/** Registers a new workflow type and its configuration settings in the specified domain. Success means AWS accepted the request. */
export const makeRegisterWorkflowType = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(swfService)(registerWorkflowTypeOperation()),
  );

/** Records a WorkflowExecutionCancelRequested event in the currently running workflow execution identified by the given domain, workflowId, and runId. This logically requests the cancellation of the workflow execution as a whole. It is up to the decider to take appropriate actions when it receives an execution history with this event. Success means AWS accepted the request. */
export const makeRequestCancelWorkflowExecution = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(swfService)(requestCancelWorkflowExecutionOperation()),
  );

/** Used by workers to tell the service that the ActivityTask identified by the taskToken was successfully canceled. Additional details can be provided using the details argument. Success means AWS accepted the request. */
export const makeRespondActivityTaskCanceled = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(swfService)(respondActivityTaskCanceledOperation()),
  );

/** Used by workers to tell the service that the ActivityTask identified by the taskToken completed successfully with a result (if provided). The result appears in the ActivityTaskCompleted event in the workflow history. Success means AWS accepted the request. */
export const makeRespondActivityTaskCompleted = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(swfService)(respondActivityTaskCompletedOperation()),
  );

/** Used by workers to tell the service that the ActivityTask identified by the taskToken has failed with reason (if specified). The reason and details appear in the ActivityTaskFailed event added to the workflow history. Success means AWS accepted the request. */
export const makeRespondActivityTaskFailed = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(swfService)(respondActivityTaskFailedOperation()),
  );

/** Used by deciders to tell the service that the DecisionTask identified by the taskToken has successfully completed. The decisions argument specifies the list of decisions made while processing the task. Success means AWS accepted the request. */
export const makeRespondDecisionTaskCompleted = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(swfService)(respondDecisionTaskCompletedOperation()),
  );

/** Records a WorkflowExecutionSignaled event in the workflow execution history and creates a decision task for the workflow execution identified by the given domain, workflowId and runId. The event is recorded with the specified user defined signalName and input (if provided). Success means AWS accepted the request. */
export const makeSignalWorkflowExecution = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(swfService)(signalWorkflowExecutionOperation()),
  );

/** Starts an execution of the workflow type in the specified domain using the provided workflowId and input data. */
export const makeStartWorkflowExecution = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(swfService)(startWorkflowExecutionOperation()),
  );

/** Add a tag to a Amazon SWF domain. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(swfService)(tagResourceOperation()),
  );

/** Records a WorkflowExecutionTerminated event and forces closure of the workflow execution identified by the given domain, runId, and workflowId. The child policy, registered with the workflow type or specified when starting this execution, is applied to any open child workflow executions of this workflow execution. Success means AWS accepted the request. */
export const makeTerminateWorkflowExecution = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(swfService)(terminateWorkflowExecutionOperation()),
  );

/** Undeprecates a previously deprecated activity type. After an activity type has been undeprecated, you can create new tasks of that activity type. Success means AWS accepted the request. */
export const makeUndeprecateActivityType = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(swfService)(undeprecateActivityTypeOperation()),
  );

/** Undeprecates a previously deprecated domain. After a domain has been undeprecated it can be used to create new workflow executions or register new types. Success means AWS accepted the request. */
export const makeUndeprecateDomain = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(swfService)(undeprecateDomainOperation()),
  );

/** Undeprecates a previously deprecated workflow type. After a workflow type has been undeprecated, you can create new executions of that type. Success means AWS accepted the request. */
export const makeUndeprecateWorkflowType = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(swfService)(undeprecateWorkflowTypeOperation()),
  );

/** Remove a tag from a Amazon SWF domain. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(swfService)(untagResourceOperation()),
  );

/** The makeSWFClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeSWFClient = /* @__PURE__ */ FxEffect_map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(swfService);
  const bindOperationPages = aws.bindOperationPages(swfService);
  const getWorkflowExecutionHistoryOperationDefinition =
    getWorkflowExecutionHistoryOperation();
  const listActivityTypesOperationDefinition = listActivityTypesOperation();
  const listClosedWorkflowExecutionsOperationDefinition =
    listClosedWorkflowExecutionsOperation();
  const listDomainsOperationDefinition = listDomainsOperation();
  const listOpenWorkflowExecutionsOperationDefinition =
    listOpenWorkflowExecutionsOperation();
  const listWorkflowTypesOperationDefinition = listWorkflowTypesOperation();
  const pollForDecisionTaskOperationDefinition = pollForDecisionTaskOperation();
  return {
    /** Returns the number of closed workflow executions within the given domain that meet the specified filtering criteria. */
    countClosedWorkflowExecutions: bindOperation(
      countClosedWorkflowExecutionsOperation(),
    ),
    /** Returns the number of open workflow executions within the given domain that meet the specified filtering criteria. */
    countOpenWorkflowExecutions: bindOperation(
      countOpenWorkflowExecutionsOperation(),
    ),
    /** Returns the estimated number of activity tasks in the specified task list. The count returned is an approximation and isn't guaranteed to be exact. If you specify a task list that no activity task was ever scheduled in then 0 is returned. */
    countPendingActivityTasks: bindOperation(
      countPendingActivityTasksOperation(),
    ),
    /** Returns the estimated number of decision tasks in the specified task list. The count returned is an approximation and isn't guaranteed to be exact. If you specify a task list that no decision task was ever scheduled in then 0 is returned. */
    countPendingDecisionTasks: bindOperation(
      countPendingDecisionTasksOperation(),
    ),
    /** Deletes the specified activity type. Success means AWS accepted the request. */
    deleteActivityType: bindOperation(deleteActivityTypeOperation()),
    /** Deletes the specified workflow type. Success means AWS accepted the request. */
    deleteWorkflowType: bindOperation(deleteWorkflowTypeOperation()),
    /** Deprecates the specified activity type. After an activity type has been deprecated, you cannot create new tasks of that activity type. Tasks of this type that were scheduled before the type was deprecated continue to run. Success means AWS accepted the request. */
    deprecateActivityType: bindOperation(deprecateActivityTypeOperation()),
    /** Deprecates the specified domain. After a domain has been deprecated it cannot be used to create new workflow executions or register new types. However, you can still use visibility actions on this domain. Deprecating a domain also deprecates all activity and workflow types registered in the domain. Executions that were started before the domain was deprecated continues to run. Success means AWS accepted the request. */
    deprecateDomain: bindOperation(deprecateDomainOperation()),
    /** Deprecates the specified workflow type. After a workflow type has been deprecated, you cannot create new executions of that type. Executions that were started before the type was deprecated continues to run. A deprecated workflow type may still be used when calling visibility actions. Success means AWS accepted the request. */
    deprecateWorkflowType: bindOperation(deprecateWorkflowTypeOperation()),
    /** Returns information about the specified activity type. This includes configuration settings provided when the type was registered and other general information about the type. */
    describeActivityType: bindOperation(describeActivityTypeOperation()),
    /** Returns information about the specified domain, including description and status. */
    describeDomain: bindOperation(describeDomainOperation()),
    /** Returns information about the specified workflow execution including its type and some statistics. */
    describeWorkflowExecution: bindOperation(
      describeWorkflowExecutionOperation(),
    ),
    /** Returns information about the specified workflow type. This includes configuration settings specified when the type was registered and other information such as creation date, current status, etc. */
    describeWorkflowType: bindOperation(describeWorkflowTypeOperation()),
    /** Returns the history of the specified workflow execution. The results may be split into multiple pages. To retrieve subsequent pages, make the call again using the nextPageToken returned by the initial call. This call returns one page. Use getWorkflowExecutionHistoryPages to read subsequent pages. */
    getWorkflowExecutionHistory: bindOperation(
      getWorkflowExecutionHistoryOperationDefinition,
    ),
    /** Returns information about all activities registered in the specified domain that match the specified name and registration status. The result includes information like creation date, current status of the activity, etc. The results may be split into multiple pages. To retrieve subsequent pages, make the call again using the nextPageToken returned by the initial call. This call returns one page. Use listActivityTypesPages to read subsequent pages. */
    listActivityTypes: bindOperation(listActivityTypesOperationDefinition),
    /** Returns a list of closed workflow executions in the specified domain that meet the filtering criteria. The results may be split into multiple pages. To retrieve subsequent pages, make the call again using the nextPageToken returned by the initial call. This call returns one page. Use listClosedWorkflowExecutionsPages to read subsequent pages. */
    listClosedWorkflowExecutions: bindOperation(
      listClosedWorkflowExecutionsOperationDefinition,
    ),
    /** Returns the list of domains registered in the account. The results may be split into multiple pages. To retrieve subsequent pages, make the call again using the nextPageToken returned by the initial call. This call returns one page. Use listDomainsPages to read subsequent pages. */
    listDomains: bindOperation(listDomainsOperationDefinition),
    /** Returns a list of open workflow executions in the specified domain that meet the filtering criteria. The results may be split into multiple pages. To retrieve subsequent pages, make the call again using the nextPageToken returned by the initial call. This call returns one page. Use listOpenWorkflowExecutionsPages to read subsequent pages. */
    listOpenWorkflowExecutions: bindOperation(
      listOpenWorkflowExecutionsOperationDefinition,
    ),
    /** List tags for a given domain. */
    listTagsForResource: bindOperation(listTagsForResourceOperation()),
    /** Returns information about workflow types in the specified domain. The results may be split into multiple pages that can be retrieved by making the call repeatedly. This call returns one page. Use listWorkflowTypesPages to read subsequent pages. */
    listWorkflowTypes: bindOperation(listWorkflowTypesOperationDefinition),
    /** Used by workers to get an ActivityTask from the specified activity taskList. This initiates a long poll, where the service holds the HTTP connection open and responds as soon as a task becomes available. The maximum time the service holds on to the request before responding is 60 seconds. If no task is available within 60 seconds, the poll returns an empty result. An empty result, in this context, means that an ActivityTask is returned, but that the value of taskToken is an empty string. If a task is returned, the worker should use its type to identify and process it correctly. */
    pollForActivityTask: bindOperation(pollForActivityTaskOperation()),
    /** Used by deciders to get a DecisionTask from the specified decision taskList. A decision task may be returned for any open workflow execution that is using the specified task list. The task includes a paginated view of the history of the workflow execution. The decider should use the workflow type and the history to determine how to properly handle the task. This call returns one page. Use pollForDecisionTaskPages to read subsequent pages. */
    pollForDecisionTask: bindOperation(pollForDecisionTaskOperationDefinition),
    /** Used by activity workers to report to the service that the ActivityTask represented by the specified taskToken is still making progress. The worker can also specify details of the progress, for example percent complete, using the details parameter. This action can also be used by the worker as a mechanism to check if cancellation is being requested for the activity task. If a cancellation is being attempted for the specified task, then the boolean cancelRequested flag returned by the service is set to true. */
    recordActivityTaskHeartbeat: bindOperation(
      recordActivityTaskHeartbeatOperation(),
    ),
    /** Registers a new activity type along with its configuration settings in the specified domain. Success means AWS accepted the request. */
    registerActivityType: bindOperation(registerActivityTypeOperation()),
    /** Registers a new domain. Success means AWS accepted the request. */
    registerDomain: bindOperation(registerDomainOperation()),
    /** Registers a new workflow type and its configuration settings in the specified domain. Success means AWS accepted the request. */
    registerWorkflowType: bindOperation(registerWorkflowTypeOperation()),
    /** Records a WorkflowExecutionCancelRequested event in the currently running workflow execution identified by the given domain, workflowId, and runId. This logically requests the cancellation of the workflow execution as a whole. It is up to the decider to take appropriate actions when it receives an execution history with this event. Success means AWS accepted the request. */
    requestCancelWorkflowExecution: bindOperation(
      requestCancelWorkflowExecutionOperation(),
    ),
    /** Used by workers to tell the service that the ActivityTask identified by the taskToken was successfully canceled. Additional details can be provided using the details argument. Success means AWS accepted the request. */
    respondActivityTaskCanceled: bindOperation(
      respondActivityTaskCanceledOperation(),
    ),
    /** Used by workers to tell the service that the ActivityTask identified by the taskToken completed successfully with a result (if provided). The result appears in the ActivityTaskCompleted event in the workflow history. Success means AWS accepted the request. */
    respondActivityTaskCompleted: bindOperation(
      respondActivityTaskCompletedOperation(),
    ),
    /** Used by workers to tell the service that the ActivityTask identified by the taskToken has failed with reason (if specified). The reason and details appear in the ActivityTaskFailed event added to the workflow history. Success means AWS accepted the request. */
    respondActivityTaskFailed: bindOperation(
      respondActivityTaskFailedOperation(),
    ),
    /** Used by deciders to tell the service that the DecisionTask identified by the taskToken has successfully completed. The decisions argument specifies the list of decisions made while processing the task. Success means AWS accepted the request. */
    respondDecisionTaskCompleted: bindOperation(
      respondDecisionTaskCompletedOperation(),
    ),
    /** Records a WorkflowExecutionSignaled event in the workflow execution history and creates a decision task for the workflow execution identified by the given domain, workflowId and runId. The event is recorded with the specified user defined signalName and input (if provided). Success means AWS accepted the request. */
    signalWorkflowExecution: bindOperation(signalWorkflowExecutionOperation()),
    /** Starts an execution of the workflow type in the specified domain using the provided workflowId and input data. */
    startWorkflowExecution: bindOperation(startWorkflowExecutionOperation()),
    /** Add a tag to a Amazon SWF domain. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation()),
    /** Records a WorkflowExecutionTerminated event and forces closure of the workflow execution identified by the given domain, runId, and workflowId. The child policy, registered with the workflow type or specified when starting this execution, is applied to any open child workflow executions of this workflow execution. Success means AWS accepted the request. */
    terminateWorkflowExecution: bindOperation(
      terminateWorkflowExecutionOperation(),
    ),
    /** Undeprecates a previously deprecated activity type. After an activity type has been undeprecated, you can create new tasks of that activity type. Success means AWS accepted the request. */
    undeprecateActivityType: bindOperation(undeprecateActivityTypeOperation()),
    /** Undeprecates a previously deprecated domain. After a domain has been undeprecated it can be used to create new workflow executions or register new types. Success means AWS accepted the request. */
    undeprecateDomain: bindOperation(undeprecateDomainOperation()),
    /** Undeprecates a previously deprecated workflow type. After a workflow type has been undeprecated, you can create new executions of that type. Success means AWS accepted the request. */
    undeprecateWorkflowType: bindOperation(undeprecateWorkflowTypeOperation()),
    /** Remove a tag from a Amazon SWF domain. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation()),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getWorkflowExecutionHistoryPages: bindOperationPages(
      getWorkflowExecutionHistoryOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listActivityTypesPages: bindOperationPages(
      listActivityTypesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listClosedWorkflowExecutionsPages: bindOperationPages(
      listClosedWorkflowExecutionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listDomainsPages: bindOperationPages(listDomainsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listOpenWorkflowExecutionsPages: bindOperationPages(
      listOpenWorkflowExecutionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listWorkflowTypesPages: bindOperationPages(
      listWorkflowTypesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    pollForDecisionTaskPages: bindOperationPages(
      pollForDecisionTaskOperationDefinition,
    ),
  };
});
