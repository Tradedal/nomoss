// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMaxProperties as Schema_isMaxProperties,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isMinProperties as Schema_isMinProperties,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Never as Schema_Never,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[a-z-]{3,10}:(chatbot|consoleapp|notifications-contacts):[a-zA-Z0-9-]*:[0-9]{12}:[a-zA-Z0-9-_.@]+\\/[a-zA-Z0-9/_.@:-]+$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[a-z-]{3,10}:notifications::[0-9]{12}:configuration\\/[a-z0-9]{27}$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[a-z-]{3,10}:notifications::[0-9]{12}:managed-notification-configuration\\/category\\/[a-zA-Z0-9\\-]{3,64}\\/sub-category\\/[a-zA-Z0-9\\-]{3,64}$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(Root|r-[0-9a-z]{4,32}|ou-[0-9a-z]{4,32}-[a-z0-9]{8,32})$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^aws.([a-z0-9\\-])+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^([a-zA-Z0-9 \\-\\(\\)])+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([a-z]{1,4})-([a-z]{1,15}-)+([0-9])$", "u"),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[a-z-]{3,10}:notifications::[0-9]{12}:configuration\\/[a-z0-9]{27}\\/rule\\/[a-z0-9]{27}$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9_\\-]+$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[^\\u0001-\\u001F\\u007F-\\u009F]*$", "u"),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[a-z-]{3,10}:events:[a-z-\\d]{2,25}:\\d{12}:rule\\/[a-zA-Z-\\d]{1,1024}$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[a-z-]{3,10}:notifications::[0-9]{12}:managed-notification-configuration\\/category\\/[a-zA-Z0-9\\-]{3,64}\\/sub-category\\/[a-zA-Z0-9\\-]{3,64}\\/event\\/[a-z0-9]{27}\\/child-event\\/[a-z0-9]{27}$",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9\\-]+$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[a-z-]{3,10}:notifications::[0-9]{12}:managed-notification-configuration\\/category\\/[a-zA-Z0-9\\-]{3,64}\\/sub-category\\/[a-zA-Z0-9\\-]{3,64}\\/event\\/[a-z0-9]{27}$",
      "u",
    ),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[a-z-]{3,10}:notifications:[-.a-z0-9]{1,63}:[0-9]{12}:configuration\\/[a-z0-9]{27}\\/event\\/[a-z0-9]{27}$",
      "u",
    ),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\w+-/=]+$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\d{12}$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(ACCOUNT_PRIMARY|ACCOUNT_ALTERNATE_BILLING|ACCOUNT_ALTERNATE_OPERATIONS|ACCOUNT_ALTERNATE_SECURITY|arn:[a-z-]{3,10}:(chatbot|consoleapp|notifications-contacts):[a-zA-Z0-9-]*:[0-9]{12}:[a-zA-Z0-9-_.@]+\\/[a-zA-Z0-9/_.@:-]+)$",
      "u",
    ),
  ),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(?!aws:).{1,128}$", "u")),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z0-9]{27}$", "u")),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9_]+$", "u")),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(https?):\\/\\/.*$", "u")),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9]+\\/[a-zA-Z0-9][a-zA-Z0-9!#$&\\-^_.+]*$",
      "u",
    ),
  ),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9.]+$", "u")),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^arn:[^:]*:[^:]*:[^:]*:.*$", "u")),
);

export const AssociateChannelRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String.check(schemaPattern),
    notificationConfigurationArn: Schema_String.check(schemaPattern_2),
  }),
);

export type AssociateChannelRequest = typeof AssociateChannelRequest.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    resourceId: Schema_String,
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const InternalServerException = AccessDeniedException;

export type InternalServerException = typeof InternalServerException.Type;

export const ResourceNotFoundException = ConflictException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      message: Schema_String,
      resourceType: Schema_String,
      resourceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      serviceCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      quotaCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    serviceCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    quotaCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    retryAfterSeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type ThrottlingException = typeof ThrottlingException.Type;

export const AssociateManagedNotificationAdditionalChannelRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      channelArn: Schema_String.check(schemaPattern),
      managedNotificationConfigurationArn: Schema_String.check(schemaPattern_3),
      isSensitiveEventsSubscribed: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }),
  );

export type AssociateManagedNotificationAdditionalChannelRequest =
  typeof AssociateManagedNotificationAdditionalChannelRequest.Type;

export const AssociateOrganizationalUnitRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      organizationalUnitId: Schema_String.check(schemaPattern_4),
      notificationConfigurationArn: Schema_String.check(schemaPattern_2),
    }),
  );

export type AssociateOrganizationalUnitRequest =
  typeof AssociateOrganizationalUnitRequest.Type;

export const CreateEventRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    notificationConfigurationArn: Schema_String.check(schemaPattern_2),
    source: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(36),
      schemaPattern_5,
    ),
    eventType: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_6,
    ),
    eventPattern: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
    regions: Schema_Array(
      Schema_String.check(
        Schema_isMinCodePoints(2),
        Schema_isMaxCodePoints(25),
        schemaPattern_7,
      ),
    ).check(Schema_isMinLength(1)),
  }),
);

export type CreateEventRuleRequest = typeof CreateEventRuleRequest.Type;

export const DeleteEventRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String.check(schemaPattern_8),
  }),
);

export type DeleteEventRuleRequest = typeof DeleteEventRuleRequest.Type;

