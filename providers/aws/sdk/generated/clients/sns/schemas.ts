// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.

import {
  awsXmlList,
  awsXmlMap,
  awsXmlStruct,
} from "@nomoss/aws/rest-xml-codecs";
import { Schema } from "effect";

export type MapStringToString = { readonly [x: string]: string };

export const MapStringToString = Schema.Record(
  Schema.String,
  Schema.String,
).check(
  Schema.isPropertyNames(Schema.String).annotate({
    expected: "an object with property names matching the schema",
    identifier: "MapStringToString",
  }),
);

export type LanguageCodeString =
  | "en-US"
  | "en-GB"
  | "es-419"
  | "es-ES"
  | "de-DE"
  | "fr-CA"
  | "fr-FR"
  | "it-IT"
  | "ja-JP"
  | "pt-BR"
  | "kr-KR"
  | "zh-CN"
  | "zh-TW";

export const LanguageCodeString = Schema.Literals([
  "en-US",
  "en-GB",
  "es-419",
  "es-ES",
  "de-DE",
  "fr-CA",
  "fr-FR",
  "it-IT",
  "ja-JP",
  "pt-BR",
  "kr-KR",
  "zh-CN",
  "zh-TW",
]).annotate({ identifier: "LanguageCodeString" });

export type TopicAttributesMap = { readonly [x: string]: string };

export const TopicAttributesMap = Schema.Record(
  Schema.String,
  Schema.String,
).check(
  Schema.isPropertyNames(Schema.String).annotate({
    expected: "an object with property names matching the schema",
    identifier: "TopicAttributesMap",
  }),
);

export type Tag = { readonly Key: string; readonly Value: string };

export const Tag = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
  ),
  Value: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
}).annotate({ identifier: "Tag" });

export type SubscriptionAttributesMap = { readonly [x: string]: string };

export const SubscriptionAttributesMap = Schema.Record(
  Schema.String,
  Schema.String,
).check(
  Schema.isPropertyNames(Schema.String).annotate({
    expected: "an object with property names matching the schema",
    identifier: "SubscriptionAttributesMap",
  }),
);

export type Endpoint = {
  readonly EndpointArn?: string;
  readonly Attributes?: MapStringToString;
};

export const Endpoint = awsXmlStruct(
  Schema.Struct({
    EndpointArn: Schema.optionalKey(Schema.String),
    Attributes: Schema.optionalKey(
      awsXmlMap(MapStringToString, "key", "value", false, true),
    ),
  }).annotate({ identifier: "Endpoint" }),
);

export type RouteType = "Transactional" | "Promotional" | "Premium";

export const RouteType = Schema.Literals([
  "Transactional",
  "Promotional",
  "Premium",
]).annotate({ identifier: "RouteType" });

export type NumberCapability = "SMS" | "MMS" | "VOICE";

export const NumberCapability = Schema.Literals([
  "SMS",
  "MMS",
  "VOICE",
]).annotate({ identifier: "NumberCapability" });

export type PhoneNumberInformation = {
  readonly CreatedAt?: string;
  readonly PhoneNumber?: string;
  readonly Status?: string;
  readonly Iso2CountryCode?: string;
  readonly RouteType?: RouteType;
  readonly NumberCapabilities?: globalThis.ReadonlyArray<NumberCapability>;
};

export const PhoneNumberInformation = awsXmlStruct(
  Schema.Struct({
    CreatedAt: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    PhoneNumber: Schema.optionalKey(
      Schema.String.annotate({ format: "password" }),
    ),
    Status: Schema.optionalKey(Schema.String),
    Iso2CountryCode: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(2).annotate({
            expected: "a string with at most 2 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[A-Za-z]{2}$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[A-Za-z]{2}$",
          }),
        ),
    ),
    RouteType: Schema.optionalKey(RouteType),
    NumberCapabilities: Schema.optionalKey(
      awsXmlList(Schema.Array(NumberCapability), "member", true),
    ),
  }).annotate({ identifier: "PhoneNumberInformation" }),
);

export type PlatformApplication = {
  readonly PlatformApplicationArn?: string;
  readonly Attributes?: MapStringToString;
};

export const PlatformApplication = awsXmlStruct(
  Schema.Struct({
    PlatformApplicationArn: Schema.optionalKey(Schema.String),
    Attributes: Schema.optionalKey(
      awsXmlMap(MapStringToString, "key", "value", false, true),
    ),
  }).annotate({ identifier: "PlatformApplication" }),
);

