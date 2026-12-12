import { readAwsEventStream } from "@nomoss/aws-sdk-core/event-stream";
import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsHttpBlobBody, awsJsonEventPayload } from "@nomoss/aws-sdk-core/json-codecs";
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
  DeleteLexiconInput as Schemas_DeleteLexiconInput,
  DescribeVoicesInput as Schemas_DescribeVoicesInput,
  DescribeVoicesResponseContent as Schemas_DescribeVoicesResponseContent,
  EngineNotSupportedException as Schemas_EngineNotSupportedException,
  GetLexiconInput as Schemas_GetLexiconInput,
  GetLexiconResponseContent as Schemas_GetLexiconResponseContent,
  GetSpeechSynthesisTaskInput as Schemas_GetSpeechSynthesisTaskInput,
  GetSpeechSynthesisTaskResponseContent as Schemas_GetSpeechSynthesisTaskResponseContent,
  InvalidLexiconException as Schemas_InvalidLexiconException,
  InvalidNextTokenException as Schemas_InvalidNextTokenException,
  InvalidS3BucketException as Schemas_InvalidS3BucketException,
  InvalidS3KeyException as Schemas_InvalidS3KeyException,
  InvalidSampleRateException as Schemas_InvalidSampleRateException,
  InvalidSnsTopicArnException as Schemas_InvalidSnsTopicArnException,
  InvalidSsmlException as Schemas_InvalidSsmlException,
  InvalidTaskIdException as Schemas_InvalidTaskIdException,
  LanguageNotSupportedException as Schemas_LanguageNotSupportedException,
  LexiconNotFoundException as Schemas_LexiconNotFoundException,
  LexiconSizeExceededException as Schemas_LexiconSizeExceededException,
  ListLexiconsInput as Schemas_ListLexiconsInput,
  ListLexiconsResponseContent as Schemas_ListLexiconsResponseContent,
  ListSpeechSynthesisTasksInput as Schemas_ListSpeechSynthesisTasksInput,
  ListSpeechSynthesisTasksResponseContent as Schemas_ListSpeechSynthesisTasksResponseContent,
  MarksNotSupportedForFormatException as Schemas_MarksNotSupportedForFormatException,
  MaxLexemeLengthExceededException as Schemas_MaxLexemeLengthExceededException,
  MaxLexiconsNumberExceededException as Schemas_MaxLexiconsNumberExceededException,
  PutLexiconInput as Schemas_PutLexiconInput,
  ServiceFailureException as Schemas_ServiceFailureException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  SsmlMarksNotSupportedForTextTypeException as Schemas_SsmlMarksNotSupportedForTextTypeException,
  StartSpeechSynthesisStreamInput as Schemas_StartSpeechSynthesisStreamInput,
  StartSpeechSynthesisStreamOutput as Schemas_StartSpeechSynthesisStreamOutput,
  StartSpeechSynthesisTaskInput as Schemas_StartSpeechSynthesisTaskInput,
  StartSpeechSynthesisTaskResponseContent as Schemas_StartSpeechSynthesisTaskResponseContent,
  StreamClosedEvent as Schemas_StreamClosedEvent,
  SynthesisTaskNotFoundException as Schemas_SynthesisTaskNotFoundException,
  SynthesizeSpeechInput as Schemas_SynthesizeSpeechInput,
  SynthesizeSpeechOutput as Schemas_SynthesizeSpeechOutput,
  TextLengthExceededException as Schemas_TextLengthExceededException,
  ThrottlingException as Schemas_ThrottlingException,
  UnsupportedPlsAlphabetException as Schemas_UnsupportedPlsAlphabetException,
  UnsupportedPlsLanguageException as Schemas_UnsupportedPlsLanguageException,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const pollyService: AwsServiceDefinition = {
  service: "com.amazonaws.polly#Parrot_v1",
  version: "2016-06-10",
  protocol: "restJson1",
  signingName: "polly",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://polly.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://polly.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://polly.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://polly.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://polly.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://polly.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://polly-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://polly-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://polly-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://polly-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://polly-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://polly-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://polly.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://polly.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://polly.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://polly.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://polly.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://polly.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://polly-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://polly-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://polly-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://polly-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://polly-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://polly-fips.{region}.api.amazonwebservices.eu",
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

const pollyErrorLexiconNotFoundException = {
  name: "LexiconNotFoundException",
  retryable: null,
  schema: Schemas_LexiconNotFoundException,
};

const pollyErrorServiceFailureException = {
  name: "ServiceFailureException",
  retryable: null,
  schema: Schemas_ServiceFailureException,
};

const pollyErrorInvalidNextTokenException = {
  name: "InvalidNextTokenException",
  retryable: null,
  schema: Schemas_InvalidNextTokenException,
};

const pollyErrorInvalidTaskIdException = {
  name: "InvalidTaskIdException",
  retryable: null,
  schema: Schemas_InvalidTaskIdException,
};

const pollyErrorSynthesisTaskNotFoundException = {
  name: "SynthesisTaskNotFoundException",
  retryable: null,
  schema: Schemas_SynthesisTaskNotFoundException,
};

const pollyErrorInvalidLexiconException = {
  name: "InvalidLexiconException",
  retryable: null,
  schema: Schemas_InvalidLexiconException,
};

const pollyErrorLexiconSizeExceededException = {
  name: "LexiconSizeExceededException",
  retryable: null,
  schema: Schemas_LexiconSizeExceededException,
};

const pollyErrorMaxLexemeLengthExceededException = {
  name: "MaxLexemeLengthExceededException",
  retryable: null,
  schema: Schemas_MaxLexemeLengthExceededException,
};

const pollyErrorMaxLexiconsNumberExceededException = {
  name: "MaxLexiconsNumberExceededException",
  retryable: null,
  schema: Schemas_MaxLexiconsNumberExceededException,
};

const pollyErrorUnsupportedPlsAlphabetException = {
  name: "UnsupportedPlsAlphabetException",
  retryable: null,
  schema: Schemas_UnsupportedPlsAlphabetException,
};

const pollyErrorUnsupportedPlsLanguageException = {
  name: "UnsupportedPlsLanguageException",
  retryable: null,
  schema: Schemas_UnsupportedPlsLanguageException,
};

const pollyErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const pollyErrorThrottlingException = {
  name: "ThrottlingException",
  code: "Throttling",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const pollyErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const pollyErrorEngineNotSupportedException = {
  name: "EngineNotSupportedException",
  retryable: null,
  schema: Schemas_EngineNotSupportedException,
};

const pollyErrorInvalidS3BucketException = {
  name: "InvalidS3BucketException",
  retryable: null,
  schema: Schemas_InvalidS3BucketException,
};

const pollyErrorInvalidS3KeyException = {
  name: "InvalidS3KeyException",
  retryable: null,
  schema: Schemas_InvalidS3KeyException,
};

const pollyErrorInvalidSampleRateException = {
  name: "InvalidSampleRateException",
  retryable: null,
  schema: Schemas_InvalidSampleRateException,
};

const pollyErrorInvalidSnsTopicArnException = {
  name: "InvalidSnsTopicArnException",
  retryable: null,
  schema: Schemas_InvalidSnsTopicArnException,
};

const pollyErrorInvalidSsmlException = {
  name: "InvalidSsmlException",
  retryable: null,
  schema: Schemas_InvalidSsmlException,
};

const pollyErrorLanguageNotSupportedException = {
  name: "LanguageNotSupportedException",
  retryable: null,
  schema: Schemas_LanguageNotSupportedException,
};

const pollyErrorMarksNotSupportedForFormatException = {
  name: "MarksNotSupportedForFormatException",
  retryable: null,
  schema: Schemas_MarksNotSupportedForFormatException,
};

const pollyErrorSsmlMarksNotSupportedForTextTypeException = {
  name: "SsmlMarksNotSupportedForTextTypeException",
  retryable: null,
  schema: Schemas_SsmlMarksNotSupportedForTextTypeException,
};

const pollyErrorTextLengthExceededException = {
  name: "TextLengthExceededException",
  retryable: null,
  schema: Schemas_TextLengthExceededException,
};

const deleteLexiconOperation = () =>
  ({
    name: "DeleteLexicon",
    method: "DELETE",
    path: "/v1/lexicons/:Name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteLexiconInput.mapFields(FxStruct_pick(["Name"])),
    },
    input: Schemas_DeleteLexiconInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      pollyErrorLexiconNotFoundException,
      pollyErrorServiceFailureException,
    ],
  }) as const;

