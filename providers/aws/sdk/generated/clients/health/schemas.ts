// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isInt as Schema_isInt,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMaxProperties as Schema_isMaxProperties,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isMinProperties as Schema_isMinProperties,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Literal as Schema_Literal,
  Never as Schema_Never,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[a-z]+(-[a-z]+)?)?:health:[^:]*:[^:]*:event(?:\\/[\\w-]+){3}$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9=/+_.-]{4,10000}$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\S+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^.{2,256}$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^.{0,1600}$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^.{0,1224}$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^.{0,127}$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[^:/]{3,100}$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[^:/]{2,30}$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[^:/]{2,25}$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-z]{2,4}-[0-9a-z\\-]{4,16}$", "u"),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_\\-]{3,100}$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^.{0,255}$", "u")),
);

export const InvalidPaginationToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(Schema_String),
  }),
);

export type InvalidPaginationToken = typeof InvalidPaginationToken.Type;

export const UnsupportedLocale = InvalidPaginationToken;

export type UnsupportedLocale = typeof UnsupportedLocale.Type;

export const Unit = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Never),
);

export type Unit = typeof Unit.Type;

export const DescribeHealthServiceStatusForOrganizationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      healthServiceAccessStatusForOrganization:
        Schema_optionalKey(Schema_String),
    }),
  );

export type DescribeHealthServiceStatusForOrganizationResponse =
  typeof DescribeHealthServiceStatusForOrganizationResponse.Type;

export const ConcurrentModificationException = InvalidPaginationToken;

export type ConcurrentModificationException =
  typeof ConcurrentModificationException.Type;

export const EventArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1600),
    schemaPattern.annotate({ identifier: "eventArn" }),
  ),
);

export type EventArn = typeof EventArn.Type;

export const NextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(4),
    Schema_isMaxCodePoints(10000),
    schemaPattern_2.annotate({ identifier: "nextToken" }),
  ),
);

export type NextToken = typeof NextToken.Type;

export const AccountId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(12),
    schemaPattern_3.annotate({ identifier: "accountId" }),
  ),
);

export type AccountId = typeof AccountId.Type;

export const EventScopeCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PUBLIC"),
    Schema_Literal("ACCOUNT_SPECIFIC"),
    Schema_Literal("NONE"),
  ]).annotate({ identifier: "eventScopeCode" }),
);

export type EventScopeCode = typeof EventScopeCode.Type;

export const Locale = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(2),
    Schema_isMaxCodePoints(256),
    schemaPattern_4.annotate({ identifier: "locale" }),
  ),
);

export type Locale = typeof Locale.Type;

export const EventAggregateField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("eventTypeCategory").annotate({
    identifier: "eventAggregateField",
  }),
);

export type EventAggregateField = typeof EventAggregateField.Type;

export const EventAggregate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    aggregateValue: Schema_optionalKey(Schema_String),
    count: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
  }).annotate({ identifier: "EventAggregate" }),
);

export type EventAggregate = typeof EventAggregate.Type;

export const EntityArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1600),
    schemaPattern_5.annotate({ identifier: "entityArn" }),
  ),
);

export type EntityArn = typeof EntityArn.Type;

export const EntityValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1224),
    schemaPattern_6.annotate({ identifier: "entityValue" }),
  ),
);

export type EntityValue = typeof EntityValue.Type;

export const DateTimeRange = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    from: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    to: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "DateTimeRange" }),
);

export type DateTimeRange = typeof DateTimeRange.Type;

export const EntityStatusCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("IMPAIRED"),
    Schema_Literal("UNIMPAIRED"),
    Schema_Literal("UNKNOWN"),
    Schema_Literal("PENDING"),
    Schema_Literal("RESOLVED"),
  ]).annotate({ identifier: "entityStatusCode" }),
);

export type EntityStatusCode = typeof EntityStatusCode.Type;

