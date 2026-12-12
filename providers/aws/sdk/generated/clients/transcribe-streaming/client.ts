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
  StreamUint8Array as HttpApiSchema_StreamUint8Array,
  WithHeaders as HttpApiSchema_WithHeaders,
} from "effect/http-api/HttpApiSchema";
import {
  encodeKeys as FxSchema_encodeKeys,
  Literal as FxSchema_Literal,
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
  BadRequestException as Schemas_BadRequestException,
  CategoryEvent as Schemas_CategoryEvent,
  ConflictException as Schemas_ConflictException,
  GetMedicalScribeStreamRequest as Schemas_GetMedicalScribeStreamRequest,
  GetMedicalScribeStreamResponseContent as Schemas_GetMedicalScribeStreamResponseContent,
  InternalFailureException as Schemas_InternalFailureException,
  LimitExceededException as Schemas_LimitExceededException,
  MedicalScribeTranscriptEvent as Schemas_MedicalScribeTranscriptEvent,
  MedicalTranscriptEvent as Schemas_MedicalTranscriptEvent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceUnavailableException as Schemas_ServiceUnavailableException,
  StartCallAnalyticsStreamTranscriptionRequest as Schemas_StartCallAnalyticsStreamTranscriptionRequest,
  StartCallAnalyticsStreamTranscriptionResponse as Schemas_StartCallAnalyticsStreamTranscriptionResponse,
  StartMedicalScribeStreamRequest as Schemas_StartMedicalScribeStreamRequest,
  StartMedicalScribeStreamResponse as Schemas_StartMedicalScribeStreamResponse,
  StartMedicalStreamTranscriptionRequest as Schemas_StartMedicalStreamTranscriptionRequest,
  StartMedicalStreamTranscriptionResponse as Schemas_StartMedicalStreamTranscriptionResponse,
  StartStreamTranscriptionRequest as Schemas_StartStreamTranscriptionRequest,
  StartStreamTranscriptionResponse as Schemas_StartStreamTranscriptionResponse,
  TranscriptEvent as Schemas_TranscriptEvent,
  UtteranceEvent as Schemas_UtteranceEvent,
} from "./schemas.js";

export const transcribeStreamingService: AwsServiceDefinition = {
  service: "com.amazonaws.transcribestreaming#Transcribe",
  version: "2017-10-26",
  protocol: "restJson1",
  signingName: "transcribe",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://transcribestreaming.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://transcribestreaming.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://transcribestreaming.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://transcribestreaming.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://transcribestreaming.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://transcribestreaming.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://transcribestreaming-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://transcribestreaming-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://transcribestreaming-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://transcribestreaming-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://transcribestreaming-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://transcribestreaming-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://transcribestreaming.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://transcribestreaming.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://transcribestreaming.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://transcribestreaming.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://transcribestreaming.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://transcribestreaming.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://transcribestreaming-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://transcribestreaming-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://transcribestreaming-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://transcribestreaming-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://transcribestreaming-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://transcribestreaming-fips.{region}.api.amazonwebservices.eu",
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

const transcribeStreamingErrorBadRequestException = {
  name: "BadRequestException",
  retryable: null,
  schema: Schemas_BadRequestException,
};

const transcribeStreamingErrorInternalFailureException = {
  name: "InternalFailureException",
  retryable: null,
  schema: Schemas_InternalFailureException,
};

const transcribeStreamingErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: Schemas_LimitExceededException,
};

const transcribeStreamingErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const transcribeStreamingErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const transcribeStreamingErrorServiceUnavailableException = {
  name: "ServiceUnavailableException",
  retryable: null,
  schema: Schemas_ServiceUnavailableException,
};

const getMedicalScribeStreamOperation = () =>
  ({
    name: "GetMedicalScribeStream",
    method: "GET",
    path: "/medical-scribe-stream/:SessionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetMedicalScribeStreamRequest.mapFields(
        FxStruct_pick(["SessionId"]),
      ),
    },
    input: Schemas_GetMedicalScribeStreamRequest,
    output: Schemas_GetMedicalScribeStreamResponseContent,
    errors: [
      transcribeStreamingErrorBadRequestException,
      transcribeStreamingErrorInternalFailureException,
      transcribeStreamingErrorLimitExceededException,
      transcribeStreamingErrorResourceNotFoundException,
    ],
  }) as const;

