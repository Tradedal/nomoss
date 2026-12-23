import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { Empty } from "effect/http-api/HttpApiSchema";
import { encodeKeys } from "effect/Schema";
import { pick } from "effect/Struct";
import {
  AssociateCertificateRequest,
  BadRequestException,
  CancelJobRequest,
  ConflictException,
  CreateJobRequest,
  CreateJobResponseContent,
  CreateJobTemplateRequest,
  CreateJobTemplateResponseContent,
  CreatePresetRequest,
  CreatePresetResponseContent,
  CreateQueueRequest,
  CreateQueueResponseContent,
  CreateResourceShareRequest,
  DeleteJobTemplateRequest,
  DeletePolicyRequest,
  DeletePresetRequest,
  DeleteQueueRequest,
  DescribeEndpointsRequest,
  DescribeEndpointsResponseContent,
  DisassociateCertificateRequest,
  ForbiddenException,
  GetJobRequest,
  GetJobResponseContent,
  GetJobsQueryResultsRequest,
  GetJobsQueryResultsResponseContent,
  GetJobTemplateRequest,
  GetJobTemplateResponseContent,
  GetPolicyRequest,
  GetPolicyResponseContent,
  GetPresetRequest,
  GetPresetResponseContent,
  GetQueueRequest,
  GetQueueResponseContent,
  InternalServerErrorException,
  ListJobsRequest,
  ListJobsResponseContent,
  ListJobTemplatesRequest,
  ListJobTemplatesResponseContent,
  ListPresetsRequest,
  ListPresetsResponseContent,
  ListQueuesRequest,
  ListQueuesResponseContent,
  ListTagsForResourceRequest,
  ListTagsForResourceResponseContent,
  ListVersionsRequest,
  ListVersionsResponseContent,
  NotFoundException,
  ProbeRequest,
  ProbeResponseContent,
  PutPolicyRequest,
  PutPolicyResponseContent,
  SearchJobsRequest,
  SearchJobsResponseContent,
  ServiceQuotaExceededException,
  StartJobsQueryRequest,
  StartJobsQueryResponseContent,
  TagResourceRequest,
  TooManyRequestsException,
  UnprocessableEntityException,
  UntagResourceRequest,
  UpdateJobTemplateRequest,
  UpdateJobTemplateResponseContent,
  UpdatePresetRequest,
  UpdatePresetResponseContent,
  UpdateQueueRequest,
  UpdateQueueResponseContent,
} from "./schemas.js";

export const mediaConvertService: AwsServiceDefinition = {
  service: "com.amazonaws.mediaconvert#MediaConvert",
  version: "2017-08-29",
  protocol: "restJson1",
  signingName: "mediaconvert",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://mediaconvert.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://mediaconvert.{region}.amazonaws.com.cn",
      },
      {
        locations: ["cn-northwest-1"],
        url: "https://subscribe.mediaconvert.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://mediaconvert.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://mediaconvert.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://mediaconvert.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://mediaconvert.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://mediaconvert-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://mediaconvert.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://mediaconvert-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://mediaconvert-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://mediaconvert-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://mediaconvert-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://mediaconvert-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://mediaconvert.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://mediaconvert.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://mediaconvert.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://mediaconvert.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://mediaconvert.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://mediaconvert.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://mediaconvert-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://mediaconvert-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://mediaconvert-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://mediaconvert-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://mediaconvert-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://mediaconvert-fips.{region}.api.amazonwebservices.eu",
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

const mediaConvertErrorBadRequestException = {
  name: "BadRequestException",
  retryable: null,
  schema: BadRequestException,
};

const mediaConvertErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const mediaConvertErrorForbiddenException = {
  name: "ForbiddenException",
  retryable: null,
  schema: ForbiddenException,
};

const mediaConvertErrorInternalServerErrorException = {
  name: "InternalServerErrorException",
  retryable: null,
  schema: InternalServerErrorException,
};

const mediaConvertErrorNotFoundException = {
  name: "NotFoundException",
  retryable: null,
  schema: NotFoundException,
};

const mediaConvertErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const mediaConvertErrorTooManyRequestsException = {
  name: "TooManyRequestsException",
  retryable: null,
  schema: TooManyRequestsException,
};

const mediaConvertErrorUnprocessableEntityException = {
  name: "UnprocessableEntityException",
  retryable: null,
  schema: UnprocessableEntityException,
};

const associateCertificateOperation = () =>
  ({
    name: "AssociateCertificate",
    method: "POST",
    path: "/2017-08-29/certificates",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: AssociateCertificateRequest.mapFields(pick(["arn"])),
    },
    input: AssociateCertificateRequest,
    output: Empty(201),
    errors: [
      mediaConvertErrorBadRequestException,
      mediaConvertErrorConflictException,
      mediaConvertErrorForbiddenException,
      mediaConvertErrorInternalServerErrorException,
      mediaConvertErrorNotFoundException,
      mediaConvertErrorServiceQuotaExceededException,
      mediaConvertErrorTooManyRequestsException,
    ],
  }) as const;

const cancelJobOperation = () =>
  ({
    name: "CancelJob",
    method: "DELETE",
    path: "/2017-08-29/jobs/:Id",
    rest: {
      status: 202,
    },
    requestFields: {
      params: CancelJobRequest.mapFields(pick(["Id"])),
    },
    input: CancelJobRequest,
    output: Empty(202),
    errors: [
      mediaConvertErrorBadRequestException,
      mediaConvertErrorConflictException,
      mediaConvertErrorForbiddenException,
      mediaConvertErrorInternalServerErrorException,
      mediaConvertErrorNotFoundException,
      mediaConvertErrorServiceQuotaExceededException,
      mediaConvertErrorTooManyRequestsException,
    ],
  }) as const;