export const EntityStatuses = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Number.annotate({ format: "int32", default: 0 }).check(
      Schema_isInt(),
    ),
  ).check(
    Schema_isPropertyNames(
      Schema_Union([
        Schema_Literal("IMPAIRED"),
        Schema_Literal("UNIMPAIRED"),
        Schema_Literal("UNKNOWN"),
        Schema_Literal("PENDING"),
        Schema_Literal("RESOLVED"),
      ]),
    ).annotate({
      identifier: "entityStatuses",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type EntityStatuses = typeof EntityStatuses.Type;

export const EventActionability = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ACTION_REQUIRED"),
    Schema_Literal("ACTION_MAY_BE_REQUIRED"),
    Schema_Literal("INFORMATIONAL"),
  ]).annotate({ identifier: "EventActionability" }),
);

export type EventActionability = typeof EventActionability.Type;

export const EventType2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(3),
    Schema_isMaxCodePoints(100),
    schemaPattern_8.annotate({ identifier: "EventType2" }),
  ),
);

export type EventType2 = typeof EventType2.Type;

export const Service = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(2),
    Schema_isMaxCodePoints(30),
    schemaPattern_9.annotate({ identifier: "service" }),
  ),
);

export type Service = typeof Service.Type;

export const Region = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(2),
    Schema_isMaxCodePoints(25),
    schemaPattern_10.annotate({ identifier: "region" }),
  ),
);

export type Region = typeof Region.Type;

export const AvailabilityZone = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(6),
    Schema_isMaxCodePoints(18),
    schemaPattern_11.annotate({ identifier: "availabilityZone" }),
  ),
);

export type AvailabilityZone = typeof AvailabilityZone.Type;

export const EventTypeCategory = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("issue"),
    Schema_Literal("accountNotification"),
    Schema_Literal("scheduledChange"),
    Schema_Literal("investigation"),
  ]).annotate({ identifier: "eventTypeCategory" }),
);

export type EventTypeCategory = typeof EventTypeCategory.Type;

export const EventStatusCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("open"),
    Schema_Literal("closed"),
    Schema_Literal("upcoming"),
  ]).annotate({ identifier: "eventStatusCode" }),
);

export type EventStatusCode = typeof EventStatusCode.Type;

export const EventPersona = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("OPERATIONS"),
    Schema_Literal("SECURITY"),
    Schema_Literal("BILLING"),
  ]).annotate({ identifier: "EventPersona" }),
);

export type EventPersona = typeof EventPersona.Type;

export const EventDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    latestDescription: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "EventDescription" }),
);

export type EventDescription = typeof EventDescription.Type;

export const EventTypeCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(3),
    Schema_isMaxCodePoints(100),
    schemaPattern_12.annotate({ identifier: "eventTypeCode" }),
  ),
);

export type EventTypeCode = typeof EventTypeCode.Type;

export const EventTypeActionability = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ACTION_REQUIRED"),
    Schema_Literal("ACTION_MAY_BE_REQUIRED"),
    Schema_Literal("INFORMATIONAL"),
  ]).annotate({ identifier: "EventTypeActionability" }),
);

export type EventTypeActionability = typeof EventTypeActionability.Type;

export const EventTypePersona = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("OPERATIONS"),
    Schema_Literal("SECURITY"),
    Schema_Literal("BILLING"),
  ]).annotate({ identifier: "EventTypePersona" }),
);

export type EventTypePersona = typeof EventTypePersona.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(255),
    schemaPattern_13.annotate({ identifier: "tagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const EntityMetadataValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1024).annotate({
      identifier: "entityMetadataValue",
    }),
  ),
);

export type EntityMetadataValue = typeof EntityMetadataValue.Type;

export const MetadataValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(32766).annotate({ identifier: "metadataValue" }),
  ),
);

export type MetadataValue = typeof MetadataValue.Type;

export const DescribeEntityAggregatesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      eventArns: Schema_optionalKey(
        Schema_Array(EventArn).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(50),
        ),
      ),
    }),
);

export type DescribeEntityAggregatesRequest =
  typeof DescribeEntityAggregatesRequest.Type;