const describeVoicesOperation = () =>
  ({
    name: "DescribeVoices",
    method: "GET",
    path: "/v1/voices",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_DescribeVoicesInput.mapFields(
        FxStruct_pick([
          "LanguageCode",
          "NextToken",
          "Engine",
          "IncludeAdditionalLanguageCodes",
        ]),
      ),
    },
    input: Schemas_DescribeVoicesInput,
    output: Schemas_DescribeVoicesResponseContent,
    errors: [
      pollyErrorInvalidNextTokenException,
      pollyErrorServiceFailureException,
    ],
  }) as const;

const getLexiconOperation = () =>
  ({
    name: "GetLexicon",
    method: "GET",
    path: "/v1/lexicons/:Name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetLexiconInput.mapFields(FxStruct_pick(["Name"])),
    },
    input: Schemas_GetLexiconInput,
    output: Schemas_GetLexiconResponseContent,
    errors: [
      pollyErrorLexiconNotFoundException,
      pollyErrorServiceFailureException,
    ],
  }) as const;

const getSpeechSynthesisTaskOperation = () =>
  ({
    name: "GetSpeechSynthesisTask",
    method: "GET",
    path: "/v1/synthesisTasks/:TaskId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetSpeechSynthesisTaskInput.mapFields(
        FxStruct_pick(["TaskId"]),
      ),
    },
    input: Schemas_GetSpeechSynthesisTaskInput,
    output: Schemas_GetSpeechSynthesisTaskResponseContent,
    errors: [
      pollyErrorInvalidTaskIdException,
      pollyErrorServiceFailureException,
      pollyErrorSynthesisTaskNotFoundException,
    ],
  }) as const;

