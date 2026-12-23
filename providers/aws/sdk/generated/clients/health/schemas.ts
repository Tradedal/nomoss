// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  isGreaterThanOrEqualTo,
  isInt,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMaxProperties,
  isMinCodePoints,
  isMinLength,
  isMinProperties,
  isPattern,
  isPropertyNames,
  Literal,
  Never,
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Struct,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[a-z]+(-[a-z]+)?)?:health:[^:]*:[^:]*:event(?:\\/[\\w-]+){3}$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9=/+_.-]{4,10000}$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\S+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^.{2,256}$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9 _.:\\/=+\\-@]{1,127}$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9 _.:/=+\\-@]{1,127}$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^.{0,1600}$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^.{0,1224}$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[^:/]{3,100}$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[^:/]{2,30}$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[^:/]{2,25}$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z]{2,4}-[0-9a-z\\-]{4,16}$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_\\-]{3,100}$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^.{0,127}$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^.{0,255}$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9 _.:\\/=+\\-@]{0,255}$", "u")),
);

export const InvalidPaginationToken = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(Schema_String),
  }),
);

export type InvalidPaginationToken = typeof InvalidPaginationToken.Type;

export const UnsupportedLocale = InvalidPaginationToken;

export type UnsupportedLocale = typeof UnsupportedLocale.Type;

export const Unit = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Never),
);

export type Unit = typeof Unit.Type;

export const DescribeHealthServiceStatusForOrganizationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      healthServiceAccessStatusForOrganization: optionalKey(Schema_String),
    }),
  );

export type DescribeHealthServiceStatusForOrganizationResponse =
  typeof DescribeHealthServiceStatusForOrganizationResponse.Type;

export const ConcurrentModificationException = InvalidPaginationToken;

export type ConcurrentModificationException =
  typeof ConcurrentModificationException.Type;

export const EventArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1600),
    schemaPattern.annotate({ identifier: "eventArn" }),
  ),
);

export type EventArn = typeof EventArn.Type;

export const NextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(4),
    isMaxCodePoints(10000),
    schemaPattern_2.annotate({ identifier: "nextToken" }),
  ),
);

export type NextToken = typeof NextToken.Type;

export const AccountId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(12),
    schemaPattern_3.annotate({ identifier: "accountId" }),
  ),
);

export type AccountId = typeof AccountId.Type;

export const EventScopeCode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PUBLIC"),
    Literal("ACCOUNT_SPECIFIC"),
    Literal("NONE"),
  ]).annotate({ identifier: "eventScopeCode" }),
);

export type EventScopeCode = typeof EventScopeCode.Type;

export const Locale = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(2),
    isMaxCodePoints(256),
    schemaPattern_4.annotate({ identifier: "locale" }),
  ),
);

export type Locale = typeof Locale.Type;

export const EventAggregateField = /* @__PURE__ */ initializeSchema(() =>
  Literal("eventTypeCategory").annotate({ identifier: "eventAggregateField" }),
);

export type EventAggregateField = typeof EventAggregateField.Type;

export const EventAggregate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    aggregateValue: optionalKey(Schema_String),
    count: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
  }).annotate({ identifier: "EventAggregate" }),
);

export type EventAggregate = typeof EventAggregate.Type;

export const TagsOnboardingStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ENABLED"), Literal("DISABLED")]).annotate({
    identifier: "TagsOnboardingStatus",
  }),
);

export type TagsOnboardingStatus = typeof TagsOnboardingStatus.Type;

export const TagsOnboardingStatusForOrganization =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("ENABLED"), Literal("DISABLED")]).annotate({
      identifier: "TagsOnboardingStatusForOrganization",
    }),
  );

export type TagsOnboardingStatusForOrganization =
  typeof TagsOnboardingStatusForOrganization.Type;

export const ResourceTagKey2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(127),
    schemaPattern_5.annotate({ identifier: "ResourceTagKey2" }),
  ),
);

export type ResourceTagKey2 = typeof ResourceTagKey2.Type;

export const TagKeyStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("PENDING"), Literal("ACTIVE")]).annotate({
    identifier: "TagKeyStatus",
  }),
);

export type TagKeyStatus = typeof TagKeyStatus.Type;

export const OrganizationTagKey2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(127),
    schemaPattern_6.annotate({ identifier: "OrganizationTagKey2" }),
  ),
);

export type OrganizationTagKey2 = typeof OrganizationTagKey2.Type;

export const EntityArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1600),
    schemaPattern_7.annotate({ identifier: "entityArn" }),
  ),
);

export type EntityArn = typeof EntityArn.Type;

export const EntityValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1224),
    schemaPattern_8.annotate({ identifier: "entityValue" }),
  ),
);

export type EntityValue = typeof EntityValue.Type;

export const DateTimeRange = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    from: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    to: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "DateTimeRange" }),
);

export type DateTimeRange = typeof DateTimeRange.Type;

export const EntityStatusCode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("IMPAIRED"),
    Literal("UNIMPAIRED"),
    Literal("UNKNOWN"),
    Literal("PENDING"),
    Literal("RESOLVED"),
  ]).annotate({ identifier: "entityStatusCode" }),
);

export type EntityStatusCode = typeof EntityStatusCode.Type;

