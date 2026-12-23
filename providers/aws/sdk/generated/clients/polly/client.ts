import { readAwsEventStream } from "@nomoss/aws-sdk-core/event-stream";
import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import {
  awsHttpBlobBody,
  awsJsonEventPayload,
} from "@nomoss/aws-sdk-core/json-codecs";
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
  ConflictException,
  CreateVoiceInput,
  CreateVoiceResponseContent,
  DeleteLexiconInput,
  DeleteVoiceInput,
  DescribeVoicesInput,
  DescribeVoicesResponseContent,
  EngineNotSupportedException,
  GetLexiconInput,
  GetLexiconResponseContent,
  GetSpeechSynthesisTaskInput,
  GetSpeechSynthesisTaskResponseContent,
  GetVoiceInput,
  GetVoiceResponseContent,
  InvalidLexiconException,
  InvalidNextTokenException,
  InvalidS3BucketException,
  InvalidS3KeyException,
  InvalidSampleRateException,
  InvalidSnsTopicArnException,
  InvalidSsmlException,
  InvalidTagParameterException,
  InvalidTaskIdException,
  LanguageNotSupportedException,
  LexiconNotFoundException,
  LexiconSizeExceededException,
  ListLexiconsInput,
  ListLexiconsResponseContent,
  ListSpeechSynthesisTasksInput,
  ListSpeechSynthesisTasksResponseContent,
  ListTagsForResourceInput,
  ListTagsForResourceResponseContent,
  MarksNotSupportedForFormatException,
  MaxLexemeLengthExceededException,
  MaxLexiconsNumberExceededException,
  PutLexiconInput,
  ResourceNotFoundException,
  ServiceFailureException,
  ServiceQuotaExceededException,
  SsmlMarksNotSupportedForTextTypeException,
  StartSpeechSynthesisStreamInput,
  StartSpeechSynthesisStreamOutput,
  StartSpeechSynthesisTaskInput,
  StartSpeechSynthesisTaskResponseContent,
  StreamClosedEvent,
  SynthesisTaskNotFoundException,
  SynthesizeSpeechInput,
  SynthesizeSpeechOutput,
  TagResourceInput,
  TextLengthExceededException,
  ThrottlingException,
  TooManyTagsException,
  UnsupportedPlsAlphabetException,
  UnsupportedPlsLanguageException,
  UntagResourceInput,
  ValidationException,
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

const pollyErrorAccessDeniedException = {
  name: "AccessDeniedException",
  code: "AccessDenied",
  retryable: null,
  schema: AccessDeniedException,
};

const pollyErrorInvalidTagParameterException = {
  name: "InvalidTagParameterException",
  retryable: null,
  schema: InvalidTagParameterException,
};

const pollyErrorServiceFailureException = {
  name: "ServiceFailureException",
  retryable: null,
  schema: ServiceFailureException,
};

const pollyErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const pollyErrorThrottlingException = {
  name: "ThrottlingException",
  code: "Throttling",
  retryable: null,
  schema: ThrottlingException,
};

const pollyErrorTooManyTagsException = {
  name: "TooManyTagsException",
  retryable: null,
  schema: TooManyTagsException,
};

const pollyErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const pollyErrorLexiconNotFoundException = {
  name: "LexiconNotFoundException",
  retryable: null,
  schema: LexiconNotFoundException,
};

const pollyErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const pollyErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const pollyErrorInvalidNextTokenException = {
  name: "InvalidNextTokenException",
  retryable: null,
  schema: InvalidNextTokenException,
};

const pollyErrorInvalidTaskIdException = {
  name: "InvalidTaskIdException",
  retryable: null,
  schema: InvalidTaskIdException,
};

const pollyErrorSynthesisTaskNotFoundException = {
  name: "SynthesisTaskNotFoundException",
  retryable: null,
  schema: SynthesisTaskNotFoundException,
};

const pollyErrorInvalidLexiconException = {
  name: "InvalidLexiconException",
  retryable: null,
  schema: InvalidLexiconException,
};

