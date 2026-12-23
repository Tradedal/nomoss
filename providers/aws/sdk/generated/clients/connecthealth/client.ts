import { readAwsEventStream } from "@nomoss/aws-sdk-core/event-stream";
import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonEventPayload } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { flow } from "effect/Function";
import {
  Empty,
  StreamUint8Array,
  WithHeaders,
} from "effect/http-api/HttpApiSchema";
import {
  encodeKeys,
  Literal,
  requiredKey,
  Struct,
  toCodecStringTree,
  toTaggedUnion,
  Union,
} from "effect/Schema";
import { assign, pick } from "effect/Struct";
import {
  AccessDeniedException,
  ActivateSubscriptionInput,
  ActivateSubscriptionResponseContent,
  ConflictException,
  CreateDatasetInput,
  CreateDatasetResponseContent,
  CreateDomainInput,
  CreateDomainResponseContent,
  CreateSubscriptionInput,
  CreateSubscriptionResponseContent,
  DeactivateSubscriptionInput,
  DeactivateSubscriptionResponseContent,
  DeleteDatasetInput,
  DeleteDatasetResponseContent,
  DeleteDomainInput,
  DeleteDomainResponseContent,
  GetDatasetInput,
  GetDatasetResponseContent,
  GetDomainInput,
  GetDomainResponseContent,
  GetMedicalCodingJobRequest,
  GetMedicalCodingJobResponseContent,
  GetMedicalScribeListeningSessionInput,
  GetMedicalScribeListeningSessionResponseContent,
  GetPatientInsightsJobRequest,
  GetPatientInsightsJobResponseContent,
  GetSubscriptionInput,
  GetSubscriptionResponseContent,
  InternalServerException,
  ListDatasetsInput,
  ListDatasetsResponseContent,
  ListDomainsInput,
  ListDomainsResponseContent,
  ListSubscriptionsInput,
  ListSubscriptionsResponseContent,
  ListTagsForResourceInput,
  ListTagsForResourceResponseContent,
  MedicalScribeChecklistEvent,
  MedicalScribePeriodontalChartEvent,
  MedicalScribeTranscriptEvent,
  ResourceNotFoundException,
  ServiceQuotaExceededException,
  StartMedicalCodingJobRequest,
  StartMedicalCodingJobResponseContent,
  StartMedicalScribeListeningSessionInput,
  StartMedicalScribeListeningSessionOutput,
  StartPatientInsightsJobRequest,
  StartPatientInsightsJobResponseContent,
  SubmitFeedbackRequest,
  TagResourceInput,
  ThrottlingException,
  UntagResourceInput,
  ValidationException,
} from "./schemas.js";

export const connectHealthService: AwsServiceDefinition = {
  service: "com.amazonaws.connecthealth#ConnectHealth",
  version: "2025-01-29",
  protocol: "restJson1",
  signingName: "health-agent",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://health-agent.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://health-agent.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://health-agent.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://health-agent.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://health-agent.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://health-agent.{region}.api.amazonwebservices.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://health-agent-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://health-agent-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://health-agent-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://health-agent-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://health-agent-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://health-agent-fips.{region}.api.amazonwebservices.eu",
      },
    ],
    dualStack: [],
    fipsDualStack: [],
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

const connectHealthErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const connectHealthErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: InternalServerException,
};

const connectHealthErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const connectHealthErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const connectHealthErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const connectHealthErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const connectHealthErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: ThrottlingException,
};

const activateSubscriptionOperation = () =>
  ({
    name: "ActivateSubscription",
    method: "POST",
    path: "/domains/:domainId/subscriptions/:subscriptionId/activate",
    rest: {
      status: 200,
    },
    requestFields: {
      params: ActivateSubscriptionInput.mapFields(
        pick(["subscriptionId", "domainId"]),
      ),
    },
    input: ActivateSubscriptionInput,
    output: ActivateSubscriptionResponseContent,
    errors: [
      connectHealthErrorAccessDeniedException,
      connectHealthErrorInternalServerException,
      connectHealthErrorResourceNotFoundException,
      connectHealthErrorValidationException,
    ],
  }) as const;