const listLexiconsOperation = () =>
  ({
    name: "ListLexicons",
    method: "GET",
    path: "/v1/lexicons",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListLexiconsInput.mapFields(FxStruct_pick(["NextToken"])),
    },
    input: Schemas_ListLexiconsInput,
    output: Schemas_ListLexiconsResponseContent,
    errors: [
      pollyErrorInvalidNextTokenException,
      pollyErrorServiceFailureException,
    ],
  }) as const;

const listSpeechSynthesisTasksOperation = () =>
  ({
    name: "ListSpeechSynthesisTasks",
    method: "GET",
    path: "/v1/synthesisTasks",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListSpeechSynthesisTasksInput.mapFields(
        FxStruct_pick(["Status", "NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListSpeechSynthesisTasksInput,
    output: Schemas_ListSpeechSynthesisTasksResponseContent,
    errors: [
      pollyErrorInvalidNextTokenException,
      pollyErrorServiceFailureException,
    ],
  }) as const;

const putLexiconOperation = () =>
  ({
    name: "PutLexicon",
    method: "PUT",
    path: "/v1/lexicons/:Name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PutLexiconInput.mapFields(FxStruct_pick(["Name"])),
      payload: Schemas_PutLexiconInput.mapFields(FxStruct_pick(["Content"])),
    },
    input: Schemas_PutLexiconInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      pollyErrorInvalidLexiconException,
      pollyErrorLexiconSizeExceededException,
      pollyErrorMaxLexemeLengthExceededException,
      pollyErrorMaxLexiconsNumberExceededException,
      pollyErrorServiceFailureException,
      pollyErrorUnsupportedPlsAlphabetException,
      pollyErrorUnsupportedPlsLanguageException,
    ],
  }) as const;

const startSpeechSynthesisStreamOperation = () =>
  ({
    name: "StartSpeechSynthesisStream",
    httpVersion: "h2",
    method: "POST",
    path: "/v1/synthesisStream",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_StartSpeechSynthesisStreamInput.mapFields(
        FxStruct_pick([
          "LanguageCode",
          "SampleRate",
          "OutputFormat",
          "VoiceId",
          "LexiconNames",
          "Engine",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          LanguageCode: "x-amzn-LanguageCode",
          SampleRate: "x-amzn-SampleRate",
          OutputFormat: "x-amzn-OutputFormat",
          VoiceId: "x-amzn-VoiceId",
          LexiconNames: "x-amzn-LexiconNames",
          Engine: "x-amzn-Engine",
        }),
      ),
      streamPayload: {
        member: "ActionStream",
        input: Schemas_StartSpeechSynthesisStreamInput,
        events: FxSchema_requiredKey(
          Schemas_StartSpeechSynthesisStreamInput.fields.ActionStream,
        ).event,
        schema: HttpApiSchema_StreamUint8Array({
          contentType: "application/vnd.amazon.eventstream",
        }),
      },
    },
    input: Schemas_StartSpeechSynthesisStreamInput,
    output: HttpApiSchema_WithHeaders(
      HttpApiSchema_StreamUint8Array({
        contentType: "application/vnd.amazon.eventstream",
      }),
      FxSchema_toCodecStringTree(
        Schemas_StartSpeechSynthesisStreamOutput.mapFields(
          FxStruct_pick([]),
        ).pipe(FxSchema_encodeKeys({})),
      ),
    ),
    errors: [
      pollyErrorServiceFailureException,
      pollyErrorServiceQuotaExceededException,
      pollyErrorThrottlingException,
      pollyErrorValidationException,
    ],
  }) as const;