const pollyErrorLexiconSizeExceededException = {
  name: "LexiconSizeExceededException",
  retryable: null,
  schema: LexiconSizeExceededException,
};

const pollyErrorMaxLexemeLengthExceededException = {
  name: "MaxLexemeLengthExceededException",
  retryable: null,
  schema: MaxLexemeLengthExceededException,
};

const pollyErrorMaxLexiconsNumberExceededException = {
  name: "MaxLexiconsNumberExceededException",
  retryable: null,
  schema: MaxLexiconsNumberExceededException,
};

const pollyErrorUnsupportedPlsAlphabetException = {
  name: "UnsupportedPlsAlphabetException",
  retryable: null,
  schema: UnsupportedPlsAlphabetException,
};

const pollyErrorUnsupportedPlsLanguageException = {
  name: "UnsupportedPlsLanguageException",
  retryable: null,
  schema: UnsupportedPlsLanguageException,
};

const pollyErrorEngineNotSupportedException = {
  name: "EngineNotSupportedException",
  retryable: null,
  schema: EngineNotSupportedException,
};

const pollyErrorInvalidS3BucketException = {
  name: "InvalidS3BucketException",
  retryable: null,
  schema: InvalidS3BucketException,
};

const pollyErrorInvalidS3KeyException = {
  name: "InvalidS3KeyException",
  retryable: null,
  schema: InvalidS3KeyException,
};

const pollyErrorInvalidSampleRateException = {
  name: "InvalidSampleRateException",
  retryable: null,
  schema: InvalidSampleRateException,
};

const pollyErrorInvalidSnsTopicArnException = {
  name: "InvalidSnsTopicArnException",
  retryable: null,
  schema: InvalidSnsTopicArnException,
};

const pollyErrorInvalidSsmlException = {
  name: "InvalidSsmlException",
  retryable: null,
  schema: InvalidSsmlException,
};

const pollyErrorLanguageNotSupportedException = {
  name: "LanguageNotSupportedException",
  retryable: null,
  schema: LanguageNotSupportedException,
};

const pollyErrorMarksNotSupportedForFormatException = {
  name: "MarksNotSupportedForFormatException",
  retryable: null,
  schema: MarksNotSupportedForFormatException,
};

const pollyErrorSsmlMarksNotSupportedForTextTypeException = {
  name: "SsmlMarksNotSupportedForTextTypeException",
  retryable: null,
  schema: SsmlMarksNotSupportedForTextTypeException,
};

const pollyErrorTextLengthExceededException = {
  name: "TextLengthExceededException",
  retryable: null,
  schema: TextLengthExceededException,
};

const createVoiceOperation = () =>
  ({
    name: "CreateVoice",
    method: "POST",
    path: "/v1/voices",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateVoiceInput.mapFields(
        pick([
          "LanguageCode",
          "TermsAccepted",
          "VoiceCreationData",
          "CustomerManagedEncryption",
          "ClientToken",
          "Tags",
          "Name",
        ]),
      ),
    },
    input: CreateVoiceInput,
    output: CreateVoiceResponseContent,
    errors: [
      pollyErrorAccessDeniedException,
      pollyErrorInvalidTagParameterException,
      pollyErrorServiceFailureException,
      pollyErrorServiceQuotaExceededException,
      pollyErrorThrottlingException,
      pollyErrorTooManyTagsException,
      pollyErrorValidationException,
    ],
  }) as const;

const deleteLexiconOperation = () =>
  ({
    name: "DeleteLexicon",
    method: "DELETE",
    path: "/v1/lexicons/:Name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteLexiconInput.mapFields(pick(["Name"])),
    },
    input: DeleteLexiconInput,
    output: Empty(200),
    errors: [
      pollyErrorLexiconNotFoundException,
      pollyErrorServiceFailureException,
    ],
  }) as const;