const createDatasetOperation = () =>
  ({
    name: "CreateDataset",
    method: "POST",
    path: "/domains/:domainId/datasets",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      params: CreateDatasetInput.mapFields(pick(["domainId"])),
      payload: CreateDatasetInput.mapFields(
        pick(["clientToken", "name", "config"]),
      ),
    },
    input: CreateDatasetInput,
    output: CreateDatasetResponseContent,
    errors: [
      connectHealthErrorAccessDeniedException,
      connectHealthErrorConflictException,
      connectHealthErrorInternalServerException,
      connectHealthErrorResourceNotFoundException,
      connectHealthErrorServiceQuotaExceededException,
      connectHealthErrorThrottlingException,
      connectHealthErrorValidationException,
    ],
  }) as const;

const createDomainOperation = () =>
  ({
    name: "CreateDomain",
    method: "POST",
    path: "/domain",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: CreateDomainInput.mapFields(
        pick(["webAppSetupConfiguration", "kmsKeyArn", "name", "tags"]),
      ),
    },
    input: CreateDomainInput,
    output: CreateDomainResponseContent,
    errors: [connectHealthErrorServiceQuotaExceededException],
  }) as const;

const createSubscriptionOperation = () =>
  ({
    name: "CreateSubscription",
    method: "POST",
    path: "/domains/:domainId/subscriptions",
    rest: {
      status: 201,
    },
    requestFields: {
      params: CreateSubscriptionInput.mapFields(pick(["domainId"])),
    },
    input: CreateSubscriptionInput,
    output: CreateSubscriptionResponseContent,
    errors: [
      connectHealthErrorAccessDeniedException,
      connectHealthErrorInternalServerException,
      connectHealthErrorResourceNotFoundException,
      connectHealthErrorServiceQuotaExceededException,
      connectHealthErrorValidationException,
    ],
  }) as const;

const deactivateSubscriptionOperation = () =>
  ({
    name: "DeactivateSubscription",
    method: "POST",
    path: "/domains/:domainId/subscriptions/:subscriptionId/deactivate",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeactivateSubscriptionInput.mapFields(
        pick(["subscriptionId", "domainId"]),
      ),
    },
    input: DeactivateSubscriptionInput,
    output: DeactivateSubscriptionResponseContent,
    errors: [
      connectHealthErrorAccessDeniedException,
      connectHealthErrorInternalServerException,
      connectHealthErrorResourceNotFoundException,
      connectHealthErrorValidationException,
    ],
  }) as const;

const deleteDatasetOperation = () =>
  ({
    name: "DeleteDataset",
    method: "DELETE",
    path: "/domains/:domainId/datasets/:datasetId",
    rest: {
      status: 202,
    },
    requestFields: {
      params: DeleteDatasetInput.mapFields(pick(["datasetId", "domainId"])),
    },
    input: DeleteDatasetInput,
    output: DeleteDatasetResponseContent,
    errors: [
      connectHealthErrorAccessDeniedException,
      connectHealthErrorConflictException,
      connectHealthErrorInternalServerException,
      connectHealthErrorResourceNotFoundException,
      connectHealthErrorThrottlingException,
      connectHealthErrorValidationException,
    ],
  }) as const;

const deleteDomainOperation = () =>
  ({
    name: "DeleteDomain",
    method: "DELETE",
    path: "/domain/:domainId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteDomainInput.mapFields(pick(["domainId"])),
    },
    input: DeleteDomainInput,
    output: DeleteDomainResponseContent,
    errors: [connectHealthErrorResourceNotFoundException],
  }) as const;

const getDatasetOperation = () =>
  ({
    name: "GetDataset",
    method: "GET",
    path: "/domains/:domainId/datasets/:datasetId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetDatasetInput.mapFields(pick(["datasetId", "domainId"])),
    },
    input: GetDatasetInput,
    output: GetDatasetResponseContent,
    errors: [
      connectHealthErrorAccessDeniedException,
      connectHealthErrorInternalServerException,
      connectHealthErrorResourceNotFoundException,
      connectHealthErrorThrottlingException,
      connectHealthErrorValidationException,
    ],
  }) as const;

const getDomainOperation = () =>
  ({
    name: "GetDomain",
    method: "GET",
    path: "/domain/:domainId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetDomainInput.mapFields(pick(["domainId"])),
    },
    input: GetDomainInput,
    output: GetDomainResponseContent,
    errors: [connectHealthErrorResourceNotFoundException],
  }) as const;

