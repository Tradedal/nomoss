// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import {
  awsXmlList,
  awsXmlMap,
  awsXmlStruct,
} from "@nomoss/aws-sdk/rest-xml-codecs";
import { apply } from "effect/Function";
import * as Schema from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^(\\+[0-9]{8,}|[0-9]{0,9})$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[0-9]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[A-Za-z]{2}$", "u")),
);

export const AddPermissionInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TopicArn: Schema.String,
    Label: Schema.String,
    AWSAccountId: awsXmlList(Schema.Array(Schema.String), "member", true),
    ActionName: awsXmlList(Schema.Array(Schema.String), "member", true),
  }),
);

export type AddPermissionInput = typeof AddPermissionInput.Type;

export const AuthorizationErrorException = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        message: Schema.optionalKey(Schema.String),
      }),
    ),
);

export type AuthorizationErrorException =
  typeof AuthorizationErrorException.Type;

export const InternalErrorException = AuthorizationErrorException;

export type InternalErrorException = typeof InternalErrorException.Type;

export const InvalidParameterException = AuthorizationErrorException;

export type InvalidParameterException = typeof InvalidParameterException.Type;

export const NotFoundException = AuthorizationErrorException;

export type NotFoundException = typeof NotFoundException.Type;

export const CheckIfPhoneNumberIsOptedOutInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      phoneNumber: Schema.String.annotate({ format: "password" }),
    }),
  );

export type CheckIfPhoneNumberIsOptedOutInput =
  typeof CheckIfPhoneNumberIsOptedOutInput.Type;

export const CheckIfPhoneNumberIsOptedOutResponse =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        isOptedOut: Schema.optionalKey(
          Schema.Boolean.annotate({ default: false }),
        ),
      }),
    ),
  );

export type CheckIfPhoneNumberIsOptedOutResponse =
  typeof CheckIfPhoneNumberIsOptedOutResponse.Type;

export const ThrottledException = AuthorizationErrorException;

export type ThrottledException = typeof ThrottledException.Type;

export const ConfirmSubscriptionInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TopicArn: Schema.String,
    Token: Schema.String,
    AuthenticateOnUnsubscribe: Schema.optionalKey(Schema.String),
  }),
);

export type ConfirmSubscriptionInput = typeof ConfirmSubscriptionInput.Type;

export const ConfirmSubscriptionResponse = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        SubscriptionArn: Schema.optionalKey(Schema.String),
      }),
    ),
);

export type ConfirmSubscriptionResponse =
  typeof ConfirmSubscriptionResponse.Type;

export const FilterPolicyLimitExceededException = AuthorizationErrorException;

export type FilterPolicyLimitExceededException =
  typeof FilterPolicyLimitExceededException.Type;

export const ReplayLimitExceededException = AuthorizationErrorException;

export type ReplayLimitExceededException =
  typeof ReplayLimitExceededException.Type;

export const SubscriptionLimitExceededException = AuthorizationErrorException;

export type SubscriptionLimitExceededException =
  typeof SubscriptionLimitExceededException.Type;

export const CreatePlatformApplicationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        PlatformApplicationArn: Schema.optionalKey(Schema.String),
      }),
    ),
  );

export type CreatePlatformApplicationResponse =
  typeof CreatePlatformApplicationResponse.Type;

export const CreateEndpointResponse = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      EndpointArn: Schema.optionalKey(Schema.String),
    }),
  ),
);

export type CreateEndpointResponse = typeof CreateEndpointResponse.Type;

export const CreateSMSSandboxPhoneNumberResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  );

export type CreateSMSSandboxPhoneNumberResult =
  typeof CreateSMSSandboxPhoneNumberResult.Type;

export const OptedOutException = AuthorizationErrorException;

export type OptedOutException = typeof OptedOutException.Type;

export const UserErrorException = AuthorizationErrorException;

export type UserErrorException = typeof UserErrorException.Type;

export const CreateTopicResponse = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      TopicArn: Schema.optionalKey(Schema.String),
    }),
  ),
);

export type CreateTopicResponse = typeof CreateTopicResponse.Type;

export const ConcurrentAccessException = AuthorizationErrorException;

export type ConcurrentAccessException = typeof ConcurrentAccessException.Type;

export const InvalidSecurityException = AuthorizationErrorException;

export type InvalidSecurityException = typeof InvalidSecurityException.Type;