export const EntityStatuses = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
  ).check(
    isPropertyNames(
      Union([
        Literal("IMPAIRED"),
        Literal("UNIMPAIRED"),
        Literal("UNKNOWN"),
        Literal("PENDING"),
        Literal("RESOLVED"),
      ]),
    ).annotate({
      identifier: "entityStatuses",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type EntityStatuses = typeof EntityStatuses.Type;

export const EventActionability = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ACTION_REQUIRED"),
    Literal("ACTION_MAY_BE_REQUIRED"),
    Literal("INFORMATIONAL"),
  ]).annotate({ identifier: "EventActionability" }),
);

export type EventActionability = typeof EventActionability.Type;

export const EventType2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(3),
    isMaxCodePoints(100),
    schemaPattern_9.annotate({ identifier: "EventType2" }),
  ),
);

export type EventType2 = typeof EventType2.Type;

export const Service = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(2),
    isMaxCodePoints(30),
    schemaPattern_10.annotate({ identifier: "service" }),
  ),
);

export type Service = typeof Service.Type;

export const Region = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(2),
    isMaxCodePoints(25),
    schemaPattern_11.annotate({ identifier: "region" }),
  ),
);

export type Region = typeof Region.Type;

export const AvailabilityZone = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(6),
    isMaxCodePoints(18),
    schemaPattern_12.annotate({ identifier: "availabilityZone" }),
  ),
);

export type AvailabilityZone = typeof AvailabilityZone.Type;

export const EventTypeCategory = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("issue"),
    Literal("accountNotification"),
    Literal("scheduledChange"),
    Literal("investigation"),
  ]).annotate({ identifier: "eventTypeCategory" }),
);

export type EventTypeCategory = typeof EventTypeCategory.Type;

export const EventStatusCode = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("open"), Literal("closed"), Literal("upcoming")]).annotate({
    identifier: "eventStatusCode",
  }),
);

export type EventStatusCode = typeof EventStatusCode.Type;

export const EventPersona = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("OPERATIONS"),
    Literal("SECURITY"),
    Literal("BILLING"),
  ]).annotate({ identifier: "EventPersona" }),
);

export type EventPersona = typeof EventPersona.Type;

export const EventDescription = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    latestDescription: optionalKey(Schema_String),
  }).annotate({ identifier: "EventDescription" }),
);

export type EventDescription = typeof EventDescription.Type;

export const EventTypeCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(3),
    isMaxCodePoints(100),
    schemaPattern_13.annotate({ identifier: "eventTypeCode" }),
  ),
);

export type EventTypeCode = typeof EventTypeCode.Type;

export const EventTypeActionability = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ACTION_REQUIRED"),
    Literal("ACTION_MAY_BE_REQUIRED"),
    Literal("INFORMATIONAL"),
  ]).annotate({ identifier: "EventTypeActionability" }),
);

export type EventTypeActionability = typeof EventTypeActionability.Type;

export const EventTypePersona = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("OPERATIONS"),
    Literal("SECURITY"),
    Literal("BILLING"),
  ]).annotate({ identifier: "EventTypePersona" }),
);

export type EventTypePersona = typeof EventTypePersona.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(127),
    schemaPattern_14.annotate({ identifier: "tagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(255),
    schemaPattern_15.annotate({ identifier: "tagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const AccountTagType = /* @__PURE__ */ initializeSchema(() =>
  Literal("ACCOUNT_RESOURCE_TAG").annotate({ identifier: "AccountTagType" }),
);

export type AccountTagType = typeof AccountTagType.Type;

export const OrganizationTagType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ORGANIZATION_RESOURCE_TAG"),
    Literal("ORGANIZATION_ACCOUNT_TAG"),
  ]).annotate({ identifier: "OrganizationTagType" }),
);

export type OrganizationTagType = typeof OrganizationTagType.Type;

export const TagFilterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(255),
    schemaPattern_16.annotate({ identifier: "TagFilterValue" }),
  ),
);

export type TagFilterValue = typeof TagFilterValue.Type;

export const AccountTagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(255),
    schemaPattern_16.annotate({ identifier: "AccountTagValue" }),
  ),
);

export type AccountTagValue = typeof AccountTagValue.Type;

export const ResourceTagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(255),
    schemaPattern_16.annotate({ identifier: "ResourceTagValue" }),
  ),
);

export type ResourceTagValue = typeof ResourceTagValue.Type;

export const EntityMetadataValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1024).annotate({ identifier: "entityMetadataValue" }),
  ),
);

export type EntityMetadataValue = typeof EntityMetadataValue.Type;

export const MetadataValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(32766).annotate({ identifier: "metadataValue" }),
  ),
);

export type MetadataValue = typeof MetadataValue.Type;

export const EventDetailsErrorItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    eventArn: optionalKey(EventArn),
    errorName: optionalKey(Schema_String),
    errorMessage: optionalKey(Schema_String),
  }).annotate({ identifier: "EventDetailsErrorItem" }),
);

export type EventDetailsErrorItem = typeof EventDetailsErrorItem.Type;

export const DescribeTagsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nextToken: optionalKey(NextToken),
    maxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type DescribeTagsRequest = typeof DescribeTagsRequest.Type;