const startSpeechSynthesisTaskOperation = () =>
  ({
    name: "StartSpeechSynthesisTask",
    method: "POST",
    path: "/v1/synthesisTasks",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_StartSpeechSynthesisTaskInput.mapFields(
        FxStruct_pick([
          "LanguageCode",
          "OutputS3KeyPrefix",
          "SampleRate",
          "OutputFormat",
          "Text",
          "VoiceId",
          "SnsTopicArn",
          "LexiconNames",
          "SpeechMarkTypes",
          "Engine",
          "OutputS3BucketName",
          "TextType",
        ]),
      ),
    },
    input: Schemas_StartSpeechSynthesisTaskInput,
    output: Schemas_StartSpeechSynthesisTaskResponseContent,
    errors: [
      pollyErrorEngineNotSupportedException,
      pollyErrorInvalidS3BucketException,
      pollyErrorInvalidS3KeyException,
      pollyErrorInvalidSampleRateException,
      pollyErrorInvalidSnsTopicArnException,
      pollyErrorInvalidSsmlException,
      pollyErrorLanguageNotSupportedException,
      pollyErrorLexiconNotFoundException,
      pollyErrorMarksNotSupportedForFormatException,
      pollyErrorServiceFailureException,
      pollyErrorSsmlMarksNotSupportedForTextTypeException,
      pollyErrorTextLengthExceededException,
    ],
  }) as const;

const synthesizeSpeechOperation = () =>
  ({
    name: "SynthesizeSpeech",
    method: "POST",
    path: "/v1/speech",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_SynthesizeSpeechInput.mapFields(
        FxStruct_pick([
          "LanguageCode",
          "SampleRate",
          "OutputFormat",
          "Text",
          "VoiceId",
          "LexiconNames",
          "SpeechMarkTypes",
          "Engine",
          "TextType",
        ]),
      ),
    },
    input: Schemas_SynthesizeSpeechInput,
    output: HttpApiSchema_WithHeaders(
      HttpApiSchema_StreamUint8Array({
        contentType: "application/octet-stream",
      }),
      FxSchema_toCodecStringTree(
        Schemas_SynthesizeSpeechOutput.mapFields(
          FxStruct_pick(["ContentType", "RequestCharacters"]),
        ).pipe(
          FxSchema_encodeKeys({
            ContentType: "content-type",
            RequestCharacters: "x-amzn-requestcharacters",
          }),
        ),
      ),
    ),
    errors: [
      pollyErrorEngineNotSupportedException,
      pollyErrorInvalidSampleRateException,
      pollyErrorInvalidSsmlException,
      pollyErrorLanguageNotSupportedException,
      pollyErrorLexiconNotFoundException,
      pollyErrorMarksNotSupportedForFormatException,
      pollyErrorServiceFailureException,
      pollyErrorSsmlMarksNotSupportedForTextTypeException,
      pollyErrorTextLengthExceededException,
    ],
  }) as const;

/** Deletes the specified pronunciation lexicon stored in an Amazon Web Services Region. A lexicon which has been deleted is not available for speech synthesis, nor is it possible to retrieve it using either the GetLexicon or ListLexicon APIs. Success means AWS accepted the request. */
export const makeDeleteLexicon = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pollyService)(deleteLexiconOperation()),
  );

/** Returns the list of voices that are available for use when requesting speech synthesis. Each voice speaks a specified language, is either male or female, and is identified by an ID, which is the ASCII version of the voice name. */
export const makeDescribeVoices = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pollyService)(describeVoicesOperation()),
  );

/** Returns the content of the specified pronunciation lexicon stored in an Amazon Web Services Region. For more information, see Managing Lexicons. */
export const makeGetLexicon = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pollyService)(getLexiconOperation()),
  );

/** Retrieves a specific SpeechSynthesisTask object based on its TaskID. This object contains information about the given speech synthesis task, including the status of the task, and a link to the S3 bucket containing the output of the task. */
export const makeGetSpeechSynthesisTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pollyService)(getSpeechSynthesisTaskOperation()),
  );