export const DeleteNotificationConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      arn: Schema_String.check(schemaPattern_2),
    }),
  );

export type DeleteNotificationConfigurationRequest =
  typeof DeleteNotificationConfigurationRequest.Type;

export const DeregisterNotificationHubRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      notificationHubRegion: Schema_String.check(
        Schema_isMinCodePoints(2),
        Schema_isMaxCodePoints(25),
        schemaPattern_7,
      ),
    }),
  );

export type DeregisterNotificationHubRequest =
  typeof DeregisterNotificationHubRequest.Type;

export const DisableNotificationsAccessForOrganizationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, Schema_Never),
  );

export type DisableNotificationsAccessForOrganizationRequest =
  typeof DisableNotificationsAccessForOrganizationRequest.Type;

export const DisassociateChannelRequest = AssociateChannelRequest;

export type DisassociateChannelRequest = typeof DisassociateChannelRequest.Type;

export const DisassociateManagedNotificationAdditionalChannelRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      channelArn: Schema_String.check(schemaPattern),
      managedNotificationConfigurationArn: Schema_String.check(schemaPattern_3),
    }),
  );

export type DisassociateManagedNotificationAdditionalChannelRequest =
  typeof DisassociateManagedNotificationAdditionalChannelRequest.Type;

export const DisassociateOrganizationalUnitRequest =
  AssociateOrganizationalUnitRequest;

export type DisassociateOrganizationalUnitRequest =
  typeof DisassociateOrganizationalUnitRequest.Type;

export const EnableNotificationsAccessForOrganizationRequest =
  DisableNotificationsAccessForOrganizationRequest;

export type EnableNotificationsAccessForOrganizationRequest =
  typeof EnableNotificationsAccessForOrganizationRequest.Type;

export const GetEventRuleRequest = DeleteEventRuleRequest;

export type GetEventRuleRequest = typeof GetEventRuleRequest.Type;

export const GetManagedNotificationConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      arn: Schema_String.check(schemaPattern_3),
    }),
  );

export type GetManagedNotificationConfigurationRequest =
  typeof GetManagedNotificationConfigurationRequest.Type;

export const GetManagedNotificationConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      arn: Schema_String.check(schemaPattern_3),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_13,
      ),
      description: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
        schemaPattern_10,
      ),
      category: Schema_String,
      subCategory: Schema_String,
    }),
  );

export type GetManagedNotificationConfigurationResponseContent =
  typeof GetManagedNotificationConfigurationResponseContent.Type;

export const GetNotificationConfigurationRequest =
  DeleteNotificationConfigurationRequest;

export type GetNotificationConfigurationRequest =
  typeof GetNotificationConfigurationRequest.Type;

export const GetNotificationsAccessForOrganizationRequest =
  DisableNotificationsAccessForOrganizationRequest;

export type GetNotificationsAccessForOrganizationRequest =
  typeof GetNotificationsAccessForOrganizationRequest.Type;

export const ListChannelsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    notificationConfigurationArn: Schema_String.check(schemaPattern_2),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
          schemaPattern_16,
        ),
      ),
    ),
  }),
);

export type ListChannelsRequest = typeof ListChannelsRequest.Type;

export const ListChannelsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_16,
          ),
        ),
      ),
      channels: Schema_Array(Schema_String.check(schemaPattern)),
    }),
);

export type ListChannelsResponseContent =
  typeof ListChannelsResponseContent.Type;

export const ListEventRulesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    notificationConfigurationArn: Schema_String.check(schemaPattern_2),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
          schemaPattern_16,
        ),
      ),
    ),
  }),
);

export type ListEventRulesRequest = typeof ListEventRulesRequest.Type;

export const ListManagedNotificationChannelAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      managedNotificationConfigurationArn: Schema_String.check(schemaPattern_3),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_16,
          ),
        ),
      ),
    }),
  );

export type ListManagedNotificationChannelAssociationsRequest =
  typeof ListManagedNotificationChannelAssociationsRequest.Type;

export const ListManagedNotificationConfigurationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      channelIdentifier: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_18)),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_16,
          ),
        ),
      ),
    }),
  );

export type ListManagedNotificationConfigurationsRequest =
  typeof ListManagedNotificationConfigurationsRequest.Type;

export const ListNotificationHubsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(3).annotate({
              expected: "a value greater than or equal to 3",
            }),
            Schema_isLessThanOrEqualTo(3).annotate({
              expected: "a value less than or equal to 3",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_16,
          ),
        ),
      ),
    }),
);

export type ListNotificationHubsRequest =
  typeof ListNotificationHubsRequest.Type;

export const ListOrganizationalUnitsRequest = ListChannelsRequest;

export type ListOrganizationalUnitsRequest =
  typeof ListOrganizationalUnitsRequest.Type;

export const ListOrganizationalUnitsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      organizationalUnits: Schema_Array(Schema_String.check(schemaPattern_4)),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_16,
          ),
        ),
      ),
    }),
  );

export type ListOrganizationalUnitsResponseContent =
  typeof ListOrganizationalUnitsResponseContent.Type;

export const ListTagsForResourceRequest =
  DeleteNotificationConfigurationRequest;

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const RegisterNotificationHubRequest = DeregisterNotificationHubRequest;