const deleteVoiceOperation = () =>
  ({
    name: "DeleteVoice",
    method: "DELETE",
    path: "/v1/voices/:VoiceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteVoiceInput.mapFields(pick(["VoiceId"])),
    },
    input: DeleteVoiceInput,
    output: Empty(200),
    errors: [
      pollyErrorConflictException,
      pollyErrorResourceNotFoundException,
      pollyErrorServiceFailureException,
      pollyErrorThrottlingException,
      pollyErrorValidationException,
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
      query: DescribeVoicesInput.mapFields(
        pick([
          "LanguageCode",
          "NextToken",
          "Engine",
          "IncludeAdditionalLanguageCodes",
        ]),
      ),
    },
    input: DescribeVoicesInput,
    output: DescribeVoicesResponseContent,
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
      params: GetLexiconInput.mapFields(pick(["Name"])),
    },
    input: GetLexiconInput,
    output: GetLexiconResponseContent,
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
      params: GetSpeechSynthesisTaskInput.mapFields(pick(["TaskId"])),
    },
    input: GetSpeechSynthesisTaskInput,
    output: GetSpeechSynthesisTaskResponseContent,
    errors: [
      pollyErrorInvalidTaskIdException,
      pollyErrorServiceFailureException,
      pollyErrorSynthesisTaskNotFoundException,
    ],
  }) as const;

