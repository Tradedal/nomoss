// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMinCodePoints as Schema_isMinCodePoints,
  isPropertyNames as Schema_isPropertyNames,
  Never as Schema_Never,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

export const AlreadyExistsException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type AlreadyExistsException = typeof AlreadyExistsException.Type;

export const BadRequestException = AlreadyExistsException;

export type BadRequestException = typeof BadRequestException.Type;

export const ConcurrentModificationException = AlreadyExistsException;

export type ConcurrentModificationException =
  typeof ConcurrentModificationException.Type;

export const LimitExceededException = AlreadyExistsException;

export type LimitExceededException = typeof LimitExceededException.Type;

export const NotFoundException = AlreadyExistsException;

export type NotFoundException = typeof NotFoundException.Type;

export const TooManyRequestsException = AlreadyExistsException;

export type TooManyRequestsException = typeof TooManyRequestsException.Type;

export const AccountSuspendedException = AlreadyExistsException;

export type AccountSuspendedException = typeof AccountSuspendedException.Type;

export const MailFromDomainNotVerifiedException = AlreadyExistsException;

export type MailFromDomainNotVerifiedException =
  typeof MailFromDomainNotVerifiedException.Type;

export const MessageRejected = AlreadyExistsException;

export type MessageRejected = typeof MessageRejected.Type;

export const SendingPausedException = AlreadyExistsException;

export type SendingPausedException = typeof SendingPausedException.Type;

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

export const DeleteDedicatedIpPoolRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PoolName: Schema_String,
    }),
);

export type DeleteDedicatedIpPoolRequest =
  typeof DeleteDedicatedIpPoolRequest.Type;

export const DeleteEmailIdentityRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EmailIdentity: Schema_String,
  }),
);

export type DeleteEmailIdentityRequest = typeof DeleteEmailIdentityRequest.Type;

export const GetAccountRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Never),
);

export type GetAccountRequest = typeof GetAccountRequest.Type;

export const GetBlacklistReportsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BlacklistItemNames: Schema_Array(Schema_String),
  }),
);

export type GetBlacklistReportsRequest = typeof GetBlacklistReportsRequest.Type;

export const GetConfigurationSetRequest = DeleteConfigurationSetRequest;

export type GetConfigurationSetRequest = typeof GetConfigurationSetRequest.Type;

export const GetConfigurationSetEventDestinationsRequest =
  DeleteConfigurationSetRequest;

export type GetConfigurationSetEventDestinationsRequest =
  typeof GetConfigurationSetEventDestinationsRequest.Type;

export const GetDedicatedIpRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Ip: Schema_String,
  }),
);

export type GetDedicatedIpRequest = typeof GetDedicatedIpRequest.Type;

export const GetDedicatedIpsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PoolName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    PageSize: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type GetDedicatedIpsRequest = typeof GetDedicatedIpsRequest.Type;

export const GetDeliverabilityDashboardOptionsRequest = GetAccountRequest;

export type GetDeliverabilityDashboardOptionsRequest =
  typeof GetDeliverabilityDashboardOptionsRequest.Type;

export const GetDeliverabilityTestReportRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ReportId: Schema_String,
    }),
  );

export type GetDeliverabilityTestReportRequest =
  typeof GetDeliverabilityTestReportRequest.Type;

export const GetDomainDeliverabilityCampaignRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CampaignId: Schema_String,
    }),
  );

export type GetDomainDeliverabilityCampaignRequest =
  typeof GetDomainDeliverabilityCampaignRequest.Type;

export const GetDomainStatisticsReportRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Domain: Schema_String,
      StartDate: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      EndDate: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
  );

export type GetDomainStatisticsReportRequest =
  typeof GetDomainStatisticsReportRequest.Type;

export const GetEmailIdentityRequest = DeleteEmailIdentityRequest;

export type GetEmailIdentityRequest = typeof GetEmailIdentityRequest.Type;

