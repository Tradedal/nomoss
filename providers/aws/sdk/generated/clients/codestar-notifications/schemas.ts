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
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9\\-_ ]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[^:\\s]*:[^:\\s]*:[^:\\s]*:[0-9]{12}:[^\\s]+$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\w:/-]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[^:\\s]*:codestar-notifications:[^:\\s]+:\\d{12}:notificationrule\\/(.*\\S)?$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\w/+=]+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^([a-zA-Z0-9-])+$", "u")),
);

export const CreateNotificationRuleResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Arn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
      ),
    }),
  );

export type CreateNotificationRuleResponseContent =
  typeof CreateNotificationRuleResponseContent.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ConcurrentModificationException = AccessDeniedException;

export type ConcurrentModificationException =
  typeof ConcurrentModificationException.Type;

export const ConfigurationException = AccessDeniedException;

export type ConfigurationException = typeof ConfigurationException.Type;

export const LimitExceededException = AccessDeniedException;

export type LimitExceededException = typeof LimitExceededException.Type;

export const ResourceAlreadyExistsException = AccessDeniedException;

export type ResourceAlreadyExistsException =
  typeof ResourceAlreadyExistsException.Type;

export const ValidationException = AccessDeniedException;

export type ValidationException = typeof ValidationException.Type;

export const DeleteNotificationRuleRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Arn: Schema_String.check(schemaPattern_4),
    }),
);

export type DeleteNotificationRuleRequest =
  typeof DeleteNotificationRuleRequest.Type;

export const DeleteNotificationRuleResponseContent =
  CreateNotificationRuleResponseContent;

export type DeleteNotificationRuleResponseContent =
  typeof DeleteNotificationRuleResponseContent.Type;

export const DeleteTargetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TargetAddress: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(320),
    ),
    ForceUnsubscribeAll: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }),
);

export type DeleteTargetRequest = typeof DeleteTargetRequest.Type;

export const DescribeNotificationRuleRequest = DeleteNotificationRuleRequest;

export type DescribeNotificationRuleRequest =
  typeof DescribeNotificationRuleRequest.Type;

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const InvalidNextTokenException = AccessDeniedException;

export type InvalidNextTokenException = typeof InvalidNextTokenException.Type;

export const ListTagsForResourceRequest = DeleteNotificationRuleRequest;

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const SubscribeResponseContent = CreateNotificationRuleResponseContent;

export type SubscribeResponseContent = typeof SubscribeResponseContent.Type;

export const UnsubscribeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_String.check(schemaPattern_4),
    TargetAddress: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(320),
    ),
  }),
);

export type UnsubscribeRequest = typeof UnsubscribeRequest.Type;

export const UnsubscribeResponseContent = DeleteNotificationRuleRequest;

export type UnsubscribeResponseContent = typeof UnsubscribeResponseContent.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_String.check(schemaPattern_4),
    TagKeys: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_6,
      ),
    ),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const Target = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TargetType: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
    ),
    TargetAddress: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(320),
        ),
      ),
    ),
  }).annotate({ identifier: "Target" }),
);

export type Target = typeof Target.Type;

export const DetailType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DetailType" }),
);

export type DetailType = typeof DetailType.Type;

export const Tags = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
      schemaPattern_6,
    ),
  ).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_6,
      ),
    ).annotate({
      identifier: "Tags",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Tags = typeof Tags.Type;

export const NotificationRuleStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NotificationRuleStatus" }),
);

export type NotificationRuleStatus = typeof NotificationRuleStatus.Type;

export const EventTypeSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EventTypeId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(200)),
      ),
    ),
    ServiceName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    EventTypeName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ResourceType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), schemaPattern_8),
      ),
    ),
  }).annotate({ identifier: "EventTypeSummary" }),
);

export type EventTypeSummary = typeof EventTypeSummary.Type;

export const NotificationRuleSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(40)),
      ),
    ),
    Arn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
  }).annotate({ identifier: "NotificationRuleSummary" }),
);

export type NotificationRuleSummary = typeof NotificationRuleSummary.Type;

export const TargetStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TargetStatus" }),
);

export type TargetStatus = typeof TargetStatus.Type;

export const ListEventTypesFilterName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ListEventTypesFilterName" }),
);

export type ListEventTypesFilterName = typeof ListEventTypesFilterName.Type;

export const ListNotificationRulesFilterName = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "ListNotificationRulesFilterName" }),
);

export type ListNotificationRulesFilterName =
  typeof ListNotificationRulesFilterName.Type;

export const ListTargetsFilterName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ListTargetsFilterName" }),
);