export type RegisterNotificationHubRequest =
  typeof RegisterNotificationHubRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String.check(schemaPattern_2),
    tagKeys: Schema_Array(Schema_String.check(schemaPattern_19)).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(200),
    ),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateEventRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String.check(schemaPattern_8),
    eventPattern: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
    regions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(25),
            schemaPattern_7,
          ),
        ).check(Schema_isMinLength(1)),
      ),
    ),
  }),
);

export type UpdateEventRuleRequest = typeof UpdateEventRuleRequest.Type;

export const UpdateManagedNotificationChannelAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      managedNotificationConfigurationArn: Schema_String.check(schemaPattern_3),
      channelIdentifier: Schema_String.check(schemaPattern_18),
      isSensitiveEventsSubscribed: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }),
  );

export type UpdateManagedNotificationChannelAssociationRequest =
  typeof UpdateManagedNotificationChannelAssociationRequest.Type;

export const UpdateNotificationConfigurationResponseContent =
  DeleteNotificationConfigurationRequest;

export type UpdateNotificationConfigurationResponseContent =
  typeof UpdateNotificationConfigurationResponseContent.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof ValidationExceptionReason.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String,
    message: Schema_String,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = typeof ValidationExceptionField.Type;

export const AccountContactType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AccountContactType" }),
);

export type AccountContactType = typeof AccountContactType.Type;

export const AggregationDuration = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AggregationDuration" }),
);

export type AggregationDuration = typeof AggregationDuration.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinCodePoints(0), Schema_isMaxCodePoints(256)),
  ).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(200).annotate({
      expected: "a value with at most 200 entries",
    }),
    Schema_isPropertyNames(Schema_String.check(schemaPattern_19)).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = typeof TagMap.Type;

export const NotificationConfigurationStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "NotificationConfigurationStatus" }),
);

export type NotificationConfigurationStatus =
  typeof NotificationConfigurationStatus.Type;

export const LocaleCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LocaleCode" }),
);

export type LocaleCode = typeof LocaleCode.Type;

export const NotificationConfigurationSubtype =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "NotificationConfigurationSubtype" }),
  );

export type NotificationConfigurationSubtype =
  typeof NotificationConfigurationSubtype.Type;

export const ManagedNotificationConfigurationStructure =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      arn: Schema_String.check(schemaPattern_3),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_13,
      ),
      description: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
        schemaPattern_10,
      ),
    }).annotate({ identifier: "ManagedNotificationConfigurationStructure" }),
  );

export type ManagedNotificationConfigurationStructure =
  typeof ManagedNotificationConfigurationStructure.Type;

export const MemberAccountNotificationConfigurationStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "MemberAccountNotificationConfigurationStatus",
    }),
  );

export type MemberAccountNotificationConfigurationStatus =
  typeof MemberAccountNotificationConfigurationStatus.Type;

export const NotificationHubStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NotificationHubStatus" }),
);

export type NotificationHubStatus = typeof NotificationHubStatus.Type;

export const SchemaVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SchemaVersion" }),
);

export type SchemaVersion = typeof SchemaVersion.Type;

export const NotificationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NotificationType" }),
);

export type NotificationType = typeof NotificationType.Type;

export const EventStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EventStatus" }),
);

export type EventStatus = typeof EventStatus.Type;

export const AggregationEventType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AggregationEventType" }),
);

export type AggregationEventType = typeof AggregationEventType.Type;

export const NotificationEventAttachment = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      displayName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
      ),
      attachmentDownloadUrl: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMaxCodePoints(4096),
            schemaPattern_22,
          ),
        ),
      ),
      contentType: Schema_String.check(schemaPattern_23),
    }).annotate({ identifier: "NotificationEventAttachment" }),
);

export type NotificationEventAttachment =
  typeof NotificationEventAttachment.Type;

export const AccessStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AccessStatus" }),
);

export type AccessStatus = typeof AccessStatus.Type;

export const ChannelType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ChannelType" }),
);

export type ChannelType = typeof ChannelType.Type;

export const ChannelAssociationOverrideOption =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "ChannelAssociationOverrideOption" }),
  );

export type ChannelAssociationOverrideOption =
  typeof ChannelAssociationOverrideOption.Type;

export const EventRuleStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EventRuleStatus" }),
);

export type EventRuleStatus = typeof EventRuleStatus.Type;

export const Dimension = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String,
    value: Schema_String,
  }).annotate({ identifier: "Dimension" }),
);

export type Dimension = typeof Dimension.Type;

export const SummarizationDimensionDetail = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: Schema_String,
      value: Schema_String,
    }).annotate({ identifier: "SummarizationDimensionDetail" }),
);

export type SummarizationDimensionDetail =
  typeof SummarizationDimensionDetail.Type;

export const AggregationKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String,
    value: Schema_String,
  }).annotate({ identifier: "AggregationKey" }),
);

export type AggregationKey = typeof AggregationKey.Type;

export const SummarizationDimensionOverview = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: Schema_String,
      count: Schema_Number.check(Schema_isFinite()),
      sampleValues: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(256),
            ),
          ).check(Schema_isMaxLength(50)),
        ),
      ),
    }).annotate({ identifier: "SummarizationDimensionOverview" }),
);

export type SummarizationDimensionOverview =
  typeof SummarizationDimensionOverview.Type;