const startCallAnalyticsStreamTranscriptionOperation = () =>
  ({
    name: "StartCallAnalyticsStreamTranscription",
    httpVersion: "h2",
    method: "POST",
    path: "/call-analytics-stream-transcription",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_StartCallAnalyticsStreamTranscriptionRequest.mapFields(
        FxStruct_pick([
          "VocabularyNames",
          "LanguageModelName",
          "VocabularyFilterName",
          "MediaSampleRateHertz",
          "MediaEncoding",
          "IdentifyLanguage",
          "PartialResultsStability",
          "LanguageOptions",
          "VocabularyFilterNames",
          "LanguageCode",
          "EnablePartialResultsStabilization",
          "VocabularyName",
          "ContentRedactionType",
          "ContentIdentificationType",
          "PreferredLanguage",
          "PiiEntityTypes",
          "VocabularyFilterMethod",
          "SessionId",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          VocabularyNames: "x-amzn-transcribe-vocabulary-names",
          LanguageModelName: "x-amzn-transcribe-language-model-name",
          VocabularyFilterName: "x-amzn-transcribe-vocabulary-filter-name",
          MediaSampleRateHertz: "x-amzn-transcribe-sample-rate",
          MediaEncoding: "x-amzn-transcribe-media-encoding",
          IdentifyLanguage: "x-amzn-transcribe-identify-language",
          PartialResultsStability:
            "x-amzn-transcribe-partial-results-stability",
          LanguageOptions: "x-amzn-transcribe-language-options",
          VocabularyFilterNames: "x-amzn-transcribe-vocabulary-filter-names",
          LanguageCode: "x-amzn-transcribe-language-code",
          EnablePartialResultsStabilization:
            "x-amzn-transcribe-enable-partial-results-stabilization",
          VocabularyName: "x-amzn-transcribe-vocabulary-name",
          ContentRedactionType: "x-amzn-transcribe-content-redaction-type",
          ContentIdentificationType:
            "x-amzn-transcribe-content-identification-type",
          PreferredLanguage: "x-amzn-transcribe-preferred-language",
          PiiEntityTypes: "x-amzn-transcribe-pii-entity-types",
          VocabularyFilterMethod: "x-amzn-transcribe-vocabulary-filter-method",
          SessionId: "x-amzn-transcribe-session-id",
        }),
      ),
      streamPayload: {
        member: "AudioStream",
        input: Schemas_StartCallAnalyticsStreamTranscriptionRequest,
        events:
          Schemas_StartCallAnalyticsStreamTranscriptionRequest.fields
            .AudioStream.event,
        schema: HttpApiSchema_StreamUint8Array({
          contentType: "application/vnd.amazon.eventstream",
        }),
      },
    },
    input: Schemas_StartCallAnalyticsStreamTranscriptionRequest,
    output: HttpApiSchema_WithHeaders(
      HttpApiSchema_StreamUint8Array({
        contentType: "application/vnd.amazon.eventstream",
      }),
      FxSchema_toCodecStringTree(
        Schemas_StartCallAnalyticsStreamTranscriptionResponse.mapFields(
          FxStruct_pick([
            "RequestId",
            "LanguageCode",
            "MediaSampleRateHertz",
            "MediaEncoding",
            "VocabularyName",
            "SessionId",
            "VocabularyFilterName",
            "VocabularyFilterMethod",
            "LanguageModelName",
            "IdentifyLanguage",
            "LanguageOptions",
            "PreferredLanguage",
            "VocabularyNames",
            "VocabularyFilterNames",
            "EnablePartialResultsStabilization",
            "PartialResultsStability",
            "ContentIdentificationType",
            "ContentRedactionType",
            "PiiEntityTypes",
          ]),
        ).pipe(
          FxSchema_encodeKeys({
            RequestId: "x-amzn-request-id",
            LanguageCode: "x-amzn-transcribe-language-code",
            MediaSampleRateHertz: "x-amzn-transcribe-sample-rate",
            MediaEncoding: "x-amzn-transcribe-media-encoding",
            VocabularyName: "x-amzn-transcribe-vocabulary-name",
            SessionId: "x-amzn-transcribe-session-id",
            VocabularyFilterName: "x-amzn-transcribe-vocabulary-filter-name",
            VocabularyFilterMethod:
              "x-amzn-transcribe-vocabulary-filter-method",
            LanguageModelName: "x-amzn-transcribe-language-model-name",
            IdentifyLanguage: "x-amzn-transcribe-identify-language",
            LanguageOptions: "x-amzn-transcribe-language-options",
            PreferredLanguage: "x-amzn-transcribe-preferred-language",
            VocabularyNames: "x-amzn-transcribe-vocabulary-names",
            VocabularyFilterNames: "x-amzn-transcribe-vocabulary-filter-names",
            EnablePartialResultsStabilization:
              "x-amzn-transcribe-enable-partial-results-stabilization",
            PartialResultsStability:
              "x-amzn-transcribe-partial-results-stability",
            ContentIdentificationType:
              "x-amzn-transcribe-content-identification-type",
            ContentRedactionType: "x-amzn-transcribe-content-redaction-type",
            PiiEntityTypes: "x-amzn-transcribe-pii-entity-types",
          }),
        ),
      ),
    ),
    errors: [
      transcribeStreamingErrorBadRequestException,
      transcribeStreamingErrorConflictException,
      transcribeStreamingErrorInternalFailureException,
      transcribeStreamingErrorLimitExceededException,
      transcribeStreamingErrorServiceUnavailableException,
    ],
  }) as const;