const getMedicalCodingJobOperation = () =>
  ({
    hostPrefix: "runtime.",
    name: "GetMedicalCodingJob",
    method: "GET",
    path: "/domain/:domainId/medical-coding-job/:jobId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetMedicalCodingJobRequest.mapFields(pick(["jobId", "domainId"])),
    },
    input: GetMedicalCodingJobRequest,
    output: GetMedicalCodingJobResponseContent,
    errors: [
      connectHealthErrorAccessDeniedException,
      connectHealthErrorInternalServerException,
      connectHealthErrorResourceNotFoundException,
      connectHealthErrorThrottlingException,
      connectHealthErrorValidationException,
    ],
  }) as const;

const getMedicalScribeListeningSessionOperation = () =>
  ({
    hostPrefix: "streaming.",
    name: "GetMedicalScribeListeningSession",
    method: "GET",
    path: "/medical-scribe-stream/domain/:domainId/subscription/:subscriptionId/session/:sessionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetMedicalScribeListeningSessionInput.mapFields(
        pick(["sessionId", "subscriptionId", "domainId"]),
      ),
    },
    input: GetMedicalScribeListeningSessionInput,
    output: GetMedicalScribeListeningSessionResponseContent,
    errors: [
      connectHealthErrorAccessDeniedException,
      connectHealthErrorInternalServerException,
      connectHealthErrorResourceNotFoundException,
      connectHealthErrorServiceQuotaExceededException,
      connectHealthErrorThrottlingException,
    ],
  }) as const;

const getPatientInsightsJobOperation = () =>
  ({
    hostPrefix: "runtime.",
    name: "GetPatientInsightsJob",
    method: "GET",
    path: "/domain/:domainId/patient-insights-job/:jobId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetPatientInsightsJobRequest.mapFields(
        pick(["jobId", "domainId"]),
      ),
    },
    input: GetPatientInsightsJobRequest,
    output: GetPatientInsightsJobResponseContent,
    errors: [
      connectHealthErrorAccessDeniedException,
      connectHealthErrorInternalServerException,
      connectHealthErrorResourceNotFoundException,
      connectHealthErrorThrottlingException,
      connectHealthErrorValidationException,
    ],
  }) as const;

const getSubscriptionOperation = () =>
  ({
    name: "GetSubscription",
    method: "GET",
    path: "/domains/:domainId/subscriptions/:subscriptionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetSubscriptionInput.mapFields(
        pick(["subscriptionId", "domainId"]),
      ),
    },
    input: GetSubscriptionInput,
    output: GetSubscriptionResponseContent,
    errors: [
      connectHealthErrorAccessDeniedException,
      connectHealthErrorInternalServerException,
      connectHealthErrorResourceNotFoundException,
      connectHealthErrorValidationException,
    ],
  }) as const;

const listDatasetsOperation = () =>
  ({
    name: "ListDatasets",
    method: "GET",
    path: "/domains/:domainId/datasets",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListDatasetsInput.mapFields(pick(["domainId"])),
      query: ListDatasetsInput.mapFields(
        pick(["nextToken", "maxResults", "type"]),
      ),
    },
    input: ListDatasetsInput,
    output: ListDatasetsResponseContent,
    errors: [
      connectHealthErrorAccessDeniedException,
      connectHealthErrorInternalServerException,
      connectHealthErrorResourceNotFoundException,
      connectHealthErrorThrottlingException,
      connectHealthErrorValidationException,
    ],
  }) as const;

const listDomainsOperation = () =>
  ({
    name: "ListDomains",
    method: "GET",
    path: "/domain",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListDomainsInput.mapFields(
        pick(["maxResults", "nextToken", "status"]),
      ),
    },
    input: ListDomainsInput,
    output: ListDomainsResponseContent,
    errors: [],
  }) as const;