export type SMSSandboxPhoneNumberVerificationStatus = "Pending" | "Verified";

export const SMSSandboxPhoneNumberVerificationStatus = Schema.Literals([
  "Pending",
  "Verified",
]).annotate({ identifier: "SMSSandboxPhoneNumberVerificationStatus" });

export type SMSSandboxPhoneNumber = {
  readonly PhoneNumber?: string;
  readonly Status?: SMSSandboxPhoneNumberVerificationStatus;
};

export const SMSSandboxPhoneNumber = awsXmlStruct(
  Schema.Struct({
    PhoneNumber: Schema.optionalKey(
      Schema.String.annotate({ format: "password" })
        .check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
        )
        .check(
          Schema.isMaxCodePoints(20).annotate({
            expected: "a string with at most 20 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^(\\+[0-9]{8,}|[0-9]{0,9})$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^(\\+[0-9]{8,}|[0-9]{0,9})$",
          }),
        ),
    ),
    Status: Schema.optionalKey(SMSSandboxPhoneNumberVerificationStatus),
  }).annotate({ identifier: "SMSSandboxPhoneNumber" }),
);

export type Subscription = {
  readonly SubscriptionArn?: string;
  readonly Owner?: string;
  readonly Protocol?: string;
  readonly Endpoint?: string;
  readonly TopicArn?: string;
};

export const Subscription = awsXmlStruct(
  Schema.Struct({
    SubscriptionArn: Schema.optionalKey(Schema.String),
    Owner: Schema.optionalKey(Schema.String),
    Protocol: Schema.optionalKey(Schema.String),
    Endpoint: Schema.optionalKey(Schema.String),
    TopicArn: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "Subscription" }),
);

export type Topic = { readonly TopicArn?: string };

export const Topic = awsXmlStruct(
  Schema.Struct({ TopicArn: Schema.optionalKey(Schema.String) }).annotate({
    identifier: "Topic",
  }),
);

export type MessageAttributeValue = {
  readonly DataType: string;
  readonly StringValue?: string;
  readonly BinaryValue?: string;
};

export const MessageAttributeValue = Schema.Struct({
  DataType: Schema.String,
  StringValue: Schema.optionalKey(Schema.String),
  BinaryValue: Schema.optionalKey(
    Schema.String.annotate({ contentEncoding: "byte" }),
  ),
}).annotate({ identifier: "MessageAttributeValue" });

export type MessageAttributeMap = {
  readonly [x: string]: MessageAttributeValue;
};

export const MessageAttributeMap = Schema.Record(
  Schema.String,
  MessageAttributeValue,
).check(
  Schema.isPropertyNames(Schema.String).annotate({
    expected: "an object with property names matching the schema",
    identifier: "MessageAttributeMap",
  }),
);

export type PublishBatchRequestEntry = {
  readonly Id: string;
  readonly Message: string;
  readonly Subject?: string;
  readonly MessageStructure?: string;
  readonly MessageAttributes?: MessageAttributeMap;
  readonly MessageDeduplicationId?: string;
  readonly MessageGroupId?: string;
};

export const PublishBatchRequestEntry = Schema.Struct({
  Id: Schema.String,
  Message: Schema.String,
  Subject: Schema.optionalKey(Schema.String),
  MessageStructure: Schema.optionalKey(Schema.String),
  MessageAttributes: Schema.optionalKey(
    awsXmlMap(MessageAttributeMap, "Name", "Value", false, true),
  ),
  MessageDeduplicationId: Schema.optionalKey(Schema.String),
  MessageGroupId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "PublishBatchRequestEntry" });

export type PublishBatchResultEntry = {
  readonly Id?: string;
  readonly MessageId?: string;
  readonly SequenceNumber?: string;
};

export const PublishBatchResultEntry = awsXmlStruct(
  Schema.Struct({
    Id: Schema.optionalKey(Schema.String),
    MessageId: Schema.optionalKey(Schema.String),
    SequenceNumber: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "PublishBatchResultEntry" }),
);

export type BatchResultErrorEntry = {
  readonly Id: string;
  readonly Code: string;
  readonly Message?: string;
  readonly SenderFault: boolean;
};