export const ListConfigurationSetsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      PageSize: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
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

export const ListDedicatedIpPoolsRequest = ListConfigurationSetsRequest;

export type ListDedicatedIpPoolsRequest =
  typeof ListDedicatedIpPoolsRequest.Type;

export const ListDedicatedIpPoolsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DedicatedIpPools: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListDedicatedIpPoolsResponseContent =
  typeof ListDedicatedIpPoolsResponseContent.Type;

export const ListDeliverabilityTestReportsRequest =
  ListConfigurationSetsRequest;

export type ListDeliverabilityTestReportsRequest =
  typeof ListDeliverabilityTestReportsRequest.Type;

export const ListDomainDeliverabilityCampaignsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      StartDate: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      EndDate: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      SubscribedDomain: Schema_String,
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      PageSize: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
  );

export type ListDomainDeliverabilityCampaignsRequest =
  typeof ListDomainDeliverabilityCampaignsRequest.Type;

export const ListEmailIdentitiesRequest = ListConfigurationSetsRequest;

export type ListEmailIdentitiesRequest = typeof ListEmailIdentitiesRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const PutAccountDedicatedIpWarmupAttributesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AutoWarmupEnabled: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }),
  );

export type PutAccountDedicatedIpWarmupAttributesRequest =
  typeof PutAccountDedicatedIpWarmupAttributesRequest.Type;

export const PutAccountSendingAttributesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SendingEnabled: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }),
  );

export type PutAccountSendingAttributesRequest =
  typeof PutAccountSendingAttributesRequest.Type;

export const PutConfigurationSetReputationOptionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ConfigurationSetName: Schema_String,
      ReputationMetricsEnabled: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }),
  );

export type PutConfigurationSetReputationOptionsRequest =
  typeof PutConfigurationSetReputationOptionsRequest.Type;

export const PutConfigurationSetSendingOptionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ConfigurationSetName: Schema_String,
      SendingEnabled: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }),
  );

export type PutConfigurationSetSendingOptionsRequest =
  typeof PutConfigurationSetSendingOptionsRequest.Type;

export const PutConfigurationSetTrackingOptionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ConfigurationSetName: Schema_String,
      CustomRedirectDomain: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
  );

export type PutConfigurationSetTrackingOptionsRequest =
  typeof PutConfigurationSetTrackingOptionsRequest.Type;

export const PutDedicatedIpInPoolRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Ip: Schema_String,
      DestinationPoolName: Schema_String,
    }),
);

export type PutDedicatedIpInPoolRequest =
  typeof PutDedicatedIpInPoolRequest.Type;

export const PutDedicatedIpWarmupAttributesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Ip: Schema_String,
      WarmupPercentage: Schema_Number.check(Schema_isFinite()),
    }),
  );

export type PutDedicatedIpWarmupAttributesRequest =
  typeof PutDedicatedIpWarmupAttributesRequest.Type;

export const PutEmailIdentityDkimAttributesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EmailIdentity: Schema_String,
      SigningEnabled: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }),
  );

export type PutEmailIdentityDkimAttributesRequest =
  typeof PutEmailIdentityDkimAttributesRequest.Type;

export const PutEmailIdentityFeedbackAttributesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EmailIdentity: Schema_String,
      EmailForwardingEnabled: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }),
  );

export type PutEmailIdentityFeedbackAttributesRequest =
  typeof PutEmailIdentityFeedbackAttributesRequest.Type;

export const SendEmailResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MessageId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type SendEmailResponseContent = typeof SendEmailResponseContent.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String,
    TagKeys: Schema_Array(Schema_String),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const TrackingOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CustomRedirectDomain: Schema_String,
  }).annotate({ identifier: "TrackingOptions" }),
);

export type TrackingOptions = typeof TrackingOptions.Type;

export const ReputationOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ReputationMetricsEnabled: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    LastFreshStart: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ReputationOptions" }),
);