const listSubscriptionsOperation = () =>
  ({
    name: "ListSubscriptions",
    method: "GET",
    path: "/domains/:domainId/subscriptions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListSubscriptionsInput.mapFields(pick(["domainId"])),
      query: ListSubscriptionsInput.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: ListSubscriptionsInput,
    output: ListSubscriptionsResponseContent,
    errors: [
      connectHealthErrorAccessDeniedException,
      connectHealthErrorInternalServerException,
      connectHealthErrorResourceNotFoundException,
      connectHealthErrorValidationException,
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
    errors: [],
  }) as const;

const startMedicalCodingJobOperation = () =>
  ({
    hostPrefix: "runtime.",
    name: "StartMedicalCodingJob",
    method: "POST",
    path: "/domain/:domainId/medical-coding-job",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: StartMedicalCodingJobRequest.mapFields(pick(["domainId"])),
      payload: StartMedicalCodingJobRequest.mapFields(
        pick([
          "clientToken",
          "encounterContext",
          "patientContext",
          "datasetId",
          "text",
          "outputDataConfig",
        ]),
      ),
    },
    input: StartMedicalCodingJobRequest,
    output: StartMedicalCodingJobResponseContent,
    errors: [
      connectHealthErrorAccessDeniedException,
      connectHealthErrorConflictException,
      connectHealthErrorInternalServerException,
      connectHealthErrorResourceNotFoundException,
      connectHealthErrorThrottlingException,
      connectHealthErrorValidationException,
    ],
  }) as const;

const startMedicalScribeListeningSessionOperation = () =>
  ({
    hostPrefix: "streaming.",
    name: "StartMedicalScribeListeningSession",
    httpVersion: "h2",
    method: "POST",
    path: "/medical-scribe-stream/",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: StartMedicalScribeListeningSessionInput.mapFields(
        pick([
          "sessionId",
          "mediaEncoding",
          "subscriptionId",
          "languageCode",
          "domainId",
          "mediaSampleRateHertz",
        ]),
      ).pipe(
        encodeKeys({
          sessionId: "x-amzn-medscribe-session-id",
          mediaEncoding: "x-amzn-medscribe-media-encoding",
          subscriptionId: "x-amzn-medscribe-subscription-id",
          languageCode: "x-amzn-medscribe-language-code",
          domainId: "x-amzn-medscribe-domain-id",
          mediaSampleRateHertz: "x-amzn-medscribe-sample-rate",
        }),
      ),
      streamPayload: {
        member: "inputStream",
        input: StartMedicalScribeListeningSessionInput,
        events: requiredKey(
          StartMedicalScribeListeningSessionInput.fields.inputStream,
        ).event,
        schema: StreamUint8Array({
          contentType: "application/vnd.amazon.eventstream",
        }),
      },
    },
    input: StartMedicalScribeListeningSessionInput,
    output: WithHeaders(
      StreamUint8Array({
        contentType: "application/vnd.amazon.eventstream",
      }),
      toCodecStringTree(
        StartMedicalScribeListeningSessionOutput.mapFields(
          pick([
            "sessionId",
            "domainId",
            "subscriptionId",
            "requestId",
            "languageCode",
            "mediaSampleRateHertz",
            "mediaEncoding",
          ]),
        ).pipe(
          encodeKeys({
            sessionId: "x-amzn-medscribe-session-id",
            domainId: "x-amzn-medscribe-domain-id",
            subscriptionId: "x-amzn-medscribe-subscription-id",
            requestId: "x-amzn-request-id",
            languageCode: "x-amzn-medscribe-language-code",
            mediaSampleRateHertz: "x-amzn-medscribe-sample-rate",
            mediaEncoding: "x-amzn-medscribe-media-encoding",
          }),
        ),
      ),
    ),
    errors: [
      connectHealthErrorAccessDeniedException,
      connectHealthErrorInternalServerException,
      connectHealthErrorResourceNotFoundException,
      connectHealthErrorServiceQuotaExceededException,
      connectHealthErrorThrottlingException,
      connectHealthErrorValidationException,
    ],
  }) as const;

const startPatientInsightsJobOperation = () =>
  ({
    hostPrefix: "runtime.",
    name: "StartPatientInsightsJob",
    method: "POST",
    path: "/domain/:domainId/patient-insights-job",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: StartPatientInsightsJobRequest.mapFields(pick(["domainId"])),
      payload: StartPatientInsightsJobRequest.mapFields(
        pick([
          "insightsContext",
          "clientToken",
          "encounterContext",
          "patientContext",
          "userContext",
          "inputDataConfig",
          "outputDataConfig",
        ]),
      ),
    },
    input: StartPatientInsightsJobRequest,
    output: StartPatientInsightsJobResponseContent,
    errors: [
      connectHealthErrorAccessDeniedException,
      connectHealthErrorConflictException,
      connectHealthErrorInternalServerException,
      connectHealthErrorResourceNotFoundException,
      connectHealthErrorThrottlingException,
      connectHealthErrorValidationException,
    ],
  }) as const;

