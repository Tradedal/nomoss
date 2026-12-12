import { readAwsEventStream } from "@nomoss/aws-sdk-core/event-stream";
import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonEventPayload } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { flow as FxFunction_flow } from "effect/Function";
import {
  Empty as HttpApiSchema_Empty,
  StreamUint8Array as HttpApiSchema_StreamUint8Array,
  WithHeaders as HttpApiSchema_WithHeaders,
} from "effect/http-api/HttpApiSchema";
import {
  encodeKeys as FxSchema_encodeKeys,
  Literal as FxSchema_Literal,
  requiredKey as FxSchema_requiredKey,
  Struct as FxSchema_Struct,
  toCodecStringTree as FxSchema_toCodecStringTree,
  toTaggedUnion as FxSchema_toTaggedUnion,
  Union as FxSchema_Union,
} from "effect/Schema";
import {
  assign as FxStruct_assign,
  pick as FxStruct_pick,
} from "effect/Struct";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  ActivateSubscriptionInput as Schemas_ActivateSubscriptionInput,
  ActivateSubscriptionResponseContent as Schemas_ActivateSubscriptionResponseContent,
  ConflictException as Schemas_ConflictException,
  CreateDomainInput as Schemas_CreateDomainInput,
  CreateDomainResponseContent as Schemas_CreateDomainResponseContent,
  CreateSubscriptionInput as Schemas_CreateSubscriptionInput,
  CreateSubscriptionResponseContent as Schemas_CreateSubscriptionResponseContent,
  DeactivateSubscriptionInput as Schemas_DeactivateSubscriptionInput,
  DeactivateSubscriptionResponseContent as Schemas_DeactivateSubscriptionResponseContent,
  DeleteDomainInput as Schemas_DeleteDomainInput,
  DeleteDomainResponseContent as Schemas_DeleteDomainResponseContent,
  GetDomainInput as Schemas_GetDomainInput,
  GetDomainResponseContent as Schemas_GetDomainResponseContent,
  GetMedicalScribeListeningSessionInput as Schemas_GetMedicalScribeListeningSessionInput,
  GetMedicalScribeListeningSessionResponseContent as Schemas_GetMedicalScribeListeningSessionResponseContent,
  GetPatientInsightsJobRequest as Schemas_GetPatientInsightsJobRequest,
  GetPatientInsightsJobResponseContent as Schemas_GetPatientInsightsJobResponseContent,
  GetSubscriptionInput as Schemas_GetSubscriptionInput,
  GetSubscriptionResponseContent as Schemas_GetSubscriptionResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListDomainsInput as Schemas_ListDomainsInput,
  ListDomainsResponseContent as Schemas_ListDomainsResponseContent,
  ListSubscriptionsInput as Schemas_ListSubscriptionsInput,
  ListSubscriptionsResponseContent as Schemas_ListSubscriptionsResponseContent,
  ListTagsForResourceInput as Schemas_ListTagsForResourceInput,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  MedicalScribeTranscriptEvent as Schemas_MedicalScribeTranscriptEvent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  StartMedicalScribeListeningSessionInput as Schemas_StartMedicalScribeListeningSessionInput,
  StartMedicalScribeListeningSessionOutput as Schemas_StartMedicalScribeListeningSessionOutput,
  StartPatientInsightsJobRequest as Schemas_StartPatientInsightsJobRequest,
  StartPatientInsightsJobResponseContent as Schemas_StartPatientInsightsJobResponseContent,
  TagResourceInput as Schemas_TagResourceInput,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceInput as Schemas_UntagResourceInput,
  ValidationException as Schemas_ValidationException,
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
  schema: Schemas_AccessDeniedException,
};

const connectHealthErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: Schemas_InternalServerException,
};

const connectHealthErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const connectHealthErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const connectHealthErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const connectHealthErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: Schemas_ThrottlingException,
};

const connectHealthErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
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
      params: Schemas_ActivateSubscriptionInput.mapFields(
        FxStruct_pick(["subscriptionId", "domainId"]),
      ),
    },
    input: Schemas_ActivateSubscriptionInput,
    output: Schemas_ActivateSubscriptionResponseContent,
    errors: [
      connectHealthErrorAccessDeniedException,
      connectHealthErrorInternalServerException,
      connectHealthErrorResourceNotFoundException,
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
      payload: Schemas_CreateDomainInput.mapFields(
        FxStruct_pick([
          "webAppSetupConfiguration",
          "kmsKeyArn",
          "name",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateDomainInput,
    output: Schemas_CreateDomainResponseContent,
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
      params: Schemas_CreateSubscriptionInput.mapFields(
        FxStruct_pick(["domainId"]),
      ),
    },
    input: Schemas_CreateSubscriptionInput,
    output: Schemas_CreateSubscriptionResponseContent,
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
      params: Schemas_DeactivateSubscriptionInput.mapFields(
        FxStruct_pick(["subscriptionId", "domainId"]),
      ),
    },
    input: Schemas_DeactivateSubscriptionInput,
    output: Schemas_DeactivateSubscriptionResponseContent,
    errors: [
      connectHealthErrorAccessDeniedException,
      connectHealthErrorInternalServerException,
      connectHealthErrorResourceNotFoundException,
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
      params: Schemas_DeleteDomainInput.mapFields(FxStruct_pick(["domainId"])),
    },
    input: Schemas_DeleteDomainInput,
    output: Schemas_DeleteDomainResponseContent,
    errors: [connectHealthErrorResourceNotFoundException],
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
      params: Schemas_GetDomainInput.mapFields(FxStruct_pick(["domainId"])),
    },
    input: Schemas_GetDomainInput,
    output: Schemas_GetDomainResponseContent,
    errors: [connectHealthErrorResourceNotFoundException],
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
      params: Schemas_GetMedicalScribeListeningSessionInput.mapFields(
        FxStruct_pick(["sessionId", "subscriptionId", "domainId"]),
      ),
    },
    input: Schemas_GetMedicalScribeListeningSessionInput,
    output: Schemas_GetMedicalScribeListeningSessionResponseContent,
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
      params: Schemas_GetPatientInsightsJobRequest.mapFields(
        FxStruct_pick(["jobId", "domainId"]),
      ),
    },
    input: Schemas_GetPatientInsightsJobRequest,
    output: Schemas_GetPatientInsightsJobResponseContent,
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
      params: Schemas_GetSubscriptionInput.mapFields(
        FxStruct_pick(["subscriptionId", "domainId"]),
      ),
    },
    input: Schemas_GetSubscriptionInput,
    output: Schemas_GetSubscriptionResponseContent,
    errors: [
      connectHealthErrorAccessDeniedException,
      connectHealthErrorInternalServerException,
      connectHealthErrorResourceNotFoundException,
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
      query: Schemas_ListDomainsInput.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "status"]),
      ),
    },
    input: Schemas_ListDomainsInput,
    output: Schemas_ListDomainsResponseContent,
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
      params: Schemas_ListSubscriptionsInput.mapFields(
        FxStruct_pick(["domainId"]),
      ),
      query: Schemas_ListSubscriptionsInput.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListSubscriptionsInput,
    output: Schemas_ListSubscriptionsResponseContent,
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
      params: Schemas_ListTagsForResourceInput.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
    },
    input: Schemas_ListTagsForResourceInput,
    output: Schemas_ListTagsForResourceResponseContent,
    errors: [],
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
      headers: Schemas_StartMedicalScribeListeningSessionInput.mapFields(
        FxStruct_pick([
          "sessionId",
          "mediaEncoding",
          "subscriptionId",
          "languageCode",
          "domainId",
          "mediaSampleRateHertz",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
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
        input: Schemas_StartMedicalScribeListeningSessionInput,
        events: FxSchema_requiredKey(
          Schemas_StartMedicalScribeListeningSessionInput.fields.inputStream,
        ).event,
        schema: HttpApiSchema_StreamUint8Array({
          contentType: "application/vnd.amazon.eventstream",
        }),
      },
    },
    input: Schemas_StartMedicalScribeListeningSessionInput,
    output: HttpApiSchema_WithHeaders(
      HttpApiSchema_StreamUint8Array({
        contentType: "application/vnd.amazon.eventstream",
      }),
      FxSchema_toCodecStringTree(
        Schemas_StartMedicalScribeListeningSessionOutput.mapFields(
          FxStruct_pick([
            "sessionId",
            "domainId",
            "subscriptionId",
            "requestId",
            "languageCode",
            "mediaSampleRateHertz",
            "mediaEncoding",
          ]),
        ).pipe(
          FxSchema_encodeKeys({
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
      params: Schemas_StartPatientInsightsJobRequest.mapFields(
        FxStruct_pick(["domainId"]),
      ),
      payload: Schemas_StartPatientInsightsJobRequest.mapFields(
        FxStruct_pick([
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
    input: Schemas_StartPatientInsightsJobRequest,
    output: Schemas_StartPatientInsightsJobResponseContent,
    errors: [
      connectHealthErrorAccessDeniedException,
      connectHealthErrorConflictException,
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
      params: Schemas_TagResourceInput.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      payload: Schemas_TagResourceInput.mapFields(FxStruct_pick(["tags"])),
    },
    input: Schemas_TagResourceInput,
    output: HttpApiSchema_Empty(204),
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
      params: Schemas_UntagResourceInput.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      query: Schemas_UntagResourceInput.mapFields(FxStruct_pick(["tagKeys"])),
    },
    input: Schemas_UntagResourceInput,
    output: HttpApiSchema_Empty(204),
    errors: [],
  }) as const;

/** Activates a Subscription to enable billing for a user. */
export const makeActivateSubscription = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectHealthService)(activateSubscriptionOperation()),
  );

/** Creates a new Domain for managing HealthAgent resources. */
export const makeCreateDomain = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectHealthService)(createDomainOperation()),
  );

/** Creates a new Subscription within a Domain for billing and user management. */
export const makeCreateSubscription = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectHealthService)(createSubscriptionOperation()),
  );