const getVoiceOperation = () =>
  ({
    name: "GetVoice",
    method: "GET",
    path: "/v1/voices/:VoiceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetVoiceInput.mapFields(pick(["VoiceId"])),
    },
    input: GetVoiceInput,
    output: GetVoiceResponseContent,
    errors: [
      pollyErrorResourceNotFoundException,
      pollyErrorServiceFailureException,
      pollyErrorThrottlingException,
      pollyErrorValidationException,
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
      query: ListLexiconsInput.mapFields(pick(["NextToken"])),
    },
    input: ListLexiconsInput,
    output: ListLexiconsResponseContent,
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
      query: ListSpeechSynthesisTasksInput.mapFields(
        pick(["Status", "NextToken", "MaxResults"]),
      ),
    },
    input: ListSpeechSynthesisTasksInput,
    output: ListSpeechSynthesisTasksResponseContent,
    errors: [
      pollyErrorInvalidNextTokenException,
      pollyErrorServiceFailureException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/v1/listTagsForResource",
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListTagsForResourceInput.mapFields(pick(["ResourceArn"])).pipe(
        encodeKeys({
          ResourceArn: "arn",
        }),
      ),
    },
    input: ListTagsForResourceInput,
    output: ListTagsForResourceResponseContent,
    errors: [
      pollyErrorInvalidTagParameterException,
      pollyErrorResourceNotFoundException,
      pollyErrorServiceFailureException,
      pollyErrorThrottlingException,
      pollyErrorValidationException,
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
      params: PutLexiconInput.mapFields(pick(["Name"])),
      payload: PutLexiconInput.mapFields(pick(["Content", "Tags"])),
    },
    input: PutLexiconInput,
    output: Empty(200),
    errors: [
      pollyErrorInvalidLexiconException,
      pollyErrorInvalidTagParameterException,
      pollyErrorLexiconSizeExceededException,
      pollyErrorMaxLexemeLengthExceededException,
      pollyErrorMaxLexiconsNumberExceededException,
      pollyErrorServiceFailureException,
      pollyErrorTooManyTagsException,
      pollyErrorUnsupportedPlsAlphabetException,
      pollyErrorUnsupportedPlsLanguageException,
      pollyErrorValidationException,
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
      headers: StartSpeechSynthesisStreamInput.mapFields(
        pick([
          "LanguageCode",
          "SampleRate",
          "OutputFormat",
          "VoiceId",
          "LexiconNames",
          "Engine",
        ]),
      ).pipe(
        encodeKeys({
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
        input: StartSpeechSynthesisStreamInput,
        events: requiredKey(StartSpeechSynthesisStreamInput.fields.ActionStream)
          .event,
        schema: StreamUint8Array({
          contentType: "application/vnd.amazon.eventstream",
        }),
      },
    },
    input: StartSpeechSynthesisStreamInput,
    output: WithHeaders(
      StreamUint8Array({
        contentType: "application/vnd.amazon.eventstream",
      }),
      toCodecStringTree(
        StartSpeechSynthesisStreamOutput.mapFields(pick([])).pipe(
          encodeKeys({}),
        ),
      ),
    ),
    errors: [
      pollyErrorConflictException,
      pollyErrorResourceNotFoundException,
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
      payload: StartSpeechSynthesisTaskInput.mapFields(
        pick([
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
    input: StartSpeechSynthesisTaskInput,
    output: StartSpeechSynthesisTaskResponseContent,
    errors: [
      pollyErrorConflictException,
      pollyErrorEngineNotSupportedException,
      pollyErrorInvalidS3BucketException,
      pollyErrorInvalidS3KeyException,
      pollyErrorInvalidSampleRateException,
      pollyErrorInvalidSnsTopicArnException,
      pollyErrorInvalidSsmlException,
      pollyErrorLanguageNotSupportedException,
      pollyErrorLexiconNotFoundException,
      pollyErrorMarksNotSupportedForFormatException,
      pollyErrorResourceNotFoundException,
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
      payload: SynthesizeSpeechInput.mapFields(
        pick([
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
    input: SynthesizeSpeechInput,
    output: WithHeaders(
      StreamUint8Array({
        contentType: "application/octet-stream",
      }),
      toCodecStringTree(
        SynthesizeSpeechOutput.mapFields(
          pick(["ContentType", "RequestCharacters"]),
        ).pipe(
          encodeKeys({
            ContentType: "content-type",
            RequestCharacters: "x-amzn-requestcharacters",
          }),
        ),
      ),
    ),
    errors: [
      pollyErrorConflictException,
      pollyErrorEngineNotSupportedException,
      pollyErrorInvalidSampleRateException,
      pollyErrorInvalidSsmlException,
      pollyErrorLanguageNotSupportedException,
      pollyErrorLexiconNotFoundException,
      pollyErrorMarksNotSupportedForFormatException,
      pollyErrorResourceNotFoundException,
      pollyErrorServiceFailureException,
      pollyErrorSsmlMarksNotSupportedForTextTypeException,
      pollyErrorTextLengthExceededException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/v1/tagResource",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: TagResourceInput.mapFields(pick(["ResourceArn", "Tags"])),
    },
    input: TagResourceInput,
    output: Empty(200),
    errors: [
      pollyErrorInvalidTagParameterException,
      pollyErrorResourceNotFoundException,
      pollyErrorServiceFailureException,
      pollyErrorThrottlingException,
      pollyErrorTooManyTagsException,
      pollyErrorValidationException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/v1/untagResource",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: UntagResourceInput.mapFields(pick(["ResourceArn", "TagKeys"])),
    },
    input: UntagResourceInput,
    output: Empty(200),
    errors: [
      pollyErrorInvalidTagParameterException,
      pollyErrorResourceNotFoundException,
      pollyErrorServiceFailureException,
      pollyErrorThrottlingException,
      pollyErrorValidationException,
    ],
  }) as const;

/** Creates a custom voice from recordings of a speaker and returns it in pending status. Use GetVoice to check the status. When the status is active, you can use the voice ID in SynthesizeSpeech, StartSpeechSynthesisTask, and StartSpeechSynthesisStream. */
export const makeCreateVoice = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pollyService)(createVoiceOperation()),
  );

/** Deletes the specified pronunciation lexicon stored in an Amazon Web Services Region. A lexicon which has been deleted is not available for speech synthesis, nor is it possible to retrieve it using either the GetLexicon or ListLexicon APIs. Success means AWS accepted the request. */
export const makeDeleteLexicon = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pollyService)(deleteLexiconOperation()),
  );

/** Deletes a custom voice. DescribeVoices and GetVoice stop returning the voice immediately. You can't restore a deleted voice. Success means AWS accepted the request. */
export const makeDeleteVoice = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pollyService)(deleteVoiceOperation()),
  );

/** Returns the list of voices: the voices that Amazon Polly provides and the custom voices in your account. Each voice speaks a specified language and is identified by an ID. A voice that Amazon Polly provides is either male or female, and its ID is the ASCII version of the voice name. */
export const makeDescribeVoices = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pollyService)(describeVoicesOperation()),
  );