export const BatchResultErrorEntry = Schema.Struct({
  Id: Schema.String,
  Code: Schema.String,
  Message: Schema.optionalKey(Schema.String),
  SenderFault: Schema.Boolean.annotate({ default: false }),
}).annotate({ identifier: "BatchResultErrorEntry" });

export type AddPermissionInput = {
  readonly TopicArn: string;
  readonly Label: string;
  readonly AWSAccountId: globalThis.ReadonlyArray<string>;
  readonly ActionName: globalThis.ReadonlyArray<string>;
};

export const AddPermissionInput = Schema.Struct({
  TopicArn: Schema.String,
  Label: Schema.String,
  AWSAccountId: awsXmlList(Schema.Array(Schema.String), "member", true),
  ActionName: awsXmlList(Schema.Array(Schema.String), "member", true),
});

export type AuthorizationErrorException = { readonly message?: string };

export const AuthorizationErrorException = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type InternalErrorException = { readonly message?: string };

export const InternalErrorException = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type InvalidParameterException = { readonly message?: string };

export const InvalidParameterException = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type NotFoundException = { readonly message?: string };

export const NotFoundException = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type CheckIfPhoneNumberIsOptedOutInput = {
  readonly phoneNumber: string;
};

export const CheckIfPhoneNumberIsOptedOutInput = Schema.Struct({
  phoneNumber: Schema.String.annotate({ format: "password" }),
});

export type CheckIfPhoneNumberIsOptedOutResponse = {
  readonly isOptedOut?: boolean;
};

export const CheckIfPhoneNumberIsOptedOutResponse = awsXmlStruct(
  Schema.Struct({
    isOptedOut: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  }),
);

export type ThrottledException = { readonly message?: string };

export const ThrottledException = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type ConfirmSubscriptionInput = {
  readonly TopicArn: string;
  readonly Token: string;
  readonly AuthenticateOnUnsubscribe?: string;
};

export const ConfirmSubscriptionInput = Schema.Struct({
  TopicArn: Schema.String,
  Token: Schema.String,
  AuthenticateOnUnsubscribe: Schema.optionalKey(Schema.String),
});

export type ConfirmSubscriptionResponse = { readonly SubscriptionArn?: string };

export const ConfirmSubscriptionResponse = awsXmlStruct(
  Schema.Struct({ SubscriptionArn: Schema.optionalKey(Schema.String) }),
);

export type FilterPolicyLimitExceededException = { readonly message?: string };

export const FilterPolicyLimitExceededException = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type ReplayLimitExceededException = { readonly message?: string };

export const ReplayLimitExceededException = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type SubscriptionLimitExceededException = { readonly message?: string };

export const SubscriptionLimitExceededException = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type CreatePlatformApplicationInput = {
  readonly Name: string;
  readonly Platform: string;
  readonly Attributes: MapStringToString;
};

export const CreatePlatformApplicationInput = Schema.Struct({
  Name: Schema.String,
  Platform: Schema.String,
  Attributes: awsXmlMap(MapStringToString, "key", "value", false, true),
});

export type CreatePlatformApplicationResponse = {
  readonly PlatformApplicationArn?: string;
};

export const CreatePlatformApplicationResponse = awsXmlStruct(
  Schema.Struct({ PlatformApplicationArn: Schema.optionalKey(Schema.String) }),
);

export type CreatePlatformEndpointInput = {
  readonly PlatformApplicationArn: string;
  readonly Token: string;
  readonly CustomUserData?: string;
  readonly Attributes?: MapStringToString;
};

export const CreatePlatformEndpointInput = Schema.Struct({
  PlatformApplicationArn: Schema.String,
  Token: Schema.String,
  CustomUserData: Schema.optionalKey(Schema.String),
  Attributes: Schema.optionalKey(
    awsXmlMap(MapStringToString, "key", "value", false, true),
  ),
});

export type CreateEndpointResponse = { readonly EndpointArn?: string };

export const CreateEndpointResponse = awsXmlStruct(
  Schema.Struct({ EndpointArn: Schema.optionalKey(Schema.String) }),
);

export type CreateSMSSandboxPhoneNumberInput = {
  readonly PhoneNumber: string;
  readonly LanguageCode?: LanguageCodeString;
};