export type ReputationOptions = typeof ReputationOptions.Type;

export const SendingOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SendingEnabled: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "SendingOptions" }),
);

export type SendingOptions = typeof SendingOptions.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: Schema_String,
    Value: Schema_String,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const DeliverabilityTestStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DeliverabilityTestStatus" }),
);

export type DeliverabilityTestStatus = typeof DeliverabilityTestStatus.Type;

export const IdentityType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IdentityType" }),
);

export type IdentityType = typeof IdentityType.Type;

export const SendQuota = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Max24HourSend: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
    ),
    MaxSendRate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
    ),
    SentLast24Hours: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
    ),
  }).annotate({ identifier: "SendQuota" }),
);

export type SendQuota = typeof SendQuota.Type;

export const DeliverabilityDashboardAccountStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "DeliverabilityDashboardAccountStatus",
    }),
  );

export type DeliverabilityDashboardAccountStatus =
  typeof DeliverabilityDashboardAccountStatus.Type;

export const PlacementStatistics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InboxPercentage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    SpamPercentage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    MissingPercentage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    SpfPercentage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    DkimPercentage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "PlacementStatistics" }),
);

export type PlacementStatistics = typeof PlacementStatistics.Type;

export const DomainDeliverabilityCampaign = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CampaignId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ImageUrl: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Subject: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      FromAddress: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      SendingIps: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      FirstSeenDateTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastSeenDateTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      InboxCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      SpamCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      ReadRate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      DeleteRate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      ReadDeleteRate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      ProjectedVolume: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      Esps: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
    }).annotate({ identifier: "DomainDeliverabilityCampaign" }),
);

export type DomainDeliverabilityCampaign =
  typeof DomainDeliverabilityCampaign.Type;

export const TlsPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TlsPolicy" }),
);

export type TlsPolicy = typeof TlsPolicy.Type;

export const BehaviorOnMxFailure = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BehaviorOnMxFailure" }),
);

export type BehaviorOnMxFailure = typeof BehaviorOnMxFailure.Type;

export const Destination = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ToAddresses: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    CcAddresses: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    BccAddresses: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "Destination" }),
);

export type Destination = typeof Destination.Type;

export const MessageTag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String,
    Value: Schema_String,
  }).annotate({ identifier: "MessageTag" }),
);

export type MessageTag = typeof MessageTag.Type;

export const EventType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EventType" }),
);

export type EventType = typeof EventType.Type;

export const KinesisFirehoseDestination = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IamRoleArn: Schema_String,
    DeliveryStreamArn: Schema_String,
  }).annotate({ identifier: "KinesisFirehoseDestination" }),
);

export type KinesisFirehoseDestination = typeof KinesisFirehoseDestination.Type;

export const SnsDestination = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TopicArn: Schema_String,
  }).annotate({ identifier: "SnsDestination" }),
);

export type SnsDestination = typeof SnsDestination.Type;

export const PinpointDestination = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "PinpointDestination" }),
);

export type PinpointDestination = typeof PinpointDestination.Type;

export const RawMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Data: Schema_String,
  }).annotate({ identifier: "RawMessage" }),
);

export type RawMessage = typeof RawMessage.Type;

export const Template = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TemplateArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    TemplateData: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(262144),
        ),
      ),
    ),
  }).annotate({ identifier: "Template" }),
);

export type Template = typeof Template.Type;

export const DkimStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DkimStatus" }),
);

export type DkimStatus = typeof DkimStatus.Type;

export const BlacklistEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RblName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ListingTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "BlacklistEntry" }),
);

export type BlacklistEntry = typeof BlacklistEntry.Type;

export const WarmupStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "WarmupStatus" }),
);

export type WarmupStatus = typeof WarmupStatus.Type;

export const InboxPlacementTrackingOption = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Global: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      TrackedIsps: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
    }).annotate({ identifier: "InboxPlacementTrackingOption" }),
);

