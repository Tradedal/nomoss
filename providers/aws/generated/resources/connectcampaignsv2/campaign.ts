// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_\\-.]*$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^arn:.*$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[\\w\\-\\.\\+]+@([\\w-]+\\.)+[\\w-]{2,4}$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^P(?:([-+]?[0-9]+)D)?(T(?:([-+]?[0-9]+)H)?(?:([-+]?[0-9]+)M)?(?:([-+]?[0-9]+)(?:[.,]([0-9]{0,9}))?S)?)?$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^T\\d{2}:\\d{2}$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^\\d{4}-\\d{2}-\\d{2}$", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z0-9]*:connect-campaigns:[-a-z0-9]*:[0-9]{12}:campaign\\/[-a-zA-Z0-9]*$",
    "u",
  ),
);

const CampaignName = Schema.String.annotate({
  description: "Campaign name",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(127).annotate({
    expected: "a string with at most 127 code points",
    identifier: "CampaignName",
  }),
);

const CampaignType = Schema.Literals(["MANAGED", "JOURNEY"]).annotate({
  description: "Campaign type",
  identifier: "CampaignType",
});

const InstanceId = Schema.String.annotate({
  description: "Amazon Connect Instance Id",
}).check(
  Schema.isMaxCodePoints(256),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.]*$",
    identifier: "InstanceId",
  }),
);

const Capacity = Schema.Number.annotate({
  description:
    "Allocates outbound capacity for the specific channel of this campaign between multiple active campaigns",
}).check(
  Schema.isFinite(),
  Schema.isGreaterThanOrEqualTo(0.01),
  Schema.isLessThanOrEqualTo(1).annotate({
    expected: "a value less than or equal to 1",
    identifier: "Capacity",
  }),
);

const QueueId = Schema.String.annotate({
  description: "The queue for the call",
}).check(
  Schema.isMaxCodePoints(500).annotate({
    expected: "a string with at most 500 code points",
    identifier: "QueueId",
  }),
);

const BandwidthAllocation = Schema.Number.annotate({
  description: "The bandwidth allocation of a queue resource.",
}).check(
  Schema.isFinite(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(1).annotate({
    expected: "a value less than or equal to 1",
    identifier: "BandwidthAllocation",
  }),
);

const ProgressiveConfig = Schema.Struct({
  BandwidthAllocation: BandwidthAllocation,
}).annotate({
  description: "Progressive config",
  identifier: "ProgressiveConfig",
});

const PredictiveConfig = Schema.Struct({
  BandwidthAllocation: BandwidthAllocation,
}).annotate({
  description: "Predictive config",
  identifier: "PredictiveConfig",
});

const AgentlessConfig = Schema.Record(Schema.String, Schema.Never).annotate({
  description: "Agentless config",
  identifier: "AgentlessConfig",
});

const TimeoutDuration = Schema.Number.annotate({
  description: "Timeout duration for a preview contact in seconds",
}).check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(300).annotate({
    expected: "a value less than or equal to 300",
    identifier: "TimeoutDuration",
  }),
);

const TimeoutConfig = Schema.StructWithRest(
  Schema.Struct({ DurationInSeconds: Schema.optionalKey(TimeoutDuration) }),
  [Schema.Record(Schema.String, ResourceInputJsonSchema)],
).annotate({
  description: "Timeout Config for preview contacts",
  identifier: "TimeoutConfig",
});

const AgentAction = Schema.Literal("DISCARD").annotate({
  description: "Actions that can performed on a contact by an agent",
  identifier: "AgentAction",
});

const AgentActions = Schema.Array(AgentAction).annotate({
  description: "Actions that can be performed by agent during preview phase",
  identifier: "AgentActions",
});

const PreviewConfig = Schema.Struct({
  BandwidthAllocation: BandwidthAllocation,
  TimeoutConfig: TimeoutConfig,
  AgentActions: Schema.optionalKey(AgentActions),
}).annotate({ description: "Preview config", identifier: "PreviewConfig" });

const PreviewConfig_1 = Schema.Struct({
  BandwidthAllocation: BandwidthAllocation,
  TimeoutConfig: TimeoutConfig,
  AgentActions: Schema.optionalKey(AgentActions),
}).annotate({ description: "Preview config", identifier: "PreviewConfig_1" });