export const CreateSMSSandboxPhoneNumberInput = Schema.Struct({
  PhoneNumber: Schema.String.annotate({ format: "password" })
    .check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
    .check(
      Schema.isMaxCodePoints(20).annotate({
        expected: "a string with at most 20 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^(\\+[0-9]{8,}|[0-9]{0,9})$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^(\\+[0-9]{8,}|[0-9]{0,9})$",
      }),
    ),
  LanguageCode: Schema.optionalKey(LanguageCodeString),
});

export type CreateSMSSandboxPhoneNumberResult = {
  readonly [x: string]: Schema.Json;
};

export const CreateSMSSandboxPhoneNumberResult = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type OptedOutException = { readonly message?: string };

export const OptedOutException = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type UserErrorException = { readonly message?: string };

export const UserErrorException = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type CreateTopicInput = {
  readonly Name: string;
  readonly Attributes?: TopicAttributesMap;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly DataProtectionPolicy?: string;
};

export const CreateTopicInput = Schema.Struct({
  Name: Schema.String,
  Attributes: Schema.optionalKey(
    awsXmlMap(TopicAttributesMap, "key", "value", false, true),
  ),
  Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "member", true)),
  DataProtectionPolicy: Schema.optionalKey(Schema.String),
});

export type CreateTopicResponse = { readonly TopicArn?: string };

export const CreateTopicResponse = awsXmlStruct(
  Schema.Struct({ TopicArn: Schema.optionalKey(Schema.String) }),
);

export type ConcurrentAccessException = { readonly message?: string };

export const ConcurrentAccessException = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type InvalidSecurityException = { readonly message?: string };

export const InvalidSecurityException = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type StaleTagException = { readonly message?: string };

export const StaleTagException = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type TagLimitExceededException = { readonly message?: string };

export const TagLimitExceededException = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type TagPolicyException = { readonly message?: string };

export const TagPolicyException = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type TopicLimitExceededException = { readonly message?: string };

export const TopicLimitExceededException = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type DeleteEndpointInput = { readonly EndpointArn: string };

export const DeleteEndpointInput = Schema.Struct({
  EndpointArn: Schema.String,
});

export type DeletePlatformApplicationInput = {
  readonly PlatformApplicationArn: string;
};

export const DeletePlatformApplicationInput = Schema.Struct({
  PlatformApplicationArn: Schema.String,
});

export type DeleteSMSSandboxPhoneNumberInput = { readonly PhoneNumber: string };

export const DeleteSMSSandboxPhoneNumberInput = Schema.Struct({
  PhoneNumber: Schema.String.annotate({ format: "password" })
    .check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
    .check(
      Schema.isMaxCodePoints(20).annotate({
        expected: "a string with at most 20 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^(\\+[0-9]{8,}|[0-9]{0,9})$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^(\\+[0-9]{8,}|[0-9]{0,9})$",
      }),
    ),
});

export type DeleteSMSSandboxPhoneNumberResult = {
  readonly [x: string]: Schema.Json;
};

export const DeleteSMSSandboxPhoneNumberResult = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type ResourceNotFoundException = { readonly message?: string };

export const ResourceNotFoundException = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type DeleteTopicInput = { readonly TopicArn: string };

export const DeleteTopicInput = Schema.Struct({ TopicArn: Schema.String });

export type InvalidStateException = { readonly message?: string };

export const InvalidStateException = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type GetDataProtectionPolicyInput = { readonly ResourceArn: string };

export const GetDataProtectionPolicyInput = Schema.Struct({
  ResourceArn: Schema.String,
});

export type GetDataProtectionPolicyResponse = {
  readonly DataProtectionPolicy?: string;
};

export const GetDataProtectionPolicyResponse = awsXmlStruct(
  Schema.Struct({ DataProtectionPolicy: Schema.optionalKey(Schema.String) }),
);

export type GetEndpointAttributesInput = { readonly EndpointArn: string };

export const GetEndpointAttributesInput = Schema.Struct({
  EndpointArn: Schema.String,
});

export type GetEndpointAttributesResponse = {
  readonly Attributes?: MapStringToString;
};

export const GetEndpointAttributesResponse = awsXmlStruct(
  Schema.Struct({
    Attributes: Schema.optionalKey(
      awsXmlMap(MapStringToString, "key", "value", false, true),
    ),
  }),
);

export type GetPlatformApplicationAttributesInput = {
  readonly PlatformApplicationArn: string;
};

export const GetPlatformApplicationAttributesInput = Schema.Struct({
  PlatformApplicationArn: Schema.String,
});