/** Deactivates a Subscription to stop billing for a user. */
export const makeDeactivateSubscription = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectHealthService)(deactivateSubscriptionOperation()),
  );

/** Deletes a Domain and all associated resources. */
export const makeDeleteDomain = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectHealthService)(deleteDomainOperation()),
  );

/** Retrieves information about a Domain. */
export const makeGetDomain = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectHealthService)(getDomainOperation()),
  );

/** Retrieves details about an existing Medical Scribe listening session */
export const makeGetMedicalScribeListeningSession = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectHealthService)(
      getMedicalScribeListeningSessionOperation(),
    ),
  );

/** Get details of a started patient insights job. */
export const makeGetPatientInsightsJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectHealthService)(getPatientInsightsJobOperation()),
  );

/** Retrieves information about a Subscription. */
export const makeGetSubscription = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectHealthService)(getSubscriptionOperation()),
  );

/** Lists Domains for a given account. This call returns one page. Use listDomainsPages to read subsequent pages. */
export const makeListDomains = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectHealthService)(listDomainsOperation()),
  );

/** Lists all Subscriptions within a Domain. This call returns one page. Use listSubscriptionsPages to read subsequent pages. */
export const makeListSubscriptions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectHealthService)(listSubscriptionsOperation()),
  );

/** Lists the tags associated with the specified resource */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectHealthService)(listTagsForResourceOperation()),
  );

/** Starts a new Medical Scribe listening session for real-time audio transcription The response includes metadata and an event stream. Keep the Effect scope open while reading the stream. */
export const makeStartMedicalScribeListeningSession = () =>
  FxEffect_map(AwsClient, (aws) =>
    FxFunction_flow(
      aws.bindEventStreamResponseOperation(connectHealthService)(
        startMedicalScribeListeningSessionOperation(),
        FxSchema_Union([
          FxSchema_Struct({
            eventType: FxSchema_Literal("internalFailureException"),
            payload: awsJsonEventPayload(Schemas_InternalServerException),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("transcriptEvent"),
            payload: awsJsonEventPayload(Schemas_MedicalScribeTranscriptEvent),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("validationException"),
            payload: awsJsonEventPayload(Schemas_ValidationException),
          }),
        ]).pipe(FxSchema_toTaggedUnion("eventType")),
        readAwsEventStream,
      ),
      FxEffect_map((response) =>
        FxStruct_assign(response.headers, { responseStream: response.body }),
      ),
    ),
  );