const createJobOperation = () =>
  ({
    name: "CreateJob",
    method: "POST",
    path: "/2017-08-29/jobs",
    idempotencyTokens: ["clientRequestToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: CreateJobRequest.mapFields(
        pick([
          "priority",
          "elementalInferenceSettings",
          "userMetadata",
          "statusUpdateInterval",
          "jobTemplate",
          "hopDestinations",
          "jobEngineVersion",
          "role",
          "clientRequestToken",
          "accelerationSettings",
          "billingTagsSource",
          "queue",
          "settings",
          "tags",
          "simulateReservedQueue",
        ]),
      ),
    },
    input: CreateJobRequest,
    output: CreateJobResponseContent,
    errors: [
      mediaConvertErrorBadRequestException,
      mediaConvertErrorConflictException,
      mediaConvertErrorForbiddenException,
      mediaConvertErrorInternalServerErrorException,
      mediaConvertErrorNotFoundException,
      mediaConvertErrorServiceQuotaExceededException,
      mediaConvertErrorTooManyRequestsException,
    ],
  }) as const;

const createJobTemplateOperation = () =>
  ({
    name: "CreateJobTemplate",
    method: "POST",
    path: "/2017-08-29/jobTemplates",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: CreateJobTemplateRequest.mapFields(
        pick([
          "category",
          "description",
          "accelerationSettings",
          "priority",
          "elementalInferenceSettings",
          "statusUpdateInterval",
          "queue",
          "hopDestinations",
          "settings",
          "tags",
          "name",
        ]),
      ),
    },
    input: CreateJobTemplateRequest,
    output: CreateJobTemplateResponseContent,
    errors: [
      mediaConvertErrorBadRequestException,
      mediaConvertErrorConflictException,
      mediaConvertErrorForbiddenException,
      mediaConvertErrorInternalServerErrorException,
      mediaConvertErrorNotFoundException,
      mediaConvertErrorServiceQuotaExceededException,
      mediaConvertErrorTooManyRequestsException,
    ],
  }) as const;

const createPresetOperation = () =>
  ({
    name: "CreatePreset",
    method: "POST",
    path: "/2017-08-29/presets",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: CreatePresetRequest.mapFields(
        pick(["category", "description", "settings", "tags", "name"]),
      ),
    },
    input: CreatePresetRequest,
    output: CreatePresetResponseContent,
    errors: [
      mediaConvertErrorBadRequestException,
      mediaConvertErrorConflictException,
      mediaConvertErrorForbiddenException,
      mediaConvertErrorInternalServerErrorException,
      mediaConvertErrorNotFoundException,
      mediaConvertErrorServiceQuotaExceededException,
      mediaConvertErrorTooManyRequestsException,
    ],
  }) as const;

const createQueueOperation = () =>
  ({
    name: "CreateQueue",
    method: "POST",
    path: "/2017-08-29/queues",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: CreateQueueRequest.mapFields(
        pick([
          "status",
          "description",
          "pricingPlan",
          "maximumConcurrentFeeds",
          "reservationPlanSettings",
          "tags",
          "concurrentJobs",
          "name",
        ]),
      ),
    },
    input: CreateQueueRequest,
    output: CreateQueueResponseContent,
    errors: [
      mediaConvertErrorBadRequestException,
      mediaConvertErrorConflictException,
      mediaConvertErrorForbiddenException,
      mediaConvertErrorInternalServerErrorException,
      mediaConvertErrorNotFoundException,
      mediaConvertErrorServiceQuotaExceededException,
      mediaConvertErrorTooManyRequestsException,
    ],
  }) as const;

const createResourceShareOperation = () =>
  ({
    name: "CreateResourceShare",
    method: "POST",
    path: "/2017-08-29/resourceShares",
    rest: {
      status: 202,
    },
    requestFields: {
      payload: CreateResourceShareRequest.mapFields(
        pick(["supportCaseId", "jobId"]),
      ),
    },
    input: CreateResourceShareRequest,
    output: Empty(202),
    errors: [
      mediaConvertErrorBadRequestException,
      mediaConvertErrorConflictException,
      mediaConvertErrorForbiddenException,
      mediaConvertErrorInternalServerErrorException,
      mediaConvertErrorNotFoundException,
      mediaConvertErrorServiceQuotaExceededException,
      mediaConvertErrorTooManyRequestsException,
    ],
  }) as const;

const deleteJobTemplateOperation = () =>
  ({
    name: "DeleteJobTemplate",
    method: "DELETE",
    path: "/2017-08-29/jobTemplates/:Name",
    rest: {
      status: 202,
    },
    requestFields: {
      params: DeleteJobTemplateRequest.mapFields(pick(["Name"])),
    },
    input: DeleteJobTemplateRequest,
    output: Empty(202),
    errors: [
      mediaConvertErrorBadRequestException,
      mediaConvertErrorConflictException,
      mediaConvertErrorForbiddenException,
      mediaConvertErrorInternalServerErrorException,
      mediaConvertErrorNotFoundException,
      mediaConvertErrorServiceQuotaExceededException,
      mediaConvertErrorTooManyRequestsException,
    ],
  }) as const;

const deletePolicyOperation = () =>
  ({
    name: "DeletePolicy",
    method: "DELETE",
    path: "/2017-08-29/policy",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: DeletePolicyRequest,
    output: Empty(200),
    errors: [
      mediaConvertErrorBadRequestException,
      mediaConvertErrorConflictException,
      mediaConvertErrorForbiddenException,
      mediaConvertErrorInternalServerErrorException,
      mediaConvertErrorNotFoundException,
      mediaConvertErrorServiceQuotaExceededException,
      mediaConvertErrorTooManyRequestsException,
    ],
  }) as const;