const startMedicalScribeStreamOperation = () =>
  ({
    name: "StartMedicalScribeStream",
    httpVersion: "h2",
    method: "POST",
    path: "/medical-scribe-stream",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_StartMedicalScribeStreamRequest.mapFields(
        FxStruct_pick([
          "LanguageCode",
          "MediaSampleRateHertz",
          "MediaEncoding",
          "SessionId",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          LanguageCode: "x-amzn-transcribe-language-code",
          MediaSampleRateHertz: "x-amzn-transcribe-sample-rate",
          MediaEncoding: "x-amzn-transcribe-media-encoding",
          SessionId: "x-amzn-transcribe-session-id",
        }),
      ),
      streamPayload: {
        member: "InputStream",
        input: Schemas_StartMedicalScribeStreamRequest,
        events:
          Schemas_StartMedicalScribeStreamRequest.fields.InputStream.event,
        schema: HttpApiSchema_StreamUint8Array({
          contentType: "application/vnd.amazon.eventstream",
        }),
      },
    },
    input: Schemas_StartMedicalScribeStreamRequest,
    output: HttpApiSchema_WithHeaders(
      HttpApiSchema_StreamUint8Array({
        contentType: "application/vnd.amazon.eventstream",
      }),
      FxSchema_toCodecStringTree(
        Schemas_StartMedicalScribeStreamResponse.mapFields(
          FxStruct_pick([
            "SessionId",
            "RequestId",
            "LanguageCode",
            "MediaSampleRateHertz",
            "MediaEncoding",
          ]),
        ).pipe(
          FxSchema_encodeKeys({
            SessionId: "x-amzn-transcribe-session-id",
            RequestId: "x-amzn-request-id",
            LanguageCode: "x-amzn-transcribe-language-code",
            MediaSampleRateHertz: "x-amzn-transcribe-sample-rate",
            MediaEncoding: "x-amzn-transcribe-media-encoding",
          }),
        ),
      ),
    ),
    errors: [
      transcribeStreamingErrorBadRequestException,
      transcribeStreamingErrorConflictException,
      transcribeStreamingErrorInternalFailureException,
      transcribeStreamingErrorLimitExceededException,
      transcribeStreamingErrorServiceUnavailableException,
    ],
  }) as const;