const TelephonyOutboundMode = Schema.Union(
  [
    Schema.Struct({
      ProgressiveConfig: ProgressiveConfig,
      PredictiveConfig: Schema.optionalKey(PredictiveConfig),
      AgentlessConfig: Schema.optionalKey(AgentlessConfig),
      PreviewConfig: Schema.optionalKey(PreviewConfig),
    }).annotate({ description: "Telephony Outbound Mode" }),
    Schema.Struct({
      ProgressiveConfig: Schema.optionalKey(ProgressiveConfig),
      PredictiveConfig: PredictiveConfig,
      AgentlessConfig: Schema.optionalKey(AgentlessConfig),
      PreviewConfig: Schema.optionalKey(PreviewConfig),
    }).annotate({ description: "Telephony Outbound Mode" }),
    Schema.Struct({
      ProgressiveConfig: Schema.optionalKey(ProgressiveConfig),
      PredictiveConfig: Schema.optionalKey(PredictiveConfig),
      AgentlessConfig: AgentlessConfig,
      PreviewConfig: Schema.optionalKey(PreviewConfig),
    }).annotate({ description: "Telephony Outbound Mode" }),
    Schema.Struct({
      ProgressiveConfig: Schema.optionalKey(ProgressiveConfig),
      PredictiveConfig: Schema.optionalKey(PredictiveConfig),
      AgentlessConfig: Schema.optionalKey(AgentlessConfig),
      PreviewConfig: PreviewConfig_1,
    }).annotate({ description: "Telephony Outbound Mode" }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "TelephonyOutboundMode" });

const ContactFlowId = Schema.String.annotate({
  description: "The identifier of the contact flow for the outbound call",
}).check(
  Schema.isMaxCodePoints(500).annotate({
    expected: "a string with at most 500 code points",
    identifier: "ContactFlowId",
  }),
);

const SourcePhoneNumber = Schema.String.annotate({
  description:
    "The phone number associated with the Amazon Connect instance, in E.164 format. If you do not specify a source phone number, you must specify a queue.",
}).check(
  Schema.isMaxCodePoints(100).annotate({
    expected: "a string with at most 100 code points",
    identifier: "SourcePhoneNumber",
  }),
);

const AnswerMachineDetectionConfig = Schema.Struct({
  EnableAnswerMachineDetection: Schema.Boolean.annotate({
    description:
      "Flag to decided whether outbound calls should have answering machine detection enabled or not",
  }),
  AwaitAnswerMachinePrompt: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Enables detection of prompts (e.g., beep after after a voicemail greeting)",
    }),
  ),
}).annotate({
  description:
    "The configuration used for answering machine detection during outbound calls",
  identifier: "AnswerMachineDetectionConfig",
});

const RingTimeout = Schema.Number.annotate({
  description: "Maximum ring time for outbound calls in seconds",
}).check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(15),
  Schema.isLessThanOrEqualTo(60).annotate({
    expected: "a value less than or equal to 60",
    identifier: "RingTimeout",
  }),
);

const TelephonyOutboundConfig = Schema.Struct({
  ConnectContactFlowId: ContactFlowId,
  ConnectSourcePhoneNumber: Schema.optionalKey(SourcePhoneNumber),
  AnswerMachineDetectionConfig: Schema.optionalKey(
    AnswerMachineDetectionConfig,
  ),
  RingTimeout: Schema.optionalKey(RingTimeout),
}).annotate({
  description: "Default Telephone Outbound config",
  identifier: "TelephonyOutboundConfig",
});

const TelephonyChannelSubtypeConfig = Schema.Struct({
  Capacity: Schema.optionalKey(Capacity),
  ConnectQueueId: Schema.optionalKey(QueueId),
  OutboundMode: TelephonyOutboundMode,
  DefaultOutboundConfig: TelephonyOutboundConfig,
}).annotate({
  description: "Telephony Channel Subtype config",
  identifier: "TelephonyChannelSubtypeConfig",
});

const SmsOutboundMode = Schema.Struct({
  AgentlessConfig: Schema.optionalKey(AgentlessConfig),
}).annotate({
  description: "SMS Outbound Mode",
  identifier: "SmsOutboundMode",
});