export const Resource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    arn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_26)),
    ),
    detailUrl: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(2000))),
    ),
    tags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ).check(Schema_isMaxLength(50)),
      ),
    ),
  }).annotate({ identifier: "Resource" }),
);

export type Resource = typeof Resource.Type;

export const MediaElementType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MediaElementType" }),
);

export type MediaElementType = typeof MediaElementType.Type;

export const ManagedSourceEventMetadataSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      eventOriginRegion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(32),
            schemaPattern_7,
          ),
        ),
      ),
      source: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(36),
        schemaPattern_5,
      ),
      eventType: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_6,
      ),
    }).annotate({ identifier: "ManagedSourceEventMetadataSummary" }),
  );

export type ManagedSourceEventMetadataSummary =
  typeof ManagedSourceEventMetadataSummary.Type;

export const MessageComponentsSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    headline: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
  }).annotate({ identifier: "MessageComponentsSummary" }),
);

export type MessageComponentsSummary = typeof MessageComponentsSummary.Type;

export const SourceEventMetadataSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    eventOriginRegion: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(32))),
    ),
    source: Schema_String,
    eventType: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
  }).annotate({ identifier: "SourceEventMetadataSummary" }),
);

export type SourceEventMetadataSummary = typeof SourceEventMetadataSummary.Type;

export const TextPartType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TextPartType" }),
);

export type TextPartType = typeof TextPartType.Type;

export const TextByLocale = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "TextByLocale",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TextByLocale = typeof TextByLocale.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    reason: Schema_optionalKey(
      optionalRestJsonMember(ValidationExceptionReason),
    ),
    fieldList: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ValidationExceptionField)),
    ),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const AssociateManagedNotificationAccountContactRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      contactIdentifier: AccountContactType,
      managedNotificationConfigurationArn: Schema_String.check(schemaPattern_3),
      isSensitiveEventsSubscribed: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }),
  );

export type AssociateManagedNotificationAccountContactRequest =
  typeof AssociateManagedNotificationAccountContactRequest.Type;

export const DisassociateManagedNotificationAccountContactRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      contactIdentifier: AccountContactType,
      managedNotificationConfigurationArn: Schema_String.check(schemaPattern_3),
    }),
  );

export type DisassociateManagedNotificationAccountContactRequest =
  typeof DisassociateManagedNotificationAccountContactRequest.Type;

export const UpdateNotificationConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      arn: Schema_String.check(schemaPattern_2),
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_9,
          ),
        ),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_10,
          ),
        ),
      ),
      aggregationDuration: Schema_optionalKey(
        optionalRestJsonMember(AggregationDuration),
      ),
    }),
  );

export type UpdateNotificationConfigurationRequest =
  typeof UpdateNotificationConfigurationRequest.Type;

export const CreateNotificationConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_9,
      ),
      description: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
        schemaPattern_10,
      ),
      aggregationDuration: Schema_optionalKey(
        optionalRestJsonMember(AggregationDuration),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type CreateNotificationConfigurationRequest =
  typeof CreateNotificationConfigurationRequest.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String.check(schemaPattern_2),
    tags: TagMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreateNotificationConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      arn: Schema_String.check(schemaPattern_2),
      status: NotificationConfigurationStatus,
    }),
  );

export type CreateNotificationConfigurationResponseContent =
  typeof CreateNotificationConfigurationResponseContent.Type;

export const GetManagedNotificationChildEventRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      arn: Schema_String.check(schemaPattern_12),
      locale: Schema_optionalKey(optionalRestJsonMember(LocaleCode)),
    }),
  );

export type GetManagedNotificationChildEventRequest =
  typeof GetManagedNotificationChildEventRequest.Type;

export const GetManagedNotificationEventRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      arn: Schema_String.check(schemaPattern_14),
      locale: Schema_optionalKey(optionalRestJsonMember(LocaleCode)),
    }),
  );

export type GetManagedNotificationEventRequest =
  typeof GetManagedNotificationEventRequest.Type;

export const GetNotificationEventRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      arn: Schema_String.check(schemaPattern_15),
      locale: Schema_optionalKey(optionalRestJsonMember(LocaleCode)),
    }),
);

export type GetNotificationEventRequest =
  typeof GetNotificationEventRequest.Type;

export const ListManagedNotificationChildEventsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      aggregateManagedNotificationEventArn:
        Schema_String.check(schemaPattern_14),
      startTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      endTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      locale: Schema_optionalKey(optionalRestJsonMember(LocaleCode)),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      relatedAccount: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_17)),
      ),
      organizationalUnitId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_16,
          ),
        ),
      ),
    }),
  );

export type ListManagedNotificationChildEventsRequest =
  typeof ListManagedNotificationChildEventsRequest.Type;

export const ListManagedNotificationEventsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      startTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      endTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      locale: Schema_optionalKey(optionalRestJsonMember(LocaleCode)),
      source: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(36),
            schemaPattern_5,
          ),
        ),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_16,
          ),
        ),
      ),
      organizationalUnitId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
      ),
      relatedAccount: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_17)),
      ),
      includeSensitiveEvents: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }),
  );

export type ListManagedNotificationEventsRequest =
  typeof ListManagedNotificationEventsRequest.Type;