const startMedicalStreamTranscriptionOperation = () =>
  ({
    name: "StartMedicalStreamTranscription",
    httpVersion: "h2",
    method: "POST",
    path: "/medical-stream-transcription",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_StartMedicalStreamTranscriptionRequest.mapFields(
        FxStruct_pick([
          "Specialty",
          "LanguageCode",
          "Type",
          "VocabularyName",
          "ShowSpeakerLabel",
          "ContentIdentificationType",
          "MediaSampleRateHertz",
          "EnableChannelIdentification",
          "MediaEncoding",
          "NumberOfChannels",
          "SessionId",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          Specialty: "x-amzn-transcribe-specialty",
          LanguageCode: "x-amzn-transcribe-language-code",
          Type: "x-amzn-transcribe-type",
          VocabularyName: "x-amzn-transcribe-vocabulary-name",
          ShowSpeakerLabel: "x-amzn-transcribe-show-speaker-label",
          ContentIdentificationType:
            "x-amzn-transcribe-content-identification-type",
          MediaSampleRateHertz: "x-amzn-transcribe-sample-rate",
          EnableChannelIdentification:
            "x-amzn-transcribe-enable-channel-identification",
          MediaEncoding: "x-amzn-transcribe-media-encoding",
          NumberOfChannels: "x-amzn-transcribe-number-of-channels",
          SessionId: "x-amzn-transcribe-session-id",
        }),
      ),
      streamPayload: {
        member: "AudioStream",
        input: Schemas_StartMedicalStreamTranscriptionRequest,
        events:
          Schemas_StartMedicalStreamTranscriptionRequest.fields.AudioStream
            .event,
        schema: HttpApiSchema_StreamUint8Array({
          contentType: "application/vnd.amazon.eventstream",
        }),
      },
    },
    input: Schemas_StartMedicalStreamTranscriptionRequest,
    output: HttpApiSchema_WithHeaders(
      HttpApiSchema_StreamUint8Array({
        contentType: "application/vnd.amazon.eventstream",
      }),
      FxSchema_toCodecStringTree(
        Schemas_StartMedicalStreamTranscriptionResponse.mapFields(
          FxStruct_pick([
            "RequestId",
            "LanguageCode",
            "MediaSampleRateHertz",
            "MediaEncoding",
            "VocabularyName",
            "Specialty",
            "Type",
            "ShowSpeakerLabel",
            "SessionId",
            "EnableChannelIdentification",
            "NumberOfChannels",
            "ContentIdentificationType",
          ]),
        ).pipe(
          FxSchema_encodeKeys({
            RequestId: "x-amzn-request-id",
            LanguageCode: "x-amzn-transcribe-language-code",
            MediaSampleRateHertz: "x-amzn-transcribe-sample-rate",
            MediaEncoding: "x-amzn-transcribe-media-encoding",
            VocabularyName: "x-amzn-transcribe-vocabulary-name",
            Specialty: "x-amzn-transcribe-specialty",
            Type: "x-amzn-transcribe-type",
            ShowSpeakerLabel: "x-amzn-transcribe-show-speaker-label",
            SessionId: "x-amzn-transcribe-session-id",
            EnableChannelIdentification:
              "x-amzn-transcribe-enable-channel-identification",
            NumberOfChannels: "x-amzn-transcribe-number-of-channels",
            ContentIdentificationType:
              "x-amzn-transcribe-content-identification-type",
          }),
        ),
      ),
    ),
    errors: [
      transcribeStreamingErrorBadRequestException,
      transcribeStreamingErrorConflictException,
      transcribeStreamingErrorInternalFailureException,
      transcribeStreamingErrorLimitExceededException,
      transcribeStreamingErrorServiceUnavailableException,
    ],
  }) as const;