const Arn = Schema.String.annotate({ description: "Arn" }).check(
  Schema.isMinCodePoints(20),
  Schema.isMaxCodePoints(500),
  resourcePattern_2.annotate({
    expected: "a string matching the RegExp ^arn:.*$",
    identifier: "Arn",
  }),
);

const SmsOutboundConfig = Schema.Struct({
  ConnectSourcePhoneNumberArn: Arn,
  WisdomTemplateArn: Arn,
}).annotate({
  description: "Default SMS outbound config",
  identifier: "SmsOutboundConfig",
});

const SmsChannelSubtypeConfig = Schema.Struct({
  Capacity: Schema.optionalKey(Capacity),
  OutboundMode: SmsOutboundMode,
  DefaultOutboundConfig: SmsOutboundConfig,
}).annotate({
  description: "SMS Channel Subtype config",
  identifier: "SmsChannelSubtypeConfig",
});

const EmailOutboundMode = Schema.Struct({
  AgentlessConfig: Schema.optionalKey(AgentlessConfig),
}).annotate({
  description: "Email Outbound Mode",
  identifier: "EmailOutboundMode",
});

const EmailAddress = Schema.String.annotate({
  description: "Email address used for Email messages",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(255),
  resourcePattern_3.annotate({
    expected:
      "a string matching the RegExp ^[\\w\\-\\.\\+]+@([\\w-]+\\.)+[\\w-]{2,4}$",
    identifier: "EmailAddress",
  }),
);

const SourceEmailAddressDisplayName = Schema.String.annotate({
  description: "The name of the source email address display name",
}).check(
  Schema.isMaxCodePoints(256).annotate({
    expected: "a string with at most 256 code points",
    identifier: "SourceEmailAddressDisplayName",
  }),
);

const EmailOutboundConfig = Schema.Struct({
  ConnectSourceEmailAddress: EmailAddress,
  SourceEmailAddressDisplayName: Schema.optionalKey(
    SourceEmailAddressDisplayName,
  ),
  WisdomTemplateArn: Arn,
}).annotate({
  description: "Default Email outbound config",
  identifier: "EmailOutboundConfig",
});

const EmailChannelSubtypeConfig = Schema.Struct({
  Capacity: Schema.optionalKey(Capacity),
  OutboundMode: EmailOutboundMode,
  DefaultOutboundConfig: EmailOutboundConfig,
}).annotate({
  description: "Email Channel Subtype config",
  identifier: "EmailChannelSubtypeConfig",
});

const WhatsAppOutboundMode = Schema.Struct({
  AgentlessConfig: Schema.optionalKey(AgentlessConfig),
}).annotate({
  description: "WhatsApp Outbound Mode",
  identifier: "WhatsAppOutboundMode",
});

const WhatsAppOutboundConfig = Schema.Struct({
  ConnectSourcePhoneNumberArn: Arn,
  WisdomTemplateArn: Arn,
}).annotate({
  description: "Default WhatsApp outbound config",
  identifier: "WhatsAppOutboundConfig",
});

const WhatsAppChannelSubtypeConfig = Schema.Struct({
  Capacity: Schema.optionalKey(Capacity),
  OutboundMode: WhatsAppOutboundMode,
  DefaultOutboundConfig: WhatsAppOutboundConfig,
}).annotate({
  description: "WhatsApp Channel Subtype config",
  identifier: "WhatsAppChannelSubtypeConfig",
});

const TelephonyChannelSubtypeConfig_1 = Schema.Struct({
  Capacity: Schema.optionalKey(Capacity),
  ConnectQueueId: Schema.optionalKey(QueueId),
  OutboundMode: TelephonyOutboundMode,
  DefaultOutboundConfig: TelephonyOutboundConfig,
}).annotate({
  description: "Telephony Channel Subtype config",
  identifier: "TelephonyChannelSubtypeConfig_1",
});

const ChannelSubtypeConfig = Schema.Union([
  Schema.Struct({
    Telephony: TelephonyChannelSubtypeConfig,
    Sms: Schema.optionalKey(SmsChannelSubtypeConfig),
    Email: Schema.optionalKey(EmailChannelSubtypeConfig),
    WhatsApp: Schema.optionalKey(WhatsAppChannelSubtypeConfig),
  }).annotate({
    description: "The possible types of channel subtype config parameters",
  }),
  Schema.Struct({
    Telephony: Schema.optionalKey(TelephonyChannelSubtypeConfig_1),
    Sms: SmsChannelSubtypeConfig,
    Email: Schema.optionalKey(EmailChannelSubtypeConfig),
    WhatsApp: Schema.optionalKey(WhatsAppChannelSubtypeConfig),
  }).annotate({
    description: "The possible types of channel subtype config parameters",
  }),
  Schema.Struct({
    Telephony: Schema.optionalKey(TelephonyChannelSubtypeConfig_1),
    Sms: Schema.optionalKey(SmsChannelSubtypeConfig),
    Email: EmailChannelSubtypeConfig,
    WhatsApp: Schema.optionalKey(WhatsAppChannelSubtypeConfig),
  }).annotate({
    description: "The possible types of channel subtype config parameters",
  }),
  Schema.Struct({
    Telephony: Schema.optionalKey(TelephonyChannelSubtypeConfig_1),
    Sms: Schema.optionalKey(SmsChannelSubtypeConfig),
    Email: Schema.optionalKey(EmailChannelSubtypeConfig),
    WhatsApp: WhatsAppChannelSubtypeConfig,
  }).annotate({
    description: "The possible types of channel subtype config parameters",
  }),
]).annotate({ identifier: "ChannelSubtypeConfig" });

const EventTrigger = Schema.Struct({
  CustomerProfilesDomainArn: Schema.optionalKey(Arn),
}).annotate({
  description: "The event trigger of the campaign",
  identifier: "EventTrigger",
});

const Source = Schema.Union(
  [
    Schema.Struct({
      CustomerProfilesSegmentArn: Arn,
      EventTrigger: Schema.optionalKey(EventTrigger),
    }).annotate({ description: "The possible source of the campaign" }),
    Schema.Struct({
      CustomerProfilesSegmentArn: Schema.optionalKey(Arn),
      EventTrigger: EventTrigger,
    }).annotate({ description: "The possible source of the campaign" }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "Source" });

const TimeStamp = Schema.String.annotate({
  description: "Timestamp with no UTC offset or timezone",
}).check(
  Schema.isMaxCodePoints(100).annotate({
    expected: "a string with at most 100 code points",
    identifier: "TimeStamp",
  }),
);

const Iso8601Duration = Schema.String.annotate({
  description: "Time duration in ISO 8601 format",
}).check(
  Schema.isMaxCodePoints(50),
  resourcePattern_4.annotate({
    expected:
      "a string matching the RegExp ^P(?:([-+]?[0-9]+)D)?(T(?:([-+]?[0-9]+)H)?(?:([-+]?[0-9]+)M)?(?:([-+]?[0-9]+)(?:[.,]([0-9]{0,9}))?S)?)?$",
    identifier: "Iso8601Duration",
  }),
);

const Schedule = Schema.Struct({
  StartTime: TimeStamp,
  EndTime: TimeStamp,
  RefreshFrequency: Schema.optionalKey(Iso8601Duration),
}).annotate({ description: "Campaign schedule", identifier: "Schedule" });

const TimeZone = Schema.String.annotate({
  description: "Time Zone Id in the IANA format",
  identifier: "TimeZone",
});

const LocalTimeZoneDetectionType = Schema.Literals([
  "ZIP_CODE",
  "AREA_CODE",
]).annotate({
  description: "Local TimeZone Detection method",
  identifier: "LocalTimeZoneDetectionType",
});

const LocalTimeZoneDetection = Schema.Array(
  LocalTimeZoneDetectionType,
).annotate({
  description: "Local TimeZone Detection method list",
  identifier: "LocalTimeZoneDetection",
});

const LocalTimeZoneDetectionScope = Schema.Literals([
  "PRIMARY_ONLY",
  "ALL_AVAILABLE",
]).annotate({
  description: "Local TimeZone Detection scope",
  identifier: "LocalTimeZoneDetectionScope",
});

const LocalTimeZoneConfig = Schema.Struct({
  DefaultTimeZone: Schema.optionalKey(TimeZone),
  LocalTimeZoneDetection: Schema.optionalKey(LocalTimeZoneDetection),
  LocalTimeZoneDetectionScope: Schema.optionalKey(LocalTimeZoneDetectionScope),
}).annotate({
  description: "Local time zone config",
  identifier: "LocalTimeZoneConfig",
});

const DayOfWeek = Schema.Literals([
  "MONDAY",
  "TUESDAY",
  "WEDNESDAY",
  "THURSDAY",
  "FRIDAY",
  "SATURDAY",
  "SUNDAY",
]).annotate({ description: "Day of week", identifier: "DayOfWeek" });

const Iso8601Time = Schema.String.annotate({
  description: "Time in ISO 8601 format, e.g. T23:11",
}).check(
  resourcePattern_5.annotate({
    expected: "a string matching the RegExp ^T\\d{2}:\\d{2}$",
    identifier: "Iso8601Time",
  }),
);

const TimeRange = Schema.Struct({
  StartTime: Iso8601Time,
  EndTime: Iso8601Time,
}).annotate({
  description: "Time range in 24 hour format",
  identifier: "TimeRange",
});

const TimeRangeList = Schema.Array(TimeRange).annotate({
  description: "List of time range",
  identifier: "TimeRangeList",
});

const DailyHour = Schema.Struct({
  Key: Schema.optionalKey(DayOfWeek),
  Value: Schema.optionalKey(TimeRangeList),
}).annotate({ description: "Daily Hour", identifier: "DailyHour" });

const DailyHours = Schema.Array(DailyHour)
  .annotate({ description: "Daily Hours map" })
  .check(
    Schema.isUnique().annotate({
      expected: "an array with unique items",
      identifier: "DailyHours",
    }),
  );

const OpenHours = Schema.Struct({ DailyHours: DailyHours }).annotate({
  description: "Open Hours config",
  identifier: "OpenHours",
});

const Iso8601Date = Schema.String.annotate({
  description: "Date in ISO 8601 format, e.g. 2024-01-01",
}).check(
  resourcePattern_6.annotate({
    expected: "a string matching the RegExp ^\\d{4}-\\d{2}-\\d{2}$",
    identifier: "Iso8601Date",
  }),
);

const RestrictedPeriod = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of a restricted period",
    }).check(Schema.isMaxCodePoints(127)),
  ),
  StartDate: Iso8601Date,
  EndDate: Iso8601Date,
}).annotate({
  description: "Restricted period",
  identifier: "RestrictedPeriod",
});