export const EventDetailsErrorItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    eventArn: Schema_optionalKey(EventArn),
    errorName: Schema_optionalKey(Schema_String),
    errorMessage: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "EventDetailsErrorItem" }),
);

export type EventDetailsErrorItem = typeof EventDetailsErrorItem.Type;

export const DescribeAffectedAccountsForOrganizationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      eventArn: EventArn,
      nextToken: Schema_optionalKey(NextToken),
      maxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(10).annotate({
            expected: "a value greater than or equal to 10",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }),
  );

export type DescribeAffectedAccountsForOrganizationRequest =
  typeof DescribeAffectedAccountsForOrganizationRequest.Type;

export const DescribeEntityAggregatesForOrganizationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      eventArns: Schema_Array(EventArn).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(25),
      ),
      awsAccountIds: Schema_optionalKey(
        Schema_Array(AccountId).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(25),
        ),
      ),
    }),
  );

export type DescribeEntityAggregatesForOrganizationRequest =
  typeof DescribeEntityAggregatesForOrganizationRequest.Type;

export const EventAccountFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    eventArn: EventArn,
    awsAccountId: Schema_optionalKey(AccountId),
  }).annotate({ identifier: "EventAccountFilter" }),
);

export type EventAccountFilter = typeof EventAccountFilter.Type;

export const OrganizationAffectedEntitiesErrorItem =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      awsAccountId: Schema_optionalKey(AccountId),
      eventArn: Schema_optionalKey(EventArn),
      errorName: Schema_optionalKey(Schema_String),
      errorMessage: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "OrganizationAffectedEntitiesErrorItem" }),
  );

export type OrganizationAffectedEntitiesErrorItem =
  typeof OrganizationAffectedEntitiesErrorItem.Type;

export const OrganizationEventDetailsErrorItem =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      awsAccountId: Schema_optionalKey(AccountId),
      eventArn: Schema_optionalKey(EventArn),
      errorName: Schema_optionalKey(Schema_String),
      errorMessage: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "OrganizationEventDetailsErrorItem" }),
  );

export type OrganizationEventDetailsErrorItem =
  typeof OrganizationEventDetailsErrorItem.Type;

export const DescribeAffectedAccountsForOrganizationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      affectedAccounts: Schema_optionalKey(Schema_Array(AccountId)),
      eventScopeCode: Schema_optionalKey(EventScopeCode),
      nextToken: Schema_optionalKey(NextToken),
    }),
  );

export type DescribeAffectedAccountsForOrganizationResponse =
  typeof DescribeAffectedAccountsForOrganizationResponse.Type;

export const DescribeEventDetailsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      eventArns: Schema_Array(EventArn).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
      locale: Schema_optionalKey(Locale),
    }),
);

export type DescribeEventDetailsRequest =
  typeof DescribeEventDetailsRequest.Type;

export const DescribeEventAggregatesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      eventAggregates: Schema_optionalKey(Schema_Array(EventAggregate)),
      nextToken: Schema_optionalKey(NextToken),
    }),
);

export type DescribeEventAggregatesResponse =
  typeof DescribeEventAggregatesResponse.Type;

export const EntityAccountFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    eventArn: EventArn,
    awsAccountId: Schema_optionalKey(AccountId),
    statusCodes: Schema_optionalKey(
      Schema_Array(EntityStatusCode).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(5),
      ),
    ),
  }).annotate({ identifier: "EntityAccountFilter" }),
);

export type EntityAccountFilter = typeof EntityAccountFilter.Type;

export const EntityAggregate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    eventArn: Schema_optionalKey(EventArn),
    count: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    statuses: Schema_optionalKey(EntityStatuses),
  }).annotate({ identifier: "EntityAggregate" }),
);

export type EntityAggregate = typeof EntityAggregate.Type;

export const AccountEntityAggregate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountId: Schema_optionalKey(EventArn),
    count: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    statuses: Schema_optionalKey(EntityStatuses),
  }).annotate({ identifier: "AccountEntityAggregate" }),
);