const startStreamTranscriptionOperation = () =>
  ({
    name: "StartStreamTranscription",
    httpVersion: "h2",
    method: "POST",
    path: "/stream-transcription",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_StartStreamTranscriptionRequest.mapFields(
        FxStruct_pick([
          "IdentifyMultipleLanguages",
          "VocabularyNames",
          "LanguageModelName",
          "VocabularyFilterName",
          "MediaEncoding",
          "IdentifyLanguage",
          "LanguageCode",
          "EnablePartialResultsStabilization",
          "VocabularyName",
          "ShowSpeakerLabel",
          "ContentIdentificationType",
          "PiiEntityTypes",
          "PreferredLanguage",
          "EnableChannelIdentification",
          "SessionId",
          "MediaSampleRateHertz",
          "TranscriptFormat",
          "PartialResultsStability",
          "LanguageOptions",
          "VocabularyFilterNames",
          "SessionResumeWindow",
          "ContentRedactionType",
          "VocabularyFilterMethod",
          "NumberOfChannels",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          IdentifyMultipleLanguages:
            "x-amzn-transcribe-identify-multiple-languages",
          VocabularyNames: "x-amzn-transcribe-vocabulary-names",
          LanguageModelName: "x-amzn-transcribe-language-model-name",
          VocabularyFilterName: "x-amzn-transcribe-vocabulary-filter-name",
          MediaEncoding: "x-amzn-transcribe-media-encoding",
          IdentifyLanguage: "x-amzn-transcribe-identify-language",
          LanguageCode: "x-amzn-transcribe-language-code",
          EnablePartialResultsStabilization:
            "x-amzn-transcribe-enable-partial-results-stabilization",
          VocabularyName: "x-amzn-transcribe-vocabulary-name",
          ShowSpeakerLabel: "x-amzn-transcribe-show-speaker-label",
          ContentIdentificationType:
            "x-amzn-transcribe-content-identification-type",
          PiiEntityTypes: "x-amzn-transcribe-pii-entity-types",
          PreferredLanguage: "x-amzn-transcribe-preferred-language",
          EnableChannelIdentification:
            "x-amzn-transcribe-enable-channel-identification",
          SessionId: "x-amzn-transcribe-session-id",
          MediaSampleRateHertz: "x-amzn-transcribe-sample-rate",
          TranscriptFormat: "x-amzn-transcribe-transcript-format",
          PartialResultsStability:
            "x-amzn-transcribe-partial-results-stability",
          LanguageOptions: "x-amzn-transcribe-language-options",
          VocabularyFilterNames: "x-amzn-transcribe-vocabulary-filter-names",
          SessionResumeWindow: "x-amzn-transcribe-session-resume-window",
          ContentRedactionType: "x-amzn-transcribe-content-redaction-type",
          VocabularyFilterMethod: "x-amzn-transcribe-vocabulary-filter-method",
          NumberOfChannels: "x-amzn-transcribe-number-of-channels",
        }),
      ),
      streamPayload: {
        member: "AudioStream",
        input: Schemas_StartStreamTranscriptionRequest,
        events:
          Schemas_StartStreamTranscriptionRequest.fields.AudioStream.event,
        schema: HttpApiSchema_StreamUint8Array({
          contentType: "application/vnd.amazon.eventstream",
        }),
      },
    },
    input: Schemas_StartStreamTranscriptionRequest,
    output: HttpApiSchema_WithHeaders(
      HttpApiSchema_StreamUint8Array({
        contentType: "application/vnd.amazon.eventstream",
      }),
      FxSchema_toCodecStringTree(
        Schemas_StartStreamTranscriptionResponse.mapFields(
          FxStruct_pick([
            "RequestId",
            "LanguageCode",
            "MediaSampleRateHertz",
            "MediaEncoding",
            "VocabularyName",
            "SessionId",
            "VocabularyFilterName",
            "VocabularyFilterMethod",
            "ShowSpeakerLabel",
            "EnableChannelIdentification",
            "NumberOfChannels",
            "EnablePartialResultsStabilization",
            "PartialResultsStability",
            "ContentIdentificationType",
            "ContentRedactionType",
            "PiiEntityTypes",
            "LanguageModelName",
            "IdentifyLanguage",
            "LanguageOptions",
            "PreferredLanguage",
            "IdentifyMultipleLanguages",
            "VocabularyNames",
            "VocabularyFilterNames",
            "SessionResumeWindow",
            "TranscriptFormat",
          ]),
        ).pipe(
          FxSchema_encodeKeys({
            RequestId: "x-amzn-request-id",
            LanguageCode: "x-amzn-transcribe-language-code",
            MediaSampleRateHertz: "x-amzn-transcribe-sample-rate",
            MediaEncoding: "x-amzn-transcribe-media-encoding",
            VocabularyName: "x-amzn-transcribe-vocabulary-name",
            SessionId: "x-amzn-transcribe-session-id",
            VocabularyFilterName: "x-amzn-transcribe-vocabulary-filter-name",
            VocabularyFilterMethod:
              "x-amzn-transcribe-vocabulary-filter-method",
            ShowSpeakerLabel: "x-amzn-transcribe-show-speaker-label",
            EnableChannelIdentification:
              "x-amzn-transcribe-enable-channel-identification",
            NumberOfChannels: "x-amzn-transcribe-number-of-channels",
            EnablePartialResultsStabilization:
              "x-amzn-transcribe-enable-partial-results-stabilization",
            PartialResultsStability:
              "x-amzn-transcribe-partial-results-stability",
            ContentIdentificationType:
              "x-amzn-transcribe-content-identification-type",
            ContentRedactionType: "x-amzn-transcribe-content-redaction-type",
            PiiEntityTypes: "x-amzn-transcribe-pii-entity-types",
            LanguageModelName: "x-amzn-transcribe-language-model-name",
            IdentifyLanguage: "x-amzn-transcribe-identify-language",
            LanguageOptions: "x-amzn-transcribe-language-options",
            PreferredLanguage: "x-amzn-transcribe-preferred-language",
            IdentifyMultipleLanguages:
              "x-amzn-transcribe-identify-multiple-languages",
            VocabularyNames: "x-amzn-transcribe-vocabulary-names",
            VocabularyFilterNames: "x-amzn-transcribe-vocabulary-filter-names",
            SessionResumeWindow: "x-amzn-transcribe-session-resume-window",
            TranscriptFormat: "x-amzn-transcribe-transcript-format",
          }),
        ),
      ),
    ),
    errors: [
      transcribeStreamingErrorBadRequestException,
      transcribeStreamingErrorConflictException,
      transcribeStreamingErrorInternalFailureException,
      transcribeStreamingErrorLimitExceededException,
      transcribeStreamingErrorServiceUnavailableException,
    ],
  }) as const;