/** Returns a list of pronunciation lexicons stored in an Amazon Web Services Region. For more information, see Managing Lexicons. */
export const makeListLexicons = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pollyService)(listLexiconsOperation()),
  );

/** Returns a list of SpeechSynthesisTask objects ordered by their creation date. This operation can filter the tasks by their status, for example, allowing users to list only tasks that are completed. This call returns one page. Use listSpeechSynthesisTasksPages to read subsequent pages. */
export const makeListSpeechSynthesisTasks = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pollyService)(listSpeechSynthesisTasksOperation()),
  );

/** Stores a pronunciation lexicon in an Amazon Web Services Region. If a lexicon with the same name already exists in the region, it is overwritten by the new lexicon. Lexicon operations have eventual consistency, therefore, it might take some time before the lexicon is available to the SynthesizeSpeech operation. Success means AWS accepted the request. */
export const makePutLexicon = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pollyService)(putLexiconOperation()),
  );

/** Synthesizes UTF-8 input, plain text, or SSML over a bidirectional streaming connection. Specify synthesis parameters in HTTP/2 headers, send text incrementally as events on the input stream, and receive synthesized audio as it becomes available. The response includes metadata and an event stream. Keep the Effect scope open while reading the stream. */
export const makeStartSpeechSynthesisStream = () =>
  FxEffect_map(AwsClient, (aws) =>
    FxFunction_flow(
      aws.bindEventStreamResponseOperation(pollyService)(
        startSpeechSynthesisStreamOperation(),
        FxSchema_Union([
          FxSchema_Struct({
            eventType: FxSchema_Literal("AudioEvent"),
            payload: awsHttpBlobBody("AudioChunk"),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("ServiceFailureException"),
            payload: awsJsonEventPayload(Schemas_ServiceFailureException),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("ServiceQuotaExceededException"),
            payload: awsJsonEventPayload(Schemas_ServiceQuotaExceededException),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("StreamClosedEvent"),
            payload: awsJsonEventPayload(Schemas_StreamClosedEvent),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("ThrottlingException"),
            payload: awsJsonEventPayload(Schemas_ThrottlingException),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("ValidationException"),
            payload: awsJsonEventPayload(Schemas_ValidationException),
          }),
        ]).pipe(FxSchema_toTaggedUnion("eventType")),
        readAwsEventStream,
      ),
      FxEffect_map((response) =>
        FxStruct_assign(response.headers, { EventStream: response.body }),
      ),
    ),
  );

/** Allows the creation of an asynchronous synthesis task, by starting a new SpeechSynthesisTask. This operation requires all the standard information needed for speech synthesis, plus the name of an Amazon S3 bucket for the service to store the output of the synthesis task and two optional parameters (OutputS3KeyPrefix and SnsTopicArn). Once the synthesis task is created, this operation will return a SpeechSynthesisTask object, which will include an identifier of this task as well as the current status. The SpeechSynthesisTask object is available for 72 hours after starting the asynchronous synthesis task. */
export const makeStartSpeechSynthesisTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pollyService)(startSpeechSynthesisTaskOperation()),
  );

/** Synthesizes UTF-8 input, plain text or SSML, to a stream of bytes. SSML input must be valid, well-formed SSML. Some alphabets might not be available with all the voices (for example, Cyrillic might not be read at all by English voices) unless phoneme mapping is used. For more information, see How it Works. Keep the Effect scope open while you read the body. You can inspect the headers first. Closing the scope releases the response even if you leave the body unread. */
export const makeSynthesizeSpeech = () =>
  FxEffect_map(AwsClient, (aws) =>
    FxFunction_flow(
      aws.bindStreamingOperation(pollyService)(synthesizeSpeechOperation()),
      FxEffect_map((response) =>
        FxStruct_assign(response.headers, { AudioStream: response.body }),
      ),
    ),
  );