export const StaleTagException = AuthorizationErrorException;

export type StaleTagException = typeof StaleTagException.Type;

export const TagLimitExceededException = AuthorizationErrorException;

export type TagLimitExceededException = typeof TagLimitExceededException.Type;

export const TagPolicyException = AuthorizationErrorException;

export type TagPolicyException = typeof TagPolicyException.Type;

export const TopicLimitExceededException = AuthorizationErrorException;

export type TopicLimitExceededException =
  typeof TopicLimitExceededException.Type;

export const DeleteEndpointInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    EndpointArn: Schema.String,
  }),
);

export type DeleteEndpointInput = typeof DeleteEndpointInput.Type;

export const DeletePlatformApplicationInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      PlatformApplicationArn: Schema.String,
    }),
);

export type DeletePlatformApplicationInput =
  typeof DeletePlatformApplicationInput.Type;

export const DeleteSMSSandboxPhoneNumberResult =
  CreateSMSSandboxPhoneNumberResult;

export type DeleteSMSSandboxPhoneNumberResult =
  typeof DeleteSMSSandboxPhoneNumberResult.Type;

export const ResourceNotFoundException = AuthorizationErrorException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const DeleteTopicInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TopicArn: Schema.String,
  }),
);

export type DeleteTopicInput = typeof DeleteTopicInput.Type;

export const InvalidStateException = AuthorizationErrorException;

export type InvalidStateException = typeof InvalidStateException.Type;

export const GetDataProtectionPolicyInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ResourceArn: Schema.String,
    }),
);

export type GetDataProtectionPolicyInput =
  typeof GetDataProtectionPolicyInput.Type;

export const GetDataProtectionPolicyResponse = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        DataProtectionPolicy: Schema.optionalKey(Schema.String),
      }),
    ),
);

export type GetDataProtectionPolicyResponse =
  typeof GetDataProtectionPolicyResponse.Type;

export const GetEndpointAttributesInput = DeleteEndpointInput;

export type GetEndpointAttributesInput = typeof GetEndpointAttributesInput.Type;

export const GetPlatformApplicationAttributesInput =
  DeletePlatformApplicationInput;

export type GetPlatformApplicationAttributesInput =
  typeof GetPlatformApplicationAttributesInput.Type;

export const GetSMSAttributesInput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      attributes: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "member", true),
      ),
    }),
  ),
);

export type GetSMSAttributesInput = typeof GetSMSAttributesInput.Type;

export const GetSMSSandboxAccountStatusInput = /* @__PURE__ */ initializeSchema(
  () => Schema.Record(Schema.String, Schema.Never),
);

export type GetSMSSandboxAccountStatusInput =
  typeof GetSMSSandboxAccountStatusInput.Type;

export const GetSMSSandboxAccountStatusResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      IsInSandbox: Schema.Boolean.annotate({ default: false }),
    }),
  );

export type GetSMSSandboxAccountStatusResult =
  typeof GetSMSSandboxAccountStatusResult.Type;

export const GetSubscriptionAttributesInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      SubscriptionArn: Schema.String,
    }),
);

export type GetSubscriptionAttributesInput =
  typeof GetSubscriptionAttributesInput.Type;

export const GetTopicAttributesInput = DeleteTopicInput;

export type GetTopicAttributesInput = typeof GetTopicAttributesInput.Type;

export const ListEndpointsByPlatformApplicationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      PlatformApplicationArn: Schema.String,
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type ListEndpointsByPlatformApplicationInput =
  typeof ListEndpointsByPlatformApplicationInput.Type;

export const ListOriginationNumbersRequest = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        NextToken: Schema.optionalKey(Schema.String),
        MaxResults: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema.isLessThanOrEqualTo(30).annotate({
              expected: "a value less than or equal to 30",
            }),
          ),
        ),
      }),
    ),
);

export type ListOriginationNumbersRequest =
  typeof ListOriginationNumbersRequest.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Message: Schema.String,
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const ListPhoneNumbersOptedOutInput = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        nextToken: Schema.optionalKey(Schema.String),
      }),
    ),
);

export type ListPhoneNumbersOptedOutInput =
  typeof ListPhoneNumbersOptedOutInput.Type;

export const ListPhoneNumbersOptedOutResponse =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        phoneNumbers: Schema.optionalKey(
          awsXmlList(
            Schema.Array(Schema.String.annotate({ format: "password" })),
            "member",
            true,
          ),
        ),
        nextToken: Schema.optionalKey(Schema.String),
      }),
    ),
  );