const deletePresetOperation = () =>
  ({
    name: "DeletePreset",
    method: "DELETE",
    path: "/2017-08-29/presets/:Name",
    rest: {
      status: 202,
    },
    requestFields: {
      params: DeletePresetRequest.mapFields(pick(["Name"])),
    },
    input: DeletePresetRequest,
    output: Empty(202),
    errors: [
      mediaConvertErrorBadRequestException,
      mediaConvertErrorConflictException,
      mediaConvertErrorForbiddenException,
      mediaConvertErrorInternalServerErrorException,
      mediaConvertErrorNotFoundException,
      mediaConvertErrorServiceQuotaExceededException,
      mediaConvertErrorTooManyRequestsException,
    ],
  }) as const;

const deleteQueueOperation = () =>
  ({
    name: "DeleteQueue",
    method: "DELETE",
    path: "/2017-08-29/queues/:Name",
    rest: {
      status: 202,
    },
    requestFields: {
      params: DeleteQueueRequest.mapFields(pick(["Name"])),
    },
    input: DeleteQueueRequest,
    output: Empty(202),
    errors: [
      mediaConvertErrorBadRequestException,
      mediaConvertErrorConflictException,
      mediaConvertErrorForbiddenException,
      mediaConvertErrorInternalServerErrorException,
      mediaConvertErrorNotFoundException,
      mediaConvertErrorServiceQuotaExceededException,
      mediaConvertErrorTooManyRequestsException,
    ],
  }) as const;

const describeEndpointsOperation = () =>
  ({
    name: "DescribeEndpoints",
    method: "POST",
    path: "/2017-08-29/endpoints",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: DescribeEndpointsRequest.mapFields(
        pick(["nextToken", "maxResults", "mode"]),
      ),
    },
    input: DescribeEndpointsRequest,
    output: DescribeEndpointsResponseContent,
    errors: [
      mediaConvertErrorBadRequestException,
      mediaConvertErrorConflictException,
      mediaConvertErrorForbiddenException,
      mediaConvertErrorInternalServerErrorException,
      mediaConvertErrorNotFoundException,
      mediaConvertErrorServiceQuotaExceededException,
      mediaConvertErrorTooManyRequestsException,
    ],
  }) as const;

const disassociateCertificateOperation = () =>
  ({
    name: "DisassociateCertificate",
    method: "DELETE",
    path: "/2017-08-29/certificates/:Arn",
    rest: {
      status: 202,
    },
    requestFields: {
      params: DisassociateCertificateRequest.mapFields(pick(["Arn"])),
    },
    input: DisassociateCertificateRequest,
    output: Empty(202),
    errors: [
      mediaConvertErrorBadRequestException,
      mediaConvertErrorConflictException,
      mediaConvertErrorForbiddenException,
      mediaConvertErrorInternalServerErrorException,
      mediaConvertErrorNotFoundException,
      mediaConvertErrorServiceQuotaExceededException,
      mediaConvertErrorTooManyRequestsException,
    ],
  }) as const;

const getJobOperation = () =>
  ({
    name: "GetJob",
    method: "GET",
    path: "/2017-08-29/jobs/:Id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetJobRequest.mapFields(pick(["Id"])),
    },
    input: GetJobRequest,
    output: GetJobResponseContent,
    errors: [
      mediaConvertErrorBadRequestException,
      mediaConvertErrorConflictException,
      mediaConvertErrorForbiddenException,
      mediaConvertErrorInternalServerErrorException,
      mediaConvertErrorNotFoundException,
      mediaConvertErrorServiceQuotaExceededException,
      mediaConvertErrorTooManyRequestsException,
    ],
  }) as const;

const getJobTemplateOperation = () =>
  ({
    name: "GetJobTemplate",
    method: "GET",
    path: "/2017-08-29/jobTemplates/:Name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetJobTemplateRequest.mapFields(pick(["Name"])),
    },
    input: GetJobTemplateRequest,
    output: GetJobTemplateResponseContent,
    errors: [
      mediaConvertErrorBadRequestException,
      mediaConvertErrorConflictException,
      mediaConvertErrorForbiddenException,
      mediaConvertErrorInternalServerErrorException,
      mediaConvertErrorNotFoundException,
      mediaConvertErrorServiceQuotaExceededException,
      mediaConvertErrorTooManyRequestsException,
    ],
  }) as const;

const getJobsQueryResultsOperation = () =>
  ({
    name: "GetJobsQueryResults",
    method: "GET",
    path: "/2017-08-29/jobsQueries/:Id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetJobsQueryResultsRequest.mapFields(pick(["Id"])),
    },
    input: GetJobsQueryResultsRequest,
    output: GetJobsQueryResultsResponseContent,
    errors: [
      mediaConvertErrorBadRequestException,
      mediaConvertErrorConflictException,
      mediaConvertErrorForbiddenException,
      mediaConvertErrorInternalServerErrorException,
      mediaConvertErrorNotFoundException,
      mediaConvertErrorServiceQuotaExceededException,
      mediaConvertErrorTooManyRequestsException,
    ],
  }) as const;

const getPolicyOperation = () =>
  ({
    name: "GetPolicy",
    method: "GET",
    path: "/2017-08-29/policy",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: GetPolicyRequest,
    output: GetPolicyResponseContent,
    errors: [
      mediaConvertErrorBadRequestException,
      mediaConvertErrorConflictException,
      mediaConvertErrorForbiddenException,
      mediaConvertErrorInternalServerErrorException,
      mediaConvertErrorNotFoundException,
      mediaConvertErrorServiceQuotaExceededException,
      mediaConvertErrorTooManyRequestsException,
    ],
  }) as const;