export type InboxPlacementTrackingOption =
  typeof InboxPlacementTrackingOption.Type;

export const VolumeStatistics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InboxRawCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    SpamRawCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    ProjectedInbox: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    ProjectedSpam: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "VolumeStatistics" }),
);

export type VolumeStatistics = typeof VolumeStatistics.Type;

export const DomainIspPlacement = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IspName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    InboxRawCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    SpamRawCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    InboxPercentage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    SpamPercentage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "DomainIspPlacement" }),
);

export type DomainIspPlacement = typeof DomainIspPlacement.Type;

export const MailFromDomainStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MailFromDomainStatus" }),
);

export type MailFromDomainStatus = typeof MailFromDomainStatus.Type;

export const Content = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Data: Schema_String,
    Charset: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Content" }),
);

export type Content = typeof Content.Type;

export const DimensionValueSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DimensionValueSource" }),
);

export type DimensionValueSource = typeof DimensionValueSource.Type;

export const CreateDedicatedIpPoolRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PoolName: Schema_String,
      Tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    }),
);

export type CreateDedicatedIpPoolRequest =
  typeof CreateDedicatedIpPoolRequest.Type;

export const CreateEmailIdentityRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EmailIdentity: Schema_String,
    Tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
  }),
);

export type CreateEmailIdentityRequest = typeof CreateEmailIdentityRequest.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Tags: Schema_Array(Tag),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String,
    Tags: Schema_Array(Tag),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreateDeliverabilityTestReportResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ReportId: Schema_String,
      DeliverabilityTestStatus: DeliverabilityTestStatus,
    }),
  );

export type CreateDeliverabilityTestReportResponseContent =
  typeof CreateDeliverabilityTestReportResponseContent.Type;

export const DeliverabilityTestReport = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ReportId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ReportName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Subject: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    FromEmailAddress: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    CreateDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    DeliverabilityTestStatus: Schema_optionalKey(
      optionalRestJsonMember(DeliverabilityTestStatus),
    ),
  }).annotate({ identifier: "DeliverabilityTestReport" }),
);

export type DeliverabilityTestReport = typeof DeliverabilityTestReport.Type;

export const IdentityInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IdentityType: Schema_optionalKey(optionalRestJsonMember(IdentityType)),
    IdentityName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    SendingEnabled: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "IdentityInfo" }),
);

export type IdentityInfo = typeof IdentityInfo.Type;

export const GetAccountResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SendQuota: Schema_optionalKey(optionalRestJsonMember(SendQuota)),
    SendingEnabled: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    DedicatedIpAutoWarmupEnabled: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    EnforcementStatus: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    ProductionAccessEnabled: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }),
);

export type GetAccountResponseContent = typeof GetAccountResponseContent.Type;

export const IspPlacement = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IspName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    PlacementStatistics: Schema_optionalKey(
      optionalRestJsonMember(PlacementStatistics),
    ),
  }).annotate({ identifier: "IspPlacement" }),
);

export type IspPlacement = typeof IspPlacement.Type;

export const GetDomainDeliverabilityCampaignResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DomainDeliverabilityCampaign: DomainDeliverabilityCampaign,
    }),
  );

export type GetDomainDeliverabilityCampaignResponseContent =
  typeof GetDomainDeliverabilityCampaignResponseContent.Type;

export const ListDomainDeliverabilityCampaignsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DomainDeliverabilityCampaigns: Schema_Array(DomainDeliverabilityCampaign),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListDomainDeliverabilityCampaignsResponseContent =
  typeof ListDomainDeliverabilityCampaignsResponseContent.Type;

export const PutConfigurationSetDeliveryOptionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ConfigurationSetName: Schema_String,
      TlsPolicy: Schema_optionalKey(optionalRestJsonMember(TlsPolicy)),
      SendingPoolName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
  );

export type PutConfigurationSetDeliveryOptionsRequest =
  typeof PutConfigurationSetDeliveryOptionsRequest.Type;