/** Starts a new patient insights job. */
export const makeStartPatientInsightsJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectHealthService)(startPatientInsightsJobOperation()),
  );

/** Associates the specified tags with the specified resource Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectHealthService)(tagResourceOperation()),
  );

/** Removes the specified tags from the specified resource Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectHealthService)(untagResourceOperation()),
  );

/** The makeConnectHealthClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeConnectHealthClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(connectHealthService);
    const bindEventStreamResponseOperation =
      aws.bindEventStreamResponseOperation(connectHealthService);
    const bindOperationPages = aws.bindOperationPages(connectHealthService);
    const listDomainsOperationDefinition = listDomainsOperation();
    const listSubscriptionsOperationDefinition = listSubscriptionsOperation();
    return {
      /** Activates a Subscription to enable billing for a user. */
      activateSubscription: bindOperation(activateSubscriptionOperation()),
      /** Creates a new Domain for managing HealthAgent resources. */
      createDomain: bindOperation(createDomainOperation()),
      /** Creates a new Subscription within a Domain for billing and user management. */
      createSubscription: bindOperation(createSubscriptionOperation()),
      /** Deactivates a Subscription to stop billing for a user. */
      deactivateSubscription: bindOperation(deactivateSubscriptionOperation()),
      /** Deletes a Domain and all associated resources. */
      deleteDomain: bindOperation(deleteDomainOperation()),
      /** Retrieves information about a Domain. */
      getDomain: bindOperation(getDomainOperation()),
      /** Retrieves details about an existing Medical Scribe listening session */
      getMedicalScribeListeningSession: bindOperation(
        getMedicalScribeListeningSessionOperation(),
      ),
      /** Get details of a started patient insights job. */
      getPatientInsightsJob: bindOperation(getPatientInsightsJobOperation()),
      /** Retrieves information about a Subscription. */
      getSubscription: bindOperation(getSubscriptionOperation()),
      /** Lists Domains for a given account. This call returns one page. Use listDomainsPages to read subsequent pages. */
      listDomains: bindOperation(listDomainsOperationDefinition),
      /** Lists all Subscriptions within a Domain. This call returns one page. Use listSubscriptionsPages to read subsequent pages. */
      listSubscriptions: bindOperation(listSubscriptionsOperationDefinition),
      /** Lists the tags associated with the specified resource */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Starts a new Medical Scribe listening session for real-time audio transcription The response includes metadata and an event stream. Keep the Effect scope open while reading the stream. */
      startMedicalScribeListeningSession: FxFunction_flow(
        bindEventStreamResponseOperation(
          startMedicalScribeListeningSessionOperation(),
          FxSchema_Union([
            FxSchema_Struct({
              eventType: FxSchema_Literal("internalFailureException"),
              payload: awsJsonEventPayload(Schemas_InternalServerException),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("transcriptEvent"),
              payload: awsJsonEventPayload(
                Schemas_MedicalScribeTranscriptEvent,
              ),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("validationException"),
              payload: awsJsonEventPayload(Schemas_ValidationException),
            }),
          ]).pipe(FxSchema_toTaggedUnion("eventType")),
          readAwsEventStream,
        ),
        FxEffect_map((response) =>
          FxStruct_assign(response.headers, { responseStream: response.body }),
        ),
      ),
      /** Starts a new patient insights job. */
      startPatientInsightsJob: bindOperation(
        startPatientInsightsJobOperation(),
      ),
      /** Associates the specified tags with the specified resource Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes the specified tags from the specified resource Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDomainsPages: bindOperationPages(listDomainsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSubscriptionsPages: bindOperationPages(
        listSubscriptionsOperationDefinition,
      ),
    };
  },
);