const getPresetOperation = () =>
  ({
    name: "GetPreset",
    method: "GET",
    path: "/2017-08-29/presets/:Name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetPresetRequest.mapFields(pick(["Name"])),
    },
    input: GetPresetRequest,
    output: GetPresetResponseContent,
    errors: [
      mediaConvertErrorBadRequestException,
      mediaConvertErrorConflictException,
      mediaConvertErrorForbiddenException,
      mediaConvertErrorInternalServerErrorException,
      mediaConvertErrorNotFoundException,
      mediaConvertErrorServiceQuotaExceededException,
      mediaConvertErrorTooManyRequestsException,
    ],
  }) as const;

const getQueueOperation = () =>
  ({
    name: "GetQueue",
    method: "GET",
    path: "/2017-08-29/queues/:Name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetQueueRequest.mapFields(pick(["Name"])),
    },
    input: GetQueueRequest,
    output: GetQueueResponseContent,
    errors: [
      mediaConvertErrorBadRequestException,
      mediaConvertErrorConflictException,
      mediaConvertErrorForbiddenException,
      mediaConvertErrorInternalServerErrorException,
      mediaConvertErrorNotFoundException,
      mediaConvertErrorServiceQuotaExceededException,
      mediaConvertErrorTooManyRequestsException,
    ],
  }) as const;

const listJobTemplatesOperation = () =>
  ({
    name: "ListJobTemplates",
    method: "GET",
    path: "/2017-08-29/jobTemplates",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListJobTemplatesRequest.mapFields(
        pick(["Order", "Category", "NextToken", "MaxResults", "ListBy"]),
      ).pipe(
        encodeKeys({
          Order: "order",
          Category: "category",
          NextToken: "nextToken",
          MaxResults: "maxResults",
          ListBy: "listBy",
        }),
      ),
    },
    input: ListJobTemplatesRequest,
    output: ListJobTemplatesResponseContent,
    errors: [
      mediaConvertErrorBadRequestException,
      mediaConvertErrorConflictException,
      mediaConvertErrorForbiddenException,
      mediaConvertErrorInternalServerErrorException,
      mediaConvertErrorNotFoundException,
      mediaConvertErrorServiceQuotaExceededException,
      mediaConvertErrorTooManyRequestsException,
    ],
  }) as const;

const listJobsOperation = () =>
  ({
    name: "ListJobs",
    method: "GET",
    path: "/2017-08-29/jobs",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListJobsRequest.mapFields(
        pick(["Order", "Status", "NextToken", "MaxResults", "Queue"]),
      ).pipe(
        encodeKeys({
          Order: "order",
          Status: "status",
          NextToken: "nextToken",
          MaxResults: "maxResults",
          Queue: "queue",
        }),
      ),
    },
    input: ListJobsRequest,
    output: ListJobsResponseContent,
    errors: [
      mediaConvertErrorBadRequestException,
      mediaConvertErrorConflictException,
      mediaConvertErrorForbiddenException,
      mediaConvertErrorInternalServerErrorException,
      mediaConvertErrorNotFoundException,
      mediaConvertErrorServiceQuotaExceededException,
      mediaConvertErrorTooManyRequestsException,
    ],
  }) as const;

const listPresetsOperation = () =>
  ({
    name: "ListPresets",
    method: "GET",
    path: "/2017-08-29/presets",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListPresetsRequest.mapFields(
        pick(["Order", "Category", "NextToken", "MaxResults", "ListBy"]),
      ).pipe(
        encodeKeys({
          Order: "order",
          Category: "category",
          NextToken: "nextToken",
          MaxResults: "maxResults",
          ListBy: "listBy",
        }),
      ),
    },
    input: ListPresetsRequest,
    output: ListPresetsResponseContent,
    errors: [
      mediaConvertErrorBadRequestException,
      mediaConvertErrorConflictException,
      mediaConvertErrorForbiddenException,
      mediaConvertErrorInternalServerErrorException,
      mediaConvertErrorNotFoundException,
      mediaConvertErrorServiceQuotaExceededException,
      mediaConvertErrorTooManyRequestsException,
    ],
  }) as const;

const listQueuesOperation = () =>
  ({
    name: "ListQueues",
    method: "GET",
    path: "/2017-08-29/queues",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListQueuesRequest.mapFields(
        pick(["Order", "NextToken", "MaxResults", "ListBy"]),
      ).pipe(
        encodeKeys({
          Order: "order",
          NextToken: "nextToken",
          MaxResults: "maxResults",
          ListBy: "listBy",
        }),
      ),
    },
    input: ListQueuesRequest,
    output: ListQueuesResponseContent,
    errors: [
      mediaConvertErrorBadRequestException,
      mediaConvertErrorConflictException,
      mediaConvertErrorForbiddenException,
      mediaConvertErrorInternalServerErrorException,
      mediaConvertErrorNotFoundException,
      mediaConvertErrorServiceQuotaExceededException,
      mediaConvertErrorTooManyRequestsException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/2017-08-29/tags/:Arn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListTagsForResourceRequest.mapFields(pick(["Arn"])),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponseContent,
    errors: [
      mediaConvertErrorBadRequestException,
      mediaConvertErrorConflictException,
      mediaConvertErrorForbiddenException,
      mediaConvertErrorInternalServerErrorException,
      mediaConvertErrorNotFoundException,
      mediaConvertErrorServiceQuotaExceededException,
      mediaConvertErrorTooManyRequestsException,
    ],
  }) as const;

const listVersionsOperation = () =>
  ({
    name: "ListVersions",
    method: "GET",
    path: "/2017-08-29/versions",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListVersionsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListVersionsRequest,
    output: ListVersionsResponseContent,
    errors: [
      mediaConvertErrorBadRequestException,
      mediaConvertErrorConflictException,
      mediaConvertErrorForbiddenException,
      mediaConvertErrorInternalServerErrorException,
      mediaConvertErrorNotFoundException,
      mediaConvertErrorServiceQuotaExceededException,
      mediaConvertErrorTooManyRequestsException,
    ],
  }) as const;