export const EventAccountFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    eventArn: EventArn,
    awsAccountId: optionalKey(AccountId),
  }).annotate({ identifier: "EventAccountFilter" }),
);

export type EventAccountFilter = typeof EventAccountFilter.Type;

export const OrganizationAffectedEntitiesErrorItem =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      awsAccountId: optionalKey(AccountId),
      eventArn: optionalKey(EventArn),
      errorName: optionalKey(Schema_String),
      errorMessage: optionalKey(Schema_String),
    }).annotate({ identifier: "OrganizationAffectedEntitiesErrorItem" }),
  );

export type OrganizationAffectedEntitiesErrorItem =
  typeof OrganizationAffectedEntitiesErrorItem.Type;

export const OrganizationEventDetailsErrorItem =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      awsAccountId: optionalKey(AccountId),
      eventArn: optionalKey(EventArn),
      errorName: optionalKey(Schema_String),
      errorMessage: optionalKey(Schema_String),
    }).annotate({ identifier: "OrganizationEventDetailsErrorItem" }),
  );

export type OrganizationEventDetailsErrorItem =
  typeof OrganizationEventDetailsErrorItem.Type;

export const DescribeEventDetailsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      eventArns: Schema_Array(EventArn).check(isMinLength(1), isMaxLength(10)),
      locale: optionalKey(Locale),
    }),
);

export type DescribeEventDetailsRequest =
  typeof DescribeEventDetailsRequest.Type;

export const DescribeEventAggregatesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      eventAggregates: optionalKey(Schema_Array(EventAggregate)),
      nextToken: optionalKey(NextToken),
    }),
);

export type DescribeEventAggregatesResponse =
  typeof DescribeEventAggregatesResponse.Type;

export const DescribeTagsOnboardingStatusResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      status: optionalKey(TagsOnboardingStatus),
    }),
  );

export type DescribeTagsOnboardingStatusResponse =
  typeof DescribeTagsOnboardingStatusResponse.Type;

export const DescribeTagsOnboardingStatusForOrganizationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      status: optionalKey(TagsOnboardingStatusForOrganization),
    }),
  );

export type DescribeTagsOnboardingStatusForOrganizationResponse =
  typeof DescribeTagsOnboardingStatusForOrganizationResponse.Type;

export const ConfigureTagsTagKey = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    key: ResourceTagKey2,
    enabledForEventBridge: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
  }).annotate({ identifier: "ConfigureTagsTagKey" }),
);

export type ConfigureTagsTagKey = typeof ConfigureTagsTagKey.Type;

export const ResourceTagKey = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    key: optionalKey(ResourceTagKey2),
    enabledForEventBridge: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    status: optionalKey(TagKeyStatus),
  }).annotate({ identifier: "ResourceTagKey" }),
);

export type ResourceTagKey = typeof ResourceTagKey.Type;

export const TagKeyForOrganization = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    key: OrganizationTagKey2,
    enabledForEventBridge: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
  }).annotate({ identifier: "TagKeyForOrganization" }),
);

export type TagKeyForOrganization = typeof TagKeyForOrganization.Type;

export const OrganizationTagKey = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    key: optionalKey(OrganizationTagKey2),
    enabledForEventBridge: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    status: optionalKey(TagKeyStatus),
  }).annotate({ identifier: "OrganizationTagKey" }),
);

export type OrganizationTagKey = typeof OrganizationTagKey.Type;

export const EntityAggregate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    eventArn: optionalKey(EventArn),
    count: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    statuses: optionalKey(EntityStatuses),
  }).annotate({ identifier: "EntityAggregate" }),
);

export type EntityAggregate = typeof EntityAggregate.Type;

export const AccountEntityAggregate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accountId: optionalKey(EventArn),
    count: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    statuses: optionalKey(EntityStatuses),
  }).annotate({ identifier: "AccountEntityAggregate" }),
);

export type AccountEntityAggregate = typeof AccountEntityAggregate.Type;

export const ServiceLifecycleFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    service: optionalKey(Service),
  }).annotate({ identifier: "ServiceLifecycleFilter" }),
);

export type ServiceLifecycleFilter = typeof ServiceLifecycleFilter.Type;

export const LifecycleEvent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    lifecycleEventType: optionalKey(Schema_String),
    date: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    regions: optionalKey(
      Schema_Array(Region).check(isMinLength(1), isMaxLength(10)),
    ),
    impactRisks: optionalKey(Schema_Array(Schema_String)),
    description: optionalKey(Schema_String),
  }).annotate({ identifier: "LifecycleEvent" }),
);

export type LifecycleEvent = typeof LifecycleEvent.Type;

export const Event = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(EventArn),
    service: optionalKey(Service),
    eventTypeCode: optionalKey(EventTypeCode),
    eventTypeCategory: optionalKey(EventTypeCategory),
    region: optionalKey(Region),
    availabilityZone: optionalKey(AvailabilityZone),
    startTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    endTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    lastUpdatedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    statusCode: optionalKey(EventStatusCode),
    eventScopeCode: optionalKey(EventScopeCode),
    actionability: optionalKey(EventActionability),
    personas: optionalKey(
      Schema_Array(EventPersona).check(isMinLength(1), isMaxLength(3)),
    ),
  }).annotate({ identifier: "Event" }),
);

export type Event = typeof Event.Type;