/** Returns the content of the specified pronunciation lexicon stored in an Amazon Web Services Region. For more information, see Managing Lexicons. */
export const makeGetLexicon = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pollyService)(getLexiconOperation()),
  );

/** Retrieves a specific SpeechSynthesisTask object based on its TaskID. This object contains information about the given speech synthesis task, including the status of the task, and a link to the S3 bucket containing the output of the task. */
export const makeGetSpeechSynthesisTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pollyService)(getSpeechSynthesisTaskOperation()),
  );

/** Returns the status and properties of a custom voice. Use this operation after CreateVoice to check whether the status of the voice is active or failed. Unlike DescribeVoices, GetVoice also returns Arn, VoiceCreationData, CustomerManagedEncryption, and StatusReason. If no custom voice with the specified ID exists in your account and Region, the request fails with ResourceNotFoundException. */
export const makeGetVoice = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pollyService)(getVoiceOperation()),
  );

/** Returns a list of pronunciation lexicons stored in an Amazon Web Services Region. For more information, see Managing Lexicons. */
export const makeListLexicons = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pollyService)(listLexiconsOperation()),
  );

/** Returns a list of SpeechSynthesisTask objects ordered by their creation date. This operation can filter the tasks by their status, for example, allowing users to list only tasks that are completed. This call returns one page. Use listSpeechSynthesisTasksPages to read subsequent pages. */
export const makeListSpeechSynthesisTasks = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pollyService)(listSpeechSynthesisTasksOperation()),
  );

/** Lists the tags for an Amazon Polly resource. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pollyService)(listTagsForResourceOperation()),
  );

/** Stores a pronunciation lexicon in an Amazon Web Services Region. If a lexicon with the same name already exists in the region, it is overwritten by the new lexicon. Lexicon operations have eventual consistency, therefore, it might take some time before the lexicon is available to the SynthesizeSpeech operation. Success means AWS accepted the request. */
export const makePutLexicon = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pollyService)(putLexiconOperation()),
  );

/** Synthesizes UTF-8 input, plain text, or SSML over a bidirectional streaming connection. Specify synthesis parameters in HTTP/2 headers, send text incrementally as events on the input stream, and receive synthesized audio as it becomes available. The response includes metadata and an event stream. Keep the Effect scope open while reading the stream. */
export const makeStartSpeechSynthesisStream = () =>
  map(AwsClient, (aws) =>
    flow(
      aws.bindEventStreamResponseOperation(pollyService)(
        startSpeechSynthesisStreamOperation(),
        Union([
          Struct({
            eventType: Literal("AudioEvent"),
            payload: awsHttpBlobBody("AudioChunk"),
          }),
          Struct({
            eventType: Literal("ServiceFailureException"),
            payload: awsJsonEventPayload(ServiceFailureException),
          }),
          Struct({
            eventType: Literal("ServiceQuotaExceededException"),
            payload: awsJsonEventPayload(ServiceQuotaExceededException),
          }),
          Struct({
            eventType: Literal("StreamClosedEvent"),
            payload: awsJsonEventPayload(StreamClosedEvent),
          }),
          Struct({
            eventType: Literal("ThrottlingException"),
            payload: awsJsonEventPayload(ThrottlingException),
          }),
          Struct({
            eventType: Literal("ValidationException"),
            payload: awsJsonEventPayload(ValidationException),
          }),
        ]).pipe(toTaggedUnion("eventType")),
        readAwsEventStream,
      ),
      map((response) =>
        assign(response.headers, { EventStream: response.body }),
      ),
    ),
  );