export type GetPlatformApplicationAttributesResponse = {
  readonly Attributes?: MapStringToString;
};

export const GetPlatformApplicationAttributesResponse = awsXmlStruct(
  Schema.Struct({
    Attributes: Schema.optionalKey(
      awsXmlMap(MapStringToString, "key", "value", false, true),
    ),
  }),
);

export type GetSMSAttributesInput = {
  readonly attributes?: globalThis.ReadonlyArray<string>;
};

export const GetSMSAttributesInput = awsXmlStruct(
  Schema.Struct({
    attributes: Schema.optionalKey(
      awsXmlList(Schema.Array(Schema.String), "member", true),
    ),
  }),
);

export type GetSMSAttributesResponse = {
  readonly attributes?: MapStringToString;
};

export const GetSMSAttributesResponse = awsXmlStruct(
  Schema.Struct({
    attributes: Schema.optionalKey(
      awsXmlMap(MapStringToString, "key", "value", false, true),
    ),
  }),
);

export type GetSMSSandboxAccountStatusInput = { readonly [x: string]: never };

export const GetSMSSandboxAccountStatusInput = Schema.Record(
  Schema.String,
  Schema.Never,
);

export type GetSMSSandboxAccountStatusResult = {
  readonly IsInSandbox: boolean;
};

export const GetSMSSandboxAccountStatusResult = Schema.Struct({
  IsInSandbox: Schema.Boolean.annotate({ default: false }),
});

export type GetSubscriptionAttributesInput = {
  readonly SubscriptionArn: string;
};

export const GetSubscriptionAttributesInput = Schema.Struct({
  SubscriptionArn: Schema.String,
});

export type GetSubscriptionAttributesResponse = {
  readonly Attributes?: SubscriptionAttributesMap;
};

export const GetSubscriptionAttributesResponse = awsXmlStruct(
  Schema.Struct({
    Attributes: Schema.optionalKey(
      awsXmlMap(SubscriptionAttributesMap, "key", "value", false, true),
    ),
  }),
);

export type GetTopicAttributesInput = { readonly TopicArn: string };

export const GetTopicAttributesInput = Schema.Struct({
  TopicArn: Schema.String,
});

export type GetTopicAttributesResponse = {
  readonly Attributes?: TopicAttributesMap;
};

export const GetTopicAttributesResponse = awsXmlStruct(
  Schema.Struct({
    Attributes: Schema.optionalKey(
      awsXmlMap(TopicAttributesMap, "key", "value", false, true),
    ),
  }),
);

export type ListEndpointsByPlatformApplicationInput = {
  readonly PlatformApplicationArn: string;
  readonly NextToken?: string;
};

export const ListEndpointsByPlatformApplicationInput = Schema.Struct({
  PlatformApplicationArn: Schema.String,
  NextToken: Schema.optionalKey(Schema.String),
});

export type ListEndpointsByPlatformApplicationResponse = {
  readonly Endpoints?: globalThis.ReadonlyArray<Endpoint>;
  readonly NextToken?: string;
};

export const ListEndpointsByPlatformApplicationResponse = awsXmlStruct(
  Schema.Struct({
    Endpoints: Schema.optionalKey(
      awsXmlList(Schema.Array(Endpoint), "member", true),
    ),
    NextToken: Schema.optionalKey(Schema.String),
  }),
);

export type ListOriginationNumbersRequest = {
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const ListOriginationNumbersRequest = awsXmlStruct(
  Schema.Struct({
    NextToken: Schema.optionalKey(Schema.String),
    MaxResults: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(30).annotate({
          expected: "a value less than or equal to 30",
        }),
      ),
    ),
  }),
);

export type ListOriginationNumbersResult = {
  readonly NextToken?: string;
  readonly PhoneNumbers?: globalThis.ReadonlyArray<PhoneNumberInformation>;
};

export const ListOriginationNumbersResult = awsXmlStruct(
  Schema.Struct({
    NextToken: Schema.optionalKey(Schema.String),
    PhoneNumbers: Schema.optionalKey(
      awsXmlList(Schema.Array(PhoneNumberInformation), "member", true),
    ),
  }),
);

export type ValidationException = { readonly Message: string };

export const ValidationException = Schema.Struct({ Message: Schema.String });

export type ListPhoneNumbersOptedOutInput = { readonly nextToken?: string };