export const OrganizationEvent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(EventArn),
    service: optionalKey(Service),
    eventTypeCode: optionalKey(EventTypeCode),
    eventTypeCategory: optionalKey(EventTypeCategory),
    eventScopeCode: optionalKey(EventScopeCode),
    region: optionalKey(Region),
    startTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    endTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    lastUpdatedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    statusCode: optionalKey(EventStatusCode),
    actionability: optionalKey(EventActionability),
    personas: optionalKey(
      Schema_Array(EventPersona).check(isMinLength(1), isMaxLength(3)),
    ),
  }).annotate({ identifier: "OrganizationEvent" }),
);

export type OrganizationEvent = typeof OrganizationEvent.Type;

export const EventTypeFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    eventTypeCodes: optionalKey(
      Schema_Array(EventTypeCode).check(isMinLength(1), isMaxLength(10)),
    ),
    services: optionalKey(
      Schema_Array(Service).check(isMinLength(1), isMaxLength(10)),
    ),
    eventTypeCategories: optionalKey(
      Schema_Array(EventTypeCategory).check(isMinLength(1), isMaxLength(10)),
    ),
    actionabilities: optionalKey(
      Schema_Array(EventTypeActionability).check(
        isMinLength(1),
        isMaxLength(3),
      ),
    ),
    personas: optionalKey(
      Schema_Array(EventTypePersona).check(isMinLength(1), isMaxLength(3)),
    ),
  }).annotate({ identifier: "EventTypeFilter" }),
);

export type EventTypeFilter = typeof EventTypeFilter.Type;

export const EventType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    service: optionalKey(Service),
    code: optionalKey(EventTypeCode),
    category: optionalKey(EventTypeCategory),
    actionability: optionalKey(EventTypeActionability),
    personas: optionalKey(
      Schema_Array(EventTypePersona).check(isMinLength(1), isMaxLength(3)),
    ),
  }).annotate({ identifier: "EventType" }),
);

export type EventType = typeof EventType.Type;

export const AccountTag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    key: optionalKey(TagKey),
    value: optionalKey(TagValue),
    type: optionalKey(AccountTagType),
  }).annotate({ identifier: "AccountTag" }),
);

export type AccountTag = typeof AccountTag.Type;

export const DescribeTagsForOrganizationFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      tagTypes: optionalKey(
        Schema_Array(OrganizationTagType).check(isMinLength(1), isMaxLength(2)),
      ),
    }).annotate({ identifier: "DescribeTagsForOrganizationFilter" }),
  );

export type DescribeTagsForOrganizationFilter =
  typeof DescribeTagsForOrganizationFilter.Type;

export const OrganizationTag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    key: optionalKey(TagKey),
    value: optionalKey(TagValue),
    type: optionalKey(OrganizationTagType),
  }).annotate({ identifier: "OrganizationTag" }),
);

export type OrganizationTag = typeof OrganizationTag.Type;

export const AffectedAccountsForOrganizationTagFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      Schema_Array(TagFilterValue).check(isMinLength(1), isMaxLength(50)),
    ).check(
      isMinProperties(0).annotate({
        expected: "a value with at least 0 entries",
      }),
      isMaxProperties(10).annotate({
        expected: "a value with at most 10 entries",
      }),
      isPropertyNames(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(127),
          schemaPattern_5,
        ),
      ).annotate({
        identifier: "AffectedAccountsForOrganizationTagFilter",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type AffectedAccountsForOrganizationTagFilter =
  typeof AffectedAccountsForOrganizationTagFilter.Type;

export const DescribeAffectedEntitiesTagFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      Schema_Array(TagFilterValue).check(isMinLength(1), isMaxLength(50)),
    ).check(
      isMinProperties(0).annotate({
        expected: "a value with at least 0 entries",
      }),
      isMaxProperties(10).annotate({
        expected: "a value with at most 10 entries",
      }),
      isPropertyNames(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(127),
          schemaPattern_5,
        ),
      ).annotate({
        identifier: "DescribeAffectedEntitiesTagFilter",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type DescribeAffectedEntitiesTagFilter =
  typeof DescribeAffectedEntitiesTagFilter.Type;

export const AffectedEntitiesForOrganizationTagFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      Schema_Array(TagFilterValue).check(isMinLength(1), isMaxLength(50)),
    ).check(
      isMinProperties(0).annotate({
        expected: "a value with at least 0 entries",
      }),
      isMaxProperties(10).annotate({
        expected: "a value with at most 10 entries",
      }),
      isPropertyNames(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(127),
          schemaPattern_5,
        ),
      ).annotate({
        identifier: "AffectedEntitiesForOrganizationTagFilter",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type AffectedEntitiesForOrganizationTagFilter =
  typeof AffectedEntitiesForOrganizationTagFilter.Type;

export const DescribeEntityAggregatesTagFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      Schema_Array(TagFilterValue).check(isMinLength(1), isMaxLength(50)),
    ).check(
      isMinProperties(0).annotate({
        expected: "a value with at least 0 entries",
      }),
      isMaxProperties(10).annotate({
        expected: "a value with at most 10 entries",
      }),
      isPropertyNames(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(127),
          schemaPattern_5,
        ),
      ).annotate({
        identifier: "DescribeEntityAggregatesTagFilter",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type DescribeEntityAggregatesTagFilter =
  typeof DescribeEntityAggregatesTagFilter.Type;

export const OrganizationEntityAggregateTagFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      Schema_Array(TagFilterValue).check(isMinLength(1), isMaxLength(50)),
    ).check(
      isMinProperties(0).annotate({
        expected: "a value with at least 0 entries",
      }),
      isMaxProperties(10).annotate({
        expected: "a value with at most 10 entries",
      }),
      isPropertyNames(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(127),
          schemaPattern_5,
        ),
      ).annotate({
        identifier: "OrganizationEntityAggregateTagFilter",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type OrganizationEntityAggregateTagFilter =
  typeof OrganizationEntityAggregateTagFilter.Type;

export const DescribeEventsTagFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Array(TagFilterValue).check(isMinLength(1), isMaxLength(50)),
  ).check(
    isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    isMaxProperties(10).annotate({
      expected: "a value with at most 10 entries",
    }),
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(127),
        schemaPattern_5,
      ),
    ).annotate({
      identifier: "DescribeEventsTagFilter",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type DescribeEventsTagFilter = typeof DescribeEventsTagFilter.Type;

export const OrganizationEventTagFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Array(TagFilterValue).check(isMinLength(1), isMaxLength(50)),
  ).check(
    isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    isMaxProperties(10).annotate({
      expected: "a value with at most 10 entries",
    }),
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(127),
        schemaPattern_5,
      ),
    ).annotate({
      identifier: "OrganizationEventTagFilter",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type OrganizationEventTagFilter = typeof OrganizationEventTagFilter.Type;

export const AccountTagSet = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, AccountTagValue).check(
    isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    isMaxProperties(10).annotate({
      expected: "a value with at most 10 entries",
    }),
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(127),
        schemaPattern_5,
      ),
    ).annotate({
      identifier: "AccountTagSet",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type AccountTagSet = typeof AccountTagSet.Type;

export const ResourceTagSet = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, ResourceTagValue).check(
    isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    isMaxProperties(10).annotate({
      expected: "a value with at most 10 entries",
    }),
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(127),
        schemaPattern_5,
      ),
    ).annotate({
      identifier: "ResourceTagSet",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ResourceTagSet = typeof ResourceTagSet.Type;

export const EntityMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, EntityMetadataValue).check(
    isPropertyNames(
      Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
    ).annotate({
      identifier: "entityMetadata",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type EntityMetadata = typeof EntityMetadata.Type;

export const EventMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, MetadataValue).check(
    isPropertyNames(
      Schema_String.check(isMinCodePoints(0), isMaxCodePoints(32766)),
    ).annotate({
      identifier: "eventMetadata",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type EventMetadata = typeof EventMetadata.Type;

export const DescribeEventDetailsForOrganizationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      organizationEventDetailFilters: Schema_Array(EventAccountFilter).check(
        isMinLength(1),
        isMaxLength(10),
      ),
      locale: optionalKey(Locale),
    }),
  );

export type DescribeEventDetailsForOrganizationRequest =
  typeof DescribeEventDetailsForOrganizationRequest.Type;

export const ConfigureTagsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    tagKeys: Schema_Array(ConfigureTagsTagKey).check(
      isMinLength(1),
      isMaxLength(10),
    ),
  }),
);

export type ConfigureTagsRequest = typeof ConfigureTagsRequest.Type;

export const ConfigureTagsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    configuredTagKeys: optionalKey(
      Schema_Array(ResourceTagKey).check(isMinLength(1), isMaxLength(10)),
    ),
  }),
);

export type ConfigureTagsResponse = typeof ConfigureTagsResponse.Type;

export const DescribeTagKeysResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    keys: optionalKey(Schema_Array(ResourceTagKey)),
  }),
);

export type DescribeTagKeysResponse = typeof DescribeTagKeysResponse.Type;

export const ConfigureTagsForOrganizationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      tagKeys: Schema_Array(TagKeyForOrganization).check(
        isMinLength(1),
        isMaxLength(10),
      ),
    }),
  );

export type ConfigureTagsForOrganizationRequest =
  typeof ConfigureTagsForOrganizationRequest.Type;

export const ConfigureTagsForOrganizationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      configuredTagKeys: optionalKey(
        Schema_Array(OrganizationTagKey).check(isMinLength(1), isMaxLength(10)),
      ),
    }),
  );

export type ConfigureTagsForOrganizationResponse =
  typeof ConfigureTagsForOrganizationResponse.Type;

export const DescribeTagKeysForOrganizationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      keys: optionalKey(Schema_Array(OrganizationTagKey)),
    }),
  );

export type DescribeTagKeysForOrganizationResponse =
  typeof DescribeTagKeysForOrganizationResponse.Type;

export const DescribeEntityAggregatesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      entityAggregates: optionalKey(Schema_Array(EntityAggregate)),
    }),
  );

export type DescribeEntityAggregatesResponse =
  typeof DescribeEntityAggregatesResponse.Type;

export const OrganizationEntityAggregate = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      eventArn: optionalKey(EventArn),
      count: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
      ),
      statuses: optionalKey(EntityStatuses),
      accounts: optionalKey(Schema_Array(AccountEntityAggregate)),
    }).annotate({ identifier: "OrganizationEntityAggregate" }),
);