export type AccountEntityAggregate = typeof AccountEntityAggregate.Type;

export const ServiceLifecycleFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    service: Schema_optionalKey(Service),
  }).annotate({ identifier: "ServiceLifecycleFilter" }),
);

export type ServiceLifecycleFilter = typeof ServiceLifecycleFilter.Type;

export const LifecycleEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    lifecycleEventType: Schema_optionalKey(Schema_String),
    date: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    regions: Schema_optionalKey(
      Schema_Array(Region).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
    ),
    impactRisks: Schema_optionalKey(Schema_Array(Schema_String)),
    description: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "LifecycleEvent" }),
);

export type LifecycleEvent = typeof LifecycleEvent.Type;

export const OrganizationEventFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    actionabilities: Schema_optionalKey(
      Schema_Array(EventActionability).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(3),
      ),
    ),
    eventTypeCodes: Schema_optionalKey(
      Schema_Array(EventType2).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
    ),
    awsAccountIds: Schema_optionalKey(
      Schema_Array(AccountId).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(50),
      ),
    ),
    services: Schema_optionalKey(
      Schema_Array(Service).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
    ),
    regions: Schema_optionalKey(
      Schema_Array(Region).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
    ),
    startTime: Schema_optionalKey(DateTimeRange),
    endTime: Schema_optionalKey(DateTimeRange),
    lastUpdatedTime: Schema_optionalKey(DateTimeRange),
    entityArns: Schema_optionalKey(
      Schema_Array(EntityArn).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(99),
      ),
    ),
    entityValues: Schema_optionalKey(
      Schema_Array(EntityValue).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(99),
      ),
    ),
    eventTypeCategories: Schema_optionalKey(
      Schema_Array(EventTypeCategory).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
    ),
    eventStatusCodes: Schema_optionalKey(
      Schema_Array(EventStatusCode).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(6),
      ),
    ),
    personas: Schema_optionalKey(
      Schema_Array(EventPersona).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(3),
      ),
    ),
  }).annotate({ identifier: "OrganizationEventFilter" }),
);

export type OrganizationEventFilter = typeof OrganizationEventFilter.Type;

export const Event = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(EventArn),
    service: Schema_optionalKey(Service),
    eventTypeCode: Schema_optionalKey(EventTypeCode),
    eventTypeCategory: Schema_optionalKey(EventTypeCategory),
    region: Schema_optionalKey(Region),
    availabilityZone: Schema_optionalKey(AvailabilityZone),
    startTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    endTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    lastUpdatedTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    statusCode: Schema_optionalKey(EventStatusCode),
    eventScopeCode: Schema_optionalKey(EventScopeCode),
    actionability: Schema_optionalKey(EventActionability),
    personas: Schema_optionalKey(
      Schema_Array(EventPersona).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(3),
      ),
    ),
  }).annotate({ identifier: "Event" }),
);

export type Event = typeof Event.Type;

export const OrganizationEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(EventArn),
    service: Schema_optionalKey(Service),
    eventTypeCode: Schema_optionalKey(EventTypeCode),
    eventTypeCategory: Schema_optionalKey(EventTypeCategory),
    eventScopeCode: Schema_optionalKey(EventScopeCode),
    region: Schema_optionalKey(Region),
    startTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    endTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    lastUpdatedTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    statusCode: Schema_optionalKey(EventStatusCode),
    actionability: Schema_optionalKey(EventActionability),
    personas: Schema_optionalKey(
      Schema_Array(EventPersona).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(3),
      ),
    ),
  }).annotate({ identifier: "OrganizationEvent" }),
);

export type OrganizationEvent = typeof OrganizationEvent.Type;

export const EventTypeFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    eventTypeCodes: Schema_optionalKey(
      Schema_Array(EventTypeCode).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
    ),
    services: Schema_optionalKey(
      Schema_Array(Service).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
    ),
    eventTypeCategories: Schema_optionalKey(
      Schema_Array(EventTypeCategory).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
    ),
    actionabilities: Schema_optionalKey(
      Schema_Array(EventTypeActionability).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(3),
      ),
    ),
    personas: Schema_optionalKey(
      Schema_Array(EventTypePersona).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(3),
      ),
    ),
  }).annotate({ identifier: "EventTypeFilter" }),
);