const probeOperation = () =>
  ({
    name: "Probe",
    method: "POST",
    path: "/2017-08-29/probe",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ProbeRequest.mapFields(pick(["inputFiles"])),
    },
    input: ProbeRequest,
    output: ProbeResponseContent,
    errors: [
      mediaConvertErrorBadRequestException,
      mediaConvertErrorConflictException,
      mediaConvertErrorForbiddenException,
      mediaConvertErrorInternalServerErrorException,
      mediaConvertErrorNotFoundException,
      mediaConvertErrorServiceQuotaExceededException,
      mediaConvertErrorTooManyRequestsException,
      mediaConvertErrorUnprocessableEntityException,
    ],
  }) as const;

const putPolicyOperation = () =>
  ({
    name: "PutPolicy",
    method: "PUT",
    path: "/2017-08-29/policy",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: PutPolicyRequest.mapFields(pick(["policy"])),
    },
    input: PutPolicyRequest,
    output: PutPolicyResponseContent,
    errors: [
      mediaConvertErrorBadRequestException,
      mediaConvertErrorConflictException,
      mediaConvertErrorForbiddenException,
      mediaConvertErrorInternalServerErrorException,
      mediaConvertErrorNotFoundException,
      mediaConvertErrorServiceQuotaExceededException,
      mediaConvertErrorTooManyRequestsException,
    ],
  }) as const;

const searchJobsOperation = () =>
  ({
    name: "SearchJobs",
    method: "GET",
    path: "/2017-08-29/search",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: SearchJobsRequest.mapFields(
        pick([
          "Order",
          "Status",
          "NextToken",
          "MaxResults",
          "Queue",
          "InputFile",
        ]),
      ).pipe(
        encodeKeys({
          Order: "order",
          Status: "status",
          NextToken: "nextToken",
          MaxResults: "maxResults",
          Queue: "queue",
          InputFile: "inputFile",
        }),
      ),
    },
    input: SearchJobsRequest,
    output: SearchJobsResponseContent,
    errors: [
      mediaConvertErrorBadRequestException,
      mediaConvertErrorConflictException,
      mediaConvertErrorForbiddenException,
      mediaConvertErrorInternalServerErrorException,
      mediaConvertErrorNotFoundException,
      mediaConvertErrorServiceQuotaExceededException,
      mediaConvertErrorTooManyRequestsException,
    ],
  }) as const;

const startJobsQueryOperation = () =>
  ({
    name: "StartJobsQuery",
    method: "POST",
    path: "/2017-08-29/jobsQueries",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: StartJobsQueryRequest.mapFields(
        pick(["order", "nextToken", "maxResults", "filterList"]),
      ),
    },
    input: StartJobsQueryRequest,
    output: StartJobsQueryResponseContent,
    errors: [
      mediaConvertErrorBadRequestException,
      mediaConvertErrorConflictException,
      mediaConvertErrorForbiddenException,
      mediaConvertErrorInternalServerErrorException,
      mediaConvertErrorNotFoundException,
      mediaConvertErrorServiceQuotaExceededException,
      mediaConvertErrorTooManyRequestsException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/2017-08-29/tags",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: TagResourceRequest.mapFields(pick(["arn", "tags"])),
    },
    input: TagResourceRequest,
    output: Empty(200),
    errors: [
      mediaConvertErrorBadRequestException,
      mediaConvertErrorConflictException,
      mediaConvertErrorForbiddenException,
      mediaConvertErrorInternalServerErrorException,
      mediaConvertErrorNotFoundException,
      mediaConvertErrorServiceQuotaExceededException,
      mediaConvertErrorTooManyRequestsException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "PUT",
    path: "/2017-08-29/tags/:Arn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UntagResourceRequest.mapFields(pick(["Arn"])),
      payload: UntagResourceRequest.mapFields(pick(["tagKeys"])),
    },
    input: UntagResourceRequest,
    output: Empty(200),
    errors: [
      mediaConvertErrorBadRequestException,
      mediaConvertErrorConflictException,
      mediaConvertErrorForbiddenException,
      mediaConvertErrorInternalServerErrorException,
      mediaConvertErrorNotFoundException,
      mediaConvertErrorServiceQuotaExceededException,
      mediaConvertErrorTooManyRequestsException,
    ],
  }) as const;

const updateJobTemplateOperation = () =>
  ({
    name: "UpdateJobTemplate",
    method: "PUT",
    path: "/2017-08-29/jobTemplates/:Name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateJobTemplateRequest.mapFields(pick(["Name"])),
      payload: UpdateJobTemplateRequest.mapFields(
        pick([
          "category",
          "description",
          "accelerationSettings",
          "priority",
          "elementalInferenceSettings",
          "statusUpdateInterval",
          "queue",
          "hopDestinations",
          "settings",
        ]),
      ),
    },
    input: UpdateJobTemplateRequest,
    output: UpdateJobTemplateResponseContent,
    errors: [
      mediaConvertErrorBadRequestException,
      mediaConvertErrorConflictException,
      mediaConvertErrorForbiddenException,
      mediaConvertErrorInternalServerErrorException,
      mediaConvertErrorNotFoundException,
      mediaConvertErrorServiceQuotaExceededException,
      mediaConvertErrorTooManyRequestsException,
    ],
  }) as const;