export type ListPhoneNumbersOptedOutResponse =
  typeof ListPhoneNumbersOptedOutResponse.Type;

export const ListPlatformApplicationsInput = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        NextToken: Schema.optionalKey(Schema.String),
      }),
    ),
);

export type ListPlatformApplicationsInput =
  typeof ListPlatformApplicationsInput.Type;

export const ListSMSSandboxPhoneNumbersInput = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        NextToken: Schema.optionalKey(Schema.String),
        MaxResults: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema.isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      }),
    ),
);

export type ListSMSSandboxPhoneNumbersInput =
  typeof ListSMSSandboxPhoneNumbersInput.Type;

export const ListSubscriptionsInput = ListPlatformApplicationsInput;

export type ListSubscriptionsInput = typeof ListSubscriptionsInput.Type;

export const ListSubscriptionsByTopicInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      TopicArn: Schema.String,
      NextToken: Schema.optionalKey(Schema.String),
    }),
);

export type ListSubscriptionsByTopicInput =
  typeof ListSubscriptionsByTopicInput.Type;

export const ListTopicsInput = ListPlatformApplicationsInput;

export type ListTopicsInput = typeof ListTopicsInput.Type;

export const OptInPhoneNumberInput = CheckIfPhoneNumberIsOptedOutInput;

export type OptInPhoneNumberInput = typeof OptInPhoneNumberInput.Type;

export const OptInPhoneNumberResponse = CreateSMSSandboxPhoneNumberResult;

export type OptInPhoneNumberResponse = typeof OptInPhoneNumberResponse.Type;

export const PublishResponse = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      MessageId: Schema.optionalKey(Schema.String),
      SequenceNumber: Schema.optionalKey(Schema.String),
    }),
  ),
);

export type PublishResponse = typeof PublishResponse.Type;

export const EndpointDisabledException = AuthorizationErrorException;

export type EndpointDisabledException = typeof EndpointDisabledException.Type;

export const InvalidParameterValueException = AuthorizationErrorException;

export type InvalidParameterValueException =
  typeof InvalidParameterValueException.Type;

export const KMSAccessDeniedException = AuthorizationErrorException;

export type KMSAccessDeniedException = typeof KMSAccessDeniedException.Type;

export const KMSDisabledException = AuthorizationErrorException;

export type KMSDisabledException = typeof KMSDisabledException.Type;

export const KMSInvalidStateException = AuthorizationErrorException;

export type KMSInvalidStateException = typeof KMSInvalidStateException.Type;

export const KMSNotFoundException = AuthorizationErrorException;

export type KMSNotFoundException = typeof KMSNotFoundException.Type;

export const KMSOptInRequired = AuthorizationErrorException;

export type KMSOptInRequired = typeof KMSOptInRequired.Type;

export const KMSThrottlingException = AuthorizationErrorException;

export type KMSThrottlingException = typeof KMSThrottlingException.Type;

export const PlatformApplicationDisabledException = AuthorizationErrorException;

export type PlatformApplicationDisabledException =
  typeof PlatformApplicationDisabledException.Type;

export const BatchEntryIdsNotDistinctException = AuthorizationErrorException;

export type BatchEntryIdsNotDistinctException =
  typeof BatchEntryIdsNotDistinctException.Type;

export const BatchRequestTooLongException = AuthorizationErrorException;

export type BatchRequestTooLongException =
  typeof BatchRequestTooLongException.Type;

export const EmptyBatchRequestException = AuthorizationErrorException;

export type EmptyBatchRequestException = typeof EmptyBatchRequestException.Type;

export const InvalidBatchEntryIdException = AuthorizationErrorException;

export type InvalidBatchEntryIdException =
  typeof InvalidBatchEntryIdException.Type;

export const TooManyEntriesInBatchRequestException =
  AuthorizationErrorException;

export type TooManyEntriesInBatchRequestException =
  typeof TooManyEntriesInBatchRequestException.Type;

export const PutDataProtectionPolicyInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ResourceArn: Schema.String,
      DataProtectionPolicy: Schema.String,
    }),
);

export type PutDataProtectionPolicyInput =
  typeof PutDataProtectionPolicyInput.Type;