export const ListPhoneNumbersOptedOutInput = awsXmlStruct(
  Schema.Struct({ nextToken: Schema.optionalKey(Schema.String) }),
);

export type ListPhoneNumbersOptedOutResponse = {
  readonly phoneNumbers?: globalThis.ReadonlyArray<string>;
  readonly nextToken?: string;
};

export const ListPhoneNumbersOptedOutResponse = awsXmlStruct(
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
);

export type ListPlatformApplicationsInput = { readonly NextToken?: string };

export const ListPlatformApplicationsInput = awsXmlStruct(
  Schema.Struct({ NextToken: Schema.optionalKey(Schema.String) }),
);

export type ListPlatformApplicationsResponse = {
  readonly PlatformApplications?: globalThis.ReadonlyArray<PlatformApplication>;
  readonly NextToken?: string;
};

export const ListPlatformApplicationsResponse = awsXmlStruct(
  Schema.Struct({
    PlatformApplications: Schema.optionalKey(
      awsXmlList(Schema.Array(PlatformApplication), "member", true),
    ),
    NextToken: Schema.optionalKey(Schema.String),
  }),
);

export type ListSMSSandboxPhoneNumbersInput = {
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const ListSMSSandboxPhoneNumbersInput = awsXmlStruct(
  Schema.Struct({
    NextToken: Schema.optionalKey(Schema.String),
    MaxResults: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type ListSMSSandboxPhoneNumbersResult = {
  readonly PhoneNumbers: globalThis.ReadonlyArray<SMSSandboxPhoneNumber>;
  readonly NextToken?: string;
};

export const ListSMSSandboxPhoneNumbersResult = Schema.Struct({
  PhoneNumbers: awsXmlList(Schema.Array(SMSSandboxPhoneNumber), "member", true),
  NextToken: Schema.optionalKey(Schema.String),
});

export type ListSubscriptionsInput = { readonly NextToken?: string };

export const ListSubscriptionsInput = awsXmlStruct(
  Schema.Struct({ NextToken: Schema.optionalKey(Schema.String) }),
);

export type ListSubscriptionsResponse = {
  readonly Subscriptions?: globalThis.ReadonlyArray<Subscription>;
  readonly NextToken?: string;
};

export const ListSubscriptionsResponse = awsXmlStruct(
  Schema.Struct({
    Subscriptions: Schema.optionalKey(
      awsXmlList(Schema.Array(Subscription), "member", true),
    ),
    NextToken: Schema.optionalKey(Schema.String),
  }),
);

export type ListSubscriptionsByTopicInput = {
  readonly TopicArn: string;
  readonly NextToken?: string;
};

export const ListSubscriptionsByTopicInput = Schema.Struct({
  TopicArn: Schema.String,
  NextToken: Schema.optionalKey(Schema.String),
});

export type ListSubscriptionsByTopicResponse = {
  readonly Subscriptions?: globalThis.ReadonlyArray<Subscription>;
  readonly NextToken?: string;
};

export const ListSubscriptionsByTopicResponse = awsXmlStruct(
  Schema.Struct({
    Subscriptions: Schema.optionalKey(
      awsXmlList(Schema.Array(Subscription), "member", true),
    ),
    NextToken: Schema.optionalKey(Schema.String),
  }),
);

export type ListTagsForResourceRequest = { readonly ResourceArn: string };

export const ListTagsForResourceRequest = Schema.Struct({
  ResourceArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1011).annotate({
      expected: "a string with at most 1011 code points",
    }),
  ),
});

export type ListTagsForResourceResponse = {
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const ListTagsForResourceResponse = awsXmlStruct(
  Schema.Struct({
    Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "member", true)),
  }),
);

export type ListTopicsInput = { readonly NextToken?: string };

export const ListTopicsInput = awsXmlStruct(
  Schema.Struct({ NextToken: Schema.optionalKey(Schema.String) }),
);

export type ListTopicsResponse = {
  readonly Topics?: globalThis.ReadonlyArray<Topic>;
  readonly NextToken?: string;
};

export const ListTopicsResponse = awsXmlStruct(
  Schema.Struct({
    Topics: Schema.optionalKey(awsXmlList(Schema.Array(Topic), "member", true)),
    NextToken: Schema.optionalKey(Schema.String),
  }),
);

export type OptInPhoneNumberInput = { readonly phoneNumber: string };

export const OptInPhoneNumberInput = Schema.Struct({
  phoneNumber: Schema.String.annotate({ format: "password" }),
});

export type OptInPhoneNumberResponse = { readonly [x: string]: Schema.Json };

export const OptInPhoneNumberResponse = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type PublishInput = {
  readonly TopicArn?: string;
  readonly TargetArn?: string;
  readonly PhoneNumber?: string;
  readonly Message: string;
  readonly Subject?: string;
  readonly MessageStructure?: string;
  readonly MessageAttributes?: MessageAttributeMap;
  readonly MessageDeduplicationId?: string;
  readonly MessageGroupId?: string;
};

export const PublishInput = Schema.Struct({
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
});

export type PublishResponse = {
  readonly MessageId?: string;
  readonly SequenceNumber?: string;
};

export const PublishResponse = awsXmlStruct(
  Schema.Struct({
    MessageId: Schema.optionalKey(Schema.String),
    SequenceNumber: Schema.optionalKey(Schema.String),
  }),
);

export type EndpointDisabledException = { readonly message?: string };

export const EndpointDisabledException = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type InvalidParameterValueException = { readonly message?: string };

export const InvalidParameterValueException = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type KMSAccessDeniedException = { readonly message?: string };

export const KMSAccessDeniedException = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type KMSDisabledException = { readonly message?: string };

export const KMSDisabledException = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type KMSInvalidStateException = { readonly message?: string };

export const KMSInvalidStateException = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type KMSNotFoundException = { readonly message?: string };

export const KMSNotFoundException = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type KMSOptInRequired = { readonly message?: string };

export const KMSOptInRequired = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type KMSThrottlingException = { readonly message?: string };

export const KMSThrottlingException = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type PlatformApplicationDisabledException = {
  readonly message?: string;
};

export const PlatformApplicationDisabledException = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type PublishBatchInput = {
  readonly TopicArn: string;
  readonly PublishBatchRequestEntries: globalThis.ReadonlyArray<PublishBatchRequestEntry>;
};

export const PublishBatchInput = Schema.Struct({
  TopicArn: Schema.String,
  PublishBatchRequestEntries: awsXmlList(
    Schema.Array(PublishBatchRequestEntry),
    "member",
    true,
  ),
});

export type PublishBatchResponse = {
  readonly Successful?: globalThis.ReadonlyArray<PublishBatchResultEntry>;
  readonly Failed?: globalThis.ReadonlyArray<BatchResultErrorEntry>;
};

export const PublishBatchResponse = awsXmlStruct(
  Schema.Struct({
    Successful: Schema.optionalKey(
      awsXmlList(Schema.Array(PublishBatchResultEntry), "member", true),
    ),
    Failed: Schema.optionalKey(
      awsXmlList(Schema.Array(BatchResultErrorEntry), "member", true),
    ),
  }),
);

export type BatchEntryIdsNotDistinctException = { readonly message?: string };

export const BatchEntryIdsNotDistinctException = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type BatchRequestTooLongException = { readonly message?: string };

export const BatchRequestTooLongException = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type EmptyBatchRequestException = { readonly message?: string };

export const EmptyBatchRequestException = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type InvalidBatchEntryIdException = { readonly message?: string };

export const InvalidBatchEntryIdException = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type TooManyEntriesInBatchRequestException = {
  readonly message?: string;
};

export const TooManyEntriesInBatchRequestException = awsXmlStruct(
  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
);

export type PutDataProtectionPolicyInput = {
  readonly ResourceArn: string;
  readonly DataProtectionPolicy: string;
};

export const PutDataProtectionPolicyInput = Schema.Struct({
  ResourceArn: Schema.String,
  DataProtectionPolicy: Schema.String,
});

export type RemovePermissionInput = {
  readonly TopicArn: string;
  readonly Label: string;
};

export const RemovePermissionInput = Schema.Struct({
  TopicArn: Schema.String,
  Label: Schema.String,
});

export type SetEndpointAttributesInput = {
  readonly EndpointArn: string;
  readonly Attributes: MapStringToString;
};

export const SetEndpointAttributesInput = Schema.Struct({
  EndpointArn: Schema.String,
  Attributes: awsXmlMap(MapStringToString, "key", "value", false, true),
});

export type SetPlatformApplicationAttributesInput = {
  readonly PlatformApplicationArn: string;
  readonly Attributes: MapStringToString;
};

export const SetPlatformApplicationAttributesInput = Schema.Struct({
  PlatformApplicationArn: Schema.String,
  Attributes: awsXmlMap(MapStringToString, "key", "value", false, true),
});

export type SetSMSAttributesInput = { readonly attributes: MapStringToString };

export const SetSMSAttributesInput = Schema.Struct({
  attributes: awsXmlMap(MapStringToString, "key", "value", false, true),
});

export type SetSMSAttributesResponse = { readonly [x: string]: Schema.Json };

export const SetSMSAttributesResponse = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type SetSubscriptionAttributesInput = {
  readonly SubscriptionArn: string;
  readonly AttributeName: string;
  readonly AttributeValue?: string;
};

export const SetSubscriptionAttributesInput = Schema.Struct({
  SubscriptionArn: Schema.String,
  AttributeName: Schema.String,
  AttributeValue: Schema.optionalKey(Schema.String),
});

export type SetTopicAttributesInput = {
  readonly TopicArn: string;
  readonly AttributeName: string;
  readonly AttributeValue?: string;
};

export const SetTopicAttributesInput = Schema.Struct({
  TopicArn: Schema.String,
  AttributeName: Schema.String,
  AttributeValue: Schema.optionalKey(Schema.String),
});

export type SubscribeInput = {
  readonly TopicArn: string;
  readonly Protocol: string;
  readonly Endpoint?: string;
  readonly Attributes?: SubscriptionAttributesMap;
  readonly ReturnSubscriptionArn?: boolean;
};

export const SubscribeInput = Schema.Struct({
  TopicArn: Schema.String,
  Protocol: Schema.String,
  Endpoint: Schema.optionalKey(Schema.String),
  Attributes: Schema.optionalKey(
    awsXmlMap(SubscriptionAttributesMap, "key", "value", false, true),
  ),
  ReturnSubscriptionArn: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
});

export type SubscribeResponse = { readonly SubscriptionArn?: string };

export const SubscribeResponse = awsXmlStruct(
  Schema.Struct({ SubscriptionArn: Schema.optionalKey(Schema.String) }),
);

export type TagResourceRequest = {
  readonly ResourceArn: string;
  readonly Tags: globalThis.ReadonlyArray<Tag>;
};

export const TagResourceRequest = Schema.Struct({
  ResourceArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1011).annotate({
      expected: "a string with at most 1011 code points",
    }),
  ),
  Tags: awsXmlList(Schema.Array(Tag), "member", true),
});