const updatePresetOperation = () =>
  ({
    name: "UpdatePreset",
    method: "PUT",
    path: "/2017-08-29/presets/:Name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdatePresetRequest.mapFields(pick(["Name"])),
      payload: UpdatePresetRequest.mapFields(
        pick(["category", "description", "settings"]),
      ),
    },
    input: UpdatePresetRequest,
    output: UpdatePresetResponseContent,
    errors: [
      mediaConvertErrorBadRequestException,
      mediaConvertErrorConflictException,
      mediaConvertErrorForbiddenException,
      mediaConvertErrorInternalServerErrorException,
      mediaConvertErrorNotFoundException,
      mediaConvertErrorServiceQuotaExceededException,
      mediaConvertErrorTooManyRequestsException,
    ],
  }) as const;

const updateQueueOperation = () =>
  ({
    name: "UpdateQueue",
    method: "PUT",
    path: "/2017-08-29/queues/:Name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateQueueRequest.mapFields(pick(["Name"])),
      payload: UpdateQueueRequest.mapFields(
        pick([
          "status",
          "description",
          "maximumConcurrentFeeds",
          "reservationPlanSettings",
          "concurrentJobs",
        ]),
      ),
    },
    input: UpdateQueueRequest,
    output: UpdateQueueResponseContent,
    errors: [
      mediaConvertErrorBadRequestException,
      mediaConvertErrorConflictException,
      mediaConvertErrorForbiddenException,
      mediaConvertErrorInternalServerErrorException,
      mediaConvertErrorNotFoundException,
      mediaConvertErrorServiceQuotaExceededException,
      mediaConvertErrorTooManyRequestsException,
    ],
  }) as const;

/** Associates an AWS Certificate Manager (ACM) Amazon Resource Name (ARN) with AWS Elemental MediaConvert. Success means AWS accepted the request. */
export const makeAssociateCertificate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConvertService)(associateCertificateOperation()),
  );

/** Permanently cancel a job. Once you have canceled a job, you can't start it again. Success means AWS accepted the request. */
export const makeCancelJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConvertService)(cancelJobOperation()),
  );

/** Create a new transcoding job. For information about jobs and job settings, see the User Guide at http://docs.aws.amazon.com/mediaconvert/latest/ug/what-is.html */
export const makeCreateJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConvertService)(createJobOperation()),
  );

/** Create a new job template. For information about job templates see the User Guide at http://docs.aws.amazon.com/mediaconvert/latest/ug/what-is.html */
export const makeCreateJobTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConvertService)(createJobTemplateOperation()),
  );

/** Create a new preset. For information about job templates see the User Guide at http://docs.aws.amazon.com/mediaconvert/latest/ug/what-is.html */
export const makeCreatePreset = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConvertService)(createPresetOperation()),
  );

/** Create a new transcoding queue. For information about queues, see Working With Queues in the User Guide at https://docs.aws.amazon.com/mediaconvert/latest/ug/working-with-queues.html */
export const makeCreateQueue = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConvertService)(createQueueOperation()),
  );

/** Create a new resource share request for MediaConvert resources with AWS Support. Success means AWS accepted the request. */
export const makeCreateResourceShare = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConvertService)(createResourceShareOperation()),
  );

/** Permanently delete a job template you have created. Success means AWS accepted the request. */
export const makeDeleteJobTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConvertService)(deleteJobTemplateOperation()),
  );

/** Permanently delete a policy that you created. Success means AWS accepted the request. */
export const makeDeletePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConvertService)(deletePolicyOperation()),
  );

/** Permanently delete a preset you have created. Success means AWS accepted the request. */
export const makeDeletePreset = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConvertService)(deletePresetOperation()),
  );

/** Permanently delete a queue you have created. Success means AWS accepted the request. */
export const makeDeleteQueue = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConvertService)(deleteQueueOperation()),
  );

/** Send a request with an empty body to the regional API endpoint to get your account API endpoint. Note that DescribeEndpoints is no longer required. We recommend that you send your requests directly to the regional endpoint instead. This call returns one page. Use describeEndpointsPages to read subsequent pages. */
export const makeDescribeEndpoints = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConvertService)(describeEndpointsOperation()),
  );

/** Removes an association between the Amazon Resource Name (ARN) of an AWS Certificate Manager (ACM) certificate and an AWS Elemental MediaConvert resource. Success means AWS accepted the request. */
export const makeDisassociateCertificate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConvertService)(disassociateCertificateOperation()),
  );

/** Retrieve the JSON for a specific transcoding job. */
export const makeGetJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConvertService)(getJobOperation()),
  );

/** Retrieve the JSON for a specific job template. */
export const makeGetJobTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConvertService)(getJobTemplateOperation()),
  );

/** Retrieve a JSON array of up to twenty of your most recent jobs matched by a jobs query. */
export const makeGetJobsQueryResults = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConvertService)(getJobsQueryResultsOperation()),
  );

/** Retrieve the JSON for your policy. */
export const makeGetPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConvertService)(getPolicyOperation()),
  );

/** Retrieve the JSON for a specific preset. */
export const makeGetPreset = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConvertService)(getPresetOperation()),
  );

/** Retrieve the JSON for a specific queue. */
export const makeGetQueue = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConvertService)(getQueueOperation()),
  );

/** Retrieve a JSON array of up to twenty of your job templates. This will return the templates themselves, not just a list of them. To retrieve the next twenty templates, use the nextToken string returned with the array This call returns one page. Use listJobTemplatesPages to read subsequent pages. */
export const makeListJobTemplates = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConvertService)(listJobTemplatesOperation()),
  );

/** Retrieve a JSON array of up to twenty of your most recently created jobs. This array includes in-process, completed, and errored jobs. This will return the jobs themselves, not just a list of the jobs. To retrieve the twenty next most recent jobs, use the nextToken string returned with the array. This call returns one page. Use listJobsPages to read subsequent pages. */
export const makeListJobs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConvertService)(listJobsOperation()),
  );