export type EventTypeFilter = typeof EventTypeFilter.Type;

export const EventType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    service: Schema_optionalKey(Service),
    code: Schema_optionalKey(EventTypeCode),
    category: Schema_optionalKey(EventTypeCategory),
    actionability: Schema_optionalKey(EventTypeActionability),
    personas: Schema_optionalKey(
      Schema_Array(EventTypePersona).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(3),
      ),
    ),
  }).annotate({ identifier: "EventType" }),
);

export type EventType = typeof EventType.Type;

export const TagSet = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, TagValue).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(127),
        schemaPattern_7,
      ),
    ).annotate({
      identifier: "tagSet",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagSet = typeof TagSet.Type;

export const EntityMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, EntityMetadataValue).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(1024),
      ),
    ).annotate({
      identifier: "entityMetadata",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type EntityMetadata = typeof EntityMetadata.Type;

export const EventMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, MetadataValue).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(32766),
      ),
    ).annotate({
      identifier: "eventMetadata",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type EventMetadata = typeof EventMetadata.Type;

export const DescribeEventDetailsForOrganizationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      organizationEventDetailFilters: Schema_Array(EventAccountFilter).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
      locale: Schema_optionalKey(Locale),
    }),
  );

export type DescribeEventDetailsForOrganizationRequest =
  typeof DescribeEventDetailsForOrganizationRequest.Type;

export const DescribeAffectedEntitiesForOrganizationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      organizationEntityFilters: Schema_optionalKey(
        Schema_Array(EventAccountFilter).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
      locale: Schema_optionalKey(Locale),
      nextToken: Schema_optionalKey(NextToken),
      maxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      organizationEntityAccountFilters: Schema_optionalKey(
        Schema_Array(EntityAccountFilter).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
    }),
  );

export type DescribeAffectedEntitiesForOrganizationRequest =
  typeof DescribeAffectedEntitiesForOrganizationRequest.Type;

export const DescribeEntityAggregatesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      entityAggregates: Schema_optionalKey(Schema_Array(EntityAggregate)),
    }),
  );

export type DescribeEntityAggregatesResponse =
  typeof DescribeEntityAggregatesResponse.Type;

export const OrganizationEntityAggregate = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      eventArn: Schema_optionalKey(EventArn),
      count: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
        ),
      ),
      statuses: Schema_optionalKey(EntityStatuses),
      accounts: Schema_optionalKey(Schema_Array(AccountEntityAggregate)),
    }).annotate({ identifier: "OrganizationEntityAggregate" }),
);

export type OrganizationEntityAggregate =
  typeof OrganizationEntityAggregate.Type;

export const DescribeServiceLifecycleRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      filter: Schema_optionalKey(ServiceLifecycleFilter),
      nextToken: Schema_optionalKey(NextToken),
      maxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
    }),
);

export type DescribeServiceLifecycleRequest =
  typeof DescribeServiceLifecycleRequest.Type;

export const ServiceLifecycle = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    service: Schema_optionalKey(Service),
    version: Schema_optionalKey(Schema_String),
    title: Schema_optionalKey(Schema_String),
    recommendedVersion: Schema_optionalKey(Schema_String),
    lifecycleEvents: Schema_optionalKey(Schema_Array(LifecycleEvent)),
  }).annotate({ identifier: "ServiceLifecycle" }),
);

export type ServiceLifecycle = typeof ServiceLifecycle.Type;

export const DescribeEventsForOrganizationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      filter: Schema_optionalKey(OrganizationEventFilter),
      nextToken: Schema_optionalKey(NextToken),
      maxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      locale: Schema_optionalKey(Locale),
    }),
  );

export type DescribeEventsForOrganizationRequest =
  typeof DescribeEventsForOrganizationRequest.Type;