export type TagResourceResponse = { readonly [x: string]: Schema.Json };

export const TagResourceResponse = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type UnsubscribeInput = { readonly SubscriptionArn: string };

export const UnsubscribeInput = Schema.Struct({
  SubscriptionArn: Schema.String,
});

export type UntagResourceRequest = {
  readonly ResourceArn: string;
  readonly TagKeys: globalThis.ReadonlyArray<string>;
};

export const UntagResourceRequest = Schema.Struct({
  ResourceArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1011).annotate({
      expected: "a string with at most 1011 code points",
    }),
  ),
  TagKeys: awsXmlList(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      ),
    ),
    "member",
    true,
  ),
});

export type UntagResourceResponse = { readonly [x: string]: Schema.Json };

export const UntagResourceResponse = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type VerifySMSSandboxPhoneNumberInput = {
  readonly PhoneNumber: string;
  readonly OneTimePassword: string;
};

export const VerifySMSSandboxPhoneNumberInput = Schema.Struct({
  PhoneNumber: Schema.String.annotate({ format: "password" })
    .check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
    .check(
      Schema.isMaxCodePoints(20).annotate({
        expected: "a string with at most 20 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^(\\+[0-9]{8,}|[0-9]{0,9})$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^(\\+[0-9]{8,}|[0-9]{0,9})$",
      }),
    ),
  OneTimePassword: Schema.String.check(
    Schema.isMinCodePoints(5).annotate({
      expected: "a string with at least 5 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(8).annotate({
        expected: "a string with at most 8 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[0-9]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9]+$",
      }),
    ),
});

export type VerifySMSSandboxPhoneNumberResult = {
  readonly [x: string]: Schema.Json;
};

export const VerifySMSSandboxPhoneNumberResult = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type VerificationException = {
  readonly Message: string;
  readonly Status: string;
};

export const VerificationException = Schema.Struct({
  Message: Schema.String,
  Status: Schema.String,
});