export const RemovePermissionInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TopicArn: Schema.String,
    Label: Schema.String,
  }),
);

export type RemovePermissionInput = typeof RemovePermissionInput.Type;

export const SetSMSAttributesResponse = CreateSMSSandboxPhoneNumberResult;

export type SetSMSAttributesResponse = typeof SetSMSAttributesResponse.Type;

export const SetSubscriptionAttributesInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      SubscriptionArn: Schema.String,
      AttributeName: Schema.String,
      AttributeValue: Schema.optionalKey(Schema.String),
    }),
);

export type SetSubscriptionAttributesInput =
  typeof SetSubscriptionAttributesInput.Type;

export const SetTopicAttributesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TopicArn: Schema.String,
    AttributeName: Schema.String,
    AttributeValue: Schema.optionalKey(Schema.String),
  }),
);

export type SetTopicAttributesInput = typeof SetTopicAttributesInput.Type;

export const SubscribeResponse = ConfirmSubscriptionResponse;

export type SubscribeResponse = typeof SubscribeResponse.Type;

export const TagResourceResponse = CreateSMSSandboxPhoneNumberResult;

export type TagResourceResponse = typeof TagResourceResponse.Type;

export const UnsubscribeInput = GetSubscriptionAttributesInput;

export type UnsubscribeInput = typeof UnsubscribeInput.Type;

export const UntagResourceResponse = CreateSMSSandboxPhoneNumberResult;

export type UntagResourceResponse = typeof UntagResourceResponse.Type;

export const VerifySMSSandboxPhoneNumberResult =
  CreateSMSSandboxPhoneNumberResult;

export type VerifySMSSandboxPhoneNumberResult =
  typeof VerifySMSSandboxPhoneNumberResult.Type;

export const VerificationException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Message: Schema.String,
    Status: Schema.String,
  }),
);

export type VerificationException = typeof VerificationException.Type;

export const MapStringToString = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, Schema.String).check(
    Schema.isPropertyNames(Schema.String).annotate({
      identifier: "MapStringToString",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type MapStringToString = typeof MapStringToString.Type;

export const PhoneNumberString = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ format: "password" }).check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(20).annotate({
      expected: "a string with at most 20 code points",
    }),
    schemaPattern.annotate({ identifier: "PhoneNumberString" }),
  ),
);

export type PhoneNumberString = typeof PhoneNumberString.Type;

export const LanguageCodeString = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("en-US"),
    Schema.Literal("en-GB"),
    Schema.Literal("es-419"),
    Schema.Literal("es-ES"),
    Schema.Literal("de-DE"),
    Schema.Literal("fr-CA"),
    Schema.Literal("fr-FR"),
    Schema.Literal("it-IT"),
    Schema.Literal("ja-JP"),
    Schema.Literal("pt-BR"),
    Schema.Literal("kr-KR"),
    Schema.Literal("zh-CN"),
    Schema.Literal("zh-TW"),
  ]).annotate({ identifier: "LanguageCodeString" }),
);

export type LanguageCodeString = typeof LanguageCodeString.Type;

export const TopicAttributesMap = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, Schema.String).check(
    Schema.isPropertyNames(Schema.String).annotate({
      identifier: "TopicAttributesMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TopicAttributesMap = typeof TopicAttributesMap.Type;

export const SubscriptionAttributesMap = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, Schema.String).check(
    Schema.isPropertyNames(Schema.String).annotate({
      identifier: "SubscriptionAttributesMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type SubscriptionAttributesMap = typeof SubscriptionAttributesMap.Type;

export const Subscription = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      SubscriptionArn: Schema.optionalKey(Schema.String),
      Owner: Schema.optionalKey(Schema.String),
      Protocol: Schema.optionalKey(Schema.String),
      Endpoint: Schema.optionalKey(Schema.String),
      TopicArn: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "Subscription" }),
  ),
);

export type Subscription = typeof Subscription.Type;

export const AmazonResourceName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1011).annotate({
      identifier: "AmazonResourceName",
      expected: "a string with at most 1011 code points",
    }),
  ),
);

export type AmazonResourceName = typeof AmazonResourceName.Type;

export const Topic = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      TopicArn: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "Topic" }),
  ),
);

export type Topic = typeof Topic.Type;

export const PublishBatchResultEntry = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Id: Schema.optionalKey(Schema.String),
      MessageId: Schema.optionalKey(Schema.String),
      SequenceNumber: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "PublishBatchResultEntry" }),
  ),
);