/** Provides details about the specified Amazon Web Services HealthScribe streaming session. To view the status of the streaming session, check the StreamStatus field in the response. To get the details of post-stream analytics, including its status, check the PostStreamAnalyticsResult field in the response. */
export const makeGetMedicalScribeStream = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transcribeStreamingService)(
      getMedicalScribeStreamOperation(),
    ),
  );

/** Starts a bidirectional HTTP/2 or WebSocket stream where audio is streamed to Amazon Transcribe and the transcription results are streamed to your application. Use this operation for Call Analytics transcriptions. The response includes metadata and an event stream. Keep the Effect scope open while reading the stream. */
export const makeStartCallAnalyticsStreamTranscription = () =>
  FxEffect_map(AwsClient, (aws) =>
    FxFunction_flow(
      aws.bindEventStreamResponseOperation(transcribeStreamingService)(
        startCallAnalyticsStreamTranscriptionOperation(),
        FxSchema_Union([
          FxSchema_Struct({
            eventType: FxSchema_Literal("BadRequestException"),
            payload: awsJsonEventPayload(Schemas_BadRequestException),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("CategoryEvent"),
            payload: awsJsonEventPayload(Schemas_CategoryEvent),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("ConflictException"),
            payload: awsJsonEventPayload(Schemas_ConflictException),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("InternalFailureException"),
            payload: awsJsonEventPayload(Schemas_InternalFailureException),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("LimitExceededException"),
            payload: awsJsonEventPayload(Schemas_LimitExceededException),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("ServiceUnavailableException"),
            payload: awsJsonEventPayload(Schemas_ServiceUnavailableException),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("UtteranceEvent"),
            payload: awsJsonEventPayload(Schemas_UtteranceEvent),
          }),
        ]).pipe(FxSchema_toTaggedUnion("eventType")),
        readAwsEventStream,
      ),
      FxEffect_map((response) =>
        FxStruct_assign(response.headers, {
          CallAnalyticsTranscriptResultStream: response.body,
        }),
      ),
    ),
  );

/** Starts a bidirectional HTTP/2 stream, where audio is streamed to Amazon Web Services HealthScribe and the transcription results are streamed to your application. The response includes metadata and an event stream. Keep the Effect scope open while reading the stream. */
export const makeStartMedicalScribeStream = () =>
  FxEffect_map(AwsClient, (aws) =>
    FxFunction_flow(
      aws.bindEventStreamResponseOperation(transcribeStreamingService)(
        startMedicalScribeStreamOperation(),
        FxSchema_Union([
          FxSchema_Struct({
            eventType: FxSchema_Literal("BadRequestException"),
            payload: awsJsonEventPayload(Schemas_BadRequestException),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("ConflictException"),
            payload: awsJsonEventPayload(Schemas_ConflictException),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("InternalFailureException"),
            payload: awsJsonEventPayload(Schemas_InternalFailureException),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("LimitExceededException"),
            payload: awsJsonEventPayload(Schemas_LimitExceededException),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("ServiceUnavailableException"),
            payload: awsJsonEventPayload(Schemas_ServiceUnavailableException),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("TranscriptEvent"),
            payload: awsJsonEventPayload(Schemas_MedicalScribeTranscriptEvent),
          }),
        ]).pipe(FxSchema_toTaggedUnion("eventType")),
        readAwsEventStream,
      ),
      FxEffect_map((response) =>
        FxStruct_assign(response.headers, { ResultStream: response.body }),
      ),
    ),
  );