export const ListNotificationEventsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      startTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      endTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      locale: Schema_optionalKey(optionalRestJsonMember(LocaleCode)),
      source: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(36),
            schemaPattern_5,
          ),
        ),
      ),
      includeChildEvents: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      aggregateNotificationEventArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_15)),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_16,
          ),
        ),
      ),
      organizationalUnitId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
      ),
    }),
);

export type ListNotificationEventsRequest =
  typeof ListNotificationEventsRequest.Type;

export const GetNotificationConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      arn: Schema_String.check(schemaPattern_2),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_9,
      ),
      description: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
        schemaPattern_10,
      ),
      status: NotificationConfigurationStatus,
      creationTime: Schema_String.annotate({ format: "date-time" }),
      aggregationDuration: Schema_optionalKey(
        optionalRestJsonMember(AggregationDuration),
      ),
      subtype: Schema_optionalKey(
        optionalRestJsonMember(NotificationConfigurationSubtype),
      ),
    }),
  );

export type GetNotificationConfigurationResponseContent =
  typeof GetNotificationConfigurationResponseContent.Type;

export const ListNotificationConfigurationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      eventRuleSource: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(36),
            schemaPattern_5,
          ),
        ),
      ),
      channelArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      status: Schema_optionalKey(
        optionalRestJsonMember(NotificationConfigurationStatus),
      ),
      subtype: Schema_optionalKey(
        optionalRestJsonMember(NotificationConfigurationSubtype),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_16,
          ),
        ),
      ),
    }),
  );

export type ListNotificationConfigurationsRequest =
  typeof ListNotificationConfigurationsRequest.Type;

export const NotificationConfigurationStructure =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      arn: Schema_String.check(schemaPattern_2),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_9,
      ),
      description: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
        schemaPattern_10,
      ),
      status: NotificationConfigurationStatus,
      creationTime: Schema_String.annotate({ format: "date-time" }),
      aggregationDuration: Schema_optionalKey(
        optionalRestJsonMember(AggregationDuration),
      ),
      subtype: Schema_optionalKey(
        optionalRestJsonMember(NotificationConfigurationSubtype),
      ),
    }).annotate({ identifier: "NotificationConfigurationStructure" }),
  );

export type NotificationConfigurationStructure =
  typeof NotificationConfigurationStructure.Type;

export const ListManagedNotificationConfigurationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_16,
          ),
        ),
      ),
      managedNotificationConfigurations: Schema_Array(
        ManagedNotificationConfigurationStructure,
      ),
    }),
  );

export type ListManagedNotificationConfigurationsResponseContent =
  typeof ListManagedNotificationConfigurationsResponseContent.Type;

export const ListMemberAccountsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    notificationConfigurationArn: Schema_String.check(schemaPattern_2),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
          schemaPattern_16,
        ),
      ),
    ),
    memberAccount: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_17)),
    ),
    status: Schema_optionalKey(
      optionalRestJsonMember(MemberAccountNotificationConfigurationStatus),
    ),
    organizationalUnitId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
  }),
);

export type ListMemberAccountsRequest = typeof ListMemberAccountsRequest.Type;

export const MemberAccount = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    notificationConfigurationArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    accountId: Schema_String.check(schemaPattern_17),
    status: MemberAccountNotificationConfigurationStatus,
    statusReason: Schema_String,
    organizationalUnitId: Schema_String.check(schemaPattern_4),
  }).annotate({ identifier: "MemberAccount" }),
);

export type MemberAccount = typeof MemberAccount.Type;

export const NotificationHubStatusSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      status: NotificationHubStatus,
      reason: Schema_String,
    }).annotate({ identifier: "NotificationHubStatusSummary" }),
);

export type NotificationHubStatusSummary =
  typeof NotificationHubStatusSummary.Type;

export const NotificationsAccessForOrganization =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      accessStatus: AccessStatus,
    }).annotate({ identifier: "NotificationsAccessForOrganization" }),
  );

export type NotificationsAccessForOrganization =
  typeof NotificationsAccessForOrganization.Type;

export const ManagedNotificationChannelAssociationSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      channelIdentifier: Schema_String,
      channelType: ChannelType,
      overrideOption: Schema_optionalKey(
        optionalRestJsonMember(ChannelAssociationOverrideOption),
      ),
      isSensitiveEventsSubscribed: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }).annotate({ identifier: "ManagedNotificationChannelAssociationSummary" }),
  );

export type ManagedNotificationChannelAssociationSummary =
  typeof ManagedNotificationChannelAssociationSummary.Type;

export const EventRuleStatusSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    status: EventRuleStatus,
    reason: Schema_String,
  }).annotate({ identifier: "EventRuleStatusSummary" }),
);

export type EventRuleStatusSummary = typeof EventRuleStatusSummary.Type;

export const MessageComponents = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    headline: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    paragraphSummary: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    completeDescription: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    markupDescription: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    dimensions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Dimension).check(Schema_isMaxLength(10)),
      ),
    ),
  }).annotate({ identifier: "MessageComponents" }),
);

export type MessageComponents = typeof MessageComponents.Type;

export const AggregationDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    summarizationDimensions: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(SummarizationDimensionDetail)),
    ),
  }).annotate({ identifier: "AggregationDetail" }),
);

export type AggregationDetail = typeof AggregationDetail.Type;