export type OrganizationEntityAggregate =
  typeof OrganizationEntityAggregate.Type;

export const DescribeServiceLifecycleRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      filter: optionalKey(ServiceLifecycleFilter),
      nextToken: optionalKey(NextToken),
      maxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
    }),
);

export type DescribeServiceLifecycleRequest =
  typeof DescribeServiceLifecycleRequest.Type;

export const ServiceLifecycle = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    service: optionalKey(Service),
    version: optionalKey(Schema_String),
    title: optionalKey(Schema_String),
    recommendedVersion: optionalKey(Schema_String),
    lifecycleEvents: optionalKey(Schema_Array(LifecycleEvent)),
  }).annotate({ identifier: "ServiceLifecycle" }),
);

export type ServiceLifecycle = typeof ServiceLifecycle.Type;

export const DescribeEventsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    events: optionalKey(Schema_Array(Event)),
    nextToken: optionalKey(NextToken),
  }),
);

export type DescribeEventsResponse = typeof DescribeEventsResponse.Type;

export const DescribeEventsForOrganizationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      events: optionalKey(Schema_Array(OrganizationEvent)),
      nextToken: optionalKey(NextToken),
    }),
  );

export type DescribeEventsForOrganizationResponse =
  typeof DescribeEventsForOrganizationResponse.Type;

export const DescribeEventTypesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    filter: optionalKey(EventTypeFilter),
    locale: optionalKey(Locale),
    nextToken: optionalKey(NextToken),
    maxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(10).annotate({
          expected: "a value greater than or equal to 10",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type DescribeEventTypesRequest = typeof DescribeEventTypesRequest.Type;

export const DescribeEventTypesResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    eventTypes: optionalKey(Schema_Array(EventType)),
    nextToken: optionalKey(NextToken),
  }),
);

export type DescribeEventTypesResponse = typeof DescribeEventTypesResponse.Type;

export const DescribeTagsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    tags: optionalKey(Schema_Array(AccountTag)),
    nextToken: optionalKey(NextToken),
  }),
);

export type DescribeTagsResponse = typeof DescribeTagsResponse.Type;

export const DescribeTagsForOrganizationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      filter: optionalKey(DescribeTagsForOrganizationFilter),
      nextToken: optionalKey(NextToken),
      maxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }),
  );

export type DescribeTagsForOrganizationRequest =
  typeof DescribeTagsForOrganizationRequest.Type;

export const DescribeTagsForOrganizationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      tags: optionalKey(Schema_Array(OrganizationTag)),
      nextToken: optionalKey(NextToken),
    }),
  );

export type DescribeTagsForOrganizationResponse =
  typeof DescribeTagsForOrganizationResponse.Type;

export const AffectedAccountFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    eventArn: optionalKey(EventArn),
    tags: optionalKey(AffectedAccountsForOrganizationTagFilter),
  }).annotate({ identifier: "AffectedAccountFilter" }),
);

export type AffectedAccountFilter = typeof AffectedAccountFilter.Type;

export const EntityFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    eventArns: Schema_Array(EventArn).check(isMinLength(1), isMaxLength(10)),
    entityArns: optionalKey(
      Schema_Array(EntityArn).check(isMinLength(1), isMaxLength(99)),
    ),
    entityValues: optionalKey(
      Schema_Array(EntityValue).check(isMinLength(1), isMaxLength(99)),
    ),
    lastUpdatedTimes: optionalKey(
      Schema_Array(DateTimeRange).check(isMinLength(1), isMaxLength(10)),
    ),
    tags: optionalKey(DescribeAffectedEntitiesTagFilter),
    statusCodes: optionalKey(
      Schema_Array(EntityStatusCode).check(isMinLength(1), isMaxLength(5)),
    ),
  }).annotate({ identifier: "EntityFilter" }),
);

export type EntityFilter = typeof EntityFilter.Type;

export const EntityAccountFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    eventArn: EventArn,
    awsAccountId: optionalKey(AccountId),
    statusCodes: optionalKey(
      Schema_Array(EntityStatusCode).check(isMinLength(1), isMaxLength(5)),
    ),
    tags: optionalKey(AffectedEntitiesForOrganizationTagFilter),
  }).annotate({ identifier: "EntityAccountFilter" }),
);

export type EntityAccountFilter = typeof EntityAccountFilter.Type;

export const EntityAggregateFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    tags: optionalKey(DescribeEntityAggregatesTagFilter),
  }).annotate({ identifier: "EntityAggregateFilter" }),
);

export type EntityAggregateFilter = typeof EntityAggregateFilter.Type;

export const OrganizationEntityAggregateFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      tags: optionalKey(OrganizationEntityAggregateTagFilter),
    }).annotate({ identifier: "OrganizationEntityAggregateFilter" }),
  );

export type OrganizationEntityAggregateFilter =
  typeof OrganizationEntityAggregateFilter.Type;