const RestrictedPeriodList = Schema.Array(RestrictedPeriod).annotate({
  description: "List of restricted period",
  identifier: "RestrictedPeriodList",
});

const RestrictedPeriods = Schema.Union(
  [
    Schema.Struct({ RestrictedPeriodList: RestrictedPeriodList }).annotate({
      description: "Restricted period config",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "RestrictedPeriods" });

const TimeWindow = Schema.Struct({
  OpenHours: OpenHours,
  RestrictedPeriods: Schema.optionalKey(RestrictedPeriods),
}).annotate({ description: "Time window config", identifier: "TimeWindow" });

const CommunicationTimeConfig = Schema.Struct({
  LocalTimeZoneConfig: LocalTimeZoneConfig,
  Telephony: Schema.optionalKey(TimeWindow),
  Sms: Schema.optionalKey(TimeWindow),
  Email: Schema.optionalKey(TimeWindow),
  WhatsApp: Schema.optionalKey(TimeWindow),
}).annotate({
  description: "Campaign communication time config",
  identifier: "CommunicationTimeConfig",
});

const CommunicationLimitTimeUnit = Schema.Literal("DAY").annotate({
  description: "The communication limit time unit",
  identifier: "CommunicationLimitTimeUnit",
});

const CommunicationLimit = Schema.Struct({
  MaxCountPerRecipient: Schema.Int.check(Schema.isGreaterThanOrEqualTo(1)),
  Frequency: Schema.Int.check(Schema.isGreaterThanOrEqualTo(1)),
  Unit: CommunicationLimitTimeUnit,
}).annotate({
  description: "Communication Limit",
  identifier: "CommunicationLimit",
});

const CommunicationLimitList = Schema.Array(CommunicationLimit).annotate({
  description: "List of communication limit",
  identifier: "CommunicationLimitList",
});

const CommunicationLimits = Schema.Struct({
  CommunicationLimitList: Schema.optionalKey(CommunicationLimitList),
}).annotate({
  description: "Communication limits",
  identifier: "CommunicationLimits",
});

const InstanceLimitsHandling = Schema.Literals(["OPT_IN", "OPT_OUT"]).annotate({
  description: "Enumeration of Instance Limits handling in a Campaign",
  identifier: "InstanceLimitsHandling",
});

const CommunicationLimitsConfig = Schema.Struct({
  AllChannelsSubtypes: Schema.optionalKey(CommunicationLimits),
  InstanceLimitsHandling: Schema.optionalKey(InstanceLimitsHandling),
}).annotate({
  description: "Communication limits config",
  identifier: "CommunicationLimitsConfig",
});

const EntryLimitsConfig = Schema.Struct({
  MaxEntryCount: Schema.Number.annotate({
    description:
      "Maximum number of entries per participant. 0 indicates unlimited entries.",
  }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  MinEntryInterval: Iso8601Duration,
}).annotate({
  description: "Entry limits config for a campaign",
  identifier: "EntryLimitsConfig",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({ description: "The key name of the tag." }),
  Value: Schema.String.annotate({ description: "The value for the tag." }),
}).annotate({ identifier: "Tag" });

const ResourceInputItems = Schema.Array(Tag)
  .annotate({ description: "One or more tags." })
  .check(Schema.isMaxLength(50), Schema.isUnique());

const TimeoutConfig_1 = Schema.StructWithRest(
  Schema.Struct({ DurationInSeconds: Schema.optionalKey(TimeoutDuration) }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "Timeout Config for preview contacts",
  identifier: "TimeoutConfig_1",
});

const PreviewConfig_2 = Schema.Struct({
  BandwidthAllocation: BandwidthAllocation,
  TimeoutConfig: TimeoutConfig_1,
  AgentActions: Schema.optionalKey(AgentActions),
}).annotate({ description: "Preview config", identifier: "PreviewConfig_2" });

const TelephonyOutboundMode_1 = Schema.Union(
  [
    Schema.Struct({
      ProgressiveConfig: ProgressiveConfig,
      PredictiveConfig: Schema.optionalKey(PredictiveConfig),
      AgentlessConfig: Schema.optionalKey(AgentlessConfig),
      PreviewConfig: Schema.optionalKey(PreviewConfig_2),
    }).annotate({ description: "Telephony Outbound Mode" }),
    Schema.Struct({
      ProgressiveConfig: Schema.optionalKey(ProgressiveConfig),
      PredictiveConfig: PredictiveConfig,
      AgentlessConfig: Schema.optionalKey(AgentlessConfig),
      PreviewConfig: Schema.optionalKey(PreviewConfig_2),
    }).annotate({ description: "Telephony Outbound Mode" }),
    Schema.Struct({
      ProgressiveConfig: Schema.optionalKey(ProgressiveConfig),
      PredictiveConfig: Schema.optionalKey(PredictiveConfig),
      AgentlessConfig: AgentlessConfig,
      PreviewConfig: Schema.optionalKey(PreviewConfig_2),
    }).annotate({ description: "Telephony Outbound Mode" }),
    Schema.Struct({
      ProgressiveConfig: Schema.optionalKey(ProgressiveConfig),
      PredictiveConfig: Schema.optionalKey(PredictiveConfig),
      AgentlessConfig: Schema.optionalKey(AgentlessConfig),
      PreviewConfig: PreviewConfig_2,
    }).annotate({ description: "Telephony Outbound Mode" }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "TelephonyOutboundMode_1" });

const TelephonyChannelSubtypeConfig_2 = Schema.Struct({
  Capacity: Schema.optionalKey(Capacity),
  ConnectQueueId: Schema.optionalKey(QueueId),
  OutboundMode: TelephonyOutboundMode_1,
  DefaultOutboundConfig: TelephonyOutboundConfig,
}).annotate({
  description: "Telephony Channel Subtype config",
  identifier: "TelephonyChannelSubtypeConfig_2",
});

const ChannelSubtypeConfig_1 = Schema.Union([
  Schema.Struct({
    Telephony: TelephonyChannelSubtypeConfig_2,
    Sms: Schema.optionalKey(SmsChannelSubtypeConfig),
    Email: Schema.optionalKey(EmailChannelSubtypeConfig),
    WhatsApp: Schema.optionalKey(WhatsAppChannelSubtypeConfig),
  }).annotate({
    description: "The possible types of channel subtype config parameters",
  }),
  Schema.Struct({
    Telephony: Schema.optionalKey(TelephonyChannelSubtypeConfig_2),
    Sms: SmsChannelSubtypeConfig,
    Email: Schema.optionalKey(EmailChannelSubtypeConfig),
    WhatsApp: Schema.optionalKey(WhatsAppChannelSubtypeConfig),
  }).annotate({
    description: "The possible types of channel subtype config parameters",
  }),
  Schema.Struct({
    Telephony: Schema.optionalKey(TelephonyChannelSubtypeConfig_2),
    Sms: Schema.optionalKey(SmsChannelSubtypeConfig),
    Email: EmailChannelSubtypeConfig,
    WhatsApp: Schema.optionalKey(WhatsAppChannelSubtypeConfig),
  }).annotate({
    description: "The possible types of channel subtype config parameters",
  }),
  Schema.Struct({
    Telephony: Schema.optionalKey(TelephonyChannelSubtypeConfig_2),
    Sms: Schema.optionalKey(SmsChannelSubtypeConfig),
    Email: Schema.optionalKey(EmailChannelSubtypeConfig),
    WhatsApp: WhatsAppChannelSubtypeConfig,
  }).annotate({
    description: "The possible types of channel subtype config parameters",
  }),
]).annotate({ identifier: "ChannelSubtypeConfig_1" });

export type AWSCampaignProps = typeof AWSCampaignPropsSchema.Type;

export const AWSCampaignResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "connectcampaignsv2",
  resource: "campaign",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["ConnectInstanceId"]],
  },
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSCampaignPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Name: CampaignName,
    Type: Schema.optionalKey(CampaignType),
    ConnectInstanceId: InstanceId,
    ChannelSubtypeConfig: Schema.optionalKey(ChannelSubtypeConfig),
    Source: Schema.optionalKey(Source),
    ConnectCampaignFlowArn: Schema.optionalKey(Arn),
    Schedule: Schema.optionalKey(Schedule),
    CommunicationTimeConfig: Schema.optionalKey(CommunicationTimeConfig),
    CommunicationLimitsOverride: Schema.optionalKey(CommunicationLimitsConfig),
    EntryLimitsConfig: Schema.optionalKey(EntryLimitsConfig),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSCampaignResourceSchema,
);

export type AWSCampaignOutputs = typeof AWSCampaignOutputsSchema.Type;

export const AWSCampaignOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "Amazon Connect Campaign Arn",
    }).check(Schema.isMaxCodePoints(256), resourcePattern_7),
  ),
});