export const AggregationSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    eventCount: Schema_Number.check(Schema_isFinite()),
    aggregatedBy: Schema_Array(AggregationKey),
    aggregatedAccounts: SummarizationDimensionOverview,
    aggregatedRegions: SummarizationDimensionOverview,
    aggregatedOrganizationalUnits: Schema_optionalKey(
      optionalRestJsonMember(SummarizationDimensionOverview),
    ),
    additionalSummarizationDimensions: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(SummarizationDimensionOverview)),
    ),
  }).annotate({ identifier: "AggregationSummary" }),
);

export type AggregationSummary = typeof AggregationSummary.Type;

export const SourceEventMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    eventTypeVersion: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(3),
      schemaPattern_24,
    ),
    sourceEventId: Schema_String,
    eventOriginRegion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(32),
          schemaPattern_7,
        ),
      ),
    ),
    relatedAccount: Schema_String.check(schemaPattern_25),
    source: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(36),
      schemaPattern_5,
    ),
    eventOccurrenceTime: Schema_String.annotate({ format: "date-time" }),
    eventType: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
    relatedResources: Schema_Array(Resource),
  }).annotate({ identifier: "SourceEventMetadata" }),
);

export type SourceEventMetadata = typeof SourceEventMetadata.Type;

export const MediaElement = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    mediaId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
    type: MediaElementType,
    url: Schema_String.check(Schema_isMaxCodePoints(2000)),
    caption: Schema_String,
  }).annotate({ identifier: "MediaElement" }),
);

export type MediaElement = typeof MediaElement.Type;

export const ManagedNotificationEventSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      schemaVersion: SchemaVersion,
      sourceEventMetadata: ManagedSourceEventMetadataSummary,
      messageComponents: MessageComponentsSummary,
      eventStatus: EventStatus,
      notificationType: NotificationType,
    }).annotate({ identifier: "ManagedNotificationEventSummary" }),
);

export type ManagedNotificationEventSummary =
  typeof ManagedNotificationEventSummary.Type;

export const NotificationEventSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    schemaVersion: SchemaVersion,
    sourceEventMetadata: SourceEventMetadataSummary,
    messageComponents: MessageComponentsSummary,
    eventStatus: EventStatus,
    notificationType: NotificationType,
  }).annotate({ identifier: "NotificationEventSummary" }),
);

export type NotificationEventSummary = typeof NotificationEventSummary.Type;

export const TextPartValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: TextPartType,
    displayText: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(12000),
        ),
      ),
    ),
    textByLocale: Schema_optionalKey(optionalRestJsonMember(TextByLocale)),
    url: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(2000))),
    ),
  }).annotate({ identifier: "TextPartValue" }),
);

export type TextPartValue = typeof TextPartValue.Type;

export const ListNotificationConfigurationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_16,
          ),
        ),
      ),
      notificationConfigurations: Schema_Array(
        NotificationConfigurationStructure,
      ),
    }),
  );

export type ListNotificationConfigurationsResponseContent =
  typeof ListNotificationConfigurationsResponseContent.Type;

export const ListMemberAccountsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      memberAccounts: Schema_Array(MemberAccount),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_16,
          ),
        ),
      ),
    }),
  );

export type ListMemberAccountsResponseContent =
  typeof ListMemberAccountsResponseContent.Type;

export const DeregisterNotificationHubResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      notificationHubRegion: Schema_String.check(
        Schema_isMinCodePoints(2),
        Schema_isMaxCodePoints(25),
        schemaPattern_7,
      ),
      statusSummary: NotificationHubStatusSummary,
    }),
  );

export type DeregisterNotificationHubResponseContent =
  typeof DeregisterNotificationHubResponseContent.Type;

export const RegisterNotificationHubResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      notificationHubRegion: Schema_String.check(
        Schema_isMinCodePoints(2),
        Schema_isMaxCodePoints(25),
        schemaPattern_7,
      ),
      statusSummary: NotificationHubStatusSummary,
      creationTime: Schema_String.annotate({ format: "date-time" }),
      lastActivationTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }),
  );

export type RegisterNotificationHubResponseContent =
  typeof RegisterNotificationHubResponseContent.Type;

export const NotificationHubOverview = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    notificationHubRegion: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(25),
      schemaPattern_7,
    ),
    statusSummary: NotificationHubStatusSummary,
    creationTime: Schema_String.annotate({ format: "date-time" }),
    lastActivationTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "NotificationHubOverview" }),
);

export type NotificationHubOverview = typeof NotificationHubOverview.Type;

export const GetNotificationsAccessForOrganizationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      notificationsAccessForOrganization: NotificationsAccessForOrganization,
    }),
  );

export type GetNotificationsAccessForOrganizationResponseContent =
  typeof GetNotificationsAccessForOrganizationResponseContent.Type;

export const ListManagedNotificationChannelAssociationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_16,
          ),
        ),
      ),
      channelAssociations: Schema_Array(
        ManagedNotificationChannelAssociationSummary,
      ),
    }),
  );

export type ListManagedNotificationChannelAssociationsResponseContent =
  typeof ListManagedNotificationChannelAssociationsResponseContent.Type;