export const EventFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    actionabilities: optionalKey(
      Schema_Array(EventActionability).check(isMinLength(1), isMaxLength(3)),
    ),
    eventArns: optionalKey(
      Schema_Array(EventArn).check(isMinLength(1), isMaxLength(10)),
    ),
    eventTypeCodes: optionalKey(
      Schema_Array(EventType2).check(isMinLength(1), isMaxLength(10)),
    ),
    services: optionalKey(
      Schema_Array(Service).check(isMinLength(1), isMaxLength(10)),
    ),
    regions: optionalKey(
      Schema_Array(Region).check(isMinLength(1), isMaxLength(10)),
    ),
    availabilityZones: optionalKey(Schema_Array(AvailabilityZone)),
    startTimes: optionalKey(
      Schema_Array(DateTimeRange).check(isMinLength(1), isMaxLength(10)),
    ),
    endTimes: optionalKey(
      Schema_Array(DateTimeRange).check(isMinLength(1), isMaxLength(10)),
    ),
    lastUpdatedTimes: optionalKey(
      Schema_Array(DateTimeRange).check(isMinLength(1), isMaxLength(10)),
    ),
    entityArns: optionalKey(
      Schema_Array(EntityArn).check(isMinLength(1), isMaxLength(99)),
    ),
    entityValues: optionalKey(
      Schema_Array(EntityValue).check(isMinLength(1), isMaxLength(99)),
    ),
    eventTypeCategories: optionalKey(
      Schema_Array(EventTypeCategory).check(isMinLength(1), isMaxLength(10)),
    ),
    tags: optionalKey(DescribeEventsTagFilter),
    eventStatusCodes: optionalKey(
      Schema_Array(EventStatusCode).check(isMinLength(1), isMaxLength(6)),
    ),
    personas: optionalKey(
      Schema_Array(EventPersona).check(isMinLength(1), isMaxLength(3)),
    ),
  }).annotate({ identifier: "EventFilter" }),
);

export type EventFilter = typeof EventFilter.Type;

export const OrganizationEventFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    actionabilities: optionalKey(
      Schema_Array(EventActionability).check(isMinLength(1), isMaxLength(3)),
    ),
    eventTypeCodes: optionalKey(
      Schema_Array(EventType2).check(isMinLength(1), isMaxLength(10)),
    ),
    awsAccountIds: optionalKey(
      Schema_Array(AccountId).check(isMinLength(1), isMaxLength(50)),
    ),
    services: optionalKey(
      Schema_Array(Service).check(isMinLength(1), isMaxLength(10)),
    ),
    regions: optionalKey(
      Schema_Array(Region).check(isMinLength(1), isMaxLength(10)),
    ),
    startTime: optionalKey(DateTimeRange),
    endTime: optionalKey(DateTimeRange),
    lastUpdatedTime: optionalKey(DateTimeRange),
    entityArns: optionalKey(
      Schema_Array(EntityArn).check(isMinLength(1), isMaxLength(99)),
    ),
    entityValues: optionalKey(
      Schema_Array(EntityValue).check(isMinLength(1), isMaxLength(99)),
    ),
    eventTypeCategories: optionalKey(
      Schema_Array(EventTypeCategory).check(isMinLength(1), isMaxLength(10)),
    ),
    eventStatusCodes: optionalKey(
      Schema_Array(EventStatusCode).check(isMinLength(1), isMaxLength(6)),
    ),
    personas: optionalKey(
      Schema_Array(EventPersona).check(isMinLength(1), isMaxLength(3)),
    ),
    tags: optionalKey(OrganizationEventTagFilter),
  }).annotate({ identifier: "OrganizationEventFilter" }),
);

export type OrganizationEventFilter = typeof OrganizationEventFilter.Type;

export const AccountEntity = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accountId: optionalKey(AccountId),
    accountTags: optionalKey(AccountTagSet),
  }).annotate({ identifier: "AccountEntity" }),
);

export type AccountEntity = typeof AccountEntity.Type;

export const AffectedEntity = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    entityArn: optionalKey(EntityArn),
    eventArn: optionalKey(EventArn),
    entityValue: optionalKey(EntityValue),
    entityUrl: optionalKey(Schema_String),
    awsAccountId: optionalKey(AccountId),
    lastUpdatedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    statusCode: optionalKey(EntityStatusCode),
    resourceTags: optionalKey(ResourceTagSet),
    accountTags: optionalKey(AccountTagSet),
    entityMetadata: optionalKey(EntityMetadata),
  }).annotate({ identifier: "AffectedEntity" }),
);

export type AffectedEntity = typeof AffectedEntity.Type;

export const EventDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    event: optionalKey(Event),
    eventDescription: optionalKey(EventDescription),
    eventMetadata: optionalKey(EventMetadata),
  }).annotate({ identifier: "EventDetails" }),
);

export type EventDetails = typeof EventDetails.Type;

export const OrganizationEventDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    awsAccountId: optionalKey(AccountId),
    event: optionalKey(Event),
    eventDescription: optionalKey(EventDescription),
    eventMetadata: optionalKey(EventMetadata),
  }).annotate({ identifier: "OrganizationEventDetails" }),
);

export type OrganizationEventDetails = typeof OrganizationEventDetails.Type;

export const DescribeEntityAggregatesForOrganizationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      organizationEntityAggregates: optionalKey(
        Schema_Array(OrganizationEntityAggregate),
      ),
    }),
  );

export type DescribeEntityAggregatesForOrganizationResponse =
  typeof DescribeEntityAggregatesForOrganizationResponse.Type;

export const DescribeServiceLifecycleResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      serviceLifecycles: optionalKey(Schema_Array(ServiceLifecycle)),
      nextToken: optionalKey(NextToken),
    }),
  );

export type DescribeServiceLifecycleResponse =
  typeof DescribeServiceLifecycleResponse.Type;

export const DescribeAffectedAccountsForOrganizationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      eventArn: EventArn,
      nextToken: optionalKey(NextToken),
      maxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(10).annotate({
            expected: "a value greater than or equal to 10",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      filter: optionalKey(AffectedAccountFilter),
    }),
  );

export type DescribeAffectedAccountsForOrganizationRequest =
  typeof DescribeAffectedAccountsForOrganizationRequest.Type;

export const DescribeAffectedEntitiesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      filter: EntityFilter,
      locale: optionalKey(Locale),
      nextToken: optionalKey(NextToken),
      maxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }),
);

export type DescribeAffectedEntitiesRequest =
  typeof DescribeAffectedEntitiesRequest.Type;

export const DescribeAffectedEntitiesForOrganizationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      organizationEntityFilters: optionalKey(
        Schema_Array(EventAccountFilter).check(isMinLength(1), isMaxLength(10)),
      ),
      locale: optionalKey(Locale),
      nextToken: optionalKey(NextToken),
      maxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      organizationEntityAccountFilters: optionalKey(
        Schema_Array(EntityAccountFilter).check(
          isMinLength(1),
          isMaxLength(10),
        ),
      ),
    }),
  );

export type DescribeAffectedEntitiesForOrganizationRequest =
  typeof DescribeAffectedEntitiesForOrganizationRequest.Type;

export const DescribeEntityAggregatesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      eventArns: optionalKey(
        Schema_Array(EventArn).check(isMinLength(1), isMaxLength(50)),
      ),
      filter: optionalKey(EntityAggregateFilter),
    }),
);

export type DescribeEntityAggregatesRequest =
  typeof DescribeEntityAggregatesRequest.Type;

export const DescribeEntityAggregatesForOrganizationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      eventArns: Schema_Array(EventArn).check(isMinLength(1), isMaxLength(25)),
      awsAccountIds: optionalKey(
        Schema_Array(AccountId).check(isMinLength(1), isMaxLength(25)),
      ),
      filter: optionalKey(OrganizationEntityAggregateFilter),
    }),
  );

export type DescribeEntityAggregatesForOrganizationRequest =
  typeof DescribeEntityAggregatesForOrganizationRequest.Type;

export const DescribeEventAggregatesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      filter: optionalKey(EventFilter),
      aggregateField: EventAggregateField,
      maxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(10).annotate({
            expected: "a value greater than or equal to 10",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      nextToken: optionalKey(NextToken),
    }),
);

export type DescribeEventAggregatesRequest =
  typeof DescribeEventAggregatesRequest.Type;

export const DescribeEventsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    filter: optionalKey(EventFilter),
    nextToken: optionalKey(NextToken),
    maxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    locale: optionalKey(Locale),
  }),
);

export type DescribeEventsRequest = typeof DescribeEventsRequest.Type;

export const DescribeEventsForOrganizationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      filter: optionalKey(OrganizationEventFilter),
      nextToken: optionalKey(NextToken),
      maxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      locale: optionalKey(Locale),
    }),
  );

export type DescribeEventsForOrganizationRequest =
  typeof DescribeEventsForOrganizationRequest.Type;

export const DescribeAffectedAccountsForOrganizationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      affectedAccounts: optionalKey(Schema_Array(AccountId)),
      affectedAccountEntities: optionalKey(Schema_Array(AccountEntity)),
      eventScopeCode: optionalKey(EventScopeCode),
      nextToken: optionalKey(NextToken),
    }),
  );

export type DescribeAffectedAccountsForOrganizationResponse =
  typeof DescribeAffectedAccountsForOrganizationResponse.Type;

export const DescribeAffectedEntitiesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      entities: optionalKey(Schema_Array(AffectedEntity)),
      nextToken: optionalKey(NextToken),
    }),
  );

export type DescribeAffectedEntitiesResponse =
  typeof DescribeAffectedEntitiesResponse.Type;

export const DescribeAffectedEntitiesForOrganizationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      entities: optionalKey(Schema_Array(AffectedEntity)),
      failedSet: optionalKey(
        Schema_Array(OrganizationAffectedEntitiesErrorItem),
      ),
      nextToken: optionalKey(NextToken),
    }),
  );

export type DescribeAffectedEntitiesForOrganizationResponse =
  typeof DescribeAffectedEntitiesForOrganizationResponse.Type;

export const DescribeEventDetailsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      successfulSet: optionalKey(Schema_Array(EventDetails)),
      failedSet: optionalKey(Schema_Array(EventDetailsErrorItem)),
    }),
);

export type DescribeEventDetailsResponse =
  typeof DescribeEventDetailsResponse.Type;

export const DescribeEventDetailsForOrganizationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      successfulSet: optionalKey(Schema_Array(OrganizationEventDetails)),
      failedSet: optionalKey(Schema_Array(OrganizationEventDetailsErrorItem)),
    }),
  );

export type DescribeEventDetailsForOrganizationResponse =
  typeof DescribeEventDetailsForOrganizationResponse.Type;