export type PublishBatchResultEntry = typeof PublishBatchResultEntry.Type;

export const BatchResultErrorEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Id: Schema.String,
    Code: Schema.String,
    Message: Schema.optionalKey(Schema.String),
    SenderFault: Schema.Boolean.annotate({ default: false }),
  }).annotate({ identifier: "BatchResultErrorEntry" }),
);

export type BatchResultErrorEntry = typeof BatchResultErrorEntry.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      identifier: "TagKey",
      expected: "a string with at most 128 code points",
    }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const OTPCode = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(5).annotate({
      expected: "a string with at least 5 code points",
    }),
    Schema.isMaxCodePoints(8).annotate({
      expected: "a string with at most 8 code points",
    }),
    schemaPattern_2.annotate({ identifier: "OTPCode" }),
  ),
);

export type OTPCode = typeof OTPCode.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "TagValue",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const Iso2CountryCode = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(2).annotate({
      expected: "a string with at most 2 code points",
    }),
    schemaPattern_3.annotate({ identifier: "Iso2CountryCode" }),
  ),
);

export type Iso2CountryCode = typeof Iso2CountryCode.Type;

export const RouteType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Transactional"),
    Schema.Literal("Promotional"),
    Schema.Literal("Premium"),
  ]).annotate({ identifier: "RouteType" }),
);

export type RouteType = typeof RouteType.Type;

export const NumberCapability = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("SMS"),
    Schema.Literal("MMS"),
    Schema.Literal("VOICE"),
  ]).annotate({ identifier: "NumberCapability" }),
);

export type NumberCapability = typeof NumberCapability.Type;

export const SMSSandboxPhoneNumberVerificationStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("Pending"),
      Schema.Literal("Verified"),
    ]).annotate({ identifier: "SMSSandboxPhoneNumberVerificationStatus" }),
  );

export type SMSSandboxPhoneNumberVerificationStatus =
  typeof SMSSandboxPhoneNumberVerificationStatus.Type;

export const MessageAttributeValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DataType: Schema.String,
    StringValue: Schema.optionalKey(Schema.String),
    BinaryValue: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "MessageAttributeValue" }),
);

export type MessageAttributeValue = typeof MessageAttributeValue.Type;

export const CreatePlatformApplicationInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Name: Schema.String,
      Platform: Schema.String,
      Attributes: awsXmlMap(MapStringToString, "key", "value", false, true),
    }),
);

export type CreatePlatformApplicationInput =
  typeof CreatePlatformApplicationInput.Type;

export const CreatePlatformEndpointInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      PlatformApplicationArn: Schema.String,
      Token: Schema.String,
      CustomUserData: Schema.optionalKey(Schema.String),
      Attributes: Schema.optionalKey(
        awsXmlMap(MapStringToString, "key", "value", false, true),
      ),
    }),
);

export type CreatePlatformEndpointInput =
  typeof CreatePlatformEndpointInput.Type;

export const GetEndpointAttributesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        Attributes: Schema.optionalKey(
          awsXmlMap(MapStringToString, "key", "value", false, true),
        ),
      }),
    ),
);

export type GetEndpointAttributesResponse =
  typeof GetEndpointAttributesResponse.Type;

export const GetPlatformApplicationAttributesResponse =
  GetEndpointAttributesResponse;

export type GetPlatformApplicationAttributesResponse =
  typeof GetPlatformApplicationAttributesResponse.Type;

export const GetSMSAttributesResponse = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      attributes: Schema.optionalKey(
        awsXmlMap(MapStringToString, "key", "value", false, true),
      ),
    }),
  ),
);

export type GetSMSAttributesResponse = typeof GetSMSAttributesResponse.Type;

export const SetEndpointAttributesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    EndpointArn: Schema.String,
    Attributes: awsXmlMap(MapStringToString, "key", "value", false, true),
  }),
);

export type SetEndpointAttributesInput = typeof SetEndpointAttributesInput.Type;

export const SetPlatformApplicationAttributesInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      PlatformApplicationArn: Schema.String,
      Attributes: awsXmlMap(MapStringToString, "key", "value", false, true),
    }),
  );

export type SetPlatformApplicationAttributesInput =
  typeof SetPlatformApplicationAttributesInput.Type;