export const StatusSummaryByRegion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, EventRuleStatusSummary).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinCodePoints(2),
        Schema_isMaxCodePoints(25),
        schemaPattern_7,
      ),
    ).annotate({
      identifier: "StatusSummaryByRegion",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type StatusSummaryByRegion = typeof StatusSummaryByRegion.Type;

export const ManagedNotificationChildEventSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      schemaVersion: SchemaVersion,
      sourceEventMetadata: ManagedSourceEventMetadataSummary,
      messageComponents: MessageComponentsSummary,
      aggregationDetail: AggregationDetail,
      eventStatus: EventStatus,
      notificationType: NotificationType,
    }).annotate({ identifier: "ManagedNotificationChildEventSummary" }),
  );

export type ManagedNotificationChildEventSummary =
  typeof ManagedNotificationChildEventSummary.Type;

export const ManagedNotificationEventOverview =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      arn: Schema_String.check(schemaPattern_14),
      managedNotificationConfigurationArn: Schema_String.check(schemaPattern_3),
      relatedAccount: Schema_String.check(schemaPattern_17),
      creationTime: Schema_String.annotate({ format: "date-time" }),
      notificationEvent: ManagedNotificationEventSummary,
      aggregationEventType: Schema_optionalKey(
        optionalRestJsonMember(AggregationEventType),
      ),
      organizationalUnitId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
      ),
      aggregationSummary: Schema_optionalKey(
        optionalRestJsonMember(AggregationSummary),
      ),
      aggregatedNotificationRegions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(2),
              Schema_isMaxCodePoints(25),
              schemaPattern_7,
            ),
          ),
        ),
      ),
    }).annotate({ identifier: "ManagedNotificationEventOverview" }),
  );

export type ManagedNotificationEventOverview =
  typeof ManagedNotificationEventOverview.Type;

export const NotificationEventOverview = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String.check(schemaPattern_15),
    notificationConfigurationArn: Schema_String.check(schemaPattern_2),
    relatedAccount: Schema_String.check(schemaPattern_17),
    creationTime: Schema_String.annotate({ format: "date-time" }),
    notificationEvent: NotificationEventSummary,
    aggregationEventType: Schema_optionalKey(
      optionalRestJsonMember(AggregationEventType),
    ),
    aggregateNotificationEventArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_15)),
    ),
    aggregationSummary: Schema_optionalKey(
      optionalRestJsonMember(AggregationSummary),
    ),
    organizationalUnitId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
  }).annotate({ identifier: "NotificationEventOverview" }),
);

export type NotificationEventOverview = typeof NotificationEventOverview.Type;

export const TextParts = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, TextPartValue).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_21,
      ),
    ).annotate({
      identifier: "TextParts",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TextParts = typeof TextParts.Type;

export const ListNotificationHubsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      notificationHubs: Schema_Array(NotificationHubOverview),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_16,
          ),
        ),
      ),
    }),
  );

export type ListNotificationHubsResponseContent =
  typeof ListNotificationHubsResponseContent.Type;

export const CreateEventRuleResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      arn: Schema_String.check(schemaPattern_8),
      notificationConfigurationArn: Schema_String.check(schemaPattern_2),
      statusSummaryByRegion: StatusSummaryByRegion,
    }),
);

export type CreateEventRuleResponseContent =
  typeof CreateEventRuleResponseContent.Type;

export const GetEventRuleResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      arn: Schema_String.check(schemaPattern_8),
      notificationConfigurationArn: Schema_String.check(schemaPattern_2),
      creationTime: Schema_String.annotate({ format: "date-time" }),
      source: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(36),
        schemaPattern_5,
      ),
      eventType: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_6,
      ),
      eventPattern: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(4096),
      ),
      regions: Schema_Array(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(25),
          schemaPattern_7,
        ),
      ).check(Schema_isMinLength(1)),
      managedRules: Schema_Array(Schema_String.check(schemaPattern_11)),
      statusSummaryByRegion: StatusSummaryByRegion,
    }),
);

export type GetEventRuleResponseContent =
  typeof GetEventRuleResponseContent.Type;

export const UpdateEventRuleResponseContent = CreateEventRuleResponseContent;

export type UpdateEventRuleResponseContent =
  typeof UpdateEventRuleResponseContent.Type;

export const EventRuleStructure = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String.check(schemaPattern_8),
    notificationConfigurationArn: Schema_String.check(schemaPattern_2),
    creationTime: Schema_String.annotate({ format: "date-time" }),
    source: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(36),
      schemaPattern_5,
    ),
    eventType: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_6,
    ),
    eventPattern: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(4096),
    ),
    regions: Schema_Array(
      Schema_String.check(
        Schema_isMinCodePoints(2),
        Schema_isMaxCodePoints(25),
        schemaPattern_7,
      ),
    ).check(Schema_isMinLength(1)),
    managedRules: Schema_Array(Schema_String.check(schemaPattern_11)),
    statusSummaryByRegion: StatusSummaryByRegion,
  }).annotate({ identifier: "EventRuleStructure" }),
);

export type EventRuleStructure = typeof EventRuleStructure.Type;

export const ManagedNotificationChildEventOverview =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      arn: Schema_String.check(schemaPattern_14),
      managedNotificationConfigurationArn: Schema_String.check(schemaPattern_3),
      relatedAccount: Schema_String.check(schemaPattern_17),
      creationTime: Schema_String.annotate({ format: "date-time" }),
      childEvent: ManagedNotificationChildEventSummary,
      aggregateManagedNotificationEventArn:
        Schema_String.check(schemaPattern_14),
      organizationalUnitId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
      ),
    }).annotate({ identifier: "ManagedNotificationChildEventOverview" }),
  );