export const DescribeEventsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    events: Schema_optionalKey(Schema_Array(Event)),
    nextToken: Schema_optionalKey(NextToken),
  }),
);

export type DescribeEventsResponse = typeof DescribeEventsResponse.Type;

export const DescribeEventsForOrganizationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      events: Schema_optionalKey(Schema_Array(OrganizationEvent)),
      nextToken: Schema_optionalKey(NextToken),
    }),
  );

export type DescribeEventsForOrganizationResponse =
  typeof DescribeEventsForOrganizationResponse.Type;

export const DescribeEventTypesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    filter: Schema_optionalKey(EventTypeFilter),
    locale: Schema_optionalKey(Locale),
    nextToken: Schema_optionalKey(NextToken),
    maxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(10).annotate({
          expected: "a value greater than or equal to 10",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type DescribeEventTypesRequest = typeof DescribeEventTypesRequest.Type;

export const DescribeEventTypesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    eventTypes: Schema_optionalKey(Schema_Array(EventType)),
    nextToken: Schema_optionalKey(NextToken),
  }),
);

export type DescribeEventTypesResponse = typeof DescribeEventTypesResponse.Type;

export const EntityFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    eventArns: Schema_Array(EventArn).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(10),
    ),
    entityArns: Schema_optionalKey(
      Schema_Array(EntityArn).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(99),
      ),
    ),
    entityValues: Schema_optionalKey(
      Schema_Array(EntityValue).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(99),
      ),
    ),
    lastUpdatedTimes: Schema_optionalKey(
      Schema_Array(DateTimeRange).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
    ),
    tags: Schema_optionalKey(
      Schema_Array(TagSet).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    ),
    statusCodes: Schema_optionalKey(
      Schema_Array(EntityStatusCode).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(5),
      ),
    ),
  }).annotate({ identifier: "EntityFilter" }),
);

export type EntityFilter = typeof EntityFilter.Type;

export const EventFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    actionabilities: Schema_optionalKey(
      Schema_Array(EventActionability).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(3),
      ),
    ),
    eventArns: Schema_optionalKey(
      Schema_Array(EventArn).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
    ),
    eventTypeCodes: Schema_optionalKey(
      Schema_Array(EventType2).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
    ),
    services: Schema_optionalKey(
      Schema_Array(Service).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
    ),
    regions: Schema_optionalKey(
      Schema_Array(Region).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
    ),
    availabilityZones: Schema_optionalKey(Schema_Array(AvailabilityZone)),
    startTimes: Schema_optionalKey(
      Schema_Array(DateTimeRange).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
    ),
    endTimes: Schema_optionalKey(
      Schema_Array(DateTimeRange).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
    ),
    lastUpdatedTimes: Schema_optionalKey(
      Schema_Array(DateTimeRange).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
    ),
    entityArns: Schema_optionalKey(
      Schema_Array(EntityArn).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(99),
      ),
    ),
    entityValues: Schema_optionalKey(
      Schema_Array(EntityValue).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(99),
      ),
    ),
    eventTypeCategories: Schema_optionalKey(
      Schema_Array(EventTypeCategory).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
    ),
    tags: Schema_optionalKey(
      Schema_Array(TagSet).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    ),
    eventStatusCodes: Schema_optionalKey(
      Schema_Array(EventStatusCode).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(6),
      ),
    ),
    personas: Schema_optionalKey(
      Schema_Array(EventPersona).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(3),
      ),
    ),
  }).annotate({ identifier: "EventFilter" }),
);

export type EventFilter = typeof EventFilter.Type;

export const AffectedEntity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    entityArn: Schema_optionalKey(EntityArn),
    eventArn: Schema_optionalKey(EventArn),
    entityValue: Schema_optionalKey(EntityValue),
    entityUrl: Schema_optionalKey(Schema_String),
    awsAccountId: Schema_optionalKey(AccountId),
    lastUpdatedTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    statusCode: Schema_optionalKey(EntityStatusCode),
    tags: Schema_optionalKey(TagSet),
    entityMetadata: Schema_optionalKey(EntityMetadata),
  }).annotate({ identifier: "AffectedEntity" }),
);