/** Retrieve a JSON array of up to twenty of your presets. This will return the presets themselves, not just a list of them. To retrieve the next twenty presets, use the nextToken string returned with the array. This call returns one page. Use listPresetsPages to read subsequent pages. */
export const makeListPresets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConvertService)(listPresetsOperation()),
  );

/** Retrieve a JSON array of up to twenty of your queues. This will return the queues themselves, not just a list of them. To retrieve the next twenty queues, use the nextToken string returned with the array. This call returns one page. Use listQueuesPages to read subsequent pages. */
export const makeListQueues = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConvertService)(listQueuesOperation()),
  );

/** Retrieve the tags for a MediaConvert resource. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConvertService)(listTagsForResourceOperation()),
  );

/** Retrieve a JSON array of all available Job engine versions and the date they expire. This call returns one page. Use listVersionsPages to read subsequent pages. */
export const makeListVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConvertService)(listVersionsOperation()),
  );

/** Use Probe to obtain detailed information about your input media files. Probe returns a JSON that includes container, codec, frame rate, resolution, track count, audio layout, captions, and more. You can use this information to learn more about your media files, or to help make decisions while automating your transcoding workflow. Probe supports the following input container formats: MP4, QuickTime (MOV), 3GP, 3G2, Matroska (MKV), WebM, MXF, MPEG-TS, MPEG-PS, AVI, WAV, MP3, FLAC, Ogg, and ASF (Windows Media / WMA). The fields that Probe returns vary by container and codec. A field isn't returned when the source doesn't contain it, or when it isn't available for that container and codec. */
export const makeProbe = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConvertService)(probeOperation()),
  );

/** Create or change your policy. For more information about policies, see the user guide at http://docs.aws.amazon.com/mediaconvert/latest/ug/what-is.html */
export const makePutPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConvertService)(putPolicyOperation()),
  );

/** Retrieve a JSON array that includes job details for up to twenty of your most recent jobs. Optionally filter results further according to input file, queue, or status. To retrieve the twenty next most recent jobs, use the nextToken string returned with the array. This call returns one page. Use searchJobsPages to read subsequent pages. */
export const makeSearchJobs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConvertService)(searchJobsOperation()),
  );

/** Start an asynchronous jobs query using the provided filters. To receive the list of jobs that match your query, call the GetJobsQueryResults API using the query ID returned by this API. */
export const makeStartJobsQuery = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConvertService)(startJobsQueryOperation()),
  );

/** Add tags to a MediaConvert queue, preset, job, or job template. For information about tagging, see the User Guide at https://docs.aws.amazon.com/mediaconvert/latest/ug/tagging-mediaconvert-resources.html. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConvertService)(tagResourceOperation()),
  );

/** Remove tags from a MediaConvert queue, preset, job, or job template. For information about tagging, see the User Guide at https://docs.aws.amazon.com/mediaconvert/latest/ug/tagging-mediaconvert-resources.html. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConvertService)(untagResourceOperation()),
  );

/** Modify one of your existing job templates. */
export const makeUpdateJobTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConvertService)(updateJobTemplateOperation()),
  );

/** Modify one of your existing presets. */
export const makeUpdatePreset = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConvertService)(updatePresetOperation()),
  );

/** Modify one of your existing queues. */
export const makeUpdateQueue = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaConvertService)(updateQueueOperation()),
  );