const submitFeedbackOperation = () =>
  ({
    hostPrefix: "runtime.",
    name: "SubmitFeedback",
    method: "POST",
    path: "/domain/:domainId/feedback",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: SubmitFeedbackRequest.mapFields(pick(["domainId"])),
      payload: SubmitFeedbackRequest.mapFields(
        pick([
          "artifactType",
          "comments",
          "clientToken",
          "artifactSourceId",
          "signedArtifactS3Uri",
          "subscriptionId",
          "generatedArtifactS3Uri",
        ]),
      ),
    },
    input: SubmitFeedbackRequest,
    output: Empty(202),
    errors: [
      connectHealthErrorAccessDeniedException,
      connectHealthErrorInternalServerException,
      connectHealthErrorResourceNotFoundException,
      connectHealthErrorThrottlingException,
      connectHealthErrorValidationException,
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
      params: TagResourceInput.mapFields(pick(["resourceArn"])),
      payload: TagResourceInput.mapFields(pick(["tags"])),
    },
    input: TagResourceInput,
    output: Empty(204),
    errors: [],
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
      params: UntagResourceInput.mapFields(pick(["resourceArn"])),
      query: UntagResourceInput.mapFields(pick(["tagKeys"])),
    },
    input: UntagResourceInput,
    output: Empty(204),
    errors: [],
  }) as const;

/** Activates a Subscription to enable billing for a user. */
export const makeActivateSubscription = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectHealthService)(activateSubscriptionOperation()),
  );

/** Creates a Dataset in a Domain and starts building it. A new dataset has the status CREATING. When it's ready to use, its status changes to ACTIVE, or to CREATE_FAILED if it fails to build. To check the status, call GetDataset. */
export const makeCreateDataset = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectHealthService)(createDatasetOperation()),
  );

/** Creates a new Domain for managing HealthAgent resources. */
export const makeCreateDomain = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectHealthService)(createDomainOperation()),
  );

/** Creates a new Subscription within a Domain for billing and user management. */
export const makeCreateSubscription = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectHealthService)(createSubscriptionOperation()),
  );

/** Deactivates a Subscription to stop billing for a user. */
export const makeDeactivateSubscription = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectHealthService)(deactivateSubscriptionOperation()),
  );

/** Starts deleting a Dataset and the resources that Amazon Connect Health built for it. You can delete a dataset whose status is ACTIVE, CREATE_FAILED, or DELETE_FAILED. The dataset moves to DELETING, and then to DELETED. If the delete fails, the dataset moves to DELETE_FAILED, and you can call DeleteDataset again. */
export const makeDeleteDataset = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectHealthService)(deleteDatasetOperation()),
  );

/** Deletes a Domain and all associated resources. */
export const makeDeleteDomain = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectHealthService)(deleteDomainOperation()),
  );

/** Retrieves information about a Dataset, including its status and, after it is built, its results. A dataset whose status is DELETED returns ResourceNotFoundException. */
export const makeGetDataset = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectHealthService)(getDatasetOperation()),
  );

/** Retrieves information about a Domain. */
export const makeGetDomain = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectHealthService)(getDomainOperation()),
  );

/** Retrieves information about a medical coding job, including its status and, when it succeeds, the location of its results. */
export const makeGetMedicalCodingJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectHealthService)(getMedicalCodingJobOperation()),
  );

/** Retrieves details about an existing Medical Scribe listening session */
export const makeGetMedicalScribeListeningSession = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectHealthService)(
      getMedicalScribeListeningSessionOperation(),
    ),
  );

/** Get details of a started patient insights job. */
export const makeGetPatientInsightsJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectHealthService)(getPatientInsightsJobOperation()),
  );

/** Retrieves information about a Subscription. */
export const makeGetSubscription = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectHealthService)(getSubscriptionOperation()),
  );