/** Starts a bidirectional HTTP/2 or WebSocket stream where audio is streamed to Amazon Transcribe Medical and the transcription results are streamed to your application. The response includes metadata and an event stream. Keep the Effect scope open while reading the stream. */
export const makeStartMedicalStreamTranscription = () =>
  FxEffect_map(AwsClient, (aws) =>
    FxFunction_flow(
      aws.bindEventStreamResponseOperation(transcribeStreamingService)(
        startMedicalStreamTranscriptionOperation(),
        FxSchema_Union([
          FxSchema_Struct({
            eventType: FxSchema_Literal("BadRequestException"),
            payload: awsJsonEventPayload(Schemas_BadRequestException),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("ConflictException"),
            payload: awsJsonEventPayload(Schemas_ConflictException),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("InternalFailureException"),
            payload: awsJsonEventPayload(Schemas_InternalFailureException),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("LimitExceededException"),
            payload: awsJsonEventPayload(Schemas_LimitExceededException),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("ServiceUnavailableException"),
            payload: awsJsonEventPayload(Schemas_ServiceUnavailableException),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("TranscriptEvent"),
            payload: awsJsonEventPayload(Schemas_MedicalTranscriptEvent),
          }),
        ]).pipe(FxSchema_toTaggedUnion("eventType")),
        readAwsEventStream,
      ),
      FxEffect_map((response) =>
        FxStruct_assign(response.headers, {
          TranscriptResultStream: response.body,
        }),
      ),
    ),
  );

/** Starts a bidirectional HTTP/2 or WebSocket stream where audio is streamed to Amazon Transcribe and the transcription results are streamed to your application. The response includes metadata and an event stream. Keep the Effect scope open while reading the stream. */
export const makeStartStreamTranscription = () =>
  FxEffect_map(AwsClient, (aws) =>
    FxFunction_flow(
      aws.bindEventStreamResponseOperation(transcribeStreamingService)(
        startStreamTranscriptionOperation(),
        FxSchema_Union([
          FxSchema_Struct({
            eventType: FxSchema_Literal("BadRequestException"),
            payload: awsJsonEventPayload(Schemas_BadRequestException),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("ConflictException"),
            payload: awsJsonEventPayload(Schemas_ConflictException),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("InternalFailureException"),
            payload: awsJsonEventPayload(Schemas_InternalFailureException),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("LimitExceededException"),
            payload: awsJsonEventPayload(Schemas_LimitExceededException),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("ServiceUnavailableException"),
            payload: awsJsonEventPayload(Schemas_ServiceUnavailableException),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("TranscriptEvent"),
            payload: awsJsonEventPayload(Schemas_TranscriptEvent),
          }),
        ]).pipe(FxSchema_toTaggedUnion("eventType")),
        readAwsEventStream,
      ),
      FxEffect_map((response) =>
        FxStruct_assign(response.headers, {
          TranscriptResultStream: response.body,
        }),
      ),
    ),
  );