export const SetSMSAttributesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    attributes: awsXmlMap(MapStringToString, "key", "value", false, true),
  }),
);

export type SetSMSAttributesInput = typeof SetSMSAttributesInput.Type;

export const Endpoint = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      EndpointArn: Schema.optionalKey(Schema.String),
      Attributes: Schema.optionalKey(
        awsXmlMap(MapStringToString, "key", "value", false, true),
      ),
    }).annotate({ identifier: "Endpoint" }),
  ),
);

export type Endpoint = typeof Endpoint.Type;

export const PlatformApplication = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      PlatformApplicationArn: Schema.optionalKey(Schema.String),
      Attributes: Schema.optionalKey(
        awsXmlMap(MapStringToString, "key", "value", false, true),
      ),
    }).annotate({ identifier: "PlatformApplication" }),
  ),
);

export type PlatformApplication = typeof PlatformApplication.Type;

export const DeleteSMSSandboxPhoneNumberInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      PhoneNumber: PhoneNumberString,
    }),
  );

export type DeleteSMSSandboxPhoneNumberInput =
  typeof DeleteSMSSandboxPhoneNumberInput.Type;

export const CreateSMSSandboxPhoneNumberInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      PhoneNumber: PhoneNumberString,
      LanguageCode: Schema.optionalKey(LanguageCodeString),
    }),
  );

export type CreateSMSSandboxPhoneNumberInput =
  typeof CreateSMSSandboxPhoneNumberInput.Type;

export const GetTopicAttributesResponse = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Attributes: Schema.optionalKey(
        awsXmlMap(TopicAttributesMap, "key", "value", false, true),
      ),
    }),
  ),
);

export type GetTopicAttributesResponse = typeof GetTopicAttributesResponse.Type;

export const GetSubscriptionAttributesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        Attributes: Schema.optionalKey(
          awsXmlMap(SubscriptionAttributesMap, "key", "value", false, true),
        ),
      }),
    ),
  );

export type GetSubscriptionAttributesResponse =
  typeof GetSubscriptionAttributesResponse.Type;

export const SubscribeInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TopicArn: Schema.String,
    Protocol: Schema.String,
    Endpoint: Schema.optionalKey(Schema.String),
    Attributes: Schema.optionalKey(
      awsXmlMap(SubscriptionAttributesMap, "key", "value", false, true),
    ),
    ReturnSubscriptionArn: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
  }),
);

export type SubscribeInput = typeof SubscribeInput.Type;

export const ListSubscriptionsResponse = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Subscriptions: Schema.optionalKey(
        awsXmlList(Schema.Array(Subscription), "member", true),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  ),
);

export type ListSubscriptionsResponse = typeof ListSubscriptionsResponse.Type;

export const ListSubscriptionsByTopicResponse = ListSubscriptionsResponse;

export type ListSubscriptionsByTopicResponse =
  typeof ListSubscriptionsByTopicResponse.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceArn: AmazonResourceName,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const ListTopicsResponse = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Topics: Schema.optionalKey(
        awsXmlList(Schema.Array(Topic), "member", true),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  ),
);

export type ListTopicsResponse = typeof ListTopicsResponse.Type;

export const PublishBatchResponse = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Successful: Schema.optionalKey(
        awsXmlList(Schema.Array(PublishBatchResultEntry), "member", true),
      ),
      Failed: Schema.optionalKey(
        awsXmlList(Schema.Array(BatchResultErrorEntry), "member", true),
      ),
    }),
  ),
);

export type PublishBatchResponse = typeof PublishBatchResponse.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceArn: AmazonResourceName,
    TagKeys: awsXmlList(Schema.Array(TagKey), "member", true),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const VerifySMSSandboxPhoneNumberInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      PhoneNumber: PhoneNumberString,
      OneTimePassword: OTPCode,
    }),
  );

export type VerifySMSSandboxPhoneNumberInput =
  typeof VerifySMSSandboxPhoneNumberInput.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Key: TagKey,
    Value: TagValue,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const PhoneNumberInformation = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      CreatedAt: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      PhoneNumber: Schema.optionalKey(
        Schema.String.annotate({ format: "password" }),
      ),
      Status: Schema.optionalKey(Schema.String),
      Iso2CountryCode: Schema.optionalKey(Iso2CountryCode),
      RouteType: Schema.optionalKey(RouteType),
      NumberCapabilities: Schema.optionalKey(
        awsXmlList(Schema.Array(NumberCapability), "member", true),
      ),
    }).annotate({ identifier: "PhoneNumberInformation" }),
  ),
);