/** Lists the Datasets in a Domain. You can list only the datasets of one type. The operation doesn't return datasets whose status is DELETED, and the order of the results isn't specified. We recommend using pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listDatasetsPages to read subsequent pages. */
export const makeListDatasets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectHealthService)(listDatasetsOperation()),
  );

/** Lists Domains for a given account. This call returns one page. Use listDomainsPages to read subsequent pages. */
export const makeListDomains = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectHealthService)(listDomainsOperation()),
  );

/** Lists all Subscriptions within a Domain. This call returns one page. Use listSubscriptionsPages to read subsequent pages. */
export const makeListSubscriptions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectHealthService)(listSubscriptionsOperation()),
  );

/** Lists the tags associated with the specified resource */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectHealthService)(listTagsForResourceOperation()),
  );

/** Starts an asynchronous job that generates medical codes (ICD-10 and CPT) for clinical text. Call GetMedicalCodingJob to check the status of the job. When the job succeeds, Amazon Connect Health writes the results to the output Amazon S3 location. */
export const makeStartMedicalCodingJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectHealthService)(startMedicalCodingJobOperation()),
  );

/** Starts a new Medical Scribe listening session for real-time audio transcription The response includes metadata and an event stream. Keep the Effect scope open while reading the stream. */
export const makeStartMedicalScribeListeningSession = () =>
  map(AwsClient, (aws) =>
    flow(
      aws.bindEventStreamResponseOperation(connectHealthService)(
        startMedicalScribeListeningSessionOperation(),
        Union([
          Struct({
            eventType: Literal("checklistEvent"),
            payload: awsJsonEventPayload(MedicalScribeChecklistEvent),
          }),
          Struct({
            eventType: Literal("internalFailureException"),
            payload: awsJsonEventPayload(InternalServerException),
          }),
          Struct({
            eventType: Literal("periodontalChartEvent"),
            payload: awsJsonEventPayload(MedicalScribePeriodontalChartEvent),
          }),
          Struct({
            eventType: Literal("transcriptEvent"),
            payload: awsJsonEventPayload(MedicalScribeTranscriptEvent),
          }),
          Struct({
            eventType: Literal("validationException"),
            payload: awsJsonEventPayload(ValidationException),
          }),
        ]).pipe(toTaggedUnion("eventType")),
        readAwsEventStream,
      ),
      map((response) =>
        assign(response.headers, { responseStream: response.body }),
      ),
    ),
  );

/** Starts a new patient insights job. */
export const makeStartPatientInsightsJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectHealthService)(startPatientInsightsJobOperation()),
  );

/** Submits feedback on a clinical document or a set of medical codes that Amazon Connect Health generated. Success means AWS accepted the request. */
export const makeSubmitFeedback = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectHealthService)(submitFeedbackOperation()),
  );

