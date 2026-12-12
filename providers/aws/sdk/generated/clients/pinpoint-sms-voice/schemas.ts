// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  optionalKey as Schema_optionalKey,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

export const CreateConfigurationSetRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ConfigurationSetName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
);

export type CreateConfigurationSetRequest =
  typeof CreateConfigurationSetRequest.Type;

export const AlreadyExistsException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type AlreadyExistsException = typeof AlreadyExistsException.Type;

export const BadRequestException = AlreadyExistsException;

export type BadRequestException = typeof BadRequestException.Type;

export const InternalServiceErrorException = AlreadyExistsException;

export type InternalServiceErrorException =
  typeof InternalServiceErrorException.Type;

export const LimitExceededException = AlreadyExistsException;

export type LimitExceededException = typeof LimitExceededException.Type;

export const TooManyRequestsException = AlreadyExistsException;

export type TooManyRequestsException = typeof TooManyRequestsException.Type;

export const NotFoundException = AlreadyExistsException;

export type NotFoundException = typeof NotFoundException.Type;

export const DeleteConfigurationSetRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ConfigurationSetName: Schema_String,
    }),
);

export type DeleteConfigurationSetRequest =
  typeof DeleteConfigurationSetRequest.Type;

export const DeleteConfigurationSetEventDestinationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ConfigurationSetName: Schema_String,
      EventDestinationName: Schema_String,
    }),
  );

export type DeleteConfigurationSetEventDestinationRequest =
  typeof DeleteConfigurationSetEventDestinationRequest.Type;

export const GetConfigurationSetEventDestinationsRequest =
  DeleteConfigurationSetRequest;

export type GetConfigurationSetEventDestinationsRequest =
  typeof GetConfigurationSetEventDestinationsRequest.Type;

export const ListConfigurationSetsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      PageSize: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListConfigurationSetsRequest =
  typeof ListConfigurationSetsRequest.Type;

export const ListConfigurationSetsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ConfigurationSets: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListConfigurationSetsResponseContent =
  typeof ListConfigurationSetsResponseContent.Type;

export const SendVoiceMessageResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      MessageId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type SendVoiceMessageResponseContent =
  typeof SendVoiceMessageResponseContent.Type;

export const CloudWatchLogsDestination = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IamRoleArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    LogGroupArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "CloudWatchLogsDestination" }),
);

export type CloudWatchLogsDestination = typeof CloudWatchLogsDestination.Type;

export const KinesisFirehoseDestination = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DeliveryStreamArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    IamRoleArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "KinesisFirehoseDestination" }),
);

export type KinesisFirehoseDestination = typeof KinesisFirehoseDestination.Type;

export const EventType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EventType" }),
);

export type EventType = typeof EventType.Type;

export const SnsDestination = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TopicArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "SnsDestination" }),
);

export type SnsDestination = typeof SnsDestination.Type;

export const CallInstructionsMessageType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Text: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "CallInstructionsMessageType" }),
);

export type CallInstructionsMessageType =
  typeof CallInstructionsMessageType.Type;

export const PlainTextMessageType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LanguageCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Text: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    VoiceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "PlainTextMessageType" }),
);

export type PlainTextMessageType = typeof PlainTextMessageType.Type;

export const SSMLMessageType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LanguageCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Text: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    VoiceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "SSMLMessageType" }),
);

export type SSMLMessageType = typeof SSMLMessageType.Type;

export const EventDestinationDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CloudWatchLogsDestination: Schema_optionalKey(
      optionalRestJsonMember(CloudWatchLogsDestination),
    ),
    Enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    KinesisFirehoseDestination: Schema_optionalKey(
      optionalRestJsonMember(KinesisFirehoseDestination),
    ),
    MatchingEventTypes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(EventType)),
    ),
    SnsDestination: Schema_optionalKey(optionalRestJsonMember(SnsDestination)),
  }).annotate({ identifier: "EventDestinationDefinition" }),
);

export type EventDestinationDefinition = typeof EventDestinationDefinition.Type;

export const EventDestination = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CloudWatchLogsDestination: Schema_optionalKey(
      optionalRestJsonMember(CloudWatchLogsDestination),
    ),
    Enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    KinesisFirehoseDestination: Schema_optionalKey(
      optionalRestJsonMember(KinesisFirehoseDestination),
    ),
    MatchingEventTypes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(EventType)),
    ),
    Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    SnsDestination: Schema_optionalKey(optionalRestJsonMember(SnsDestination)),
  }).annotate({ identifier: "EventDestination" }),
);

export type EventDestination = typeof EventDestination.Type;

export const VoiceMessageContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CallInstructionsMessage: Schema_optionalKey(
      optionalRestJsonMember(CallInstructionsMessageType),
    ),
    PlainTextMessage: Schema_optionalKey(
      optionalRestJsonMember(PlainTextMessageType),
    ),
    SSMLMessage: Schema_optionalKey(optionalRestJsonMember(SSMLMessageType)),
  }).annotate({ identifier: "VoiceMessageContent" }),
);

export type VoiceMessageContent = typeof VoiceMessageContent.Type;

export const CreateConfigurationSetEventDestinationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ConfigurationSetName: Schema_String,
      EventDestination: Schema_optionalKey(
        optionalRestJsonMember(EventDestinationDefinition),
      ),
      EventDestinationName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
  );

export type CreateConfigurationSetEventDestinationRequest =
  typeof CreateConfigurationSetEventDestinationRequest.Type;

export const UpdateConfigurationSetEventDestinationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ConfigurationSetName: Schema_String,
      EventDestination: Schema_optionalKey(
        optionalRestJsonMember(EventDestinationDefinition),
      ),
      EventDestinationName: Schema_String,
    }),
  );

export type UpdateConfigurationSetEventDestinationRequest =
  typeof UpdateConfigurationSetEventDestinationRequest.Type;

export const GetConfigurationSetEventDestinationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EventDestinations: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(EventDestination)),
      ),
    }),
  );

export type GetConfigurationSetEventDestinationsResponseContent =
  typeof GetConfigurationSetEventDestinationsResponseContent.Type;

export const SendVoiceMessageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CallerId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ConfigurationSetName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    Content: Schema_optionalKey(optionalRestJsonMember(VoiceMessageContent)),
    DestinationPhoneNumber: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    OriginationPhoneNumber: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }),
);

export type SendVoiceMessageRequest = typeof SendVoiceMessageRequest.Type;