export type ManagedNotificationChildEventOverview =
  typeof ManagedNotificationChildEventOverview.Type;

export const ListManagedNotificationEventsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_16,
          ),
        ),
      ),
      managedNotificationEvents: Schema_Array(ManagedNotificationEventOverview),
    }),
  );

export type ListManagedNotificationEventsResponseContent =
  typeof ListManagedNotificationEventsResponseContent.Type;

export const ListNotificationEventsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_16,
          ),
        ),
      ),
      notificationEvents: Schema_Array(NotificationEventOverview),
    }),
  );

export type ListNotificationEventsResponseContent =
  typeof ListNotificationEventsResponseContent.Type;

export const ManagedNotificationChildEvent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      schemaVersion: SchemaVersion,
      id: Schema_String.check(schemaPattern_20),
      messageComponents: MessageComponents,
      sourceEventDetailUrl: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(2000)),
        ),
      ),
      sourceEventDetailUrlDisplayText: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      notificationType: NotificationType,
      eventStatus: Schema_optionalKey(optionalRestJsonMember(EventStatus)),
      aggregateManagedNotificationEventArn:
        Schema_String.check(schemaPattern_14),
      startTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      endTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      textParts: TextParts,
      organizationalUnitId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
      ),
      aggregationDetail: Schema_optionalKey(
        optionalRestJsonMember(AggregationDetail),
      ),
    }).annotate({ identifier: "ManagedNotificationChildEvent" }),
);

export type ManagedNotificationChildEvent =
  typeof ManagedNotificationChildEvent.Type;

export const ManagedNotificationEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    schemaVersion: SchemaVersion,
    id: Schema_String.check(schemaPattern_20),
    messageComponents: MessageComponents,
    sourceEventDetailUrl: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(2000))),
    ),
    sourceEventDetailUrlDisplayText: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    notificationType: NotificationType,
    eventStatus: Schema_optionalKey(optionalRestJsonMember(EventStatus)),
    aggregationEventType: Schema_optionalKey(
      optionalRestJsonMember(AggregationEventType),
    ),
    aggregationSummary: Schema_optionalKey(
      optionalRestJsonMember(AggregationSummary),
    ),
    startTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    endTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    textParts: TextParts,
    organizationalUnitId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    attachments: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(NotificationEventAttachment)),
    ),
  }).annotate({ identifier: "ManagedNotificationEvent" }),
);

export type ManagedNotificationEvent = typeof ManagedNotificationEvent.Type;

export const NotificationEventSchema = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    schemaVersion: SchemaVersion,
    id: Schema_String.check(schemaPattern_20),
    sourceEventMetadata: SourceEventMetadata,
    messageComponents: MessageComponents,
    sourceEventDetailUrl: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(2000))),
    ),
    sourceEventDetailUrlDisplayText: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    notificationType: NotificationType,
    eventStatus: Schema_optionalKey(optionalRestJsonMember(EventStatus)),
    aggregationEventType: Schema_optionalKey(
      optionalRestJsonMember(AggregationEventType),
    ),
    aggregateNotificationEventArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_15)),
    ),
    aggregationSummary: Schema_optionalKey(
      optionalRestJsonMember(AggregationSummary),
    ),
    startTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    endTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    textParts: TextParts,
    media: Schema_Array(MediaElement),
    organizationalUnitId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
  }).annotate({ identifier: "NotificationEventSchema" }),
);

export type NotificationEventSchema = typeof NotificationEventSchema.Type;

export const ListEventRulesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_16,
          ),
        ),
      ),
      eventRules: Schema_Array(EventRuleStructure),
    }),
);

export type ListEventRulesResponseContent =
  typeof ListEventRulesResponseContent.Type;

export const ListManagedNotificationChildEventsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_16,
          ),
        ),
      ),
      managedNotificationChildEvents: Schema_Array(
        ManagedNotificationChildEventOverview,
      ),
    }),
  );

export type ListManagedNotificationChildEventsResponseContent =
  typeof ListManagedNotificationChildEventsResponseContent.Type;

export const GetManagedNotificationChildEventResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      arn: Schema_String.check(schemaPattern_12),
      managedNotificationConfigurationArn: Schema_String.check(schemaPattern_3),
      creationTime: Schema_String.annotate({ format: "date-time" }),
      content: ManagedNotificationChildEvent,
    }),
  );

export type GetManagedNotificationChildEventResponseContent =
  typeof GetManagedNotificationChildEventResponseContent.Type;

export const GetManagedNotificationEventResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      arn: Schema_String.check(schemaPattern_14),
      managedNotificationConfigurationArn: Schema_String.check(schemaPattern_3),
      creationTime: Schema_String.annotate({ format: "date-time" }),
      content: ManagedNotificationEvent,
    }),
  );

export type GetManagedNotificationEventResponseContent =
  typeof GetManagedNotificationEventResponseContent.Type;

export const GetNotificationEventResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      arn: Schema_String.check(schemaPattern_15),
      notificationConfigurationArn: Schema_String.check(schemaPattern_2),
      creationTime: Schema_String.annotate({ format: "date-time" }),
      content: NotificationEventSchema,
    }),
  );

export type GetNotificationEventResponseContent =
  typeof GetNotificationEventResponseContent.Type;