export type AffectedEntity = typeof AffectedEntity.Type;

export const EventDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    event: Schema_optionalKey(Event),
    eventDescription: Schema_optionalKey(EventDescription),
    eventMetadata: Schema_optionalKey(EventMetadata),
  }).annotate({ identifier: "EventDetails" }),
);

export type EventDetails = typeof EventDetails.Type;

export const OrganizationEventDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    awsAccountId: Schema_optionalKey(AccountId),
    event: Schema_optionalKey(Event),
    eventDescription: Schema_optionalKey(EventDescription),
    eventMetadata: Schema_optionalKey(EventMetadata),
  }).annotate({ identifier: "OrganizationEventDetails" }),
);

export type OrganizationEventDetails = typeof OrganizationEventDetails.Type;

export const DescribeEntityAggregatesForOrganizationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      organizationEntityAggregates: Schema_optionalKey(
        Schema_Array(OrganizationEntityAggregate),
      ),
    }),
  );

export type DescribeEntityAggregatesForOrganizationResponse =
  typeof DescribeEntityAggregatesForOrganizationResponse.Type;

export const DescribeServiceLifecycleResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      serviceLifecycles: Schema_optionalKey(Schema_Array(ServiceLifecycle)),
      nextToken: Schema_optionalKey(NextToken),
    }),
  );

export type DescribeServiceLifecycleResponse =
  typeof DescribeServiceLifecycleResponse.Type;

export const DescribeAffectedEntitiesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      filter: EntityFilter,
      locale: Schema_optionalKey(Locale),
      nextToken: Schema_optionalKey(NextToken),
      maxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }),
);

export type DescribeAffectedEntitiesRequest =
  typeof DescribeAffectedEntitiesRequest.Type;

export const DescribeEventAggregatesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      filter: Schema_optionalKey(EventFilter),
      aggregateField: EventAggregateField,
      maxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(10).annotate({
            expected: "a value greater than or equal to 10",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      nextToken: Schema_optionalKey(NextToken),
    }),
);

export type DescribeEventAggregatesRequest =
  typeof DescribeEventAggregatesRequest.Type;

export const DescribeEventsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    filter: Schema_optionalKey(EventFilter),
    nextToken: Schema_optionalKey(NextToken),
    maxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    locale: Schema_optionalKey(Locale),
  }),
);

export type DescribeEventsRequest = typeof DescribeEventsRequest.Type;

export const DescribeAffectedEntitiesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      entities: Schema_optionalKey(Schema_Array(AffectedEntity)),
      nextToken: Schema_optionalKey(NextToken),
    }),
  );

export type DescribeAffectedEntitiesResponse =
  typeof DescribeAffectedEntitiesResponse.Type;

export const DescribeAffectedEntitiesForOrganizationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      entities: Schema_optionalKey(Schema_Array(AffectedEntity)),
      failedSet: Schema_optionalKey(
        Schema_Array(OrganizationAffectedEntitiesErrorItem),
      ),
      nextToken: Schema_optionalKey(NextToken),
    }),
  );

export type DescribeAffectedEntitiesForOrganizationResponse =
  typeof DescribeAffectedEntitiesForOrganizationResponse.Type;

export const DescribeEventDetailsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      successfulSet: Schema_optionalKey(Schema_Array(EventDetails)),
      failedSet: Schema_optionalKey(Schema_Array(EventDetailsErrorItem)),
    }),
);

export type DescribeEventDetailsResponse =
  typeof DescribeEventDetailsResponse.Type;

export const DescribeEventDetailsForOrganizationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      successfulSet: Schema_optionalKey(Schema_Array(OrganizationEventDetails)),
      failedSet: Schema_optionalKey(
        Schema_Array(OrganizationEventDetailsErrorItem),
      ),
    }),
  );

export type DescribeEventDetailsForOrganizationResponse =
  typeof DescribeEventDetailsForOrganizationResponse.Type;