/** The makeTranscribeStreamingClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeTranscribeStreamingClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(transcribeStreamingService);
    const bindEventStreamResponseOperation =
      aws.bindEventStreamResponseOperation(transcribeStreamingService);
    return {
      /** Provides details about the specified Amazon Web Services HealthScribe streaming session. To view the status of the streaming session, check the StreamStatus field in the response. To get the details of post-stream analytics, including its status, check the PostStreamAnalyticsResult field in the response. */
      getMedicalScribeStream: bindOperation(getMedicalScribeStreamOperation()),
      /** Starts a bidirectional HTTP/2 or WebSocket stream where audio is streamed to Amazon Transcribe and the transcription results are streamed to your application. Use this operation for Call Analytics transcriptions. The response includes metadata and an event stream. Keep the Effect scope open while reading the stream. */
      startCallAnalyticsStreamTranscription: FxFunction_flow(
        bindEventStreamResponseOperation(
          startCallAnalyticsStreamTranscriptionOperation(),
          FxSchema_Union([
            FxSchema_Struct({
              eventType: FxSchema_Literal("BadRequestException"),
              payload: awsJsonEventPayload(Schemas_BadRequestException),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("CategoryEvent"),
              payload: awsJsonEventPayload(Schemas_CategoryEvent),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("ConflictException"),
              payload: awsJsonEventPayload(Schemas_ConflictException),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("InternalFailureException"),
              payload: awsJsonEventPayload(Schemas_InternalFailureException),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("LimitExceededException"),
              payload: awsJsonEventPayload(Schemas_LimitExceededException),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("ServiceUnavailableException"),
              payload: awsJsonEventPayload(Schemas_ServiceUnavailableException),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("UtteranceEvent"),
              payload: awsJsonEventPayload(Schemas_UtteranceEvent),
            }),
          ]).pipe(FxSchema_toTaggedUnion("eventType")),
          readAwsEventStream,
        ),
        FxEffect_map((response) =>
          FxStruct_assign(response.headers, {
            CallAnalyticsTranscriptResultStream: response.body,
          }),
        ),
      ),
      /** Starts a bidirectional HTTP/2 stream, where audio is streamed to Amazon Web Services HealthScribe and the transcription results are streamed to your application. The response includes metadata and an event stream. Keep the Effect scope open while reading the stream. */
      startMedicalScribeStream: FxFunction_flow(
        bindEventStreamResponseOperation(
          startMedicalScribeStreamOperation(),
          FxSchema_Union([
            FxSchema_Struct({
              eventType: FxSchema_Literal("BadRequestException"),
              payload: awsJsonEventPayload(Schemas_BadRequestException),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("ConflictException"),
              payload: awsJsonEventPayload(Schemas_ConflictException),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("InternalFailureException"),
              payload: awsJsonEventPayload(Schemas_InternalFailureException),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("LimitExceededException"),
              payload: awsJsonEventPayload(Schemas_LimitExceededException),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("ServiceUnavailableException"),
              payload: awsJsonEventPayload(Schemas_ServiceUnavailableException),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("TranscriptEvent"),
              payload: awsJsonEventPayload(
                Schemas_MedicalScribeTranscriptEvent,
              ),
            }),
          ]).pipe(FxSchema_toTaggedUnion("eventType")),
          readAwsEventStream,
        ),
        FxEffect_map((response) =>
          FxStruct_assign(response.headers, { ResultStream: response.body }),
        ),
      ),
      /** Starts a bidirectional HTTP/2 or WebSocket stream where audio is streamed to Amazon Transcribe Medical and the transcription results are streamed to your application. The response includes metadata and an event stream. Keep the Effect scope open while reading the stream. */
      startMedicalStreamTranscription: FxFunction_flow(
        bindEventStreamResponseOperation(
          startMedicalStreamTranscriptionOperation(),
          FxSchema_Union([
            FxSchema_Struct({
              eventType: FxSchema_Literal("BadRequestException"),
              payload: awsJsonEventPayload(Schemas_BadRequestException),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("ConflictException"),
              payload: awsJsonEventPayload(Schemas_ConflictException),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("InternalFailureException"),
              payload: awsJsonEventPayload(Schemas_InternalFailureException),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("LimitExceededException"),
              payload: awsJsonEventPayload(Schemas_LimitExceededException),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("ServiceUnavailableException"),
              payload: awsJsonEventPayload(Schemas_ServiceUnavailableException),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("TranscriptEvent"),
              payload: awsJsonEventPayload(Schemas_MedicalTranscriptEvent),
            }),
          ]).pipe(FxSchema_toTaggedUnion("eventType")),
          readAwsEventStream,
        ),
        FxEffect_map((response) =>
          FxStruct_assign(response.headers, {
            TranscriptResultStream: response.body,
          }),
        ),
      ),
      /** Starts a bidirectional HTTP/2 or WebSocket stream where audio is streamed to Amazon Transcribe and the transcription results are streamed to your application. The response includes metadata and an event stream. Keep the Effect scope open while reading the stream. */
      startStreamTranscription: FxFunction_flow(
        bindEventStreamResponseOperation(
          startStreamTranscriptionOperation(),
          FxSchema_Union([
            FxSchema_Struct({
              eventType: FxSchema_Literal("BadRequestException"),
              payload: awsJsonEventPayload(Schemas_BadRequestException),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("ConflictException"),
              payload: awsJsonEventPayload(Schemas_ConflictException),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("InternalFailureException"),
              payload: awsJsonEventPayload(Schemas_InternalFailureException),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("LimitExceededException"),
              payload: awsJsonEventPayload(Schemas_LimitExceededException),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("ServiceUnavailableException"),
              payload: awsJsonEventPayload(Schemas_ServiceUnavailableException),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("TranscriptEvent"),
              payload: awsJsonEventPayload(Schemas_TranscriptEvent),
            }),
          ]).pipe(FxSchema_toTaggedUnion("eventType")),
          readAwsEventStream,
        ),
        FxEffect_map((response) =>
          FxStruct_assign(response.headers, {
            TranscriptResultStream: response.body,
          }),
        ),
      ),
    };
  },
);