/** Starts an asynchronous synthesis task by creating a new SpeechSynthesisTask. This operation requires all the standard information needed for speech synthesis, plus the name of an Amazon S3 bucket for the service to store the output of the synthesis task and two optional parameters (OutputS3KeyPrefix and SnsTopicArn). After Amazon Polly creates the synthesis task, the operation returns a SpeechSynthesisTask object that includes an identifier for the task and its current status. The SpeechSynthesisTask object is available for 72 hours after you start the asynchronous synthesis task. */
export const makeStartSpeechSynthesisTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pollyService)(startSpeechSynthesisTaskOperation()),
  );

/** Synthesizes UTF-8 input, plain text or SSML, to a stream of bytes. SSML input must be valid, well-formed SSML. Some alphabets might not be available with all the voices (for example, Cyrillic might not be read at all by English voices) unless phoneme mapping is used. For more information, see How it Works. Keep the Effect scope open while you read the body. You can inspect the headers first. Closing the scope releases the response even if you leave the body unread. */
export const makeSynthesizeSpeech = () =>
  map(AwsClient, (aws) =>
    flow(
      aws.bindStreamingOperation(pollyService)(synthesizeSpeechOperation()),
      map((response) =>
        assign(response.headers, { AudioStream: response.body }),
      ),
    ),
  );