/** Associates the specified tags with the specified resource Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectHealthService)(tagResourceOperation()),
  );

/** Removes the specified tags from the specified resource Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectHealthService)(untagResourceOperation()),
  );

/** The makeConnectHealthClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeConnectHealthClient = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(connectHealthService);
  const bindEventStreamResponseOperation =
    aws.bindEventStreamResponseOperation(connectHealthService);
  const bindOperationPages = aws.bindOperationPages(connectHealthService);
  const listDatasetsOperationDefinition = listDatasetsOperation();
  const listDomainsOperationDefinition = listDomainsOperation();
  const listSubscriptionsOperationDefinition = listSubscriptionsOperation();
  return {
    /** Activates a Subscription to enable billing for a user. */
    activateSubscription: bindOperation(activateSubscriptionOperation()),
    /** Creates a Dataset in a Domain and starts building it. A new dataset has the status CREATING. When it's ready to use, its status changes to ACTIVE, or to CREATE_FAILED if it fails to build. To check the status, call GetDataset. */
    createDataset: bindOperation(createDatasetOperation()),
    /** Creates a new Domain for managing HealthAgent resources. */
    createDomain: bindOperation(createDomainOperation()),
    /** Creates a new Subscription within a Domain for billing and user management. */
    createSubscription: bindOperation(createSubscriptionOperation()),
    /** Deactivates a Subscription to stop billing for a user. */
    deactivateSubscription: bindOperation(deactivateSubscriptionOperation()),
    /** Starts deleting a Dataset and the resources that Amazon Connect Health built for it. You can delete a dataset whose status is ACTIVE, CREATE_FAILED, or DELETE_FAILED. The dataset moves to DELETING, and then to DELETED. If the delete fails, the dataset moves to DELETE_FAILED, and you can call DeleteDataset again. */
    deleteDataset: bindOperation(deleteDatasetOperation()),
    /** Deletes a Domain and all associated resources. */
    deleteDomain: bindOperation(deleteDomainOperation()),
    /** Retrieves information about a Dataset, including its status and, after it is built, its results. A dataset whose status is DELETED returns ResourceNotFoundException. */
    getDataset: bindOperation(getDatasetOperation()),
    /** Retrieves information about a Domain. */
    getDomain: bindOperation(getDomainOperation()),
    /** Retrieves information about a medical coding job, including its status and, when it succeeds, the location of its results. */
    getMedicalCodingJob: bindOperation(getMedicalCodingJobOperation()),
    /** Retrieves details about an existing Medical Scribe listening session */
    getMedicalScribeListeningSession: bindOperation(
      getMedicalScribeListeningSessionOperation(),
    ),
    /** Get details of a started patient insights job. */
    getPatientInsightsJob: bindOperation(getPatientInsightsJobOperation()),
    /** Retrieves information about a Subscription. */
    getSubscription: bindOperation(getSubscriptionOperation()),
    /** Lists the Datasets in a Domain. You can list only the datasets of one type. The operation doesn't return datasets whose status is DELETED, and the order of the results isn't specified. We recommend using pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listDatasetsPages to read subsequent pages. */
    listDatasets: bindOperation(listDatasetsOperationDefinition),
    /** Lists Domains for a given account. This call returns one page. Use listDomainsPages to read subsequent pages. */
    listDomains: bindOperation(listDomainsOperationDefinition),
    /** Lists all Subscriptions within a Domain. This call returns one page. Use listSubscriptionsPages to read subsequent pages. */
    listSubscriptions: bindOperation(listSubscriptionsOperationDefinition),
    /** Lists the tags associated with the specified resource */
    listTagsForResource: bindOperation(listTagsForResourceOperation()),
    /** Starts an asynchronous job that generates medical codes (ICD-10 and CPT) for clinical text. Call GetMedicalCodingJob to check the status of the job. When the job succeeds, Amazon Connect Health writes the results to the output Amazon S3 location. */
    startMedicalCodingJob: bindOperation(startMedicalCodingJobOperation()),
    /** Starts a new Medical Scribe listening session for real-time audio transcription The response includes metadata and an event stream. Keep the Effect scope open while reading the stream. */
    startMedicalScribeListeningSession: flow(
      bindEventStreamResponseOperation(
        startMedicalScribeListeningSessionOperation(),
        Union([
          Struct({
            eventType: Literal("checklistEvent"),
            payload: awsJsonEventPayload(MedicalScribeChecklistEvent),
          }),
          Struct({
            eventType: Literal("internalFailureException"),
            payload: awsJsonEventPayload(InternalServerException),
          }),
          Struct({
            eventType: Literal("periodontalChartEvent"),
            payload: awsJsonEventPayload(MedicalScribePeriodontalChartEvent),
          }),
          Struct({
            eventType: Literal("transcriptEvent"),
            payload: awsJsonEventPayload(MedicalScribeTranscriptEvent),
          }),
          Struct({
            eventType: Literal("validationException"),
            payload: awsJsonEventPayload(ValidationException),
          }),
        ]).pipe(toTaggedUnion("eventType")),
        readAwsEventStream,
      ),
      map((response) =>
        assign(response.headers, { responseStream: response.body }),
      ),
    ),
    /** Starts a new patient insights job. */
    startPatientInsightsJob: bindOperation(startPatientInsightsJobOperation()),
    /** Submits feedback on a clinical document or a set of medical codes that Amazon Connect Health generated. Success means AWS accepted the request. */
    submitFeedback: bindOperation(submitFeedbackOperation()),
    /** Associates the specified tags with the specified resource Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation()),
    /** Removes the specified tags from the specified resource Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation()),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listDatasetsPages: bindOperationPages(listDatasetsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listDomainsPages: bindOperationPages(listDomainsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listSubscriptionsPages: bindOperationPages(
      listSubscriptionsOperationDefinition,
    ),
  };
});