export type PhoneNumberInformation = typeof PhoneNumberInformation.Type;

export const SMSSandboxPhoneNumber = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      PhoneNumber: Schema.optionalKey(PhoneNumberString),
      Status: Schema.optionalKey(SMSSandboxPhoneNumberVerificationStatus),
    }).annotate({ identifier: "SMSSandboxPhoneNumber" }),
  ),
);

export type SMSSandboxPhoneNumber = typeof SMSSandboxPhoneNumber.Type;

export const MessageAttributeMap = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, MessageAttributeValue).check(
    Schema.isPropertyNames(Schema.String).annotate({
      identifier: "MessageAttributeMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type MessageAttributeMap = typeof MessageAttributeMap.Type;

export const ListEndpointsByPlatformApplicationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        Endpoints: Schema.optionalKey(
          awsXmlList(Schema.Array(Endpoint), "member", true),
        ),
        NextToken: Schema.optionalKey(Schema.String),
      }),
    ),
  );

export type ListEndpointsByPlatformApplicationResponse =
  typeof ListEndpointsByPlatformApplicationResponse.Type;

export const ListPlatformApplicationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        PlatformApplications: Schema.optionalKey(
          awsXmlList(Schema.Array(PlatformApplication), "member", true),
        ),
        NextToken: Schema.optionalKey(Schema.String),
      }),
    ),
  );

export type ListPlatformApplicationsResponse =
  typeof ListPlatformApplicationsResponse.Type;

export const CreateTopicInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.String,
    Attributes: Schema.optionalKey(
      awsXmlMap(TopicAttributesMap, "key", "value", false, true),
    ),
    Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "member", true)),
    DataProtectionPolicy: Schema.optionalKey(Schema.String),
  }),
);

export type CreateTopicInput = typeof CreateTopicInput.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "member", true)),
      }),
    ),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceArn: AmazonResourceName,
    Tags: awsXmlList(Schema.Array(Tag), "member", true),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const ListOriginationNumbersResult = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        NextToken: Schema.optionalKey(Schema.String),
        PhoneNumbers: Schema.optionalKey(
          awsXmlList(Schema.Array(PhoneNumberInformation), "member", true),
        ),
      }),
    ),
);

export type ListOriginationNumbersResult =
  typeof ListOriginationNumbersResult.Type;

export const ListSMSSandboxPhoneNumbersResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      PhoneNumbers: awsXmlList(
        Schema.Array(SMSSandboxPhoneNumber),
        "member",
        true,
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type ListSMSSandboxPhoneNumbersResult =
  typeof ListSMSSandboxPhoneNumbersResult.Type;

export const PublishInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TopicArn: Schema.optionalKey(Schema.String),
    TargetArn: Schema.optionalKey(Schema.String),
    PhoneNumber: Schema.optionalKey(
      Schema.String.annotate({ format: "password" }),
    ),
    Message: Schema.String,
    Subject: Schema.optionalKey(Schema.String),
    MessageStructure: Schema.optionalKey(Schema.String),
    MessageAttributes: Schema.optionalKey(
      awsXmlMap(MessageAttributeMap, "Name", "Value", false, true),
    ),
    MessageDeduplicationId: Schema.optionalKey(Schema.String),
    MessageGroupId: Schema.optionalKey(Schema.String),
  }),
);

export type PublishInput = typeof PublishInput.Type;

export const PublishBatchRequestEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Id: Schema.String,
    Message: Schema.String,
    Subject: Schema.optionalKey(Schema.String),
    MessageStructure: Schema.optionalKey(Schema.String),
    MessageAttributes: Schema.optionalKey(
      awsXmlMap(MessageAttributeMap, "Name", "Value", false, true),
    ),
    MessageDeduplicationId: Schema.optionalKey(Schema.String),
    MessageGroupId: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "PublishBatchRequestEntry" }),
);

export type PublishBatchRequestEntry = typeof PublishBatchRequestEntry.Type;

export const PublishBatchInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TopicArn: Schema.String,
    PublishBatchRequestEntries: awsXmlList(
      Schema.Array(PublishBatchRequestEntry),
      "member",
      true,
    ),
  }),
);

export type PublishBatchInput = typeof PublishBatchInput.Type;