export type ListTargetsFilterName = typeof ListTargetsFilterName.Type;

export const SubscribeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_String.check(schemaPattern_4),
    Target: Target,
    ClientRequestToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
  }),
);

export type SubscribeRequest = typeof SubscribeRequest.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_String.check(schemaPattern_4),
    Tags: Tags,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const TagResourceResponseContent = ListTagsForResourceResponseContent;

export type TagResourceResponseContent = typeof TagResourceResponseContent.Type;

export const CreateNotificationRuleRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      EventTypeIds: Schema_Array(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(200)),
      ),
      Resource: Schema_String.check(schemaPattern_2),
      Targets: Schema_Array(Target).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(10),
      ),
      DetailType: DetailType,
      ClientRequestToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_3,
          ),
        ),
      ),
      Tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
      Status: Schema_optionalKey(
        optionalRestJsonMember(NotificationRuleStatus),
      ),
    }),
);

export type CreateNotificationRuleRequest =
  typeof CreateNotificationRuleRequest.Type;

export const UpdateNotificationRuleRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Arn: Schema_String.check(schemaPattern_4),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern,
          ),
        ),
      ),
      Status: Schema_optionalKey(
        optionalRestJsonMember(NotificationRuleStatus),
      ),
      EventTypeIds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(200),
            ),
          ),
        ),
      ),
      Targets: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Target).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(10),
          ),
        ),
      ),
      DetailType: Schema_optionalKey(optionalRestJsonMember(DetailType)),
    }),
);

export type UpdateNotificationRuleRequest =
  typeof UpdateNotificationRuleRequest.Type;

export const ListEventTypesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      EventTypes: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(EventTypeSummary)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
      ),
    }),
);

export type ListEventTypesResponseContent =
  typeof ListEventTypesResponseContent.Type;

export const ListNotificationRulesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
      ),
      NotificationRules: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(NotificationRuleSummary)),
      ),
    }),
  );

export type ListNotificationRulesResponseContent =
  typeof ListNotificationRulesResponseContent.Type;

export const TargetSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TargetAddress: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(320),
        ),
      ),
    ),
    TargetType: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
    ),
    TargetStatus: Schema_optionalKey(optionalRestJsonMember(TargetStatus)),
  }).annotate({ identifier: "TargetSummary" }),
);

export type TargetSummary = typeof TargetSummary.Type;

export const ListEventTypesFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: ListEventTypesFilterName,
    Value: Schema_String,
  }).annotate({ identifier: "ListEventTypesFilter" }),
);

export type ListEventTypesFilter = typeof ListEventTypesFilter.Type;

export const ListNotificationRulesFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: ListNotificationRulesFilterName,
      Value: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(2048),
      ),
    }).annotate({ identifier: "ListNotificationRulesFilter" }),
);

export type ListNotificationRulesFilter =
  typeof ListNotificationRulesFilter.Type;

export const ListTargetsFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: ListTargetsFilterName,
    Value: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(2048),
    ),
  }).annotate({ identifier: "ListTargetsFilter" }),
);

export type ListTargetsFilter = typeof ListTargetsFilter.Type;

export const DescribeNotificationRuleResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Arn: Schema_String.check(schemaPattern_4),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern,
          ),
        ),
      ),
      EventTypes: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(EventTypeSummary)),
      ),
      Resource: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
      Targets: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(TargetSummary)),
      ),
      DetailType: Schema_optionalKey(optionalRestJsonMember(DetailType)),
      CreatedBy: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
      ),
      Status: Schema_optionalKey(
        optionalRestJsonMember(NotificationRuleStatus),
      ),
      CreatedTimestamp: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastModifiedTimestamp: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      Tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    }),
  );

export type DescribeNotificationRuleResponseContent =
  typeof DescribeNotificationRuleResponseContent.Type;

export const ListTargetsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Targets: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(TargetSummary)),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
  }),
);

export type ListTargetsResponseContent = typeof ListTargetsResponseContent.Type;

export const ListEventTypesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Filters: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ListEventTypesFilter)),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
    MaxResults: Schema_optionalKey(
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
  }),
);

export type ListEventTypesRequest = typeof ListEventTypesRequest.Type;

export const ListNotificationRulesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Filters: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ListNotificationRulesFilter)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
      ),
      MaxResults: Schema_optionalKey(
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
    }),
);

export type ListNotificationRulesRequest =
  typeof ListNotificationRulesRequest.Type;

export const ListTargetsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Filters: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ListTargetsFilter)),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
    MaxResults: Schema_optionalKey(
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
  }),
);

export type ListTargetsRequest = typeof ListTargetsRequest.Type;