/** The makePollyClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makePollyClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(pollyService);
    const bindEventStreamResponseOperation =
      aws.bindEventStreamResponseOperation(pollyService);
    const bindStreamingOperation = aws.bindStreamingOperation(pollyService);
    const bindOperationPages = aws.bindOperationPages(pollyService);
    const listSpeechSynthesisTasksOperationDefinition =
      listSpeechSynthesisTasksOperation();
    return {
      /** Deletes the specified pronunciation lexicon stored in an Amazon Web Services Region. A lexicon which has been deleted is not available for speech synthesis, nor is it possible to retrieve it using either the GetLexicon or ListLexicon APIs. Success means AWS accepted the request. */
      deleteLexicon: bindOperation(deleteLexiconOperation()),
      /** Returns the list of voices that are available for use when requesting speech synthesis. Each voice speaks a specified language, is either male or female, and is identified by an ID, which is the ASCII version of the voice name. */
      describeVoices: bindOperation(describeVoicesOperation()),
      /** Returns the content of the specified pronunciation lexicon stored in an Amazon Web Services Region. For more information, see Managing Lexicons. */
      getLexicon: bindOperation(getLexiconOperation()),
      /** Retrieves a specific SpeechSynthesisTask object based on its TaskID. This object contains information about the given speech synthesis task, including the status of the task, and a link to the S3 bucket containing the output of the task. */
      getSpeechSynthesisTask: bindOperation(getSpeechSynthesisTaskOperation()),
      /** Returns a list of pronunciation lexicons stored in an Amazon Web Services Region. For more information, see Managing Lexicons. */
      listLexicons: bindOperation(listLexiconsOperation()),
      /** Returns a list of SpeechSynthesisTask objects ordered by their creation date. This operation can filter the tasks by their status, for example, allowing users to list only tasks that are completed. This call returns one page. Use listSpeechSynthesisTasksPages to read subsequent pages. */
      listSpeechSynthesisTasks: bindOperation(
        listSpeechSynthesisTasksOperationDefinition,
      ),
      /** Stores a pronunciation lexicon in an Amazon Web Services Region. If a lexicon with the same name already exists in the region, it is overwritten by the new lexicon. Lexicon operations have eventual consistency, therefore, it might take some time before the lexicon is available to the SynthesizeSpeech operation. Success means AWS accepted the request. */
      putLexicon: bindOperation(putLexiconOperation()),
      /** Synthesizes UTF-8 input, plain text, or SSML over a bidirectional streaming connection. Specify synthesis parameters in HTTP/2 headers, send text incrementally as events on the input stream, and receive synthesized audio as it becomes available. The response includes metadata and an event stream. Keep the Effect scope open while reading the stream. */
      startSpeechSynthesisStream: FxFunction_flow(
        bindEventStreamResponseOperation(
          startSpeechSynthesisStreamOperation(),
          FxSchema_Union([
            FxSchema_Struct({
              eventType: FxSchema_Literal("AudioEvent"),
              payload: awsHttpBlobBody("AudioChunk"),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("ServiceFailureException"),
              payload: awsJsonEventPayload(Schemas_ServiceFailureException),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("ServiceQuotaExceededException"),
              payload: awsJsonEventPayload(
                Schemas_ServiceQuotaExceededException,
              ),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("StreamClosedEvent"),
              payload: awsJsonEventPayload(Schemas_StreamClosedEvent),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("ThrottlingException"),
              payload: awsJsonEventPayload(Schemas_ThrottlingException),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("ValidationException"),
              payload: awsJsonEventPayload(Schemas_ValidationException),
            }),
          ]).pipe(FxSchema_toTaggedUnion("eventType")),
          readAwsEventStream,
        ),
        FxEffect_map((response) =>
          FxStruct_assign(response.headers, { EventStream: response.body }),
        ),
      ),
      /** Allows the creation of an asynchronous synthesis task, by starting a new SpeechSynthesisTask. This operation requires all the standard information needed for speech synthesis, plus the name of an Amazon S3 bucket for the service to store the output of the synthesis task and two optional parameters (OutputS3KeyPrefix and SnsTopicArn). Once the synthesis task is created, this operation will return a SpeechSynthesisTask object, which will include an identifier of this task as well as the current status. The SpeechSynthesisTask object is available for 72 hours after starting the asynchronous synthesis task. */
      startSpeechSynthesisTask: bindOperation(
        startSpeechSynthesisTaskOperation(),
      ),
      /** Synthesizes UTF-8 input, plain text or SSML, to a stream of bytes. SSML input must be valid, well-formed SSML. Some alphabets might not be available with all the voices (for example, Cyrillic might not be read at all by English voices) unless phoneme mapping is used. For more information, see How it Works. Keep the Effect scope open while you read the body. You can inspect the headers first. Closing the scope releases the response even if you leave the body unread. */
      synthesizeSpeech: FxFunction_flow(
        bindStreamingOperation(synthesizeSpeechOperation()),
        FxEffect_map((response) =>
          FxStruct_assign(response.headers, { AudioStream: response.body }),
        ),
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSpeechSynthesisTasksPages: bindOperationPages(
        listSpeechSynthesisTasksOperationDefinition,
      ),
    };
  },
);