export const DeliveryOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TlsPolicy: Schema_optionalKey(optionalRestJsonMember(TlsPolicy)),
    SendingPoolName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "DeliveryOptions" }),
);

export type DeliveryOptions = typeof DeliveryOptions.Type;

export const PutEmailIdentityMailFromAttributesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EmailIdentity: Schema_String,
      MailFromDomain: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      BehaviorOnMxFailure: Schema_optionalKey(
        optionalRestJsonMember(BehaviorOnMxFailure),
      ),
    }),
  );

export type PutEmailIdentityMailFromAttributesRequest =
  typeof PutEmailIdentityMailFromAttributesRequest.Type;

export const DkimAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SigningEnabled: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(DkimStatus)),
    Tokens: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "DkimAttributes" }),
);

export type DkimAttributes = typeof DkimAttributes.Type;

export const BlacklistReport = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Array(BlacklistEntry)).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "BlacklistReport",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type BlacklistReport = typeof BlacklistReport.Type;

export const DedicatedIp = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Ip: Schema_String,
    WarmupStatus: WarmupStatus,
    WarmupPercentage: Schema_Number.check(Schema_isFinite()),
    PoolName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "DedicatedIp" }),
);

export type DedicatedIp = typeof DedicatedIp.Type;

export const DomainDeliverabilityTrackingOption =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Domain: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      SubscriptionStartDate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      InboxPlacementTrackingOption: Schema_optionalKey(
        optionalRestJsonMember(InboxPlacementTrackingOption),
      ),
    }).annotate({ identifier: "DomainDeliverabilityTrackingOption" }),
  );

export type DomainDeliverabilityTrackingOption =
  typeof DomainDeliverabilityTrackingOption.Type;

export const OverallVolume = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    VolumeStatistics: Schema_optionalKey(
      optionalRestJsonMember(VolumeStatistics),
    ),
    ReadRatePercent: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    DomainIspPlacements: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(DomainIspPlacement)),
    ),
  }).annotate({ identifier: "OverallVolume" }),
);

export type OverallVolume = typeof OverallVolume.Type;

export const DailyVolume = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StartDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    VolumeStatistics: Schema_optionalKey(
      optionalRestJsonMember(VolumeStatistics),
    ),
    DomainIspPlacements: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(DomainIspPlacement)),
    ),
  }).annotate({ identifier: "DailyVolume" }),
);

export type DailyVolume = typeof DailyVolume.Type;

export const MailFromAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MailFromDomain: Schema_String,
    MailFromDomainStatus: MailFromDomainStatus,
    BehaviorOnMxFailure: BehaviorOnMxFailure,
  }).annotate({ identifier: "MailFromAttributes" }),
);

export type MailFromAttributes = typeof MailFromAttributes.Type;

export const Body = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Text: Schema_optionalKey(optionalRestJsonMember(Content)),
    Html: Schema_optionalKey(optionalRestJsonMember(Content)),
  }).annotate({ identifier: "Body" }),
);

export type Body = typeof Body.Type;

export const CloudWatchDimensionConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DimensionName: Schema_String,
      DimensionValueSource: DimensionValueSource,
      DefaultDimensionValue: Schema_String,
    }).annotate({ identifier: "CloudWatchDimensionConfiguration" }),
  );

export type CloudWatchDimensionConfiguration =
  typeof CloudWatchDimensionConfiguration.Type;

export const ListDeliverabilityTestReportsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DeliverabilityTestReports: Schema_Array(DeliverabilityTestReport),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListDeliverabilityTestReportsResponseContent =
  typeof ListDeliverabilityTestReportsResponseContent.Type;

export const ListEmailIdentitiesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EmailIdentities: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(IdentityInfo)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListEmailIdentitiesResponseContent =
  typeof ListEmailIdentitiesResponseContent.Type;

export const GetDeliverabilityTestReportResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DeliverabilityTestReport: DeliverabilityTestReport,
      OverallPlacement: PlacementStatistics,
      IspPlacements: Schema_Array(IspPlacement),
      Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    }),
  );

export type GetDeliverabilityTestReportResponseContent =
  typeof GetDeliverabilityTestReportResponseContent.Type;

export const CreateConfigurationSetRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ConfigurationSetName: Schema_String,
      TrackingOptions: Schema_optionalKey(
        optionalRestJsonMember(TrackingOptions),
      ),
      DeliveryOptions: Schema_optionalKey(
        optionalRestJsonMember(DeliveryOptions),
      ),
      ReputationOptions: Schema_optionalKey(
        optionalRestJsonMember(ReputationOptions),
      ),
      SendingOptions: Schema_optionalKey(
        optionalRestJsonMember(SendingOptions),
      ),
      Tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    }),
);

export type CreateConfigurationSetRequest =
  typeof CreateConfigurationSetRequest.Type;

export const GetConfigurationSetResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ConfigurationSetName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      TrackingOptions: Schema_optionalKey(
        optionalRestJsonMember(TrackingOptions),
      ),
      DeliveryOptions: Schema_optionalKey(
        optionalRestJsonMember(DeliveryOptions),
      ),
      ReputationOptions: Schema_optionalKey(
        optionalRestJsonMember(ReputationOptions),
      ),
      SendingOptions: Schema_optionalKey(
        optionalRestJsonMember(SendingOptions),
      ),
      Tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    }),
  );

export type GetConfigurationSetResponseContent =
  typeof GetConfigurationSetResponseContent.Type;

export const CreateEmailIdentityResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      IdentityType: Schema_optionalKey(optionalRestJsonMember(IdentityType)),
      VerifiedForSendingStatus: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      DkimAttributes: Schema_optionalKey(
        optionalRestJsonMember(DkimAttributes),
      ),
    }),
  );

export type CreateEmailIdentityResponseContent =
  typeof CreateEmailIdentityResponseContent.Type;

export const GetBlacklistReportsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      BlacklistReport: BlacklistReport,
    }),
  );

export type GetBlacklistReportsResponseContent =
  typeof GetBlacklistReportsResponseContent.Type;

export const GetDedicatedIpResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DedicatedIp: Schema_optionalKey(optionalRestJsonMember(DedicatedIp)),
    }),
);

export type GetDedicatedIpResponseContent =
  typeof GetDedicatedIpResponseContent.Type;

export const GetDedicatedIpsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DedicatedIps: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(DedicatedIp)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type GetDedicatedIpsResponseContent =
  typeof GetDedicatedIpsResponseContent.Type;

export const GetDeliverabilityDashboardOptionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DashboardEnabled: Schema_Boolean.annotate({ default: false }),
      SubscriptionExpiryDate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      AccountStatus: Schema_optionalKey(
        optionalRestJsonMember(DeliverabilityDashboardAccountStatus),
      ),
      ActiveSubscribedDomains: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(DomainDeliverabilityTrackingOption),
        ),
      ),
      PendingExpirationSubscribedDomains: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(DomainDeliverabilityTrackingOption),
        ),
      ),
    }),
  );

export type GetDeliverabilityDashboardOptionsResponseContent =
  typeof GetDeliverabilityDashboardOptionsResponseContent.Type;

export const PutDeliverabilityDashboardOptionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DashboardEnabled: Schema_Boolean.annotate({ default: false }),
      SubscribedDomains: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(DomainDeliverabilityTrackingOption),
        ),
      ),
    }),
  );

export type PutDeliverabilityDashboardOptionRequest =
  typeof PutDeliverabilityDashboardOptionRequest.Type;

export const GetDomainStatisticsReportResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      OverallVolume: OverallVolume,
      DailyVolumes: Schema_Array(DailyVolume),
    }),
  );