export type AWSCampaignRequest = typeof AWSCampaignRequestSchema.Type;

export const AWSCampaignRequestSchema = Schema.Struct({
  Name: CampaignName,
  Type: Schema.optionalKey(CampaignType),
  ConnectInstanceId: InstanceId,
  ChannelSubtypeConfig: Schema.optionalKey(ChannelSubtypeConfig_1),
  Source: Schema.optionalKey(Source),
  ConnectCampaignFlowArn: Schema.optionalKey(Arn),
  Schedule: Schema.optionalKey(Schedule),
  CommunicationTimeConfig: Schema.optionalKey(CommunicationTimeConfig),
  CommunicationLimitsOverride: Schema.optionalKey(CommunicationLimitsConfig),
  EntryLimitsConfig: Schema.optionalKey(EntryLimitsConfig),
  Tags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSCampaignResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSCampaignResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("connectcampaignsv2"),
  resource: Schema.tag("campaign"),
});

/**
 * The AWSCampaignResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSCampaignResource<
  Props = AWSCampaignProps,
> extends ResourceDeclaration<
  typeof AWSCampaignResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSCampaignOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSCampaignOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSCampaignOutputsSchema.fields, name);
  }
}

/**
 * The createAWSCampaignDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSCampaignDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSCampaignResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSCampaignResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSCampaignResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSCampaignResource(fields);
}

/**
 * The AWSCampaign function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSCampaign = Effect.fn("AWSCampaign")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSCampaignProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSCampaignPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSCampaignResourceTypeSchema,
    {
      propsSchema: AWSCampaignPropsSchema,
      requestSchema: AWSCampaignRequestSchema,
      outputsSchema: AWSCampaignOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSCampaignResource = createAWSCampaignDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