/** The makeMediaConvertClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeMediaConvertClient = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(mediaConvertService);
  const bindOperationPages = aws.bindOperationPages(mediaConvertService);
  const describeEndpointsOperationDefinition = describeEndpointsOperation();
  const listJobTemplatesOperationDefinition = listJobTemplatesOperation();
  const listJobsOperationDefinition = listJobsOperation();
  const listPresetsOperationDefinition = listPresetsOperation();
  const listQueuesOperationDefinition = listQueuesOperation();
  const listVersionsOperationDefinition = listVersionsOperation();
  const searchJobsOperationDefinition = searchJobsOperation();
  return {
    /** Associates an AWS Certificate Manager (ACM) Amazon Resource Name (ARN) with AWS Elemental MediaConvert. Success means AWS accepted the request. */
    associateCertificate: bindOperation(associateCertificateOperation()),
    /** Permanently cancel a job. Once you have canceled a job, you can't start it again. Success means AWS accepted the request. */
    cancelJob: bindOperation(cancelJobOperation()),
    /** Create a new transcoding job. For information about jobs and job settings, see the User Guide at http://docs.aws.amazon.com/mediaconvert/latest/ug/what-is.html */
    createJob: bindOperation(createJobOperation()),
    /** Create a new job template. For information about job templates see the User Guide at http://docs.aws.amazon.com/mediaconvert/latest/ug/what-is.html */
    createJobTemplate: bindOperation(createJobTemplateOperation()),
    /** Create a new preset. For information about job templates see the User Guide at http://docs.aws.amazon.com/mediaconvert/latest/ug/what-is.html */
    createPreset: bindOperation(createPresetOperation()),
    /** Create a new transcoding queue. For information about queues, see Working With Queues in the User Guide at https://docs.aws.amazon.com/mediaconvert/latest/ug/working-with-queues.html */
    createQueue: bindOperation(createQueueOperation()),
    /** Create a new resource share request for MediaConvert resources with AWS Support. Success means AWS accepted the request. */
    createResourceShare: bindOperation(createResourceShareOperation()),
    /** Permanently delete a job template you have created. Success means AWS accepted the request. */
    deleteJobTemplate: bindOperation(deleteJobTemplateOperation()),
    /** Permanently delete a policy that you created. Success means AWS accepted the request. */
    deletePolicy: bindOperation(deletePolicyOperation()),
    /** Permanently delete a preset you have created. Success means AWS accepted the request. */
    deletePreset: bindOperation(deletePresetOperation()),
    /** Permanently delete a queue you have created. Success means AWS accepted the request. */
    deleteQueue: bindOperation(deleteQueueOperation()),
    /** Send a request with an empty body to the regional API endpoint to get your account API endpoint. Note that DescribeEndpoints is no longer required. We recommend that you send your requests directly to the regional endpoint instead. This call returns one page. Use describeEndpointsPages to read subsequent pages. */
    describeEndpoints: bindOperation(describeEndpointsOperationDefinition),
    /** Removes an association between the Amazon Resource Name (ARN) of an AWS Certificate Manager (ACM) certificate and an AWS Elemental MediaConvert resource. Success means AWS accepted the request. */
    disassociateCertificate: bindOperation(disassociateCertificateOperation()),
    /** Retrieve the JSON for a specific transcoding job. */
    getJob: bindOperation(getJobOperation()),
    /** Retrieve the JSON for a specific job template. */
    getJobTemplate: bindOperation(getJobTemplateOperation()),
    /** Retrieve a JSON array of up to twenty of your most recent jobs matched by a jobs query. */
    getJobsQueryResults: bindOperation(getJobsQueryResultsOperation()),
    /** Retrieve the JSON for your policy. */
    getPolicy: bindOperation(getPolicyOperation()),
    /** Retrieve the JSON for a specific preset. */
    getPreset: bindOperation(getPresetOperation()),
    /** Retrieve the JSON for a specific queue. */
    getQueue: bindOperation(getQueueOperation()),
    /** Retrieve a JSON array of up to twenty of your job templates. This will return the templates themselves, not just a list of them. To retrieve the next twenty templates, use the nextToken string returned with the array This call returns one page. Use listJobTemplatesPages to read subsequent pages. */
    listJobTemplates: bindOperation(listJobTemplatesOperationDefinition),
    /** Retrieve a JSON array of up to twenty of your most recently created jobs. This array includes in-process, completed, and errored jobs. This will return the jobs themselves, not just a list of the jobs. To retrieve the twenty next most recent jobs, use the nextToken string returned with the array. This call returns one page. Use listJobsPages to read subsequent pages. */
    listJobs: bindOperation(listJobsOperationDefinition),
    /** Retrieve a JSON array of up to twenty of your presets. This will return the presets themselves, not just a list of them. To retrieve the next twenty presets, use the nextToken string returned with the array. This call returns one page. Use listPresetsPages to read subsequent pages. */
    listPresets: bindOperation(listPresetsOperationDefinition),
    /** Retrieve a JSON array of up to twenty of your queues. This will return the queues themselves, not just a list of them. To retrieve the next twenty queues, use the nextToken string returned with the array. This call returns one page. Use listQueuesPages to read subsequent pages. */
    listQueues: bindOperation(listQueuesOperationDefinition),
    /** Retrieve the tags for a MediaConvert resource. */
    listTagsForResource: bindOperation(listTagsForResourceOperation()),
    /** Retrieve a JSON array of all available Job engine versions and the date they expire. This call returns one page. Use listVersionsPages to read subsequent pages. */
    listVersions: bindOperation(listVersionsOperationDefinition),
    /** Use Probe to obtain detailed information about your input media files. Probe returns a JSON that includes container, codec, frame rate, resolution, track count, audio layout, captions, and more. You can use this information to learn more about your media files, or to help make decisions while automating your transcoding workflow. Probe supports the following input container formats: MP4, QuickTime (MOV), 3GP, 3G2, Matroska (MKV), WebM, MXF, MPEG-TS, MPEG-PS, AVI, WAV, MP3, FLAC, Ogg, and ASF (Windows Media / WMA). The fields that Probe returns vary by container and codec. A field isn't returned when the source doesn't contain it, or when it isn't available for that container and codec. */
    probe: bindOperation(probeOperation()),
    /** Create or change your policy. For more information about policies, see the user guide at http://docs.aws.amazon.com/mediaconvert/latest/ug/what-is.html */
    putPolicy: bindOperation(putPolicyOperation()),
    /** Retrieve a JSON array that includes job details for up to twenty of your most recent jobs. Optionally filter results further according to input file, queue, or status. To retrieve the twenty next most recent jobs, use the nextToken string returned with the array. This call returns one page. Use searchJobsPages to read subsequent pages. */
    searchJobs: bindOperation(searchJobsOperationDefinition),
    /** Start an asynchronous jobs query using the provided filters. To receive the list of jobs that match your query, call the GetJobsQueryResults API using the query ID returned by this API. */
    startJobsQuery: bindOperation(startJobsQueryOperation()),
    /** Add tags to a MediaConvert queue, preset, job, or job template. For information about tagging, see the User Guide at https://docs.aws.amazon.com/mediaconvert/latest/ug/tagging-mediaconvert-resources.html. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation()),
    /** Remove tags from a MediaConvert queue, preset, job, or job template. For information about tagging, see the User Guide at https://docs.aws.amazon.com/mediaconvert/latest/ug/tagging-mediaconvert-resources.html. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation()),
    /** Modify one of your existing job templates. */
    updateJobTemplate: bindOperation(updateJobTemplateOperation()),
    /** Modify one of your existing presets. */
    updatePreset: bindOperation(updatePresetOperation()),
    /** Modify one of your existing queues. */
    updateQueue: bindOperation(updateQueueOperation()),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeEndpointsPages: bindOperationPages(
      describeEndpointsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listJobTemplatesPages: bindOperationPages(
      listJobTemplatesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listJobsPages: bindOperationPages(listJobsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPresetsPages: bindOperationPages(listPresetsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listQueuesPages: bindOperationPages(listQueuesOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listVersionsPages: bindOperationPages(listVersionsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    searchJobsPages: bindOperationPages(searchJobsOperationDefinition),
  };
});