/** Adds specified tags to a resource with the specified ARN. Existing tags on a resource are not changed if they are not specified in the request parameters. If you specify a tag key that already exists on the resource, the value in the request replaces the existing value. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pollyService)(tagResourceOperation()),
  );

/** Deletes specified tags from a resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pollyService)(untagResourceOperation()),
  );

/** The makePollyClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makePollyClient = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(pollyService);
  const bindEventStreamResponseOperation =
    aws.bindEventStreamResponseOperation(pollyService);
  const bindStreamingOperation = aws.bindStreamingOperation(pollyService);
  const bindOperationPages = aws.bindOperationPages(pollyService);
  const listSpeechSynthesisTasksOperationDefinition =
    listSpeechSynthesisTasksOperation();
  return {
    /** Creates a custom voice from recordings of a speaker and returns it in pending status. Use GetVoice to check the status. When the status is active, you can use the voice ID in SynthesizeSpeech, StartSpeechSynthesisTask, and StartSpeechSynthesisStream. */
    createVoice: bindOperation(createVoiceOperation()),
    /** Deletes the specified pronunciation lexicon stored in an Amazon Web Services Region. A lexicon which has been deleted is not available for speech synthesis, nor is it possible to retrieve it using either the GetLexicon or ListLexicon APIs. Success means AWS accepted the request. */
    deleteLexicon: bindOperation(deleteLexiconOperation()),
    /** Deletes a custom voice. DescribeVoices and GetVoice stop returning the voice immediately. You can't restore a deleted voice. Success means AWS accepted the request. */
    deleteVoice: bindOperation(deleteVoiceOperation()),
    /** Returns the list of voices: the voices that Amazon Polly provides and the custom voices in your account. Each voice speaks a specified language and is identified by an ID. A voice that Amazon Polly provides is either male or female, and its ID is the ASCII version of the voice name. */
    describeVoices: bindOperation(describeVoicesOperation()),
    /** Returns the content of the specified pronunciation lexicon stored in an Amazon Web Services Region. For more information, see Managing Lexicons. */
    getLexicon: bindOperation(getLexiconOperation()),
    /** Retrieves a specific SpeechSynthesisTask object based on its TaskID. This object contains information about the given speech synthesis task, including the status of the task, and a link to the S3 bucket containing the output of the task. */
    getSpeechSynthesisTask: bindOperation(getSpeechSynthesisTaskOperation()),
    /** Returns the status and properties of a custom voice. Use this operation after CreateVoice to check whether the status of the voice is active or failed. Unlike DescribeVoices, GetVoice also returns Arn, VoiceCreationData, CustomerManagedEncryption, and StatusReason. If no custom voice with the specified ID exists in your account and Region, the request fails with ResourceNotFoundException. */
    getVoice: bindOperation(getVoiceOperation()),
    /** Returns a list of pronunciation lexicons stored in an Amazon Web Services Region. For more information, see Managing Lexicons. */
    listLexicons: bindOperation(listLexiconsOperation()),
    /** Returns a list of SpeechSynthesisTask objects ordered by their creation date. This operation can filter the tasks by their status, for example, allowing users to list only tasks that are completed. This call returns one page. Use listSpeechSynthesisTasksPages to read subsequent pages. */
    listSpeechSynthesisTasks: bindOperation(
      listSpeechSynthesisTasksOperationDefinition,
    ),
    /** Lists the tags for an Amazon Polly resource. */
    listTagsForResource: bindOperation(listTagsForResourceOperation()),
    /** Stores a pronunciation lexicon in an Amazon Web Services Region. If a lexicon with the same name already exists in the region, it is overwritten by the new lexicon. Lexicon operations have eventual consistency, therefore, it might take some time before the lexicon is available to the SynthesizeSpeech operation. Success means AWS accepted the request. */
    putLexicon: bindOperation(putLexiconOperation()),
    /** Synthesizes UTF-8 input, plain text, or SSML over a bidirectional streaming connection. Specify synthesis parameters in HTTP/2 headers, send text incrementally as events on the input stream, and receive synthesized audio as it becomes available. The response includes metadata and an event stream. Keep the Effect scope open while reading the stream. */
    startSpeechSynthesisStream: flow(
      bindEventStreamResponseOperation(
        startSpeechSynthesisStreamOperation(),
        Union([
          Struct({
            eventType: Literal("AudioEvent"),
            payload: awsHttpBlobBody("AudioChunk"),
          }),
          Struct({
            eventType: Literal("ServiceFailureException"),
            payload: awsJsonEventPayload(ServiceFailureException),
          }),
          Struct({
            eventType: Literal("ServiceQuotaExceededException"),
            payload: awsJsonEventPayload(ServiceQuotaExceededException),
          }),
          Struct({
            eventType: Literal("StreamClosedEvent"),
            payload: awsJsonEventPayload(StreamClosedEvent),
          }),
          Struct({
            eventType: Literal("ThrottlingException"),
            payload: awsJsonEventPayload(ThrottlingException),
          }),
          Struct({
            eventType: Literal("ValidationException"),
            payload: awsJsonEventPayload(ValidationException),
          }),
        ]).pipe(toTaggedUnion("eventType")),
        readAwsEventStream,
      ),
      map((response) =>
        assign(response.headers, { EventStream: response.body }),
      ),
    ),
    /** Starts an asynchronous synthesis task by creating a new SpeechSynthesisTask. This operation requires all the standard information needed for speech synthesis, plus the name of an Amazon S3 bucket for the service to store the output of the synthesis task and two optional parameters (OutputS3KeyPrefix and SnsTopicArn). After Amazon Polly creates the synthesis task, the operation returns a SpeechSynthesisTask object that includes an identifier for the task and its current status. The SpeechSynthesisTask object is available for 72 hours after you start the asynchronous synthesis task. */
    startSpeechSynthesisTask: bindOperation(
      startSpeechSynthesisTaskOperation(),
    ),
    /** Synthesizes UTF-8 input, plain text or SSML, to a stream of bytes. SSML input must be valid, well-formed SSML. Some alphabets might not be available with all the voices (for example, Cyrillic might not be read at all by English voices) unless phoneme mapping is used. For more information, see How it Works. Keep the Effect scope open while you read the body. You can inspect the headers first. Closing the scope releases the response even if you leave the body unread. */
    synthesizeSpeech: flow(
      bindStreamingOperation(synthesizeSpeechOperation()),
      map((response) =>
        assign(response.headers, { AudioStream: response.body }),
      ),
    ),
    /** Adds specified tags to a resource with the specified ARN. Existing tags on a resource are not changed if they are not specified in the request parameters. If you specify a tag key that already exists on the resource, the value in the request replaces the existing value. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation()),
    /** Deletes specified tags from a resource. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation()),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listSpeechSynthesisTasksPages: bindOperationPages(
      listSpeechSynthesisTasksOperationDefinition,
    ),
  };
});