export type GetDomainStatisticsReportResponseContent =
  typeof GetDomainStatisticsReportResponseContent.Type;

export const GetEmailIdentityResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      IdentityType: Schema_optionalKey(optionalRestJsonMember(IdentityType)),
      FeedbackForwardingStatus: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      VerifiedForSendingStatus: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      DkimAttributes: Schema_optionalKey(
        optionalRestJsonMember(DkimAttributes),
      ),
      MailFromAttributes: Schema_optionalKey(
        optionalRestJsonMember(MailFromAttributes),
      ),
      Tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    }),
);

export type GetEmailIdentityResponseContent =
  typeof GetEmailIdentityResponseContent.Type;

export const Message = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Subject: Content,
    Body: Body,
  }).annotate({ identifier: "Message" }),
);

export type Message = typeof Message.Type;

export const CloudWatchDestination = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DimensionConfigurations: Schema_Array(CloudWatchDimensionConfiguration),
  }).annotate({ identifier: "CloudWatchDestination" }),
);

export type CloudWatchDestination = typeof CloudWatchDestination.Type;

export const EmailContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Simple: Schema_optionalKey(optionalRestJsonMember(Message)),
    Raw: Schema_optionalKey(optionalRestJsonMember(RawMessage)),
    Template: Schema_optionalKey(optionalRestJsonMember(Template)),
  }).annotate({ identifier: "EmailContent" }),
);

export type EmailContent = typeof EmailContent.Type;

export const EventDestinationDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Enabled: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    MatchingEventTypes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(EventType)),
    ),
    KinesisFirehoseDestination: Schema_optionalKey(
      optionalRestJsonMember(KinesisFirehoseDestination),
    ),
    CloudWatchDestination: Schema_optionalKey(
      optionalRestJsonMember(CloudWatchDestination),
    ),
    SnsDestination: Schema_optionalKey(optionalRestJsonMember(SnsDestination)),
    PinpointDestination: Schema_optionalKey(
      optionalRestJsonMember(PinpointDestination),
    ),
  }).annotate({ identifier: "EventDestinationDefinition" }),
);

export type EventDestinationDefinition = typeof EventDestinationDefinition.Type;

export const EventDestination = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String,
    Enabled: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    MatchingEventTypes: Schema_Array(EventType),
    KinesisFirehoseDestination: Schema_optionalKey(
      optionalRestJsonMember(KinesisFirehoseDestination),
    ),
    CloudWatchDestination: Schema_optionalKey(
      optionalRestJsonMember(CloudWatchDestination),
    ),
    SnsDestination: Schema_optionalKey(optionalRestJsonMember(SnsDestination)),
    PinpointDestination: Schema_optionalKey(
      optionalRestJsonMember(PinpointDestination),
    ),
  }).annotate({ identifier: "EventDestination" }),
);

export type EventDestination = typeof EventDestination.Type;

export const CreateDeliverabilityTestReportRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ReportName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      FromEmailAddress: Schema_String,
      Content: EmailContent,
      Tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    }),
  );

export type CreateDeliverabilityTestReportRequest =
  typeof CreateDeliverabilityTestReportRequest.Type;

export const SendEmailRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FromEmailAddress: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Destination: Destination,
    ReplyToAddresses: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    FeedbackForwardingEmailAddress: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    Content: EmailContent,
    EmailTags: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(MessageTag)),
    ),
    ConfigurationSetName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }),
);

export type SendEmailRequest = typeof SendEmailRequest.Type;

export const CreateConfigurationSetEventDestinationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ConfigurationSetName: Schema_String,
      EventDestinationName: Schema_String,
      EventDestination: EventDestinationDefinition,
    }),
  );

export type CreateConfigurationSetEventDestinationRequest =
  typeof CreateConfigurationSetEventDestinationRequest.Type;

export const UpdateConfigurationSetEventDestinationRequest =
  CreateConfigurationSetEventDestinationRequest;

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
